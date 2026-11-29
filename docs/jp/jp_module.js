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
    var res = pickQuizCards(cards, masteryMap, count, pickOpts);
    var picked = res.cards;
    var ambushIds = res.ambushIds;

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
        prompt = card.type === 'jukugo' ? '이 두 한자가 합쳐진 최종 일본어 발음은?' : '이 한자의 일본어 훈독 발음은?';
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
      var k1 = c.kanji[0], k2 = c.kanji[1];
      var k1Read = (k1.jp_kun ? '(' + k1.jp_kun + ') ' : '') + (k1.jp_on || '');
      var k2Read = (k2.jp_kun ? '(' + k2.jp_kun + ') ' : '') + (k2.jp_on || '');
      return (
        '<div class="jp-diagram">' +
          '<div class="jp-node">' +
            '<div class="jp-node-kanji" lang="ja">' + esc(k1.char) + '</div>' +
            (solved ? '<div class="jp-node-sub">' + esc((k1.kr_hun ? '(' + k1.kr_hun + ') ' : '') + k1.kr_eum) + '</div><div class="jp-node-on">' + esc(k1Read) + '</div>' : '<div class="jp-node-sub">한자 1</div>') +
          '</div>' +
          '<div class="jp-op"><span>+</span></div>' +
          '<div class="jp-node">' +
            '<div class="jp-node-kanji" lang="ja">' + esc(k2.char) + '</div>' +
            (solved ? '<div class="jp-node-sub">' + esc((k2.kr_hun ? '(' + k2.kr_hun + ') ' : '') + k2.kr_eum) + '</div><div class="jp-node-on">' + esc(k2Read) + '</div>' : '<div class="jp-node-sub">한자 2</div>') +
          '</div>' +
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

  function renderCard(card, opts) {
    var st = opts.stat || defaultCardStat();
    var status = st.status || '';
    var masked = !!opts.masked;
    var today = todayStr();
    var typeLabel = TYPE_LABELS[card.type] || card.type || '일본어';
    var lvl = st.level || classifyLevel(st);
    var kanjiHtml = (card.kanji || []).map(renderKanjiRow).join('');
    var derivedHtml = renderDerivedList(card.derived);
    var noteHtml = card.margin_note
      ? '<div class="jp-margin-note jp-maskable">' + esc(card.margin_note) + '</div>'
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
          '<span class="jp-type-pill">' + esc(typeLabel) + '</span>' +
          (card.rule_tag ? '<span class="jp-rule-tag jp-maskable">' + esc(card.rule_tag) + '</span>' : '') +
        '</div>' +
        '<div class="jp-card-stats">' +
          '<span class="jp-lvl-chip" data-lv="' + esc(lvl) + '">' + esc(LEVEL_LABELS[lvl] || lvl) + '</span>' +
          statNumsHtml +
          miniBarHtml +
        '</div>' +
        '<div class="jp-body">' +
          '<div class="jp-kanji-col">' + kanjiHtml + '</div>' +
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
    var rawData = opts.data || {};
    var cards = Array.isArray(rawData) ? rawData : (rawData.cards || []);
    var etymology = opts.etymology || null;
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

    var state = {
      mainTab: 'cards',       // 'cards'(단어 카드·퀴즈) | 'radicals'(부수·어원 팩)
      selectedPackId: '',     // ''이면 바둑판 팩 목록, 값이 있으면 해당 팩 내부
      filter: 'all',
      recall: false,
      revealed: {},
      stripOpen: false,
      stripIdx: Math.max(0, Math.min(Number(opts.todayIndex) || 0, Math.max(0, cards.length - 1))),
      quizStrategy: 'ambush', // 'ambush'(기습 섞기) | 'sweep'(1회독 우선)
      quizKind: 'reading',    // 'reading'(읽기·발음) | 'meaning'(의미·뜻)
      showLedger: false,
      roundNum: 0,
      lastRoundMap: {},
      wrongRoundMap: {},
      quiz: null,
      etyQuiz: null // { label, items, idx, activeSlot, results: [{char, ok}], done }
    };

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
      st.status = (st.status === type) ? '' : type;
      if (st.status === 'review') st.next_due = todayStr();
      st.level = classifyLevel(st);
      masteryMap[id] = st;
      emitAction({ kind: 'jp', type: type, id: id });
      render();
    }

    function startQuiz(overrideKind) {
      if (overrideKind === 'reading' || overrideKind === 'meaning') {
        state.quizKind = overrideKind;
      }
      state.roundNum += 1;
      var items = buildSmartQuiz(cards, masteryMap, 5, {
        strategy: state.quizStrategy,
        quizKind: state.quizKind,
        roundNum: state.roundNum,
        lastRoundMap: state.lastRoundMap,
        wrongRoundMap: state.wrongRoundMap
      });
      items.forEach(function (it) { state.lastRoundMap[it.card.id] = state.roundNum; });

      var kindTitle = state.quizKind === 'meaning' ? '의미·뜻 퀴즈' : '읽기·발음 퀴즈';
      var modeTitle = state.quizStrategy === 'sweep' ? '1회독 우선' : '기습 복습';
      state.quiz = {
        label: kindTitle + ' (' + modeTitle + ') · ' + todayStr(),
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

    function renderLedgerBox() {
      if (!state.showLedger) return '';
      var rows = cards.map(function (c) {
        var st = masteryMap[c.id] || defaultCardStat();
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
            '<td lang="ja"><strong>' + esc(r.card.head) + '</strong></td>' +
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
      if (!cards.length) return '';
      var cnt = { mastered: 0, familiar: 0, learning: 0, weak: 0, new: 0 };
      cards.forEach(function (c) {
        var st = masteryMap[c.id] || defaultCardStat();
        var lv = classifyLevel(st);
        cnt[lv] = (cnt[lv] || 0) + 1;
      });
      var tot = cards.length;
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
        var okCount = q.answers.filter(function (a) { return a.ok; }).length;
        var pct = Math.round((okCount / total) * 100);
        var r = 40, circ = 2 * Math.PI * r;
        var offset = circ * (1 - okCount / total);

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
                  return '<span class="jp-miss-chip" lang="ja">' + esc(m.head) + ' · ' + esc(m.reading_ko) + ' (' + esc(m.meaning) + ')</span>';
                }).join('') +
              '</div>' +
            '</div>'
          : '<div class="jp-explain-body">출제된 ' + total + '문제를 모두 맞혔습니다. 연속 정답 카드의 출제 간격이 자동으로 늘어났습니다.</div>';

        return (
          '<section class="jp-quiz-box" aria-label="퀴즈 결과">' +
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
                  '<span class="jp-score-den">' + okCount + ' / ' + total + '</span>' +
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

      var optsHtml = item.options.map(function (o, i) {
        var res = '';
        if (solved) {
          if (o.correct) res = 'correct';
          else if (i === q.pickedOptIdx) res = 'wrong';
        }
        return (
          '<button type="button" class="jp-quiz-opt" data-quiz-opt="' + i + '" data-res="' + res + '"' + (solved ? ' disabled' : '') + '>' +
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
        var curStat = masteryMap[c.id] || defaultCardStat();
        var kanjiPills = (c.kanji || []).map(function (k) {
          return '<span class="jp-ek-pill" lang="ja"><strong>' + esc(k.char) + '</strong> ' +
            esc((k.kr_hun ? '(' + k.kr_hun + ') ' : '') + k.kr_eum) + ' · ' +
            esc((k.jp_kun ? '(' + k.jp_kun + ') ' : '') + k.jp_on) + '</span>';
        }).join('');
        explainHtml =
          '<div class="jp-explain">' +
            '<div class="jp-explain-head">' + (ok ? '✓ 맞았습니다!' : '✕ 틀렸습니다 — 정답: ' + esc(item.answerMain)) +
              (item.isAmbush ? ' <span class="jp-combo-pill">⚡ 기습 복습</span>' : '') +
            '</div>' +
            '<div class="jp-explain-body">' +
              '<strong lang="ja">' + esc(c.head) + '</strong> · ' + esc(c.reading_ko) +
              (c.reading_kana ? ' (' + esc(c.reading_kana) + ')' : '') + ' — <strong>' + esc(c.meaning) + '</strong>' +
              ' <span style="color:var(--muted)">(총 ' + curStat.seen + '회 · 맞힘 ' + curStat.correct + ' · 틀림 ' + curStat.wrong + ')</span>' +
              '<div class="jp-explain-kanji">' + kanjiPills + '</div>' +
              (c.margin_note ? '<div style="margin-top:6px">' + esc(c.margin_note) + '</div>' : '') +
            '</div>' +
            '<div class="jp-quiz-foot">' +
              '<button type="button" class="jp-quiz-cta" data-quiz-next="1">' +
                (q.idx + 1 < total ? '다음 문제 (' + (q.idx + 2) + '/' + total + ') →' : '결과 성적표 보기 →') +
              '</button>' +
            '</div>' +
          '</div>';
      }

      return (
        '<section class="jp-quiz-box" aria-label="맞춤 일본어 퀴즈">' +
          '<div class="jp-quiz-head">' +
            '<div class="jp-quiz-title-wrap">' +
              '<div class="jp-ring-wrap">' +
                '<svg class="jp-ring-svg" viewBox="0 0 46 46">' +
                  '<circle class="jp-ring-bg" cx="23" cy="23" r="' + ringR + '"></circle>' +
                  '<circle class="jp-ring-fg" cx="23" cy="23" r="' + ringR + '" stroke-dasharray="' + ringCirc.toFixed(1) + '" stroke-dashoffset="' + ringOffset.toFixed(1) + '"></circle>' +
                '</svg>' +
                '<div class="jp-ring-txt">' + (q.idx + 1) + '/' + total + '</div>' +
              '</div>' +
              '<div class="jp-quiz-meta">' +
                '<div class="jp-quiz-heading">' + esc(q.label) + '</div>' +
                '<div class="jp-quiz-dots">' + dotsHtml + (q.combo >= 2 ? ' <span class="jp-combo-pill">' + q.combo + '연속</span>' : '') + '</div>' +
              '</div>' +
            '</div>' +
            '<button type="button" class="jp-mini-btn" data-quiz-close="1">닫기</button>' +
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
      var st = masteryMap[card.id] || defaultCardStat();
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
      var packs = (etymology && etymology.packs) || [];
      if (!packs.length) {
        return '<div class="jp-empty">부수·어원 팩 데이터가 아직 연결되지 않았어요.</div>';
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
          var okCnt = eq.results.filter(function (r) { return r.ok; }).length;
          var pct = Math.round((okCnt / total) * 100);
          var r = 40, circ = 2 * Math.PI * r;
          var offset = circ * (1 - okCnt / total);
          var missed = eq.results.filter(function (x) { return !x.ok; });
          return (
            '<section class="jp-quiz-box" aria-label="한방 빈칸 퀴즈 성적표">' +
              '<div class="jp-quiz-head">' +
                '<div class="jp-quiz-heading">' + esc(eq.label) + ' · 성적표</div>' +
                '<button type="button" class="jp-mini-btn" data-eq-close="1">닫기</button>' +
              '</div>' +
              '<div class="jp-res-grid">' +
                '<div class="jp-score-ring">' +
                  '<svg viewBox="0 0 96 96">' +
                    '<circle class="jp-ring-bg" cx="48" cy="48" r="' + r + '"></circle>' +
                    '<circle class="jp-ring-fg" cx="48" cy="48" r="' + r + '" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + offset.toFixed(1) + '"></circle>' +
                  '</svg>' +
                  '<div class="jp-score-center">' +
                    '<span class="jp-score-num">' + pct + '점</span>' +
                    '<span class="jp-score-den">' + okCnt + ' / ' + total + '</span>' +
                  '</div>' +
                '</div>' +
                '<div>' +
                  (missed.length
                    ? '<div class="jp-quiz-sub" style="margin-bottom:6px">틀린 한자 (' + missed.length + '자)</div><div class="jp-miss-list">' +
                        missed.map(function (m) {
                          return '<span class="jp-miss-chip" lang="ja">' + esc(m.char) + ' · ' + esc(m.kr) + ' / ' + esc(m.jp) + '</span>';
                        }).join('') + '</div>'
                    : '<div class="jp-explain-body">5한자 모든 빈칸을 정확히 채웠습니다!</div>') +
                '</div>' +
              '</div>' +
              '<div class="jp-quiz-foot">' +
                '<button type="button" class="jp-quiz-cta" data-eq-start="' + esc(eq.sourcePackId ? 'pack' : 'all') + '">⚡ 다음 5한자 한방 퀴즈</button>' +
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
            ? (s.ok ? ('✓ ' + (s.prefix ? s.prefix + ' → ' : '') + s.answer) : ('✕ ' + (s.prefix ? s.prefix + ' → ' : '') + s.answer))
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

        var choicesHtml = '';
        if (!allSolved && curSlot) {
          choicesHtml =
            '<div class="jp-qprompt">' + esc((numCircles[eq.activeSlot] || '') + ' ' + curSlot.prompt.replace('빈칸 ①② ', '')) + '</div>' +
            '<div class="jp-choices">' +
              curSlot.options.map(function (o, oi) {
                var res = '';
                if (curSlot.picked !== null) {
                  if (o.correct) res = 'correct';
                  else if (oi === curSlot.picked) res = 'wrong';
                }
                return (
                  '<button type="button" class="jp-quiz-opt" data-eq-opt="' + oi + '" data-res="' + res + '"' + (curSlot.picked !== null ? ' disabled' : '') + '>' +
                    '<span>' + esc(o.text) + '</span>' +
                  '</button>'
                );
              }).join('') +
            '</div>';
        }

        var finishHtml = '';
        if (allSolved) {
          var allOk = cur.slots.every(function (s) { return s.ok; });
          var usedHtml = (it.used_in || []).map(function (w) {
            return '<span class="jp-ety-word-chip" lang="ja">' + esc(w) + '</span>';
          }).join('');
          finishHtml =
            '<div class="jp-explain">' +
              '<div class="jp-explain-head">' + (allOk ? '✓ 한방에 모든 빈칸을 맞혔습니다!' : '✕ 틀린 빈칸을 확인해 보세요') + '</div>' +
              '<div class="jp-ety-story">' + formatStoryWithBigHanja(it.story) + '</div>' +
              (usedHtml ? '<div class="jp-ety-used">' + usedHtml + '</div>' : '') +
              '<div class="jp-quiz-foot">' +
                '<button type="button" class="jp-quiz-cta" data-eq-next="1">' +
                  (eq.idx + 1 < total ? '다음 한자 (' + (eq.idx + 2) + '/' + total + ') →' : '결과 성적표 보기 →') +
                '</button>' +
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

        return (
          '<section class="jp-quiz-box" aria-label="한방 빈칸 문제카드">' +
            '<div class="jp-quiz-head">' +
              '<div class="jp-quiz-title-wrap">' +
                '<div class="jp-ring-wrap">' +
                  '<svg class="jp-ring-svg" viewBox="0 0 46 46">' +
                    '<circle class="jp-ring-bg" cx="23" cy="23" r="' + ringR + '"></circle>' +
                    '<circle class="jp-ring-fg" cx="23" cy="23" r="' + ringR + '" stroke-dasharray="' + ringCirc.toFixed(1) + '" stroke-dashoffset="' + ringOffset.toFixed(1) + '"></circle>' +
                  '</svg>' +
                  '<div class="jp-ring-txt">' + (eq.idx + 1) + '/' + total + '</div>' +
                '</div>' +
                '<div class="jp-quiz-meta">' +
                  '<div class="jp-quiz-heading">' + esc(eq.label) + '</div>' +
                  '<div class="jp-quiz-sub">한자만 보고 빈칸 ' + cur.slots.length + '칸을 차례대로 채워 보세요</div>' +
                '</div>' +
              '</div>' +
              '<button type="button" class="jp-mini-btn" data-eq-close="1">닫기</button>' +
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
        var tilesHtml = packs.map(function (p) {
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
          '<div class="jp-pack-intro jp-pack-intro-row">' +
            '<div><strong>부수(의부) 바둑판</strong> — 전체 한방 퀴즈와 팩별 퀴즈 기록이 모두 공유됩니다.</div>' +
            '<button type="button" class="jp-quiz-cta" data-eq-start="all">⚡ 전체 83자 한방 빈칸 퀴즈</button>' +
          '</div>' +
          (state.etyQuiz ? renderEtyQuizBox() : '') +
          '<div class="jp-pack-grid">' + tilesHtml + '</div>'
        );
      }

      // 2단계: 선택한 부수 팩 내부 — 큰 한자 + (훈)음 / (훈독)음독 + 숙달도 + 취약 단어 연동 + 큰 부품 조립 + 한자 확대 스토리 카드
      var pack = packs.find(function (p) { return p.id === state.selectedPackId; }) || packs[0];
      var etyCardsHtml = (pack.items || []).map(function (it) {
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
      if (!cards.length) {
        root.innerHTML = '<div class="jp-empty">표시할 일본어 카드가 아직 없어요.</div>';
        return;
      }

      if (state.mainTab === 'radicals' && etymology) {
        root.innerHTML = renderMainTabs() + renderRadicalsView();
        return;
      }

      var counts = { all: cards.length, jukugo: 0, noun: 0, adj: 0, verb: 0, weak: 0 };
      cards.forEach(function (c) {
        if (counts[c.type] != null) counts[c.type] += 1;
        var st = masteryMap[c.id] || defaultCardStat();
        if (classifyLevel(st) === 'weak') counts.weak += 1;
      });

      var filterDefs = [
        ['all', '전체'],
        ['weak', '취약 집중'],
        ['jukugo', '2글자 숙어'],
        ['noun', '명사·관용구'],
        ['adj', '형용사 파생'],
        ['verb', '동사 연결']
      ];

      var filtered = cards.filter(function (c) {
        if (state.filter === 'all') return true;
        if (state.filter === 'weak') return classifyLevel(masteryMap[c.id] || defaultCardStat()) === 'weak';
        return c.type === state.filter;
      });

      var filtersHtml = filterDefs.map(function (pair) {
        var key = pair[0], label = pair[1];
        return (
          '<button type="button" class="jp-filter-btn" data-filter="' + esc(key) + '" aria-pressed="' + (state.filter === key ? 'true' : 'false') + '">' +
            esc(label) + ' ' + counts[key] +
          '</button>'
        );
      }).join('');

      var cardsHtml = filtered.length
        ? '<div class="jp-grid">' + filtered.map(function (c) {
            var isMasked = state.recall && !state.revealed[c.id];
            var weakEty = (c.kanji || []).map(function (k) { return k.char; }).filter(function (ch) {
              var kst = masteryMap['kanji-' + ch];
              return kst && kst.seen > 0 && classifyLevel(kst) === 'weak';
            });
            return renderCard(c, { stat: masteryMap[c.id] || defaultCardStat(), masked: isMasked, weakEtyChars: weakEty });
          }).join('') + '</div>'
        : '<div class="jp-empty">이 분류에 해당하는 카드가 없어요.</div>';

      root.innerHTML =
        renderMainTabs() +
        renderMasteryBar() +
        '<div class="jp-toolbar">' +
          '<div class="jp-filters" role="group" aria-label="유형 필터">' + filtersHtml + '</div>' +
          '<div class="jp-toolbar-right">' +
            '<div class="jp-mode-seg" role="group" aria-label="퀴즈 출제 모드">' +
              '<button type="button" class="jp-mode-btn" data-qstrat="ambush" aria-pressed="' + (state.quizStrategy === 'ambush' ? 'true' : 'false') + '" title="안 푼 카드 우선 + 틀린 카드는 2세트 쿨다운 뒤 1~2개 기습 출제">기습 섞기</button>' +
              '<button type="button" class="jp-mode-btn" data-qstrat="sweep" aria-pressed="' + (state.quizStrategy === 'sweep' ? 'true' : 'false') + '" title="안 푼 카드 1회독을 끝낸 뒤 틀린 카드 집중 출제">1회독 우선</button>' +
            '</div>' +
            '<button type="button" class="jp-quiz-cta" data-quiz-start="reading">⚡ 읽기·발음 퀴즈</button>' +
            '<button type="button" class="jp-quiz-cta" data-quiz-start="meaning">⚡ 의미·뜻 퀴즈</button>' +
            '<button type="button" class="jp-mini-btn" data-ledger-toggle="1">' + (state.showLedger ? '📊 기록표 닫기' : '📊 누적 기록표') + '</button>' +
            '<button type="button" class="jp-recall-toggle" data-recall-toggle="1" aria-pressed="' + (state.recall ? 'true' : 'false') + '">' +
              (state.recall ? '👁 1초 회상 켜짐' : '👁 1초 회상') +
            '</button>' +
          '</div>' +
        '</div>' +
        renderLedgerBox() +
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
        state.mainTab = 'cards';
        state.filter = 'all';
        state.quiz = null;
        render();
        if (wid) flashTarget('.jp-card[data-id="' + wid.replace(/"/g, '') + '"]');
        return;
      }

      var jumpKanjiBtn = target.closest('[data-jump-kanji]');
      if (jumpKanjiBtn && etymology && etymology.packs) {
        ev.preventDefault();
        var ch = jumpKanjiBtn.getAttribute('data-jump-kanji') || '';
        var targetPack = (etymology.packs || []).find(function (p) { return (p.chars || []).indexOf(ch) !== -1; });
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
        var scope = eqStart.getAttribute('data-eq-start');
        var packsList = etymology.packs || [];
        var srcItems = [];
        var qLabel = '전체 83자 한방 빈칸 퀴즈';
        if (scope === 'xref') {
          var weakSet = {};
          cards.forEach(function (c) {
            var st = masteryMap[c.id];
            if (st && st.seen > 0 && (classifyLevel(st) === 'weak' || st.wrong >= 2)) {
              (c.kanji || []).forEach(function (k) { if (k.char) weakSet[k.char] = true; });
            }
          });
          packsList.forEach(function (p) {
            (p.items || []).forEach(function (it) { if (weakSet[it.char]) srcItems.push(it); });
          });
          qLabel = '🔗 단어 취약 연동 한자 집중 퀴즈';
        } else if (scope === 'pack' && state.selectedPackId) {
          var pk = packsList.find(function (p) { return p.id === state.selectedPackId; });
          if (pk) {
            srcItems = pk.items || [];
            qLabel = pk.name + ' 팩 한방 빈칸 퀴즈';
          }
        }
        if (!srcItems.length) {
          packsList.forEach(function (p) { (p.items || []).forEach(function (it) { srcItems.push(it); }); });
        }
        // buildEtyQuizSet 로직을 공용 실행
        state.etyQuiz = (function () {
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
            var u = {}; u[ans] = true; var w = [];
            shuffle(pool).forEach(function (v) { if (v && !u[v] && w.length < 3) { u[v] = true; w.push(v); } });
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
          // 한자 숙달도(kanji-<한자>) 기반 6단계 우선 출제 (미학습 -> 취약 정답률 낮은 순 -> 표본 부족 -> 복습 기한 -> 숙달)
          state.roundNum += 1;
          var pseudoCards = srcItems.map(function (it) {
            return { id: 'kanji-' + it.char, _ety: it };
          });
          var smartRes = pickQuizCards(pseudoCards, masteryMap, Math.min(5, srcItems.length), {
            strategy: 'sweep',
            roundNum: state.roundNum,
            lastRoundMap: state.lastRoundMap,
            wrongRoundMap: state.wrongRoundMap
          });
          smartRes.cards.forEach(function (c) { state.lastRoundMap[c.id] = state.roundNum; });
          var picked = smartRes.cards.map(function (c) { return c._ety; });
          var items = picked.map(function (it) {
            var parts = parseP(it.formula);
            var slots = parts.map(function (p, idx) {
              return {
                kind: 'part', glyph: p.glyph,
                prompt: '부품 [' + p.glyph + ']의 뜻은?',
                answer: p.desc, options: p4(p.desc, allParts), picked: null, ok: null
              };
            });
            var canPair = !!(it.kr_hun && it.jp_kun && it.kr_eum && it.jp_on);
            // 훈독 보유 한자(67자): 0=가로(한->일), 1=가로(일->한), 2=짝맞추기(한 제시->일 맞히기), 3=짝맞추기(일훈독->한뜻 + 한음->일음독)
            // 음독 전용 한자(16자): 0=가로(한->일), 1=가로(일->한)
            var roll = canPair ? Math.floor(Math.random() * 4) : Math.floor(Math.random() * 2);
            if (roll < 2) {
              var krSlot = {
                kind: 'kr', glyph: it.char,
                prompt: '완성 한자 [' + it.char + ']의 한국 훈·음은?',
                answer: kL(it), options: p4(kL(it), allKr), picked: null, ok: null
              };
              var jpSlot = {
                kind: 'jp', glyph: it.char,
                prompt: '완성 한자 [' + it.char + ']의 일본 훈·음독은?',
                answer: jL(it), options: p4(jL(it), allJp), picked: null, ok: null
              };
              if (roll === 0) slots.push(krSlot, jpSlot);
              else slots.push(jpSlot, krSlot);
            } else if (roll === 2) {
              // 한국어 제시 -> 일본어 맞히기: (고울) -> 아자야카 / 선 -> 센
              var hunToKun = {
                kind: 'pair_kun', glyph: it.char, prefix: '(' + it.kr_hun + ')',
                prompt: '[' + it.char + '] 뜻 "' + it.kr_hun + '"의 일본어 훈독은?',
                answer: it.jp_kun, options: p4(it.jp_kun, allJpKun), picked: null, ok: null
              };
              var eumToOn = {
                kind: 'pair_on', glyph: it.char, prefix: it.kr_eum,
                prompt: '[' + it.char + '] 한국 음 "' + it.kr_eum + '"의 일본어 음독은?',
                answer: it.jp_on, options: p4(it.jp_on, allJpOn), picked: null, ok: null
              };
              if (Math.random() < 0.5) slots.push(hunToKun, eumToOn);
              else slots.push(eumToOn, hunToKun);
            } else {
              // 일본 훈독 제시 -> 한국 뜻 맞히기 + 한국 음 제시 -> 일본 음독 맞히기 (센->선 방향 제외)
              var kunToHun = {
                kind: 'pair_hun', glyph: it.char, prefix: '(' + it.jp_kun + ')',
                prompt: '[' + it.char + '] 일본 훈독 "' + it.jp_kun + '"의 한국어 뜻은?',
                answer: it.kr_hun, options: p4(it.kr_hun, allKrHun), picked: null, ok: null
              };
              var eumToOn2 = {
                kind: 'pair_on', glyph: it.char, prefix: it.kr_eum,
                prompt: '[' + it.char + '] 한국 음 "' + it.kr_eum + '"의 일본어 음독은?',
                answer: it.jp_on, options: p4(it.jp_on, allJpOn), picked: null, ok: null
              };
              if (Math.random() < 0.5) slots.push(kunToHun, eumToOn2);
              else slots.push(eumToOn2, kunToHun);
            }
            return { item: it, parts: parts, slots: slots, recorded: false };
          });
          return {
            label: qLabel,
            sourcePackId: scope === 'pack' ? state.selectedPackId : '',
            items: items,
            idx: 0,
            activeSlot: 0,
            results: [],
            done: false
          };
        })();
        render();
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

      var eqOptBtn = target.closest('[data-eq-opt]');
      if (eqOptBtn && state.etyQuiz && !state.etyQuiz.done) {
        ev.preventDefault();
        var oi = Number(eqOptBtn.getAttribute('data-eq-opt'));
        var curE = state.etyQuiz.items[state.etyQuiz.idx];
        var sl = curE && curE.slots[state.etyQuiz.activeSlot];
        if (sl && sl.picked === null) {
          var chosen = sl.options[oi];
          var curSlotIdx = state.etyQuiz.activeSlot;
          var numCircles = ['①', '②', '③', '④', '⑤', '⑥'];
          sl.picked = oi;
          sl.ok = !!(chosen && chosen.correct);
          state.etyQuiz.lastFeedback = {
            qIdx: state.etyQuiz.idx,
            slotIdx: curSlotIdx,
            ok: sl.ok,
            text: sl.ok
              ? ('✓ ' + (numCircles[curSlotIdx] || (curSlotIdx + 1)) + ' [' + sl.glyph + '] ' + sl.answer + ' — 성공!')
              : ('✕ ' + (numCircles[curSlotIdx] || (curSlotIdx + 1)) + ' [' + sl.glyph + '] 오답 — 정답: ' + sl.answer)
          };
          // 다음 미풀이 빈칸으로 자동 이동
          var nextEmpty = curE.slots.findIndex(function (x) { return x.picked === null; });
          if (nextEmpty >= 0) {
            state.etyQuiz.activeSlot = nextEmpty;
          } else if (!curE.recorded) {
            curE.recorded = true;
            var allOk = curE.slots.every(function (x) { return x.ok; });
            var it0 = curE.item;
            state.etyQuiz.results.push({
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
        return;
      }

      if (target.closest('[data-eq-next]') && state.etyQuiz) {
        ev.preventDefault();
        state.etyQuiz.lastFeedback = null;
        if (state.etyQuiz.idx + 1 < state.etyQuiz.items.length) {
          state.etyQuiz.idx += 1;
          state.etyQuiz.activeSlot = 0;
        } else {
          state.etyQuiz.done = true;
        }
        render();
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
        var optIdx = Number(qOpt.getAttribute('data-quiz-opt'));
        var cur = state.quiz.items[state.quiz.idx];
        var picked = cur.options[optIdx];
        var ok = !!(picked && picked.correct);
        state.quiz.pickedOptIdx = optIdx;
        state.quiz.combo = ok ? state.quiz.combo + 1 : 0;
        state.quiz.answers.push({ id: cur.card.id, type: cur.card.type, ok: ok });

        // 즉시 로컬 숙달도 반영 + 틀린 카드는 2세트 쿨다운 기록 + 바깥(PC 서버)으로 전달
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
        return;
      }

      if (target.closest('[data-quiz-next]') && state.quiz) {
        ev.preventDefault();
        if (state.quiz.idx + 1 < state.quiz.items.length) {
          state.quiz.idx += 1;
          state.quiz.pickedOptIdx = null;
        } else {
          state.quiz.done = true;
          var okCnt = state.quiz.answers.filter(function (a) { return a.ok; }).length;
          emitAction({
            kind: 'jp',
            type: 'quiz_done',
            score: okCnt,
            total: state.quiz.items.length
          });
        }
        render();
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

      var mvBtn = target.closest('[data-strip-move]');
      if (mvBtn) {
        ev.preventDefault();
        var delta = Number(mvBtn.getAttribute('data-strip-move')) || 0;
        state.stripIdx = (state.stripIdx + delta + cards.length) % cards.length;
        state.quiz = null;
        render();
      }
    });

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
      getState: function () {
        return Object.assign({}, masteryMap);
      },
      unmount: function () {
        containerEl.innerHTML = '';
      }
    };
  }

  window.StudyModules = window.StudyModules || {};
  window.StudyModules.jp = {
    version: '0.3.0',
    mount: mount
  };
})();
