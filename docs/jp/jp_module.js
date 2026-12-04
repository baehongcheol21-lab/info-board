/* ADD-21-b 일본어 학습카드 독립 프론트 모듈 (v0.3 — 스포일러 제거 + 숙달도 기반 중복 방지 출제)
 * 진입 계약: window.StudyModules.jp.mount(containerEl, { data, mastery, onAction, mode, initialState })
 *  - 전역 오염 금지 (StudyModules.jp 네임스페이스만 등록)
 *  - 네트워크/깃허브 직접 호출 금지 (클릭 시 onAction({ kind:'jp', type, ... })만 바깥으로 전달)
 *  - 모든 동적 문자열 esc() HTML 이스케이프
 */
(function () {
  'use strict';

  var TYPE_LABELS = {
    jukugo: '2글자 숙어',
    noun: '명사·관용구',
    adj: '형용사 파생',
    verb: '동사 연결'
  };

  var LEVEL_LABELS = {
    new: '미학습',
    weak: '취약',
    learning: '학습중',
    familiar: '익숙',
    mastered: '숙달'
  };

  var INTERVAL_DAYS = [0, 1, 3, 7, 14, 30];

  // ── 12-04 Claude 추가 (사용자 "하사마루 쿄우 고 카츠! 이렇게 한글로 … 읽는거만큼은"):
  // 한자의 일본어 읽기(jp_kun·jp_on)는 파일엔 가나로 두고, 화면에는 전부 한글 소리로 보여 준다.
  // 예) はさまる → 하사마루, キョウ → 쿄우, ちゃく → 챠쿠, ニン → 닌, ガッコウ → 갓코우. 이미 한글이면 그대로.
  var KANA_JAMO = (function () {
    var t = {}, V = { a: 0, i: 20, u: 13, e: 5, o: 8 };
    function row(chars, ini, vows) { for (var i = 0; i < chars.length; i++) t[chars[i]] = [ini[i] != null ? ini[i] : ini, V[vows[i]]]; }
    function std(chars, c) { row(chars, [c, c, c, c, c], 'aiueo'); }
    std('あいうえお', 11); std('かきくけこ', 15); std('がぎぐげご', 0); std('なにぬねの', 2); std('はひふへほ', 18);
    std('ばびぶべぼ', 7); std('ぱぴぷぺぽ', 17); std('まみむめも', 6); std('らりるれろ', 5);
    row('さしすせそ', [9, 9, 9, 9, 9], 'aiueo'); t['す'][1] = 18;
    row('ざじずぜぞ', [12, 12, 12, 12, 12], 'aiueo'); t['ず'][1] = 18;
    row('たちつてと', [16, 14, 14, 16, 16], 'aiueo'); t['つ'][1] = 18;
    row('だぢづでど', [3, 12, 12, 3, 3], 'aiueo'); t['づ'][1] = 18;
    t['や'] = [11, 2]; t['ゆ'] = [11, 17]; t['よ'] = [11, 12]; t['わ'] = [11, 9]; t['を'] = [11, 8]; t['ゔ'] = [7, 13];
    t['ぁ'] = [11, 0]; t['ぃ'] = [11, 20]; t['ぅ'] = [11, 13]; t['ぇ'] = [11, 5]; t['ぉ'] = [11, 8];
    return t;
  })();
  function kanaToHangul(s) {
    var str = String(s == null ? '' : s), out = [], prev = null;  // prev: 마지막 글자의 [초성, 중성, 종성] (out 끝에 아직 안 붙임)
    function flush() { if (prev) { out.push(String.fromCharCode(0xAC00 + (prev[0] * 21 + prev[1]) * 28 + prev[2])); prev = null; } }
    for (var i = 0; i < str.length; i++) {
      var ch = str[i], code = ch.charCodeAt(0);
      if (code >= 0x30A1 && code <= 0x30F6) ch = String.fromCharCode(code - 0x60);  // 가타카나 → 히라가나
      var small = { 'ゃ': 2, 'ゅ': 17, 'ょ': 12 }[ch];
      if (small != null && prev && prev[1] === 20) { prev[1] = small; continue; }   // き+ゃ → 캬
      if ((ch === 'ぁ' || ch === 'ぃ' || ch === 'ぅ' || ch === 'ぇ' || ch === 'ぉ') && prev) { prev[1] = KANA_JAMO[ch][1]; continue; }
      if (ch === 'ん') { if (prev && !prev[2]) { prev[2] = 4; continue; } flush(); out.push('ㄴ'); continue; }
      if (ch === 'っ') { if (prev && !prev[2]) { prev[2] = 19; continue; } continue; }
      if (ch === 'ー') { flush(); out.push('-'); continue; }
      var j = KANA_JAMO[ch];
      if (j) { flush(); prev = [j[0], j[1], 0]; continue; }
      flush(); out.push(str[i]);
    }
    flush();
    return out.join('');
  }
  function hangulReadings(k) {
    if (!k || typeof k !== 'object') return k;
    var c = Object.assign({}, k);
    c._jp_kun_kana = k.jp_kun || '';
    c._jp_on_kana = k.jp_on || '';
    c._jp_kun_ko = c._jp_kun_kana ? kanaToHangul(c._jp_kun_kana) : '';
    c._jp_on_ko = c._jp_on_kana ? kanaToHangul(c._jp_on_kana) : '';
    c.jp_kun = c._jp_kun_ko;
    c.jp_on = c._jp_on_ko;
    return c;
  }

  function switchItemScript(k, useKana) {
    if (!k || typeof k !== 'object') return;
    if (k._jp_kun_kana !== undefined) k.jp_kun = useKana ? k._jp_kun_kana : k._jp_kun_ko;
    if (k._jp_on_kana !== undefined) k.jp_on = useKana ? k._jp_on_kana : k._jp_on_ko;
  }

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function todayStr() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  function addDays(isoDay, days) {
    var parts = isoDay.split('-').map(Number);
    var dt = new Date(parts[0], parts[1] - 1, parts[2] + days);
    var m = String(dt.getMonth() + 1).padStart(2, '0');
    var d = String(dt.getDate()).padStart(2, '0');
    return dt.getFullYear() + '-' + m + '-' + d;
  }

  function diffDays(fromIso, toIso) {
    if (!fromIso || !toIso) return 0;
    var a = Date.parse(fromIso + 'T00:00:00');
    var b = Date.parse(toIso + 'T00:00:00');
    if (isNaN(a) || isNaN(b)) return 0;
    return Math.round((b - a) / 86400000);
  }

  function defaultCardStat() {
    return {
      seen: 0,
      correct: 0,
      wrong: 0,
      streak: 0,
      wrong_streak: 0,
      status: '',
      last_seen: '',
      last_choice: '',
      last_ok: null,
      next_due: '',
      level: 'new'
    };
  }

  function classifyLevel(st) {
    if (st.seen === 0) {
      if (st.status === 'review') return 'weak';
      if (st.status === 'confirm') return 'mastered';
      return 'new';
    }
    if (st.wrong_streak >= 1 || st.status === 'review' || st.wrong > st.correct) return 'weak';
    if (st.streak >= 5 || (st.status === 'confirm' && st.streak >= 3)) return 'mastered';
    if (st.streak >= 3) return 'familiar';
    return 'learning';
  }

  function shuffle(arr) {
    var out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  /* ── 6가지 경우의 수 기반 스마트 출제 엔진 (전체 토탈 하나로 통일 · AI 0콜) ──
   * 1순위: 아예 안 만난 카드 (seen === 0)
   * 2순위: 취약 카드 (정답률 낮고 틀린 횟수 많은 순 · 상위 10장 풀에서 자연 섞기 · 2세트 쿨다운 적용)
   * 3순위: 만난 횟수(seen)가 적은 검증 부족 카드 (seen 1~2회, seen 적은 순)
   * 4순위: 복습 기한(next_due <= 오늘) 도래 카드 (기한 오래 지난 순)
   * 5순위: 충분히 만나고 잘 맞히는 카드 (seen >= 3, seen·연속 정답 적은 순)
   * 6순위(잠금): 방금 푼 쿨다운 카드 / 수동 '외웠어요(confirm)' 카드 (예비)
   */
  function pickQuizCards(cards, masteryMap, count, opts) {
    var today = todayStr();
    var strategy = (opts && opts.strategy) === 'sweep' ? 'sweep' : 'ambush';
    var roundNum = (opts && opts.roundNum) || 1;
    var lastRoundMap = (opts && opts.lastRoundMap) || {};
    var wrongRoundMap = (opts && opts.wrongRoundMap) || {};
    var COOLDOWN_ROUNDS = 2; // 틀린 카드는 최소 2세트(10문제) 쿨다운

    var tier1Unseen = [];
    var tier2Weak = [];
    var tier3LowSeen = [];
    var tier4Due = [];
    var tier5Mastered = [];
    var tier6Locked = [];

    cards.forEach(function (c) {
      var st = masteryMap[c.id] || defaultCardStat();
      var lv = classifyLevel(st);
      var lastR = lastRoundMap[c.id] || 0;
      var wrongR = wrongRoundMap[c.id] || 0;
      var isJustPlayed = lastR > 0 && (roundNum - lastR) <= 1;
      var inWrongCooldown = wrongR > 0 && (roundNum - wrongR) <= COOLDOWN_ROUNDS;

      // 6순위(잠금): 수동 완료 또는 방금 직전 턴 출제
      if (st.status === 'confirm' || isJustPlayed) {
        tier6Locked.push({ card: c, penalty: (st.status === 'confirm' ? 200 : 100) + st.seen });
        return;
      }

      // 1순위: 아예 안 만난 카드
      if (st.seen === 0) {
        tier1Unseen.push(c);
        return;
      }

      // 2순위: 취약 카드 (쿨다운 중이면 6순위 잠금으로 보류)
      if (lv === 'weak') {
        if (inWrongCooldown) {
          tier6Locked.push({ card: c, penalty: 150 });
        } else {
          var rate = st.seen > 0 ? (st.correct / st.seen) : 0;
          tier2Weak.push({ card: c, rate: rate, wrong: st.wrong, seen: st.seen });
        }
        return;
      }

      // 3순위: 만난 횟수 자체가 적은 카드 (총 1~2회, 아직 검증 부족)
      if (st.seen < 3) {
        tier3LowSeen.push({ card: c, seen: st.seen, rnd: Math.random() });
        return;
      }

      // 4순위: 복습 기한이 돌아온 카드
      if (st.next_due && st.next_due <= today) {
        tier4Due.push({ card: c, overdue: diffDays(st.next_due, today), seen: st.seen });
        return;
      }

      // 5순위: 충분히 만나고 잘 맞히는 숙달 카드
      tier5Mastered.push({ card: c, seen: st.seen, streak: st.streak, rnd: Math.random() });
    });

    // 각 순위 내부 정렬
    tier1Unseen = shuffle(tier1Unseen);

    // 2순위: 정답률 낮은 순 (0% -> 25% -> 44%) -> 틀린 횟수 많은 순 -> 만난 횟수 적은 순 (동률만 자연 섞기)
    tier2Weak.sort(function (a, b) {
      if (a.rate !== b.rate) return a.rate - b.rate;
      if (b.wrong !== a.wrong) return b.wrong - a.wrong;
      if (a.seen !== b.seen) return a.seen - b.seen;
      return Math.random() - 0.5;
    });
    var weakTop = tier2Weak.map(function (x) { return x.card; });

    // 3순위: 만난 횟수(seen) 적은 순 (1회 -> 2회)
    tier3LowSeen.sort(function (a, b) {
      if (a.seen !== b.seen) return a.seen - b.seen;
      return a.rnd - b.rnd;
    });
    var lowSeenCards = tier3LowSeen.map(function (x) { return x.card; });

    // 4순위: 복습 기한 오래 지난 순
    tier4Due.sort(function (a, b) {
      if (b.overdue !== a.overdue) return b.overdue - a.overdue;
      return a.seen - b.seen;
    });
    var dueCards = tier4Due.map(function (x) { return x.card; });

    // 5순위: 숙달 카드 (만난 횟수·연속 정답 적은 순)
    tier5Mastered.sort(function (a, b) {
      if (a.seen !== b.seen) return a.seen - b.seen;
      if (a.streak !== b.streak) return a.streak - b.streak;
      return a.rnd - b.rnd;
    });
    var masteredCards = tier5Mastered.map(function (x) { return x.card; });

    // 6순위: 잠금 예비 (페널티 낮은 순)
    tier6Locked.sort(function (a, b) { return a.penalty - b.penalty; });
    var lockedCards = tier6Locked.map(function (x) { return x.card; });

    var picked = [];
    var ambushIds = {};

    function takeFrom(list, maxN, markAmbush) {
      var taken = 0;
      while (list.length && picked.length < count && taken < maxN) {
        var c = list.shift();
        picked.push(c);
        if (markAmbush) ambushIds[c.id] = true;
        taken += 1;
      }
    }

    if (strategy === 'sweep') {
      // 모드 B (1회독 우선): 1 -> 2 -> 3 -> 4 -> 5 -> 6 순차 소진
      takeFrom(tier1Unseen, count, false);
      takeFrom(weakTop, count, true);
      takeFrom(lowSeenCards, count, false);
      takeFrom(dueCards, count, false);
      takeFrom(masteredCards, count, false);
      takeFrom(lockedCards, count, false);
    } else {
      // 모드 A (기습 섞기): 1순위 남아 있으면 취약 1~2장만 기습 섞기, 1회독 끝나면 2 -> 3 -> 4 -> 5 -> 6
      var ambushQuota = tier1Unseen.length > 0 ? Math.min(2, Math.max(1, Math.floor(count / 3))) : count;
      takeFrom(weakTop, ambushQuota, true);
      takeFrom(tier1Unseen, count, false);
      takeFrom(lowSeenCards, count, false);
      takeFrom(dueCards, count, false);
      takeFrom(weakTop, count, true);
      takeFrom(masteredCards, count, false);
      takeFrom(lockedCards, count, false);
    }

    return {
      cards: strategy === 'sweep' ? picked : shuffle(picked),
      ambushIds: ambushIds
    };
  }

  /* ── 스포일러 없는 문제 생성기 (문제 버전 선택: reading 읽기·발음 / meaning 의미·뜻, 무조건 4지선다) ── */
  function buildSmartQuiz(cards, masteryMap, count, pickOpts) {
    if (!cards || !cards.length) return [];
    var quizKind = (pickOpts && pickOpts.quizKind) === 'meaning' ? 'meaning' : 'reading';
    var picked, ambushIds = {};
    if (pickOpts && pickOpts.sortBy) {
      var statFn = pickOpts.getStatFn || function (c) { return masteryMap[c.id] || defaultCardStat(); };
      picked = pickBySortMode(
        cards,
        function (c) { return c.id; },
        statFn,
        Math.min(count || 5, cards.length),
        pickOpts.sortBy,
        pickOpts.roundNum || 1,
        pickOpts.lastRoundMap || {}
      );
    } else {
      var res = pickQuizCards(cards, masteryMap, count, pickOpts);
      picked = res.cards;
      ambushIds = res.ambushIds;
    }

    return picked.map(function (card) {
      var qmode = quizKind;
      if (quizKind === 'reading' && (card.type === 'adj' || card.type === 'verb') && card.derived && card.derived.length) {
        qmode = 'okuri';
      }

      var prompt = '';
      var answerMain = '';
      var answerSub = '';
      var distractors = [];

      if (qmode === 'meaning') {
        prompt = '이 한자·어휘의 한국어 뜻은?';
        answerMain = card.meaning;
        answerSub = '';
        var sameM = shuffle(cards.filter(function (c) { return c.id !== card.id && c.type === card.type && c.meaning !== card.meaning; }));
        var otherM = shuffle(cards.filter(function (c) { return c.id !== card.id && c.type !== card.type && c.meaning !== card.meaning; }));
        distractors = sameM.concat(otherM).slice(0, 3).map(function (d) {
          return { id: d.id, main: d.meaning, sub: '', correct: false };
        });
      } else if (qmode === 'okuri') {
        var d0 = card.derived[0];
        var targetOkuri = d0.okuri || '';
        prompt = '괄호 ( ? )에 들어갈 어간 읽기(훈독)는?';
        answerMain = '(' + d0.stem + ')' + targetOkuri;
        answerSub = d0.ko;

        var derivedPool = cards.filter(function (c) {
          return c.id !== card.id && (c.type === 'adj' || c.type === 'verb') && c.derived && c.derived.length;
        });
        var sameOkuri = shuffle(derivedPool.filter(function (c) { return c.derived[0].okuri === targetOkuri; }));
        var diffOkuri = shuffle(derivedPool.filter(function (c) { return c.derived[0].okuri !== targetOkuri; }));
        var chosen = sameOkuri.concat(diffOkuri).slice(0, 3);
        if (sameOkuri.length >= 3) {
          distractors = chosen.map(function (d) {
            var dd = d.derived[0];
            return { id: d.id, main: '(' + dd.stem + ')' + dd.okuri, sub: dd.ko, correct: false };
          });
        } else {
          answerMain = '(' + d0.stem + ')';
          answerSub = '';
          distractors = chosen.map(function (d) {
            return { id: d.id, main: '(' + d.derived[0].stem + ')', sub: '', correct: false };
          });
        }
      } else {
        var isMulti = card.reading_ko.indexOf('·') !== -1;
        prompt = card.type === 'jukugo'
          ? (card.kanji && card.kanji.length >= 3 ? '이 한자들이 합쳐진 최종 일본어 발음은?' : '이 두 한자가 합쳐진 최종 일본어 발음은?')
          : '이 한자의 일본어 훈독 발음은?';
        answerMain = card.reading_ko;
        answerSub = card.reading_kana || '';

        var sameType = cards.filter(function (c) {
          return c.id !== card.id && c.type === card.type && ((c.reading_ko.indexOf('·') !== -1) === isMulti);
        });
        var otherSingle = cards.filter(function (c) {
          return c.id !== card.id && c.type !== card.type && ((c.reading_ko.indexOf('·') !== -1) === isMulti);
        });
        var fallbackAny = cards.filter(function (c) { return c.id !== card.id; });
        var seenOpt = {};
        seenOpt[card.id] = true;
        var rPool = [];
        shuffle(sameType).concat(shuffle(otherSingle)).concat(shuffle(fallbackAny)).forEach(function (d) {
          if (!seenOpt[d.id] && rPool.length < 3) {
            seenOpt[d.id] = true;
            rPool.push(d);
          }
        });
        distractors = rPool.map(function (d) {
          return { id: d.id, main: d.reading_ko, sub: d.reading_kana || '', correct: false };
        });
      }

      var options = shuffle([{
        id: card.id,
        main: answerMain,
        sub: answerSub,
        correct: true
      }].concat(distractors));

      return {
        card: card,
        qmode: qmode,
        isAmbush: !!ambushIds[card.id],
        prompt: prompt,
        answerMain: answerMain,
        answerSub: answerSub,
        options: options
      };
    });
  }

  /* ── 스포일러 없는 인포그래픽 도식 (풀기 전엔 한자만, 푼 뒤엔 훈·음·음독 공개) ── */
  function renderDiagram(item, solved) {
    var c = item.card;
    var solvedAttr = solved ? 'ok' : '';
    var targetMain = solved ? item.answerMain : '?';
    var targetSub = solved
      ? (item.qmode === 'meaning' ? c.reading_ko : c.meaning)
      : '정답을 골라보세요';

    if (c.type === 'jukugo' && c.kanji && c.kanji.length >= 2) {
      var nodesHtml = c.kanji.map(function (k, idx) {
        var kRead = (k.jp_kun ? '(' + k.jp_kun + ') ' : '') + (k.jp_on || '');
        return (
          '<div class="jp-node">' +
            '<div class="jp-node-kanji" lang="ja">' + esc(k.char) + '</div>' +
            (solved
              ? '<div class="jp-node-sub">' + esc((k.kr_hun ? '(' + k.kr_hun + ') ' : '') + k.kr_eum) + '</div><div class="jp-node-on">' + esc(kRead) + '</div>'
              : '<div class="jp-node-sub">한자 ' + (idx + 1) + '</div>') +
          '</div>'
        );
      }).join('<div class="jp-op"><span>+</span></div>');
      return (
        '<div class="jp-diagram">' +
          nodesHtml +
          '<div class="jp-op">' +
            (solved && c.rule_tag ? '<span class="jp-op-tag">' + esc(c.rule_tag) + '</span>' : '') +
            '<span>→</span>' +
          '</div>' +
          '<div class="jp-target-node" data-solved="' + solvedAttr + '">' +
            '<div class="jp-target-main">' + esc(targetMain) + '</div>' +
            '<div class="jp-target-sub">' + esc(targetSub) + '</div>' +
          '</div>' +
        '</div>'
      );
    }

    if ((c.type === 'adj' || c.type === 'verb') && c.kanji && c.kanji.length && c.derived && c.derived.length) {
      var k0 = c.kanji[0];
      var d0 = c.derived[0];
      var isMeaningQ = item.qmode === 'meaning';
      var k0Read = (k0.jp_kun ? '(' + k0.jp_kun + ') ' : '') + (k0.jp_on || '');
      return (
        '<div class="jp-diagram">' +
          '<div class="jp-node">' +
            '<div class="jp-node-kanji" lang="ja">' + esc(k0.char) + '</div>' +
            (solved
              ? '<div class="jp-node-sub">' + esc((k0.kr_hun ? '(' + k0.kr_hun + ') ' : '') + k0.kr_eum) + '</div><div class="jp-node-on">' + esc(k0Read) + '</div>'
              : '<div class="jp-node-sub">' + esc(TYPE_LABELS[c.type]) + '</div>') +
          '</div>' +
          '<div class="jp-op"><span>+</span><span class="jp-op-tag" lang="ja">' + esc(d0.okuri) + '</span></div>' +
          '<div class="jp-op"><span>→</span></div>' +
          '<div class="jp-target-node" data-solved="' + solvedAttr + '">' +
            '<div class="jp-target-main" lang="ja">' + esc(isMeaningQ ? (solved ? c.meaning : '?') : (solved ? ('(' + d0.stem + ')' + d0.okuri) : ('( ? )' + d0.okuri))) + '</div>' +
            '<div class="jp-target-sub">' + esc(solved ? (isMeaningQ ? (d0.ko + ' · (' + d0.stem + ')' + d0.okuri) : (d0.ko + ' · ' + d0.meaning)) : (isMeaningQ ? '한국어 뜻 선택' : '어간 읽기 선택')) + '</div>' +
          '</div>' +
        '</div>'
      );
    }

    return (
      '<div class="jp-diagram">' +
        '<div class="jp-node">' +
          '<div class="jp-node-kanji" lang="ja">' + esc(c.head) + '</div>' +
          '<div class="jp-node-sub">' + esc(solved ? c.meaning : (TYPE_LABELS[c.type] || '일본어')) + '</div>' +
        '</div>' +
        '<div class="jp-op"><span>→</span></div>' +
        '<div class="jp-target-node" data-solved="' + solvedAttr + '">' +
          '<div class="jp-target-main">' + esc(targetMain) + '</div>' +
          '<div class="jp-target-sub">' + esc(targetSub) + '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderKanjiRow(k) {
    var hunHtml = k.kr_hun ? '<span class="jp-hun">(' + esc(k.kr_hun) + ')</span>' : '';
    var eumHtml = '<span class="jp-eum">' + esc(k.kr_eum || '') + '</span>';
    var kunHtml = k.jp_kun ? '<span class="jp-kun">(' + esc(k.jp_kun) + ')</span>' : '';
    var onHtml = k.jp_on ? '<span class="jp-on">' + esc(k.jp_on) + '</span>' : '';
    return (
      '<div class="jp-kanji-row">' +
        '<button type="button" class="jp-kanji-glyph" data-jump-kanji="' + esc(k.char) + '" title="' + esc(k.char) + ' 부수·어원 카드로 이동" lang="ja">' + esc(k.char) + '</button>' +
        '<div class="jp-kanji-lines jp-maskable">' +
          '<div class="jp-line-kr">' + hunHtml + eumHtml + '</div>' +
          '<div class="jp-line-jp">' + kunHtml + onHtml + '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderDerivedList(items) {
    if (!items || !items.length) return '';
    return (
      '<div class="jp-derived-list">' +
      items.map(function (it) {
        if (it.expr) {
          return (
            '<div class="jp-derived-item">' +
              '<div class="jp-okuri-line" lang="ja">' + esc(it.expr) + '</div>' +
              '<div class="jp-derived-sub">' + esc(it.ko || '') + (it.meaning ? ' · ' + esc(it.meaning) : '') + '</div>' +
            '</div>'
          );
        }
        return (
          '<div class="jp-derived-item">' +
            '<div class="jp-okuri-line" lang="ja">' +
              '<span class="jp-stem-paren">(' + esc(it.stem || '') + ')</span>' + esc(it.okuri || '') +
            '</div>' +
            '<div class="jp-derived-sub">' + esc(it.ko || '') + (it.meaning ? ' · ' + esc(it.meaning) : '') + '</div>' +
          '</div>'
        );
      }).join('') +
      '</div>'
    );
  }

  function formatDueLabel(st, today) {
    if (!st.next_due) return '';
    var d = diffDays(today, st.next_due);
    if (d <= 0) return '오늘 복습';
    return '다음 복습 D-' + d;
  }

  var TIER_LABELS = {
    beginner: '초급',
    intermediate: '중급',
    advanced: '상급'
  };

  var TIER_PRESETS = [
    { key: 'beginner',     label: '초급',   tiers: ['beginner'] },
    { key: 'beg_int',      label: '초중급', tiers: ['beginner', 'intermediate'] },
    { key: 'intermediate', label: '중급',   tiers: ['intermediate'] },
    { key: 'int_adv',      label: '중상급', tiers: ['intermediate', 'advanced'] },
    { key: 'advanced',     label: '상급',   tiers: ['advanced'] },
    { key: 'all',          label: '전체',   tiers: ['beginner', 'intermediate', 'advanced'] }
  ];

  var SORT_MODES = [
    { key: 'unknown_first', label: '모르는 것 우선' },
    { key: 'unseen_first',  label: '안 본 것(0회) 우선' },
    { key: 'low_acc',       label: '정답률 낮은 순' },
    { key: 'default',       label: '등록순' }
  ];

  function sortByMastery(list, getStatFn, mode) {
    if (!mode || mode === 'default') return list.slice();
    var rankUnknown = { weak: 0, new: 1, learning: 2, familiar: 3, mastered: 4 };
    var rankUnseen  = { new: 0, weak: 1, learning: 2, familiar: 3, mastered: 4 };
    return list.map(function (item, idx) {
      var st = getStatFn(item) || defaultCardStat();
      var lv = st.level || classifyLevel(st);
      var rate = st.seen > 0 ? (st.correct / st.seen) : -1;
      return { item: item, idx: idx, st: st, lv: lv, rate: rate };
    }).sort(function (a, b) {
      if (mode === 'low_acc') {
        // 풀어봤는데 틀린 적 있는 카드(정답률 < 1) 최우선 -> 미학습(0회) -> 다 맞힌 카드 맨 아래
        var ga = (a.st.seen > 0 && a.rate < 1) ? 0 : (a.st.seen === 0 ? 1 : 2);
        var gb = (b.st.seen > 0 && b.rate < 1) ? 0 : (b.st.seen === 0 ? 1 : 2);
        if (ga !== gb) return ga - gb;
        if (ga === 0) {
          if (a.rate !== b.rate) return a.rate - b.rate;
          if (b.st.wrong !== a.st.wrong) return b.st.wrong - a.st.wrong;
        }
        if (ga === 2 && a.st.seen !== b.st.seen) return a.st.seen - b.st.seen;
        return a.idx - b.idx;
      }
      var rMap = (mode === 'unseen_first') ? rankUnseen : rankUnknown;
      var ra = rMap[a.lv] != null ? rMap[a.lv] : 2;
      var rb = rMap[b.lv] != null ? rMap[b.lv] : 2;
      if (ra !== rb) return ra - rb;
      if (a.lv === 'weak') {
        var ar = a.rate >= 0 ? a.rate : 1;
        var br = b.rate >= 0 ? b.rate : 1;
        if (ar !== br) return ar - br;
        if (b.st.wrong !== a.st.wrong) return b.st.wrong - a.st.wrong;
      } else if (a.st.seen !== b.st.seen) {
        return a.st.seen - b.st.seen;
      }
      return a.idx - b.idx;
    }).map(function (x) { return x.item; });
  }

  function getSortLabel(key) {
    for (var i = 0; i < SORT_MODES.length; i++) {
      if (SORT_MODES[i].key === key) return SORT_MODES[i].label;
    }
    return '모르는 것 우선';
  }

  function pickBySortMode(items, getIdFn, getStatFn, count, sortMode, roundNum, lastRoundMap) {
    var fresh = [];
    var cd = [];
    var lrm = lastRoundMap || {};
    var rNum = roundNum || 1;
    items.forEach(function (it) {
      var lastR = lrm[getIdFn(it)] || 0;
      if (lastR > 0 && (rNum - lastR) <= 2) cd.push(it);
      else fresh.push(it);
    });
    var sFresh = sortByMastery(fresh, getStatFn, sortMode);
    var sCd = sortByMastery(cd, getStatFn, sortMode);
    return sFresh.concat(sCd).slice(0, Math.min(count || 5, items.length));
  }

  function sortPacksByMastery(packs, masteryMap, weakWordKanjiMap, mode) {
    if (!mode || mode === 'default') return packs.slice();
    return packs.map(function (p, idx) {
      var items = p.items || [];
      var weakCnt = 0, unseenCnt = 0, solvedCnt = 0, okSum = 0, seenSum = 0;
      items.forEach(function (it) {
        var st = masteryMap['kanji-' + it.char];
        var lv = st ? classifyLevel(st) : 'new';
        if (lv === 'weak' || (weakWordKanjiMap && weakWordKanjiMap[it.char])) weakCnt += 1;
        if (!st || !st.seen) unseenCnt += 1;
        else {
          solvedCnt += 1;
          okSum += (st.correct || 0);
          seenSum += (st.seen || 0);
        }
      });
      var acc = seenSum > 0 ? (okSum / seenSum) : 1;
      var doneRatio = items.length ? (solvedCnt / items.length) : 1;
      return { p: p, idx: idx, weakCnt: weakCnt, unseenCnt: unseenCnt, acc: acc, doneRatio: doneRatio };
    }).sort(function (a, b) {
      if (mode === 'unseen_first') {
        if (b.unseenCnt !== a.unseenCnt) return b.unseenCnt - a.unseenCnt;
        if (b.weakCnt !== a.weakCnt) return b.weakCnt - a.weakCnt;
        return a.idx - b.idx;
      }
      if (mode === 'low_acc') {
        if (a.acc !== b.acc) return a.acc - b.acc;
        if (b.weakCnt !== a.weakCnt) return b.weakCnt - a.weakCnt;
        if (b.unseenCnt !== a.unseenCnt) return b.unseenCnt - a.unseenCnt;
        return a.idx - b.idx;
      }
      // unknown_first: 취약 포함 팩 최우선 -> 덜 푼(미학습 비율 높은) 팩 -> 다 푼 팩 맨 아래
      if ((b.weakCnt > 0) !== (a.weakCnt > 0)) return b.weakCnt - a.weakCnt;
      if (b.weakCnt !== a.weakCnt) return b.weakCnt - a.weakCnt;
      if (a.doneRatio !== b.doneRatio) return a.doneRatio - b.doneRatio;
      return a.idx - b.idx;
    }).map(function (x) { return x.p; });
  }

  var CONJ_FORMS = [
    { key: 'mix',         label: '전체 섞기',   hint: '9가지 활용 랜덤' },
    { key: 'masu',        label: 'ます형',      hint: '~합니다 (정중)' },
    { key: 'nai',         label: 'ない형',      hint: '~하지 않는다 (부정)' },
    { key: 'te',          label: 'て형',        hint: '~하고/~해 (연결)' },
    { key: 'potential',   label: '가능형',      hint: '~할 수 있다' },
    { key: 'volitional',  label: '의지형',      hint: '~하자/~할까' },
    { key: 'imperative',  label: '명령형',      hint: '~해라!' },
    { key: 'conditional', label: '조건형(~ば)', hint: '~하면' },
    { key: 'passive',     label: '수동형',      hint: '~당하다' },
    { key: 'causative',   label: '사역형',      hint: '~시키다' }
  ];

  var CONJ_FORM_KEYS = ['masu', 'nai', 'te', 'potential', 'volitional', 'imperative', 'conditional', 'passive', 'causative'];

  var G1_TABLE = {
    'う': { a: 'わ', i: 'い', e: 'え', o: 'お', te: 'って', teRule: 'う·つ·る 패거리 → 촉음편 って' },
    'く': { a: 'か', i: 'き', e: 'け', o: 'こ', te: 'いて', teRule: 'く 어미 → 이음편 いて' },
    'ぐ': { a: 'が', i: 'ぎ', e: 'げ', o: 'ご', te: 'いで', teRule: '탁점 ぐ 어미 → 탁점 유지 いで' },
    'す': { a: 'さ', i: 'し', e: 'せ', o: 'そ', te: 'して', teRule: 'す 어미 → して' },
    'つ': { a: 'た', i: 'ち', e: 'て', o: 'と', te: 'って', teRule: 'う·つ·る 패거리 → 촉음편 って' },
    'ぬ': { a: 'な', i: 'に', e: 'ね', o: 'の', te: 'んで', teRule: 'ぬ·ぶ·む 패거리 → 발음편 んで' },
    'ぶ': { a: 'ば', i: 'び', e: 'べ', o: 'ぼ', te: 'んで', teRule: 'ぬ·ぶ·む 패거리 → 발음편 んで' },
    'む': { a: 'ま', i: 'み', e: 'め', o: 'も', te: 'んで', teRule: 'ぬ·ぶ·む 패거리 → 발음편 んで' },
    'る': { a: 'ら', i: 'り', e: 'れ', o: 'ろ', te: 'って', teRule: 'う·つ·る 패거리 → 촉음편 って' }
  };

  function conjugateVerb(card, formKey) {
    var head = card.conj_head || card.head || ''; // 12-03 Claude: 한자만 적힌 카드(焦 등)는 conj_head(焦る)로 활용
    var vg = card.vgroup || '1';
    var res = null;

    if (vg === '3_kuru' || head === '来る') {
      var kuruMap = {
        masu:        ['来ます（きます）',     '来ります（くります）', '3류 불규칙 「来る」는 어간이 く→き로 바뀌어 来ます(きます)가 됩니다.'],
        nai:         ['来ない（こない）',     '来ない（きない）',     '3류 불규칙 「来る」의 ない형은 어간이 こ로 바뀌어 来ない(こない)입니다.'],
        te:          ['来て（きて）',         '来て（くて）',         '3류 불규칙 「来る」의 て형은 어간이 き로 바뀌어 来て(きて)입니다.'],
        potential:   ['来られる（こられる）', '来れる（きれる）',     '3류 불규칙 「来る」의 가능형은 来られる(こられる)입니다.'],
        volitional:  ['来よう（こよう）',     '来よう（きよう）',     '3류 불규칙 「来る」의 의지형은 来よう(こよう)입니다.'],
        imperative:  ['来い（こい）',         '来ろ（きろ）',         '3류 불규칙 「来る」의 명령형은 来い(こい)입니다.'],
        conditional: ['来れば（くれば）',     '来れば（これば）',     '3류 불규칙 「来る」의 조건형은 어간 く를 유지해 来れば(くれば)입니다.'],
        passive:     ['来られる（こられる）', '来される（こされる）', '3류 불규칙 「来る」의 수동형은 来られる(こられる)입니다.'],
        causative:   ['来させる（こさせる）', '来らせる（こらせる）', '3류 불규칙 「来る」의 사역형은 来させる(こさせる)입니다.']
      };
      var km = kuruMap[formKey];
      if (km) res = { answer: km[0], trap: km[1], explain: km[2] };
    } else if (vg === '3_suru' || head === 'する' || head.slice(-2) === 'する') {
      var pfx = head.slice(0, -2);
      var suruMap = {
        masu:        [pfx + 'します',   pfx + 'すります', '3류 「する」는 어미가 し로 바뀌어 ' + pfx + 'します가 됩니다.'],
        nai:         [pfx + 'しない',   pfx + 'すない',   '3류 「する」의 부정형은 ' + pfx + 'しない입니다.'],
        te:          [pfx + 'して',     pfx + 'すって',   '3류 「する」의 て형은 ' + pfx + 'して입니다.'],
        potential:   [pfx + 'できる',   pfx + 'しられる', '3류 「する」의 가능형은 아예 「できる」로 바뀝니다.'],
        volitional:  [pfx + 'しよう',   pfx + 'すろう',   '3류 「する」의 의지형은 ' + pfx + 'しよう입니다.'],
        imperative:  [pfx + 'しろ',     pfx + 'すれ',     '3류 「する」의 명령형은 ' + pfx + 'しろ입니다.'],
        conditional: [pfx + 'すれば',   pfx + 'しれば',   '3류 「する」의 조건형은 ' + pfx + 'すれば입니다.'],
        passive:     [pfx + 'される',   pfx + 'しられる', '3류 「する」의 수동형은 ' + pfx + 'される입니다.'],
        causative:   [pfx + 'させる',   pfx + 'しさせる', '3류 「する」의 사역형은 ' + pfx + 'させる입니다.']
      };
      var sm = suruMap[formKey];
      if (sm) res = { answer: sm[0], trap: sm[1], explain: sm[2] };
    } else if (vg === '2') {
      var st2 = head.slice(0, -1);
      var g2Map = {
        masu:        [st2 + 'ます',   st2 + 'ります', '2류 동사 「' + head + '」는 る만 떼고 ます를 붙여 ' + st2 + 'ます가 됩니다.'],
        nai:         [st2 + 'ない',   st2 + 'らない', '2류 동사 「' + head + '」는 る만 떼고 ない를 붙여 ' + st2 + 'ない가 됩니다.'],
        te:          [st2 + 'て',     st2 + 'って',   '2류 동사 「' + head + '」는 촉음(っ) 없이 る만 떼고 て를 붙여 ' + st2 + 'て가 됩니다.'],
        potential:   [st2 + 'られる', st2 + 'れる',   '2류 동사의 표준 가능형은 る 탈락 + られる(' + st2 + 'られる)입니다. (' + st2 + 'れる는 회화체 줄임말)'],
        volitional:  [st2 + 'よう',   st2 + 'ろう',   '2류 동사 의지형은 る 탈락 + よう(' + st2 + 'よう)입니다.'],
        imperative:  [st2 + 'ろ',     st2 + 'れ',     '2류 동사 명령형은 る 탈락 + ろ(' + st2 + 'ろ)입니다.'],
        conditional: [st2 + 'れば',   st2 + 'ば',     '2류 동사 조건형은 る 탈락 + れば(' + st2 + 'れば)입니다.'],
        passive:     [st2 + 'られる', st2 + 'れる',   '2류 동사 수동형은 る 탈락 + られる(' + st2 + 'られる)입니다.'],
        causative:   [st2 + 'させる', st2 + 'せる',   '2류 동사 사역형은 る 탈락 + させる(' + st2 + 'させる)입니다.']
      };
      var m2 = g2Map[formKey];
      if (m2) res = { answer: m2[0], trap: m2[1], explain: m2[2] };
    } else {
      // 1류(5단) 및 예외 1류
      var last = head.slice(-1);
      var st1 = head.slice(0, -1);
      var row = G1_TABLE[last];
      if (!row) return null;
      var isExc = (vg === '1_exc');
      var gLabel = isExc ? '예외 1류 동사' : '1류(5단) 동사';

      if (formKey === 'masu') {
        var trapMasu = isExc ? (st1 + 'ます') : (st1 + row.e + 'ます');
        res = {
          answer: st1 + row.i + 'ます',
          trap: trapMasu,
          explain: gLabel + ' 「' + head + '」는 어미 ' + last + '를 い단(' + row.i + ')으로 바꾸고 ます를 붙여 ' + st1 + row.i + 'ます가 됩니다.'
        };
      } else if (formKey === 'nai') {
        if (head === 'ある') {
          res = { answer: 'ない', trap: 'あらない', explain: '「ある」의 부정형은 특수 예외로 あらない가 아니라 「ない」입니다.' };
        } else {
          var trapNai = isExc ? (st1 + 'ない') : (last === 'う' ? (st1 + 'あない') : (st1 + row.i + 'ない'));
          var naiNote = last === 'う'
            ? 'う로 끝나는 1류 동사는 あ가 아니라 わ로 바뀌어 ' + st1 + 'わない가 됩니다.'
            : gLabel + ' 「' + head + '」는 어미 ' + last + '를 あ단(' + row.a + ')으로 바꾸고 ない를 붙입니다.';
          res = { answer: st1 + row.a + 'ない', trap: trapNai, explain: naiNote };
        }
      } else if (formKey === 'te') {
        if (head === '行く') {
          res = { answer: '行って', trap: '行いて', explain: '「行く」는 く로 끝나지만 특수 예외로 촉음편 「行って」가 됩니다.' };
        } else {
          var trapTe = isExc ? (st1 + 'て')
            : last === 'ぐ' ? (st1 + 'いて')
            : last === 'く' ? (st1 + 'いで')
            : (last === 'ぬ' || last === 'ぶ' || last === 'む') ? (st1 + 'って')
            : (last === 'す') ? (st1 + 'って')
            : (st1 + 'んで');
          res = {
            answer: st1 + row.te,
            trap: trapTe,
            explain: gLabel + ' 「' + head + '」: ' + row.teRule + ' → 「' + st1 + row.te + '」.'
          };
        }
      } else if (formKey === 'potential') {
        res = {
          answer: st1 + row.e + 'る',
          trap: st1 + row.e + 'られる',
          explain: gLabel + ' 가능형은 어미를 え단(' + row.e + ') + る로 바꿉니다. (' + st1 + row.e + 'られる는 이중 가능형 오답)'
        };
      } else if (formKey === 'volitional') {
        res = {
          answer: st1 + row.o + 'う',
          trap: st1 + row.i + 'よう',
          explain: gLabel + ' 의지형은 어미를 お단(' + row.o + ') + う로 바꿉니다.'
        };
      } else if (formKey === 'imperative') {
        res = {
          answer: st1 + row.e,
          trap: st1 + row.i + 'ろ',
          explain: gLabel + ' 명령형은 어미를 え단(' + row.e + ')으로 끝냅니다.'
        };
      } else if (formKey === 'conditional') {
        var trapCond = (last === 'る') ? (st1 + 'りば') : (st1 + 'れば');
        res = {
          answer: st1 + row.e + 'ば',
          trap: trapCond,
          explain: gLabel + ' 조건형은 어미를 え단(' + row.e + ') + ば로 바꿉니다.'
        };
      } else if (formKey === 'passive') {
        res = {
          answer: st1 + row.a + 'れる',
          trap: st1 + row.a + 'られる',
          explain: gLabel + ' 수동형은 어미를 あ단(' + row.a + ') + れる로 바꿉니다.'
        };
      } else if (formKey === 'causative') {
        res = {
          answer: st1 + row.a + 'せる',
          trap: st1 + row.a + 'させる',
          explain: gLabel + ' 사역형은 어미를 あ단(' + row.a + ') + せる로 바꿉니다.'
        };
      }
    }
    return res;
  }

  var CONJ_SHORT_LABELS = {
    masu: 'ます',
    nai: 'ない',
    te: 'て',
    potential: '가능',
    volitional: '의지',
    imperative: '명령',
    conditional: 'ば',
    passive: '수동',
    causative: '사역'
  };

  function buildConjDrill(verbCards, masteryMap, formMode, count, opts) {
    var o = opts || {};
    var roundNum = o.roundNum || 1;
    var verbLastRound = o.verbLastRound || {};
    var cooldownRounds = o.cooldownRounds != null ? o.cooldownRounds : 2;
    var today = todayStr();
    var targetCount = Math.min(count || 10, verbCards.length);
    var forms = (formMode && formMode !== 'mix') ? [formMode] : CONJ_FORM_KEYS;

    function pickBestFormForVerb(c) {
      var weakF = [], unseenF = [], dueF = [], doneF = [];
      forms.forEach(function (fk) {
        var conj = conjugateVerb(c, fk);
        if (!conj || conj.answer === conj.trap) return;
        var statKey = c.id + ':' + fk;
        var st = masteryMap[statKey] || defaultCardStat();
        var rate = st.seen > 0 ? (st.correct / st.seen) : -1;
        var entry = { formKey: fk, statKey: statKey, conj: conj, st: st, rate: rate };
        if (st.seen > 0 && (st.wrong_streak >= 1 || rate < 0.7)) {
          weakF.push(entry);
        } else if (st.seen === 0) {
          unseenF.push(entry);
        } else if (st.next_due && st.next_due <= today) {
          dueF.push(entry);
        } else {
          doneF.push(entry);
        }
      });

      if (weakF.length) {
        weakF.sort(function (a, b) { return a.rate - b.rate || b.st.wrong - a.st.wrong; });
        return Object.assign(weakF[0], { formTier: 1 });
      }
      if (unseenF.length) {
        var pickU = shuffle(unseenF)[0];
        return Object.assign(pickU, { formTier: 2 });
      }
      if (dueF.length) {
        dueF.sort(function (a, b) { return String(a.st.next_due).localeCompare(String(b.st.next_due)); });
        return Object.assign(dueF[0], { formTier: 3 });
      }
      if (doneF.length) {
        doneF.sort(function (a, b) { return a.st.seen - b.st.seen; });
        return Object.assign(doneF[0], { formTier: 4 });
      }
      return null;
    }

    var freshPool = [];
    var cooldownPool = [];
    verbCards.forEach(function (c) {
      if (!c.vgroup) return;
      var best = pickBestFormForVerb(c);
      if (!best) return;
      var lastR = verbLastRound[c.id] || 0;
      var inCooldown = lastR > 0 && (roundNum - lastR) <= cooldownRounds;
      var cand = {
        card: c,
        formKey: best.formKey,
        statKey: best.statKey,
        conj: best.conj,
        formTier: best.formTier,
        rate: best.rate,
        wrong: best.st.wrong || 0,
        seen: best.st.seen || 0
      };
      if (inCooldown) cooldownPool.push(cand);
      else freshPool.push(cand);
    });

    var sortMode = o.sortBy || 'unknown_first';
    function sortTiered(pool) {
      if (sortMode === 'default') return pool.slice();
      var t1 = pool.filter(function (x) { return x.formTier === 1; })
        .sort(function (a, b) { return a.rate - b.rate || b.wrong - a.wrong; });
      var t2 = shuffle(pool.filter(function (x) { return x.formTier === 2; }));
      var t3 = pool.filter(function (x) { return x.formTier === 3; });
      var t4 = shuffle(pool.filter(function (x) { return x.formTier === 4; }));
      if (sortMode === 'unseen_first') return t2.concat(t1).concat(t3).concat(t4);
      return t1.concat(t2).concat(t3).concat(t4);
    }

    var ranked = sortTiered(freshPool).concat(sortTiered(cooldownPool));
    var chosen = [];
    var deferredSuru = [];
    var usedIds = {};
    var suruCnt = 0;
    var maxSuru = Math.max(2, Math.floor(targetCount * 0.2));

    for (var i = 0; i < ranked.length && chosen.length < targetCount; i++) {
      var cand = ranked[i];
      if (usedIds[cand.card.id]) continue;
      if (cand.card.vgroup === '3_suru' && suruCnt >= maxSuru) {
        deferredSuru.push(cand);
        continue;
      }
      usedIds[cand.card.id] = true;
      if (cand.card.vgroup === '3_suru') suruCnt += 1;
      chosen.push(cand);
    }
    for (var j = 0; j < deferredSuru.length && chosen.length < targetCount; j++) {
      var dCand = deferredSuru[j];
      if (usedIds[dCand.card.id]) continue;
      usedIds[dCand.card.id] = true;
      chosen.push(dCand);
    }

    return chosen.map(function (x) {
      var ansLeft = Math.random() < 0.5;
      return {
        card: x.card,
        formKey: x.formKey,
        statKey: x.statKey,
        left: ansLeft ? x.conj.answer : x.conj.trap,
        right: ansLeft ? x.conj.trap : x.conj.answer,
        correctSide: ansLeft ? 'left' : 'right',
        answer: x.conj.answer,
        explain: x.conj.explain
      };
    });
  }

  function renderCard(card, opts) {
    var st = opts.stat || defaultCardStat();
    var status = st.status || '';
    var masked = !!opts.masked;
    var today = todayStr();
    var typeLabel = TYPE_LABELS[card.type] || card.type || '일본어';
    var tierLabel = card.tier ? (TIER_LABELS[card.tier] || card.tier) : '';
    var lvl = st.level || classifyLevel(st);
    var hasKanji = !!(card.kanji && card.kanji.length);
    var kanjiHtml = (card.kanji || []).map(renderKanjiRow).join('');
    var derivedHtml = renderDerivedList(card.derived);
    var noteHtml = card.margin_note
      ? '<div class="jp-margin-note jp-maskable">' + esc(card.margin_note) + '</div>'
      : '';

    var conjMatrix = opts.conjMatrix || null;
    var conjChipsHtml = (conjMatrix && conjMatrix.length)
      ? '<div class="jp-conj-chips" aria-label="활용형별 숙달도">' +
          conjMatrix.map(function (cm) {
            return '<span class="jp-conj-chip" data-lv="' + esc(cm.lv) + '" title="' + esc(cm.title) + '">' + esc(cm.short) + '</span>';
          }).join('') +
        '</div>'
      : '';

    var weakEtyChars = opts.weakEtyChars || [];
    var xrefWordHtml = weakEtyChars.length
      ? '<div class="jp-card-xref"><span>🔗 어원 약점 한자:</span>' +
          weakEtyChars.map(function (ch) {
            return '<button type="button" class="jp-card-xref-link" data-jump-kanji="' + esc(ch) + '" lang="ja">' + esc(ch) + ' 부수 팩 보기 →</button>';
          }).join('') +
        '</div>'
      : '';

    var totalRate = st.seen > 0 ? Math.round((st.correct / st.seen) * 100) : 0;
    var statNumsHtml = st.seen > 0
      ? '<span class="jp-stat-nums">' +
          '<span>총 ' + st.seen + '회</span>' +
          '<span class="jp-stat-ok">맞힘 ' + st.correct + '</span>' +
          '<span class="jp-stat-no">틀림 ' + st.wrong + '</span>' +
          '<span>(' + totalRate + '%)</span>' +
        '</span>'
      : '<span style="color:var(--muted)">총 0회 · 아직 안 풀어봄</span>';

    var miniBarHtml = st.seen > 0
      ? '<div class="jp-stat-mini-bar"><div class="jp-stat-mini-fill" style="width:' + totalRate + '%"></div></div>'
      : '';

    return (
      '<article class="jp-card' + (masked ? ' jp-masked' : '') + '" data-id="' + esc(card.id) + '" data-status="' + esc(status) + '">' +
        '<div class="jp-card-top">' +
          '<div class="jp-card-pills">' +
            (tierLabel ? '<span class="jp-tier-pill" data-tier="' + esc(card.tier) + '">' + esc(tierLabel) + '</span>' : '') +
            '<span class="jp-type-pill">' + esc(typeLabel) + '</span>' +
          '</div>' +
          (card.rule_tag ? '<span class="jp-rule-tag jp-maskable">' + esc(card.rule_tag) + '</span>' : '') +
        '</div>' +
        '<div class="jp-card-stats">' +
          '<span class="jp-lvl-chip" data-lv="' + esc(lvl) + '">' + esc(LEVEL_LABELS[lvl] || lvl) + '</span>' +
          statNumsHtml +
          miniBarHtml +
        '</div>' +
        conjChipsHtml +
        '<div class="jp-body' + (hasKanji ? '' : ' jp-body-single') + '">' +
          (hasKanji ? '<div class="jp-kanji-col">' + kanjiHtml + '</div>' : '') +
          '<div class="jp-answer-col">' +
            '<div class="jp-word-head" lang="ja">' + esc(card.head) + '</div>' +
            '<div class="jp-word-meaning jp-maskable">' + esc(card.meaning) + '</div>' +
            '<div class="jp-word-read jp-maskable">' +
              '<span class="jp-read-ko">' + esc(card.reading_ko) + '</span>' +
              (card.reading_kana ? '<span class="jp-read-kana" lang="ja">' + esc(card.reading_kana) + '</span>' : '') +
            '</div>' +
            '<div class="jp-maskable">' + derivedHtml + '</div>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="jp-reveal-bar" data-reveal="' + esc(card.id) + '">눈으로 뜻·발음 확인하기 (터치)</button>' +
        noteHtml +
        xrefWordHtml +
        '<div class="jp-actions">' +
          '<button type="button" class="jp-act-btn" data-act="confirm" data-id="' + esc(card.id) + '" aria-pressed="' + (status === 'confirm' ? 'true' : 'false') + '">' +
            (status === 'confirm' ? '✓ 외웠음' : '외웠어요') +
          '</button>' +
          '<button type="button" class="jp-act-btn" data-act="review" data-id="' + esc(card.id) + '" aria-pressed="' + (status === 'review' ? 'true' : 'false') + '">' +
            (status === 'review' ? '↻ 복습 표시됨' : '다시 볼래요') +
          '</button>' +
        '</div>' +
      '</article>'
    );
  }

  function mount(containerEl, options) {
    if (!containerEl) return null;
    var opts = options || {};
    var storageCounts = { beginner: 0, intermediate: 0, advanced: 0 };
    var allCards = [];

    if (opts.decks && typeof opts.decks === 'object') {
      ['beginner', 'intermediate', 'advanced'].forEach(function (tk) {
        var d = opts.decks[tk];
        var arr = Array.isArray(d) ? d : ((d && d.cards) || []);
        storageCounts[tk] = arr.length;
        arr.forEach(function (c) {
          var copy = Object.assign({}, c);
          if (!copy.tier) copy.tier = tk;
          allCards.push(copy);
        });
      });
    } else {
      var rawData = opts.data || {};
      var legacyArr = Array.isArray(rawData) ? rawData : (rawData.cards || []);
      legacyArr.forEach(function (c) {
        var copy = Object.assign({}, c);
        var tk = copy.tier || 'intermediate';
        copy.tier = tk;
        if (storageCounts[tk] != null) storageCounts[tk] += 1;
        allCards.push(copy);
      });
    }

    // 12-04 Claude: 한자 일본어 읽기를 화면용 한글로 (원본 데이터는 건드리지 않게 복사본에서)
    allCards.forEach(function (c) { if (Array.isArray(c.kanji)) c.kanji = c.kanji.map(hangulReadings); });
    var cards = allCards;
    var etymology = opts.etymology ? JSON.parse(JSON.stringify(opts.etymology)) : null;
    if (etymology && Array.isArray(etymology.packs)) {
      etymology.packs.forEach(function (p) { if (Array.isArray(p.items)) p.items = p.items.map(hangulReadings); });
    }
    var onAction = typeof opts.onAction === 'function' ? opts.onAction : function () {};
    var mode = opts.mode === 'strip' ? 'strip' : 'deck';

    var masteryMap = {};
    function applyMastery(m) {
      masteryMap = {};
      var src = (m && m.cards) ? m.cards : (m || {});
      Object.keys(src).forEach(function (k) {
        masteryMap[k] = Object.assign(defaultCardStat(), src[k]);
        masteryMap[k].level = classifyLevel(masteryMap[k]);
      });
    }
    if (opts.mastery) applyMastery(opts.mastery);
    if (opts.initialState && typeof opts.initialState === 'object') {
      Object.keys(opts.initialState).forEach(function (k) {
        var st = masteryMap[k] || defaultCardStat();
        st.status = opts.initialState[k];
        st.level = classifyLevel(st);
        masteryMap[k] = st;
      });
    }

    var QUIZ_SCALES = [0.85, 1, 1.15, 1.3, 1.45, 1.6, 1.8];
    var initQuizScale = 1;
    try {
      var savedScale = Number(window.localStorage.getItem('jp_quiz_scale_v1'));
      if (QUIZ_SCALES.indexOf(savedScale) !== -1) initQuizScale = savedScale;
    } catch (_e) {}

    var defaultPreset = opts.defaultTier || (storageCounts.beginner > 0 ? 'beginner' : 'intermediate');
    var state = {
      mainTab: 'cards',       // 'cards'(단어 카드·퀴즈) | 'radicals'(부수·어원 팩)
      tierPreset: defaultPreset, // 'beginner'|'beg_int'|'intermediate'|'int_adv'|'advanced'
      sortBy: 'unknown_first',   // 'unknown_first'|'unseen_first'|'low_acc'|'default'
      lastMovedNotice: null,     // { id, head, type }
      selectedPackId: '',     // ''이면 바둑판 팩 목록, 값이 있으면 해당 팩 내부
      filter: 'all',
      recall: false,
      revealed: {},
      stripOpen: false,
      stripIdx: Math.max(0, Math.min(Number(opts.todayIndex) || 0, Math.max(0, allCards.length - 1))),
      quizStrategy: 'ambush', // 'ambush'(기습 섞기) | 'sweep'(1회독 우선)
      quizKind: 'reading',    // 'reading'(읽기·발음) | 'meaning'(의미·뜻)
      conjForm: 'te',         // 'mix'|'masu'|'nai'|'te'|'potential'|'volitional'|'imperative'|'conditional'|'passive'|'causative'
      showLedger: false,
      roundNum: 0,
      lastRoundMap: {},
      wrongRoundMap: {},
      conjRoundNum: 0,
      conjVerbLastRound: {},
      conjLimit10: false,     // false = 무한 연속 모드(기본), true = 10문제씩 끊기
      quizLimit5: false,      // false = 읽기/의미 퀴즈 무한 연속 모드(기본), true = 5문제씩 끊기
      etyLimit5: false,       // false = 부수·어원 한방 퀴즈 무한 연속 모드(기본), true = 5한자씩 끊기
      etySkipMasteredParts: true, // true = 5연속 정답 또는 수동 스킵 지정한 부품(氵·扌 등) 자동 통과
      showKana: false,        // false = 한글 발음(기본), true = 일본어 가나로 보기
      quizScale: initQuizScale, // 퀴즈 박스 내부 글자·요소 배율 (0.85~1.8)
      quiz: null,
      conjDrill: null,        // { formMode, items, idx, pickedSide, answers, combo, done, slideSeq }
      etyQuiz: null // { label, items, idx, activeSlot, results: [{char, ok}], done }
    };

    function saveQuizScale(val) {
      state.quizScale = val;
      try { window.localStorage.setItem('jp_quiz_scale_v1', String(val)); } catch (_e) {}
    }

    function renderQuizScaleCtrl() {
      var pct = Math.round(state.quizScale * 100);
      var minS = QUIZ_SCALES[0];
      var maxS = QUIZ_SCALES[QUIZ_SCALES.length - 1];
      return (
        '<div class="jp-qscale-ctrl" role="group" aria-label="퀴즈 글자 크기 조절">' +
          '<button type="button" class="jp-qscale-btn" data-qscale-step="-1" title="퀴즈 글자 작게"' + (state.quizScale <= minS ? ' disabled' : '') + '>가-</button>' +
          '<button type="button" class="jp-qscale-val" data-qscale-reset="1" title="기본 크기(100%)로 되돌리기">' + pct + '%</button>' +
          '<button type="button" class="jp-qscale-btn" data-qscale-step="1" title="퀴즈 글자 크게"' + (state.quizScale >= maxS ? ' disabled' : '') + '>가+</button>' +
        '</div>'
      );
    }

    function getPresetDef(key) {
      for (var i = 0; i < TIER_PRESETS.length; i++) {
        if (TIER_PRESETS[i].key === key) return TIER_PRESETS[i];
      }
      return TIER_PRESETS[0];
    }

    function getActiveCards() {
      var preset = getPresetDef(state.tierPreset);
      return allCards.filter(function (c) {
        return preset.tiers.indexOf(c.tier || 'intermediate') !== -1;
      });
    }

    function getActiveConjVerbs() {
      return getActiveCards().filter(function (c) { return !!c.vgroup; });
    }

    function isPartMastered(glyph) {
      if (!state.etySkipMasteredParts || !glyph) return false;
      var st = masteryMap['part-' + glyph];
      if (!st) return false;
      return (st.streak >= 5) || (st.status === 'confirm');
    }

    function filterEtyPacksByTiers(tiersArr) {
      var rawPacks = (etymology && etymology.packs) || [];
      var out = [];
      rawPacks.forEach(function (p) {
        var matched = (p.items || []).filter(function (it) {
          var its = it.tiers || ['intermediate'];
          return its.some(function (t) { return tiersArr.indexOf(t) !== -1; });
        });
        if (matched.length) {
          out.push(Object.assign({}, p, {
            count: matched.length,
            chars: matched.map(function (x) { return x.char; }),
            items: matched
          }));
        }
      });
      return out;
    }

    function getActiveEtyPacks() {
      var preset = getPresetDef(state.tierPreset);
      return filterEtyPacksByTiers(preset.tiers);
    }

    function renderRadicalsTierBar() {
      var btnsHtml = TIER_PRESETS.map(function (p) {
        var pks = filterEtyPacksByTiers(p.tiers);
        var kCnt = pks.reduce(function (s, pk) { return s + pk.count; }, 0);
        var active = (state.tierPreset === p.key);
        return (
          '<button type="button" class="jp-tier-btn" data-tier-preset="' + esc(p.key) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
            esc(p.label) + ' <span class="jp-tier-cnt">' + kCnt + '자</span>' +
          '</button>'
        );
      }).join('');
      return (
        '<div class="jp-tier-bar" role="group" aria-label="부수·어원 팩 난이도 5단계 조합">' +
          '<div class="jp-tier-btns">' + btnsHtml + '</div>' +
          '<div class="jp-tier-meta">전체 어원 저장소: ' + ((etymology && etymology.total_kanji) || 0) + '자 · ' + ((etymology && etymology.total_packs) || 0) + '팩</div>' +
        '</div>'
      );
    }

    function getCardStat(cid) {
      var base = masteryMap[cid] ? Object.assign(defaultCardStat(), masteryMap[cid]) : defaultCardStat();
      var prefix = cid + ':';
      var hasSub = false;
      var maxStreak = base.streak || 0;
      var maxWrongStreak = base.wrong_streak || 0;
      var lastSeen = base.last_seen || '';
      var nextDue = base.next_due || '';

      var clearedForms = 0;
      Object.keys(masteryMap).forEach(function (k) {
        if (k.indexOf(prefix) !== 0) return;
        var sub = masteryMap[k];
        if (!sub || !sub.seen) return;
        hasSub = true;
        base.seen += (sub.seen || 0);
        base.correct += (sub.correct || 0);
        base.wrong += (sub.wrong || 0);
        if ((sub.correct || 0) > 0 && !(sub.wrong_streak >= 1)) clearedForms += 1;
        if ((sub.streak || 0) > maxStreak) maxStreak = sub.streak || 0;
        if ((sub.wrong_streak || 0) > maxWrongStreak) maxWrongStreak = sub.wrong_streak || 0;
        if (sub.last_seen && (!lastSeen || sub.last_seen > lastSeen)) lastSeen = sub.last_seen;
        if (sub.next_due && (!nextDue || sub.next_due < nextDue)) nextDue = sub.next_due;
      });

      if (hasSub) {
        base.streak = maxWrongStreak > 0 ? 0 : (base.wrong === 0 ? base.correct : maxStreak);
        base.wrong_streak = maxWrongStreak;
        base.last_seen = lastSeen;
        base.next_due = nextDue;
      }
      base.level = classifyLevel(base);
      if (hasSub && base.status !== 'confirm' && base.level === 'mastered' && clearedForms < 3) {
        base.level = 'familiar';
      }
      return base;
    }

    function getConjMatrixForCard(card) {
      if (!card || !card.vgroup) return null;
      return CONJ_FORM_KEYS.map(function (fk) {
        var st = masteryMap[card.id + ':' + fk] || defaultCardStat();
        var lv = classifyLevel(st);
        var title = getFormLabel(fk) + ': ' + (st.seen > 0 ? ('총 ' + st.seen + '회 · 맞힘 ' + st.correct + ' · 틀림 ' + st.wrong) : '미학습');
        return { key: fk, short: CONJ_SHORT_LABELS[fk] || fk, lv: lv, title: title };
      });
    }

    var root = document.createElement('div');
    root.className = 'jp-root';
    containerEl.innerHTML = '';
    containerEl.appendChild(root);

    function emitAction(payload) {
      try {
        onAction(payload);
      } catch (e) {
        // 본체 콜백 오류가 모듈 UI를 깨지 않도록 격리
      }
    }

    function recordAnswerLocal(cid, ok, choice) {
      var today = todayStr();
      var st = masteryMap[cid] || defaultCardStat();
      st.seen += 1;
      st.last_seen = today;
      st.last_choice = choice || '';
      st.last_ok = ok;
      if (ok) {
        st.correct += 1;
        st.streak += 1;
        st.wrong_streak = 0;
        var days = INTERVAL_DAYS[Math.min(st.streak, INTERVAL_DAYS.length - 1)];
        st.next_due = addDays(today, days);
      } else {
        st.wrong += 1;
        st.streak = 0;
        st.wrong_streak += 1;
        st.next_due = today;
      }
      st.level = classifyLevel(st);
      masteryMap[cid] = st;
    }

    function toggleCardAction(type, id) {
      var st = masteryMap[id] || defaultCardStat();
      var prev = st.status || '';
      st.status = (st.status === type) ? '' : type;
      if (st.status === 'review') st.next_due = todayStr();
      st.level = classifyLevel(st);
      masteryMap[id] = st;
      if (state.sortBy !== 'default') {
        var cardObj = allCards.find(function (c) { return c.id === id; });
        state.lastMovedNotice = {
          id: id,
          head: cardObj ? cardObj.head : id,
          type: type,
          nextStatus: st.status,
          prevStatus: prev
        };
      }
      emitAction({ kind: 'jp', type: type, id: id });
      render();
    }

    function applyReadingScript(useKana) {
      allCards.forEach(function (c) {
        if (Array.isArray(c.kanji)) {
          c.kanji.forEach(function (k) { switchItemScript(k, useKana); });
        }
      });
      if (etymology && Array.isArray(etymology.packs)) {
        etymology.packs.forEach(function (p) {
          if (Array.isArray(p.items)) {
            p.items.forEach(function (it) { switchItemScript(it, useKana); });
          }
        });
      }
    }

    function renderSortBar() {
      var btns = SORT_MODES.map(function (m) {
        var active = (state.sortBy === m.key);
        return (
          '<button type="button" class="jp-sort-btn" data-sort-by="' + esc(m.key) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
            esc(m.label) +
          '</button>'
        );
      }).join('');
      return (
        '<div class="jp-sort-bar" role="group" aria-label="카드 정렬 및 퀴즈 출제 순서">' +
          '<span class="jp-sort-label">정렬 · 출제순서</span>' +
          '<div class="jp-sort-btns">' + btns + '</div>' +
          '<button type="button" class="jp-sort-btn" style="margin-left:auto" data-kana-toggle="1" aria-pressed="' + (state.showKana ? 'true' : 'false') + '" title="한자의 일본어 읽기를 한글 발음 ↔ 일본어 가나(히라가나·카타카나)로 전환합니다">' +
            (state.showKana ? 'あ 가나로 보기 ON' : 'あ 가나로 보기') +
          '</button>' +
        '</div>'
      );
    }

    function renderMovedNotice() {
      var n = state.lastMovedNotice;
      if (!n) return '';
      var label = n.nextStatus === 'confirm' ? '외웠음 처리 · 아래로 이동됨'
        : n.nextStatus === 'review' ? '복습 표시 · 상단으로 이동됨'
        : '상태 해제됨';
      return (
        '<div class="jp-move-notice">' +
          '<span><strong lang="ja">' + esc(n.head) + '</strong> (' + esc(label) + ')</span>' +
          '<div class="jp-sort-btns">' +
            '<button type="button" class="jp-move-undo" data-undo-move="1">되돌리기</button>' +
            '<button type="button" class="jp-move-undo" data-dismiss-move="1">닫기</button>' +
          '</div>' +
        '</div>'
      );
    }

    function startQuiz(overrideKind) {
      var curCards = mode === 'strip' ? allCards : getActiveCards();
      if (!curCards.length) return;
      if (overrideKind === 'reading' || overrideKind === 'meaning') {
        state.quizKind = overrideKind;
      }
      state.conjDrill = null;
      state.roundNum += 1;
      var items = buildSmartQuiz(curCards, masteryMap, 5, {
        strategy: state.quizStrategy,
        quizKind: state.quizKind,
        sortBy: state.sortBy,
        getStatFn: function (c) { return getCardStat(c.id); },
        roundNum: state.roundNum,
        lastRoundMap: state.lastRoundMap,
        wrongRoundMap: state.wrongRoundMap
      });
      items.forEach(function (it) { state.lastRoundMap[it.card.id] = state.roundNum; });

      var preset = getPresetDef(state.tierPreset);
      var kindTitle = state.quizKind === 'meaning' ? '의미·뜻 퀴즈' : '읽기·발음 퀴즈';
      var sortTitle = getSortLabel(state.sortBy);
      state.quiz = {
        label: '[' + preset.label + '] ' + kindTitle + ' (' + sortTitle + ')',
        strategy: state.quizStrategy,
        quizKind: state.quizKind,
        items: items,
        idx: 0,
        answers: [],
        pickedOptIdx: null,
        combo: 0,
        done: false
      };
      if (mode === 'strip') state.stripOpen = true;
      render();
    }

    function answerWordQuiz(optIdx) {
      var q = state.quiz;
      if (!q || q.done || q.pickedOptIdx !== null) return;
      var cur = q.items[q.idx];
      if (!cur || !cur.options || optIdx < 0 || optIdx >= cur.options.length) return;
      var picked = cur.options[optIdx];
      var ok = !!(picked && picked.correct);
      q.pickedOptIdx = optIdx;
      q.combo = ok ? q.combo + 1 : 0;
      q.answers.push({ id: cur.card.id, type: cur.card.type, ok: ok });

      if (!ok) state.wrongRoundMap[cur.card.id] = state.roundNum;
      recordAnswerLocal(cur.card.id, ok, picked ? picked.main : '');
      emitAction({
        kind: 'jp',
        type: 'quiz_answer',
        id: cur.card.id,
        qmode: cur.qmode,
        choice: picked ? picked.main : '',
        ok: ok
      });
      render();
    }

    function finishWordQuiz() {
      var q = state.quiz;
      if (!q || q.done) return;
      q.done = true;
      var okCnt = q.answers.filter(function (a) { return a.ok; }).length;
      emitAction({
        kind: 'jp',
        type: 'quiz_done',
        score: okCnt,
        total: q.answers.length
      });
      render();
    }

    function nextWordQuiz() {
      var q = state.quiz;
      if (!q || q.done || q.pickedOptIdx === null) return;
      if (q.idx + 1 < q.items.length) {
        q.idx += 1;
        q.pickedOptIdx = null;
        render();
        return;
      }
      if (!state.quizLimit5) {
        var curCards = mode === 'strip' ? allCards : getActiveCards();
        if (curCards.length) {
          state.roundNum += 1;
          var more = buildSmartQuiz(curCards, masteryMap, 5, {
            strategy: state.quizStrategy,
            quizKind: q.quizKind || state.quizKind,
            sortBy: state.sortBy,
            getStatFn: function (c) { return getCardStat(c.id); },
            roundNum: state.roundNum,
            lastRoundMap: state.lastRoundMap,
            wrongRoundMap: state.wrongRoundMap
          });
          if (more.length) {
            more.forEach(function (it) { state.lastRoundMap[it.card.id] = state.roundNum; });
            q.items = q.items.concat(more);
            q.idx += 1;
            q.pickedOptIdx = null;
            render();
            return;
          }
        }
      }
      finishWordQuiz();
    }

    function generateEtyBatch(scope, packId) {
      if (!etymology || !etymology.packs) return null;
      var packsList = getActiveEtyPacks();
      var srcItems = [];
      var presetLbl = getPresetDef(state.tierPreset).label;
      var qLabel = '[' + presetLbl + '] 전체 한방 빈칸 퀴즈';
      if (scope === 'xref') {
        var weakSet = {};
        getActiveCards().forEach(function (c) {
          var st = getCardStat(c.id);
          if (st && st.seen > 0 && (classifyLevel(st) === 'weak' || st.wrong >= 2)) {
            (c.kanji || []).forEach(function (k) { if (k.char) weakSet[k.char] = true; });
          }
        });
        packsList.forEach(function (p) {
          (p.items || []).forEach(function (it) { if (weakSet[it.char]) srcItems.push(it); });
        });
        qLabel = '🔗 [' + presetLbl + '] 단어 취약 연동 한자 집중 퀴즈';
      } else if (scope === 'pack' && packId) {
        var pk = packsList.find(function (p) { return p.id === packId; });
        if (pk) {
          srcItems = pk.items || [];
          qLabel = '[' + presetLbl + '] ' + pk.name + ' 팩 한방 빈칸 퀴즈';
        }
      }
      if (!srcItems.length) {
        packsList.forEach(function (p) { (p.items || []).forEach(function (it) { srcItems.push(it); }); });
      }
      if (!srcItems.length) return null;

      var universe = [];
      packsList.forEach(function (p) { (p.items || []).forEach(function (it) { universe.push(it); }); });
      function parseP(formula) {
        if (!formula) return [];
        var inner = String(formula).replace(/^\[|\]$/g, '').trim();
        return inner.split('+').map(function (s) { return s.trim(); }).filter(Boolean).map(function (part) {
          var m = /^([\u2E80-\u2FDF\u3400-\u4DBF\u4E00-\u9FFF]+(?:×\d+)?)\s*(.*)$/.exec(part);
          if (!m) return { glyph: '', desc: '' };
          var rest = (m[2] || '').trim().replace(/^의\s*/, '');
          if (rest.startsWith('(') && rest.endsWith(')') && rest.indexOf(')') === rest.length - 1) rest = rest.slice(1, -1).trim();
          return { glyph: m[1], desc: rest };
        }).filter(function (p) { return p.glyph && p.desc; });
      }
      function kL(it) { return (it.kr_hun ? '(' + it.kr_hun + ') ' : '') + (it.kr_eum || ''); }
      function jL(it) { return (it.jp_kun ? '(' + it.jp_kun + ') ' : '') + (it.jp_on || ''); }
      function p4(ans, pool) {
        var u = {}; u[ans] = true;
        var w = [];
        shuffle(pool).forEach(function (x) {
          if (x && !u[x] && w.length < 3) { u[x] = true; w.push(x); }
        });
        return shuffle([{ text: ans, correct: true }].concat(w.map(function (x) { return { text: x, correct: false }; })));
      }
      var allParts = [], allKr = [], allJp = [], allKrHun = [], allJpKun = [], allJpOn = [];
      universe.forEach(function (u) {
        parseP(u.formula).forEach(function (p) { if (p.desc) allParts.push(p.desc); });
        if (kL(u)) allKr.push(kL(u));
        if (jL(u)) allJp.push(jL(u));
        if (u.kr_hun) allKrHun.push(u.kr_hun);
        if (u.jp_kun) allJpKun.push(u.jp_kun);
        if (u.jp_on) allJpOn.push(u.jp_on);
      });
      state.roundNum += 1;
      var picked = pickBySortMode(
        srcItems,
        function (it) { return 'kanji-' + it.char; },
        function (it) { return masteryMap['kanji-' + it.char] || defaultCardStat(); },
        Math.min(5, srcItems.length),
        state.sortBy,
        state.roundNum,
        state.lastRoundMap
      );
      picked.forEach(function (it) { state.lastRoundMap['kanji-' + it.char] = state.roundNum; });
      qLabel = qLabel + ' (' + getSortLabel(state.sortBy) + ')';
      var items = picked.map(function (it) {
        var parts = parseP(it.formula);
        var slots = parts.map(function (p) {
          var autoSkip = isPartMastered(p.glyph);
          return {
            kind: 'part', glyph: p.glyph,
            prompt: '부품 [' + p.glyph + ']의 뜻은?',
            answer: p.desc, options: p4(p.desc, allParts),
            picked: autoSkip ? -1 : null,
            ok: autoSkip ? true : null,
            autoSkipped: autoSkip
          };
        });
        var canPair = !!(it.kr_hun && it.jp_kun && it.kr_eum && it.jp_on);
        var roll = canPair ? Math.floor(Math.random() * 4) : Math.floor(Math.random() * 2);
        if (roll < 2) {
          var krSlot = { kind: 'kr', glyph: it.char, prompt: '완성 한자 [' + it.char + ']의 한국 훈·음은?', answer: kL(it), options: p4(kL(it), allKr), picked: null, ok: null };
          var jpSlot = { kind: 'jp', glyph: it.char, prompt: '완성 한자 [' + it.char + ']의 일본 훈·음독은?', answer: jL(it), options: p4(jL(it), allJp), picked: null, ok: null };
          if (roll === 0) slots.push(krSlot, jpSlot);
          else slots.push(jpSlot, krSlot);
        } else if (roll === 2) {
          var hunToKun = { kind: 'pair_kun', glyph: it.char, prefix: '(' + it.kr_hun + ')', prompt: '[' + it.char + '] 뜻 "' + it.kr_hun + '"의 일본어 훈독은?', answer: it.jp_kun, options: p4(it.jp_kun, allJpKun), picked: null, ok: null };
          var eumToOn = { kind: 'pair_on', glyph: it.char, prefix: it.kr_eum, prompt: '[' + it.char + '] 한국 음 "' + it.kr_eum + '"의 일본어 음독은?', answer: it.jp_on, options: p4(it.jp_on, allJpOn), picked: null, ok: null };
          if (Math.random() < 0.5) slots.push(hunToKun, eumToOn);
          else slots.push(eumToOn, hunToKun);
        } else {
          var kunToHun = { kind: 'pair_hun', glyph: it.char, prefix: '(' + it.jp_kun + ')', prompt: '[' + it.char + '] 일본 훈독 "' + it.jp_kun + '"의 한국어 뜻은?', answer: it.kr_hun, options: p4(it.kr_hun, allKrHun), picked: null, ok: null };
          var eumToOn2 = { kind: 'pair_on', glyph: it.char, prefix: it.kr_eum, prompt: '[' + it.char + '] 한국 음 "' + it.kr_eum + '"의 일본어 음독은?', answer: it.jp_on, options: p4(it.jp_on, allJpOn), picked: null, ok: null };
          if (Math.random() < 0.5) slots.push(kunToHun, eumToOn2);
          else slots.push(eumToOn2, kunToHun);
        }
        return { item: it, parts: parts, slots: slots, recorded: false };
      });
      return { label: qLabel, items: items };
    }

    function answerEtySlot(oi) {
      var eq = state.etyQuiz;
      if (!eq || eq.done) return;
      var curE = eq.items[eq.idx];
      var sl = curE && curE.slots[eq.activeSlot];
      if (!sl || sl.picked !== null) return;
      if (!sl.options || oi < 0 || oi >= sl.options.length) return;
      var chosen = sl.options[oi];
      var curSlotIdx = eq.activeSlot;
      var numCircles = ['①', '②', '③', '④', '⑤', '⑥'];
      sl.picked = oi;
      sl.ok = !!(chosen && chosen.correct);
      if (sl.kind === 'part' && sl.glyph) {
        var partId = 'part-' + sl.glyph;
        recordAnswerLocal(partId, sl.ok, chosen ? chosen.text : '');
        emitAction({
          kind: 'jp',
          type: 'quiz_answer',
          id: partId,
          qmode: 'ety_part',
          choice: chosen ? chosen.text : '',
          ok: sl.ok
        });
      }
      eq.lastFeedback = {
        qIdx: eq.idx,
        slotIdx: curSlotIdx,
        ok: sl.ok,
        text: sl.ok
          ? ('✓ ' + (numCircles[curSlotIdx] || (curSlotIdx + 1)) + ' [' + sl.glyph + '] ' + sl.answer + ' — 성공!')
          : ('✕ ' + (numCircles[curSlotIdx] || (curSlotIdx + 1)) + ' [' + sl.glyph + '] 오답 — 정답: ' + sl.answer)
      };
      var nextEmpty = curE.slots.findIndex(function (x) { return x.picked === null; });
      if (nextEmpty >= 0) {
        eq.activeSlot = nextEmpty;
      } else if (!curE.recorded) {
        curE.recorded = true;
        var allOk = curE.slots.every(function (x) { return x.ok; });
        var it0 = curE.item;
        eq.results.push({
          char: it0.char,
          kr: (it0.kr_hun ? '(' + it0.kr_hun + ') ' : '') + (it0.kr_eum || ''),
          jp: (it0.jp_kun ? '(' + it0.jp_kun + ') ' : '') + (it0.jp_on || ''),
          ok: allOk
        });
        var kid = 'kanji-' + it0.char;
        if (!allOk) state.wrongRoundMap[kid] = state.roundNum;
        recordAnswerLocal(kid, allOk, curE.slots.map(function (x) { return x.ok ? 'O' : 'X'; }).join(''));
        emitAction({
          kind: 'jp',
          type: 'quiz_answer',
          id: kid,
          qmode: 'ety_fill',
          choice: curE.slots.map(function (x) { return x.ok ? 'O' : 'X'; }).join(''),
          ok: allOk
        });
      }
      render();
    }

    function finishEtyQuiz() {
      var eq = state.etyQuiz;
      if (!eq || eq.done) return;
      eq.done = true;
      eq.lastFeedback = null;
      render();
    }

    function nextEtyQuiz() {
      var eq = state.etyQuiz;
      if (!eq || eq.done) return;
      var cur = eq.items[eq.idx];
      if (!cur || !cur.slots.every(function (s) { return s.picked !== null; })) return;
      eq.lastFeedback = null;
      if (eq.idx + 1 < eq.items.length) {
        eq.idx += 1;
        var nextSlots = eq.items[eq.idx].slots || [];
        var firstOpenNext = nextSlots.findIndex(function (s) { return s.picked === null; });
        eq.activeSlot = firstOpenNext >= 0 ? firstOpenNext : 0;
        render();
        return;
      }
      if (!state.etyLimit5) {
        var batch = generateEtyBatch(eq.scope || 'all', eq.sourcePackId || '');
        if (batch && batch.items.length) {
          eq.items = eq.items.concat(batch.items);
          eq.idx += 1;
          var ns = eq.items[eq.idx].slots || [];
          var fo = ns.findIndex(function (s) { return s.picked === null; });
          eq.activeSlot = fo >= 0 ? fo : 0;
          render();
          return;
        }
      }
      finishEtyQuiz();
    }

    function startConjDrill(overrideForm) {
      if (overrideForm) state.conjForm = overrideForm;
      var verbs = getActiveConjVerbs();
      if (!verbs.length) return;
      state.quiz = null;
      state.conjRoundNum += 1;
      var items = buildConjDrill(verbs, masteryMap, state.conjForm, 10, {
        roundNum: state.conjRoundNum,
        verbLastRound: state.conjVerbLastRound,
        cooldownRounds: 2,
        sortBy: state.sortBy
      });
      if (!items.length) return;
      items.forEach(function (it) {
        state.conjVerbLastRound[it.card.id] = state.conjRoundNum;
      });
      state.conjDrill = {
        formMode: state.conjForm,
        items: items,
        idx: 0,
        pickedSide: null,
        answers: [],
        combo: 0,
        done: false,
        slideSeq: 1
      };
      render();
    }

    function answerConjDrill(side) {
      var d = state.conjDrill;
      if (!d || d.done || d.pickedSide !== null) return;
      if (side !== 'left' && side !== 'right') return;
      var item = d.items[d.idx];
      var ok = (side === item.correctSide);
      var pickedText = (side === 'left') ? item.left : item.right;
      d.pickedSide = side;
      if (ok) d.combo += 1;
      else d.combo = 0;
      d.answers.push({
        id: item.statKey,
        cardId: item.card.id,
        head: item.card.conj_head || item.card.head,
        meaning: item.card.meaning,
        formKey: item.formKey,
        answer: item.answer,
        picked: pickedText,
        ok: ok
      });
      recordAnswerLocal(item.statKey, ok, pickedText);
      emitAction({
        kind: 'jp',
        type: 'quiz_answer',
        id: item.statKey,
        qmode: 'conj_' + item.formKey,
        choice: pickedText,
        ok: ok
      });
      render();
    }

    function finishConjDrill() {
      var d = state.conjDrill;
      if (!d || d.done) return;
      d.done = true;
      var okCnt = d.answers.filter(function (a) { return a.ok; }).length;
      emitAction({
        kind: 'jp',
        type: 'quiz_done',
        score: okCnt,
        total: d.answers.length
      });
      render();
    }

    function nextConjDrill() {
      var d = state.conjDrill;
      if (!d || d.done || d.pickedSide === null) return;
      if (d.idx + 1 < d.items.length) {
        d.idx += 1;
        d.pickedSide = null;
        d.slideSeq += 1;
        render();
        return;
      }
      if (!state.conjLimit10) {
        var verbs = getActiveConjVerbs();
        if (verbs.length) {
          state.conjRoundNum += 1;
          var more = buildConjDrill(verbs, masteryMap, d.formMode, 10, {
            roundNum: state.conjRoundNum,
            verbLastRound: state.conjVerbLastRound,
            cooldownRounds: 2,
            sortBy: state.sortBy
          });
          if (more.length) {
            more.forEach(function (it) {
              state.conjVerbLastRound[it.card.id] = state.conjRoundNum;
            });
            d.items = d.items.concat(more);
            d.idx += 1;
            d.pickedSide = null;
            d.slideSeq += 1;
            render();
            return;
          }
        }
      }
      finishConjDrill();
    }

    function renderTierBar() {
      var btnsHtml = TIER_PRESETS.map(function (p) {
        var cnt = allCards.filter(function (c) {
          return p.tiers.indexOf(c.tier || 'intermediate') !== -1;
        }).length;
        var active = (state.tierPreset === p.key);
        return (
          '<button type="button" class="jp-tier-btn" data-tier-preset="' + esc(p.key) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
            esc(p.label) + ' <span class="jp-tier-cnt">' + cnt + '</span>' +
          '</button>'
        );
      }).join('');

      return (
        '<div class="jp-tier-bar" role="group" aria-label="출제 난이도 5단계 조합">' +
          '<div class="jp-tier-btns">' + btnsHtml + '</div>' +
          '<div class="jp-tier-meta">저장소 3개: 초급 ' + storageCounts.beginner + ' · 중급 ' + storageCounts.intermediate + ' · 상급 ' + storageCounts.advanced + '</div>' +
        '</div>'
      );
    }

    function getFormLabel(fk) {
      for (var i = 0; i < CONJ_FORMS.length; i++) {
        if (CONJ_FORMS[i].key === fk) return CONJ_FORMS[i].label;
      }
      return fk;
    }

    function renderConjDrillBox() {
      var d = state.conjDrill;
      if (!d || !d.items.length) return '';

      var verbs = getActiveConjVerbs();
      var formStats = {};
      var totalClearedSlots = 0;
      var totalWeakSlots = 0;
      CONJ_FORM_KEYS.forEach(function (fk) {
        var cleared = 0, weak = 0;
        verbs.forEach(function (v) {
          var st = masteryMap[v.id + ':' + fk];
          if (!st || !st.seen) return;
          var lv = classifyLevel(st);
          if (lv === 'weak') weak += 1;
          else cleared += 1;
        });
        formStats[fk] = { cleared: cleared, weak: weak };
        totalClearedSlots += cleared;
        totalWeakSlots += weak;
      });

      var formPillsHtml = CONJ_FORMS.map(function (f) {
        var active = (d.formMode === f.key);
        var metaText = '';
        if (f.key === 'mix') {
          metaText = ' ' + totalClearedSlots + '/' + (verbs.length * CONJ_FORM_KEYS.length);
        } else {
          var fs = formStats[f.key] || { cleared: 0, weak: 0 };
          metaText = ' ' + fs.cleared + '/' + verbs.length + (fs.weak ? (' · 취약' + fs.weak) : '');
        }
        return (
          '<button type="button" class="jp-conj-form-btn" data-conj-form="' + esc(f.key) + '" aria-pressed="' + (active ? 'true' : 'false') + '" title="' + esc(f.hint) + '">' +
            esc(f.label) + '<span class="jp-conj-fstat">' + esc(metaText) + '</span>' +
          '</button>'
        );
      }).join('');

      if (d.done) {
        var okCnt = d.answers.filter(function (a) { return a.ok; }).length;
        var missed = d.answers.filter(function (a) { return !a.ok; });
        var missedHtml = missed.length
          ? '<div class="jp-conj-missed">' +
              '<div class="jp-conj-missed-title">틀린 문제 복습 (' + missed.length + '건)</div>' +
              missed.map(function (m) {
                var headBtn = m.cardId
                  ? '<button type="button" class="jp-ety-word-chip" data-jump-word="' + esc(m.cardId) + '" title="이 동사 카드로 바로가기" lang="ja">' + esc(m.head) + ' ↗</button>'
                  : '<strong lang="ja">' + esc(m.head) + '</strong>';
                return '<div class="jp-conj-missed-row">' +
                  '<span class="jp-conj-m-tag">' + esc(getFormLabel(m.formKey)) + '</span>' +
                  headBtn + ' (' + esc(m.meaning) + ') → ' +
                  '<span class="jp-stat-ok" lang="ja">' + esc(m.answer) + '</span>' +
                  ' <span class="jp-stat-no">(내 선택: ' + esc(m.picked) + ')</span>' +
                '</div>';
              }).join('') +
            '</div>'
          : '<div class="jp-conj-allok">이번 세트 전부 맞혔습니다!</div>';

        return (
          '<section class="jp-conj-box" style="--jp-qscale:' + state.quizScale + '" aria-label="동사 활용 드릴 결과">' +
            '<div class="jp-quiz-head">' +
              '<div class="jp-quiz-heading">⚡ 동사 활용 드릴 완료 · ' + okCnt + ' / ' + d.items.length + ' 정답</div>' +
              '<button type="button" class="jp-mini-btn" data-conj-close="1">닫기</button>' +
            '</div>' +
            '<div class="jp-conj-forms">' + formPillsHtml + '</div>' +
            missedHtml +
            '<div class="jp-conj-done-actions">' +
              '<button type="button" class="jp-quiz-cta" data-conj-start="' + esc(d.formMode) + '">⚡ 다시 풀기</button>' +
              '<button type="button" class="jp-mini-btn" data-conj-close="1">목록으로</button>' +
            '</div>' +
          '</section>'
        );
      }

      var item = d.items[d.idx];
      var solved = (d.pickedSide !== null);
      var isOk = solved && (d.pickedSide === item.correctSide);
      var runOk = d.answers.filter(function (a) { return a.ok; }).length;
      var runNo = d.answers.length - runOk;
      var headingText = state.conjLimit10
        ? ('⚡ 동사 활용 드릴 · 문제 ' + (d.idx + 1) + ' / ' + d.items.length)
        : ('⚡ 동사 활용 드릴 (∞ 무한) · ' + (d.idx + 1) + '번 (맞힘 ' + runOk + ' · 틀림 ' + runNo + ')');

      function sideState(side) {
        if (!solved) return '';
        if (side === item.correctSide) return 'ok';
        if (side === d.pickedSide) return 'no';
        return 'dim';
      }

      var nextBtnLabel = (!state.conjLimit10 || d.idx + 1 < d.items.length)
        ? '다음 문제 풀기 (ㅓ) →'
        : '결과 보기 (ㅓ) →';

      var conjKanjiPills = ((item.card && item.card.kanji) || []).map(function (k) {
        return '<button type="button" class="jp-ek-pill" data-jump-kanji="' + esc(k.char) + '" title="' + esc(k.char) + ' 부수·어원 팩으로 바로가기" lang="ja"><strong>' + esc(k.char) + '</strong> ' +
          esc((k.kr_hun ? '(' + k.kr_hun + ') ' : '') + k.kr_eum) + ' · ' +
          esc((k.jp_kun ? '(' + k.jp_kun + ') ' : '') + k.jp_on) + ' ↗</button>';
      }).join('');
      var conjWordLink = item.card && item.card.id
        ? '<button type="button" class="jp-ek-pill" data-jump-word="' + esc(item.card.id) + '" title="이 동사 카드로 바로가기" lang="ja">' + esc(item.card.conj_head || item.card.head) + ' 카드 ↗</button>'
        : '';
      var conjLinksHtml = (conjKanjiPills || conjWordLink)
        ? '<div class="jp-explain-kanji">' + conjKanjiPills + conjWordLink + '</div>'
        : '';

      var feedbackHtml = solved
        ? '<div class="jp-conj-fb" data-ok="' + (isOk ? 'true' : 'false') + '">' +
            '<div class="jp-conj-fb-head">' +
              (isOk ? '✓ 정답입니다!' : '✗ 아쉽습니다! 정답은 「' + esc(item.answer) + '」') +
              (d.combo >= 2 ? ' <span class="jp-conj-combo">🔥 ' + d.combo + '연속</span>' : '') +
            '</div>' +
            '<div class="jp-conj-fb-exp">' + esc(item.explain) + '</div>' +
            conjLinksHtml +
            '<button type="button" class="jp-conj-next-btn" data-conj-next="1">' + nextBtnLabel + '</button>' +
          '</div>'
        : '<div class="jp-conj-keyhint">키보드 단축키: 왼쪽 <strong>ㅇ</strong>(D) · 오른쪽 <strong>ㅏ</strong>(K) · 다음 문제 <strong>ㅓ</strong>(J) / 클릭도 가능</div>';

      return (
        '<section class="jp-conj-box" style="--jp-qscale:' + state.quizScale + '" aria-label="동사 활용 2지선다 드릴">' +
          '<div class="jp-quiz-head">' +
            '<div class="jp-quiz-heading">' + esc(headingText) + '</div>' +
            '<div class="jp-toolbar-right">' +
              renderQuizScaleCtrl() +
              '<button type="button" class="jp-mini-btn" data-conj-limit-toggle="1" aria-pressed="' + (state.conjLimit10 ? 'true' : 'false') + '" title="켜면 10문제마다 끊어서 결과를 보여줍니다">' +
                (state.conjLimit10 ? '10문제 끊기 ON' : '∞ 무한 모드') +
              '</button>' +
              (d.answers.length > 0 ? '<button type="button" class="jp-mini-btn" data-conj-finish="1">결과 보고 끝내기</button>' : '') +
              '<button type="button" class="jp-mini-btn" data-conj-close="1">닫기</button>' +
            '</div>' +
          '</div>' +
          '<div class="jp-conj-forms">' + formPillsHtml + '</div>' +
          '<div class="jp-conj-card jp-slide-in" data-slide="' + d.slideSeq + '">' +
            '<div class="jp-conj-prompt-top">' +
              '<span class="jp-conj-form-badge">' + esc(getFormLabel(item.formKey)) + '</span>' +
              '<span class="jp-conj-meaning">' + esc(item.card.meaning) + '</span>' +
            '</div>' +
            '<div class="jp-conj-word" lang="ja">' + esc(item.card.conj_head || item.card.head) + '</div>' +
            '<div class="jp-conj-read">' + esc(item.card.reading_kana) + ' · ' + esc(item.card.reading_ko) + '</div>' +
            '<div class="jp-conj-choices">' +
              '<button type="button" class="jp-conj-opt" data-conj-pick="left" data-state="' + sideState('left') + '"' + (solved ? ' disabled' : '') + '>' +
                '<span class="jp-conj-keycap">ㅇ</span>' +
                '<span class="jp-conj-opt-text" lang="ja">' + esc(item.left) + '</span>' +
              '</button>' +
              '<button type="button" class="jp-conj-opt" data-conj-pick="right" data-state="' + sideState('right') + '"' + (solved ? ' disabled' : '') + '>' +
                '<span class="jp-conj-keycap">ㅏ</span>' +
                '<span class="jp-conj-opt-text" lang="ja">' + esc(item.right) + '</span>' +
              '</button>' +
            '</div>' +
            feedbackHtml +
          '</div>' +
        '</section>'
      );
    }

    function renderLedgerBox() {
      if (!state.showLedger) return '';
      var curCards = getActiveCards();
      var rows = curCards.map(function (c) {
        var st = getCardStat(c.id);
        var rate = st.seen > 0 ? Math.round((st.correct / st.seen) * 100) : 999;
        return { card: c, st: st, rate: rate };
      }).sort(function (a, b) {
        // 정답률 낮은 순 (0% -> 25% -> 44%) -> 틀린 횟수 많은 순 -> 미학습 맨 뒤
        if (a.rate !== b.rate) return a.rate - b.rate;
        if (b.st.wrong !== a.st.wrong) return b.st.wrong - a.st.wrong;
        if (a.st.seen !== b.st.seen) return a.st.seen - b.st.seen;
        return a.card.id.localeCompare(b.card.id);
      });

      var trs = rows.map(function (r) {
        var lv = classifyLevel(r.st);
        return (
          '<tr>' +
            '<td lang="ja"><strong>' + esc(r.card.conj_head || r.card.head) + '</strong></td>' +
            '<td>' + esc(r.card.reading_ko) + ' · ' + esc(r.card.meaning) + '</td>' +
            '<td><span class="jp-lvl-chip" data-lv="' + esc(lv) + '">' + esc(LEVEL_LABELS[lv]) + '</span></td>' +
            '<td>' + r.st.seen + '회</td>' +
            '<td class="jp-stat-ok">' + r.st.correct + '</td>' +
            '<td class="jp-stat-no">' + r.st.wrong + '</td>' +
            '<td>' + (r.rate <= 100 ? r.rate + '%' : '-') + '</td>' +
            '<td>' + esc(r.st.last_seen || '-') + '</td>' +
          '</tr>'
        );
      }).join('');

      return (
        '<section class="jp-ledger-box" aria-label="카드별 누적 기록표">' +
          '<div class="jp-quiz-head">' +
            '<div class="jp-quiz-heading">📊 카드별 누적 전적표 (정답률 낮은 순 · 원본: scratch/jp_module/jp_history.jsonl)</div>' +
            '<button type="button" class="jp-mini-btn" data-ledger-toggle="1">닫기</button>' +
          '</div>' +
          '<div class="jp-ledger-wrap">' +
            '<table class="jp-ledger-tbl">' +
              '<thead><tr><th>한자</th><th>발음 · 뜻</th><th>상태</th><th>총 시도</th><th>맞힘</th><th>틀림</th><th>정답률</th><th>최근 풀이</th></tr></thead>' +
              '<tbody>' + trs + '</tbody>' +
            '</table>' +
          '</div>' +
        '</section>'
      );
    }

    function renderMasteryBar() {
      var curCards = getActiveCards();
      if (!curCards.length) return '';
      var cnt = { mastered: 0, familiar: 0, learning: 0, weak: 0, new: 0 };
      curCards.forEach(function (c) {
        var st = getCardStat(c.id);
        var lv = classifyLevel(st);
        cnt[lv] = (cnt[lv] || 0) + 1;
      });
      var tot = curCards.length;
      var segs = ['mastered', 'familiar', 'learning', 'weak', 'new'].map(function (lv) {
        var w = ((cnt[lv] / tot) * 100).toFixed(1);
        return '<div class="jp-m-seg" data-lv="' + lv + '" style="width:' + w + '%" title="' + LEVEL_LABELS[lv] + ' ' + cnt[lv] + '장"></div>';
      }).join('');

      return (
        '<div class="jp-mastery-panel">' +
          '<div class="jp-mastery-top">' +
            '<span class="jp-mastery-title">내 숙달도 현황 (전체 ' + tot + '장 · 취약/미학습 우선 출제)</span>' +
            '<div class="jp-mastery-counts">' +
              '<span>숙달 <strong>' + cnt.mastered + '</strong></span>' +
              '<span>익숙 <strong>' + cnt.familiar + '</strong></span>' +
              '<span>학습중 <strong>' + cnt.learning + '</strong></span>' +
              '<span>취약 <strong>' + cnt.weak + '</strong></span>' +
              '<span>미학습 <strong>' + cnt.new + '</strong></span>' +
            '</div>' +
          '</div>' +
          '<div class="jp-m-bar">' + segs + '</div>' +
        '</div>'
      );
    }

    function renderQuizBox() {
      var q = state.quiz;
      if (!q || !q.items.length) return '';
      var total = q.items.length;

      if (q.done) {
        var answeredTotal = Math.max(1, q.answers.length);
        var okCount = q.answers.filter(function (a) { return a.ok; }).length;
        var pct = Math.round((okCount / answeredTotal) * 100);
        var r = 40, circ = 2 * Math.PI * r;
        var offset = circ * (1 - okCount / answeredTotal);

        var byType = { jukugo: [0, 0], noun: [0, 0], adj: [0, 0], verb: [0, 0] };
        q.answers.forEach(function (a) {
          if (byType[a.type]) {
            byType[a.type][1] += 1;
            if (a.ok) byType[a.type][0] += 1;
          }
        });

        var barsHtml = Object.keys(byType).filter(function (k) { return byType[k][1] > 0; }).map(function (k) {
          var hit = byType[k][0], tot = byType[k][1];
          var w = Math.round((hit / tot) * 100);
          return (
            '<div class="jp-bar-row">' +
              '<span>' + esc(TYPE_LABELS[k]) + '</span>' +
              '<div class="jp-bar-track"><div class="jp-bar-fill" style="width:' + w + '%"></div></div>' +
              '<span style="text-align:right;font-variant-numeric:tabular-nums">' + hit + '/' + tot + '</span>' +
            '</div>'
          );
        }).join('');

        var missed = q.answers.filter(function (a) { return !a.ok; }).map(function (a) {
          return cards.find(function (c) { return c.id === a.id; });
        }).filter(Boolean);

        var missHtml = missed.length
          ? '<div>' +
              '<div class="jp-quiz-sub" style="margin-bottom:6px">틀린 카드 (' + missed.length + '장) — 자동으로 취약 가중치가 올라가 다음 퀴즈에 우선 출제됩니다</div>' +
              '<div class="jp-miss-list">' +
                missed.map(function (m) {
                  return '<button type="button" class="jp-miss-chip" data-jump-word="' + esc(m.id) + '" title="이 단어 카드로 바로가기" lang="ja">' + esc(m.head) + ' · ' + esc(m.reading_ko) + ' (' + esc(m.meaning) + ') ↗</button>';
                }).join('') +
              '</div>' +
            '</div>'
          : '<div class="jp-explain-body">출제된 ' + total + '문제를 모두 맞혔습니다. 연속 정답 카드의 출제 간격이 자동으로 늘어났습니다.</div>';

        return (
          '<section class="jp-quiz-box" style="--jp-qscale:' + state.quizScale + '" aria-label="퀴즈 결과">' +
            '<div class="jp-quiz-head">' +
              '<div class="jp-quiz-heading">' + esc(q.label) + ' · 성적표</div>' +
              '<button type="button" class="jp-mini-btn" data-quiz-close="1">닫기</button>' +
            '</div>' +
            '<div class="jp-res-grid">' +
              '<div class="jp-score-ring">' +
                '<svg viewBox="0 0 96 96">' +
                  '<circle class="jp-ring-bg" cx="48" cy="48" r="' + r + '"></circle>' +
                  '<circle class="jp-ring-fg" cx="48" cy="48" r="' + r + '" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + offset.toFixed(1) + '"></circle>' +
                '</svg>' +
                '<div class="jp-score-center">' +
                  '<span class="jp-score-num">' + pct + '점</span>' +
                  '<span class="jp-score-den">' + okCount + ' / ' + q.answers.length + '</span>' +
                '</div>' +
              '</div>' +
              '<div class="jp-bars">' + barsHtml + '</div>' +
            '</div>' +
            missHtml +
            '<div class="jp-quiz-foot">' +
              (missed.length ? '<button type="button" class="jp-mini-btn" data-quiz-mark-miss="1">↻ 틀린 ' + missed.length + '장 복습 표시</button>' : '') +
              '<button type="button" class="jp-quiz-cta" data-quiz-start="smart">⚡ 다음 5문제 풀기 (중복 방지)</button>' +
            '</div>' +
          '</section>'
        );
      }

      var item = q.items[q.idx];
      var solved = q.pickedOptIdx !== null;
      var ringR = 18, ringCirc = 2 * Math.PI * ringR;
      var progress = (q.idx + (solved ? 1 : 0)) / total;
      var ringOffset = ringCirc * (1 - progress);

      var dotsHtml = q.items.map(function (_, i) {
        var st = '';
        if (i < q.answers.length) st = q.answers[i].ok ? 'ok' : 'no';
        else if (i === q.idx) st = 'cur';
        return '<span class="jp-qdot" data-st="' + st + '"></span>';
      }).join('');

      var QUIZ_KEYCAPS = ['ㅇ', 'ㄹ', 'ㅓ', 'ㅏ'];
      var optsHtml = item.options.map(function (o, i) {
        var res = '';
        if (solved) {
          if (o.correct) res = 'correct';
          else if (i === q.pickedOptIdx) res = 'wrong';
        }
        var kc = QUIZ_KEYCAPS[i] || String(i + 1);
        return (
          '<button type="button" class="jp-quiz-opt" data-quiz-opt="' + i + '" data-res="' + res + '"' + (solved ? ' disabled' : '') + '>' +
            '<span class="jp-quiz-keycap">' + esc(kc) + '</span>' +
            '<span>' + esc(o.main) + '</span>' +
            (o.sub ? '<span class="jp-opt-sub">' + esc(o.sub) + '</span>' : '') +
          '</button>'
        );
      }).join('');

      var explainHtml = '';
      if (solved) {
        var picked = item.options[q.pickedOptIdx];
        var ok = picked && picked.correct;
        var c = item.card;
        var curStat = getCardStat(c.id);
        var kanjiPills = (c.kanji || []).map(function (k) {
          return '<button type="button" class="jp-ek-pill" data-jump-kanji="' + esc(k.char) + '" title="' + esc(k.char) + ' 부수·어원 팩으로 바로가기" lang="ja"><strong>' + esc(k.char) + '</strong> ' +
            esc((k.kr_hun ? '(' + k.kr_hun + ') ' : '') + k.kr_eum) + ' · ' +
            esc((k.jp_kun ? '(' + k.jp_kun + ') ' : '') + k.jp_on) + ' ↗</button>';
        }).join('');
        var wordCardPill = c.id
          ? '<button type="button" class="jp-ek-pill" data-jump-word="' + esc(c.id) + '" title="이 단어 카드로 바로가기" lang="ja">' + esc(c.head) + ' 카드 ↗</button>'
          : '';
        var nextQLabel = (!state.quizLimit5 || q.idx + 1 < total)
          ? '다음 문제 풀기 (ㅓ) →'
          : '결과 성적표 보기 (ㅓ) →';
        explainHtml =
          '<div class="jp-explain">' +
            '<div class="jp-explain-head">' + (ok ? '✓ 맞았습니다!' : '✕ 틀렸습니다 — 정답: ' + esc(item.answerMain)) +
              (item.isAmbush ? ' <span class="jp-combo-pill">⚡ 기습 복습</span>' : '') +
            '</div>' +
            '<div class="jp-explain-body">' +
              '<strong lang="ja">' + esc(c.head) + '</strong> · ' + esc(c.reading_ko) +
              (c.reading_kana ? ' (' + esc(c.reading_kana) + ')' : '') + ' — <strong>' + esc(c.meaning) + '</strong>' +
              ' <span style="color:var(--muted)">(총 ' + curStat.seen + '회 · 맞힘 ' + curStat.correct + ' · 틀림 ' + curStat.wrong + ')</span>' +
              '<div class="jp-explain-kanji">' + kanjiPills + wordCardPill + '</div>' +
              (c.margin_note ? '<div style="margin-top:6px">' + esc(c.margin_note) + '</div>' : '') +
            '</div>' +
            '<div class="jp-quiz-foot">' +
              '<button type="button" class="jp-quiz-cta" data-quiz-next="1">' + nextQLabel + '</button>' +
            '</div>' +
          '</div>';
      } else {
        explainHtml = '<div class="jp-conj-keyhint">키보드 단축키: 1번 <strong>ㅇ</strong>(D) · 2번 <strong>ㄹ</strong>(F) · 3번 <strong>ㅓ</strong>(J) · 4번 <strong>ㅏ</strong>(K) · 다음 문제 <strong>ㅓ</strong>(J) / 클릭도 가능</div>';
      }

      var qRunOk = q.answers.filter(function (a) { return a.ok; }).length;
      var qRunNo = q.answers.length - qRunOk;
      var ringText = state.quizLimit5 ? ((q.idx + 1) + '/' + total) : String(q.idx + 1);
      var qHeading = state.quizLimit5
        ? q.label
        : (q.label + ' (∞ 무한 · 맞힘 ' + qRunOk + ' · 틀림 ' + qRunNo + ')');

      return (
        '<section class="jp-quiz-box" style="--jp-qscale:' + state.quizScale + '" aria-label="맞춤 일본어 퀴즈">' +
          '<div class="jp-quiz-head">' +
            '<div class="jp-quiz-title-wrap">' +
              '<div class="jp-ring-wrap">' +
                '<svg class="jp-ring-svg" viewBox="0 0 46 46">' +
                  '<circle class="jp-ring-bg" cx="23" cy="23" r="' + ringR + '"></circle>' +
                  '<circle class="jp-ring-fg" cx="23" cy="23" r="' + ringR + '" stroke-dasharray="' + ringCirc.toFixed(1) + '" stroke-dashoffset="' + ringOffset.toFixed(1) + '"></circle>' +
                '</svg>' +
                '<div class="jp-ring-txt">' + esc(ringText) + '</div>' +
              '</div>' +
              '<div class="jp-quiz-meta">' +
                '<div class="jp-quiz-heading">' + esc(qHeading) + '</div>' +
                '<div class="jp-quiz-dots">' + (state.quizLimit5 ? dotsHtml : '') + (q.combo >= 2 ? ' <span class="jp-combo-pill">' + q.combo + '연속</span>' : '') + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="jp-toolbar-right">' +
              renderQuizScaleCtrl() +
              '<button type="button" class="jp-mini-btn" data-quiz-limit-toggle="1" aria-pressed="' + (state.quizLimit5 ? 'true' : 'false') + '" title="켜면 5문제마다 끊어서 성적표를 보여줍니다">' +
                (state.quizLimit5 ? '5문제 끊기 ON' : '∞ 무한 모드') +
              '</button>' +
              (q.answers.length > 0 ? '<button type="button" class="jp-mini-btn" data-quiz-finish="1">결과 보고 끝내기</button>' : '') +
              '<button type="button" class="jp-mini-btn" data-quiz-close="1">닫기</button>' +
            '</div>' +
          '</div>' +
          renderDiagram(item, solved) +
          '<div class="jp-qprompt">' + esc(item.prompt) + '</div>' +
          '<div class="jp-choices">' + optsHtml + '</div>' +
          explainHtml +
        '</section>'
      );
    }

    function renderStrip() {
      if (!cards.length) {
        root.innerHTML = '<div class="jp-empty">표시할 일본어 카드가 아직 없어요.</div>';
        return;
      }
      var card = cards[state.stripIdx] || cards[0];
      var st = getCardStat(card.id);
      var typeLabel = TYPE_LABELS[card.type] || '일본어';
      var navHtml = state.quiz ? '' : (
        '<div class="jp-strip-nav">' +
          '<button type="button" class="jp-mini-btn" data-strip-move="-1">← 이전 카드</button>' +
          '<span>' + (state.stripIdx + 1) + ' / ' + cards.length + '장</span>' +
          '<button type="button" class="jp-mini-btn" data-strip-move="1">다음 카드 →</button>' +
        '</div>'
      );

      root.innerHTML =
        '<section class="jp-strip" data-open="' + (state.stripOpen ? 'true' : 'false') + '">' +
          '<div style="display:flex;align-items:center;gap:6px;padding-right:10px">' +
            '<button type="button" class="jp-strip-summary" data-strip-toggle="1" aria-expanded="' + (state.stripOpen ? 'true' : 'false') + '">' +
              '<span class="jp-strip-left">' +
                '<span class="jp-badge">오늘의 일본어</span>' +
                '<span class="jp-strip-head" lang="ja">' + esc(card.head) + '</span>' +
                '<span class="jp-strip-hint">' + esc(typeLabel) + ' · ' + esc(LEVEL_LABELS[st.level] || '미학습') + '</span>' +
              '</span>' +
              '<span class="jp-strip-right">' +
                '<span>' + (state.stripIdx + 1) + '/' + cards.length + '</span>' +
                '<span class="jp-strip-chev">▼</span>' +
              '</span>' +
            '</button>' +
            '<button type="button" class="jp-quiz-cta" style="flex-shrink:0;min-height:34px;padding:4px 10px;font-size:12px" data-quiz-start="smart">문제!</button>' +
          '</div>' +
          '<div class="jp-strip-body"' + (state.stripOpen ? '' : ' hidden') + '>' +
            '<div style="margin-top:12px">' +
              (state.quiz ? renderQuizBox() : renderCard(card, { stat: st, masked: false })) +
            '</div>' +
            navHtml +
          '</div>' +
        '</section>';
    }

    function renderMainTabs() {
      if (!etymology || !etymology.packs || !etymology.packs.length) return '';
      return (
        '<div class="jp-main-tabs" role="tablist" aria-label="학습 보기 전환">' +
          '<button type="button" class="jp-main-tab" role="tab" data-main-tab="cards" aria-selected="' + (state.mainTab === 'cards' ? 'true' : 'false') + '">' +
            '단어 카드 · 퀴즈 (' + cards.length + '장)' +
          '</button>' +
          '<button type="button" class="jp-main-tab" role="tab" data-main-tab="radicals" aria-selected="' + (state.mainTab === 'radicals' ? 'true' : 'false') + '">' +
            '부수 · 어원 팩 (' + (etymology.total_kanji || 0) + '자 · ' + etymology.packs.length + '팩)' +
          '</button>' +
        '</div>'
      );
    }

    function renderRadicalsView() {
      if (!etymology || !etymology.packs || !etymology.packs.length) {
        return '<div class="jp-empty">부수·어원 팩 데이터가 아직 연결되지 않았어요.</div>';
      }
      var packs = getActiveEtyPacks();
      var preset = getPresetDef(state.tierPreset);
      if (!packs.length) {
        return '<div class="jp-empty">[' + esc(preset.label) + '] 난이도에 해당하는 한자 부수 팩이 아직 없어요. 다른 난이도를 선택해 주세요.</div>';
      }

      // 스토리 본문 속 한자·부수 문자를 자동으로 큰 강조 배지로 감싸기
      function formatStoryWithBigHanja(text) {
        var escaped = esc(text || '');
        // CJK 한자 + 확장A + 부수 보충(2E80-2EFF, 2F00-2FDF, 3400-4DBF, 4E00-9FFF)
        return escaped.replace(/([\u2E80-\u2FDF\u3400-\u4DBF\u4E00-\u9FFF]+)/g, '<span class="jp-inline-hanja" lang="ja">$1</span>');
      }

      // "[阝(언덕/계단) + 余(나머지 여)]" -> [{ glyph, desc }] 배열로 파싱
      function parseFormulaParts(formula) {
        if (!formula) return [];
        var inner = String(formula).replace(/^\[|\]$/g, '').trim();
        var rawParts = inner.split('+').map(function (s) { return s.trim(); }).filter(Boolean);
        return rawParts.map(function (part) {
          var m = /^([\u2E80-\u2FDF\u3400-\u4DBF\u4E00-\u9FFF]+(?:×\d+)?)\s*(.*)$/.exec(part);
          if (m) {
            var glyph = m[1];
            var rest = (m[2] || '').trim().replace(/^의\s*/, '');
            if (rest.startsWith('(') && rest.endsWith(')') && rest.indexOf(')') === rest.length - 1) {
              rest = rest.slice(1, -1).trim();
            }
            return { glyph: glyph, desc: rest };
          }
          return { glyph: '', desc: part };
        }).filter(function (p) { return p.glyph || p.desc; });
      }

      function allEtyItems() {
        var out = [];
        packs.forEach(function (p) {
          (p.items || []).forEach(function (it) { out.push(it); });
        });
        return out;
      }

      function krLabel(it) {
        return (it.kr_hun ? '(' + it.kr_hun + ') ' : '') + (it.kr_eum || '');
      }

      function jpLabel(it) {
        return (it.jp_kun ? '(' + it.jp_kun + ') ' : '') + (it.jp_on || '');
      }

      function pick4Options(answer, pool) {
        var uniq = {};
        uniq[answer] = true;
        var wrongs = [];
        shuffle(pool).forEach(function (v) {
          if (v && !uniq[v] && wrongs.length < 3) {
            uniq[v] = true;
            wrongs.push(v);
          }
        });
        return shuffle([{ text: answer, correct: true }].concat(wrongs.map(function (w) {
          return { text: w, correct: false };
        })));
      }

      function buildEtyQuizSet(sourceItems, label) {
        var universe = allEtyItems();
        var allPartDescs = [];
        universe.forEach(function (u) {
          parseFormulaParts(u.formula).forEach(function (p) {
            if (p.desc) allPartDescs.push(p.desc);
          });
        });
        var allKr = universe.map(krLabel).filter(Boolean);
        var allJp = universe.map(jpLabel).filter(Boolean);

        // 부품이 있는 한자 우선, 5문제 추출
        var withParts = sourceItems.filter(function (it) { return parseFormulaParts(it.formula).length > 0; });
        var withoutParts = sourceItems.filter(function (it) { return parseFormulaParts(it.formula).length === 0; });
        var picked = shuffle(withParts).concat(shuffle(withoutParts)).slice(0, Math.min(5, sourceItems.length));

        var items = picked.map(function (it) {
          var parts = parseFormulaParts(it.formula);
          var slots = [];
          parts.forEach(function (p, idx) {
            slots.push({
              num: idx + 1,
              kind: 'part',
              partIdx: idx,
              glyph: p.glyph,
              prompt: '빈칸 ①② 부품 [' + p.glyph + ']의 뜻은?',
              answer: p.desc,
              options: pick4Options(p.desc, allPartDescs),
              picked: null,
              ok: null
            });
          });
          var krAns = krLabel(it);
          slots.push({
            num: slots.length + 1,
            kind: 'kr',
            glyph: it.char,
            prompt: '완성 한자 [' + it.char + ']의 한국 훈·음은?',
            answer: krAns,
            options: pick4Options(krAns, allKr),
            picked: null,
            ok: null
          });
          var jpAns = jpLabel(it);
          slots.push({
            num: slots.length + 1,
            kind: 'jp',
            glyph: it.char,
            prompt: '완성 한자 [' + it.char + ']의 일본 훈·음독은?',
            answer: jpAns,
            options: pick4Options(jpAns, allJp),
            picked: null,
            ok: null
          });
          return { item: it, parts: parts, slots: slots, recorded: false };
        });

        state.etyQuiz = {
          label: label,
          sourcePackId: state.selectedPackId,
          items: items,
          idx: 0,
          activeSlot: 0,
          results: [],
          done: false
        };
      }

      function renderEtyQuizBox() {
        var eq = state.etyQuiz;
        if (!eq || !eq.items.length) return '';
        var total = eq.items.length;

        if (eq.done) {
          var answeredEty = Math.max(1, eq.results.length);
          var okCnt = eq.results.filter(function (r) { return r.ok; }).length;
          var pct = Math.round((okCnt / answeredEty) * 100);
          var r = 40, circ = 2 * Math.PI * r;
          var offset = circ * (1 - okCnt / answeredEty);
          var missed = eq.results.filter(function (x) { return !x.ok; });
          return (
            '<section class="jp-quiz-box" style="--jp-qscale:' + state.quizScale + '" aria-label="한방 빈칸 퀴즈 성적표">' +
              '<div class="jp-quiz-head">' +
                '<div class="jp-quiz-heading">' + esc(eq.label) + ' · 성적표</div>' +
                '<div class="jp-toolbar-right">' +
                '<button type="button" class="jp-mini-btn" data-eq-skip-toggle="1" aria-pressed="' + (state.etySkipMasteredParts ? 'true' : 'false') + '" title="5연속 정답 또는 스킵 지정한 부품(氵·扌 등)을 자동으로 채우고 넘어갑니다">' +
                  (state.etySkipMasteredParts ? '숙달 부품 스킵 ON' : '숙달 부품 스킵 OFF') +
                '</button>' +
                '<button type="button" class="jp-mini-btn" data-eq-close="1">닫기</button>' +
              '</div>' +
              '</div>' +
              '<div class="jp-res-grid">' +
                '<div class="jp-score-ring">' +
                  '<svg viewBox="0 0 96 96">' +
                    '<circle class="jp-ring-bg" cx="48" cy="48" r="' + r + '"></circle>' +
                    '<circle class="jp-ring-fg" cx="48" cy="48" r="' + r + '" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + offset.toFixed(1) + '"></circle>' +
                  '</svg>' +
                  '<div class="jp-score-center">' +
                    '<span class="jp-score-num">' + pct + '점</span>' +
                    '<span class="jp-score-den">' + okCnt + ' / ' + eq.results.length + '</span>' +
                  '</div>' +
                '</div>' +
                '<div>' +
                  (missed.length
                    ? '<div class="jp-quiz-sub" style="margin-bottom:6px">틀린 한자 (' + missed.length + '자)</div><div class="jp-miss-list">' +
                        missed.map(function (m) {
                          return '<button type="button" class="jp-miss-chip" data-jump-kanji="' + esc(m.char) + '" title="' + esc(m.char) + ' 부수·어원 카드로 바로가기" lang="ja">' + esc(m.char) + ' · ' + esc(m.kr) + ' / ' + esc(m.jp) + ' ↗</button>';
                        }).join('') + '</div>'
                    : '<div class="jp-explain-body">풀이한 ' + eq.results.length + '한자 모든 빈칸을 정확히 채웠습니다!</div>') +
                '</div>' +
              '</div>' +
              '<div class="jp-quiz-foot">' +
                '<button type="button" class="jp-quiz-cta" data-eq-start="' + esc(eq.scope || (eq.sourcePackId ? 'pack' : 'all')) + '">⚡ 다시 한방 퀴즈 풀기</button>' +
              '</div>' +
            '</section>'
          );
        }

        var cur = eq.items[eq.idx];
        var it = cur.item;
        var allSolved = cur.slots.every(function (s) { return s.picked !== null; });
        var curSlot = cur.slots[eq.activeSlot] || cur.slots[0];

        var ringR = 18, ringCirc = 2 * Math.PI * ringR;
        var ringOffset = ringCirc * (1 - (eq.idx + (allSolved ? 1 : 0)) / total);
        var numCircles = ['①', '②', '③', '④', '⑤', '⑥'];

        function renderSlotBtn(slotIdx) {
          var s = cur.slots[slotIdx];
          if (!s) return '';
          var isAct = !allSolved && slotIdx === eq.activeSlot;
          var isFresh = eq.lastFeedback && eq.lastFeedback.slotIdx === slotIdx && eq.lastFeedback.qIdx === eq.idx;
          var resAttr = s.ok === true ? 'ok' : (s.ok === false ? 'no' : '');
          var labelTxt = s.picked !== null
            ? (s.autoSkipped
                ? ('✓ ' + s.answer + ' (자동스킵)')
                : (s.ok ? ('✓ ' + (s.prefix ? s.prefix + ' → ' : '') + s.answer) : ('✕ ' + (s.prefix ? s.prefix + ' → ' : '') + s.answer)))
            : ((isAct ? '▶ ' : '') + (numCircles[slotIdx] || (slotIdx + 1)) + ' ' + (
              s.prefix ? (s.prefix + ' → ?')
              : s.kind === 'kr' ? '한국 훈·음 ?'
              : s.kind === 'jp' ? '일본 훈·음독 ?'
              : '?'
            ));
          return '<button type="button" class="jp-eq-slot" data-eq-slot="' + slotIdx + '" data-active="' + (isAct ? 'true' : 'false') + '" data-res="' + resAttr + '" data-fresh="' + (isFresh ? 'true' : 'false') + '">' + esc(labelTxt) + '</button>';
        }

        var partNodesHtml = cur.parts.map(function (p, i) {
          return (
            '<div class="jp-eq-node">' +
              '<div class="jp-eq-kanji" lang="ja">' + esc(p.glyph) + '</div>' +
              '<div class="jp-eq-slots">' + renderSlotBtn(i) + '</div>' +
            '</div>'
          );
        }).join('<div class="jp-eq-op">+</div>');

        var krIdx = cur.parts.length;
        var jpIdx = cur.parts.length + 1;
        var resultNodeHtml =
          '<div class="jp-eq-node jp-eq-node-result">' +
            '<div class="jp-eq-kanji" lang="ja">' + esc(it.char) + '</div>' +
            '<div class="jp-eq-slots">' +
              renderSlotBtn(krIdx) +
              renderSlotBtn(jpIdx) +
            '</div>' +
          '</div>';

        var stageHtml =
          '<div class="jp-eq-stage">' +
            (partNodesHtml ? (partNodesHtml + '<div class="jp-eq-op">=</div>') : '') +
            resultNodeHtml +
          '</div>';

        var ETY_KEYCAPS = ['ㅇ', 'ㄹ', 'ㅓ', 'ㅏ'];
        var choicesHtml = '';
        if (!allSolved && curSlot) {
          var partSkipBtnHtml = (curSlot.kind === 'part' && curSlot.glyph)
            ? '<div style="text-align:center;margin-bottom:8px">' +
                '<button type="button" class="jp-mini-btn" data-eq-skip-part="' + esc(curSlot.glyph) + '" title="이 부품을 숙달 처리해 앞으로 빈칸 퀴즈에서 자동 통과합니다">' +
                  '✓ [' + esc(curSlot.glyph) + '] 이미 알아요 · 앞으로 자동스킵' +
                '</button>' +
              '</div>'
            : '';
          choicesHtml =
            '<div class="jp-qprompt">' + esc((numCircles[eq.activeSlot] || '') + ' ' + curSlot.prompt.replace('빈칸 ①② ', '')) + '</div>' +
            partSkipBtnHtml +
            '<div class="jp-choices">' +
              curSlot.options.map(function (o, oi) {
                var res = '';
                if (curSlot.picked !== null) {
                  if (o.correct) res = 'correct';
                  else if (oi === curSlot.picked) res = 'wrong';
                }
                var kc = ETY_KEYCAPS[oi] || String(oi + 1);
                return (
                  '<button type="button" class="jp-quiz-opt" data-eq-opt="' + oi + '" data-res="' + res + '"' + (curSlot.picked !== null ? ' disabled' : '') + '>' +
                    '<span class="jp-quiz-keycap">' + esc(kc) + '</span>' +
                    '<span>' + esc(o.text) + '</span>' +
                  '</button>'
                );
              }).join('') +
            '</div>' +
            '<div class="jp-conj-keyhint">키보드 단축키: 1번 <strong>ㅇ</strong>(D) · 2번 <strong>ㄹ</strong>(F) · 3번 <strong>ㅓ</strong>(J) · 4번 <strong>ㅏ</strong>(K) · 다음 한자 <strong>ㅓ</strong>(J)</div>';
        }

        var finishHtml = '';
        if (allSolved) {
          var allOk = cur.slots.every(function (s) { return s.ok; });
          var usedHtml = (it.used_in || []).map(function (w) {
            var headWord = String(w).split('·')[0].trim();
            var matchedCard = allCards.find(function (c) { return c.head === headWord; });
            return matchedCard
              ? '<button type="button" class="jp-ety-word-chip" data-jump-word="' + esc(matchedCard.id) + '" title="단어 카드로 이동" lang="ja">' + esc(w) + ' ↗</button>'
              : '<span class="jp-ety-word-chip" lang="ja">' + esc(w) + '</span>';
          }).join('');
          var kanjiPackBtn = it.char
            ? '<button type="button" class="jp-ety-word-chip" data-jump-kanji="' + esc(it.char) + '" title="' + esc(it.char) + ' 부수·어원 팩으로 바로가기" lang="ja">' + esc(it.char) + ' 어원 팩 ↗</button>'
            : '';
          var etyLinksHtml = (usedHtml || kanjiPackBtn)
            ? '<div class="jp-ety-used">' + usedHtml + kanjiPackBtn + '</div>'
            : '';
          var nextEtyLabel = (!state.etyLimit5 || eq.idx + 1 < total)
            ? '다음 한자 풀기 (ㅓ) →'
            : '결과 성적표 보기 (ㅓ) →';
          finishHtml =
            '<div class="jp-explain">' +
              '<div class="jp-explain-head">' + (allOk ? '✓ 한방에 모든 빈칸을 맞혔습니다!' : '✕ 틀린 빈칸을 확인해 보세요') + '</div>' +
              '<div class="jp-ety-story">' + formatStoryWithBigHanja(it.story) + '</div>' +
              etyLinksHtml +
              '<div class="jp-quiz-foot">' +
                '<button type="button" class="jp-quiz-cta" data-eq-next="1">' + nextEtyLabel + '</button>' +
              '</div>' +
            '</div>';
        }

        var feedbackHtml = '';
        if (eq.lastFeedback && eq.lastFeedback.qIdx === eq.idx) {
          var fb = eq.lastFeedback;
          feedbackHtml =
            '<div class="jp-eq-feedback" data-ok="' + (fb.ok ? 'true' : 'false') + '">' +
              esc(fb.text) +
            '</div>';
        }

        var etyRunOk = eq.results.filter(function (x) { return x.ok; }).length;
        var etyRunNo = eq.results.length - etyRunOk;
        var etyRingTxt = state.etyLimit5 ? ((eq.idx + 1) + '/' + total) : String(eq.idx + 1);
        var etyHeadTxt = state.etyLimit5
          ? eq.label
          : (eq.label + ' (∞ 무한 · 맞힘 ' + etyRunOk + ' · 틀림 ' + etyRunNo + ')');

        return (
          '<section class="jp-quiz-box" style="--jp-qscale:' + state.quizScale + '" aria-label="한방 빈칸 문제카드">' +
            '<div class="jp-quiz-head">' +
              '<div class="jp-quiz-title-wrap">' +
                '<div class="jp-ring-wrap">' +
                  '<svg class="jp-ring-svg" viewBox="0 0 46 46">' +
                    '<circle class="jp-ring-bg" cx="23" cy="23" r="' + ringR + '"></circle>' +
                    '<circle class="jp-ring-fg" cx="23" cy="23" r="' + ringR + '" stroke-dasharray="' + ringCirc.toFixed(1) + '" stroke-dashoffset="' + ringOffset.toFixed(1) + '"></circle>' +
                  '</svg>' +
                  '<div class="jp-ring-txt">' + esc(etyRingTxt) + '</div>' +
                '</div>' +
                '<div class="jp-quiz-meta">' +
                  '<div class="jp-quiz-heading">' + esc(etyHeadTxt) + '</div>' +
                  '<div class="jp-quiz-sub">한자만 보고 빈칸 ' + cur.slots.length + '칸을 차례대로 채워 보세요</div>' +
                '</div>' +
              '</div>' +
              '<div class="jp-toolbar-right">' +
                renderQuizScaleCtrl() +
                '<button type="button" class="jp-mini-btn" data-eq-limit-toggle="1" aria-pressed="' + (state.etyLimit5 ? 'true' : 'false') + '" title="켜면 5한자마다 끊어서 성적표를 보여줍니다">' +
                  (state.etyLimit5 ? '5한자 끊기 ON' : '∞ 무한 모드') +
                '</button>' +
                '<button type="button" class="jp-mini-btn" data-eq-skip-toggle="1" aria-pressed="' + (state.etySkipMasteredParts ? 'true' : 'false') + '" title="5연속 정답 또는 스킵 지정한 부품(氵·扌 등)을 자동으로 채우고 넘어갑니다">' +
                  (state.etySkipMasteredParts ? '숙달 부품 스킵 ON' : '숙달 부품 스킵 OFF') +
                '</button>' +
                (eq.results.length > 0 ? '<button type="button" class="jp-mini-btn" data-eq-finish="1">결과 보고 끝내기</button>' : '') +
                '<button type="button" class="jp-mini-btn" data-eq-close="1">닫기</button>' +
              '</div>' +
            '</div>' +
            stageHtml +
            feedbackHtml +
            choicesHtml +
            finishHtml +
          '</section>'
        );
      }

      // "[扌(손) + 般(돌릴 반)]" 문자열을 큰 부품 조립 블록으로 파싱
      function renderFormulaBlocks(formula) {
        var parts = parseFormulaParts(formula);
        if (!parts.length) return '';
        var blocks = parts.map(function (p) {
          return (
            '<div class="jp-ety-part-box">' +
              (p.glyph ? '<div class="jp-ety-part-char" lang="ja">' + esc(p.glyph) + '</div>' : '') +
              (p.desc ? '<div class="jp-ety-part-desc">' + esc(p.desc) + '</div>' : '') +
            '</div>'
          );
        });
        return '<div class="jp-ety-parts">' + blocks.join('<span class="jp-ety-plus">+</span>') + '</div>';
      }

      // 한자 어원 팩 전용 숙달도 현황 막대 (전체 83자 또는 선택 팩, kanji-<한자> 데이터 공유)
      function renderEtyMasteryBar(targetItems, titleText) {
        if (!targetItems || !targetItems.length) return '';
        var cnt = { mastered: 0, familiar: 0, learning: 0, weak: 0, new: 0 };
        targetItems.forEach(function (it) {
          var st = masteryMap['kanji-' + it.char] || defaultCardStat();
          var lv = classifyLevel(st);
          cnt[lv] = (cnt[lv] || 0) + 1;
        });
        var tot = targetItems.length;
        var segs = ['mastered', 'familiar', 'learning', 'weak', 'new'].map(function (lv) {
          var w = ((cnt[lv] / tot) * 100).toFixed(1);
          return '<div class="jp-m-seg" data-lv="' + lv + '" style="width:' + w + '%" title="' + LEVEL_LABELS[lv] + ' ' + cnt[lv] + '자"></div>';
        }).join('');

        return (
          '<div class="jp-mastery-panel">' +
            '<div class="jp-mastery-top">' +
              '<span class="jp-mastery-title">' + esc(titleText) + ' (전체 ' + tot + '자 · 취약/미학습 우선 출제)</span>' +
              '<div class="jp-mastery-counts">' +
                '<span>숙달 <strong>' + cnt.mastered + '</strong></span>' +
                '<span>익숙 <strong>' + cnt.familiar + '</strong></span>' +
                '<span>학습중 <strong>' + cnt.learning + '</strong></span>' +
                '<span>취약 <strong>' + cnt.weak + '</strong></span>' +
                '<span>미학습 <strong>' + cnt.new + '</strong></span>' +
              '</div>' +
            '</div>' +
            '<div class="jp-m-bar">' + segs + '</div>' +
          '</div>'
        );
      }

      // ── 단어 취약 -> 뿌리 한자 교차 연관 맵 계산 (AI 0콜, 실시간) ──
      function buildWeakWordKanjiMap() {
        var map = {}; // char -> [{ head, rate, wrong, seen }]
        cards.forEach(function (c) {
          var st = masteryMap[c.id];
          if (!st || st.seen === 0) return;
          var lv = classifyLevel(st);
          if (lv === 'weak' || st.wrong >= 2) {
            var rate = Math.round((st.correct / st.seen) * 100);
            (c.kanji || []).forEach(function (k) {
              if (!k.char) return;
              if (!map[k.char]) map[k.char] = [];
              map[k.char].push({ head: c.head, rate: rate, wrong: st.wrong, seen: st.seen });
            });
          }
        });
        return map;
      }

      function findPackIdByChar(ch) {
        for (var i = 0; i < packs.length; i++) {
          if ((packs[i].chars || []).indexOf(ch) !== -1) return packs[i].id;
        }
        return '';
      }

      function renderXrefBanner(weakMap) {
        var linkedChars = Object.keys(weakMap).sort(function (a, b) {
          var ra = Math.min.apply(null, weakMap[a].map(function (x) { return x.rate; }));
          var rb = Math.min.apply(null, weakMap[b].map(function (x) { return x.rate; }));
          return ra - rb;
        });
        if (!linkedChars.length) return '';

        var chipsHtml = linkedChars.slice(0, 12).map(function (ch) {
          var minR = Math.min.apply(null, weakMap[ch].map(function (x) { return x.rate; }));
          var w0 = weakMap[ch][0].head;
          return (
            '<button type="button" class="jp-xref-chip" data-jump-kanji="' + esc(ch) + '" lang="ja">' +
              '<strong>' + esc(ch) + '</strong>' +
              '<span>' + esc(w0) + ' ' + minR + '%</span>' +
            '</button>'
          );
        }).join('');

        return (
          '<section class="jp-xref-box" aria-label="단어 오답 연동 한자 추천">' +
            '<div class="jp-xref-head">' +
              '<div class="jp-xref-title">🔗 단어 퀴즈 취약 연동 — 자주 틀린 단어 속 뿌리 한자 ' + linkedChars.length + '자 자동 포착</div>' +
              '<button type="button" class="jp-quiz-cta" data-eq-start="xref">⚡ 연동 취약 ' + linkedChars.length + '자만 한방 퀴즈</button>' +
            '</div>' +
            '<div class="jp-xref-chips">' + chipsHtml + '</div>' +
          '</section>'
        );
      }

      var weakWordKanjiMap = buildWeakWordKanjiMap();

      // 1단계: 바둑판 팩 선택 화면
      if (!state.selectedPackId) {
        var sortedPacks = sortPacksByMastery(packs, masteryMap, weakWordKanjiMap, state.sortBy);
        var tilesHtml = sortedPacks.map(function (p) {
          var preview = (p.chars || []).slice(0, 6).join(' ') + ((p.chars || []).length > 6 ? ' …' : '');
          var pItems = p.items || [];
          var pDone = pItems.filter(function (it) {
            var st = masteryMap['kanji-' + it.char];
            return st && st.seen > 0;
          }).length;
          var pWeakLinked = pItems.filter(function (it) { return !!weakWordKanjiMap[it.char]; }).length;
          return (
            '<button type="button" class="jp-pack-tile" data-pack-id="' + esc(p.id) + '" data-xref="' + (pWeakLinked > 0 ? 'true' : 'false') + '">' +
              '<div class="jp-pack-top">' +
                '<span>' + pDone + '/' + p.count + ' 풀이</span>' +
                (pWeakLinked > 0 ? '<span class="jp-xref-badge">🔗 취약 ' + pWeakLinked + '</span>' : '<span class="jp-pack-cnt">' + p.count + '자</span>') +
              '</div>' +
              '<div class="jp-pack-sym" lang="ja">' + esc(p.radical) + '</div>' +
              '<div class="jp-pack-name">' + esc(p.name) + '</div>' +
              '<div class="jp-pack-preview" lang="ja">' + esc(preview) + '</div>' +
            '</button>'
          );
        }).join('');

        return (
          renderEtyMasteryBar(allEtyItems(), '내 한자 숙달도 현황') +
          renderXrefBanner(weakWordKanjiMap) +
          renderSortBar() +
          '<div class="jp-pack-intro jp-pack-intro-row">' +
            '<div><strong>부수(의부) 바둑판</strong> — 전체 한방 퀴즈와 팩별 퀴즈 기록이 모두 공유됩니다.</div>' +
            '<button type="button" class="jp-quiz-cta" data-eq-start="all">⚡ 전체 ' + allEtyItems().length + '자 한방 빈칸 퀴즈</button>' +
          '</div>' +
          (state.etyQuiz ? renderEtyQuizBox() : '') +
          '<div class="jp-pack-grid">' + tilesHtml + '</div>'
        );
      }

      // 2단계: 선택한 부수 팩 내부 — 큰 한자 + (훈)음 / (훈독)음독 + 숙달도 + 취약 단어 연동 + 큰 부품 조립 + 한자 확대 스토리 카드
      var pack = packs.find(function (p) { return p.id === state.selectedPackId; }) || packs[0];
      var sortedPackItems = sortByMastery(pack.items || [], function (it) {
        return masteryMap['kanji-' + it.char] || defaultCardStat();
      }, state.sortBy);
      var etyCardsHtml = sortedPackItems.map(function (it) {
        var st = masteryMap['kanji-' + it.char] || defaultCardStat();
        var lv = classifyLevel(st);
        var rate = st.seen > 0 ? Math.round((st.correct / st.seen) * 100) : 0;
        var statHtml = st.seen > 0
          ? '<span class="jp-stat-nums"><span>총 ' + st.seen + '회</span><span class="jp-stat-ok">맞힘 ' + st.correct + '</span><span class="jp-stat-no">틀림 ' + st.wrong + '</span><span>(' + rate + '%)</span></span>' +
            '<div class="jp-stat-mini-bar"><div class="jp-stat-mini-fill" style="width:' + rate + '%"></div></div>'
          : '<span style="color:var(--muted)">총 0회 · 아직 안 풀어봄</span>';

        var linkedWords = weakWordKanjiMap[it.char] || [];
        var linkedHtml = linkedWords.length
          ? '<div class="jp-card-xref">🔗 단어 퀴즈 취약 연동: ' +
              linkedWords.map(function (w) { return '<strong>' + esc(w.head) + '</strong> (' + w.rate + '%, 틀림 ' + w.wrong + ')'; }).join(' · ') +
            '</div>'
          : '';

        var hunHtml = it.kr_hun ? '<span class="jp-hun">(' + esc(it.kr_hun) + ')</span>' : '';
        var eumHtml = '<span class="jp-eum">' + esc(it.kr_eum || '') + '</span>';
        var kunHtml = it.jp_kun ? '<span class="jp-kun">(' + esc(it.jp_kun) + ')</span>' : '';
        var onHtml = it.jp_on ? '<span class="jp-on">' + esc(it.jp_on) + '</span>' : '';
        var usedHtml = (it.used_in || []).map(function (w) {
          var headWord = String(w).split('·')[0].trim();
          var matchedCard = cards.find(function (c) { return c.head === headWord; });
          var wordBtn = matchedCard
            ? '<button type="button" class="jp-ety-word-chip" data-jump-word="' + esc(matchedCard.id) + '" title="단어 카드로 이동" lang="ja">' + esc(w) + ' ↗</button>'
            : '<span class="jp-ety-word-chip" lang="ja">' + esc(w) + '</span>';
          // 같은 단어 속 짝꿍 한자 바로가기 버튼도 함께 제공 (예: 然에서 偶然의 偶 바로가기)
          var mates = '';
          if (matchedCard && matchedCard.kanji) {
            mates = matchedCard.kanji.filter(function (k) { return k.char && k.char !== it.char; }).map(function (k) {
              return '<button type="button" class="jp-ety-mate-chip" data-jump-kanji="' + esc(k.char) + '" title="짝꿍 한자 어원으로 이동" lang="ja">짝꿍 ' + esc(k.char) + ' (' + esc(k.kr_eum || '') + ') →</button>';
            }).join('');
          }
          return wordBtn + mates;
        }).join('');

        return (
          '<article class="jp-ety-card" data-kanji="' + esc(it.char) + '">' +
            '<div class="jp-card-stats">' +
              '<span class="jp-lvl-chip" data-lv="' + esc(lv) + '">' + esc(LEVEL_LABELS[lv] || lv) + '</span>' +
              statHtml +
            '</div>' +
            linkedHtml +
            '<div class="jp-ety-head">' +
              '<div class="jp-ety-glyph" lang="ja">' + esc(it.char) + '</div>' +
              '<div class="jp-ety-reads">' +
                '<div class="jp-ety-kr">' + hunHtml + eumHtml + '</div>' +
                '<div class="jp-ety-jp">' + kunHtml + onHtml + '</div>' +
              '</div>' +
            '</div>' +
            renderFormulaBlocks(it.formula) +
            '<div class="jp-ety-story">' + formatStoryWithBigHanja(it.story) + '</div>' +
            (usedHtml ? '<div class="jp-ety-used">' + usedHtml + '</div>' : '') +
          '</article>'
        );
      }).join('');

      return (
        renderEtyMasteryBar(pack.items || [], pack.name + ' 팩 숙달도') +
        renderSortBar() +
        '<div class="jp-pack-detail-bar">' +
          '<div class="jp-pack-detail-title">' +
            '<div class="jp-pack-detail-sym" lang="ja">' + esc(pack.radical) + '</div>' +
            '<div>' +
              '<div class="jp-quiz-heading">' + esc(pack.name) + ' 팩 (' + pack.count + '자)</div>' +
              '<div class="jp-quiz-sub" lang="ja">' + esc((pack.chars || []).join(' · ')) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="jp-toolbar-right">' +
            '<button type="button" class="jp-quiz-cta" data-eq-start="pack">⚡ 이 팩 한방 퀴즈</button>' +
            '<button type="button" class="jp-mini-btn" data-pack-back="1">← 바둑판으로</button>' +
          '</div>' +
        '</div>' +
        (state.etyQuiz ? renderEtyQuizBox() : '') +
        '<div class="jp-ety-grid">' + etyCardsHtml + '</div>'
      );
    }

    function renderDeck() {
      if (!allCards.length) {
        root.innerHTML = '<div class="jp-empty">표시할 일본어 카드가 아직 없어요.</div>';
        return;
      }

      if (state.mainTab === 'radicals' && etymology) {
        root.innerHTML = renderMainTabs() + renderRadicalsTierBar() + renderRadicalsView();
        return;
      }

      var curCards = getActiveCards();
      var conjVerbs = getActiveConjVerbs();
      var preset = getPresetDef(state.tierPreset);

      if (!curCards.length) {
        root.innerHTML =
          renderMainTabs() +
          renderTierBar() +
          '<div class="jp-empty">[' + esc(preset.label) + '] 저장소에 아직 등록된 카드가 없어요. 다른 난이도 조합을 선택하거나 단어를 추가해 주세요.</div>';
        return;
      }

      var counts = { all: curCards.length, jukugo: 0, noun: 0, adj: 0, verb: 0, weak: 0 };
      curCards.forEach(function (c) {
        if (counts[c.type] != null) counts[c.type] += 1;
        var st = getCardStat(c.id);
        if (classifyLevel(st) === 'weak') counts.weak += 1;
      });

      var filterDefs = [
        ['all', '전체'],
        ['weak', '취약 집중'],
        ['jukugo', '2글자 숙어'],
        ['noun', '명사·관용구'],
        ['adj', '형용사 파생'],
        ['verb', '동사']
      ];

      var filtered = curCards.filter(function (c) {
        if (state.filter === 'all') return true;
        if (state.filter === 'weak') return classifyLevel(getCardStat(c.id)) === 'weak';
        return c.type === state.filter;
      });
      var sortedFiltered = sortByMastery(filtered, function (c) { return getCardStat(c.id); }, state.sortBy);

      var filtersHtml = filterDefs.map(function (pair) {
        var key = pair[0], label = pair[1];
        return (
          '<button type="button" class="jp-filter-btn" data-filter="' + esc(key) + '" aria-pressed="' + (state.filter === key ? 'true' : 'false') + '">' +
            esc(label) + ' ' + counts[key] +
          '</button>'
        );
      }).join('');

      var cardsHtml = sortedFiltered.length
        ? '<div class="jp-grid">' + sortedFiltered.map(function (c) {
            var isMasked = state.recall && !state.revealed[c.id];
            var weakEty = (c.kanji || []).map(function (k) { return k.char; }).filter(function (ch) {
              var kst = masteryMap['kanji-' + ch];
              return kst && kst.seen > 0 && classifyLevel(kst) === 'weak';
            });
            return renderCard(c, { stat: getCardStat(c.id), masked: isMasked, weakEtyChars: weakEty, conjMatrix: getConjMatrixForCard(c) });
          }).join('') + '</div>'
        : '<div class="jp-empty">이 분류에 해당하는 카드가 없어요.</div>';

      var conjBtnHtml = conjVerbs.length
        ? '<button type="button" class="jp-quiz-cta jp-conj-cta" data-conj-start="' + esc(state.conjForm) + '">⚡ 동사 활용 드릴 (ㅇ/ㅏ · ' + conjVerbs.length + ')</button>'
        : '';

      root.innerHTML =
        renderMainTabs() +
        renderTierBar() +
        renderMasteryBar() +
        renderSortBar() +
        renderMovedNotice() +
        '<div class="jp-toolbar">' +
          '<div class="jp-filters" role="group" aria-label="유형 필터">' + filtersHtml + '</div>' +
          '<div class="jp-toolbar-right">' +
            '<div class="jp-mode-seg" role="group" aria-label="퀴즈 출제 모드">' +
              '<button type="button" class="jp-mode-btn" data-qstrat="ambush" aria-pressed="' + (state.quizStrategy === 'ambush' ? 'true' : 'false') + '" title="안 푼 카드 우선 + 틀린 카드는 2세트 쿨다운 뒤 1~2개 기습 출제">기습 섞기</button>' +
              '<button type="button" class="jp-mode-btn" data-qstrat="sweep" aria-pressed="' + (state.quizStrategy === 'sweep' ? 'true' : 'false') + '" title="안 푼 카드 1회독을 끝낸 뒤 틀린 카드 집중 출제">1회독 우선</button>' +
            '</div>' +
            conjBtnHtml +
            '<button type="button" class="jp-quiz-cta" data-quiz-start="reading">⚡ 읽기·발음 퀴즈</button>' +
            '<button type="button" class="jp-quiz-cta" data-quiz-start="meaning">⚡ 의미·뜻 퀴즈</button>' +
            '<button type="button" class="jp-mini-btn" data-ledger-toggle="1">' + (state.showLedger ? '📊 기록표 닫기' : '📊 누적 기록표') + '</button>' +
            '<button type="button" class="jp-recall-toggle" data-recall-toggle="1" aria-pressed="' + (state.recall ? 'true' : 'false') + '">' +
              (state.recall ? '👁 1초 회상 켜짐' : '👁 1초 회상') +
            '</button>' +
          '</div>' +
        '</div>' +
        renderLedgerBox() +
        (state.conjDrill ? renderConjDrillBox() : '') +
        (state.quiz ? renderQuizBox() : '') +
        cardsHtml;
    }

    function render() {
      if (mode === 'strip') renderStrip();
      else renderDeck();
    }

    root.addEventListener('click', function (ev) {
      var target = ev.target;
      if (!target || !target.closest) return;

      var mainTabBtn = target.closest('[data-main-tab]');
      if (mainTabBtn) {
        ev.preventDefault();
        state.mainTab = mainTabBtn.getAttribute('data-main-tab') === 'radicals' ? 'radicals' : 'cards';
        render();
        return;
      }

      var packBtn = target.closest('[data-pack-id]');
      if (packBtn) {
        ev.preventDefault();
        state.selectedPackId = packBtn.getAttribute('data-pack-id') || '';
        render();
        return;
      }

      if (target.closest('[data-pack-back]')) {
        ev.preventDefault();
        state.selectedPackId = '';
        state.etyQuiz = null;
        render();
        return;
      }

      function flashTarget(selector) {
        requestAnimationFrame(function () {
          var el = root.querySelector(selector);
          if (!el) return;
          el.scrollIntoView({ behavior: 'auto', block: 'center' });
          el.classList.remove('jp-flash');
          void el.offsetWidth;
          el.classList.add('jp-flash');
        });
      }

      var jumpWordBtn = target.closest('[data-jump-word]');
      if (jumpWordBtn) {
        ev.preventDefault();
        var wid = jumpWordBtn.getAttribute('data-jump-word') || '';
        var targetCard = allCards.find(function (c) { return c.id === wid; });
        if (targetCard) {
          var curPreset = getPresetDef(state.tierPreset);
          if (curPreset.tiers.indexOf(targetCard.tier || 'intermediate') === -1) {
            state.tierPreset = targetCard.tier || 'intermediate';
          }
        }
        state.mainTab = 'cards';
        state.filter = 'all';
        state.quiz = null;
        state.conjDrill = null;
        render();
        if (wid) flashTarget('.jp-card[data-id="' + wid.replace(/"/g, '') + '"]');
        return;
      }

      var jumpKanjiBtn = target.closest('[data-jump-kanji]');
      if (jumpKanjiBtn && etymology && etymology.packs) {
        ev.preventDefault();
        var ch = jumpKanjiBtn.getAttribute('data-jump-kanji') || '';
        var activePacks = getActiveEtyPacks();
        var targetPack = activePacks.find(function (p) { return (p.chars || []).indexOf(ch) !== -1; });
        if (!targetPack) {
          state.tierPreset = 'all';
          targetPack = getActiveEtyPacks().find(function (p) { return (p.chars || []).indexOf(ch) !== -1; });
        }
        state.mainTab = 'radicals';
        state.selectedPackId = targetPack ? targetPack.id : '';
        state.etyQuiz = null;
        render();
        if (ch) flashTarget('.jp-ety-card[data-kanji="' + ch.replace(/"/g, '') + '"]');
        return;
      }

      var eqStart = target.closest('[data-eq-start]');
      if (eqStart && etymology && etymology.packs) {
        ev.preventDefault();
        var scope = eqStart.getAttribute('data-eq-start') || 'all';
        var packId = scope === 'pack' ? state.selectedPackId : '';
        var batch = generateEtyBatch(scope, packId);
        if (batch && batch.items.length) {
          var firstOpen = batch.items[0].slots.findIndex(function (s) { return s.picked === null; });
          state.etyQuiz = {
            label: batch.label,
            scope: scope,
            sourcePackId: packId,
            items: batch.items,
            idx: 0,
            activeSlot: firstOpen >= 0 ? firstOpen : 0,
            results: [],
            done: false
          };
        }
        render();
        return;
      }

      if (target.closest('[data-eq-limit-toggle]')) {
        ev.preventDefault();
        state.etyLimit5 = !state.etyLimit5;
        render();
        return;
      }

      if (target.closest('[data-eq-finish]') && state.etyQuiz) {
        ev.preventDefault();
        finishEtyQuiz();
        return;
      }

      if (target.closest('[data-eq-close]')) {
        ev.preventDefault();
        state.etyQuiz = null;
        render();
        return;
      }

      var eqSlotBtn = target.closest('[data-eq-slot]');
      if (eqSlotBtn && state.etyQuiz && !state.etyQuiz.done) {
        ev.preventDefault();
        var sIdx = Number(eqSlotBtn.getAttribute('data-eq-slot'));
        var curQ = state.etyQuiz.items[state.etyQuiz.idx];
        if (curQ && curQ.slots[sIdx] && curQ.slots[sIdx].picked === null) {
          state.etyQuiz.activeSlot = sIdx;
          render();
        }
        return;
      }

      if (target.closest('[data-eq-skip-toggle]')) {
        ev.preventDefault();
        state.etySkipMasteredParts = !state.etySkipMasteredParts;
        render();
        return;
      }

      var eqSkipPartBtn = target.closest('[data-eq-skip-part]');
      if (eqSkipPartBtn && state.etyQuiz && !state.etyQuiz.done) {
        ev.preventDefault();
        var g = eqSkipPartBtn.getAttribute('data-eq-skip-part') || '';
        if (g) {
          var pid = 'part-' + g;
          var pst = masteryMap[pid] || defaultCardStat();
          if (pst.status !== 'confirm') {
            pst.status = 'confirm';
            pst.level = classifyLevel(pst);
            masteryMap[pid] = pst;
            emitAction({ kind: 'jp', type: 'confirm', id: pid });
          }
          state.etyQuiz.items.forEach(function (qIt) {
            (qIt.slots || []).forEach(function (s) {
              if (s.kind === 'part' && s.glyph === g && s.picked === null) {
                s.picked = -1;
                s.ok = true;
                s.autoSkipped = true;
              }
            });
          });
          var curItem = state.etyQuiz.items[state.etyQuiz.idx];
          var nxt = curItem ? curItem.slots.findIndex(function (s) { return s.picked === null; }) : -1;
          state.etyQuiz.activeSlot = nxt >= 0 ? nxt : 0;
          state.etyQuiz.lastFeedback = {
            qIdx: state.etyQuiz.idx,
            slotIdx: -1,
            ok: true,
            text: '✓ 부품 [' + g + '] 숙달 스킵 등록 완료 — 앞으로 자동 통과됩니다!'
          };
          render();
        }
        return;
      }

      var eqOptBtn = target.closest('[data-eq-opt]');
      if (eqOptBtn && state.etyQuiz && !state.etyQuiz.done) {
        ev.preventDefault();
        answerEtySlot(Number(eqOptBtn.getAttribute('data-eq-opt')));
        return;
      }

      if (target.closest('[data-eq-next]') && state.etyQuiz) {
        ev.preventDefault();
        nextEtyQuiz();
        return;
      }

      var qStrat = target.closest('[data-qstrat]');
      if (qStrat) {
        ev.preventDefault();
        state.quizStrategy = qStrat.getAttribute('data-qstrat') === 'sweep' ? 'sweep' : 'ambush';
        render();
        return;
      }

      if (target.closest('[data-ledger-toggle]')) {
        ev.preventDefault();
        state.showLedger = !state.showLedger;
        render();
        return;
      }

      var qStart = target.closest('[data-quiz-start]');
      if (qStart) {
        ev.preventDefault();
        var k = qStart.getAttribute('data-quiz-start');
        startQuiz(k === 'reading' || k === 'meaning' ? k : null);
        return;
      }

      if (target.closest('[data-quiz-close]')) {
        ev.preventDefault();
        state.quiz = null;
        render();
        return;
      }

      var qOpt = target.closest('[data-quiz-opt]');
      if (qOpt && state.quiz && state.quiz.pickedOptIdx === null) {
        ev.preventDefault();
        answerWordQuiz(Number(qOpt.getAttribute('data-quiz-opt')));
        return;
      }

      if (target.closest('[data-quiz-next]') && state.quiz) {
        ev.preventDefault();
        nextWordQuiz();
        return;
      }

      if (target.closest('[data-quiz-limit-toggle]')) {
        ev.preventDefault();
        state.quizLimit5 = !state.quizLimit5;
        render();
        return;
      }

      if (target.closest('[data-quiz-finish]') && state.quiz) {
        ev.preventDefault();
        finishWordQuiz();
        return;
      }

      if (target.closest('[data-quiz-mark-miss]') && state.quiz) {
        ev.preventDefault();
        state.quiz.answers.filter(function (a) { return !a.ok; }).forEach(function (a) {
          var st = masteryMap[a.id] || defaultCardStat();
          st.status = 'review';
          st.next_due = todayStr();
          st.level = classifyLevel(st);
          masteryMap[a.id] = st;
          emitAction({ kind: 'jp', type: 'review', id: a.id });
        });
        render();
        return;
      }

      var actBtn = target.closest('[data-act]');
      if (actBtn) {
        ev.preventDefault();
        toggleCardAction(actBtn.getAttribute('data-act'), actBtn.getAttribute('data-id'));
        return;
      }

      var revBtn = target.closest('[data-reveal]');
      if (revBtn) {
        ev.preventDefault();
        state.revealed[revBtn.getAttribute('data-reveal')] = true;
        render();
        return;
      }

      var fltBtn = target.closest('[data-filter]');
      if (fltBtn) {
        ev.preventDefault();
        state.filter = fltBtn.getAttribute('data-filter');
        render();
        return;
      }

      if (target.closest('[data-recall-toggle]')) {
        ev.preventDefault();
        state.recall = !state.recall;
        state.revealed = {};
        render();
        return;
      }

      if (target.closest('[data-strip-toggle]')) {
        ev.preventDefault();
        state.stripOpen = !state.stripOpen;
        render();
        return;
      }

      var sortBtn = target.closest('[data-sort-by]');
      if (sortBtn) {
        ev.preventDefault();
        state.sortBy = sortBtn.getAttribute('data-sort-by') || 'unknown_first';
        state.lastMovedNotice = null;
        render();
        return;
      }

      var qScaleStepBtn = target.closest('[data-qscale-step]');
      if (qScaleStepBtn) {
        ev.preventDefault();
        var step = Number(qScaleStepBtn.getAttribute('data-qscale-step')) || 0;
        var curIdx = QUIZ_SCALES.indexOf(state.quizScale);
        if (curIdx < 0) curIdx = QUIZ_SCALES.indexOf(1);
        var nextIdx = Math.max(0, Math.min(QUIZ_SCALES.length - 1, curIdx + step));
        saveQuizScale(QUIZ_SCALES[nextIdx]);
        render();
        return;
      }

      if (target.closest('[data-qscale-reset]')) {
        ev.preventDefault();
        saveQuizScale(1);
        render();
        return;
      }

      if (target.closest('[data-kana-toggle]')) {
        ev.preventDefault();
        state.showKana = !state.showKana;
        applyReadingScript(state.showKana);
        // 진행 중이던 퀴즈 보기에 한글·가나가 섞이지 않도록 초기화
        state.etyQuiz = null;
        state.quiz = null;
        render();
        return;
      }

      if (target.closest('[data-undo-move]') && state.lastMovedNotice) {
        ev.preventDefault();
        var n = state.lastMovedNotice;
        state.lastMovedNotice = null;
        toggleCardAction(n.type, n.id);
        state.lastMovedNotice = null;
        render();
        return;
      }

      if (target.closest('[data-dismiss-move]')) {
        ev.preventDefault();
        state.lastMovedNotice = null;
        render();
        return;
      }

      var tierBtn = target.closest('[data-tier-preset]');
      if (tierBtn) {
        ev.preventDefault();
        state.tierPreset = tierBtn.getAttribute('data-tier-preset') || 'beginner';
        state.filter = 'all';
        state.selectedPackId = '';
        state.quiz = null;
        state.conjDrill = null;
        state.etyQuiz = null;
        render();
        return;
      }

      var conjStartBtn = target.closest('[data-conj-start]');
      if (conjStartBtn) {
        ev.preventDefault();
        startConjDrill(conjStartBtn.getAttribute('data-conj-start') || state.conjForm);
        return;
      }

      var conjFormBtn = target.closest('[data-conj-form]');
      if (conjFormBtn) {
        ev.preventDefault();
        startConjDrill(conjFormBtn.getAttribute('data-conj-form') || 'mix');
        return;
      }

      var conjPickBtn = target.closest('[data-conj-pick]');
      if (conjPickBtn) {
        ev.preventDefault();
        answerConjDrill(conjPickBtn.getAttribute('data-conj-pick'));
        return;
      }

      if (target.closest('[data-conj-next]')) {
        ev.preventDefault();
        nextConjDrill();
        return;
      }

      if (target.closest('[data-conj-limit-toggle]')) {
        ev.preventDefault();
        state.conjLimit10 = !state.conjLimit10;
        render();
        return;
      }

      if (target.closest('[data-conj-finish]')) {
        ev.preventDefault();
        finishConjDrill();
        return;
      }

      if (target.closest('[data-conj-close]')) {
        ev.preventDefault();
        state.conjDrill = null;
        render();
        return;
      }

      var mvBtn = target.closest('[data-strip-move]');
      if (mvBtn) {
        ev.preventDefault();
        var delta = Number(mvBtn.getAttribute('data-strip-move')) || 0;
        state.stripIdx = (state.stripIdx + delta + cards.length) % cards.length;
        state.quiz = null;
        render();
      }
    });

    function onKeyDown(ev) {
      if (mode !== 'deck') return;
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      var tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      var code = ev.code || '';
      var key = ev.key || '';

      // 1) 동사 활용 드릴 (ㅇ=왼쪽, ㅏ=오른쪽, ㅓ=다음)
      if (state.conjDrill && !state.conjDrill.done) {
        if (state.conjDrill.pickedSide === null) {
          if (code === 'KeyD' || key === 'ㅇ' || key === 'd' || key === 'D' || code === 'ArrowLeft') {
            ev.preventDefault();
            answerConjDrill('left');
          } else if (code === 'KeyK' || key === 'ㅏ' || key === 'k' || key === 'K' || code === 'ArrowRight') {
            ev.preventDefault();
            answerConjDrill('right');
          }
        } else {
          if (code === 'KeyJ' || key === 'ㅓ' || key === 'j' || key === 'J' || code === 'Enter' || code === 'Space') {
            ev.preventDefault();
            nextConjDrill();
          }
        }
        return;
      }

      // 2) 읽기·발음 / 의미·뜻 4지선다 퀴즈 (ㅇ=1, ㄹ=2, ㅓ=3, ㅏ=4 / 다음=ㅓ·Enter·Space)
      if (state.quiz && !state.quiz.done) {
        if (state.quiz.pickedOptIdx === null) {
          if (code === 'KeyD' || key === 'ㅇ' || key === 'd' || key === 'D' || key === '1') {
            ev.preventDefault();
            answerWordQuiz(0);
          } else if (code === 'KeyF' || key === 'ㄹ' || key === 'f' || key === 'F' || key === '2') {
            ev.preventDefault();
            answerWordQuiz(1);
          } else if (code === 'KeyJ' || key === 'ㅓ' || key === 'j' || key === 'J' || key === '3') {
            ev.preventDefault();
            answerWordQuiz(2);
          } else if (code === 'KeyK' || key === 'ㅏ' || key === 'k' || key === 'K' || key === '4') {
            ev.preventDefault();
            answerWordQuiz(3);
          }
        } else {
          if (code === 'KeyJ' || key === 'ㅓ' || key === 'j' || key === 'J' || code === 'Enter' || code === 'Space') {
            ev.preventDefault();
            nextWordQuiz();
          }
        }
        return;
      }

      // 3) 부수·어원 한방 빈칸 퀴즈 (ㅇ=1, ㄹ=2, ㅓ=3, ㅏ=4 / 완료 후 다음 한자=ㅓ·Enter·Space)
      if (state.mainTab === 'radicals' && state.etyQuiz && !state.etyQuiz.done) {
        var curEty = state.etyQuiz.items[state.etyQuiz.idx];
        if (!curEty) return;
        var allEtySolved = curEty.slots.every(function (s) { return s.picked !== null; });
        if (!allEtySolved) {
          if (code === 'KeyD' || key === 'ㅇ' || key === 'd' || key === 'D' || key === '1') {
            ev.preventDefault();
            answerEtySlot(0);
          } else if (code === 'KeyF' || key === 'ㄹ' || key === 'f' || key === 'F' || key === '2') {
            ev.preventDefault();
            answerEtySlot(1);
          } else if (code === 'KeyJ' || key === 'ㅓ' || key === 'j' || key === 'J' || key === '3') {
            ev.preventDefault();
            answerEtySlot(2);
          } else if (code === 'KeyK' || key === 'ㅏ' || key === 'k' || key === 'K' || key === '4') {
            ev.preventDefault();
            answerEtySlot(3);
          }
        } else {
          if (code === 'KeyJ' || key === 'ㅓ' || key === 'j' || key === 'J' || code === 'Enter' || code === 'Space') {
            ev.preventDefault();
            nextEtyQuiz();
          }
        }
      }
    }
    if (mode === 'deck') {
      document.addEventListener('keydown', onKeyDown);
    }

    render();

    return {
      setMode: function (nextMode) {
        mode = nextMode === 'strip' ? 'strip' : 'deck';
        render();
      },
      setMastery: function (nextMastery) {
        applyMastery(nextMastery);
        render();
      },
      startQuiz: startQuiz,
      startConjDrill: startConjDrill,
      getState: function () {
        return Object.assign({}, masteryMap);
      },
      unmount: function () {
        if (mode === 'deck') {
          document.removeEventListener('keydown', onKeyDown);
        }
        containerEl.innerHTML = '';
      }
    };
  }

  window.StudyModules = window.StudyModules || {};
  window.StudyModules.jp = {
    version: '0.4.1',
    mount: mount,
    conjugateVerb: conjugateVerb,
    buildConjDrill: buildConjDrill,
    kanaToHangul: kanaToHangul
  };
})();
