// 자동 생성 파일 (v2_secretary/export_panel.py) — 직접 수정하지 마세요.
window.PANEL_DATA = {
  "schema_version": "2.1.0-panel-v1",
  "day": "2026-11-30",
  "generated_at": "2026-11-30 04:31:14",
  "made_iso": "2026-11-30T04:31:14+09:00",
  "freshness": {
    "lines": [],
    "pc_locked": "",
    "source": "v2_secretary/data/auto/runs.jsonl"
  },
  "refresh": {},
  "flows": {
    "day": "2026-11-30",
    "same_day": true,
    "model": "gemini-3.8-flash",
    "secs": 88.3,
    "problems": [
      "흐름3 팩트 검사: 숫자 15.0: 근거에 없음 — 지엔씨에너지는 11월 25일 디엘이엔씨와 15.0% 규모(매출 대비)의 ",
      "흐름3 팩트 검사: 인과 '에 힘입어': 근거에 없는 인과(지어냄) — 하나증권 리포트에 따르면 AI 데이터센터 전력 규제 완화 기대감에 힘입어",
      "흐름3 채점 카드 못 읽음(이름 못 찾음: LS ELECTRIC): 데이터센터 전력 인프라 증설 혜택을 받는 전력기기 종목군의 수익률이 코스"
    ],
    "n_cards": 294,
    "flows": [
      {
        "title": "국내외 긴축 장기화 압박과 내수 소비 둔화 흐름",
        "steps": [
          {
            "kind": "팩트",
            "text": "한국은행은 기준금리를 연 3.25%로 인상했다.",
            "refs": [
              {
                "day": "2026-11-27",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "한국은행이 기준금리를 연 3.25%로 인상하고 내년 성장률을 4.1%로 전망했다."
              },
              {
                "day": "2026-11-29",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "한국은행이 기준금리를 3.25%로 인상했다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "한국은행 보도자료에 따르면 2026년 3분기 거주자의 카드 해외 사용금액은 66.3억 달러로 전 분기(58.5억 달러) 대비 13.3% 증가했다.",
            "refs": [
              {
                "day": "2026-11-27",
                "kind": "보도자료",
                "grade": "공식",
                "fact": "2026년 3/4분기 거주자의 카드 해외 사용금액은 66.3억달러를 기록해 전 분기인 58.5억달러보다 13.3% 증가했다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "키움증권 분석에 따르면 11월 소비자심리지수는 전월 대비 2.3pt 하락한 103.1을 기록했다.",
            "refs": [
              {
                "day": "2026-11-28",
                "kind": "리포트",
                "grade": "기관 의견",
                "fact": "키움증권은 11월 소비자심리지수가 전월대비 2.3pt 하락한 103.1을 기록했다고 밝혔다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "뉴스비전e와 글로벌이코노믹 보도에 따르면 미국 경제의 고성장·고물가 압박 속에 연준 금리 인상론이 부상하고 11월 신규 고용 전망(8만 5000명)이 변수로 떠올랐다.",
            "refs": [
              {
                "day": "2026-11-29",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "미국 경제가 고성장과 고물가를 동시 압박받으며 연준 금리 인상론이 부상했다."
              },
              {
                "day": "2026-11-30",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "미국 11월 신규 고용이 8만5000명으로 전망되며 연준 금리 인상 변수가 되었다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "연준 미셸 보우먼(Bowman) 이사는 연설을 통해 절차보다 핵심 위험에 먼저 대응하도록 감독 권한과 책임을 명확히 할 계획이라고 밝혔다.",
            "refs": [
              {
                "day": "2026-11-25",
                "kind": "연준 연설",
                "grade": "기관 의견",
                "fact": "절차와 문서 작업보다 핵심 위험에 먼저 손을 쓰도록 연준 안의 권한과 책임을 분명히 하겠다는 계획입니다."
              }
            ]
          },
          {
            "kind": "추정·연결",
            "text": "한국은행의 기준금리 인상 조치와 미국의 통화 긴축 경계감이 맞물린 가운데 소비자심리지수가 하락세를 보여 금융 비용 부담과 거시 내수 위축 압력이 이어지고 있다.",
            "refs": [
              {
                "day": "2026-11-27",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "한국은행이 기준금리를 연 3.25%로 인상하고 내년 성장률을 4.1%로 전망했다."
              },
              {
                "day": "2026-11-28",
                "kind": "리포트",
                "grade": "기관 의견",
                "fact": "키움증권은 11월 소비자심리지수가 전월대비 2.3pt 하락한 103.1을 기록했다고 밝혔다."
              },
              {
                "day": "2026-11-29",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "한국은행이 기준금리를 3.25%로 인상했다."
              },
              {
                "day": "2026-11-29",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "미국 경제가 고성장과 고물가를 동시 압박받으며 연준 금리 인상론이 부상했다."
              }
            ]
          }
        ],
        "counter": "하나증권 리포트에 따르면 통신주 등 일부 종목은 금리 하락과 비과세 배당 영향으로 세후 배당수익률이 5%를 웃돌았다.",
        "same_dart": [],
        "claims": [
          {
            "claim": "국내 기준금리 인상과 통화 긴축 경계로 채권 시장 금리가 추가 상승세를 나타낼 것이다.",
            "measure": "국고채 3년 금리",
            "baseline": "없음",
            "win_if": "+0.10%p 이상 상승",
            "after_days": 30,
            "reader": "읽음"
          }
        ]
      },
      {
        "title": "HBM 주도권 다지기와 맞춤형 후공정 설비 투자 확대",
        "steps": [
          {
            "kind": "팩트",
            "text": "네오셈은 11월 25일 삼성전자와 10.1% 규모(매출 대비)의 CLT INTERFACE BOARD 공급계약을 체결했다고 공시했다.",
            "refs": [
              {
                "day": "2026-11-25",
                "kind": "공시",
                "grade": "공식",
                "fact": "네오셈 단일판매ㆍ공급계약체결: CLT INTERFACE BOARD 삼성전자 (매출 대비 10.1%)"
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "엑시콘은 11월 26일 삼성전자와 12.2% 규모(매출 대비)의 CLT Interface Board 공급계약을 체결했다고 공시했다.",
            "refs": [
              {
                "day": "2026-11-26",
                "kind": "공시",
                "grade": "공식",
                "fact": "엑시콘 단일판매ㆍ공급계약체결: CLT Interface Board 삼성전자 (매출 대비 12.2%)"
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "SK하이닉스는 주가 급락 국면에서 자사주 매수 주문량을 하루 35만 주에서 70만 주로 2배 확대했다.",
            "refs": [
              {
                "day": "2026-11-27",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "SK하이닉스가 자사주 매수 주문량을 하루 70만 주로 2배 확대했다."
              },
              {
                "day": "2026-11-28",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "주가 급락에 따라 SK하이닉스가 자사주 매수 주문량을 하루 35만주에서 70만주로 확대했다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "글로벌이코노믹 및 조선일보 보도에 따르면 삼성전자는 충남 온양에 46조 원 규모의 첨단 HBM 패키징 거점 공장을 착공해 2028년 가동을 목표로 하고 있다.",
            "refs": [
              {
                "day": "2026-11-28",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "삼성전자가 46조 규모의 온양 HBM 공장을 착공했다."
              },
              {
                "day": "2026-11-30",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "충남 온양에 최첨단 HBM 거점을 확대하며 2028년 가동을 목표로 한다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "복수 보도에 따르면 SK하이닉스는 임원인사와 조직개편을 앞두고 있으며 삼성전자는 개발 지휘체계를 단순화해 맞춤형 메모리 대응에 나섰다.",
            "refs": [
              {
                "day": "2026-11-29",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "SK하이닉스가 임원인사와 조직개편을 앞두고 있으며 삼성은 개발 지휘체계를 단순화한다."
              },
              {
                "day": "2026-11-29",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "AI칩 설계가 갈리자 삼성과 SK하이닉스가 맞춤형 메모리로 승부수를 띄웠다."
              }
            ]
          },
          {
            "kind": "추정·연결",
            "text": "HBM 중심의 공정 고도화가 이어지면서 대형 반도체 제조사의 검사 기판(CLT 보드) 등 후공정 핵심 부품사로 실제 발주가 집행되고 있다.",
            "refs": [
              {
                "day": "2026-11-25",
                "kind": "공시",
                "grade": "공식",
                "fact": "네오셈 단일판매ㆍ공급계약체결: CLT INTERFACE BOARD 삼성전자 (매출 대비 10.1%)"
              },
              {
                "day": "2026-11-26",
                "kind": "공시",
                "grade": "공식",
                "fact": "엑시콘 단일판매ㆍ공급계약체결: CLT Interface Board 삼성전자 (매출 대비 12.2%)"
              },
              {
                "day": "2026-11-28",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "삼성전자가 46조 규모의 온양 HBM 공장을 착공했다."
              },
              {
                "day": "2026-11-29",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "SK하이닉스가 임원인사와 조직개편을 앞두고 있으며 삼성은 개발 지휘체계를 단순화한다."
              }
            ]
          }
        ],
        "counter": "일각에서는 삼성전자 주가 4만원대 하락 전망이 나왔으며 대신증권은 중국 화웨이의 HBM 개발 진전으로 국내 반도체 투톱의 부담 요인을 지적했다.",
        "same_dart": [
          "대성하이텍 단일판매ㆍ공급계약체결: 반도체 후공정 테스트용 부품 제작 장비 공급 계약 JIANGSU HANCHUANG MACHINERY CO., (매출 대비 23.63%)",
          "유니테스트 단일판매ㆍ공급계약체결: 반도체 검사장비 (GEN6 SSD TESTER) Micron Semiconductor Technology (매출 대비 11.17%)",
          "그린생명과학 단일판매ㆍ공급계약체결: AI반도체 소재 공급계약 그린케미칼(주) (매출 대비 41.52%)"
        ],
        "claims": [
          {
            "claim": "자사주 매수 확대 및 차세대 패키징 설비 투자를 강화하는 SK하이닉스의 수익률이 코스피를 상회할 것이다.",
            "measure": "SK하이닉스",
            "baseline": "코스피",
            "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
            "after_days": 30,
            "reader": "읽음"
          }
        ]
      },
      {
        "title": "AI 데이터센터발 전력 인프라 확장과 분산 전원 장비 수주",
        "steps": [
          {
            "kind": "팩트",
            "text": "지엔씨에너지는 11월 25일 디엘이엔씨와 15.0% 규모(매출 대비)의 김포데이터센터 가스터빈 비상발전기 공급계약을 체결했다고 공시했다.",
            "refs": [
              {
                "day": "2026-11-25",
                "kind": "공시",
                "grade": "공식",
                "fact": "지엔씨에너지 단일판매ㆍ공급계약체결: 김포데이터센터 가스터빈 비상발전기외 디엘이엔씨(주) (매출 대비 15%)"
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "지엔씨에너지는 11월 27일 씨제이대한통운과 12.8% 규모(매출 대비)의 안산 AIDC 가스터빈 발전기 공급계약을 체결했다고 공시했다.",
            "refs": [
              {
                "day": "2026-11-27",
                "kind": "공시",
                "grade": "공식",
                "fact": "지엔씨에너지 단일판매ㆍ공급계약체결: 안산 AIDC 가스터빈 발전기 씨제이대한통운(주) (매출 대비 12.8%)"
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "비나텍은 11월 27일 SANMINA CORPORATION과 15.95% 규모(매출 대비)의 데이터센터용 슈퍼커패시터 공급계약을 정정 공시했다.",
            "refs": [
              {
                "day": "2026-11-27",
                "kind": "공시",
                "grade": "공식",
                "fact": "비나텍 [기재정정]단일판매ㆍ공급계약체결: 데이터센터용 슈퍼커패시터 공급계약 SANMINA CORPORATION (매출 대비 15.95%)"
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "복수 보도에 따르면 GS는 강원도 동해에 최대 120조 원 규모를 투자해 1.2GW급 AI 데이터센터 건립을 착공했다.",
            "refs": [
              {
                "day": "2026-11-28",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "GS가 1.2GW AI 데이터센터를 착공하며 최대 120조원 및 15조원 투자 사업의 첫발을 내디뎠다."
              },
              {
                "day": "2026-11-29",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "아시아 최대 AI 데이터센터가 동해에 착공하며 GS가 최대 120조원을 투자한다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "한국경제 보도에 따르면 미국 데이터센터 증설로 전선 수요가 급증하는 가운데 중압케이블 부문이 내년 미국에서만 2조 원대 매출을 기록할 예정이다.",
            "refs": [
              {
                "day": "2026-11-29",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "중압케이블이 캐시카우로 떠오르며 내년 美서만 2조 매출을 기록할 예정이다."
              },
              {
                "day": "2026-11-29",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "미국 데이터센터에서 전선 수요가 폭증하고 있다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "하나증권 리포트에 따르면 AI 데이터센터 전력 규제 완화 기대감에 힘입어 LS ELECTRIC과 효성중공업에 대한 긍정적 투자의견이 제시됐다.",
            "refs": [
              {
                "day": "2026-11-27",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "하나증권이 AI 데이터센터 전력 규제 완화에 따라 LS ELECTRIC과 효성중공업의 적극 매수를 제시했다."
              }
            ]
          },
          {
            "kind": "추정·연결",
            "text": "초대형 AI 데이터센터 착공과 전력망 포화가 맞물리면서 비상 발전기, 슈퍼커패시터, 케이블 등 전력 기기·전선 장비 기업의 수주 실적이 가시화되고 있다.",
            "refs": [
              {
                "day": "2026-11-25",
                "kind": "공시",
                "grade": "공식",
                "fact": "지엔씨에너지 단일판매ㆍ공급계약체결: 김포데이터센터 가스터빈 비상발전기외 디엘이엔씨(주) (매출 대비 15%)"
              },
              {
                "day": "2026-11-27",
                "kind": "공시",
                "grade": "공식",
                "fact": "비나텍 [기재정정]단일판매ㆍ공급계약체결: 데이터센터용 슈퍼커패시터 공급계약 SANMINA CORPORATION (매출 대비 15.95%)"
              },
              {
                "day": "2026-11-27",
                "kind": "공시",
                "grade": "공식",
                "fact": "지엔씨에너지 단일판매ㆍ공급계약체결: 안산 AIDC 가스터빈 발전기 씨제이대한통운(주) (매출 대비 12.8%)"
              },
              {
                "day": "2026-11-27",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "하나증권이 AI 데이터센터 전력 규제 완화에 따라 LS ELECTRIC과 효성중공업의 적극 매수를 제시했다."
              },
              {
                "day": "2026-11-28",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "GS가 1.2GW AI 데이터센터를 착공하며 최대 120조원 및 15조원 투자 사업의 첫발을 내디뎠다."
              },
              {
                "day": "2026-11-29",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "중압케이블이 캐시카우로 떠오르며 내년 美서만 2조 매출을 기록할 예정이다."
              },
              {
                "day": "2026-11-29",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "미국 데이터센터에서 전선 수요가 폭증하고 있다."
              }
            ]
          }
        ],
        "counter": "이투뉴스 보도에 따르면 전기료 인상과 전력난 우려로 인해 AI 데이터센터 건립에 대한 지역 반대 및 기업 인수전 차질이 나타났다.",
        "same_dart": [],
        "claims": [
          {
            "claim": "데이터센터 전력 인프라 증설 혜택을 받는 전력기기 종목군의 수익률이 코스피 대비 강세를 보일 것이다.",
            "measure": "LS ELECTRIC, 효성중공업",
            "baseline": "코스피",
            "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
            "after_days": 30,
            "reader": "채점 불가"
          }
        ]
      },
      {
        "title": "대규모 ESS 중앙계약시장 개시와 배터리 설비 발주 가시화",
        "steps": [
          {
            "kind": "팩트",
            "text": "티에스아이는 11월 26일 해외 이차전지기업과 12.6% 규모(매출 대비)의 2차전지 믹싱시스템 공급계약을 정정 공시했다.",
            "refs": [
              {
                "day": "2026-11-26",
                "kind": "공시",
                "grade": "공식",
                "fact": "티에스아이 [기재정정]단일판매ㆍ공급계약체결: 2차전지 믹싱시스템 해외 이차전지기업 (매출 대비 12.6%)"
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "이노메트리는 11월 27일 탑머티리얼과 10.69% 규모(매출 대비)의 2차전지 제조장비 공급계약을 체결했다고 공시했다.",
            "refs": [
              {
                "day": "2026-11-27",
                "kind": "공시",
                "grade": "공식",
                "fact": "이노메트리 [기재정정]단일판매ㆍ공급계약체결: 2차전지 제조장비 (주)탑머티리얼 (매출 대비 10.69%)"
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "복수 보도에 따르면 제3차 ESS 중앙계약시장에서 총 2조 원 물량 중 삼성SDI가 63%, SK온이 37%를 확보해 양분했다.",
            "refs": [
              {
                "day": "2026-11-27",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "2조원 ESS 물량을 양분하여 삼성SDI 63%, SK온 37%를 확보했다."
              },
              {
                "day": "2026-11-27",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "제3차 ESS 중앙계약시장에서 삼성SDI가 선정됐다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "복수 보도에 따르면 한국동서발전은 ESS 입찰에서 672MW(4032MWh 규모)를 확보하며 전국 14곳에 총 1194MW급 대규모 ESS 단지 구축을 추진해 국내 1위에 올랐다.",
            "refs": [
              {
                "day": "2026-11-27",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "동서발전이 ESS 중앙계약시장을 확보하고 전국 14곳에 1194MW 규모 ESS를 구축한다."
              },
              {
                "day": "2026-11-28",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "한국동서발전이 4032MWh 규모의 전력망의 댐을 구축하며 에너지저장장치 국내 최대 용량을 확보하고 ESS 입찰 672MW를 확보했다."
              },
              {
                "day": "2026-11-29",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "동서발전이 ESS 입찰에서 672MW를 확보해 국내 누적 용량 1위를 차지했다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "조선일보 보도에 따르면 국내 배터리 업계는 내년까지 북미 ESS 생산능력을 70GWh 이상으로 대폭 확대할 계획이다.",
            "refs": [
              {
                "day": "2026-11-30",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "내년까지 북미 ESS 생산능력을 70GWh 이상으로 확대한다."
              }
            ]
          },
          {
            "kind": "추정·연결",
            "text": "국내 전력망 안정화를 위한 ESS 대규모 입찰 사업이 집행됨에 따라 배터리 셀 제조사와 장비·부품 공급망 전반에 수주 낙수효과가 구체화되고 있다.",
            "refs": [
              {
                "day": "2026-11-26",
                "kind": "공시",
                "grade": "공식",
                "fact": "티에스아이 [기재정정]단일판매ㆍ공급계약체결: 2차전지 믹싱시스템 해외 이차전지기업 (매출 대비 12.6%)"
              },
              {
                "day": "2026-11-27",
                "kind": "공시",
                "grade": "공식",
                "fact": "이노메트리 [기재정정]단일판매ㆍ공급계약체결: 2차전지 제조장비 (주)탑머티리얼 (매출 대비 10.69%)"
              },
              {
                "day": "2026-11-27",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "2조원 ESS 물량을 양분하여 삼성SDI 63%, SK온 37%를 확보했다."
              },
              {
                "day": "2026-11-28",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "한국동서발전이 4032MWh 규모의 전력망의 댐을 구축하며 에너지저장장치 국내 최대 용량을 확보하고 ESS 입찰 672MW를 확보했다."
              },
              {
                "day": "2026-11-30",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "내년까지 북미 ESS 생산능력을 70GWh 이상으로 확대한다."
              }
            ]
          }
        ],
        "counter": "하나증권 리포트에 따르면 세방전지는 원가 부담과 물류비 증가로 3분기 영업이익률이 0.6% 수준으로 급락했다.",
        "same_dart": [],
        "claims": [
          {
            "claim": "ESS 중앙계약시장 최대 물량을 확보한 삼성SDI가 시장 대비 초과 수익을 낼 것이다.",
            "measure": "삼성SDI",
            "baseline": "코스피",
            "win_if": "measure 평균 수익률이 baseline보다 +2%p 이상",
            "after_days": 30,
            "reader": "읽음"
          }
        ]
      },
      {
        "title": "제조 무인화 수요 촉발과 글로벌 휴머노이드 로봇 상용화 경쟁",
        "steps": [
          {
            "kind": "팩트",
            "text": "대성하이텍은 11월 25일 JIANGSU HANCHUANG MACHINERY와 23.63% 규모(매출 대비)의 반도체 후공정 테스트용 부품 제작 장비 공급계약을 체결했다고 공시했다.",
            "refs": [
              {
                "day": "2026-11-25",
                "kind": "공시",
                "grade": "공식",
                "fact": "대성하이텍 단일판매ㆍ공급계약체결: 반도체 후공정 테스트용 부품 제작 장비 공급 계약 JIANGSU HANCHUANG MACHINERY CO., (매출 대비 23.63%)"
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "복수 보도에 따르면 삼성전자는 내년 1월 CES에서 첫 휴머노이드 로봇을 공개할 예정이다.",
            "refs": [
              {
                "day": "2026-11-29",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "삼성전자가 첫 휴머노이드 로봇을 내년 1월 CES서 공개한다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "프라임경제 및 복수 보도에 따르면 삼성전자의 반도체 생산라인 100% 무인화 추진에 발맞춰 로봇 파트너사인 제우스의 정비 로봇 라인 확대 기대감이 커졌다.",
            "refs": [
              {
                "day": "2026-11-27",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "삼성그룹 로봇 파트너 제우스가 삼성전자 반도체 100% 무인화에 라인 확대 기대감이 증폭됐다."
              },
              {
                "day": "2026-11-28",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "삼성 반도체 장비 정비를 로봇이 맡으며 제우스가 삼성전자 반도체 100% 무인화에 따른 라인 확대 기대감을 모으고 있다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "DS투자증권 리포트에 따르면 두산로보틱스의 3분기 연결 매출은 162억 원으로 전년 동기 대비 59% 증가했다.",
            "refs": [
              {
                "day": "2026-11-28",
                "kind": "리포트",
                "grade": "기관 의견",
                "fact": "두산로보틱스의 3분기 연결 매출은 162억 원을 기록해 전년 동기 대비 59% 늘었다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "복수 보도에 따르면 레인보우로보틱스는 휴머노이드 상용화 기대감 속에 코스닥 시가총액 2위에 올랐다.",
            "refs": [
              {
                "day": "2026-11-28",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "휴머노이드 기대감에 로봇주가 질주하며 레인보우로보틱스가 코스닥 2위에 올랐다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "제민일보 및 초이스스탁US 보도에 따르면 테슬라는 휴머노이드 로봇 생산 기반 확충을 위해 독일 로봇 부품 및 정밀 설비 업체 인수를 추진 중이다.",
            "refs": [
              {
                "day": "2026-11-28",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "테슬라가 독일 정밀기계 기업 인수에 나서며 휴머노이드 로봇 생산 기반을 강화하고 있다."
              },
              {
                "day": "2026-11-29",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "테슬라가 독일 로봇 부품 설비업체 인수를 추진한다."
              }
            ]
          },
          {
            "kind": "추정·연결",
            "text": "반도체 공장 무인화와 글로벌 빅테크의 제조 인력 대체 수요가 맞물려 휴머노이드 로봇 하드웨어 및 협동로봇 제조 기업의 사업화 속도가 빨라지고 있다.",
            "refs": [
              {
                "day": "2026-11-27",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "삼성그룹 로봇 파트너 제우스가 삼성전자 반도체 100% 무인화에 라인 확대 기대감이 증폭됐다."
              },
              {
                "day": "2026-11-28",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "삼성 반도체 장비 정비를 로봇이 맡으며 제우스가 삼성전자 반도체 100% 무인화에 따른 라인 확대 기대감을 모으고 있다."
              },
              {
                "day": "2026-11-28",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "휴머노이드 기대감에 로봇주가 질주하며 레인보우로보틱스가 코스닥 2위에 올랐다."
              },
              {
                "day": "2026-11-28",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "테슬라가 독일 정밀기계 기업 인수에 나서며 휴머노이드 로봇 생산 기반을 강화하고 있다."
              },
              {
                "day": "2026-11-28",
                "kind": "리포트",
                "grade": "기관 의견",
                "fact": "두산로보틱스의 3분기 연결 매출은 162억 원을 기록해 전년 동기 대비 59% 늘었다."
              },
              {
                "day": "2026-11-29",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "삼성전자가 첫 휴머노이드 로봇을 내년 1월 CES서 공개한다."
              }
            ]
          }
        ],
        "counter": "한국경제 보도에 따르면 단기 주가 반등 과정에서 초고수 투자자들은 반도체를 매수하는 대신 로봇과 바이오 주식을 순매도했다.",
        "same_dart": [
          "유니테스트 단일판매ㆍ공급계약체결: 반도체 검사장비 (GEN6 SSD TESTER) Micron Semiconductor Technology (매출 대비 11.17%)",
          "그린생명과학 단일판매ㆍ공급계약체결: AI반도체 소재 공급계약 그린케미칼(주) (매출 대비 41.52%)",
          "네오셈 단일판매ㆍ공급계약체결: CLT INTERFACE BOARD 삼성전자 (매출 대비 10.1%)",
          "엑시콘 단일판매ㆍ공급계약체결: CLT Interface Board 삼성전자 (매출 대비 12.2%)"
        ],
        "claims": [
          {
            "claim": "제조 무인화 및 신형 휴머노이드 발표 모멘텀을 보유한 로봇 기업들의 주가 수익률이 코스닥 지수를 상회할 것이다.",
            "measure": "레인보우로보틱스, 두산로보틱스, 제우스",
            "baseline": "코스닥",
            "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
            "after_days": 30,
            "reader": "읽음"
          }
        ]
      }
    ],
    "source": "v2_secretary/data/flows/2026-11-30.json",
    "ledger": {
      "pending": [
        {
          "made": "2026-11-26",
          "due": "2026-12-10",
          "measure": "수산인더스트리",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.262,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-27",
          "due": "2026-12-11",
          "measure": "국고채 3년 금리",
          "baseline": "없음",
          "win_if": "+0.05%p 이상 상승",
          "base_rate": 0.372,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-28",
          "due": "2026-12-12",
          "measure": "국고채 3년 금리",
          "baseline": "없음",
          "win_if": "+0.10%p 이상 상승",
          "base_rate": 0.233,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-29",
          "due": "2026-12-13",
          "measure": "국고채 3년 금리",
          "baseline": "없음",
          "win_if": "+0.10%p 이상 상승",
          "base_rate": 0.233,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-24",
          "due": "2026-12-24",
          "measure": "구리 가격",
          "baseline": "없음",
          "win_if": "+2.0% 이상 상승",
          "base_rate": 0.518,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-24",
          "due": "2026-12-24",
          "measure": "금양그린파워, GS건설",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.304,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-24",
          "due": "2026-12-24",
          "measure": "일진전기, 대한전선",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.422,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-24",
          "due": "2026-12-24",
          "measure": "프로텍, 기가비스, 테스, SFA반도체",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.497,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-24",
          "due": "2026-12-24",
          "measure": "한울소재과학, SNT에너지, 오르비텍",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.418,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-25",
          "due": "2026-12-25",
          "measure": "금양그린파워, 대한전선",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.352,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-25",
          "due": "2026-12-25",
          "measure": "미국 10년 국채 금리",
          "baseline": "없음",
          "win_if": "+0.10%p 이상 상승",
          "base_rate": 0.318,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-25",
          "due": "2026-12-25",
          "measure": "프로텍, 기가비스, 유니테스트",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.455,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-25",
          "due": "2026-12-25",
          "measure": "한울소재과학, 한전기술, 현대건설",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.386,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-25",
          "due": "2026-12-25",
          "measure": "한진, 에코프로, 포스코퓨처엠",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.264,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-26",
          "due": "2026-12-26",
          "measure": "네오셈, 유니테스트",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.366,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-26",
          "due": "2026-12-26",
          "measure": "엠엑스로보틱스, 레인보우로보틱스",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.404,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-26",
          "due": "2026-12-26",
          "measure": "원/달러 환율",
          "baseline": "없음",
          "win_if": "-1.0% 이상 하락",
          "base_rate": null,
          "status": "채점 불가",
          "reason": "이름 못 찾음: 원, 달러 환율"
        },
        {
          "made": "2026-11-26",
          "due": "2026-12-26",
          "measure": "지엔씨에너지, 서진시스템",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.516,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-27",
          "due": "2026-12-27",
          "measure": "수산인더스트리, 현대건설",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.37,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-27",
          "due": "2026-12-27",
          "measure": "에코앤드림, 티에스아이",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.252,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-27",
          "due": "2026-12-27",
          "measure": "유니테스트, 네오셈",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.364,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-27",
          "due": "2026-12-27",
          "measure": "지엔씨에너지, 서진시스템",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.514,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-28",
          "due": "2026-12-28",
          "measure": "네오셈, 엑시콘, 유니테스트",
          "baseline": "필라델피아 반도체지수",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.386,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-28",
          "due": "2026-12-28",
          "measure": "삼성SDI",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.335,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-28",
          "due": "2026-12-28",
          "measure": "제우스, 레인보우로보틱스, 두산로보틱스",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.386,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-28",
          "due": "2026-12-28",
          "measure": "지엔씨에너지, 비나텍",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.64,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-29",
          "due": "2026-12-29",
          "measure": "네오셈, 유니테스트",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.36,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-29",
          "due": "2026-12-29",
          "measure": "두산로보틱스, 제우스",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.327,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-29",
          "due": "2026-12-29",
          "measure": "삼성SDI",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.335,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-29",
          "due": "2026-12-29",
          "measure": "지엔씨에너지, 비나텍",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.638,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-30",
          "due": "2026-12-30",
          "measure": "LS ELECTRIC, 효성중공업",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": null,
          "status": "채점 불가",
          "reason": "이름 못 찾음: LS ELECTRIC"
        },
        {
          "made": "2026-11-30",
          "due": "2026-12-30",
          "measure": "SK하이닉스",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.529,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-30",
          "due": "2026-12-30",
          "measure": "국고채 3년 금리",
          "baseline": "없음",
          "win_if": "+0.10%p 이상 상승",
          "base_rate": 0.356,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-30",
          "due": "2026-12-30",
          "measure": "레인보우로보틱스, 두산로보틱스, 제우스",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.387,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-11-30",
          "due": "2026-12-30",
          "measure": "삼성SDI",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +2%p 이상",
          "base_rate": 0.363,
          "status": "대기",
          "reason": ""
        }
      ],
      "n_pending": 35,
      "graded": [],
      "n_graded": 0,
      "n_hit": 0,
      "expected_hit": null,
      "n_with_base": 0,
      "next_due": "2026-12-10",
      "source": "v2_secretary/data/claims.jsonl · v2_secretary/data/claims_graded.jsonl"
    }
  },
  "distress": {
    "day": "2026-11-30",
    "days": 7,
    "total_7d": 0,
    "today": 0,
    "prior_week_avg": 0.0,
    "days_logged": 0,
    "warn": false,
    "ready": false,
    "warn_why": "기준 쌓는 중 (0/22일) — 그 전엔 경보 안 띄움",
    "by_market": {},
    "by_kind": {},
    "items": [],
    "note": "부실 징후 공시·기사는 하나씩 화면에 올리지 않고 몰릴 때만 경보(ADD-27 2번). 업종 칸은 아직 없음",
    "source": "v2_secretary/data/distress_events.jsonl"
  },
  "power_geo": {
    "day": "2026-11-30",
    "total_tagged": 9,
    "active_regions": 4,
    "regions": [
      {
        "region": "강원",
        "count": 0,
        "items": []
      },
      {
        "region": "제주",
        "count": 3,
        "items": [
          {
            "id": "i609f6e2862",
            "title": "제주에서 한낮에 세탁기를 돌리면 전기요금이 반값 되는 날은 - 사례뉴스",
            "source": "구글뉴스 '전기요금'",
            "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTFByYnVtMHlGWDhXTGRsVlB4YVF3WnQ4alhzdHA0NGpPY2xDTTlyT184T3lTMm9Ia2NoY2VkdGN5NHJ6clY1QjBLdFNodHZqajhCUHdnUXZyTWoxN0x5dTRrRVhTdXJCSzd0Smow0gFvQVVfeXFMT3REa3BWRFd3WXRaSmhPNXdqcXJHVERPQ0JabHZGc1ZyQ25wN0Zib2dDblU0WXJWdHdKYVg4RDZwYjNVa2p3cHRFWEdQbXZlMmI3WDZzODJaRU0wSWVNaXpCbGU3Y0V6ekdmaE96Yl9F?oc=5",
            "lane": "뉴스"
          },
          {
            "id": "i972074b27a",
            "title": "남는 전기 쓰면 전력량요금 반값… 제주 12월부터 '전기예보' - 파이낸셜뉴스",
            "source": "구글뉴스 '전기요금'",
            "link": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE11WGhHdFpWLVNPS0MzN0xHUzFDVTNGbXBmMVNGV09CT2xoNzREQ1JseWZ4Z2EySm5HcndLcVZCcGx5X1ZucmJFbzFqckkxQ0RWeG5JV2ZXQ2hhQQ?oc=5",
            "lane": "뉴스"
          },
          {
            "id": "i82fc75db20",
            "title": "‘추자해상풍력’ 엇박자 우려에 제주도 “정부, 반대 입장 아니” - 삼다일보",
            "source": "구글뉴스 '전력수급기본계획 에너지 정책'",
            "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9OUnJZYTlWYXBKbnQ5aVAzV25pdHM4b2d0VUZEbUJ0b1FLSUJMQ0xsanFPb2pHNmpRWHVCbTBwSzRFTEdnbndHbl9maWlKRy1kREpfSHhDQ0pSdDd3UTBmVTVpbkdiRW14OHkyVA?oc=5",
            "lane": "뉴스"
          }
        ]
      },
      {
        "region": "경남·창원",
        "count": 2,
        "items": [
          {
            "id": "iec0ac4c594",
            "title": "동서발전, ESS 입찰 물량 672㎿ 확보…누적 용량 국내 1위 - 울산매일 - 울산최초, 최고의 조간신문",
            "source": "구글뉴스 'ESS 에너지저장'",
            "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE9GZE1XSjg4ZER4U25ESFFDYkd5Z3VjZjBaMGtmVGwtSENkR1liTm0wSmVxandEWUkwd0dkTm5wZjRyTm1yN24yblNRTmhfN0NQekJhOVFMWmEwcTVjVEhheXRmNEhYZm9iRFHSAW5BVV95cUxPOW0tbGpQbTRQbEhqOHYyN2VfeEhhb2JYT3hHWllVZC1zLS10OTRMZ2psMnNJRjhsR3E1TGdpSm1sajFPSm5CanN5S0VlV1BVMEVWUXB5M1VqUGxXeXVJWjZ4dlBHT2t0ZFZHRnIzdw?oc=5",
            "lane": "뉴스"
          },
          {
            "id": "i65778607b9",
            "title": "고리 1호기 철거 본격화…1000조 원전 해체시장 조준",
            "source": "한국경제 경제",
            "link": "https://www.hankyung.com/article/2026112972671",
            "lane": "뉴스"
          }
        ]
      },
      {
        "region": "경북·포항",
        "count": 0,
        "items": []
      },
      {
        "region": "호남",
        "count": 0,
        "items": []
      },
      {
        "region": "충청",
        "count": 3,
        "items": [
          {
            "id": "icc2528b62f",
            "title": "충남 논산에 대규모 ESS단지 구축 - 금강일보",
            "source": "구글뉴스 'ESS 에너지저장'",
            "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTFBoQ0pwMHpLQ2picWVIYk1RMmhzelQ1NE1IaUxxc2NYZU1abk9QTngyTG9rdWV6LTR0cmtOVEdoMlBPREczQzVQS0p2Nm1QWV9Dd1QwZ1dNVG5FNXYzb0EtbWhEdGtsOEQ3cFE?oc=5",
            "lane": "뉴스"
          },
          {
            "id": "id0e3c03124",
            "title": "전력 생산 1위 충남 '요금 할인'은 적게…보완책 국회서 표류 [국회 문턱 못 넘는 충청 현안 ⑨] - 대전일보",
            "source": "구글뉴스 '전기요금'",
            "link": "https://news.google.com/rss/articles/CBMic0FVX3lxTE44MXRCSmd0dTB5bE9NLVlCQ3RCNkNUc25DR2g5Y2VnR3RjN0dLN0ZJbnBPczE5YXJ2UUM2c0x1TkloZmJqdlRNd1FvNFR3a3FKdjBlQ2pIMTF3QlZ0VE02bzNNdXJaR2ZERjl1MmdsSHZPS2_SAXNBVV95cUxOODF0QkpndHUweWxPTS1ZQkN0QjZDVHNuQ0doOWNlZ0d0YzdHSzdGSW5wT3MxOWFydlFDNnNMdU5JaGZianZUTXdRbzRUd2txSnYwZUNqSDExd0JWdFRNNm8zTXVyWkdmREY5dTJnbEh2T0tv?oc=5",
            "lane": "뉴스"
          },
          {
            "id": "i6ef04e744b",
            "title": "보령 2조원 AI 데이터센터 ‘사업부지 계약’…첨단산업 전환 첫발 - 녹색경제신문",
            "source": "구글뉴스 '데이터센터 전력'",
            "link": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9KT0gxcXBEV052LTY5dlphQWJxTHVHUVlOU2VaejJ1c0hTTFNPZlBrWUZrUmwwQnNSeHJpeVJHNmZMRWlRdFVQUlR3LWp2MWxRRjRmUjdPQjI0bFFBeVREWnl5eGJjREt5?oc=5",
            "lane": "뉴스"
          }
        ]
      },
      {
        "region": "수도권·송도",
        "count": 1,
        "items": [
          {
            "id": "i928bc98973",
            "title": "인천지하철 전기요금 1년 새 42억 원 급증…운영비 부담 가중 - 경기신문",
            "source": "구글뉴스 '전기요금'",
            "link": "https://news.google.com/rss/articles/CBMiYkFVX3lxTFA4YW91bzhFRFQwUFFUVjJJbG5pSzQ4WXRrTDMySEpEYVkwV0hlQUdyeEVzZHZoLVlKTlJuMGdsQjRuOTc2NHByeTY1ZFhlZTVMaXljUXl6ckRsbmFMcWY4RnVB?oc=5",
            "lane": "뉴스"
          }
        ]
      }
    ],
    "note": "지역 꼬리표 = 제목에 전력·원전·ESS·데이터센터 등 낱말이 있고 지역 이름이 있을 때(gate_v5.GEO_PATTERNS, 0콜)",
    "source": "v2_secretary/결과/문앞/2026-11-30_문앞교통정리_길별.json"
  },
  "cherry": {
    "day": "2026-11-30",
    "rows": [],
    "source": "v2_secretary/결과/체리피킹/2026-11-30.json"
  },
  "wardrobes": [
    {
      "id": "sticker",
      "no": 42,
      "name": "42 Sticker · 스티커"
    },
    {
      "id": "squeeze",
      "no": 41,
      "name": "41 Squeeze · 초록 과일"
    },
    {
      "id": "pasteup",
      "no": 31,
      "name": "31 Paste-up · 마분지 오려 붙이기"
    },
    {
      "id": "atelier",
      "no": 3,
      "name": "3 Atelier · 회벽 종이"
    },
    {
      "id": "dose",
      "no": 13,
      "name": "13 Dose · 아침 햇빛"
    }
  ],
  "default_wardrobe": "sticker",
  "marks": {
    "repo": "",
    "got": [],
    "n_got": 0,
    "last_issue": null,
    "src_waiting": [
      {
        "id": "b0fbc698",
        "job": "층 내리기",
        "name": "DART 전날 공시(OpenDART 전수)",
        "tier": "깊게 읽기→제목만",
        "how": "DART",
        "day": "2026-11-19",
        "why": "쓸모 적음: 지난 7일 새 글 5064개 중 4374개(86%)가 제외 보관함 → 빼지 않고 층만 내림(사용자 목록 줄이라 늘 사용자 결정)"
      },
      {
        "id": "396059e2",
        "job": "넣기",
        "name": "구글뉴스 'mRNA 세포치료제 기술'",
        "tier": "제목만",
        "how": "구글뉴스",
        "day": "2026-11-19",
        "why": "AI(관심 분야 점수): 바이오 공학 기술 동향을 전력전자 전공자의 관점에서 모니터링 · 구멍: 관심 분야 점수 5: 바이오의약 (항체·mRNA·세포치료) — 지난 7일 제목 848개 중 0개 · 대기 이유: AI 확신 보통"
      },
      {
        "id": "1a57684b",
        "job": "넣기",
        "name": "구글뉴스 '사이버보안 취약점 보안뉴스'",
        "tier": "제목만",
        "how": "구글뉴스",
        "day": "2026-11-26",
        "why": "AI(관심 분야 점수): 전력망 및 산업 제어 시스템 보안 관련 최신 동향 파악을 위해 필요함 · 구멍: 사이버보안 · 대기 이유: AI 확신 보통, 받은 제목 8개 중 검색어 든 것 25%"
      },
      {
        "id": "e9d49791",
        "job": "넣기",
        "name": "구글뉴스 '바이오의약품 항체 mRNA'",
        "tier": "제목만",
        "how": "구글뉴스",
        "day": "2026-11-26",
        "why": "AI(관심 분야 점수): 바이오 산업의 기술적 진보와 공학적 응용 사례를 모니터링하기 위함 · 구멍: 바이오의약 (항체·mRNA·세포치료) · 대기 이유: AI 확신 보통, 받은 제목 5개 중 검색어 든 것 0%"
      },
      {
        "id": "9c77f700",
        "job": "넣기",
        "name": "구글뉴스 '양자컴퓨팅 알고리즘 최적화'",
        "tier": "제목만",
        "how": "구글뉴스",
        "day": "2026-11-26",
        "why": "AI(관심 분야 점수): 전력망 최적화 및 암호 기술에 활용될 양자 컴퓨팅 연구 동향 확인 · 구멍: 양자컴퓨팅 · 대기 이유: AI 확신 보통"
      },
      {
        "id": "92243436",
        "job": "넣기",
        "name": "구글뉴스 '정밀가공 공작기계 기술'",
        "tier": "제목만",
        "how": "구글뉴스",
        "day": "2026-11-26",
        "why": "AI(관심 분야 점수): 전기기계 제조 및 하드웨어 공학적 기반 기술 소식 확보 · 구멍: 기계 (공작기계·정밀가공·산업기계) · 대기 이유: AI 확신 보통, 받은 제목 2개 중 검색어 든 것 0%"
      },
      {
        "id": "b4f90e42",
        "job": "넣기",
        "name": "구글뉴스 '뇌과학 BCI 신경기술'",
        "tier": "제목만",
        "how": "구글뉴스",
        "day": "2026-11-26",
        "why": "AI(관심 분야 점수): 전력전자 전공자로서 뇌-컴퓨터 인터페이스의 하드웨어적 측면 관심 · 구멍: 신경과학·뇌 · 대기 이유: AI 확신 보통, 받은 제목 7개 중 검색어 든 것 0%"
      }
    ],
    "line_forms": [
      "<글 번호>,g|b",
      "src:<src_waiting.id>,y|n",
      "miss:<http 주소>"
    ],
    "source": "v2_secretary/data/marks.jsonl · gate_rules/출처_추천_AI.txt"
  },
  "overview": {
    "in_total": {
      "val": 2621,
      "source": "v2_secretary/결과/문앞/2026-11-30_문앞교통정리_길별.json"
    },
    "new_total": {
      "val": 424,
      "source": "v2_secretary/결과/문앞/2026-11-30_문앞교통정리_길별.json"
    },
    "old_seen": {
      "val": 2197,
      "source": "v2_secretary/결과/문앞/2026-11-30_문앞교통정리_길별.json"
    },
    "seen_ledger_lines": {
      "val": 19704,
      "source": "v2_secretary/data/seen.jsonl"
    },
    "ai_calls_day": {
      "val": 26,
      "source": "v2_secretary/결과/2026-11-30_하루_전체.md"
    },
    "ai_fails_day": {
      "val": 6,
      "source": "v2_secretary/결과/2026-11-30_하루_전체.md"
    },
    "run_secs": {
      "val": 1061,
      "source": "v2_secretary/결과/2026-11-30_하루_전체.md"
    },
    "lanes": {
      "거푸집1": {
        "val": 0,
        "source": "v2_secretary/결과/문앞/2026-11-30_문앞교통정리_길별.json"
      },
      "거푸집2": {
        "val": 1,
        "source": "v2_secretary/결과/문앞/2026-11-30_문앞교통정리_길별.json"
      },
      "뉴스": {
        "val": 319,
        "source": "v2_secretary/결과/문앞/2026-11-30_문앞교통정리_길별.json"
      },
      "제외 보관함": {
        "val": 82,
        "source": "v2_secretary/결과/문앞/2026-11-30_문앞교통정리_길별.json"
      },
      "논문T": {
        "val": 22,
        "source": "v2_secretary/결과/문앞/2026-11-30_문앞교통정리_길별.json"
      },
      "모름": {
        "val": 0,
        "source": "v2_secretary/결과/문앞/2026-11-30_문앞교통정리_길별.json"
      }
    },
    "last_auto_run": {
      "day": "2026-11-30",
      "start": "2026-11-30 04:13:32",
      "by": "github",
      "where": "GitHub",
      "mode": "run",
      "end": "2026-11-30 04:31:14",
      "secs": 1062,
      "exit": 0,
      "result_md": true,
      "failed_stages": 0,
      "calls": 26,
      "result": "ok"
    },
    "last_auto_run_source": "v2_secretary/data/auto/runs.jsonl",
    "papers": {
      "day": "2026-11-29",
      "day_label": "11월 29일(어제)",
      "made": "2026-11-29T04:47:59",
      "calls": 151,
      "same_day": false,
      "source": "v2_secretary/결과/논문/2026-11-29_논문.json"
    }
  },
  "chapters": {
    "ch1_ranking": {
      "title": "챕터 1 · 오늘의 순위",
      "addr": "출력-1",
      "status": "아직 없음 (사용자 보류 — 현재는 기사 수 순 정렬)",
      "note": "중요도 공식(출력-1)은 아직 만들지 않았습니다. 지어내지 않고 '아직 없음' 칸으로 두며, 아래 목록은 오늘 뉴스 사건의 '기사 수 순'입니다.",
      "source": "구간_주소표.md",
      "top_by_article_count": [
        {
          "id": "e261130-01",
          "rank_by_count": 1,
          "name": "반도체 관세 리스크와 불확실성",
          "easy": "미국의 반도체 관세 압박과 과잉생산 지적이 이어지면서 삼성전자와 SK하이닉스의 내년 투자 전략에 안갯속 불확실성이 커졌습니다. 미국이 한국의 반도체 증설까지 문제 삼고 나선 상황에서 국내 기업들의 셈법이 복잡해졌다는 분석입니다.",
          "quote": "반도체 관세 리스크 재부상…삼성·SK 셈법 '안갯속'",
          "member_count": 8,
          "sample_articles": [
            {
              "n": 137,
              "title": "반도체 관세 리스크 재부상…삼성·SK 셈법 '안갯속' - 데일리굿뉴스",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTE1Rdi1Gd3NpMXZuVEpsY1QwS2ZXS1hxU0ROcy1pSDl5RGRnQ3k0YXlSNE1BYU9FbmtFTVJzWEg4MFlkRUUzTjBCWDhkWDVHazlVekRFRXVUMG5RLVVpVTcyN1RaenRkaksxa0VpNmJoSVrSAXBBVV95cUxNUXYtRndzaTF2blRKbGNUMEtmV0tYcVNETnMtaUg5eURkZ0N5NGF5UjRNQWFPRW5rRU1Sc1hIODBZZEVFM04wQlg4ZFg1R2s5VXpERUV1VDBuUS1VaVU3MjdUWnp0ZGpLMWtFaTZiaEla?oc=5"
            },
            {
              "n": 138,
              "title": "美 반도체 관세 압박 재점화…삼성·SK 내년 투자 전략 불확실성 확대 - 산경투데이",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBCcEwxamhPSGFfY2VZeGhYbHAtZzk4c2RyNUNoUzJMUzY5Z25RVGRfUl91LWRRN29aX1FoOWFhb2dSanlzcHNYRnhYYmluc0VRanhwcC1idEVRT1RBbElfRnFzeFZ3M2lqR1JhUVpKMEHSAXRBVV95cUxNZG12cEhRVGdld2VDUTRpVGwyQWRVVVk0V0RjN3loZ3RoSjJLbFNsM19lbnZOTE9CYkRyVmdlQ2wzNTZoZTFhTnhWSHJ0bDJ1QWw5d1J2SnJ1TzVtTl9NTVJFTzBBaFZYaUZNTEFabnd6TFVXdw?oc=5"
            },
            {
              "n": 139,
              "title": "美, 호남 반도체 겨누자…李 “관세 명분” - OBC 뉴스",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTFBwNjNkNmN3VE5HcUotQlBCSk9SMDZ5VGpjV3pFRk9qUUthcjFaN0p1bXJuTjNzM2x2aHM3RGdUelZQOHBJOW1xOWV3Y0dmSHl4b0dwMUVCSEluU0ZRLXd3cGVzQ3JJMTBiSmc?oc=5"
            },
            {
              "n": 140,
              "title": "‘이재명’ 적고 \"반도체 기업 압박\"…\"미국의 내로남불\" - JTBC",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiUkFVX3lxTFBTcDFXLTNSZDBDZkhuNThSSGxoeEExRWZsWHlITEtwcVpkdGpHWWU0MndHbVFLaWl4dHJmVDY2YjNTVDZPT0szWDN4S21sMXlBQ2c?oc=5"
            },
            {
              "n": 141,
              "title": "미국, 800조 호남 반도체 투자 겨냥…TK 수출에도 불똥 우려 - 대구일보",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE1NMVJrNkk0UjJsUnFaeVlDT2FxTktvcE9oVUR2NWRuVFhnWjl1Uk5uby1veGJQSnZLTUNEZVFRTXlqZzZISjZ2RU1PdlVoS1pqMWlqVFZzanF5S0dQNHdkRXVfZVZBOElr?oc=5"
            },
            {
              "n": 142,
              "title": "李대통령, 美 반도체 과잉생산론에 \"모르고 한 소리 아닐 것\" | - 연합인포맥스",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMidEFVX3lxTFB2c1hjdEZYUmdJU3owR0V6MGFOYVo1V2FRc2ZTN0E0MUk4aWt3NEM4NkZSWXRTbWdCQ3VyUWZ1emNLdlFISzN6b2MxOWswclpvTnhJaFBmSElXX29EaUk3eWJpSmZWRUc0d09ZelNxV25QbERo?oc=5"
            },
            {
              "n": 143,
              "title": "800조 호남 반도체, 美는 왜 '과잉생산'이라 하나 - 진일보 | 전남일보",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMib0FVX3lxTE9fYlI2U1NJd1V0TFBaeV9NWl9Fek1VNG5MRUFDS00yUExuT0pUTlhUVE5kYWxxNUNvTTJSTTBlY05fS29VRjY0Y29ZYmNKdHdyUTRqbmJvNnFSUVhKX1FzZWNwdXd3Y01SbVJTZTNodw?oc=5"
            },
            {
              "n": 91,
              "title": "美, 한국 반도체 증설까지 문제 삼아…삼성·SK 내년 투자 부담 커진다 - 스트레이트뉴스",
              "source_name": "'삼성전자 반도체'",
              "link": "https://news.google.com/rss/articles/CBMic0FVX3lxTE5GM2Jod1VhaU1KUUhTZkpCVGh0cVl2TUFTNkVmendlVlBpaG9seFgwOThtaVJQd1dDUTFUN3ZiNTcxUUNYQVNPMnRYMFFoM05FOHFxWmloU1Y0dmhvNTIybGhGeUx0R0wwbzB5OFhDOEpLaHfSAXdBVV95cUxQQWJhWVNPS1N3MjV3eW5IRzdnZHlvUWRTSEJfYWE2YW0wSmJ1dXR3UVJMdHVVQ3cxQndJNEp6WktiMHBJcldDamlKQk9jN1pJaG44djRPYXRTaDM3V3NCUm9kaE5YZDlBaWJta1FUd2otdVladU1WMA?oc=5"
            }
          ],
          "flags": [
            "분야로 묶였을 수 있음(제목끼리 거의 안 겹침)"
          ],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-02",
          "rank_by_count": 2,
          "name": "증권시장안정펀드(증안펀드) 가동",
          "easy": "금융권이 10조원대 규모의 증권시장안정펀드(증안펀드) 자금 납입을 논의하고 최대 20조원 수준으로 확대하는 방안을 검토 중입니다. 코스피 급락 등 증시 변동성에 대응하기 위한 실탄 투입이라는 분석인데요, 구체적인 출자액과 발동 요건을 조율하고 있다는 겁니다.",
          "quote": "10조원대 증안펀드 납입 결정…20조원대 확대도 검토",
          "member_count": 7,
          "sample_articles": [
            {
              "n": 30,
              "title": "증시 급락에 증시안정펀드 20조원(150억 달러)으로 확대 검토",
              "source_name": "인베스팅 주식",
              "link": "https://kr.investing.com/news/stock-market-news/article-2192310"
            },
            {
              "n": 2288,
              "title": "10조원대 증안펀드 납입 결정…20조원대 확대도 검토",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112974177"
            },
            {
              "n": 2340,
              "title": "\"증안펀드 40조까지 확대 가능…이르면 12월 1∼2조 투입\"",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026112965247"
            },
            {
              "n": 2404,
              "title": "10조원대 증안펀드 자금 납입키로…발동요건도 재논의",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261129053400002"
            },
            {
              "n": 2447,
              "title": "증안펀드 실탄 투입되나…급등락 끝 반등한 코스피 향배 주목",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261128025800008"
            },
            {
              "n": 2448,
              "title": "증안펀드 20조원까지 커지나…5대 금융 최대 2조씩 검토",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261128040900002"
            },
            {
              "n": 2450,
              "title": "10조원대 증안펀드 약정사 오늘 회동…출자 여력 점검",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261128037400002"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-03",
          "rank_by_count": 3,
          "name": "상장폐지 퇴출기준 완화",
          "easy": "한국거래소가 시가총액 미달로 증시에서 퇴출당하는 상장폐지 요건을 완화하기로 했습니다. 세전 이익 등 일정 요건을 충족하면 시총 미달이어도 상장을 유지할 수 있도록 제도를 고친 건데요, 쉽게 말하면 증시 침체 속에서 기업들의 퇴출 압박을 줄여주겠다는 겁니다.",
          "quote": "시총 미달해도 일정 이익 충족시 상폐 면한다…퇴출기준 완화",
          "member_count": 6,
          "sample_articles": [
            {
              "n": 2335,
              "title": "일정 이익 충족하면 시총 미달해도 상폐 면한다…퇴출 기준 완화 [종합]",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026112968037"
            },
            {
              "n": 2336,
              "title": "[속보] 시총 미달해도 일정 이익 충족시 상폐 면한다…퇴출기준 완화",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026112967977"
            },
            {
              "n": 2378,
              "title": "시총 미달해도 … 이익 내면 상폐 면제",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12221116"
            },
            {
              "n": 2409,
              "title": "시총 미달해도 일정 이익 충족시 상폐 면한다…퇴출기준 완화(종합)",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261129026251008"
            },
            {
              "n": 2413,
              "title": "시총 미달해도 일정 이익 충족시 상폐 면한다…퇴출기준 완화",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261129026200008"
            },
            {
              "n": 2328,
              "title": "세전이익 10억 이상 코스닥 기업…시총 200억 미달해도 상폐 안한다",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202611297042i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-04",
          "rank_by_count": 4,
          "name": "한국은행 기준금리 3.25% 인상",
          "easy": "한국은행이 기준금리를 연 3.25%로 인상하면서 올해 세 번째 금리 인상을 단행했습니다. 주택담보대출 평균 금리가 5% 안팎으로 오르면서 소상공인과 가계의 이자 상환 부담이 커졌는데요, 전문가들은 내년 하반기 인하 가능성도 열어두고 있다는 전망을 내놓고 있습니다.",
          "quote": "한국은행, 기준금리 3.25% 인상…올해 세 번째 인상 - https://www.thedailyeconomy.kr/",
          "member_count": 6,
          "sample_articles": [
            {
              "n": 148,
              "title": "연준 금리 인상 확률 99% 도달 | 28 11월 2026 - www.tmgm.com",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMifEFVX3lxTE44bEJycW5JWUN4R2hpZGpRYU5mMk1HRWlRZXhRQzdmVVJEcHlCeUh0ZkZab2dWMmZ1cHBucnhpZTVkQjRiWktuUDFRQWNhQ01ObW54NEdzZUVLNmxGZ2FibmFTNXZWeUJMbzY0b1F1bkg1d3VraW1YY1R0enM?oc=5"
            },
            {
              "n": 152,
              "title": "한국은행, 기준금리 3.25% 인상…올해 세 번째 인상 - https://www.thedailyeconomy.kr/",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5RazZRZl9DaTJMalZ1OEZxblFRTWNJSmxxdW0wNmVjRUdKLWVSd0FJUEZfUlNneU1wZDFZSXZhTExyOFZ4N3hSLWhDUWNVWmNFRy0xRmhtbXVIaVd1UFBrVHZWN3Y3OW9oOUhSNV85MWU?oc=5"
            },
            {
              "n": 153,
              "title": "네달만에 기준 금리 0.75% 껑충…주담대 평균 금리 5% 이자상환 부담 - 강원일보",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFAwWGRJZTBHRlVuUzNqY1B1VUo4NWE2YjNBb1VuVVlYempQREFKb2ZnNXo5Y0VGeXFtZWRuZ0Rrc2h0RkMwZnkxWENvSmxiNFViRC1uTkZsNGp3Z2s?oc=5"
            },
            {
              "n": 154,
              "title": "기준금리 3.25%, 더 올린다는데…김영익 \"내년 하반기 인하 가능성\" - 뉴스1",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMiYkFVX3lxTE1rR3BwLWptTHFEUGdMaXR2YVlPOXYzS0V4a2ZCZ0luT2xlWEs3U1oyWGJIRFBTUjJHYjdxM21rdDN2X2NnZzlOajBlcDhfMXdfa2Q0QTdLWmJhYURnYmgwRzZn?oc=5"
            },
            {
              "n": 156,
              "title": "한국은행, 기준금리 3.25%로 인상…추가 인상 가능성도 열어둬 - 유스연합",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE92Y295eVEtVWoyc2NBbkdnSWoyeEpzSDhxQ1dRQlpfZ0tVdWJCUlVLNE9XamdaSEdUTmdqeHNTOGtZRkU2TFVaWHhPZUJiY2lfZkpJ?oc=5"
            },
            {
              "n": 157,
              "title": "[현대경제 말말말] 한국은행 기준금리 인상...소상공인 가계빚 동반 상승 - 충청메트로",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTE1Ib0t1NjBUcXlHSlZMaGpLQ1lyOFd3YjE0S0dYaXctOHBsbHJCNVlaYmJXMmM0dEhQZllxVVp4ODhxa1FHYVR1SXBob2NfNjVLSTNrTWpHX1A5bDhWMU41RmVodFV6QTFLSm1z?oc=5"
            }
          ],
          "flags": [
            "분야로 묶였을 수 있음(제목끼리 거의 안 겹침)"
          ],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-05",
          "rank_by_count": 5,
          "name": "한전 '굿 인플루언서 어워즈' 수상",
          "easy": "한국전력이 제4회 '2026 굿 인플루언서 어워즈' 공공기관 부문에서 상을 받았습니다. 에너지 공기업 최초로 국민 친화형 유튜브 콘텐츠 등을 통해 소통한 점이 좋은 평가를 받았거든요.",
          "quote": "한국전력, 에너지 공공기관 최초… ‘2026 굿 인플루언서 어워즈’ 수상",
          "member_count": 6,
          "sample_articles": [
            {
              "n": 56,
              "title": "한국전력, 에너지 공공기관 최초... '2026 굿 인플루언서 어워즈' 수상 - 뉴스워커",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMidEFVX3lxTE03Mk1IRnBDaUFOTG5UaG14dmF1SjVxMTRyMzQzOVZWeDdpelVSWDV6Q3FtcXdxbmVPMWlEb0tDYjByU1pJdThHaDUyWEVscjdNbTNlNElkVlZRbERDbTQ5WkVrVWwzQ004QUtOZDdYTk5JMG9p0gF0QVVfeXFMTTcyTUhGcENpQU5MblRobXh2YXVKNXExNHIzNDM5VlZ4N2l6VVJYNXpDcW1xd3FuZU8xaURvS0NiMHJTWkl1OEdoNTJYRWxyN01tM2U0SWRWVlFsRENtNDlaRWtVbDNDTThBS05kN1hOTkkwb2k?oc=5"
            },
            {
              "n": 57,
              "title": "한국전력, 에너지 공공기관 최초 ‘2026 굿 인플루언서 어워즈’ 수상 - 전라일보",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9qX3hsNHpUdzdSWVEyVDkycTNZMXIxOGxjQkF4NTJ4SnNTdDNhTUphUnAzV19kM2tvazhwbzZWcWVUanI5aWp2LUU2dHljUERFQ3BUaE9NSmJEUUhUNnlzeG95dHJHT0FjRzdGONIBcEFVX3lxTE02Um43N21TV25MMkk4cWx5OFRtQUliSjlUMElxQWZ5SkhCdGhHdjYzZkpqN3pUY1pxYm1sX3NRbnFqM0tjRDU1Q1VnYXpyUC0ySDlSalkxd09BSG85TDdMN0hRU20yLXoyamY5aGlXTlg?oc=5"
            },
            {
              "n": 59,
              "title": "한전, 제 4회 '2026 굿 인플루언서 어워즈' 공공기관 부문 수상 - 에너지타임뉴스",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMickFVX3lxTFB2TlhrRFhGQUJYQVg1cTFPX0h1MlN5S3luZ2g5N0k0X2R6a1p0LWlLTEJOZFlIWUpRaXBiZUs2SmVVMFpRc2sxSkN3eVRwb2ExV2kxeG5Nd1FWX1VCcW11dXJUWEdCU3N4czl6R0pYdXBmUdIBdkFVX3lxTE15a08xZFp2aGdUUDZ5RjVnSXUwSkpWa0ZzNHRhU2dsenY2S3ctcDVhVkl1V0VDMFc4UlF5bzFLUkVjb3R3Z3gwMkNUN2g2RGZyelpFdHVfSURsaC1vbVRDdG44Q2VnU1otMlFRS2l4VjJDZk1pVkE?oc=5"
            },
            {
              "n": 60,
              "title": "한전, 굿 인플루언서 어워즈 수상…국민 친화형 유튜브 콘텐츠 ‘눈길’ - 에너지플랫폼뉴스",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1IRlU3RHhseU5Zc1lHdERGSFU2OGFVU1pRUjQybEMyWXFBaDVOLXZxOUEzUzItbWJ4OGgwM0RRdGRPaTdsc3d5VTBiQ1o2N1ZTcUg5bDN5NUdRcEZ2bXpHNUQwTEphQzJwQXFGQtIBcEFVX3lxTE1RNDZUU3gxWmg2dldRRVNkbDJDa3VRSHJtRkN0LWtWWnpKdDlSZlRVcUpTbzBmZ1VyWlFTbFRXSmhTeG1GWWhnaVZBT3Fla28zZFg1SEptak1YYmNTVGpjZmtjaUF3bDF0ZWh3UTk1Z3c?oc=5"
            },
            {
              "n": 61,
              "title": "한전, 에너지 공기업 최초 ‘굿 인플루언서 어워즈’ 수상 - Chosunbiz",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMihAFBVV95cUxOb2hWdHBtWUdwZ25Zamx5RzJ5NVJTOWg4N2hSMHBrT2FZMzlUQXZmbFhid3pSeFF0UG1yMVRmbHg0WG53SmZmUDNmMS1RdVp6a0FlV0pGXzFfeEZ5VFpWWWxtOUNqQUJfX3RzR3EzUFBSTGtDaFYxQ2FFRTJqRGxnM2ZjTVbSAZgBQVVfeXFMTXYtOTVlamJ3SnhWR1MyNUZDcFRhY1pNOGtTSXNCZjJLMHFERXQxVHRHWXhray1lSjhhTTNzWVFFQm5GUEtfV1Nnd1lzV194VE1ab3M0cjdvVmpPNVlmeVBqUzE0RGMyZzRiREZCUWxCS0JFR2YtRWgtNlIwT2MxZG1ROE5"
            },
            {
              "n": 63,
              "title": "한전, 굿 인플루언서 어워즈 수상…에너지 공기업 최초 - 에너지안전신문",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE5IOWNJOGhCWjNlN3hLTlZUMTJaOUtfbldlN0xpUEgtTVhaLVVEeG0wdVgxLUJ3OE00N0p5NjNIQ1gtZkdvMDgzZzNUZW1NQS03a3MwV2NVVURMVTB6dFR2NlVrN2I?oc=5"
            }
          ],
          "flags": [
            "대표 제목 인용이 원문과 다름"
          ],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-06",
          "rank_by_count": 6,
          "name": "두산 SMR 전용공장 7천억 지원",
          "easy": "한국수출입은행이 두산에너빌리티의 소형모듈원자로(SMR) 생산공장 신설에 7000억원을 지원하기로 했습니다. 공급망안정화기금을 결합해 차세대 원전 수출 경쟁력을 강화하려는 목적인데요, 쉽게 말하면 SMR 분야에 대규모 자금이 투입되는 셈입니다.",
          "quote": "“차세대 원전 올인”…수은, 두산 SMR 전용공장에 7000억 지원",
          "member_count": 5,
          "sample_articles": [
            {
              "n": 99,
              "title": "“차세대 원전 올인”…수은, 두산 SMR 전용공장에 7000억 지원 - 매일경제",
              "source_name": "'원전 수주 SMR'",
              "link": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE5YTS04RVVmZldEX2U0SjNOcWxPUVhoSzU1emZTa2VDZUt4RHJJbVRiSlhYVjFPbnNkMzZhVW5SWV9jS3FKc1NoNzM1ZXBOaWpCbTBDMw?oc=5"
            },
            {
              "n": 101,
              "title": "수출입은행 두산에너빌 SMR 전용공장 7천억 투입 - 중소기업신문",
              "source_name": "'원전 수주 SMR'",
              "link": "https://news.google.com/rss/articles/CBMibkFVX3lxTFBYWHBDWGJhZUN6WTRpMER2TTdfWmpRRU1NSDFJOUN2eHo3emhlRVRXQ1pLTFNmTXFIOWZ2Y3l6dlRXU0U2Mmh5djBXNThyaXo5VVlyUThqRk1pa2oxb2dJbmFrVEM0RWI5NW4yYjNn?oc=5"
            },
            {
              "n": 105,
              "title": "수은, 두산에너빌리티 SMR 전용공장 신설에 7000억 지원 - Dosya Haber",
              "source_name": "'원전 수주 SMR'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE5LcWhVQkZTN1NLNTl6ajNXYU4yLUNSOE9wNVVReVhCaHc3b0ZySzV4UDNEUlg4U3ZnS3RkcndfSl9uUDJRQldJMFZ5WXZmWkVQNEFJVmZZMFQ1ODVid2FrWjVJcUVycWVoa2RYbA?oc=5"
            },
            {
              "n": 2362,
              "title": "“차세대 원전 올인”…수은, 두산 SMR 전용공장에 7000억 지원",
              "source_name": "매일경제 경제",
              "link": "https://www.mk.co.kr/news/economy/12220906"
            },
            {
              "n": 2567,
              "title": "Korea Eximbank to lend 700 billion won for Doosan Enerbility's SMR factory - MLQ.ai",
              "source_name": "구글뉴스-en '데이터센터 원전 전력계약'",
              "link": "https://news.google.com/rss/articles/CBMimgFBVV95cUxORGk1eGlsdy1lTXFXUzJ4NzEtVzlYTkRMUzBrdUNPNEZyZkp3ZGp3S0wxTjRsNHI0Z1Q0LW5DTXIyTFZ3M1lOcXFOVFdwSDNTQXRSTk9qc2FjN0FTNlktNTNWcEkwMTRUX0lnSlJidWVZbnZDb2I0RDBxeE1BWmVmbnZ2Y2UxMkVFdVFpU1lzbnV6aXJfN0dGX1RB?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-07",
          "rank_by_count": 7,
          "name": "삼성전자 첫 휴머노이드 공개 추진",
          "easy": "삼성전자가 자체 개발한 첫 휴머노이드 로봇을 내년 1월 CES에서 공개할 계획입니다. 춤이나 텀블링보다는 공장에서 일하는 로봇에 집중해 내년 하반기부터 공장 투입을 추진하고 있다는 겁니다.",
          "quote": "삼성전자, 첫 휴머노이드 로봇 내년 1월 CES서 공개",
          "member_count": 5,
          "sample_articles": [
            {
              "n": 96,
              "title": "[단독] 삼성전자 휴머노이드, 내년 하반기부터 공장 투입…두뇌는 엔비디아 칩 - 한겨레",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5XbFJjNFBJZUxrQzNJV0doVDByWFlrbmZhNE0yQU9XQXNjaV92dUFLTVkzclRnYjdGazBQcEhXV3JqazRiLV9Bc19kNUVpTDE0V3pMR3U5bkVxbTgzV2ctZGNuZ25DZTcwWnc?oc=5"
            },
            {
              "n": 163,
              "title": "삼성전자, 자체 휴머노이드 이사회에 시연… 춤-텀블링 동작보다 ‘일하는 로봇’에 집중 - 동아일보",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMidkFVX3lxTE8zTS1Nakh5dG92MzR4NkdreXhXcWpmZndtRWtzTGRZQndrUTNTZTFzdWZzTUd3cS1BNFVQUVVpQUtfcVB4YXpZN2lHbmdPM1kycFFvV2xaSEZfSUwyaDlkLW5xUTQwOFlSVTNmYjNCeWVzX0J5NUHSAWZBVV95cUxQVGgzZ0Y4bmlENzJEUjJZTGpPOGhiTVprSGk5N2lDNlpSSTE3SmI3SFNCMkdNNHBNY19YMk92Z0JaREVXdWpUY0cyQkV6WXdwRF9Nc2NtQmlURWl3NkNVSkZ5Slk0eHc?oc=5"
            },
            {
              "n": 166,
              "title": "삼성전자, 첫 휴머노이드 로봇 내년 1월 CES서 공개 - 디지털투데이",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMic0FVX3lxTE1NeldzYjBGWWVHZ1ZWay1jQ1lHaDBjcFRjWnUtV20tai0wNlJzWUd2T0J5ZGNqZU9WQklaU0tBMGVUM0ljMl94dWZuMVN3R2I2TUVydHJCOUlpdFVXbENJbVhMbk9sMUd0LXJjUWkzOEFoM1E?oc=5"
            },
            {
              "n": 168,
              "title": "삼성전자, 1월 첫 휴머노이드 로봇 공개 계획 - 로이터 - Investing.com 한국어",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE11Y2pIbjBSQm1jd1o4MWlyN016X1Jzc090bzF2d1BYd1lldFhnX0lBSzJfejQ2aHhNdXJsQWlxVFRrVTdKR3Z2aEs5RmxDTDloWVMxYkFwTm1ZSGl5SU5qOEF1T1VMQkpxWGc?oc=5"
            },
            {
              "n": 2297,
              "title": "삼성, CES서 손끝까지 인간 닮은 로봇 공개",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112972591"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-08",
          "rank_by_count": 8,
          "name": "삼성·SK 반도체 조직 재편",
          "easy": "삼성전자가 반도체 조직을 재정비하고 개발 지휘체계를 단순화한 데 이어, SK하이닉스도 임원인사와 조직개편을 통해 AI 메모리 경쟁력 강화에 나섰습니다. AI 메모리 진용을 다시 짜면서 주도권을 잡겠다는 의도라는 분석이에요.",
          "quote": "SK하이닉스, 임원인사·조직개편 임박···'AI 메모리' 진용 다시 짜나",
          "member_count": 5,
          "sample_articles": [
            {
              "n": 82,
              "title": "SK하이닉스, 임원인사·조직개편 임박···'AI 메모리' 진용 다시 짜나 - 서울파이낸스",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE9KbkpDbTJCVHcxNDl3UlNYaHFSaHYwdTdnWGxjS3hMRDV4V0lRU3dycTJGZ0h2X0RSQXpoc1o2TEYzUk1kcXJQOXd5WXA5M2pIM1NfZlJ5WHhxZnpJQllLV1ctOVRaTy1qUGc?oc=5"
            },
            {
              "n": 85,
              "title": "삼성은 개발 지휘체계 단순화…SK하이닉스 조직개편에 쏠리는 눈 - https://www.sisaworld.kr/",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE92T211WlBKRFl4T2RCd0RXMy1HcV9aYkNVcG5kcGtiSGV3V0lnMGNZcDlsVlFNdXVJUDV3Z1V3WWg5TzdDTGxkSlFxTGdfbjFuMUdrOVhPNVVTSGtST2lnT0RXRWRwczIxbEE?oc=5"
            },
            {
              "n": 87,
              "title": "삼성전자 반도체 조직 재정비...SK하이닉스도 AI 메모리 경쟁력 강화 주목 - M이코노미뉴스",
              "source_name": "'삼성전자 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBEVi1iRnkxX2VfSWF0R3F1VUgtVUxzbC14MVVQVlNlQkV2NWRSOURMSjVhSVpvN2N4eHhjQlJvWkFYTkNJVGdnXzdPbk03NVUzT3hVMm8tY0x6Rm9NU0p6X2F2V2MxbkU?oc=5"
            },
            {
              "n": 88,
              "title": "삼성전자 반도체 조직 재편…SK하이닉스 AI 경쟁력 강화 주목 - 서울경제TV",
              "source_name": "'삼성전자 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE1LWG1ocElkaHEybHY1aXhDcE9sMHExM01YWVQxQlVxMG5sTUo2bWVFRXFoMW5xdXdnVGo1aUxLcXJhY0ZneUY3R1E1dHNmcmIzdUFrdlRLODA1amstdHIwdmRJZ00?oc=5"
            },
            {
              "n": 90,
              "title": "삼성 반도체 전열 재정비…SK하이닉스 조직개편 ‘주목’ - 뉴스토마토",
              "source_name": "'삼성전자 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFBwZHNYbHprR2VmcUpSalJqTFBvTUttakxtWTEwSFNtMlNaYWU3TWlJd3V3RGM5R2liN3NhSDVMV2p2R1NpWFhnT3pSMzV4M2NaT0I4eUlGRVF5UGhjRlBaZQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-09",
          "rank_by_count": 9,
          "name": "동해 AI 데이터센터 착공",
          "easy": "강원특별자치도가 동해시 북평제2일반산업단지에서 최대 120조원 규모를 투자해 아시아 최대 규모인 동해 GS AI 데이터센터 착공에 나섰습니다. 발전 공기업인 동서발전 등과 협력하면서 전력망과 지역 고용을 공개하라는 목소리도 함께 나오고 있거든요.",
          "quote": "아시아 최대 AI 데이터센터 동해에 착공…GS, 최대 120조원 투자",
          "member_count": 4,
          "sample_articles": [
            {
              "n": 8,
              "title": "아시아 최대 AI 데이터센터 동해에 착공…GS, 최대 120조원 투자",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=375416"
            },
            {
              "n": 123,
              "title": "[사이언스게시판] 동해에서 1.2GW급 AI 데이터센터 첫 삽 外 - DongA Science",
              "source_name": "'데이터센터 전력'",
              "link": "https://news.google.com/rss/articles/CBMiVEFVX3lxTFBQcWVPR3Z3SkEyaG5na0o2cE5feUhCOEh4d1VwUTRCVlVTXzAtY1lsV3ctQnZldS1iMXhWUGppbzU1Z2tnVXhGR09FRk5OY2VxcXVrUA?oc=5"
            },
            {
              "n": 125,
              "title": "[오피니언] 동해 AI 데이터센터, 첫 100MW부터 전력과 지역 고용을 공개하라 - 창업일보",
              "source_name": "'데이터센터 전력'",
              "link": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBLenJtbGpweEZqZlVxa3RCWElTTDU3ck5YSzljamJ3WGtqeWZmNE5GSktQaXNjVXExSTVBN1FObGppUFRsVlNSNG5FLXRuNEpqSjdQanItb0ZZVmUyOWVwWXQ0Vk9ZQ050?oc=5"
            },
            {
              "n": 2298,
              "title": "GS, 15조 데이터센터 첫삽…허태수 \"글로벌 AI허브로\"",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112972551"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-10",
          "rank_by_count": 10,
          "name": "황제주 감소와 SK하이닉스 주가 하락",
          "easy": "주당 100만원이 넘는 국내 '황제주'가 상반기 14개에서 하반기 4개로 급감했습니다. SK하이닉스 등 주요 대형주들도 고점 대비 크게 하락하면서 증시 한파를 고스란히 보여주고 있다는 겁니다.",
          "quote": "황제주, 하반기 '3분의 1 토막'…SK하이닉스도 '위태'",
          "member_count": 4,
          "sample_articles": [
            {
              "n": 80,
              "title": "메모리 부족은 그대로인데, SK하이닉스는 왜 고점에서 62% 내렸을까 - 네이버 프리미엄콘텐츠",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMikgFBVV95cUxNZlcwbVFjaUlGd2dPZHJ0SG9iQkRtTGFOQ2lsY2ROd2FXTXpGcERpMUdkNmNOc2ozcGVMN0VoU3d2NnJ3WXVpYlZ2bGUzdjMyZzF2OThocm11SUdxTWhjN3N4TUVFZzd1WFBQODB4dTFBdUotOWY1d1ZYcERUcmRBamlXOE5XYVpKUjY0dnl5UUdaUQ?oc=5"
            },
            {
              "n": 84,
              "title": "황제주, 하반기 '3분의 1 토막'…SK하이닉스도 '위태' - SBS Biz",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE9rRnZXWUIzVTFKQTZjUEh0VXFfT0JvREtRbG53SGkxSDlmTkRLVWRhUy1DcHZkQ1RyTjJvMVJOdXM0eGg2Mzcyci1WUHZ2UjNHaWdJ0gFYQVVfeXFMTmhZd1R2aWN5MTV0UUIwS3lvZE1JU3VhUllXaGR4c01MX2tQX2pVTlFESHA0VWJTUVUta0h5OWo3ei1qWTFibWdqM1FPTUhhSzAxaGFfbDI5Ug?oc=5"
            },
            {
              "n": 86,
              "title": "황제주, 상반기 14개→4개…SK하이닉스도 위태 - 연합뉴스",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE1weHNSUXVDam9kZ0RIZG92b1JXMzU5MHhodm1PdnBDOEtWeVg0cWRmQ1BDUzlqdEtiZ0J5RUI5TmJVMnhvN2RFMG1jTWdxc0lKZVpaemYtWG9DYTTSAWBBVV95cUxNV0NDSWdEWjc2akZWVkktTVNIeGpOZWJaTjBjVEw3bzhTLWNNdGpoekV1T3NxSHRYZmZkVjh3Q182eF9qUHpJcC1FSlkzRGV1WllyeGx1MXprYy1iNzhZT1I?oc=5"
            },
            {
              "n": 2445,
              "title": "'100만원 이상' 황제주, 상반기 14개→4개…하이닉스도 위태",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261127168200008"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        }
      ]
    },
    "ch2_numbers": {
      "title": "챕터 2 · 숫자 (거푸집1)",
      "addr": "처리-1",
      "status": "돎 (AI 0콜 · 정규식 추출 + 공식 API 대조)",
      "counts": {
        "gate_in": {
          "val": 0,
          "source": "v2_secretary/결과/문앞/2026-11-30_문앞교통정리_길별.json"
        },
        "dart_day_total": {
          "val": 0,
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        "dart_contracts": {
          "val": 0,
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        "dart_others": {
          "val": 0,
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        "fred_series": {
          "val": 34,
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        "bok_rows_total": {
          "val": 59,
          "source": "v2_secretary/결과/거푸집1/한은_지표표.csv"
        },
        "bok_rows_day": {
          "val": 0,
          "source": "v2_secretary/결과/거푸집1/한은_지표표.csv"
        }
      },
      "dart_contracts": [],
      "dart_others": [],
      "fred_table": [
        {
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-11-05",
          "value": "4.84",
          "unit": "%",
          "prev_date": "2026-11-04",
          "prev_value": "4.9",
          "change": "-0.06",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DEXKOUS",
          "name": "원/달러 환율",
          "date": "2026-10-30",
          "value": "1333.99",
          "unit": "원",
          "prev_date": "2026-10-29",
          "prev_value": "1339.03",
          "change": "-5.04",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-11-06",
          "value": "4.86",
          "unit": "%",
          "prev_date": "2026-11-05",
          "prev_value": "4.84",
          "change": "+0.02",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-11-09",
          "value": "4.88",
          "unit": "%",
          "prev_date": "2026-11-06",
          "prev_value": "4.86",
          "change": "+0.02",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-11-10",
          "value": "4.98",
          "unit": "%",
          "prev_date": "2026-11-09",
          "prev_value": "4.88",
          "change": "+0.1",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-11-12",
          "value": "5.1",
          "unit": "%",
          "prev_date": "2026-11-10",
          "prev_value": "4.98",
          "change": "+0.12",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DEXKOUS",
          "name": "원/달러 환율",
          "date": "2026-11-06",
          "value": "1361.89",
          "unit": "원",
          "prev_date": "2026-11-05",
          "prev_value": "1352.95",
          "change": "+8.94",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-11-13",
          "value": "5.15",
          "unit": "%",
          "prev_date": "2026-11-12",
          "prev_value": "5.1",
          "change": "+0.05",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-11-16",
          "value": "5.12",
          "unit": "%",
          "prev_date": "2026-11-13",
          "prev_value": "5.15",
          "change": "-0.03",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-11-17",
          "value": "5.1",
          "unit": "%",
          "prev_date": "2026-11-16",
          "prev_value": "5.12",
          "change": "-0.02",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-11-18",
          "value": "5.07",
          "unit": "%",
          "prev_date": "2026-11-17",
          "prev_value": "5.1",
          "change": "-0.03",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "VIXCLS",
          "name": "미국 변동성 지수 VIX(흔히 '공포지수')",
          "date": "2026-11-19",
          "value": "28.44",
          "unit": "점",
          "prev_date": "2026-11-18",
          "prev_value": "24.56",
          "change": "+3.88",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-11-19",
          "value": "5.04",
          "unit": "%",
          "prev_date": "2026-11-18",
          "prev_value": "5.07",
          "change": "-0.03",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DEXKOUS",
          "name": "원/달러 환율",
          "date": "2026-11-13",
          "value": "1336.58",
          "unit": "원",
          "prev_date": "2026-11-12",
          "prev_value": "1335.4",
          "change": "+1.18",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "VIXCLS",
          "name": "미국 변동성 지수 VIX(흔히 '공포지수')",
          "date": "2026-11-20",
          "value": "35.89",
          "unit": "점",
          "prev_date": "2026-11-19",
          "prev_value": "28.44",
          "change": "+7.45",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-11-20",
          "value": "4.92",
          "unit": "%",
          "prev_date": "2026-11-19",
          "prev_value": "5.04",
          "change": "-0.12",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "VIXCLS",
          "name": "미국 변동성 지수 VIX(흔히 '공포지수')",
          "date": "2026-11-23",
          "value": "26.62",
          "unit": "점",
          "prev_date": "2026-11-20",
          "prev_value": "35.89",
          "change": "-9.27",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "T10Y2Y",
          "name": "미국 장단기 금리차(10년-2년)",
          "date": "2026-11-23",
          "value": "0.29",
          "unit": "%p",
          "prev_date": "2026-11-20",
          "prev_value": "0.29",
          "change": "+0",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "BAMLH0A0HYM2",
          "name": "미국 하이일드 채권 가산금리",
          "date": "2026-11-23",
          "value": "3.63",
          "unit": "%p",
          "prev_date": "2026-11-20",
          "prev_value": "3.76",
          "change": "-0.13",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-11-23",
          "value": "4.92",
          "unit": "%",
          "prev_date": "2026-11-20",
          "prev_value": "4.92",
          "change": "+0",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "T10Y2Y",
          "name": "미국 장단기 금리차(10년-2년)",
          "date": "2026-11-24",
          "value": "0.28",
          "unit": "%p",
          "prev_date": "2026-11-23",
          "prev_value": "0.29",
          "change": "-0.01",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "VIXCLS",
          "name": "미국 변동성 지수 VIX(흔히 '공포지수')",
          "date": "2026-11-24",
          "value": "26.36",
          "unit": "점",
          "prev_date": "2026-11-23",
          "prev_value": "26.62",
          "change": "-0.26",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "BAMLH0A0HYM2",
          "name": "미국 하이일드 채권 가산금리",
          "date": "2026-11-24",
          "value": "3.72",
          "unit": "%p",
          "prev_date": "2026-11-23",
          "prev_value": "3.63",
          "change": "+0.09",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-11-24",
          "value": "4.91",
          "unit": "%",
          "prev_date": "2026-11-23",
          "prev_value": "4.92",
          "change": "-0.01",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "T10Y2Y",
          "name": "미국 장단기 금리차(10년-2년)",
          "date": "2026-11-25",
          "value": "0.24",
          "unit": "%p",
          "prev_date": "2026-11-24",
          "prev_value": "0.28",
          "change": "-0.04",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "FEDFUNDS",
          "name": "미국 실효 기준금리(월평균)",
          "date": "2026-10-01",
          "value": "3.88",
          "unit": "%",
          "prev_date": "2026-09-01",
          "prev_value": "3.75",
          "change": "+0.13",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "CPIAUCSL",
          "name": "미국 소비자물가 상승률(1년 전 대비)",
          "date": "2026-09-01",
          "value": "3.717",
          "unit": "%",
          "prev_date": "2026-08-01",
          "prev_value": "3.353",
          "change": "+0.36",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "UNRATE",
          "name": "미국 실업률",
          "date": "2026-10-01",
          "value": "4.1",
          "unit": "%",
          "prev_date": "2026-09-01",
          "prev_value": "4.2",
          "change": "-0.1",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "PAYEMS",
          "name": "미국 비농업 일자리 증감(전월 대비)",
          "date": "2026-10-01",
          "value": "165",
          "unit": "천 명",
          "prev_date": "2026-09-01",
          "prev_value": "60",
          "change": "",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-11-25",
          "value": "4.85",
          "unit": "%",
          "prev_date": "2026-11-24",
          "prev_value": "4.91",
          "change": "-0.06",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DEXKOUS",
          "name": "원/달러 환율",
          "date": "2026-11-20",
          "value": "1342.41",
          "unit": "원",
          "prev_date": "2026-11-19",
          "prev_value": "1332.44",
          "change": "+9.97",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "VIXCLS",
          "name": "미국 변동성 지수 VIX(흔히 '공포지수')",
          "date": "2026-11-26",
          "value": "26.8",
          "unit": "점",
          "prev_date": "2026-11-25",
          "prev_value": "28.29",
          "change": "-1.49",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "T10Y2Y",
          "name": "미국 장단기 금리차(10년-2년)",
          "date": "2026-11-27",
          "value": "0.25",
          "unit": "%p",
          "prev_date": "2026-11-25",
          "prev_value": "0.24",
          "change": "+0.01",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "BAMLH0A0HYM2",
          "name": "미국 하이일드 채권 가산금리",
          "date": "2026-11-26",
          "value": "3.77",
          "unit": "%p",
          "prev_date": "2026-11-25",
          "prev_value": "3.77",
          "change": "+0",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        }
      ],
      "bok_table": [
        {
          "period": "2026-09",
          "name": "수출(상품수지)",
          "val": "1,307.2",
          "unit": "억달러",
          "chg": "92.4",
          "cunit": "%",
          "ecos_check": "",
          "title": "2026년 9월 국제수지(잠정)",
          "published": "Thu, 05 Nov 2026 08:00:00 +0900",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/한은_지표표.csv"
        },
        {
          "period": "2026-09",
          "name": "경상수지",
          "val": "614.6",
          "unit": "억달러",
          "chg": "",
          "cunit": "",
          "ecos_check": "이번 맞음(ECOS 614.58) [301Y013]",
          "title": "2026년 9월 국제수지(잠정)",
          "published": "Thu, 05 Nov 2026 08:00:00 +0900",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/한은_지표표.csv"
        },
        {
          "period": "2026-10",
          "name": "외환보유액",
          "val": "4,431.6",
          "unit": "억달러",
          "chg": "26.0",
          "cunit": "억달러",
          "ecos_check": "이번 맞음(ECOS 4,431.59) · 직전 맞음(ECOS 4,405.57) [732Y001]",
          "title": "2026년 10월말 외환보유액",
          "published": "Wed, 04 Nov 2026 06:00:00 +0900",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/한은_지표표.csv"
        },
        {
          "period": "2026-03Q",
          "name": "현물환거래규모",
          "val": "507.4",
          "unit": "억달러",
          "chg": "33.7",
          "cunit": "억달러",
          "ecos_check": "",
          "title": "2026년 3/4분기중 외국환은행의 외환거래 동향",
          "published": "Fri, 30 Oct 2026 12:00:00 +0900",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/한은_지표표.csv"
        },
        {
          "period": "2026-03Q",
          "name": "외은지점의거래규모",
          "val": "651.2",
          "unit": "억달러",
          "chg": "8.1",
          "cunit": "억달러",
          "ecos_check": "",
          "title": "2026년 3/4분기중 외국환은행의 외환거래 동향",
          "published": "Fri, 30 Oct 2026 12:00:00 +0900",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/한은_지표표.csv"
        },
        {
          "period": "2026-03Q",
          "name": "현물환거래규모(일평균)",
          "val": "507.4",
          "unit": "억달러",
          "chg": "33.7",
          "cunit": "억달러",
          "ecos_check": "",
          "title": "2026년 3/4분기중 외국환은행의 외환거래 동향",
          "published": "Fri, 30 Oct 2026 12:00:00 +0900",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/한은_지표표.csv"
        },
        {
          "period": "2026-09",
          "name": "신규취급액기준저축성수신금리",
          "val": "3.45",
          "unit": "%",
          "chg": "0.24",
          "cunit": "%p",
          "ecos_check": "이번 맞음(ECOS 3.45) · 직전 맞음(ECOS 3.21) [121Y002]",
          "title": "2026년 9월 금융기관 가중평균금리",
          "published": "Thu, 29 Oct 2026 12:00:00 +0900",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/한은_지표표.csv"
        },
        {
          "period": "2026-09",
          "name": "대출금리",
          "val": "4.57",
          "unit": "%",
          "chg": "0.17",
          "cunit": "%p",
          "ecos_check": "이번 맞음(ECOS 4.57) · 직전 맞음(ECOS 4.4) [121Y006]",
          "title": "2026년 9월 금융기관 가중평균금리",
          "published": "Thu, 29 Oct 2026 12:00:00 +0900",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/한은_지표표.csv"
        },
        {
          "period": "2026-09",
          "name": "잔액기준총수신금리",
          "val": "2.27",
          "unit": "%",
          "chg": "0.07",
          "cunit": "%p",
          "ecos_check": "",
          "title": "2026년 9월 금융기관 가중평균금리",
          "published": "Thu, 29 Oct 2026 12:00:00 +0900",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/한은_지표표.csv"
        },
        {
          "period": "2026-09",
          "name": "총대출금리",
          "val": "4.48",
          "unit": "%",
          "chg": "0.08",
          "cunit": "%p",
          "ecos_check": "",
          "title": "2026년 9월 금융기관 가중평균금리",
          "published": "Thu, 29 Oct 2026 12:00:00 +0900",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/한은_지표표.csv"
        },
        {
          "period": "2026-09",
          "name": "대출금리와저축성수신금리차",
          "val": "1.12",
          "unit": "%p",
          "chg": "0.07",
          "cunit": "%p",
          "ecos_check": "",
          "title": "2026년 9월 금융기관 가중평균금리",
          "published": "Thu, 29 Oct 2026 12:00:00 +0900",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/한은_지표표.csv"
        },
        {
          "period": "2026-09",
          "name": "총대출금리와총수신금리차",
          "val": "2.21",
          "unit": "%p",
          "chg": "0.01",
          "cunit": "%p",
          "ecos_check": "",
          "title": "2026년 9월 금융기관 가중평균금리",
          "published": "Thu, 29 Oct 2026 12:00:00 +0900",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/한은_지표표.csv"
        },
        {
          "period": "2026-10",
          "name": "전산업기업심리지수(CBSI)",
          "val": "104.2",
          "unit": "",
          "chg": "5.1",
          "cunit": "p",
          "ecos_check": "이번 맞음(ECOS 104.2) · 직전 맞음(ECOS 99.1) [512Y013]",
          "title": "2026년 10월 기업경기조사 결과 및 경제심리지수(ESI)",
          "published": "Thu, 29 Oct 2026 06:00:00 +0900",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/한은_지표표.csv"
        },
        {
          "period": "2026-10",
          "name": "다음달전망CBSI(전산업기업심리지수(CBSI))",
          "val": "101.8",
          "unit": "",
          "chg": "2.2",
          "cunit": "p",
          "ecos_check": "",
          "title": "2026년 10월 기업경기조사 결과 및 경제심리지수(ESI)",
          "published": "Thu, 29 Oct 2026 06:00:00 +0900",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/한은_지표표.csv"
        },
        {
          "period": "2026-10",
          "name": "경제심리지수(ESI)",
          "val": "100.8",
          "unit": "",
          "chg": "0.9",
          "cunit": "p",
          "ecos_check": "이번 맞음(ECOS 100.8) · 직전 맞음(ECOS 99.9) [513Y001]",
          "title": "2026년 10월 기업경기조사 결과 및 경제심리지수(ESI)",
          "published": "Thu, 29 Oct 2026 06:00:00 +0900",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/한은_지표표.csv"
        }
      ]
    },
    "ch3_easy_read": {
      "title": "챕터 3 · 쉽게 읽기 (거푸집2 · 연준)",
      "addr": "처리-2",
      "status": "돎 (글당 AI 1콜 + 파이썬 원문·숫자 대조)",
      "counts": {
        "gate_in": {
          "val": 1,
          "source": "v2_secretary/결과/문앞/2026-11-30_문앞교통정리_길별.json"
        },
        "summarized_today": {
          "val": 1,
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        "bad_numbers_today": {
          "val": 0,
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        "fed_speeches_total": {
          "val": 30,
          "source": "v2_secretary/결과/연준연설/"
        }
      },
      "items": [
        {
          "id": "i58eaa1e250",
          "source_name": "국회 보도자료 RSS",
          "kind": "국회 보도자료",
          "writer": "국회",
          "title": "[보도자료] 조정식 국회의장, 한일의회 대화채널 복원·전략적 경제협력 확대...일본·호주 ‘국익·세일즈 외교’ 마무리",
          "easy1_title": "2018년 이후 멈췄던 한일의회 미래대화를 다시 시작하기로 했다",
          "easy1_desc": "조정식 국회의장이 일본을 찾아가 지도자들을 만나고 다녔는데요, 그동안 멈춰 있던 한일의회 미래대화를 다시 열기로 합의를 이끌어 냈다는 겁니다. 정상들끼리 만나던 셔틀외교의 좋은 흐름을 의회 차원으로 넓혔다는 데 의미가 있는데요, 쉽게 말하면 양국 입법부의 정기적인 대화 통로를 다시 살려낸 셈이라는 말이에요.",
          "easy2_title": "호주를 찾아가 안정적인 천연가스 수급과 기업 지원을 부탁했다",
          "easy2_desc": "호주에서도 10년 만에 국회의장으로서 여러 의장들을 만나 협력을 넓혔는데요, 한국 기업들의 액화천연가스(LNG) 도입에 차질이 생기지 않도록 입장을 잘 고려해 달라고 요청했다는 겁니다. 기업들에게는 도움이 되는 장점이 있는 반면, 상대 국가의 정책 변화나 제도에 기대야 한다는 점도 함께 따른다는 건데요, 쉽게 말하면 우리 기업의 에너지 공급망을 단단하게 다지려고 움직였다는 말이에요.",
          "topic": "조정식 국회의장이 일본과 호주를 방문해 의회외교를 펼치고 경제 협력과 민주주의 극복 경험을 나누었다는 내용이에요.",
          "points": [
            "한일의회 미래대화 재개: 일본 도쿄를 찾아가 총리와 참·중의원 의장을 만나서 첨단산업과 에너지 분야의 협력을 넓히기로 했는데요, 특히 2018년 이후로 멈춰 있던 한일의회 미래대화를 다시 시작하기로 합의를 이끌어 냈다는 겁니다. 뭔 소리냐면, 양국 정상의 셔틀외교 분위기를 의회 사이의 교류로 더 넓게 키웠다는 말이에요.",
            "일본 진출 기업 애로 해소: 삼성전자 연구소를 찾아가 반도체 기술 협력의 중요성을 강조하고 국회 차원의 지원을 약속했는데요, 일본에 진출한 우리 기업인들의 출입국 절차를 줄이고 재류자격인정증명서를 빨리 발급해 달라고 요청했다는 겁니다. 현장의 목소리를 직접 듣고 정부와 국회에서 해결 방법을 찾아보겠다고 밝혔다는 거예요.",
            "호주와 에너지 공급망 협력: 10년 만에 호주를 방문해 상·하원의장을 만나고 전통적인 자원 협력을 청정에너지와 핵심광물 같은 미래 분야로 넓히자고 제안했는데요, 호주에서 논의 중인 가스유보제도 때문에 한국 기업의 액화천연가스 도입에 문제가 생기지 않도록 신경 써 달라고 당부했다는 겁니다. 호주 의장들도 한국의 안정적인 에너지 공급망이 왜 중요한지 이해를 같이했다고 해요."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "",
          "body_chars": "4235",
          "link": "https://www.assembly.go.kr/portal/bbs/B0000051/view.do?menuNo=600091&pageIndex=1&pageUnit=20&nttId=5341110",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        }
      ],
      "fed_speeches": [
        {
          "file": "2026-11-17_연설_Waller_waller20261117a.md",
          "title": "[연설] 2026-11-17 · Governor Christopher J. Waller",
          "summary_lines": [
            "\"블록체인 기술이 결제 시장의 새로운 경쟁을 불러오고 있어요\"",
            "\"새로운 결제 서비스가 성공하려면 무엇보다 신뢰가 중요해요\""
          ],
          "addr": "처리-6",
          "source": "v2_secretary/결과/연준연설/2026-11-17_연설_Waller_waller20261117a.md"
        },
        {
          "file": "2026-11-18_연설_Barr_barr20261118a.md",
          "title": "[연설] 2026-11-18 · Governor Michael S. Barr",
          "summary_lines": [
            "\"물가가 너무 높아서 금리를 더 올릴 수도 있다는 거예요\"",
            "\"돈이 잘 안 도는 동네에 민간과 공공이 힘을 합쳐야 해요\""
          ],
          "addr": "처리-6",
          "source": "v2_secretary/결과/연준연설/2026-11-18_연설_Barr_barr20261118a.md"
        },
        {
          "file": "2026-11-19_연설_Jefferson_jefferson20261119a.md",
          "title": "[연설] 2026-11-19 · Vice Chair Philip N. Jefferson",
          "summary_lines": [
            "\"경제에 충격이 닥쳤을 때 수요와 공급 중 어디를 건드리느냐가 중요하답니다\"",
            "\"인공지능 도입은 수요와 공급에 시간 차를 두고 영향을 미치는 까다로운 충격이랍니다\""
          ],
          "addr": "처리-6",
          "source": "v2_secretary/결과/연준연설/2026-11-19_연설_Jefferson_jefferson20261119a.md"
        },
        {
          "file": "2026-11-20_연설_Cook_cook20261120a.md",
          "title": "[연설] 2026-11-20 · Governor Lisa D. Cook",
          "summary_lines": [
            "\"AI 인프라 투자와 지정학적 충격으로 물가가 계속 높은 상태입니다\"",
            "\"물가를 잡으려면 금리를 더 올려야 한다는 생각입니다\""
          ],
          "addr": "처리-6",
          "source": "v2_secretary/결과/연준연설/2026-11-20_연설_Cook_cook20261120a.md"
        },
        {
          "file": "2026-11-20_연설_Waller_waller20261120a.md",
          "title": "[연설] 2026-11-20 · Governor Christopher J. Waller",
          "summary_lines": [
            "\"대학생 여러분이 오늘 하는 일이 바로 연준이 회의할 때 하는 일이라는 겁니다\"",
            "\"통화정책을 펼칠 때 사람들과 제대로 소통하는 게 중요하다고 했습니다\""
          ],
          "addr": "처리-6",
          "source": "v2_secretary/결과/연준연설/2026-11-20_연설_Waller_waller20261120a.md"
        },
        {
          "file": "2026-11-25_연설_Bowman_bowman20261125a.md",
          "title": "[연설] 2026-11-25 · Vice Chair for Supervision Michelle W. Bowman",
          "summary_lines": [
            "\"지난 은행 파산에서 배운 교훈은 정보를 아는 것보다 빨리 움직이는 게 핵심이라는 점이에요\"",
            "\"앞으로는 서류 작업에 갇히지 않고 확실하게 책임을 묻고 빠르게 대응하겠다는 계획이에요\""
          ],
          "addr": "처리-6",
          "source": "v2_secretary/결과/연준연설/2026-11-25_연설_Bowman_bowman20261125a.md"
        }
      ]
    },
    "ch4_news": {
      "title": "챕터 4 · 뉴스 사건 묶기",
      "addr": "처리-3",
      "status": "돎 (하루 AI 2콜 독립 묶기 대조)",
      "counts": {
        "news_in": {
          "val": 319,
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        "events_out": {
          "val": 14,
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        "single_out": {
          "val": 253,
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        "all_clusters": {
          "val": 267,
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        "bad_numbers": {
          "val": 1,
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        "calls": {
          "val": 2,
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        }
      },
      "events": [
        {
          "id": "e261130-01",
          "rank_by_count": 1,
          "name": "반도체 관세 리스크와 불확실성",
          "easy": "미국의 반도체 관세 압박과 과잉생산 지적이 이어지면서 삼성전자와 SK하이닉스의 내년 투자 전략에 안갯속 불확실성이 커졌습니다. 미국이 한국의 반도체 증설까지 문제 삼고 나선 상황에서 국내 기업들의 셈법이 복잡해졌다는 분석입니다.",
          "quote": "반도체 관세 리스크 재부상…삼성·SK 셈법 '안갯속'",
          "member_count": 8,
          "sample_articles": [
            {
              "n": 137,
              "title": "반도체 관세 리스크 재부상…삼성·SK 셈법 '안갯속' - 데일리굿뉴스",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTE1Rdi1Gd3NpMXZuVEpsY1QwS2ZXS1hxU0ROcy1pSDl5RGRnQ3k0YXlSNE1BYU9FbmtFTVJzWEg4MFlkRUUzTjBCWDhkWDVHazlVekRFRXVUMG5RLVVpVTcyN1RaenRkaksxa0VpNmJoSVrSAXBBVV95cUxNUXYtRndzaTF2blRKbGNUMEtmV0tYcVNETnMtaUg5eURkZ0N5NGF5UjRNQWFPRW5rRU1Sc1hIODBZZEVFM04wQlg4ZFg1R2s5VXpERUV1VDBuUS1VaVU3MjdUWnp0ZGpLMWtFaTZiaEla?oc=5"
            },
            {
              "n": 138,
              "title": "美 반도체 관세 압박 재점화…삼성·SK 내년 투자 전략 불확실성 확대 - 산경투데이",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBCcEwxamhPSGFfY2VZeGhYbHAtZzk4c2RyNUNoUzJMUzY5Z25RVGRfUl91LWRRN29aX1FoOWFhb2dSanlzcHNYRnhYYmluc0VRanhwcC1idEVRT1RBbElfRnFzeFZ3M2lqR1JhUVpKMEHSAXRBVV95cUxNZG12cEhRVGdld2VDUTRpVGwyQWRVVVk0V0RjN3loZ3RoSjJLbFNsM19lbnZOTE9CYkRyVmdlQ2wzNTZoZTFhTnhWSHJ0bDJ1QWw5d1J2SnJ1TzVtTl9NTVJFTzBBaFZYaUZNTEFabnd6TFVXdw?oc=5"
            },
            {
              "n": 139,
              "title": "美, 호남 반도체 겨누자…李 “관세 명분” - OBC 뉴스",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTFBwNjNkNmN3VE5HcUotQlBCSk9SMDZ5VGpjV3pFRk9qUUthcjFaN0p1bXJuTjNzM2x2aHM3RGdUelZQOHBJOW1xOWV3Y0dmSHl4b0dwMUVCSEluU0ZRLXd3cGVzQ3JJMTBiSmc?oc=5"
            },
            {
              "n": 140,
              "title": "‘이재명’ 적고 \"반도체 기업 압박\"…\"미국의 내로남불\" - JTBC",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiUkFVX3lxTFBTcDFXLTNSZDBDZkhuNThSSGxoeEExRWZsWHlITEtwcVpkdGpHWWU0MndHbVFLaWl4dHJmVDY2YjNTVDZPT0szWDN4S21sMXlBQ2c?oc=5"
            },
            {
              "n": 141,
              "title": "미국, 800조 호남 반도체 투자 겨냥…TK 수출에도 불똥 우려 - 대구일보",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE1NMVJrNkk0UjJsUnFaeVlDT2FxTktvcE9oVUR2NWRuVFhnWjl1Uk5uby1veGJQSnZLTUNEZVFRTXlqZzZISjZ2RU1PdlVoS1pqMWlqVFZzanF5S0dQNHdkRXVfZVZBOElr?oc=5"
            },
            {
              "n": 142,
              "title": "李대통령, 美 반도체 과잉생산론에 \"모르고 한 소리 아닐 것\" | - 연합인포맥스",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMidEFVX3lxTFB2c1hjdEZYUmdJU3owR0V6MGFOYVo1V2FRc2ZTN0E0MUk4aWt3NEM4NkZSWXRTbWdCQ3VyUWZ1emNLdlFISzN6b2MxOWswclpvTnhJaFBmSElXX29EaUk3eWJpSmZWRUc0d09ZelNxV25QbERo?oc=5"
            },
            {
              "n": 143,
              "title": "800조 호남 반도체, 美는 왜 '과잉생산'이라 하나 - 진일보 | 전남일보",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMib0FVX3lxTE9fYlI2U1NJd1V0TFBaeV9NWl9Fek1VNG5MRUFDS00yUExuT0pUTlhUVE5kYWxxNUNvTTJSTTBlY05fS29VRjY0Y29ZYmNKdHdyUTRqbmJvNnFSUVhKX1FzZWNwdXd3Y01SbVJTZTNodw?oc=5"
            },
            {
              "n": 91,
              "title": "美, 한국 반도체 증설까지 문제 삼아…삼성·SK 내년 투자 부담 커진다 - 스트레이트뉴스",
              "source_name": "'삼성전자 반도체'",
              "link": "https://news.google.com/rss/articles/CBMic0FVX3lxTE5GM2Jod1VhaU1KUUhTZkpCVGh0cVl2TUFTNkVmendlVlBpaG9seFgwOThtaVJQd1dDUTFUN3ZiNTcxUUNYQVNPMnRYMFFoM05FOHFxWmloU1Y0dmhvNTIybGhGeUx0R0wwbzB5OFhDOEpLaHfSAXdBVV95cUxQQWJhWVNPS1N3MjV3eW5IRzdnZHlvUWRTSEJfYWE2YW0wSmJ1dXR3UVJMdHVVQ3cxQndJNEp6WktiMHBJcldDamlKQk9jN1pJaG44djRPYXRTaDM3V3NCUm9kaE5YZDlBaWJta1FUd2otdVladU1WMA?oc=5"
            }
          ],
          "flags": [
            "분야로 묶였을 수 있음(제목끼리 거의 안 겹침)"
          ],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-02",
          "rank_by_count": 2,
          "name": "증권시장안정펀드(증안펀드) 가동",
          "easy": "금융권이 10조원대 규모의 증권시장안정펀드(증안펀드) 자금 납입을 논의하고 최대 20조원 수준으로 확대하는 방안을 검토 중입니다. 코스피 급락 등 증시 변동성에 대응하기 위한 실탄 투입이라는 분석인데요, 구체적인 출자액과 발동 요건을 조율하고 있다는 겁니다.",
          "quote": "10조원대 증안펀드 납입 결정…20조원대 확대도 검토",
          "member_count": 7,
          "sample_articles": [
            {
              "n": 30,
              "title": "증시 급락에 증시안정펀드 20조원(150억 달러)으로 확대 검토",
              "source_name": "인베스팅 주식",
              "link": "https://kr.investing.com/news/stock-market-news/article-2192310"
            },
            {
              "n": 2288,
              "title": "10조원대 증안펀드 납입 결정…20조원대 확대도 검토",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112974177"
            },
            {
              "n": 2340,
              "title": "\"증안펀드 40조까지 확대 가능…이르면 12월 1∼2조 투입\"",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026112965247"
            },
            {
              "n": 2404,
              "title": "10조원대 증안펀드 자금 납입키로…발동요건도 재논의",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261129053400002"
            },
            {
              "n": 2447,
              "title": "증안펀드 실탄 투입되나…급등락 끝 반등한 코스피 향배 주목",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261128025800008"
            },
            {
              "n": 2448,
              "title": "증안펀드 20조원까지 커지나…5대 금융 최대 2조씩 검토",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261128040900002"
            },
            {
              "n": 2450,
              "title": "10조원대 증안펀드 약정사 오늘 회동…출자 여력 점검",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261128037400002"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-03",
          "rank_by_count": 3,
          "name": "상장폐지 퇴출기준 완화",
          "easy": "한국거래소가 시가총액 미달로 증시에서 퇴출당하는 상장폐지 요건을 완화하기로 했습니다. 세전 이익 등 일정 요건을 충족하면 시총 미달이어도 상장을 유지할 수 있도록 제도를 고친 건데요, 쉽게 말하면 증시 침체 속에서 기업들의 퇴출 압박을 줄여주겠다는 겁니다.",
          "quote": "시총 미달해도 일정 이익 충족시 상폐 면한다…퇴출기준 완화",
          "member_count": 6,
          "sample_articles": [
            {
              "n": 2335,
              "title": "일정 이익 충족하면 시총 미달해도 상폐 면한다…퇴출 기준 완화 [종합]",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026112968037"
            },
            {
              "n": 2336,
              "title": "[속보] 시총 미달해도 일정 이익 충족시 상폐 면한다…퇴출기준 완화",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026112967977"
            },
            {
              "n": 2378,
              "title": "시총 미달해도 … 이익 내면 상폐 면제",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12221116"
            },
            {
              "n": 2409,
              "title": "시총 미달해도 일정 이익 충족시 상폐 면한다…퇴출기준 완화(종합)",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261129026251008"
            },
            {
              "n": 2413,
              "title": "시총 미달해도 일정 이익 충족시 상폐 면한다…퇴출기준 완화",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261129026200008"
            },
            {
              "n": 2328,
              "title": "세전이익 10억 이상 코스닥 기업…시총 200억 미달해도 상폐 안한다",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202611297042i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-04",
          "rank_by_count": 4,
          "name": "한국은행 기준금리 3.25% 인상",
          "easy": "한국은행이 기준금리를 연 3.25%로 인상하면서 올해 세 번째 금리 인상을 단행했습니다. 주택담보대출 평균 금리가 5% 안팎으로 오르면서 소상공인과 가계의 이자 상환 부담이 커졌는데요, 전문가들은 내년 하반기 인하 가능성도 열어두고 있다는 전망을 내놓고 있습니다.",
          "quote": "한국은행, 기준금리 3.25% 인상…올해 세 번째 인상 - https://www.thedailyeconomy.kr/",
          "member_count": 6,
          "sample_articles": [
            {
              "n": 148,
              "title": "연준 금리 인상 확률 99% 도달 | 28 11월 2026 - www.tmgm.com",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMifEFVX3lxTE44bEJycW5JWUN4R2hpZGpRYU5mMk1HRWlRZXhRQzdmVVJEcHlCeUh0ZkZab2dWMmZ1cHBucnhpZTVkQjRiWktuUDFRQWNhQ01ObW54NEdzZUVLNmxGZ2FibmFTNXZWeUJMbzY0b1F1bkg1d3VraW1YY1R0enM?oc=5"
            },
            {
              "n": 152,
              "title": "한국은행, 기준금리 3.25% 인상…올해 세 번째 인상 - https://www.thedailyeconomy.kr/",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5RazZRZl9DaTJMalZ1OEZxblFRTWNJSmxxdW0wNmVjRUdKLWVSd0FJUEZfUlNneU1wZDFZSXZhTExyOFZ4N3hSLWhDUWNVWmNFRy0xRmhtbXVIaVd1UFBrVHZWN3Y3OW9oOUhSNV85MWU?oc=5"
            },
            {
              "n": 153,
              "title": "네달만에 기준 금리 0.75% 껑충…주담대 평균 금리 5% 이자상환 부담 - 강원일보",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFAwWGRJZTBHRlVuUzNqY1B1VUo4NWE2YjNBb1VuVVlYempQREFKb2ZnNXo5Y0VGeXFtZWRuZ0Rrc2h0RkMwZnkxWENvSmxiNFViRC1uTkZsNGp3Z2s?oc=5"
            },
            {
              "n": 154,
              "title": "기준금리 3.25%, 더 올린다는데…김영익 \"내년 하반기 인하 가능성\" - 뉴스1",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMiYkFVX3lxTE1rR3BwLWptTHFEUGdMaXR2YVlPOXYzS0V4a2ZCZ0luT2xlWEs3U1oyWGJIRFBTUjJHYjdxM21rdDN2X2NnZzlOajBlcDhfMXdfa2Q0QTdLWmJhYURnYmgwRzZn?oc=5"
            },
            {
              "n": 156,
              "title": "한국은행, 기준금리 3.25%로 인상…추가 인상 가능성도 열어둬 - 유스연합",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE92Y295eVEtVWoyc2NBbkdnSWoyeEpzSDhxQ1dRQlpfZ0tVdWJCUlVLNE9XamdaSEdUTmdqeHNTOGtZRkU2TFVaWHhPZUJiY2lfZkpJ?oc=5"
            },
            {
              "n": 157,
              "title": "[현대경제 말말말] 한국은행 기준금리 인상...소상공인 가계빚 동반 상승 - 충청메트로",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTE1Ib0t1NjBUcXlHSlZMaGpLQ1lyOFd3YjE0S0dYaXctOHBsbHJCNVlaYmJXMmM0dEhQZllxVVp4ODhxa1FHYVR1SXBob2NfNjVLSTNrTWpHX1A5bDhWMU41RmVodFV6QTFLSm1z?oc=5"
            }
          ],
          "flags": [
            "분야로 묶였을 수 있음(제목끼리 거의 안 겹침)"
          ],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-05",
          "rank_by_count": 5,
          "name": "한전 '굿 인플루언서 어워즈' 수상",
          "easy": "한국전력이 제4회 '2026 굿 인플루언서 어워즈' 공공기관 부문에서 상을 받았습니다. 에너지 공기업 최초로 국민 친화형 유튜브 콘텐츠 등을 통해 소통한 점이 좋은 평가를 받았거든요.",
          "quote": "한국전력, 에너지 공공기관 최초… ‘2026 굿 인플루언서 어워즈’ 수상",
          "member_count": 6,
          "sample_articles": [
            {
              "n": 56,
              "title": "한국전력, 에너지 공공기관 최초... '2026 굿 인플루언서 어워즈' 수상 - 뉴스워커",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMidEFVX3lxTE03Mk1IRnBDaUFOTG5UaG14dmF1SjVxMTRyMzQzOVZWeDdpelVSWDV6Q3FtcXdxbmVPMWlEb0tDYjByU1pJdThHaDUyWEVscjdNbTNlNElkVlZRbERDbTQ5WkVrVWwzQ004QUtOZDdYTk5JMG9p0gF0QVVfeXFMTTcyTUhGcENpQU5MblRobXh2YXVKNXExNHIzNDM5VlZ4N2l6VVJYNXpDcW1xd3FuZU8xaURvS0NiMHJTWkl1OEdoNTJYRWxyN01tM2U0SWRWVlFsRENtNDlaRWtVbDNDTThBS05kN1hOTkkwb2k?oc=5"
            },
            {
              "n": 57,
              "title": "한국전력, 에너지 공공기관 최초 ‘2026 굿 인플루언서 어워즈’ 수상 - 전라일보",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9qX3hsNHpUdzdSWVEyVDkycTNZMXIxOGxjQkF4NTJ4SnNTdDNhTUphUnAzV19kM2tvazhwbzZWcWVUanI5aWp2LUU2dHljUERFQ3BUaE9NSmJEUUhUNnlzeG95dHJHT0FjRzdGONIBcEFVX3lxTE02Um43N21TV25MMkk4cWx5OFRtQUliSjlUMElxQWZ5SkhCdGhHdjYzZkpqN3pUY1pxYm1sX3NRbnFqM0tjRDU1Q1VnYXpyUC0ySDlSalkxd09BSG85TDdMN0hRU20yLXoyamY5aGlXTlg?oc=5"
            },
            {
              "n": 59,
              "title": "한전, 제 4회 '2026 굿 인플루언서 어워즈' 공공기관 부문 수상 - 에너지타임뉴스",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMickFVX3lxTFB2TlhrRFhGQUJYQVg1cTFPX0h1MlN5S3luZ2g5N0k0X2R6a1p0LWlLTEJOZFlIWUpRaXBiZUs2SmVVMFpRc2sxSkN3eVRwb2ExV2kxeG5Nd1FWX1VCcW11dXJUWEdCU3N4czl6R0pYdXBmUdIBdkFVX3lxTE15a08xZFp2aGdUUDZ5RjVnSXUwSkpWa0ZzNHRhU2dsenY2S3ctcDVhVkl1V0VDMFc4UlF5bzFLUkVjb3R3Z3gwMkNUN2g2RGZyelpFdHVfSURsaC1vbVRDdG44Q2VnU1otMlFRS2l4VjJDZk1pVkE?oc=5"
            },
            {
              "n": 60,
              "title": "한전, 굿 인플루언서 어워즈 수상…국민 친화형 유튜브 콘텐츠 ‘눈길’ - 에너지플랫폼뉴스",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1IRlU3RHhseU5Zc1lHdERGSFU2OGFVU1pRUjQybEMyWXFBaDVOLXZxOUEzUzItbWJ4OGgwM0RRdGRPaTdsc3d5VTBiQ1o2N1ZTcUg5bDN5NUdRcEZ2bXpHNUQwTEphQzJwQXFGQtIBcEFVX3lxTE1RNDZUU3gxWmg2dldRRVNkbDJDa3VRSHJtRkN0LWtWWnpKdDlSZlRVcUpTbzBmZ1VyWlFTbFRXSmhTeG1GWWhnaVZBT3Fla28zZFg1SEptak1YYmNTVGpjZmtjaUF3bDF0ZWh3UTk1Z3c?oc=5"
            },
            {
              "n": 61,
              "title": "한전, 에너지 공기업 최초 ‘굿 인플루언서 어워즈’ 수상 - Chosunbiz",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMihAFBVV95cUxOb2hWdHBtWUdwZ25Zamx5RzJ5NVJTOWg4N2hSMHBrT2FZMzlUQXZmbFhid3pSeFF0UG1yMVRmbHg0WG53SmZmUDNmMS1RdVp6a0FlV0pGXzFfeEZ5VFpWWWxtOUNqQUJfX3RzR3EzUFBSTGtDaFYxQ2FFRTJqRGxnM2ZjTVbSAZgBQVVfeXFMTXYtOTVlamJ3SnhWR1MyNUZDcFRhY1pNOGtTSXNCZjJLMHFERXQxVHRHWXhray1lSjhhTTNzWVFFQm5GUEtfV1Nnd1lzV194VE1ab3M0cjdvVmpPNVlmeVBqUzE0RGMyZzRiREZCUWxCS0JFR2YtRWgtNlIwT2MxZG1ROE5"
            },
            {
              "n": 63,
              "title": "한전, 굿 인플루언서 어워즈 수상…에너지 공기업 최초 - 에너지안전신문",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE5IOWNJOGhCWjNlN3hLTlZUMTJaOUtfbldlN0xpUEgtTVhaLVVEeG0wdVgxLUJ3OE00N0p5NjNIQ1gtZkdvMDgzZzNUZW1NQS03a3MwV2NVVURMVTB6dFR2NlVrN2I?oc=5"
            }
          ],
          "flags": [
            "대표 제목 인용이 원문과 다름"
          ],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-06",
          "rank_by_count": 6,
          "name": "두산 SMR 전용공장 7천억 지원",
          "easy": "한국수출입은행이 두산에너빌리티의 소형모듈원자로(SMR) 생산공장 신설에 7000억원을 지원하기로 했습니다. 공급망안정화기금을 결합해 차세대 원전 수출 경쟁력을 강화하려는 목적인데요, 쉽게 말하면 SMR 분야에 대규모 자금이 투입되는 셈입니다.",
          "quote": "“차세대 원전 올인”…수은, 두산 SMR 전용공장에 7000억 지원",
          "member_count": 5,
          "sample_articles": [
            {
              "n": 99,
              "title": "“차세대 원전 올인”…수은, 두산 SMR 전용공장에 7000억 지원 - 매일경제",
              "source_name": "'원전 수주 SMR'",
              "link": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE5YTS04RVVmZldEX2U0SjNOcWxPUVhoSzU1emZTa2VDZUt4RHJJbVRiSlhYVjFPbnNkMzZhVW5SWV9jS3FKc1NoNzM1ZXBOaWpCbTBDMw?oc=5"
            },
            {
              "n": 101,
              "title": "수출입은행 두산에너빌 SMR 전용공장 7천억 투입 - 중소기업신문",
              "source_name": "'원전 수주 SMR'",
              "link": "https://news.google.com/rss/articles/CBMibkFVX3lxTFBYWHBDWGJhZUN6WTRpMER2TTdfWmpRRU1NSDFJOUN2eHo3emhlRVRXQ1pLTFNmTXFIOWZ2Y3l6dlRXU0U2Mmh5djBXNThyaXo5VVlyUThqRk1pa2oxb2dJbmFrVEM0RWI5NW4yYjNn?oc=5"
            },
            {
              "n": 105,
              "title": "수은, 두산에너빌리티 SMR 전용공장 신설에 7000억 지원 - Dosya Haber",
              "source_name": "'원전 수주 SMR'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE5LcWhVQkZTN1NLNTl6ajNXYU4yLUNSOE9wNVVReVhCaHc3b0ZySzV4UDNEUlg4U3ZnS3RkcndfSl9uUDJRQldJMFZ5WXZmWkVQNEFJVmZZMFQ1ODVid2FrWjVJcUVycWVoa2RYbA?oc=5"
            },
            {
              "n": 2362,
              "title": "“차세대 원전 올인”…수은, 두산 SMR 전용공장에 7000억 지원",
              "source_name": "매일경제 경제",
              "link": "https://www.mk.co.kr/news/economy/12220906"
            },
            {
              "n": 2567,
              "title": "Korea Eximbank to lend 700 billion won for Doosan Enerbility's SMR factory - MLQ.ai",
              "source_name": "구글뉴스-en '데이터센터 원전 전력계약'",
              "link": "https://news.google.com/rss/articles/CBMimgFBVV95cUxORGk1eGlsdy1lTXFXUzJ4NzEtVzlYTkRMUzBrdUNPNEZyZkp3ZGp3S0wxTjRsNHI0Z1Q0LW5DTXIyTFZ3M1lOcXFOVFdwSDNTQXRSTk9qc2FjN0FTNlktNTNWcEkwMTRUX0lnSlJidWVZbnZDb2I0RDBxeE1BWmVmbnZ2Y2UxMkVFdVFpU1lzbnV6aXJfN0dGX1RB?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-07",
          "rank_by_count": 7,
          "name": "삼성전자 첫 휴머노이드 공개 추진",
          "easy": "삼성전자가 자체 개발한 첫 휴머노이드 로봇을 내년 1월 CES에서 공개할 계획입니다. 춤이나 텀블링보다는 공장에서 일하는 로봇에 집중해 내년 하반기부터 공장 투입을 추진하고 있다는 겁니다.",
          "quote": "삼성전자, 첫 휴머노이드 로봇 내년 1월 CES서 공개",
          "member_count": 5,
          "sample_articles": [
            {
              "n": 96,
              "title": "[단독] 삼성전자 휴머노이드, 내년 하반기부터 공장 투입…두뇌는 엔비디아 칩 - 한겨레",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5XbFJjNFBJZUxrQzNJV0doVDByWFlrbmZhNE0yQU9XQXNjaV92dUFLTVkzclRnYjdGazBQcEhXV3JqazRiLV9Bc19kNUVpTDE0V3pMR3U5bkVxbTgzV2ctZGNuZ25DZTcwWnc?oc=5"
            },
            {
              "n": 163,
              "title": "삼성전자, 자체 휴머노이드 이사회에 시연… 춤-텀블링 동작보다 ‘일하는 로봇’에 집중 - 동아일보",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMidkFVX3lxTE8zTS1Nakh5dG92MzR4NkdreXhXcWpmZndtRWtzTGRZQndrUTNTZTFzdWZzTUd3cS1BNFVQUVVpQUtfcVB4YXpZN2lHbmdPM1kycFFvV2xaSEZfSUwyaDlkLW5xUTQwOFlSVTNmYjNCeWVzX0J5NUHSAWZBVV95cUxQVGgzZ0Y4bmlENzJEUjJZTGpPOGhiTVprSGk5N2lDNlpSSTE3SmI3SFNCMkdNNHBNY19YMk92Z0JaREVXdWpUY0cyQkV6WXdwRF9Nc2NtQmlURWl3NkNVSkZ5Slk0eHc?oc=5"
            },
            {
              "n": 166,
              "title": "삼성전자, 첫 휴머노이드 로봇 내년 1월 CES서 공개 - 디지털투데이",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMic0FVX3lxTE1NeldzYjBGWWVHZ1ZWay1jQ1lHaDBjcFRjWnUtV20tai0wNlJzWUd2T0J5ZGNqZU9WQklaU0tBMGVUM0ljMl94dWZuMVN3R2I2TUVydHJCOUlpdFVXbENJbVhMbk9sMUd0LXJjUWkzOEFoM1E?oc=5"
            },
            {
              "n": 168,
              "title": "삼성전자, 1월 첫 휴머노이드 로봇 공개 계획 - 로이터 - Investing.com 한국어",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE11Y2pIbjBSQm1jd1o4MWlyN016X1Jzc090bzF2d1BYd1lldFhnX0lBSzJfejQ2aHhNdXJsQWlxVFRrVTdKR3Z2aEs5RmxDTDloWVMxYkFwTm1ZSGl5SU5qOEF1T1VMQkpxWGc?oc=5"
            },
            {
              "n": 2297,
              "title": "삼성, CES서 손끝까지 인간 닮은 로봇 공개",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112972591"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-08",
          "rank_by_count": 8,
          "name": "삼성·SK 반도체 조직 재편",
          "easy": "삼성전자가 반도체 조직을 재정비하고 개발 지휘체계를 단순화한 데 이어, SK하이닉스도 임원인사와 조직개편을 통해 AI 메모리 경쟁력 강화에 나섰습니다. AI 메모리 진용을 다시 짜면서 주도권을 잡겠다는 의도라는 분석이에요.",
          "quote": "SK하이닉스, 임원인사·조직개편 임박···'AI 메모리' 진용 다시 짜나",
          "member_count": 5,
          "sample_articles": [
            {
              "n": 82,
              "title": "SK하이닉스, 임원인사·조직개편 임박···'AI 메모리' 진용 다시 짜나 - 서울파이낸스",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE9KbkpDbTJCVHcxNDl3UlNYaHFSaHYwdTdnWGxjS3hMRDV4V0lRU3dycTJGZ0h2X0RSQXpoc1o2TEYzUk1kcXJQOXd5WXA5M2pIM1NfZlJ5WHhxZnpJQllLV1ctOVRaTy1qUGc?oc=5"
            },
            {
              "n": 85,
              "title": "삼성은 개발 지휘체계 단순화…SK하이닉스 조직개편에 쏠리는 눈 - https://www.sisaworld.kr/",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE92T211WlBKRFl4T2RCd0RXMy1HcV9aYkNVcG5kcGtiSGV3V0lnMGNZcDlsVlFNdXVJUDV3Z1V3WWg5TzdDTGxkSlFxTGdfbjFuMUdrOVhPNVVTSGtST2lnT0RXRWRwczIxbEE?oc=5"
            },
            {
              "n": 87,
              "title": "삼성전자 반도체 조직 재정비...SK하이닉스도 AI 메모리 경쟁력 강화 주목 - M이코노미뉴스",
              "source_name": "'삼성전자 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBEVi1iRnkxX2VfSWF0R3F1VUgtVUxzbC14MVVQVlNlQkV2NWRSOURMSjVhSVpvN2N4eHhjQlJvWkFYTkNJVGdnXzdPbk03NVUzT3hVMm8tY0x6Rm9NU0p6X2F2V2MxbkU?oc=5"
            },
            {
              "n": 88,
              "title": "삼성전자 반도체 조직 재편…SK하이닉스 AI 경쟁력 강화 주목 - 서울경제TV",
              "source_name": "'삼성전자 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE1LWG1ocElkaHEybHY1aXhDcE9sMHExM01YWVQxQlVxMG5sTUo2bWVFRXFoMW5xdXdnVGo1aUxLcXJhY0ZneUY3R1E1dHNmcmIzdUFrdlRLODA1amstdHIwdmRJZ00?oc=5"
            },
            {
              "n": 90,
              "title": "삼성 반도체 전열 재정비…SK하이닉스 조직개편 ‘주목’ - 뉴스토마토",
              "source_name": "'삼성전자 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiYEFVX3lxTFBwZHNYbHprR2VmcUpSalJqTFBvTUttakxtWTEwSFNtMlNaYWU3TWlJd3V3RGM5R2liN3NhSDVMV2p2R1NpWFhnT3pSMzV4M2NaT0I4eUlGRVF5UGhjRlBaZQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-09",
          "rank_by_count": 9,
          "name": "동해 AI 데이터센터 착공",
          "easy": "강원특별자치도가 동해시 북평제2일반산업단지에서 최대 120조원 규모를 투자해 아시아 최대 규모인 동해 GS AI 데이터센터 착공에 나섰습니다. 발전 공기업인 동서발전 등과 협력하면서 전력망과 지역 고용을 공개하라는 목소리도 함께 나오고 있거든요.",
          "quote": "아시아 최대 AI 데이터센터 동해에 착공…GS, 최대 120조원 투자",
          "member_count": 4,
          "sample_articles": [
            {
              "n": 8,
              "title": "아시아 최대 AI 데이터센터 동해에 착공…GS, 최대 120조원 투자",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=375416"
            },
            {
              "n": 123,
              "title": "[사이언스게시판] 동해에서 1.2GW급 AI 데이터센터 첫 삽 外 - DongA Science",
              "source_name": "'데이터센터 전력'",
              "link": "https://news.google.com/rss/articles/CBMiVEFVX3lxTFBQcWVPR3Z3SkEyaG5na0o2cE5feUhCOEh4d1VwUTRCVlVTXzAtY1lsV3ctQnZldS1iMXhWUGppbzU1Z2tnVXhGR09FRk5OY2VxcXVrUA?oc=5"
            },
            {
              "n": 125,
              "title": "[오피니언] 동해 AI 데이터센터, 첫 100MW부터 전력과 지역 고용을 공개하라 - 창업일보",
              "source_name": "'데이터센터 전력'",
              "link": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBLenJtbGpweEZqZlVxa3RCWElTTDU3ck5YSzljamJ3WGtqeWZmNE5GSktQaXNjVXExSTVBN1FObGppUFRsVlNSNG5FLXRuNEpqSjdQanItb0ZZVmUyOWVwWXQ0Vk9ZQ050?oc=5"
            },
            {
              "n": 2298,
              "title": "GS, 15조 데이터센터 첫삽…허태수 \"글로벌 AI허브로\"",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112972551"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-10",
          "rank_by_count": 10,
          "name": "황제주 감소와 SK하이닉스 주가 하락",
          "easy": "주당 100만원이 넘는 국내 '황제주'가 상반기 14개에서 하반기 4개로 급감했습니다. SK하이닉스 등 주요 대형주들도 고점 대비 크게 하락하면서 증시 한파를 고스란히 보여주고 있다는 겁니다.",
          "quote": "황제주, 하반기 '3분의 1 토막'…SK하이닉스도 '위태'",
          "member_count": 4,
          "sample_articles": [
            {
              "n": 80,
              "title": "메모리 부족은 그대로인데, SK하이닉스는 왜 고점에서 62% 내렸을까 - 네이버 프리미엄콘텐츠",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMikgFBVV95cUxNZlcwbVFjaUlGd2dPZHJ0SG9iQkRtTGFOQ2lsY2ROd2FXTXpGcERpMUdkNmNOc2ozcGVMN0VoU3d2NnJ3WXVpYlZ2bGUzdjMyZzF2OThocm11SUdxTWhjN3N4TUVFZzd1WFBQODB4dTFBdUotOWY1d1ZYcERUcmRBamlXOE5XYVpKUjY0dnl5UUdaUQ?oc=5"
            },
            {
              "n": 84,
              "title": "황제주, 하반기 '3분의 1 토막'…SK하이닉스도 '위태' - SBS Biz",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE9rRnZXWUIzVTFKQTZjUEh0VXFfT0JvREtRbG53SGkxSDlmTkRLVWRhUy1DcHZkQ1RyTjJvMVJOdXM0eGg2Mzcyci1WUHZ2UjNHaWdJ0gFYQVVfeXFMTmhZd1R2aWN5MTV0UUIwS3lvZE1JU3VhUllXaGR4c01MX2tQX2pVTlFESHA0VWJTUVUta0h5OWo3ei1qWTFibWdqM1FPTUhhSzAxaGFfbDI5Ug?oc=5"
            },
            {
              "n": 86,
              "title": "황제주, 상반기 14개→4개…SK하이닉스도 위태 - 연합뉴스",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE1weHNSUXVDam9kZ0RIZG92b1JXMzU5MHhodm1PdnBDOEtWeVg0cWRmQ1BDUzlqdEtiZ0J5RUI5TmJVMnhvN2RFMG1jTWdxc0lKZVpaemYtWG9DYTTSAWBBVV95cUxNV0NDSWdEWjc2akZWVkktTVNIeGpOZWJaTjBjVEw3bzhTLWNNdGpoekV1T3NxSHRYZmZkVjh3Q182eF9qUHpJcC1FSlkzRGV1WllyeGx1MXprYy1iNzhZT1I?oc=5"
            },
            {
              "n": 2445,
              "title": "'100만원 이상' 황제주, 상반기 14개→4개…하이닉스도 위태",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261127168200008"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-11",
          "rank_by_count": 11,
          "name": "동서발전 ESS 입찰 672MW 확보",
          "easy": "동서발전이 에너지저장장치(ESS) 입찰에서 총 672MW를 확보하며 국내 누적 용량 1위를 기록했습니다. AI 데이터센터 전력 안정화와 맞물려 ESS 사업 규모를 키워가고 있다는 말이에요.",
          "quote": "동서발전, ESS 입찰 물량 672㎿ 확보…누적 용량 국내 1위 - 울산매일",
          "member_count": 3,
          "sample_articles": [
            {
              "n": 109,
              "title": "동서발전, ESS 입찰 물량 672㎿ 확보…누적 용량 국내 1위 - 울산매일 - 울산최초, 최고의 조간신문",
              "source_name": "'ESS 에너지저장'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE9GZE1XSjg4ZER4U25ESFFDYkd5Z3VjZjBaMGtmVGwtSENkR1liTm0wSmVxandEWUkwd0dkTm5wZjRyTm1yN24yblNRTmhfN0NQekJhOVFMWmEwcTVjVEhheXRmNEhYZm9iRFHSAW5BVV95cUxPOW0tbGpQbTRQbEhqOHYyN2VfeEhhb2JYT3hHWllVZC1zLS10OTRMZ2psMnNJRjhsR3E1TGdpSm1sajFPSm5CanN5S0VlV1BVMEVWUXB5M1VqUGxXeXVJWjZ4dlBHT2t0ZFZHRnIzdw?oc=5"
            },
            {
              "n": 110,
              "title": "동서발전, ESS 입찰 672MW 확보…국내 누적 용량 1위 - 디스커버리뉴스(DISCOVERYNEWS)",
              "source_name": "'ESS 에너지저장'",
              "link": "https://news.google.com/rss/articles/CBMickFVX3lxTE9hRXg2T1l2ZGVWcENyUmNXbHpQVWtGOGVRLWRwdEVJc0pZNmlleWt2bDZKN0cweS1zQ3BLSk5QZ25DM1FJNG0xSTgwWUJTTGhoT2JQS0tKX0NyYzdRc2Zxcnh3b19vUjBYMHVidkJzMDI1QQ?oc=5"
            },
            {
              "n": 113,
              "title": "동서발전, ESS 입찰서 7개 사업 672MW 확보…누적 용량 국내 1위 - 국제뉴스",
              "source_name": "'ESS 에너지저장'",
              "link": "https://news.google.com/rss/articles/CBMibkFVX3lxTE12NVh4LUNpZHNCcFFtOTFYSVhrbVpod244NFJrcS1LdWt5TXBObGkzMl84bktKdnROZVphX1ZlZ05vVU1xb2hLNEo5YmxVd1dEMHgzX1VXenNueTVJV3VkOGJRYlNrU09BZDlUUXNn?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-12",
          "rank_by_count": 12,
          "name": "중국서 수출금지 엔비디아 칩 발견",
          "easy": "중국의 데이터센터 시설에서 수출이 금지된 엔비디아의 최신 칩과 서버가 발견되었습니다. GPU 우회 반출 증거가 없다는 입장이었던 젠슨 황 최고경영자가 다시 한번 거센 시험대에 올랐다는 소식입니다.",
          "quote": "“GPU 우회반출 증거 없다”던 젠슨 황... 중국서 'GB300' 발견",
          "member_count": 3,
          "sample_articles": [
            {
              "n": 93,
              "title": "젠슨 황 '불륜 상대' 얽힌 中시설에…수출금지 엔비디아 칩이 왜? - 머니투데이 - 머니투데이",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE90bWx6Q3hlazNPVjEwNFV6c09ZVEUyc2V2WE1mdmozelNvVHZfUkRKTWl4OFVybnJ0cHd2RWlMUXo5UUdiVm9TZ25Vdkh2RG54dEhtMmx4b0tzcHd6SEE1SEt1Qy1lZjVF0gFuQVVfeXFMUGhuWkVsdzEyYXFTSy1Db054U1lCVmNJTTRULXk3OGtTeHltZ1lvNVFuSzVua1dpVkRDMHBiQmQ0M3owdlpydDk5RG05YU5ZTGFxNzFwOFV4TFdSOVhQeXRTZmhMM2pHeW1OdjY5Mnc?oc=5"
            },
            {
              "n": 186,
              "title": "中서 수출 금지 AI 칩과 서버 발견…복귀한 젠슨 황 또 ‘시험대’ - 조선일보",
              "source_name": "'젠슨황 발언'",
              "link": "https://news.google.com/rss/articles/CBMigwFBVV95cUxPQ2REczJMbHE2bjRDdllwRUhwTjRrR1YwdHViM0hTblVXM1BIY1VJZ1dkV2dtcm41VHhBbG1VelFBM1hrbGNwYkRpeUhETUNsSTRfbXhGUUU1bXhucDFDRFdGbTZGNW5HX0Z0N3I0c3FxMmlWSXl4TnpKSmcwczluaTB0aw?oc=5"
            },
            {
              "n": 191,
              "title": "\"GPU 우회반출 증거 없다\"던 젠슨 황... 중국서 'GB300' 발견 - 지디넷코리아",
              "source_name": "'젠슨황 발언'",
              "link": "https://news.google.com/rss/articles/CBMiVkFVX3lxTE1oTFl0UTRZbXpBTVZtNjVwYjk2d2VTLWh0RkpCMFVNYmRtby1UQUxPU0xYc0MxY3JYOG5iV21jY2pTUHh5MmtfcU9uOTlkWTFvOTJmV25n?oc=5"
            }
          ],
          "flags": [
            "분야로 묶였을 수 있음(제목끼리 거의 안 겹침)"
          ],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-13",
          "rank_by_count": 13,
          "name": "호주 LNG 수출 내수 할당법 통과",
          "easy": "호주가 LNG 수출 물량의 최대 20%를 국내에 의무 할당하는 법안을 통과시켰습니다. 에너지 안보를 강화하기 위한 조치이지만, 에너지업계에서는 반발 목소리도 나오고 있거든요.",
          "quote": "호주, LNG 수출 물량 최대 20% ‘내수 의무 할당법’ 통과… 에너지업계 반발",
          "member_count": 2,
          "sample_articles": [
            {
              "n": 130,
              "title": "호주, LNG 수출 물량 최대 20% ‘내수 의무 할당법’ 통과… 에너지업계 반발 - 글로벌이코노믹",
              "source_name": "'LNG 가격'",
              "link": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxQZlF6akNhcVhTSXRXMWJLRTk5b01EWDItcm0wSG9nTHhzLXBzSFRRLWwzQ3BGQzQ4SGEzVExacEFvTEhOTXNwZENzZVlzbm4tRkM5WTE3aXVZZmtMNW1xQ18xSWR0VHVSUF9sbklvUjRxdUZuUFM3OVA4V2xpei1YWjV5ME5CVTJU?oc=5"
            },
            {
              "n": 131,
              "title": "호주 LNG 수출물량 20% 국내 공급 의무화 - 호주 톱뉴스",
              "source_name": "'LNG 가격'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBOQkFNM2NQSnM0bzRoVng3TFlaZ29VbWhfOEJBYTNYc2ppZ24teVFTQWNnTTBFUXdrRGRObUZwX1FmU3ZtUTN4Zi1acTQ4a3F6Wkl0NDNLRFBwYnlsUjRaaUJxSnU3bXNEaWN2QTBFSXQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-14",
          "rank_by_count": 14,
          "name": "국민성장펀드 4.3조원 지원 승인",
          "easy": "국민성장펀드가 현대차그룹의 새만금 GPU 도입 사업과 두산·대한항공 등 첨단산업 육성 프로젝트에 총 4조3000억원의 자금을 공급하기로 했습니다. AI 팩토리 구축과 미래 모빌리티 지원에 속도가 붙을 것으로 보입니다.",
          "quote": "GPU·미래 모빌리티 지원…국민성장펀드 4.3조 승인",
          "member_count": 2,
          "sample_articles": [
            {
              "n": 2354,
              "title": "GPU·미래 모빌리티 지원…국민성장펀드 4.3조 승인",
              "source_name": "매일경제 경제",
              "link": "https://www.mk.co.kr/news/economy/12221097"
            },
            {
              "n": 2419,
              "title": "국민성장펀드, 현대차·두산·대한항공 등에 4.3조원 지원",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261128036900002"
            }
          ],
          "flags": [
            "예측 의심: AI 팩토리 구축과 미래 모빌리티 지원에 속도가 붙을 것으로 보입니다."
          ],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        }
      ],
      "single_articles": [
        {
          "id": "e261130-15",
          "rank_by_count": 15,
          "name": "자율운항선박 상용화 앞당긴다...해수부·KOMSA, 실증 지원 강화",
          "easy": "",
          "quote": "자율운항선박 상용화 앞당긴다...해수부·KOMSA, 실증 지원 강화",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1,
              "title": "자율운항선박 상용화 앞당긴다...해수부·KOMSA, 실증 지원 강화",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=375427"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-16",
          "rank_by_count": 16,
          "name": "공공기관 냉·난방 온도 기준 2도 완화…전력피크 영향은 제한적",
          "easy": "",
          "quote": "공공기관 냉·난방 온도 기준 2도 완화…전력피크 영향은 제한적",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2,
              "title": "공공기관 냉·난방 온도 기준 2도 완화…전력피크 영향은 제한적",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=375426"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-17",
          "rank_by_count": 17,
          "name": "마그네슘이 해저에 이산화탄소 가두는 속도 바꾼다!",
          "easy": "",
          "quote": "마그네슘이 해저에 이산화탄소 가두는 속도 바꾼다!",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 7,
              "title": "마그네슘이 해저에 이산화탄소 가두는 속도 바꾼다!",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=375417"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-18",
          "rank_by_count": 18,
          "name": "새울원자력본부, 겨울철 산불대응 합동훈련 시행",
          "easy": "",
          "quote": "새울원자력본부, 겨울철 산불대응 합동훈련 시행",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 10,
              "title": "새울원자력본부, 겨울철 산불대응 합동훈련 시행",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=375415"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-19",
          "rank_by_count": 19,
          "name": "고리원자력본부, 신고리2호기 방사능방재 합동훈련 실시",
          "easy": "",
          "quote": "고리원자력본부, 신고리2호기 방사능방재 합동훈련 실시",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 11,
              "title": "고리원자력본부, 신고리2호기 방사능방재 합동훈련 실시",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=375413"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-20",
          "rank_by_count": 20,
          "name": "월성원자력본부, 드론테러 공동대응 협의체 회의 개최 및 통합방위 유공자 감사장 수여",
          "easy": "",
          "quote": "월성원자력본부, 드론테러 공동대응 협의체 회의 개최 및 통합방위 유공자 감사장 수여",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 12,
              "title": "월성원자력본부, 드론테러 공동대응 협의체 회의 개최 및 통합방위 유공자 감사장 수여",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=375411"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-21",
          "rank_by_count": 21,
          "name": "전기적 잡음 최대 100배 줄인 차세대 2차원 반도체 소자 개발",
          "easy": "",
          "quote": "전기적 잡음 최대 100배 줄인 차세대 2차원 반도체 소자 개발",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 13,
              "title": "전기적 잡음 최대 100배 줄인 차세대 2차원 반도체 소자 개발",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=375410"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-22",
          "rank_by_count": 22,
          "name": "[2027 전망] ② ’돈 버는 AI’ 시험대…금융 경계령·美 301조 압박에 선 K-반도체",
          "easy": "",
          "quote": "[2027 전망] ② ’돈 버는 AI’ 시험대…금융 경계령·美 301조 압박에 선 K-반도체",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 28,
              "title": "[2027 전망] ② ’돈 버는 AI’ 시험대…금융 경계령·美 301조 압박에 선 K-반도체",
              "source_name": "인베스팅 주식",
              "link": "https://kr.investing.com/news/stock-market-news/article-2192321"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-23",
          "rank_by_count": 23,
          "name": "영국-EU 관계 재설정 합의, GDP에 미치는 영향은?",
          "easy": "",
          "quote": "영국-EU 관계 재설정 합의, GDP에 미치는 영향은?",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 29,
              "title": "영국-EU 관계 재설정 합의, GDP에 미치는 영향은?",
              "source_name": "인베스팅 주식",
              "link": "https://kr.investing.com/news/stock-market-news/article-2192312"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-24",
          "rank_by_count": 24,
          "name": "미국 블랙프라이데이 온라인 지출 11% 증가…131억 달러로 사상 최대",
          "easy": "",
          "quote": "미국 블랙프라이데이 온라인 지출 11% 증가…131억 달러로 사상 최대",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 31,
              "title": "미국 블랙프라이데이 온라인 지출 11% 증가…131억 달러로 사상 최대",
              "source_name": "인베스팅 주식",
              "link": "https://kr.investing.com/news/stock-market-news/article-2192306"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-25",
          "rank_by_count": 25,
          "name": "[2027 전망] ① 메모리 시장 갈림길…고점론 경계 속 삼전닉스 ’D램 독주’ 지속",
          "easy": "",
          "quote": "[2027 전망] ① 메모리 시장 갈림길…고점론 경계 속 삼전닉스 ’D램 독주’ 지속",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 32,
              "title": "[2027 전망] ① 메모리 시장 갈림길…고점론 경계 속 삼전닉스 ’D램 독주’ 지속",
              "source_name": "인베스팅 주식",
              "link": "https://kr.investing.com/news/stock-market-news/article-2192304"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-26",
          "rank_by_count": 26,
          "name": "AI 주도 상승세 꺾인 한국 증시, 2027년 전망 불투명",
          "easy": "",
          "quote": "AI 주도 상승세 꺾인 한국 증시, 2027년 전망 불투명",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 35,
              "title": "AI 주도 상승세 꺾인 한국 증시, 2027년 전망 불투명",
              "source_name": "인베스팅 주식",
              "link": "https://kr.investing.com/news/stock-market-news/article-2192296"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-27",
          "rank_by_count": 27,
          "name": "차규근 \"한전 개인정보 암호화에도 평문 유출…보안 점검해야\"",
          "easy": "",
          "quote": "차규근 \"한전 개인정보 암호화에도 평문 유출…보안 점검해야\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 62,
              "title": "차규근 \"한전 개인정보 암호화에도 평문 유출…보안 점검해야\" - 서울경제TV",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTFAteXVwZ3c5aGhVbHcyZFh4LWUwWmt3dXNPRm1pTGdNalZlZk9FUmhtTXdTRkNyb2QwSkRpbUZuZjA5M2p6aUI3bXN5SzB3R0txZ3Q4akhOeXM5bzJoeUpicDY4TEk?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-28",
          "rank_by_count": 28,
          "name": "영국 전력망 불균형의 경고…원전·전력망 통합이 해법",
          "easy": "",
          "quote": "영국 전력망 불균형의 경고…원전·전력망 통합이 해법",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 64,
              "title": "영국 전력망 불균형의 경고…원전·전력망 통합이 해법 - 에너지안전신문",
              "source_name": "'전력망 송전선'",
              "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE5uVjhTY0tKOGo5Uk9wNEZJMHVhOTV4MEo0MVhxUnNJZmsyUVdZU0gyOXloTHpGcXMyZFlWSkVIRnRneFpodUpMbU9qQ3dEbExaanVhaGFXLWVKTmptTjQ1NFlTeVc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-29",
          "rank_by_count": 29,
          "name": "영국 전력망 비용 하루 7300만 파운드 급증",
          "easy": "",
          "quote": "영국 전력망 비용 하루 7300만 파운드 급증",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 65,
              "title": "영국 전력망 비용 하루 7300만 파운드 급증 - 에너지안전신문",
              "source_name": "'전력망 송전선'",
              "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE1XY1BDMjl1WDdKRVdUbjFCeUpIVXVBbUE3UVVHUFFQQ2JsMnBJQ1NRM0ZJUWxkZXZ5alpEZWdrSS1RNm9OYjRUbnY3T1Q4a0s0aU5JaVlaTVlyUWhJbWpaT1l0T0s?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-30",
          "rank_by_count": 30,
          "name": "동나이성은 푸억타이 지역에 전력 공급을 보충합니다.",
          "easy": "",
          "quote": "동나이성은 푸억타이 지역에 전력 공급을 보충합니다.",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 66,
              "title": "동나이성은 푸억타이 지역에 전력 공급을 보충합니다. - Vietnam.vn",
              "source_name": "'전력망 송전선'",
              "link": "https://news.google.com/rss/articles/CBMiggFBVV95cUxQejBOdjJBaWRiUTYyd2dEc19SejRQeEhxWW9lazdMYzdCTk52bDlOZ2VmSHV3dGhneU91dnpwOTlETUhTdl9Ea2ExY2JGdkhnNzBudWFNY09vMFZ5bU84aEstcHpVamFZeXNaUVV4VkVTeUJnaFhYdmdnR3RoM1ViUTJ3?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-31",
          "rank_by_count": 31,
          "name": "디엔비엔: 고원지대와 국경 지역에 전력을 안정적으로 공급합니다.",
          "easy": "",
          "quote": "디엔비엔: 고원지대와 국경 지역에 전력을 안정적으로 공급합니다.",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 67,
              "title": "디엔비엔: 고원지대와 국경 지역에 전력을 안정적으로 공급합니다. - Vietnam.vn",
              "source_name": "'전력망 송전선'",
              "link": "https://news.google.com/rss/articles/CBMigwFBVV95cUxQXzhOa0FnNW44X1VBclpMbVN3ZWJBTUw2OVcxX0RSYjJETDFOWmtHa1FkRlZHdXlRYTVySnd0amtlQUs1ZHYxd1dzZHhMMXFLY1RtSzdEUVhESFFpZ2hndkEwaGRzVklfNzEyYVlpMmx0Zk5uQjM4dUtFMnBWc2VCZ2t5cw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-32",
          "rank_by_count": 32,
          "name": "PC 동나이는 2026년에 10번째 110kV 송전망 구축 프로젝트를 완료할 예정입니다.",
          "easy": "",
          "quote": "PC 동나이는 2026년에 10번째 110kV 송전망 구축 프로젝트를 완료할 예정입니다.",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 68,
              "title": "PC 동나이는 2026년에 10번째 110kV 송전망 구축 프로젝트를 완료할 예정입니다. - Vietnam.vn",
              "source_name": "'전력망 송전선'",
              "link": "https://news.google.com/rss/articles/CBMinwFBVV95cUxON3Q2Uncwck9KYXBhV2U3SUYzeERsWm5BejFXcWNoQ0w1Q2J5Ni1BbXdaeXNIS3ZraVVUMjZNQXBzYmxYLXRpYjN1eTRwYmZDWDJTanpaMEM1WGhfWVdzVXE0Vlo3aDNtSFZpMExuMkpEWFp0WlV3MGJQQnp1eXFTTDAybzlYN1pOMUQxZlBBNXJBcU9jNFp3NXctZFpRQUk?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-33",
          "rank_by_count": 33,
          "name": "[12차 전기본 의문점③] 누적된 전력계통 문제 어떻게 해결?",
          "easy": "",
          "quote": "[12차 전기본 의문점③] 누적된 전력계통 문제 어떻게 해결?",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 69,
              "title": "[12차 전기본 의문점③] 누적된 전력계통 문제 어떻게 해결? - 뉴스;트리",
              "source_name": "'전력망 송전선'",
              "link": "https://news.google.com/rss/articles/CBMiYkFVX3lxTE9raXdwd0tfdUE2dmNOZnhGcGh6YVd0Y3NCNU1HM1ROV2YzYVFWbFhHSG9Yd1o2MGE4VVVScFZrZkcxZFBicUlkZ19pTUg5VFFOeXpaZW9fdGFWdXFZLW5Idlhn?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-34",
          "rank_by_count": 34,
          "name": "발전소 및 수력 발전소 저수지의 안전을 확보하기 위한 사전 예방적 대응.",
          "easy": "",
          "quote": "발전소 및 수력 발전소 저수지의 안전을 확보하기 위한 사전 예방적 대응.",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 71,
              "title": "발전소 및 수력 발전소 저수지의 안전을 확보하기 위한 사전 예방적 대응. - Vietnam.vn",
              "source_name": "'전력망 송전선'",
              "link": "https://news.google.com/rss/articles/CBMikAFBVV95cUxPWnBsUjdPVktTRkFZZ09zN05ZLU5lYlJDWmhXdXB4NlZGUy1GVldkbWlrWUJyLVhzZHh5RHNoRGRfSDAyV3dQRjJyWlh1ZGVKNGsyNUx5b1FOdTlGV2JNMzVaRDBDVW5VaFQzMGNJeWkzZGJNY2lUTkptZ2E2RWx3RjZOQkwxTVkzQ2tsZU85SEQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-35",
          "rank_by_count": 35,
          "name": "충남 온양에 ‘최첨단 HBM 거점’ 확대… 2028년 가동 목표",
          "easy": "",
          "quote": "충남 온양에 ‘최첨단 HBM 거점’ 확대… 2028년 가동 목표",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 73,
              "title": "충남 온양에 ‘최첨단 HBM 거점’ 확대… 2028년 가동 목표 - 조선일보",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMijgFBVV95cUxNb19aX2tWVmo5TXJ4Wms0UzFUUS1ZQjlXYmRSTW15T2djMTQzVE5lYTlON1NJemhnem5oZ2dDYkNhZ0lBbDI3ckRJREF0alpPc3pNMHBBaW9kQjdTNzFLSWRYM2FKYXFpazRjQkRfa3ItcFpNNWRGVzZQN0RsSkpsWE1Zd3ZDU2RGbmNWN0xn?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-36",
          "rank_by_count": 36,
          "name": "[THE COMPASS] ‘HBM 대박ʼ 난 SK하이닉스, 다음 승부수가 낸드인 결정적 이유",
          "easy": "",
          "quote": "[THE COMPASS] ‘HBM 대박ʼ 난 SK하이닉스, 다음 승부수가 낸드인 결정적 이유",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 74,
              "title": "[THE COMPASS] ‘HBM 대박ʼ 난 SK하이닉스, 다음 승부수가 낸드인 결정적 이유 - 한국금융신문",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMifEFVX3lxTFBnOUNaX0tySEtSaDIwaGJHZWxwVnc0T05YczJsRTdKOWdmYmEwS2dSc3N3NHduSlFTV0lvY1ZTZmxJZXc5Xy1lMmxHVnc3T0h5N0lUXzl1MjZncXdicy03VzBmejhna1htcUFTZjRhT3dlRmRXcFhHNXRXXzg?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-37",
          "rank_by_count": 37,
          "name": "“HBM4 12개냐 8개냐”…AI칩 설계 갈리자 삼성·SK하닉 ‘맞춤형 메모리’ 승부수",
          "easy": "",
          "quote": "“HBM4 12개냐 8개냐”…AI칩 설계 갈리자 삼성·SK하닉 ‘맞춤형 메모리’ 승부수",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 75,
              "title": "“HBM4 12개냐 8개냐”…AI칩 설계 갈리자 삼성·SK하닉 ‘맞춤형 메모리’ 승부수 - 쿠키뉴스",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiY0FVX3lxTFBQQmctLTFaNlBhLXF5UUwyZnJoU1hqcHR5RkgtMFlSWDUwY2NlYmo4cGJDS1l2dkxzLTZwLVVsbHNBR3haRk03bDFQTlI5WHdvTXB0NDN3V19lYkVxc2doY1FpOA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-38",
          "rank_by_count": 38,
          "name": "中 화웨이의 허풍?…“글로벌 반도체 3사 기술 추월”",
          "easy": "",
          "quote": "中 화웨이의 허풍?…“글로벌 반도체 3사 기술 추월”",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 76,
              "title": "中 화웨이의 허풍?…“글로벌 반도체 3사 기술 추월” - 중소기업투데이",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTFBxeTdJT1BDZUg2aW1OY1FSZjk0OHFfSS14bUNDdHJTR1RFcHVldS1ybW5KMC1MNWlFaXRrdXlNLVZscm5nbUNabVNiTHo2alBYZUJYdmdXVVdFS1hqejJQbHdycUNjWW9CTnfSAWxBVV95cUxNRXZ1N0ExUWRrNFFPWVYtenNYSURONlh0ZTRRQzdGeUpCUnBkQUQ4Qlo0SERqVi1SUW05SmwtOUhIeGJrRnowZ2Z5bk1ZNmlwNjdyODh4Q0NFQzZhX0hfbGxXN2hSZTd4bUJrQWI?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-39",
          "rank_by_count": 39,
          "name": "나노엑스, HBM 프로브카드 상용화 임박…“마이크로 LED 초미세 검사 기술 앞세워”",
          "easy": "",
          "quote": "나노엑스, HBM 프로브카드 상용화 임박…“마이크로 LED 초미세 검사 기술 앞세워”",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 77,
              "title": "나노엑스, HBM 프로브카드 상용화 임박…“마이크로 LED 초미세 검사 기술 앞세워” - 전자신문",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE9od1FlY3U5NkZLVy00WmliT3BvN3JKYnZ5RTVSRkxNTW9vSmxERGtJX2hadlZ2WTFVNFA1bkJhTGwwQWx5T012YWREQUFacUNJdXlv?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-40",
          "rank_by_count": 40,
          "name": "[ZD브리핑] SK하이닉스·엔비디아 미래는?",
          "easy": "",
          "quote": "[ZD브리핑] SK하이닉스·엔비디아 미래는?",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 81,
              "title": "[ZD브리핑] SK하이닉스·엔비디아 미래는? - 지디넷코리아",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiVkFVX3lxTE5nQ190SzdvTlNyNGtfbFF6N01ZdlNvT1BCTS11TDBZYzNIVTM0VnVJejh3c253OEc0N3JzamhjSlRWdU53V2dmWlpGZHdJZFVnWXFGSjRR?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-41",
          "rank_by_count": 41,
          "name": "반도체 관세 리스크 재부상…삼성·SK 내년 셈법 '안갯속'",
          "easy": "",
          "quote": "반도체 관세 리스크 재부상…삼성·SK 내년 셈법 '안갯속'",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 89,
              "title": "반도체 관세 리스크 재부상…삼성·SK 내년 셈법 '안갯속' - 연합뉴스",
              "source_name": "'삼성전자 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE5rN0RxZmowZkRfTzhIVG5MR2VDTmVtdXNRVlljRGs5VmRPY1c4MERJV01qWWdPaUZvV3pTdFpFSWh5bW90UnN5aGFsWWZZWGVvTk1RNGZqWmx3X0HSAWBBVV95cUxQRmFOanJvWFo2UnljZHVib3BrV1VQWHplVVNKLXEyODFHOE0wWXd1OFdFU1JQQm5Yd2tvbUZNcHVCUkNqWWIxRTV6NlE5R2VwcllvZ3NxVDRVY0tobU9JOUg?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-42",
          "rank_by_count": 42,
          "name": "中 데이터센터에서 엔비디아 ‘블랙웰’ 발견",
          "easy": "",
          "quote": "中 데이터센터에서 엔비디아 ‘블랙웰’ 발견",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 94,
              "title": "中 데이터센터에서 엔비디아 ‘블랙웰’ 발견 - 조선일보",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMigwFBVV95cUxQN19EVjlCNk40dFktdVdtOExMYy1wUmhMWV9YMVJ6bk0zczdCM3k5OWwwc2ktaEE5dHl4NENpMHVVTWxtM0FDOUZURURxRk9XTlp3djdBejNWcXBVby1GaW9fcHNpbFNyT2QyUWZleGd0ZVFlakktX3lrd0pCNkNOcGFSZw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-43",
          "rank_by_count": 43,
          "name": "젠슨 황, 美 의회 대응 법률팀 확대…엔비디아도 별도 지원 검토",
          "easy": "",
          "quote": "젠슨 황, 美 의회 대응 법률팀 확대…엔비디아도 별도 지원 검토",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 95,
              "title": "젠슨 황, 美 의회 대응 법률팀 확대…엔비디아도 별도 지원 검토 - 글로벌이코노믹",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxPNHdOSmN3THFwWk1WZVRCTk9qR0JXOUNCYUFjVktXbU1tMXVrNkpYdUFnQTV6SDlEZDFsZmNjS09PcU1zOTR0UUNVX21kM0RYTGctOWxMRWRwdzNhbTFWRno2Z3FIS1pHYnFDUW1fVHgydXBLM3JvQ2t2bnJfYnl6TU1CNW01Y0J6?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-44",
          "rank_by_count": 44,
          "name": "'AI 천재' 아셴브레너의 새 예측...\"엔비디아 쇠퇴하고 앤트로픽 급성장\"",
          "easy": "",
          "quote": "'AI 천재' 아셴브레너의 새 예측...\"엔비디아 쇠퇴하고 앤트로픽 급성장\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 97,
              "title": "'AI 천재' 아셴브레너의 새 예측...\"엔비디아 쇠퇴하고 앤트로픽 급성장\" - AI타임스",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTFBqOG1NQVEtQ1otTGh1WjBRX0tVY0N0ajlvUG0tTlhMcDVtZHlSbmpIeEdOQ0V6eV9RLUdSblZsZkt1MlVYTW50MDFKRGozanJOMk9kOFdKV0dOM0RDZzMzbTVKcGlPLVQ2Wnc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-45",
          "rank_by_count": 45,
          "name": "’엔비디아 복귀’ 젠슨 황, GTC 기조발표에선 제외",
          "easy": "",
          "quote": "’엔비디아 복귀’ 젠슨 황, GTC 기조발표에선 제외",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 98,
              "title": "’엔비디아 복귀’ 젠슨 황, GTC 기조발표에선 제외 - 연합뉴스TV",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE9WaW41RXFCeUZUWTlBOU1kUWdXZVpzUEdWTS03N2VfSWhheDZmd1p4SWV1anFNVXoxdHhFR3BHakRZdkNJTkZDQXc1aE15eHVRLWZvVUw5THBtN2VMNVBvZzNsMGJvMXc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-46",
          "rank_by_count": 46,
          "name": "체코 원전, ‘삼성물산’ 참여 의향 확인…낙찰방식은 ‘현대건설’에 강점",
          "easy": "",
          "quote": "체코 원전, ‘삼성물산’ 참여 의향 확인…낙찰방식은 ‘현대건설’에 강점",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 102,
              "title": "체코 원전, ‘삼성물산’ 참여 의향 확인…낙찰방식은 ‘현대건설’에 강점 - 아시아투데이",
              "source_name": "'원전 수주 SMR'",
              "link": "https://news.google.com/rss/articles/CBMibkFVX3lxTE9zcmZGLXhFd1Yydlo1SlFOeUVDbFRWQXJJN3k1QkdpU0JjWUVpcy1Dci1KLUZJSTk4Y1g1cUZ0eUUtZ3c4TVdXaWFiR3ZqR2hNSVhZWUdPNGdUcjBqaGZ3Q19UQkYyTmI0aTZ3d3RB?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-47",
          "rank_by_count": 47,
          "name": "내년까지 북미 ESS 생산능력 70GWh 이상으로 확대",
          "easy": "",
          "quote": "내년까지 북미 ESS 생산능력 70GWh 이상으로 확대",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 106,
              "title": "내년까지 북미 ESS 생산능력 70GWh 이상으로 확대 - 조선일보",
              "source_name": "'ESS 에너지저장'",
              "link": "https://news.google.com/rss/articles/CBMijwFBVV95cUxPQ0ZCYlExd0NENFJRcGFEZThaeG5NVkUxRzM2TGxmX3ZDN3o5REdTc3V4ZWFES0xxSGNlRFZWcUxBNjJMNUNJQXh5LUpYa3VSSGJmUzloUFFiU3A4V0pYcHh4V3RaNjdoT0lfaDF0YnFxTzBKOUlNakp4dHZpWXNCamgtQ3VvRW9Pc3hUQlYycw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-48",
          "rank_by_count": 48,
          "name": "\"ESS는 가격만이 아니다\"…中 맞서는 K배터리 3사의 다른 해법",
          "easy": "",
          "quote": "\"ESS는 가격만이 아니다\"…中 맞서는 K배터리 3사의 다른 해법",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 107,
              "title": "\"ESS는 가격만이 아니다\"…中 맞서는 K배터리 3사의 다른 해법 - 글로벌이코노믹",
              "source_name": "'ESS 에너지저장'",
              "link": "https://news.google.com/rss/articles/CBMihgFBVV95cUxOdlQwOUJKbGNiVUhMNHpTclpTbHZHVm0xZHpyZlJMa1FIT0JzdTNvVzNiUGtPOWxUY0kwanQzZzZhdVpNcG5kOWdIcDhhNTIzRUUzc01tNG9oU0F1Mm04VEE2RE5JUmNNQ285VWcwQmc2TUd6Y0V0SlVKVTNRbzlPWFdsMEpMQQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-49",
          "rank_by_count": 49,
          "name": "아파트 옥상 태양광 전력 세대별로 공유…호주서 AI·ESS 연계 실증",
          "easy": "",
          "quote": "아파트 옥상 태양광 전력 세대별로 공유…호주서 AI·ESS 연계 실증",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 108,
              "title": "아파트 옥상 태양광 전력 세대별로 공유…호주서 AI·ESS 연계 실증 - AI타임스",
              "source_name": "'ESS 에너지저장'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE1xUjRpTE9ubS1neEI0Z2pOeU1WbnpUdHJVNHFDRVhvc21ZdFlHaGd3a2o4XzRaQ2RqS2FraUpuZDVCZUp2VGZ6cnh2SGRSMWZTcDktZGxBNk1Hbm5ENWk0ZFRHSEN0YjNzRkE?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-50",
          "rank_by_count": 50,
          "name": "AI 데이터센터 전력 안정화...전력망부터 서버 랙까지 에너지저장 통합",
          "easy": "",
          "quote": "AI 데이터센터 전력 안정화...전력망부터 서버 랙까지 에너지저장 통합",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 111,
              "title": "AI 데이터센터 전력 안정화...전력망부터 서버 랙까지 에너지저장 통합 - 지티티코리아",
              "source_name": "'ESS 에너지저장'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE4tb3RPcTFkSU5xTjVfSmlobGlUYmN1T3FvVFBLOWI2TXNQMHBkMlpYeWg5TFA3a2xQd2h5M0lkMVc4RURNRUpoLTdCM2dLVHYzUGVMNkFHR2Z1aWROaDRraGNyRkdSOHREM3c?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-51",
          "rank_by_count": 51,
          "name": "충남 논산에 대규모 ESS단지 구축",
          "easy": "",
          "quote": "충남 논산에 대규모 ESS단지 구축",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 112,
              "title": "충남 논산에 대규모 ESS단지 구축 - 금강일보",
              "source_name": "'ESS 에너지저장'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTFBoQ0pwMHpLQ2picWVIYk1RMmhzelQ1NE1IaUxxc2NYZU1abk9QTngyTG9rdWV6LTR0cmtOVEdoMlBPREczQzVQS0p2Nm1QWV9Dd1QwZ1dNVG5FNXYzb0EtbWhEdGtsOEQ3cFE?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-52",
          "rank_by_count": 52,
          "name": "인천지하철 전기요금 1년 새 42억 원 급증…운영비 부담 가중",
          "easy": "",
          "quote": "인천지하철 전기요금 1년 새 42억 원 급증…운영비 부담 가중",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 114,
              "title": "인천지하철 전기요금 1년 새 42억 원 급증…운영비 부담 가중 - 경기신문",
              "source_name": "'전기요금'",
              "link": "https://news.google.com/rss/articles/CBMiYkFVX3lxTFA4YW91bzhFRFQwUFFUVjJJbG5pSzQ4WXRrTDMySEpEYVkwV0hlQUdyeEVzZHZoLVlKTlJuMGdsQjRuOTc2NHByeTY1ZFhlZTVMaXljUXl6ckRsbmFMcWY4RnVB?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-53",
          "rank_by_count": 53,
          "name": "제주에서 한낮에 세탁기를 돌리면 전기요금이 반값 되는 날은",
          "easy": "",
          "quote": "제주에서 한낮에 세탁기를 돌리면 전기요금이 반값 되는 날은",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 115,
              "title": "제주에서 한낮에 세탁기를 돌리면 전기요금이 반값 되는 날은 - 사례뉴스",
              "source_name": "'전기요금'",
              "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTFByYnVtMHlGWDhXTGRsVlB4YVF3WnQ4alhzdHA0NGpPY2xDTTlyT184T3lTMm9Ia2NoY2VkdGN5NHJ6clY1QjBLdFNodHZqajhCUHdnUXZyTWoxN0x5dTRrRVhTdXJCSzd0Smow0gFvQVVfeXFMT3REa3BWRFd3WXRaSmhPNXdqcXJHVERPQ0JabHZGc1ZyQ25wN0Zib2dDblU0WXJWdHdKYVg4RDZwYjNVa2p3cHRFWEdQbXZlMmI3WDZzODJaRU0wSWVNaXpCbGU3Y0V6ekdmaE96Yl9F?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-54",
          "rank_by_count": 54,
          "name": "전력 생산 1위 충남 '요금 할인'은 적게…보완책 국회서 표류 [국회 문턱 못 넘는 충청 현안 ⑨]",
          "easy": "",
          "quote": "전력 생산 1위 충남 '요금 할인'은 적게…보완책 국회서 표류 [국회 문턱 못 넘는 충청 현안 ⑨]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 116,
              "title": "전력 생산 1위 충남 '요금 할인'은 적게…보완책 국회서 표류 [국회 문턱 못 넘는 충청 현안 ⑨] - 대전일보",
              "source_name": "'전기요금'",
              "link": "https://news.google.com/rss/articles/CBMic0FVX3lxTE44MXRCSmd0dTB5bE9NLVlCQ3RCNkNUc25DR2g5Y2VnR3RjN0dLN0ZJbnBPczE5YXJ2UUM2c0x1TkloZmJqdlRNd1FvNFR3a3FKdjBlQ2pIMTF3QlZ0VE02bzNNdXJaR2ZERjl1MmdsSHZPS2_SAXNBVV95cUxOODF0QkpndHUweWxPTS1ZQkN0QjZDVHNuQ0doOWNlZ0d0YzdHSzdGSW5wT3MxOWFydlFDNnNMdU5JaGZianZUTXdRbzRUd2txSnYwZUNqSDExd0JWdFRNNm8zTXVyWkdmREY5dTJnbEh2T0tv?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-55",
          "rank_by_count": 55,
          "name": "남는 전기 쓰면 전력량요금 반값… 제주 12월부터 '전기예보'",
          "easy": "",
          "quote": "남는 전기 쓰면 전력량요금 반값… 제주 12월부터 '전기예보'",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 117,
              "title": "남는 전기 쓰면 전력량요금 반값… 제주 12월부터 '전기예보' - 파이낸셜뉴스",
              "source_name": "'전기요금'",
              "link": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE11WGhHdFpWLVNPS0MzN0xHUzFDVTNGbXBmMVNGV09CT2xoNzREQ1JseWZ4Z2EySm5HcndLcVZCcGx5X1ZucmJFbzFqckkxQ0RWeG5JV2ZXQ2hhQQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-56",
          "rank_by_count": 56,
          "name": "대불산단 공장밖 600m서 전력 공급…국내 첫 직거래",
          "easy": "",
          "quote": "대불산단 공장밖 600m서 전력 공급…국내 첫 직거래",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 118,
              "title": "대불산단 공장밖 600m서 전력 공급…국내 첫 직거래 - 서울경제",
              "source_name": "'전기요금'",
              "link": "https://news.google.com/rss/articles/CBMiUkFVX3lxTFA4UVB4OHF1WEJscmxRRnhPU2twREd3NElYN1gtR1pCNEdfVGl4SjRqV3FJbVZPTWtPMDdaemtjcXZvMXQ5Uy1XR0x0S2JsQS15ZmfSAVNBVV95cUxPWXoxUFJjZm1xODlaaVB2UWFqWmRZb05XcUJybjV6ekN1anB0RmpwcVo1bkJzNXlDMU5UdWQtUUV2c20wdkJ6TXk4el9JbmZ5V2pjYw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-57",
          "rank_by_count": 57,
          "name": "북가주 전기요금 57% 인상 추진… 오리건주 190배 수준에 주민 반발 격화",
          "easy": "",
          "quote": "북가주 전기요금 57% 인상 추진… 오리건주 190배 수준에 주민 반발 격화",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 119,
              "title": "북가주 전기요금 57% 인상 추진… 오리건주 190배 수준에 주민 반발 격화 - Radio Seoul",
              "source_name": "'전기요금'",
              "link": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE45ajBEU0lFWjljczZPNTJJakR1LWpmQjUzRVlGTWlPNUI4OFRjODZFYnpHN1Vndm9hcDYwYXlLS1dOXzZpZ0RIR3d5NXhCMm1xVWptclFwQmhFZw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-58",
          "rank_by_count": 58,
          "name": "AI가 당기는 전력 청구서: 데이터센터 52GW 팽창이 바꾸는 가스 시장과 기후 계산",
          "easy": "",
          "quote": "AI가 당기는 전력 청구서: 데이터센터 52GW 팽창이 바꾸는 가스 시장과 기후 계산",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 121,
              "title": "AI가 당기는 전력 청구서: 데이터센터 52GW 팽창이 바꾸는 가스 시장과 기후 계산 - 한국공공정책신문",
              "source_name": "'전기요금'",
              "link": "https://news.google.com/rss/articles/CBMiQ0FVX3lxTFBuaXNFMTRydHZTSEJPdWFnempEc2lBNVY2ekJISE5sbVJXY3hRQzBrMUVoSWpCVTB6WDZJblp6TVV4eXc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-59",
          "rank_by_count": 59,
          "name": "스타트업의 혁신 기술 연결… 국내 AI 생태계 함께 키운다",
          "easy": "",
          "quote": "스타트업의 혁신 기술 연결… 국내 AI 생태계 함께 키운다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 122,
              "title": "스타트업의 혁신 기술 연결… 국내 AI 생태계 함께 키운다 - 조선일보",
              "source_name": "'데이터센터 전력'",
              "link": "https://news.google.com/rss/articles/CBMijwFBVV95cUxOeU5DVjVJSnhOZ1VoMldoSUJJdDI5QldXREFuaklWU01ZYkNOcEFYbDFDandNd0dmcC1QRjA0LTkyYjFuUmhteHp0OTh1OGQyQ1U1bnVYeEg0MEp2RVVXVlZPbWVFdy1RR1RvU3I1YklXTDF0RkpTOHdYN3Jpb2lOemVYSEFFelJHZzVvalFsTQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-60",
          "rank_by_count": 60,
          "name": "보령 2조원 AI 데이터센터 ‘사업부지 계약’…첨단산업 전환 첫발",
          "easy": "",
          "quote": "보령 2조원 AI 데이터센터 ‘사업부지 계약’…첨단산업 전환 첫발",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 124,
              "title": "보령 2조원 AI 데이터센터 ‘사업부지 계약’…첨단산업 전환 첫발 - 녹색경제신문",
              "source_name": "'데이터센터 전력'",
              "link": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9KT0gxcXBEV052LTY5dlphQWJxTHVHUVlOU2VaejJ1c0hTTFNPZlBrWUZrUmwwQnNSeHJpeVJHNmZMRWlRdFVQUlR3LWp2MWxRRjRmUjdPQjI0bFFBeVREWnl5eGJjREt5?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-61",
          "rank_by_count": 61,
          "name": "AI 데이터센터 전력 쟁탈전, 가스 발전 급팽창의 경고",
          "easy": "",
          "quote": "AI 데이터센터 전력 쟁탈전, 가스 발전 급팽창의 경고",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 126,
              "title": "AI 데이터센터 전력 쟁탈전, 가스 발전 급팽창의 경고 - 얼리어답터뉴스",
              "source_name": "'데이터센터 전력'",
              "link": "https://news.google.com/rss/articles/CBMiSkFVX3lxTFBObkllLVc2R29ZRmkxVDJYNmFBVkN1QmQ1V3p4cV82UEhXbUFDVHBwdUdoeXhjNW1pdmFlMWVkNGdtSnp5Q00yQjlR?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-62",
          "rank_by_count": 62,
          "name": "[기획] 세계 데이터센터 지도가 달라진다...통신망에서 전력·자본·경제안보로 이동",
          "easy": "",
          "quote": "[기획] 세계 데이터센터 지도가 달라진다...통신망에서 전력·자본·경제안보로 이동",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 128,
              "title": "[기획] 세계 데이터센터 지도가 달라진다...통신망에서 전력·자본·경제안보로 이동 - ESG경제",
              "source_name": "'데이터센터 전력'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBQQnZWYVduTGpoRzBKWW5McXRRSWpQaEtrc2lIUFRqeWw4alF6clFCcjZIamZoa29ULWNOLVpCOUYwcHVIMml0QWNHRWNXVEhjYi1SX3V6WUxZUnRlaVRIY2w5TFU4d0hSTy1IQw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-63",
          "rank_by_count": 63,
          "name": "통합 앞둔 발전공기업…1조원대 해외 LNG 투자 재검토론",
          "easy": "",
          "quote": "통합 앞둔 발전공기업…1조원대 해외 LNG 투자 재검토론",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 129,
              "title": "통합 앞둔 발전공기업…1조원대 해외 LNG 투자 재검토론 - 매일경제 마켓",
              "source_name": "'LNG 가격'",
              "link": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE9TWmM2b0dhYU1qZS1xbzUzdmVFRU1FcnNST1IxVlp2UUhSdHdLU0lLY0xKRzB2ZVRNWjZsM2czaHozbC1uZWUxM0g4d0pmdVNHUlE?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-64",
          "rank_by_count": 64,
          "name": "에너지 안보 패러다임 변화…화석연료 개발 공기업 키우는 게 답인가 [이원희의 기후兵法]",
          "easy": "",
          "quote": "에너지 안보 패러다임 변화…화석연료 개발 공기업 키우는 게 답인가 [이원희의 기후兵法]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 132,
              "title": "에너지 안보 패러다임 변화…화석연료 개발 공기업 키우는 게 답인가 [이원희의 기후兵法] - 기후에너지데이터뱅크",
              "source_name": "'LNG 가격'",
              "link": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE9yeEYtUkdMbEF3eFhEQVcxUlZjUE5ySy1MbWd6bHpscXhSeUNndHNWWWxtNHpadHBJR0RlXzdJbWttelRvYlByaVJwV24tcVBqMjBsUE1xN3JTekt0bmc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-65",
          "rank_by_count": 65,
          "name": "남부발전, 1천500억원 베트남 LNG 사업 현지사무소 철수 : 기업·산업",
          "easy": "",
          "quote": "남부발전, 1천500억원 베트남 LNG 사업 현지사무소 철수 : 기업·산업",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 136,
              "title": "남부발전, 1천500억원 베트남 LNG 사업 현지사무소 철수 : 기업·산업 - 재경일보",
              "source_name": "'LNG 가격'",
              "link": "https://news.google.com/rss/articles/CBMiS0FVX3lxTE5EeFZMUFpEaGFPTXpPY1U0MmZNbkJhdkZLajRiWXFsc0NWM3ZVRmVFQWdrWkNaUXhZVTUxd016VlNsbmFLZjFPQXIyNA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-66",
          "rank_by_count": 66,
          "name": "美 11월 신규 고용 8만5000명 전망…연준 금리 인상 변수",
          "easy": "",
          "quote": "美 11월 신규 고용 8만5000명 전망…연준 금리 인상 변수",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 144,
              "title": "美 11월 신규 고용 8만5000명 전망…연준 금리 인상 변수 - 글로벌이코노믹",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxPWm93X1pCa0J5SV9xZ3JMTzlpRnZxeWpKY25VSDlobE1iOFpZeU5VbF9YbURwUHFNV21NdWxjdGNXM01uYm1iQ09fcUYwb1ZZOW9OdHdHUGc4eS05Z3hhWnAtTnIxTWY2ckRjLWsxVzJidFJwb3UwS1dmaDFuWDFPcXk2aU5ncTlC?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-67",
          "rank_by_count": 67,
          "name": "미국 경제 ‘고성장·고물가’ 동시 압박…연준 금리 인상론 부상",
          "easy": "",
          "quote": "미국 경제 ‘고성장·고물가’ 동시 압박…연준 금리 인상론 부상",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 145,
              "title": "미국 경제 ‘고성장·고물가’ 동시 압박…연준 금리 인상론 부상 - 뉴스비전e",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBQZkNPWkxTNDRGVHVlWFB6VFZiNWlnMWNHbkFLbEdBRWhxOUhwdm5idG1zOGxlQ3Q0THlYbkNxS21wMFduOU9SMlFDYVhULTVvVFcwbV9hbDNtZmhyUDdPbllBTS1VVDg?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-68",
          "rank_by_count": 68,
          "name": "“금값 바닥은 금리 정점에”…유동성 회복이 반등 열쇠",
          "easy": "",
          "quote": "“금값 바닥은 금리 정점에”…유동성 회복이 반등 열쇠",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 146,
              "title": "“금값 바닥은 금리 정점에”…유동성 회복이 반등 열쇠 - 투데이신문",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMib0FVX3lxTE1oQldBT3BnRjNtUW9JUmdCZThBY1pDdkdKU2hyLWtPUUN1M3UxN2sxcWREaE9MN3Z5QzlvNnN6OVByLXh3SzlXUkFfMHJIc1lJcS00LU45MEx1WHdaNnZBYTFMaFhLOFk0VXR3SzZFWdIBb0FVX3lxTE1oQldBT3BnRjNtUW9JUmdCZThBY1pDdkdKU2hyLWtPUUN1M3UxN2sxcWREaE9MN3Z5QzlvNnN6OVByLXh3SzlXUkFfMHJIc1lJcS00LU45MEx1WHdaNnZBYTFMaFhLOFk0VXR3SzZFWQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-69",
          "rank_by_count": 69,
          "name": "[뉴욕증시-주간전망] 고용보고서와 젠슨 황의 입…반등 시험대 |",
          "easy": "뉴욕증시와 국내증시의 주간 전망을 살펴봤더니, 미국 11월 고용지표와 젠슨 황의 미국 의회 청문회 출석이 시장의 반등 시험대가 될 거라는 전망이 나왔는데요. 그게 뭔 소리냐면, 주요 경제지표와 인물의 발언이 앞으로의 증시 흐름에 큰 영향을 줄 수 있다는 말이에요.",
          "quote": "[뉴욕증시-주간전망] 고용보고서와 젠슨 황의 입…반등 시험대 |",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 147,
              "title": "[뉴욕증시-주간전망] 고용보고서와 젠슨 황의 입…반등 시험대 | - 연합인포맥스",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMidEFVX3lxTE1XQS0tRUk4T3kwX1N1M1p6YTBhWXRWaktKV3RXOWZyZXVJT1lrRFp1aXAzRF9aWVczWUgwMk9SZ1Q0UTdCbXBTVFlnTm1ublhUNEN3VlBQSm5kMGx6MUVtV1NJVzN1Vk1kc3dPdUQzd0ZZUVFf?oc=5"
            }
          ],
          "flags": [
            "쉬운 요약 = 고른 뒤 채움(합친 제목 기준)"
          ],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-70",
          "rank_by_count": 70,
          "name": "S&P 500, 연준 변수 속 저점 형성 기대",
          "easy": "",
          "quote": "S&P 500, 연준 변수 속 저점 형성 기대",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 150,
              "title": "S&P 500, 연준 변수 속 저점 형성 기대 - 데일리바이트(DAILY BYTE)",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMimAFBVV95cUxOeG04SmtsVGttMjRZUFdINEZ3YS1ESjN0VUh4QzNvWjR0U3VtRGU1SXh4RkJXZklDdlpnMU05WFR3U2lVNlV6TmVoVHRjOTFKcEZrQkNCYUhVUGlxd05ILWgzeC1RNlhCV1dSWVpuWWZ1QUJjTmh1UXQ2Qk1YVXk3V3VQTUJid2JEWTViN0VOc1hCT29TLWktSw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-71",
          "rank_by_count": 71,
          "name": "기준금리 연 3.25%로 인상, 내 대출이자는 언제 달라질까",
          "easy": "",
          "quote": "기준금리 연 3.25%로 인상, 내 대출이자는 언제 달라질까",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 155,
              "title": "기준금리 연 3.25%로 인상, 내 대출이자는 언제 달라질까 - 데일리환경",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE1qdm92QmQzNDNUTG91ZWxhLXpNMUo1Zi1RVW5vS2owV0RleGRoSEpvQk1EODJzc1FwS0ZjWmxDMHo4VEZORVlJSHR2b0tLbGtZUXE4Z20zRWxwXzBVa2c?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-72",
          "rank_by_count": 72,
          "name": "반도체는 호황, 서민은 한숨…두 얼굴의 대한민국 경제",
          "easy": "",
          "quote": "반도체는 호황, 서민은 한숨…두 얼굴의 대한민국 경제",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 158,
              "title": "반도체는 호황, 서민은 한숨…두 얼굴의 대한민국 경제 - 용인신문",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE5HTUdWUHVGZGdPZ0xIZGN6QkFQYTNkZ3pHZmFsbkZGZVRaRnY4bG9pc0M5UDdabko1SkZWX3RoZllSRzF2LTM0dTNBRGlzaXA4YVdpMjJtNFZmeTctZDNHYlFCdFg?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-73",
          "rank_by_count": 73,
          "name": "금융당국, 10년 고정금리 주담대 확대 추진…은행권 규제 완화 검토",
          "easy": "",
          "quote": "금융당국, 10년 고정금리 주담대 확대 추진…은행권 규제 완화 검토",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 159,
              "title": "금융당국, 10년 고정금리 주담대 확대 추진…은행권 규제 완화 검토 - 매일일보",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE04ZWFHdy1rbmtUdXo5ZmRYeUlteUdQNkFZQldYZDV1WEJ4WkpYT19WYzVscS11RHJXRlJKME9OUHNTMGVWM0t5LUNBSjFzaGJvX2ZkUEo4WEZFRnMwenhmN2Vra3M?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-74",
          "rank_by_count": 74,
          "name": "美 핵융합 삼중수소 연료 개발에 580만 달러",
          "easy": "",
          "quote": "美 핵융합 삼중수소 연료 개발에 580만 달러",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 160,
              "title": "美 핵융합 삼중수소 연료 개발에 580만 달러 - 에너지안전신문",
              "source_name": "'핵융합 초전도'",
              "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9NUk5HblFIaTJ5ZzE1dkN0QUpGRWduTF9oSXVMR1VPVDg4UmlRTkt3TU1fVmVYWDl5cFNPNGQxRzlORF9Ba0MzNHFucnhMTmVDT1E1aU1ZcW1XM2RVMEcwT1dZZ04?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-75",
          "rank_by_count": 75,
          "name": "[미래 에너지·테크] “AI가 핵융합 완성하고, 핵융합이 AI 떠받친다”… 이경수 의장이 그리는 ‘인공태양’ 상용화 시대",
          "easy": "",
          "quote": "[미래 에너지·테크] “AI가 핵융합 완성하고, 핵융합이 AI 떠받친다”… 이경수 의장이 그리는 ‘인공태양’ 상용화 시대",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 161,
              "title": "[미래 에너지·테크] “AI가 핵융합 완성하고, 핵융합이 AI 떠받친다”… 이경수 의장이 그리는 ‘인공태양’ 상용화 시대 - AI넷",
              "source_name": "'핵융합 초전도'",
              "link": "https://news.google.com/rss/articles/CBMiQkFVX3lxTE9HYl8xMDB0T0xWQ3I5QVRoRnB0SWZTaGJIRmdORWJORVJkbEpUUm9qVEFwYnJWb2JKRmZqRzN2cHRjZw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-76",
          "rank_by_count": 76,
          "name": "삼성전자, CES 2027서 첫 휴머노이드 로봇 공개 추진",
          "easy": "",
          "quote": "삼성전자, CES 2027서 첫 휴머노이드 로봇 공개 추진",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 162,
              "title": "삼성전자, CES 2027서 첫 휴머노이드 로봇 공개 추진 - 로봇신문",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE82U1hEQUhYQVZSLUtrV0FrSTVjQl9sdlEzNDFDS25tUHVIOGxlN2lqM3BPZWJVRmdCcHg4V0hMQ2daNEVJaF9SNUJRZGpYZ1Q1ZHY4N1BDbklwQU5QelJqM244NnVQOWRRdTRzbg?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-77",
          "rank_by_count": 77,
          "name": "[홍콩 특징주] 유비텍, 신형 휴머노이드 '워커 S3' 공개…자율 작업분배∙로봇끼리 협업",
          "easy": "",
          "quote": "[홍콩 특징주] 유비텍, 신형 휴머노이드 '워커 S3' 공개…자율 작업분배∙로봇끼리 협업",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 164,
              "title": "[홍콩 특징주] 유비텍, 신형 휴머노이드 '워커 S3' 공개…자율 작업분배∙로봇끼리 협업 - 뉴스핌",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE56aFVOV1NFRTVIS3Vuc3NzRnpRZUxRYzVDY1JHTXREaWhFSHl3Q1E0amQxY3gwYlk3ck9sQTJoU1ZjZHRlaDh2RjQ4REk4QlR1M3JMdlFlSXh3cm9S?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-78",
          "rank_by_count": 78,
          "name": "폰 조립하고, 차 부품 고르고, 세탁기 나르고…삼성·현대차·LG, 로봇의 첫 일터는 공장",
          "easy": "",
          "quote": "폰 조립하고, 차 부품 고르고, 세탁기 나르고…삼성·현대차·LG, 로봇의 첫 일터는 공장",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 165,
              "title": "폰 조립하고, 차 부품 고르고, 세탁기 나르고…삼성·현대차·LG, 로봇의 첫 일터는 공장 - 조선일보",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMigwFBVV95cUxQTVRVVjhJcnhaVmlwYkFWM3RyWGJhVnNQdnprQlQzak03YVZPcThNNjN2RjNfTVF0emZtRGFCTXhkMFpXNXRNTUlpTUlzMmhtemVpQ0xEenViUUMtb05QNXd4MWJTYkFpa0t3ZmVsbkR5MktXZmNvaHdnbmFSOWJhT2FVcw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-79",
          "rank_by_count": 79,
          "name": "유니트리, 사람 움직임 실시간 복제하는 휴머노이드 원격 제어 기술 공개",
          "easy": "",
          "quote": "유니트리, 사람 움직임 실시간 복제하는 휴머노이드 원격 제어 기술 공개",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 167,
              "title": "유니트리, 사람 움직임 실시간 복제하는 휴머노이드 원격 제어 기술 공개 - AI타임스",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE0zM2Ztd1NUSV9mSnJiTEw3YmM1UGlpYl8wR3lHRU04blhiZDFJcXZzRzluMkZVZFQxdGpWSk5CZXpCUVUxcUdTQXZHSjNqb0prNFdQNDlVRWZGOUpfY0N3OWxLUms1a0ZHa3c?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-80",
          "rank_by_count": 80,
          "name": "美 통합 제련소 건설 추진… 금속 회수 기술 전파",
          "easy": "",
          "quote": "美 통합 제련소 건설 추진… 금속 회수 기술 전파",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 169,
              "title": "美 통합 제련소 건설 추진… 금속 회수 기술 전파 - 조선일보",
              "source_name": "'배터리 소재'",
              "link": "https://news.google.com/rss/articles/CBMijwFBVV95cUxNTXM5eWgzTUpTQWM2bjNFcF9SY2lib1ZEN29OY2dUckpRUG1CcTNXYTFNNTZQRmc5QU1UdERZR2dzdElub19qUlpYaEt2M2hnNGNEd0h2X2VxVEZINmJvNGNUUlhHV3ZhSExqRkpkQll3V2l1U01EaHRZR3ozaHBtV2FXaHdxalBUQXotQkY1SQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-81",
          "rank_by_count": 81,
          "name": "유니온머티리얼(047400)｜희토류 대체 기대, 페라이트 적자와 상장 유지 조건",
          "easy": "",
          "quote": "유니온머티리얼(047400)｜희토류 대체 기대, 페라이트 적자와 상장 유지 조건",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 177,
              "title": "유니온머티리얼(047400)｜희토류 대체 기대, 페라이트 적자와 상장 유지 조건 - 네이버 프리미엄콘텐츠",
              "source_name": "'희토류 수출통제'",
              "link": "https://news.google.com/rss/articles/CBMiiwFBVV95cUxQblA3WU0wX0VoQk9EYW1iNmF1VmVfSjl0QlM2RHZKMUxMQTJaMUNlUnlCZko1bGtSYXlzcmd6ckRXTDl2WTl0a1V6b3VoOFRSS0FqUHNmbTlsLWR5NkdfNHFOZC1VMjZDWWRENTBRZkJUWUQxVzdUTUFZazlJb21leXFwOFlyWVNoSWFF?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-82",
          "rank_by_count": 82,
          "name": "“경영 전략인가, 가격 담합인가” 메모리 3사 'D램 담합' 집단소송 장기화, 핵심 산업재 반독점 규제 논의 확산 전망",
          "easy": "",
          "quote": "“경영 전략인가, 가격 담합인가” 메모리 3사 'D램 담합' 집단소송 장기화, 핵심 산업재 반독점 규제 논의 확산 전망",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 180,
              "title": "“경영 전략인가, 가격 담합인가” 메모리 3사 'D램 담합' 집단소송 장기화, 핵심 산업재 반독점 규제 논의 확산 전망 - The Economy Korea",
              "source_name": "'희토류 수출통제'",
              "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFBudE1ZNmRXZGtCb0xIcllxbXc1VE1FN0U4Ylp0b0JwR3NNdnVfb1FPaVZoWmdrS1M5RTEzSU1WUG8xNldBeXZDT3Z3VDh0eXhLVE9zYkJHRDk1eDA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-83",
          "rank_by_count": 83,
          "name": "미국과 중국은 인공지능 경쟁을 벌이고 있다.",
          "easy": "",
          "quote": "미국과 중국은 인공지능 경쟁을 벌이고 있다.",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 181,
              "title": "미국과 중국은 인공지능 경쟁을 벌이고 있다. - Vietnam.vn",
              "source_name": "'희토류 수출통제'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5IRVh2cGZQcEI5SHR1VHVlWmVvei1MWGdOeF9qX19QTjNsa19nVFZjNlhoeTdNSzJJemR5T2tkaTYteDEyaW5fN19pQnRuanBzZFlLdjc4bE5ldTVuMTcxWkQ3d2QyTUZhS3c?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-84",
          "rank_by_count": 84,
          "name": "[북극 패권 경쟁] 북극항로 화물 83%가 석유·가스, 아시아~유럽 교역로보다 러 에너지 수출 통로",
          "easy": "",
          "quote": "[북극 패권 경쟁] 북극항로 화물 83%가 석유·가스, 아시아~유럽 교역로보다 러 에너지 수출 통로",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 182,
              "title": "[북극 패권 경쟁] 북극항로 화물 83%가 석유·가스, 아시아~유럽 교역로보다 러 에너지 수출 통로 - The Economy Korea",
              "source_name": "'희토류 수출통제'",
              "link": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE5MVUF4ZGZ0M1hlcElUZzVjVlZ2MUdBbWo4eDcxRHFJNHBQVU9mTEl0dW5lNUZzNVo5czc5QW53aGlsOUJmTGN0b19XTWwxTjJQOUFnN0lRY1JVNlVqdFE?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-85",
          "rank_by_count": 85,
          "name": "[딥파이낸셜] 신흥국 서민 지갑 파고든 달러 스테이블코인, 디지털 위안화는 해외서 외면",
          "easy": "",
          "quote": "[딥파이낸셜] 신흥국 서민 지갑 파고든 달러 스테이블코인, 디지털 위안화는 해외서 외면",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 183,
              "title": "[딥파이낸셜] 신흥국 서민 지갑 파고든 달러 스테이블코인, 디지털 위안화는 해외서 외면 - The Economy Korea",
              "source_name": "'희토류 수출통제'",
              "link": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE4xdUlONjNaSUMxMHNVOEhxY1dWVHdLazFiejYzbjF3U0hwQzZtWmZhcUNvMnlCN1B3YTcxRVlrekhMQmF5Z1hnOVR0VVRmUGltVGZYd0JVWWJRTTAyZHc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-86",
          "rank_by_count": 86,
          "name": "[딥폴리시] ‘남이 얻으면 내가 잃는다’ 청년층 제로섬 인식, 포퓰리즘과 취업난이 맞물린 결과",
          "easy": "",
          "quote": "[딥폴리시] ‘남이 얻으면 내가 잃는다’ 청년층 제로섬 인식, 포퓰리즘과 취업난이 맞물린 결과",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 184,
              "title": "[딥폴리시] ‘남이 얻으면 내가 잃는다’ 청년층 제로섬 인식, 포퓰리즘과 취업난이 맞물린 결과 - The Economy Korea",
              "source_name": "'희토류 수출통제'",
              "link": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE1wNmhiMjc5c3ppTFRodElwSlQxTUNBVzdwdmFwd05FVGd3dHoxbWNEcUp1Qk9aV25UeXNNMlhXNUJxOFZrTGs3Xzl0WkY4R2lPQTR1MGlXQXg3M3Bod3c?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-87",
          "rank_by_count": 87,
          "name": "‘젠슨 황 소송’ 완전 분석…세기의 스캔들, 심판이 남았다 [뉴스AS]",
          "easy": "",
          "quote": "‘젠슨 황 소송’ 완전 분석…세기의 스캔들, 심판이 남았다 [뉴스AS]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 185,
              "title": "‘젠슨 황 소송’ 완전 분석…세기의 스캔들, 심판이 남았다 [뉴스AS] - 한겨레",
              "source_name": "'젠슨황 발언'",
              "link": "https://news.google.com/rss/articles/CBMib0FVX3lxTE10MUhlcmdkV1NhX01XR0ZxWXREYkJiVGJ1UWFaLUhTS1pwZVFlQW9XYnBwV1pjWDFYelFLRHk3UFpCdmFxRFk5WktvTzdHVVAxdW5xOWJBYkp6cWlaaE9jSlVQaDlDaGFING12NkJoUQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-88",
          "rank_by_count": 88,
          "name": "\"젠슨 황 美의회 청문회, 시장에 중대 시험대\"",
          "easy": "",
          "quote": "\"젠슨 황 美의회 청문회, 시장에 중대 시험대\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 187,
              "title": "\"젠슨 황 美의회 청문회, 시장에 중대 시험대\" - 비즈니스플러스",
              "source_name": "'젠슨황 발언'",
              "link": "https://news.google.com/rss/articles/CBMib0FVX3lxTFBWZXFqZkFnZnJsakdyY2ZGaExleTJZc0FiQjZQa21EbktKV1k3RlhsTDlTSjZTZTJ0TFdlRlNVemxiMGpnMzRMRlZFMkhldGlvZTNCU0gtM05LZlhWTHkweW9HVnNjQVNOZWFrMWhvUQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-89",
          "rank_by_count": 89,
          "name": "젠슨 황 끌어낸 엔비디아 법무총괄, 美의회서 '판도라 상자' 여나 > 시애틀 뉴스/핫이슈",
          "easy": "",
          "quote": "젠슨 황 끌어낸 엔비디아 법무총괄, 美의회서 '판도라 상자' 여나 > 시애틀 뉴스/핫이슈",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 188,
              "title": "젠슨 황 끌어낸 엔비디아 법무총괄, 美의회서 '판도라 상자' 여나 > 시애틀 뉴스/핫이슈 - SeattleN",
              "source_name": "'젠슨황 발언'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBibERWeGhYZ1hoazVneWZqQ2FkWVR2NS1xTkxFVzYxMGVWUW1iV090SXR1Mk9yRkhaUVJETUE4d0hERzMtR05GS1VMTmI2ZnJVMkt6WmJocXpPYTBQY1pOa09Xa0psM0RXUW9EMUE5bVM?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-90",
          "rank_by_count": 90,
          "name": "빅이벤트, 젠슨황 청문회 중요 : 다음주 국내증시, 미국증시 전망",
          "easy": "",
          "quote": "빅이벤트, 젠슨황 청문회 중요 : 다음주 국내증시, 미국증시 전망",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 189,
              "title": "빅이벤트, 젠슨황 청문회 중요 : 다음주 국내증시, 미국증시 전망 - 네이버 프리미엄콘텐츠",
              "source_name": "'젠슨황 발언'",
              "link": "https://news.google.com/rss/articles/CBMigwFBVV95cUxQZGVYUjhrMXp6bE5mS0NWTFAtUFBuOWMzblpqUlg1T19rX3RDWXAwVkQybGwzUGV4RW44eDhCcFNHTzRZWWNoMWlMSWRxTVhDSGxzT3FEd2lhSmRhc09XZWxSNWRQWS15d0hzUENFMDJNTkFJVFFoZWw3RmpOTldkWEI2aw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-91",
          "rank_by_count": 91,
          "name": "[글로벌 경제지표] 젠슨 황, 美 의회 청문회 출석…美 11월 고용지표도 주목",
          "easy": "",
          "quote": "[글로벌 경제지표] 젠슨 황, 美 의회 청문회 출석…美 11월 고용지표도 주목",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 190,
              "title": "[글로벌 경제지표] 젠슨 황, 美 의회 청문회 출석…美 11월 고용지표도 주목 - SBS Biz",
              "source_name": "'젠슨황 발언'",
              "link": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE1iemM1NTJpckxoRHdEeUllczN6Z3lKY1ozQURDa29nMVFpeExBckJ0Sl96U0ZJZ3IwSEZuQzFHcVBubnNHaWVITEt5U0c5UFhpb3BJ0gFYQVVfeXFMUEowUTBJTHFzbTA0V0Y2a1ZmbmVaVkZpcnRlS244UVRYSUFaazVFWmFkM1YyMzNaSFlHMWhCM29JWHI0OGhWZTVwXzB2YTlHaW5WS1RTaGs3ag?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-92",
          "rank_by_count": 92,
          "name": "[외환-주간] 젠슨 황에게 마이크를…美 고용 숫자는",
          "easy": "",
          "quote": "[외환-주간] 젠슨 황에게 마이크를…美 고용 숫자는",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 192,
              "title": "[외환-주간] 젠슨 황에게 마이크를…美 고용 숫자는 - 연합인포맥스",
              "source_name": "'젠슨황 발언'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTE1JOURpeV9PWW5lTEVZRE1xZmx6eTdjWlFmeWNFOElmX1JFQkVqSGdiMlQzbUpNQWhWRUxtc0tjaTVFT1o3S1NpNVo2RTNqMXBtNkNOSWZLVjQtUzZWMVdRSDhDN05keFFMekRrYjlUalc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-93",
          "rank_by_count": 93,
          "name": "\"이자 내고 생활비 빼면 51만원 남아\"…月600 버는 부부 '한숨'",
          "easy": "",
          "quote": "\"이자 내고 생활비 빼면 51만원 남아\"…月600 버는 부부 '한숨'",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2285,
              "title": "\"이자 내고 생활비 빼면 51만원 남아\"…月600 버는 부부 '한숨'",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112975067"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-94",
          "rank_by_count": 94,
          "name": "소스 300박스 주문하고 \"연락하지마\"…공정위 '지급명령'",
          "easy": "",
          "quote": "소스 300박스 주문하고 \"연락하지마\"…공정위 '지급명령'",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2286,
              "title": "소스 300박스 주문하고 \"연락하지마\"…공정위 '지급명령'",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112974817"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-95",
          "rank_by_count": 95,
          "name": "품질기준 엄격한 日…중국산 발 못붙인다",
          "easy": "",
          "quote": "품질기준 엄격한 日…중국산 발 못붙인다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2289,
              "title": "품질기준 엄격한 日…중국산 발 못붙인다",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112972901"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-96",
          "rank_by_count": 96,
          "name": "\"철강업 불황에…유통업체, 품질검증없이 수천t씩 들여와\"",
          "easy": "",
          "quote": "\"철강업 불황에…유통업체, 품질검증없이 수천t씩 들여와\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2290,
              "title": "\"철강업 불황에…유통업체, 품질검증없이 수천t씩 들여와\"",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112972921"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-97",
          "rank_by_count": 97,
          "name": "AI 전력戰 격화…가스터빈 지난달 美수출 6500만弗 찍었다",
          "easy": "",
          "quote": "AI 전력戰 격화…가스터빈 지난달 美수출 6500만弗 찍었다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2291,
              "title": "AI 전력戰 격화…가스터빈 지난달 美수출 6500만弗 찍었다",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112972701"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-98",
          "rank_by_count": 98,
          "name": "발전설비 시장 뛰어든 항공·선박 엔진 제조사",
          "easy": "",
          "quote": "발전설비 시장 뛰어든 항공·선박 엔진 제조사",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2293,
              "title": "발전설비 시장 뛰어든 항공·선박 엔진 제조사",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112972711"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-99",
          "rank_by_count": 99,
          "name": "고리 1호기 철거 본격화…1000조 원전 해체시장 조준",
          "easy": "",
          "quote": "고리 1호기 철거 본격화…1000조 원전 해체시장 조준",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2294,
              "title": "고리 1호기 철거 본격화…1000조 원전 해체시장 조준",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112972671"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-100",
          "rank_by_count": 100,
          "name": "반도체 호황에 더 번 돈 576조…기업 57%·정부 31%·가계 7% 돌아가",
          "easy": "",
          "quote": "반도체 호황에 더 번 돈 576조…기업 57%·정부 31%·가계 7% 돌아가",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2295,
              "title": "반도체 호황에 더 번 돈 576조…기업 57%·정부 31%·가계 7% 돌아가",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112972661"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-101",
          "rank_by_count": 101,
          "name": "EU '플러그인 하이브리드 규제' 2030년까지 미룬다",
          "easy": "",
          "quote": "EU '플러그인 하이브리드 규제' 2030년까지 미룬다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2296,
              "title": "EU '플러그인 하이브리드 규제' 2030년까지 미룬다",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112972371"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-102",
          "rank_by_count": 102,
          "name": "현대글로비스, 車 1만대 싣는 '세계 최대 운반선' 투입",
          "easy": "",
          "quote": "현대글로비스, 車 1만대 싣는 '세계 최대 운반선' 투입",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2300,
              "title": "현대글로비스, 車 1만대 싣는 '세계 최대 운반선' 투입",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112972561"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-103",
          "rank_by_count": 103,
          "name": "SK, 'K-AI 얼라이언스' 구상…100조 규모 AI생태계 구축",
          "easy": "",
          "quote": "SK, 'K-AI 얼라이언스' 구상…100조 규모 AI생태계 구축",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2301,
              "title": "SK, 'K-AI 얼라이언스' 구상…100조 규모 AI생태계 구축",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112972601"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-104",
          "rank_by_count": 104,
          "name": "세계 메모리 시장 1조달러 육박…1년새 4배로 급성장",
          "easy": "",
          "quote": "세계 메모리 시장 1조달러 육박…1년새 4배로 급성장",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2302,
              "title": "세계 메모리 시장 1조달러 육박…1년새 4배로 급성장",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112972571"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-105",
          "rank_by_count": 105,
          "name": "설마 했는데…'우리 아파트 짓는데 불량 중국산 썼다고?' 술렁",
          "easy": "",
          "quote": "설마 했는데…'우리 아파트 짓는데 불량 중국산 썼다고?' 술렁",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2306,
              "title": "설마 했는데…'우리 아파트 짓는데 불량 중국산 썼다고?' 술렁",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112972911"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-106",
          "rank_by_count": 106,
          "name": "규제 사각 틈타…中 '불량철강' 수입 급증",
          "easy": "",
          "quote": "규제 사각 틈타…中 '불량철강' 수입 급증",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2307,
              "title": "규제 사각 틈타…中 '불량철강' 수입 급증",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112973121"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-107",
          "rank_by_count": 107,
          "name": "\"증안펀드, 할 수 있는 건 다 해봐야\"",
          "easy": "",
          "quote": "\"증안펀드, 할 수 있는 건 다 해봐야\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2308,
              "title": "\"증안펀드, 할 수 있는 건 다 해봐야\"",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112972861"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-108",
          "rank_by_count": 108,
          "name": "흔들리는 증시…'안전자산' 달러·금으로 피신하라",
          "easy": "",
          "quote": "흔들리는 증시…'안전자산' 달러·금으로 피신하라",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2309,
              "title": "흔들리는 증시…'안전자산' 달러·금으로 피신하라",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112971911"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-109",
          "rank_by_count": 109,
          "name": "中 직구 해상 배송도 3일 시대…통관부터 문앞까지 '원스톱'",
          "easy": "",
          "quote": "中 직구 해상 배송도 3일 시대…통관부터 문앞까지 '원스톱'",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2311,
              "title": "中 직구 해상 배송도 3일 시대…통관부터 문앞까지 '원스톱'",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/202611274558i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-110",
          "rank_by_count": 110,
          "name": "한은, AI 확산 반영한 잠재성장률 공개",
          "easy": "",
          "quote": "한은, AI 확산 반영한 잠재성장률 공개",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2312,
              "title": "한은, AI 확산 반영한 잠재성장률 공개",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112971961"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-111",
          "rank_by_count": 111,
          "name": "캐시카우로 뜬 중압케이블…\"내년 美서만 2조 매출\"",
          "easy": "",
          "quote": "캐시카우로 뜬 중압케이블…\"내년 美서만 2조 매출\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2313,
              "title": "캐시카우로 뜬 중압케이블…\"내년 美서만 2조 매출\"",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112971851"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-112",
          "rank_by_count": 112,
          "name": "전선 수요 폭증하는 초대형 美 데이터센터",
          "easy": "",
          "quote": "전선 수요 폭증하는 초대형 美 데이터센터",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2314,
              "title": "전선 수요 폭증하는 초대형 美 데이터센터",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026112971881"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-113",
          "rank_by_count": 113,
          "name": "내 노후자금 어쩌나…\"국민연금, 석 달 만에 202조 날아갔다\"",
          "easy": "",
          "quote": "내 노후자금 어쩌나…\"국민연금, 석 달 만에 202조 날아갔다\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2315,
              "title": "내 노후자금 어쩌나…\"국민연금, 석 달 만에 202조 날아갔다\"",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026112974877"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-114",
          "rank_by_count": 114,
          "name": "\"삼전닉스 저평가, 메모리 안 끝나\" [한경 프리미엄9 TODAY]",
          "easy": "",
          "quote": "\"삼전닉스 저평가, 메모리 안 끝나\" [한경 프리미엄9 TODAY]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2318,
              "title": "\"삼전닉스 저평가, 메모리 안 끝나\" [한경 프리미엄9 TODAY]",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026112972821"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-115",
          "rank_by_count": 115,
          "name": "드보드 온도파이낸스 CEO \"토큰화, 금융자산 유통 방식 바꿀 것\"",
          "easy": "",
          "quote": "드보드 온도파이낸스 CEO \"토큰화, 금융자산 유통 방식 바꿀 것\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2319,
              "title": "드보드 온도파이낸스 CEO \"토큰화, 금융자산 유통 방식 바꿀 것\"",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026112972961"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-116",
          "rank_by_count": 116,
          "name": "코인과 다른 토큰증권, 자본시장법 적용",
          "easy": "",
          "quote": "코인과 다른 토큰증권, 자본시장법 적용",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2320,
              "title": "코인과 다른 토큰증권, 자본시장법 적용",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026112972971"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-117",
          "rank_by_count": 117,
          "name": "\"AI 순환금융 속 '숨은 부채' 경계…韓 중소형주는 저평가\"",
          "easy": "",
          "quote": "\"AI 순환금융 속 '숨은 부채' 경계…韓 중소형주는 저평가\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2321,
              "title": "\"AI 순환금융 속 '숨은 부채' 경계…韓 중소형주는 저평가\"",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026112972621"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-118",
          "rank_by_count": 118,
          "name": "주식·부동산 이어 채권까지…100원 단위로 24시간 거래 가능",
          "easy": "",
          "quote": "주식·부동산 이어 채권까지…100원 단위로 24시간 거래 가능",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2322,
              "title": "주식·부동산 이어 채권까지…100원 단위로 24시간 거래 가능",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026112972951"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-119",
          "rank_by_count": 119,
          "name": "토크노믹스 시대 개막…'회사채 토큰' 나온다",
          "easy": "",
          "quote": "토크노믹스 시대 개막…'회사채 토큰' 나온다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2323,
              "title": "토크노믹스 시대 개막…'회사채 토큰' 나온다",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026112973131"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-120",
          "rank_by_count": 120,
          "name": "환율·채권, 외국인 배당 역대급…환율 영향은",
          "easy": "",
          "quote": "환율·채권, 외국인 배당 역대급…환율 영향은",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2324,
              "title": "환율·채권, 외국인 배당 역대급…환율 영향은",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026112971981"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-121",
          "rank_by_count": 121,
          "name": "뉴욕·상하이 증시…美증시, 對중국 AI칩 규제가 변수",
          "easy": "",
          "quote": "뉴욕·상하이 증시…美증시, 對중국 AI칩 규제가 변수",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2325,
              "title": "뉴욕·상하이 증시…美증시, 對중국 AI칩 규제가 변수",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026112971971"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-122",
          "rank_by_count": 122,
          "name": "우주항공·바이오 '들썩'…코스닥150 ETF 뭉칫돈",
          "easy": "",
          "quote": "우주항공·바이오 '들썩'…코스닥150 ETF 뭉칫돈",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2326,
              "title": "우주항공·바이오 '들썩'…코스닥150 ETF 뭉칫돈",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026112972081"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-123",
          "rank_by_count": 123,
          "name": "1000원씩 회사채 쪼개 사고 24시간 거래…토큰증권이 바꿀 투자시장",
          "easy": "",
          "quote": "1000원씩 회사채 쪼개 사고 24시간 거래…토큰증권이 바꿀 투자시장",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2327,
              "title": "1000원씩 회사채 쪼개 사고 24시간 거래…토큰증권이 바꿀 투자시장",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202611168168i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-124",
          "rank_by_count": 124,
          "name": "반도체 호황의 역설…'천수답 경제'에 갇힌 한국",
          "easy": "",
          "quote": "반도체 호황의 역설…'천수답 경제'에 갇힌 한국",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2329,
              "title": "반도체 호황의 역설…'천수답 경제'에 갇힌 한국",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202611296660i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-125",
          "rank_by_count": 125,
          "name": "석 달 새 12조원 줄었다...증시 추락에 퇴직연금도 '비명'",
          "easy": "",
          "quote": "석 달 새 12조원 줄었다...증시 추락에 퇴직연금도 '비명'",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2330,
              "title": "석 달 새 12조원 줄었다...증시 추락에 퇴직연금도 '비명'",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202611274351i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-126",
          "rank_by_count": 126,
          "name": "항공사는 날고 빙그레는 녹았다…엇갈린 4분기 실적 전망치",
          "easy": "",
          "quote": "항공사는 날고 빙그레는 녹았다…엇갈린 4분기 실적 전망치",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2331,
              "title": "항공사는 날고 빙그레는 녹았다…엇갈린 4분기 실적 전망치",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202611296950i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-127",
          "rank_by_count": 127,
          "name": "'연금개미 픽' 바뀌었다...상반기엔 반도체, 하반기엔 대표지수",
          "easy": "",
          "quote": "'연금개미 픽' 바뀌었다...상반기엔 반도체, 하반기엔 대표지수",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2332,
              "title": "'연금개미 픽' 바뀌었다...상반기엔 반도체, 하반기엔 대표지수",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202611274027i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-128",
          "rank_by_count": 128,
          "name": "주거비 부담이 커지자…원룸·셋방 사는 가구 68만 늘었다",
          "easy": "",
          "quote": "주거비 부담이 커지자…원룸·셋방 사는 가구 68만 늘었다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2337,
              "title": "주거비 부담이 커지자…원룸·셋방 사는 가구 68만 늘었다",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202611286141i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-129",
          "rank_by_count": 129,
          "name": "\"부동산 팔아 선박 산다\"...약세장 속 급등한 해운주",
          "easy": "",
          "quote": "\"부동산 팔아 선박 산다\"...약세장 속 급등한 해운주",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2339,
              "title": "\"부동산 팔아 선박 산다\"...약세장 속 급등한 해운주",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202611296530i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-130",
          "rank_by_count": 130,
          "name": "PER 3배의 반도체… \"메모리 사이클은 더 가파르고 더 길다\" [2027년 대전망]",
          "easy": "",
          "quote": "PER 3배의 반도체… \"메모리 사이클은 더 가파르고 더 길다\" [2027년 대전망]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2343,
              "title": "PER 3배의 반도체… \"메모리 사이클은 더 가파르고 더 길다\" [2027년 대전망]",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202611274833i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-131",
          "rank_by_count": 131,
          "name": "\"집 살 돈까지 주식에\"…미국서 벌어진 사상 초유의 일",
          "easy": "",
          "quote": "\"집 살 돈까지 주식에\"…미국서 벌어진 사상 초유의 일",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2344,
              "title": "\"집 살 돈까지 주식에\"…미국서 벌어진 사상 초유의 일",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026112964527"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-132",
          "rank_by_count": 132,
          "name": "李대통령 \"자본시장委에 전권 부여 …'빈말' 안한다\"",
          "easy": "",
          "quote": "李대통령 \"자본시장委에 전권 부여 …'빈말' 안한다\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2347,
              "title": "李대통령 \"자본시장委에 전권 부여 …'빈말' 안한다\"",
              "source_name": "매일경제 경제",
              "link": "https://www.mk.co.kr/news/economy/12221115"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-133",
          "rank_by_count": 133,
          "name": "쇼핑·송금 새판 … 네카오 '원화 코인' 전쟁",
          "easy": "",
          "quote": "쇼핑·송금 새판 … 네카오 '원화 코인' 전쟁",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2348,
              "title": "쇼핑·송금 새판 … 네카오 '원화 코인' 전쟁",
              "source_name": "매일경제 경제",
              "link": "https://www.mk.co.kr/news/economy/12221103"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-134",
          "rank_by_count": 134,
          "name": "코스피 급락에 실적 직격탄… 저축銀 3분기 순익 70% 뚝",
          "easy": "",
          "quote": "코스피 급락에 실적 직격탄… 저축銀 3분기 순익 70% 뚝",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2353,
              "title": "코스피 급락에 실적 직격탄… 저축銀 3분기 순익 70% 뚝",
              "source_name": "매일경제 경제",
              "link": "https://www.mk.co.kr/news/economy/12221096"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-135",
          "rank_by_count": 135,
          "name": "“아프기라도 하면 바로 적자”…하위10% 여윳돈 5년만에 최대감소",
          "easy": "",
          "quote": "“아프기라도 하면 바로 적자”…하위10% 여윳돈 5년만에 최대감소",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2358,
              "title": "“아프기라도 하면 바로 적자”…하위10% 여윳돈 5년만에 최대감소",
              "source_name": "매일경제 경제",
              "link": "https://www.mk.co.kr/news/economy/12220966"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-136",
          "rank_by_count": 136,
          "name": "저축은행, 증시폭락에 분기 당기순익 72% 감소",
          "easy": "",
          "quote": "저축은행, 증시폭락에 분기 당기순익 72% 감소",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2360,
              "title": "저축은행, 증시폭락에 분기 당기순익 72% 감소",
              "source_name": "매일경제 경제",
              "link": "https://www.mk.co.kr/news/economy/12220909"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-137",
          "rank_by_count": 137,
          "name": "“후~ 한숨만 나와, 안그래도 살림살이 빡빡한데”…택시비·가스비·수도료 인상",
          "easy": "",
          "quote": "“후~ 한숨만 나와, 안그래도 살림살이 빡빡한데”…택시비·가스비·수도료 인상",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2364,
              "title": "“후~ 한숨만 나와, 안그래도 살림살이 빡빡한데”…택시비·가스비·수도료 인상",
              "source_name": "매일경제 경제",
              "link": "https://www.mk.co.kr/news/economy/12220831"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-138",
          "rank_by_count": 138,
          "name": "“잔소리 3만번쯤 했더니 밥값 하네요”...신입 행원처럼 혼났다는 카뱅 AI",
          "easy": "",
          "quote": "“잔소리 3만번쯤 했더니 밥값 하네요”...신입 행원처럼 혼났다는 카뱅 AI",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2366,
              "title": "“잔소리 3만번쯤 했더니 밥값 하네요”...신입 행원처럼 혼났다는 카뱅 AI",
              "source_name": "매일경제 경제",
              "link": "https://www.mk.co.kr/news/society/12220805"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-139",
          "rank_by_count": 139,
          "name": "“홍콩 ELS사태 이후 확 뒤집혔다”…증권사 점유율 60% 육박한 이 시장",
          "easy": "",
          "quote": "“홍콩 ELS사태 이후 확 뒤집혔다”…증권사 점유율 60% 육박한 이 시장",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2367,
              "title": "“홍콩 ELS사태 이후 확 뒤집혔다”…증권사 점유율 60% 육박한 이 시장",
              "source_name": "매일경제 경제",
              "link": "https://www.mk.co.kr/news/economy/12220801"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-140",
          "rank_by_count": 140,
          "name": "증안펀드 확충 힘실은 李대통령…“그 정도로 효과 있을지 모르겠다”",
          "easy": "",
          "quote": "증안펀드 확충 힘실은 李대통령…“그 정도로 효과 있을지 모르겠다”",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2375,
              "title": "증안펀드 확충 힘실은 李대통령…“그 정도로 효과 있을지 모르겠다”",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/politics/12221194"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-141",
          "rank_by_count": 141,
          "name": "[미국 주식 돋보기] AI비서 도입 확산에 … 美보안주 옥타 강세",
          "easy": "",
          "quote": "[미국 주식 돋보기] AI비서 도입 확산에 … 美보안주 옥타 강세",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2380,
              "title": "[미국 주식 돋보기] AI비서 도입 확산에 … 美보안주 옥타 강세",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12221084"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-142",
          "rank_by_count": 142,
          "name": "\"AI 승자독식 가속화 美시총서 톱10 비중 10년새 두배로 뛰어\"",
          "easy": "",
          "quote": "\"AI 승자독식 가속화 美시총서 톱10 비중 10년새 두배로 뛰어\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2381,
              "title": "\"AI 승자독식 가속화 美시총서 톱10 비중 10년새 두배로 뛰어\"",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12221082"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-143",
          "rank_by_count": 143,
          "name": "'마스가'에 취했던 조선업…눈높이 하향",
          "easy": "",
          "quote": "'마스가'에 취했던 조선업…눈높이 하향",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2382,
              "title": "'마스가'에 취했던 조선업…눈높이 하향",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12221083"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-144",
          "rank_by_count": 144,
          "name": "삼성바이오, 유증 2.7조 조달… 펩타이드 CDMO 본격 진출",
          "easy": "",
          "quote": "삼성바이오, 유증 2.7조 조달… 펩타이드 CDMO 본격 진출",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2384,
              "title": "삼성바이오, 유증 2.7조 조달… 펩타이드 CDMO 본격 진출",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12221048"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-145",
          "rank_by_count": 145,
          "name": "[단독] 韓 주총 분석해보니…블랙록 ‘기업편’ JP모건 ‘거수기’",
          "easy": "",
          "quote": "[단독] 韓 주총 분석해보니…블랙록 ‘기업편’ JP모건 ‘거수기’",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2385,
              "title": "[단독] 韓 주총 분석해보니…블랙록 ‘기업편’ JP모건 ‘거수기’",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12220892"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-146",
          "rank_by_count": 146,
          "name": "12월 미국 FOMC, 금리 인상만 보면 놓친다 [매플 인뎁스]",
          "easy": "",
          "quote": "12월 미국 FOMC, 금리 인상만 보면 놓친다 [매플 인뎁스]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2387,
              "title": "12월 미국 FOMC, 금리 인상만 보면 놓친다 [매플 인뎁스]",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12220886"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-147",
          "rank_by_count": 147,
          "name": "미래에셋, '회사채 토큰증권' 내년 2월 발행…토큰증권 본격화하나",
          "easy": "",
          "quote": "미래에셋, '회사채 토큰증권' 내년 2월 발행…토큰증권 본격화하나",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2403,
              "title": "미래에셋, '회사채 토큰증권' 내년 2월 발행…토큰증권 본격화하나",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261129054300008"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-148",
          "rank_by_count": 148,
          "name": "[속보] 李대통령 \"핵심지 부동산 놀랄정도 떨어져…전월세 장기적 안정\"",
          "easy": "",
          "quote": "[속보] 李대통령 \"핵심지 부동산 놀랄정도 떨어져…전월세 장기적 안정\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2405,
              "title": "[속보] 李대통령 \"핵심지 부동산 놀랄정도 떨어져…전월세 장기적 안정\"",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261129041400001"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-149",
          "rank_by_count": 149,
          "name": "美은행당국, 유나이티드 피델리티은행 폐쇄…2년여만에 최대규모",
          "easy": "",
          "quote": "美은행당국, 유나이티드 피델리티은행 폐쇄…2년여만에 최대규모",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2406,
              "title": "美은행당국, 유나이티드 피델리티은행 폐쇄…2년여만에 최대규모",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261129038100009"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-150",
          "rank_by_count": 150,
          "name": "건설매출 작년 7.3% 감소…매출채권 회수기간 5년째 증가",
          "easy": "",
          "quote": "건설매출 작년 7.3% 감소…매출채권 회수기간 5년째 증가",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2408,
              "title": "건설매출 작년 7.3% 감소…매출채권 회수기간 5년째 증가",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261129033500003"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-151",
          "rank_by_count": 151,
          "name": "직장갑질119 \"일터기본법, 노동법 체계 맞지 않고 근간 흔들어\"",
          "easy": "",
          "quote": "직장갑질119 \"일터기본법, 노동법 체계 맞지 않고 근간 흔들어\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2412,
              "title": "직장갑질119 \"일터기본법, 노동법 체계 맞지 않고 근간 흔들어\"",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261129028600004"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-152",
          "rank_by_count": 152,
          "name": "임금체불 대지급금 안 갚은 사업주 2천574명 신용제재",
          "easy": "",
          "quote": "임금체불 대지급금 안 갚은 사업주 2천574명 신용제재",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2415,
              "title": "임금체불 대지급금 안 갚은 사업주 2천574명 신용제재",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261128038900530"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-153",
          "rank_by_count": 153,
          "name": "초심야 근로자 '추가 휴식' 권고…새벽배송 규제 신호탄 되나",
          "easy": "",
          "quote": "초심야 근로자 '추가 휴식' 권고…새벽배송 규제 신호탄 되나",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2416,
              "title": "초심야 근로자 '추가 휴식' 권고…새벽배송 규제 신호탄 되나",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261128037900530"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-154",
          "rank_by_count": 154,
          "name": "12월 중소기업 경기전망지수 79.8…석 달 연속 하락세",
          "easy": "",
          "quote": "12월 중소기업 경기전망지수 79.8…석 달 연속 하락세",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2420,
              "title": "12월 중소기업 경기전망지수 79.8…석 달 연속 하락세",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261127153100030"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-155",
          "rank_by_count": 155,
          "name": "한은 \"반도체 호황이 더한 576조원…내년부터 내수 뒷받침\"",
          "easy": "",
          "quote": "한은 \"반도체 호황이 더한 576조원…내년부터 내수 뒷받침\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2422,
              "title": "한은 \"반도체 호황이 더한 576조원…내년부터 내수 뒷받침\"",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261127144900002"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-156",
          "rank_by_count": 156,
          "name": "증시 변동성 확대에…금감원, 국내주식 ELS 손실위험 집중점검",
          "easy": "",
          "quote": "증시 변동성 확대에…금감원, 국내주식 ELS 손실위험 집중점검",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2423,
              "title": "증시 변동성 확대에…금감원, 국내주식 ELS 손실위험 집중점검",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261128053700002"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-157",
          "rank_by_count": 157,
          "name": "금감원, 금융상품 설계 단계부터 소비자 보호 강화",
          "easy": "",
          "quote": "금감원, 금융상품 설계 단계부터 소비자 보호 강화",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2424,
              "title": "금감원, 금융상품 설계 단계부터 소비자 보호 강화",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261129001600002"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-158",
          "rank_by_count": 158,
          "name": "AMRO, 내달 10일까지 연례협의…한국 경제동향 점검",
          "easy": "",
          "quote": "AMRO, 내달 10일까지 연례협의…한국 경제동향 점검",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2425,
              "title": "AMRO, 내달 10일까지 연례협의…한국 경제동향 점검",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261129021900002"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-159",
          "rank_by_count": 159,
          "name": "경총 \"민주당 정년연장 특위안, 8년 아닌 4년 만에 65세 정년\"",
          "easy": "",
          "quote": "경총 \"민주당 정년연장 특위안, 8년 아닌 4년 만에 65세 정년\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2427,
              "title": "경총 \"민주당 정년연장 특위안, 8년 아닌 4년 만에 65세 정년\"",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261129023600003"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-160",
          "rank_by_count": 160,
          "name": "서울시 주거비 지원에…소득 30% 넘게 쓰는 출산가구 40% 감소",
          "easy": "",
          "quote": "서울시 주거비 지원에…소득 30% 넘게 쓰는 출산가구 40% 감소",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2430,
              "title": "서울시 주거비 지원에…소득 30% 넘게 쓰는 출산가구 40% 감소",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261127143100004"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-161",
          "rank_by_count": 161,
          "name": "서울 신길음1구역, 지하철 연결통로 설치 않기로…주택공급 탄력",
          "easy": "",
          "quote": "서울 신길음1구역, 지하철 연결통로 설치 않기로…주택공급 탄력",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2431,
              "title": "서울 신길음1구역, 지하철 연결통로 설치 않기로…주택공급 탄력",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261127151000004"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-162",
          "rank_by_count": 162,
          "name": "가상자산 거래계정 1천만 시대…\"공정 유지 속 세계 경쟁력도\"",
          "easy": "",
          "quote": "가상자산 거래계정 1천만 시대…\"공정 유지 속 세계 경쟁력도\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2435,
              "title": "가상자산 거래계정 1천만 시대…\"공정 유지 속 세계 경쟁력도\"",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261128034200017"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-163",
          "rank_by_count": 163,
          "name": "[뉴욕증시-주간전망] 고용보고서와 젠슨 황의 입…반등 시험대",
          "easy": "",
          "quote": "[뉴욕증시-주간전망] 고용보고서와 젠슨 황의 입…반등 시험대",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2436,
              "title": "[뉴욕증시-주간전망] 고용보고서와 젠슨 황의 입…반등 시험대",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261129007400009"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-164",
          "rank_by_count": 164,
          "name": "디지털자산기본법 첫발부터 난항…거래소 지분 제한 쟁점",
          "easy": "",
          "quote": "디지털자산기본법 첫발부터 난항…거래소 지분 제한 쟁점",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2437,
              "title": "디지털자산기본법 첫발부터 난항…거래소 지분 제한 쟁점",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261128050500002"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-165",
          "rank_by_count": 165,
          "name": "\"최고가격제 없었으면 11월 휘발유 1천700원대…출구전략 필요\"",
          "easy": "",
          "quote": "\"최고가격제 없었으면 11월 휘발유 1천700원대…출구전략 필요\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2440,
              "title": "\"최고가격제 없었으면 11월 휘발유 1천700원대…출구전략 필요\"",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261127132400003"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-166",
          "rank_by_count": 166,
          "name": "삼전닉스 주춤하자 중소형주 '선전'…헬스케어·소비재 수익률↑",
          "easy": "",
          "quote": "삼전닉스 주춤하자 중소형주 '선전'…헬스케어·소비재 수익률↑",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2441,
              "title": "삼전닉스 주춤하자 중소형주 '선전'…헬스케어·소비재 수익률↑",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261128021300008"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-167",
          "rank_by_count": 167,
          "name": "금리부담에도 다시 후순위채 찍는 보험사…연말 자본확충 잰걸음",
          "easy": "",
          "quote": "금리부담에도 다시 후순위채 찍는 보험사…연말 자본확충 잰걸음",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2442,
              "title": "금리부담에도 다시 후순위채 찍는 보험사…연말 자본확충 잰걸음",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261128031000008"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-168",
          "rank_by_count": 168,
          "name": "증안펀드 가동 논의에 채권시장도 촉각…추가 출자 규모가 변수",
          "easy": "",
          "quote": "증안펀드 가동 논의에 채권시장도 촉각…추가 출자 규모가 변수",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2443,
              "title": "증안펀드 가동 논의에 채권시장도 촉각…추가 출자 규모가 변수",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261128018400008"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-169",
          "rank_by_count": 169,
          "name": "10조원대 증안펀드 가동 채비…공매도 금지엔 당국 난색",
          "easy": "",
          "quote": "10조원대 증안펀드 가동 채비…공매도 금지엔 당국 난색",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2449,
              "title": "10조원대 증안펀드 가동 채비…공매도 금지엔 당국 난색",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261128040600002"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-170",
          "rank_by_count": 170,
          "name": "GPT-6 models demonstrate intrinsic protein-design capabilities",
          "easy": "",
          "quote": "GPT-6 models demonstrate intrinsic protein-design capabilities",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2483,
              "title": "GPT-6 models demonstrate intrinsic protein-design capabilities",
              "source_name": "OpenAI 공식 뉴스",
              "link": "https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-171",
          "rank_by_count": 171,
          "name": "Searching for distant planets with Astra",
          "easy": "",
          "quote": "Searching for distant planets with Astra",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2484,
              "title": "Searching for distant planets with Astra",
              "source_name": "OpenAI 공식 뉴스",
              "link": "https://openai.com/index/searching-for-distant-planets-with-astra"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-172",
          "rank_by_count": 172,
          "name": "How Intentful uses dots to make more time for growth",
          "easy": "",
          "quote": "How Intentful uses dots to make more time for growth",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2485,
              "title": "How Intentful uses dots to make more time for growth",
              "source_name": "OpenAI 공식 뉴스",
              "link": "https://openai.com/business/customer-stories/intentful-dots"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-173",
          "rank_by_count": 173,
          "name": "How iFood scales coding agents across 15,000 repositories",
          "easy": "",
          "quote": "How iFood scales coding agents across 15,000 repositories",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2486,
              "title": "How iFood scales coding agents across 15,000 repositories",
              "source_name": "OpenAI 공식 뉴스",
              "link": "https://openai.com/business/customer-stories/ifood"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-174",
          "rank_by_count": 174,
          "name": "Clay helps sales teams win with Codex and ChatGPT",
          "easy": "",
          "quote": "Clay helps sales teams win with Codex and ChatGPT",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2487,
              "title": "Clay helps sales teams win with Codex and ChatGPT",
              "source_name": "OpenAI 공식 뉴스",
              "link": "https://openai.com/business/customer-stories/clay-plugins-openai"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-175",
          "rank_by_count": 175,
          "name": "OpenAI and Cisco introduce Shirudo",
          "easy": "",
          "quote": "OpenAI and Cisco introduce Shirudo",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2488,
              "title": "OpenAI and Cisco introduce Shirudo",
              "source_name": "OpenAI 공식 뉴스",
              "link": "https://openai.com/index/introducing-shirudo"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-176",
          "rank_by_count": 176,
          "name": "Connected intelligence for in-house legal",
          "easy": "",
          "quote": "Connected intelligence for in-house legal",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2489,
              "title": "Connected intelligence for in-house legal",
              "source_name": "OpenAI 공식 뉴스",
              "link": "https://openai.com/business/learn/connected-intelligence-for-in-house-legal"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-177",
          "rank_by_count": 177,
          "name": "Richpanel helps companies automate 50% of support in 30 days",
          "easy": "",
          "quote": "Richpanel helps companies automate 50% of support in 30 days",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2490,
              "title": "Richpanel helps companies automate 50% of support in 30 days",
              "source_name": "OpenAI 공식 뉴스",
              "link": "https://openai.com/business/customer-stories/richpanel-ai-customer-support"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-178",
          "rank_by_count": 178,
          "name": "Perplexity and Intelligence",
          "easy": "",
          "quote": "Perplexity and Intelligence",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2491,
              "title": "Perplexity and Intelligence",
              "source_name": "OpenAI 공식 뉴스",
              "link": "https://openai.com/index/perplexity-and-intelligence"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-179",
          "rank_by_count": 179,
          "name": "Combatting adversarial distillation",
          "easy": "",
          "quote": "Combatting adversarial distillation",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2492,
              "title": "Combatting adversarial distillation",
              "source_name": "OpenAI 공식 뉴스",
              "link": "https://openai.com/index/combatting-adversarial-distillation"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-180",
          "rank_by_count": 180,
          "name": "From spectrum to structure: Identifying molecules with Mass Spec Skills for Google Antigravity",
          "easy": "",
          "quote": "From spectrum to structure: Identifying molecules with Mass Spec Skills for Google Antigravity",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2493,
              "title": "From spectrum to structure: Identifying molecules with Mass Spec Skills for Google Antigravity",
              "source_name": "Google DeepMind 블로그",
              "link": "https://deepmind.google/blog/interpreting-mass-spectra-with-google-antigravity/"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-181",
          "rank_by_count": 181,
          "name": "Finding faster quantum algorithms with agents and formal verification",
          "easy": "",
          "quote": "Finding faster quantum algorithms with agents and formal verification",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2494,
              "title": "Finding faster quantum algorithms with agents and formal verification",
              "source_name": "Google DeepMind 블로그",
              "link": "https://deepmind.google/blog/finding-faster-quantum-algorithms-with-agents-and-formal-verification/"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-182",
          "rank_by_count": 182,
          "name": "Introducing Gemini 4 Neon",
          "easy": "",
          "quote": "Introducing Gemini 4 Neon",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2495,
              "title": "Introducing Gemini 4 Neon",
              "source_name": "Google DeepMind 블로그",
              "link": "https://deepmind.google/blog/introducing-gemini-4-neon/"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-183",
          "rank_by_count": 183,
          "name": "Genie 4 is now available",
          "easy": "",
          "quote": "Genie 4 is now available",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2496,
              "title": "Genie 4 is now available",
              "source_name": "Google DeepMind 블로그",
              "link": "https://deepmind.google/blog/genie-4-is-now-available/"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-184",
          "rank_by_count": 184,
          "name": "Introducing Gemini 4 Hydrogen",
          "easy": "",
          "quote": "Introducing Gemini 4 Hydrogen",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2497,
              "title": "Introducing Gemini 4 Hydrogen",
              "source_name": "Google DeepMind 블로그",
              "link": "https://deepmind.google/blog/introducing-gemini-4-hydrogen/"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-185",
          "rank_by_count": 185,
          "name": "AlphaGenome 2: Deciphering how cells read DNA to better understand disease",
          "easy": "",
          "quote": "AlphaGenome 2: Deciphering how cells read DNA to better understand disease",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2498,
              "title": "AlphaGenome 2: Deciphering how cells read DNA to better understand disease",
              "source_name": "Google DeepMind 블로그",
              "link": "https://deepmind.google/blog/alphagenome-2-deciphering-how-cells-read-dna-to-better-understand-disease/"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-186",
          "rank_by_count": 186,
          "name": "Gemini 4 Carbon is now available",
          "easy": "",
          "quote": "Gemini 4 Carbon is now available",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2499,
              "title": "Gemini 4 Carbon is now available",
              "source_name": "Google DeepMind 블로그",
              "link": "https://deepmind.google/blog/gemini-4-carbon-is-now-available/"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-187",
          "rank_by_count": 187,
          "name": "Introducing AlphaProof Code: a breakthrough in verifying complex software at depth",
          "easy": "",
          "quote": "Introducing AlphaProof Code: a breakthrough in verifying complex software at depth",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2500,
              "title": "Introducing AlphaProof Code: a breakthrough in verifying complex software at depth",
              "source_name": "Google DeepMind 블로그",
              "link": "https://deepmind.google/blog/introducing-alphaproof-code/"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-188",
          "rank_by_count": 188,
          "name": "Opening the datasets behind our AI weather models",
          "easy": "",
          "quote": "Opening the datasets behind our AI weather models",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2501,
              "title": "Opening the datasets behind our AI weather models",
              "source_name": "Google DeepMind 블로그",
              "link": "https://deepmind.google/blog/opening-the-datasets-behind-our-ai-weather-models/"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-189",
          "rank_by_count": 189,
          "name": "Gemini Robotics 2.5 accelerates real-world general dexterity",
          "easy": "",
          "quote": "Gemini Robotics 2.5 accelerates real-world general dexterity",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2502,
              "title": "Gemini Robotics 2.5 accelerates real-world general dexterity",
              "source_name": "Google DeepMind 블로그",
              "link": "https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-190",
          "rank_by_count": 190,
          "name": "Brain area’s mysterious role in speech decoded at last",
          "easy": "",
          "quote": "Brain area’s mysterious role in speech decoded at last",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2504,
              "title": "Brain area’s mysterious role in speech decoded at last",
              "source_name": "Nature 저널 최신호",
              "link": "https://www.nature.com/articles/d41586-026-03800-x"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-191",
          "rank_by_count": 191,
          "name": "Life-saving cancer drug pumped out by a plant",
          "easy": "",
          "quote": "Life-saving cancer drug pumped out by a plant",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2505,
              "title": "Life-saving cancer drug pumped out by a plant",
              "source_name": "Nature 저널 최신호",
              "link": "https://www.nature.com/articles/d41586-026-03801-w"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-192",
          "rank_by_count": 192,
          "name": "Audio long read: The world’s most precious brain samples — and what they teach us about being human",
          "easy": "",
          "quote": "Audio long read: The world’s most precious brain samples — and what they teach us about being human",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2506,
              "title": "Audio long read: The world’s most precious brain samples — and what they teach us about being human",
              "source_name": "Nature 저널 최신호",
              "link": "https://www.nature.com/articles/d41586-026-03900-8"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-193",
          "rank_by_count": 193,
          "name": "Postcards from your graves",
          "easy": "",
          "quote": "Postcards from your graves",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2509,
              "title": "Postcards from your graves",
              "source_name": "Nature 저널 최신호",
              "link": "https://www.nature.com/articles/d41586-026-03523-z"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-194",
          "rank_by_count": 194,
          "name": "Why the incoming US Congress should ban the development of self-improving AI",
          "easy": "",
          "quote": "Why the incoming US Congress should ban the development of self-improving AI",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2510,
              "title": "Why the incoming US Congress should ban the development of self-improving AI",
              "source_name": "Nature 저널 최신호",
              "link": "https://www.nature.com/articles/d41586-026-03849-8"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-195",
          "rank_by_count": 195,
          "name": "Editorial Expression of Concern: Dual control of nuclear EIN3 by bifurcate MAPK cascades in C 2 H 4 signalling",
          "easy": "",
          "quote": "Editorial Expression of Concern: Dual control of nuclear EIN3 by bifurcate MAPK cascades in C 2 H 4 signalling",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2511,
              "title": "Editorial Expression of Concern: Dual control of nuclear EIN3 by bifurcate MAPK cascades in C 2 H 4 signalling",
              "source_name": "Nature 저널 최신호",
              "link": "https://www.nature.com/articles/s41586-026-11475-7"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-196",
          "rank_by_count": 196,
          "name": "Chromosome ‘glue’ could boost fertility by stabilizing ageing eggs",
          "easy": "",
          "quote": "Chromosome ‘glue’ could boost fertility by stabilizing ageing eggs",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2512,
              "title": "Chromosome ‘glue’ could boost fertility by stabilizing ageing eggs",
              "source_name": "Nature 저널 최신호",
              "link": "https://www.nature.com/articles/d41586-026-03874-7"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-197",
          "rank_by_count": 197,
          "name": "Has AI just cracked Internet encryption? Rumoured ‘bombshell’ stuns scientists",
          "easy": "",
          "quote": "Has AI just cracked Internet encryption? Rumoured ‘bombshell’ stuns scientists",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2514,
              "title": "Has AI just cracked Internet encryption? Rumoured ‘bombshell’ stuns scientists",
              "source_name": "Nature 저널 최신호",
              "link": "https://www.nature.com/articles/d41586-026-03875-6"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-198",
          "rank_by_count": 198,
          "name": "Orangutans face bleak future after Indonesia’s devastating wildfires",
          "easy": "",
          "quote": "Orangutans face bleak future after Indonesia’s devastating wildfires",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2515,
              "title": "Orangutans face bleak future after Indonesia’s devastating wildfires",
              "source_name": "Nature 저널 최신호",
              "link": "https://www.nature.com/articles/d41586-026-03828-z"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-199",
          "rank_by_count": 199,
          "name": "Daily briefing: A guide to the Riemann hypothesis",
          "easy": "",
          "quote": "Daily briefing: A guide to the Riemann hypothesis",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2516,
              "title": "Daily briefing: A guide to the Riemann hypothesis",
              "source_name": "Nature 저널 최신호",
              "link": "https://www.nature.com/articles/d41586-026-03894-3"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-200",
          "rank_by_count": 200,
          "name": "The absent-minded physicist who bested them all",
          "easy": "",
          "quote": "The absent-minded physicist who bested them all",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2518,
              "title": "The absent-minded physicist who bested them all",
              "source_name": "Science 저널 최신호",
              "link": "https://www.science.org/doi/abs/10.1126/science.aem8414?af=R"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-201",
          "rank_by_count": 201,
          "name": "The original researchers would like a word",
          "easy": "",
          "quote": "The original researchers would like a word",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2519,
              "title": "The original researchers would like a word",
              "source_name": "Science 저널 최신호",
              "link": "https://www.science.org/doi/abs/10.1126/science.aej2312?af=R"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-202",
          "rank_by_count": 202,
          "name": "Priming of AGO2 by type I interferons balances inflammation and antiviral immunity",
          "easy": "",
          "quote": "Priming of AGO2 by type I interferons balances inflammation and antiviral immunity",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2520,
              "title": "Priming of AGO2 by type I interferons balances inflammation and antiviral immunity",
              "source_name": "Science 저널 최신호",
              "link": "https://www.science.org/doi/abs/10.1126/science.adx9551?af=R"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-203",
          "rank_by_count": 203,
          "name": "Mitochondrial profiling links tumor genotype to metabolic and immune vulnerabilities in liver cancer",
          "easy": "",
          "quote": "Mitochondrial profiling links tumor genotype to metabolic and immune vulnerabilities in liver cancer",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2521,
              "title": "Mitochondrial profiling links tumor genotype to metabolic and immune vulnerabilities in liver cancer",
              "source_name": "Science 저널 최신호",
              "link": "https://www.science.org/doi/abs/10.1126/science.aeb7608?af=R"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-204",
          "rank_by_count": 204,
          "name": "Shared patterns of human milk composition link mammary gland function to infant growth",
          "easy": "",
          "quote": "Shared patterns of human milk composition link mammary gland function to infant growth",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2522,
              "title": "Shared patterns of human milk composition link mammary gland function to infant growth",
              "source_name": "Science 저널 최신호",
              "link": "https://www.science.org/doi/abs/10.1126/science.aee7240?af=R"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-205",
          "rank_by_count": 205,
          "name": "Magic state cultivation on a superconducting quantum processor",
          "easy": "",
          "quote": "Magic state cultivation on a superconducting quantum processor",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2523,
              "title": "Magic state cultivation on a superconducting quantum processor",
              "source_name": "Science 저널 최신호",
              "link": "https://www.science.org/doi/abs/10.1126/science.aee7961?af=R"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-206",
          "rank_by_count": 206,
          "name": "Nutritional interventions’ impacts on human milk: Three trials in low-resource settings",
          "easy": "",
          "quote": "Nutritional interventions’ impacts on human milk: Three trials in low-resource settings",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2524,
              "title": "Nutritional interventions’ impacts on human milk: Three trials in low-resource settings",
              "source_name": "Science 저널 최신호",
              "link": "https://www.science.org/doi/abs/10.1126/science.aee9284?af=R"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-207",
          "rank_by_count": 207,
          "name": "Counter-ion confinement reverses ion selectivity in subnanometer channels",
          "easy": "",
          "quote": "Counter-ion confinement reverses ion selectivity in subnanometer channels",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2525,
              "title": "Counter-ion confinement reverses ion selectivity in subnanometer channels",
              "source_name": "Science 저널 최신호",
              "link": "https://www.science.org/doi/abs/10.1126/science.aef1323?af=R"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-208",
          "rank_by_count": 208,
          "name": "Rough fracture zone as a gateway to the 2025 Mw 8.8 Kamchatka earthquake",
          "easy": "",
          "quote": "Rough fracture zone as a gateway to the 2025 Mw 8.8 Kamchatka earthquake",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2526,
              "title": "Rough fracture zone as a gateway to the 2025 Mw 8.8 Kamchatka earthquake",
              "source_name": "Science 저널 최신호",
              "link": "https://www.science.org/doi/abs/10.1126/science.aef2089?af=R"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-209",
          "rank_by_count": 209,
          "name": "An engineered cohesion system reduces errors in aged mammalian eggs",
          "easy": "",
          "quote": "An engineered cohesion system reduces errors in aged mammalian eggs",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2527,
              "title": "An engineered cohesion system reduces errors in aged mammalian eggs",
              "source_name": "Science 저널 최신호",
              "link": "https://www.science.org/doi/abs/10.1126/science.aei5852?af=R"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-210",
          "rank_by_count": 210,
          "name": "A tryptophan cation radical determines radical transfer kinetics and catalytic rate in a ribonucleotide reductase",
          "easy": "",
          "quote": "A tryptophan cation radical determines radical transfer kinetics and catalytic rate in a ribonucleotide reductase",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2528,
              "title": "A tryptophan cation radical determines radical transfer kinetics and catalytic rate in a ribonucleotide reductase",
              "source_name": "Science 저널 최신호",
              "link": "https://www.science.org/doi/abs/10.1126/science.aei8950?af=R"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-211",
          "rank_by_count": 211,
          "name": "Millisecond-scale imaging of fragmented earthquake rupture by near-source fiber-optic sensing",
          "easy": "",
          "quote": "Millisecond-scale imaging of fragmented earthquake rupture by near-source fiber-optic sensing",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2529,
              "title": "Millisecond-scale imaging of fragmented earthquake rupture by near-source fiber-optic sensing",
              "source_name": "Science 저널 최신호",
              "link": "https://www.science.org/doi/abs/10.1126/science.aei0507?af=R"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-212",
          "rank_by_count": 212,
          "name": "Abrupt surface water decline during 2023–2024 record warming",
          "easy": "",
          "quote": "Abrupt surface water decline during 2023–2024 record warming",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2530,
              "title": "Abrupt surface water decline during 2023–2024 record warming",
              "source_name": "Science 저널 최신호",
              "link": "https://www.science.org/doi/abs/10.1126/science.aei2575?af=R"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-213",
          "rank_by_count": 213,
          "name": "A fast radio burst at redshift 2, three billion years after the Big Bang",
          "easy": "",
          "quote": "A fast radio burst at redshift 2, three billion years after the Big Bang",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2531,
              "title": "A fast radio burst at redshift 2, three billion years after the Big Bang",
              "source_name": "Science 저널 최신호",
              "link": "https://www.science.org/doi/abs/10.1126/science.adz2675?af=R"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-214",
          "rank_by_count": 214,
          "name": "Atomic functional site scaffolding in biopolymers with RFdiffusion3",
          "easy": "",
          "quote": "Atomic functional site scaffolding in biopolymers with RFdiffusion3",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2532,
              "title": "Atomic functional site scaffolding in biopolymers with RFdiffusion3",
              "source_name": "Science 저널 최신호",
              "link": "https://www.science.org/doi/abs/10.1126/science.aeh2982?af=R"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-215",
          "rank_by_count": 215,
          "name": "EIA raises November natural gas storage forecast after warm start to month",
          "easy": "",
          "quote": "EIA raises November natural gas storage forecast after warm start to month",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2533,
              "title": "EIA raises November natural gas storage forecast after warm start to month",
              "source_name": "미국 에너지정보청(EIA) 보도자료",
              "link": "/pressroom/releases/press594.php"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-216",
          "rank_by_count": 216,
          "name": "EIA expects a mixed picture for winter fuel costs this year",
          "easy": "",
          "quote": "EIA expects a mixed picture for winter fuel costs this year",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2534,
              "title": "EIA expects a mixed picture for winter fuel costs this year",
              "source_name": "미국 에너지정보청(EIA) 보도자료",
              "link": "/pressroom/releases/press593.php"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-217",
          "rank_by_count": 217,
          "name": "EIA expects record electricity generation in 2026 and 2027",
          "easy": "",
          "quote": "EIA expects record electricity generation in 2026 and 2027",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2535,
              "title": "EIA expects record electricity generation in 2026 and 2027",
              "source_name": "미국 에너지정보청(EIA) 보도자료",
              "link": "/pressroom/releases/press592.php"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-218",
          "rank_by_count": 218,
          "name": "EIA expects highest natural gas inventories in a decade heading into winter",
          "easy": "",
          "quote": "EIA expects highest natural gas inventories in a decade heading into winter",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2536,
              "title": "EIA expects highest natural gas inventories in a decade heading into winter",
              "source_name": "미국 에너지정보청(EIA) 보도자료",
              "link": "/pressroom/releases/press591.php"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-219",
          "rank_by_count": 219,
          "name": "EIA increases global oil production forecast after the opening of the Strait of Hormuz",
          "easy": "",
          "quote": "EIA increases global oil production forecast after the opening of the Strait of Hormuz",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2537,
              "title": "EIA increases global oil production forecast after the opening of the Strait of Hormuz",
              "source_name": "미국 에너지정보청(EIA) 보도자료",
              "link": "/pressroom/releases/press590.php"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-220",
          "rank_by_count": 220,
          "name": "EIA expects a drop in global oil demand will limit price increases from Hormuz disruptions",
          "easy": "",
          "quote": "EIA expects a drop in global oil demand will limit price increases from Hormuz disruptions",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2538,
              "title": "EIA expects a drop in global oil demand will limit price increases from Hormuz disruptions",
              "source_name": "미국 에너지정보청(EIA) 보도자료",
              "link": "/pressroom/releases/press589.php"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-221",
          "rank_by_count": 221,
          "name": "EIA updates forecast amid continued Mideast disruption; will publish new energy security datasets",
          "easy": "",
          "quote": "EIA updates forecast amid continued Mideast disruption; will publish new energy security datasets",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2539,
              "title": "EIA updates forecast amid continued Mideast disruption; will publish new energy security datasets",
              "source_name": "미국 에너지정보청(EIA) 보도자료",
              "link": "/pressroom/releases/press588.php"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-222",
          "rank_by_count": 222,
          "name": "EIA releases the Annual Energy Outlook 2026",
          "easy": "",
          "quote": "EIA releases the Annual Energy Outlook 2026",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2540,
              "title": "EIA releases the Annual Energy Outlook 2026",
              "source_name": "미국 에너지정보청(EIA) 보도자료",
              "link": "/pressroom/releases/press587.php"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-223",
          "rank_by_count": 223,
          "name": "Hormuz closure and related production outages are key drivers in EIA's latest forecast",
          "easy": "",
          "quote": "Hormuz closure and related production outages are key drivers in EIA's latest forecast",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2541,
              "title": "Hormuz closure and related production outages are key drivers in EIA's latest forecast",
              "source_name": "미국 에너지정보청(EIA) 보도자료",
              "link": "/pressroom/releases/press586.php"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-224",
          "rank_by_count": 224,
          "name": "EIA launches pilot survey on energy use at data centers",
          "easy": "",
          "quote": "EIA launches pilot survey on energy use at data centers",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2542,
              "title": "EIA launches pilot survey on energy use at data centers",
              "source_name": "미국 에너지정보청(EIA) 보도자료",
              "link": "/pressroom/releases/press585.php"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-225",
          "rank_by_count": 225,
          "name": "Global electricity generation more than doubled from 2000 to 2025",
          "easy": "",
          "quote": "Global electricity generation more than doubled from 2000 to 2025",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2543,
              "title": "Global electricity generation more than doubled from 2000 to 2025",
              "source_name": "미국 에너지정보청(EIA) 오늘의에너지",
              "link": "https://www.eia.gov/todayinenergy/detail.php?id=68525"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-226",
          "rank_by_count": 226,
          "name": "Almost 60% of primary energy used for electricity is lost to conversion and transmission",
          "easy": "",
          "quote": "Almost 60% of primary energy used for electricity is lost to conversion and transmission",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2544,
              "title": "Almost 60% of primary energy used for electricity is lost to conversion and transmission",
              "source_name": "미국 에너지정보청(EIA) 오늘의에너지",
              "link": "https://www.eia.gov/todayinenergy/detail.php?id=68504"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-227",
          "rank_by_count": 227,
          "name": "Oil flows through Middle East chokepoints increased in the third quarter",
          "easy": "",
          "quote": "Oil flows through Middle East chokepoints increased in the third quarter",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2546,
              "title": "Oil flows through Middle East chokepoints increased in the third quarter",
              "source_name": "미국 에너지정보청(EIA) 오늘의에너지",
              "link": "https://www.eia.gov/todayinenergy/detail.php?id="
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-228",
          "rank_by_count": 228,
          "name": "U.S. natural gas inventories end injection season above normal levels",
          "easy": "",
          "quote": "U.S. natural gas inventories end injection season above normal levels",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2547,
              "title": "U.S. natural gas inventories end injection season above normal levels",
              "source_name": "미국 에너지정보청(EIA) 오늘의에너지",
              "link": "https://www.eia.gov/todayinenergy/detail.php?id=68484"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-229",
          "rank_by_count": 229,
          "name": "How does EIA account for small differences between energy supply and demand data?",
          "easy": "",
          "quote": "How does EIA account for small differences between energy supply and demand data?",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2548,
              "title": "How does EIA account for small differences between energy supply and demand data?",
              "source_name": "미국 에너지정보청(EIA) 오늘의에너지",
              "link": "https://www.eia.gov/todayinenergy/detail.php?id=68464"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-230",
          "rank_by_count": 230,
          "name": "Hydropower generation in the Southwest fell to record lows this summer",
          "easy": "",
          "quote": "Hydropower generation in the Southwest fell to record lows this summer",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2549,
              "title": "Hydropower generation in the Southwest fell to record lows this summer",
              "source_name": "미국 에너지정보청(EIA) 오늘의에너지",
              "link": "https://www.eia.gov/todayinenergy/detail.php?id=68445"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-231",
          "rank_by_count": 231,
          "name": "EIA forecasts Alaskan crude oil production to grow 13% in 2027",
          "easy": "",
          "quote": "EIA forecasts Alaskan crude oil production to grow 13% in 2027",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2550,
              "title": "EIA forecasts Alaskan crude oil production to grow 13% in 2027",
              "source_name": "미국 에너지정보청(EIA) 오늘의에너지",
              "link": "https://www.eia.gov/todayinenergy/detail.php?id=68444"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-232",
          "rank_by_count": 232,
          "name": "U.S. crude oil imports from Venezuela in July were highest since 2017",
          "easy": "",
          "quote": "U.S. crude oil imports from Venezuela in July were highest since 2017",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2551,
              "title": "U.S. crude oil imports from Venezuela in July were highest since 2017",
              "source_name": "미국 에너지정보청(EIA) 오늘의에너지",
              "link": "https://www.eia.gov/todayinenergy/detail.php?id=68425"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-233",
          "rank_by_count": 233,
          "name": "Refineries have shifted production away from gasoline to middle distillates",
          "easy": "",
          "quote": "Refineries have shifted production away from gasoline to middle distillates",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2552,
              "title": "Refineries have shifted production away from gasoline to middle distillates",
              "source_name": "미국 에너지정보청(EIA) 오늘의에너지",
              "link": "https://www.eia.gov/todayinenergy/detail.php?id=68424"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-234",
          "rank_by_count": 234,
          "name": "CISA Adds Three Known Exploited Vulnerabilities to Catalog",
          "easy": "",
          "quote": "CISA Adds Three Known Exploited Vulnerabilities to Catalog",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2553,
              "title": "CISA Adds Three Known Exploited Vulnerabilities to Catalog",
              "source_name": "미국 사이버보안청(CISA) 보안권고",
              "link": "https://www.cisa.gov/news-events/alerts/2026/11/27/cisa-adds-three-known-exploited-vulnerabilities-catalog"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-235",
          "rank_by_count": 235,
          "name": "CISA Adds 10 Known Exploited Vulnerabilities to Catalog",
          "easy": "",
          "quote": "CISA Adds 10 Known Exploited Vulnerabilities to Catalog",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2554,
              "title": "CISA Adds 10 Known Exploited Vulnerabilities to Catalog",
              "source_name": "미국 사이버보안청(CISA) 보안권고",
              "link": "https://www.cisa.gov/news-events/alerts/2026/11/25/cisa-adds-10-known-exploited-vulnerabilities-catalog"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-236",
          "rank_by_count": 236,
          "name": "AutomationDirect C-More EA9 Programming Software",
          "easy": "",
          "quote": "AutomationDirect C-More EA9 Programming Software",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2555,
              "title": "AutomationDirect C-More EA9 Programming Software",
              "source_name": "미국 사이버보안청(CISA) 보안권고",
              "link": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-328-01"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-237",
          "rank_by_count": 237,
          "name": "Schneider Electric EcoStruxure Power Build Rapsody software",
          "easy": "",
          "quote": "Schneider Electric EcoStruxure Power Build Rapsody software",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2556,
              "title": "Schneider Electric EcoStruxure Power Build Rapsody software",
              "source_name": "미국 사이버보안청(CISA) 보안권고",
              "link": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-328-02"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-238",
          "rank_by_count": 238,
          "name": "Danfoss AK-SM 8xxA Series",
          "easy": "",
          "quote": "Danfoss AK-SM 8xxA Series",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2557,
              "title": "Danfoss AK-SM 8xxA Series",
              "source_name": "미국 사이버보안청(CISA) 보안권고",
              "link": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-328-03"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-239",
          "rank_by_count": 239,
          "name": "CISA Adds Two Known Exploited Vulnerabilities to Catalog",
          "easy": "",
          "quote": "CISA Adds Two Known Exploited Vulnerabilities to Catalog",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2558,
              "title": "CISA Adds Two Known Exploited Vulnerabilities to Catalog",
              "source_name": "미국 사이버보안청(CISA) 보안권고",
              "link": "https://www.cisa.gov/news-events/alerts/2026/11/23/cisa-adds-two-known-exploited-vulnerabilities-catalog"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-240",
          "rank_by_count": 240,
          "name": "CISA Adds Four Known Exploited Vulnerabilities to Catalog",
          "easy": "",
          "quote": "CISA Adds Four Known Exploited Vulnerabilities to Catalog",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2559,
              "title": "CISA Adds Four Known Exploited Vulnerabilities to Catalog",
              "source_name": "미국 사이버보안청(CISA) 보안권고",
              "link": "https://www.cisa.gov/news-events/alerts/2026/11/20/cisa-adds-four-known-exploited-vulnerabilities-catalog"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-241",
          "rank_by_count": 241,
          "name": "libumqtt",
          "easy": "",
          "quote": "libumqtt",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2560,
              "title": "libumqtt",
              "source_name": "미국 사이버보안청(CISA) 보안권고",
              "link": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-323-03"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-242",
          "rank_by_count": 242,
          "name": "Elecbrakes EB2, VM1, ELBC2000",
          "easy": "",
          "quote": "Elecbrakes EB2, VM1, ELBC2000",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2561,
              "title": "Elecbrakes EB2, VM1, ELBC2000",
              "source_name": "미국 사이버보안청(CISA) 보안권고",
              "link": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-323-02"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-243",
          "rank_by_count": 243,
          "name": "Autonomy Logic OpenPLC Runtime",
          "easy": "",
          "quote": "Autonomy Logic OpenPLC Runtime",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2562,
              "title": "Autonomy Logic OpenPLC Runtime",
              "source_name": "미국 사이버보안청(CISA) 보안권고",
              "link": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-323-01"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-244",
          "rank_by_count": 244,
          "name": "Siemens SIMATIC",
          "easy": "",
          "quote": "Siemens SIMATIC",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2563,
              "title": "Siemens SIMATIC",
              "source_name": "미국 사이버보안청(CISA) 보안권고",
              "link": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-321-08"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-245",
          "rank_by_count": 245,
          "name": "Siemens ROS#",
          "easy": "",
          "quote": "Siemens ROS#",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2564,
              "title": "Siemens ROS#",
              "source_name": "미국 사이버보안청(CISA) 보안권고",
              "link": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-321-06"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-246",
          "rank_by_count": 246,
          "name": "Siemens Simcenter Femap",
          "easy": "",
          "quote": "Siemens Simcenter Femap",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2565,
              "title": "Siemens Simcenter Femap",
              "source_name": "미국 사이버보안청(CISA) 보안권고",
              "link": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-321-10"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-247",
          "rank_by_count": 247,
          "name": "Artificial intelligence (AI) is changing the power landscape. Generative AI and mega data centers co..",
          "easy": "",
          "quote": "Artificial intelligence (AI) is changing the power landscape. Generative AI and mega data centers co..",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2566,
              "title": "Artificial intelligence (AI) is changing the power landscape. Generative AI and mega data centers co.. - 매일경제",
              "source_name": "구글뉴스-en '데이터센터 원전 전력계약'",
              "link": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE1udmJkaEdKTk56NkZYUURQcHA4RGFvdW9SQ2kzeXMwaG1hbUd1OXNhVW5xbnJXbE9SVWlYTFRJbU1DeFFDUTBLdWpuZW8zVS1ROW1lWkpPTFo?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-248",
          "rank_by_count": 248,
          "name": "10 Best Nuclear Power Stocks to Buy for 2027",
          "easy": "",
          "quote": "10 Best Nuclear Power Stocks to Buy for 2027",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2568,
              "title": "10 Best Nuclear Power Stocks to Buy for 2027 - Insider Monkey",
              "source_name": "구글뉴스-en '데이터센터 원전 전력계약'",
              "link": "https://news.google.com/rss/articles/CBMikgFBVV95cUxQMVB4RG9DTExoTk8teWJhVEtSemZlWjNOT0Z5dHdJUG5IdmRJb3pBS01uc0ZHVFlfOGRfQUZOcDcwMTZyNTZ3eUJibDZ4VUlZLUprcm1jRmtPVXNoM01mMjhKWHZ1aW94X0tsWW8xUU5abk5Qb29qejlxZkVsN0JFdWdERUtONVpXN1hfUGp0b05HUdIBmgFBVV95cUxPZFdLR0FYd3B5WXhJRWh6WkVQQkdpcHl1SXE1Um5yLUdPa2RLaTktcnBaQ3JRYVpJdXpsamwtQkdOYjlFZ29KZmJIcjBKZHZNamlhTzBLU29mVzlfazFHWXZHbFpJSVB5Z2pjMUlzU0hFUkM2Q0E"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-249",
          "rank_by_count": 249,
          "name": "US Grid’s $1 Trillion Problem Could Equal a $1 Billion Payout for Power CEOs",
          "easy": "",
          "quote": "US Grid’s $1 Trillion Problem Could Equal a $1 Billion Payout for Power CEOs",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2569,
              "title": "US Grid’s $1 Trillion Problem Could Equal a $1 Billion Payout for Power CEOs - EnergyNow.com",
              "source_name": "구글뉴스-en 'PJM FERC 송전망'",
              "link": "https://news.google.com/rss/articles/CBMipwFBVV95cUxPdWFYRC1zQUR3TWNZREZGazVtOWpIYmtBc0NrVUNTNjJEU3VQUEt4MWRHWjhkTGhleTY2WnJmNGczWEFLdmRwZXNpSlZRX19tSEtDa2tGcTV2bE9vX1NxVmtJUnk3YzF0NmtlSjcxblVfYjFMbGx2dmdybzhjWGhQRm5tNm1RckVJT1VnLWpBVF91dF85TlMxbkpHMnc1Nm5zNkI4em1mZw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-250",
          "rank_by_count": 250,
          "name": "Maryland Ratepayers Are Paying for Data Centers Built Elsewhere - Maryland Bay News",
          "easy": "",
          "quote": "Maryland Ratepayers Are Paying for Data Centers Built Elsewhere - Maryland Bay News",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2570,
              "title": "Maryland Ratepayers Are Paying for Data Centers Built Elsewhere - Maryland Bay News - Howl.Link",
              "source_name": "구글뉴스-en 'PJM FERC 송전망'",
              "link": "https://news.google.com/rss/articles/CBMiO0FVX3lxTE02S25OanhRZHFxclptYWpOQ3B6Y0tDWDF5dWZsa2F6VDg2NGZrVHBmdkFiajhNQ3RSb2Iw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-251",
          "rank_by_count": 251,
          "name": "US Regulator Makes ‘Interventionist’ Pivot to Speed Data Centers",
          "easy": "",
          "quote": "US Regulator Makes ‘Interventionist’ Pivot to Speed Data Centers",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2571,
              "title": "US Regulator Makes ‘Interventionist’ Pivot to Speed Data Centers - EnergyNow.com",
              "source_name": "구글뉴스-en 'PJM FERC 송전망'",
              "link": "https://news.google.com/rss/articles/CBMimAFBVV95cUxOUnd3WmlXcVpnQ1UtYklyTGl4V3pZMVV4cjRXLW5VcnhWcjFTZDBfb1FDZl9qYUp6U19JV0lSb0Nac0YyYXNmUFVMaXNPUlU2ZmFUSjJsLVBYWjRLTS1PaW9XZ3h4Yng3YTM4ZW5kd0xKcnM1ZWdmbzItVzhHcWRiVUNpT2NncTZ3TWFqWTRzZ2hLSFkxcGJrag?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-252",
          "rank_by_count": 252,
          "name": "FERC Rehearing Denial Final Rule 2026",
          "easy": "",
          "quote": "FERC Rehearing Denial Final Rule 2026",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2572,
              "title": "FERC Rehearing Denial Final Rule 2026 - CASRAI",
              "source_name": "구글뉴스-en 'PJM FERC 송전망'",
              "link": "https://news.google.com/rss/articles/CBMimAFBVV95cUxNUkVvaktVSHV2TjFZNjdqWVhYMDJFSDFPLVI4R0RxclZmblVLZVJzdFRKWk9fak1VZ1UtLV93OUVLTG14QnpFbkpVQkJjOXgxbHVwMjVmeUlGbFZsd2dGNmJ0cXpTSlVXZ1NzS1dNeHl2eExpTUY5THlHQWNGR29ZWXZNY0xJZ1cxSTctUWVkeG4xWVJHZjVsMA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-253",
          "rank_by_count": 253,
          "name": "Utilities clash over potential costs of powering proposed data center",
          "easy": "",
          "quote": "Utilities clash over potential costs of powering proposed data center",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2573,
              "title": "Utilities clash over potential costs of powering proposed data center - Mountain Top Media",
              "source_name": "구글뉴스-en 'PJM FERC 송전망'",
              "link": "https://news.google.com/rss/articles/CBMiogFBVV95cUxPY1FPWm44RjR6RU1FSXlpQmx5UEt1Zm5UYkl6aElVZldyQjVLTEtQSHhDc1pMTlktWHNqZnVBZl84WXBzREtLbXJLN19UTDJXNVNQQmNfWkRHS0xXOUNsejRpdmdvV1FSOHFhb2haZDdOVF9oc1AzV1gxSUhnOE05c2dBZ0NELUd1a2xEdXNldzMxUDVjUjBJNzRMaHBrSTVULXc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-254",
          "rank_by_count": 254,
          "name": "Exelon (EXC) Q1 2026 Earnings Call Transcript",
          "easy": "",
          "quote": "Exelon (EXC) Q1 2026 Earnings Call Transcript",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2574,
              "title": "Exelon (EXC) Q1 2026 Earnings Call Transcript - Fortune",
              "source_name": "구글뉴스-en 'PJM FERC 송전망'",
              "link": "https://news.google.com/rss/articles/CBMiYkFVX3lxTE1GQW41RHh0a3lkWjNlaWFhWndDbUJtOW9fMm8zMXlRVUYydk1qVHV4eEJSWm96UjJCRFJFbzZOMlNWUi1INzhuZ0l3X3R2b1QtbkhXOGhVLXd5bXdNZ0d0Sm1R?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-255",
          "rank_by_count": 255,
          "name": "독일 양자 컴퓨팅 로드맵이 일상에 미치는 파장",
          "easy": "",
          "quote": "독일 양자 컴퓨팅 로드맵이 일상에 미치는 파장",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2597,
              "title": "독일 양자 컴퓨팅 로드맵이 일상에 미치는 파장 - https://www.didimkorea.net/",
              "source_name": "'양자컴퓨팅 기술 상용화'",
              "link": "https://news.google.com/rss/articles/CBMiT0FVX3lxTFBRUzNfN0xhZGNaWXRTWXlfem0wQ21aX294N2t2Z0lBZ1pwc29rYU1XLV8wZm42QUtJd25OQkZrQTktTTh2TjhlejM4SEJ0bjg?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-256",
          "rank_by_count": 256,
          "name": "독일 양자 컴퓨팅 로드맵이 그리는 산업 지형도: 한국이 읽어야 할 계산",
          "easy": "",
          "quote": "독일 양자 컴퓨팅 로드맵이 그리는 산업 지형도: 한국이 읽어야 할 계산",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2598,
              "title": "독일 양자 컴퓨팅 로드맵이 그리는 산업 지형도: 한국이 읽어야 할 계산 - 뉴스N연합",
              "source_name": "'양자컴퓨팅 기술 상용화'",
              "link": "https://news.google.com/rss/articles/CBMiSkFVX3lxTE1JbnlXUlExX0xZTDZkMnZFcEk2VzFjeGo2eXZJM1NodC1vLUROSmZuc0xpb3hIcHp3djBSREJ4cWJYNFBjejYwNHB3?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-257",
          "rank_by_count": 257,
          "name": "온코닉 '자큐보' 中 품목허가 획득…세 번째 국산 신약 : 기업·산업",
          "easy": "",
          "quote": "온코닉 '자큐보' 中 품목허가 획득…세 번째 국산 신약 : 기업·산업",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2601,
              "title": "온코닉 '자큐보' 中 품목허가 획득…세 번째 국산 신약 : 기업·산업 - 재경일보",
              "source_name": "'바이오의약품 임상 승인'",
              "link": "https://news.google.com/rss/articles/CBMiS0FVX3lxTE5CeVI2OWxSdTVuMVg2N3Y5aHZ6c1lsb0dqZldOLTVpak9fRnFKTUc2LVNBOVdMRVBwTUVuU0dRNFl6X0Z4eUJONjNjbw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-258",
          "rank_by_count": 258,
          "name": "전 세계 주요 재생의료 선도 병원",
          "easy": "",
          "quote": "전 세계 주요 재생의료 선도 병원",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2603,
              "title": "전 세계 주요 재생의료 선도 병원 - 브런치",
              "source_name": "'바이오의약품 임상 승인'",
              "link": "https://news.google.com/rss/articles/CBMiSEFVX3lxTE1HQmw5WEM1TmhGMHdwaUNpMUVoQXVGWk1kRWtSQmVZdUVQOFl3aW5md3kxQVVmN3hsQ0UzcVEtVTVFd1djcUp3Ug?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-259",
          "rank_by_count": 259,
          "name": "[‘대구의 미래’ 혁신도시 공공기관⑩] 한국뇌연구원, 첨단 장비 개방해 지역 뇌산업 키운다",
          "easy": "",
          "quote": "[‘대구의 미래’ 혁신도시 공공기관⑩] 한국뇌연구원, 첨단 장비 개방해 지역 뇌산업 키운다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2608,
              "title": "[‘대구의 미래’ 혁신도시 공공기관⑩] 한국뇌연구원, 첨단 장비 개방해 지역 뇌산업 키운다 - 영남일보",
              "source_name": "'뇌과학 BCI 기술'",
              "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTFBzcFA2ZHI2M1h0a2ppeklhZWhtQ2FuRVNVaWtJbE50YkFtY0xBc3ZWWTJjREJmX2RZN3FYeGtYVkk0Tm5tM0tOSmlyejg5dFdtT2FYZUhhZHdZNG95S1BJT2lEYWhEcDhWMUhF?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-260",
          "rank_by_count": 260,
          "name": "대만 탈원전 접은 날 … 李 \"원전 더 짓는 것 검토\"",
          "easy": "",
          "quote": "대만 탈원전 접은 날 … 李 \"원전 더 짓는 것 검토\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2610,
              "title": "대만 탈원전 접은 날 … 李 \"원전 더 짓는 것 검토\" - 매일경제",
              "source_name": "'전력수급기본계획 에너지 정책'",
              "link": "https://news.google.com/rss/articles/CBMiVkFVX3lxTE1EVE40WEJKQ01OcXpiVGxjYi1VU0EtdWtOZmM2S3pUQWpucUdzaTcwVXItOTRPWTVWNTJUVlFxdVJKelE3akkxdkZjMEJ4c0tJbEhpVmdn?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-261",
          "rank_by_count": 261,
          "name": "李대통령 \"전력수요 폭증…기존 계획 외 원전 추가 건설도 검토해야\"",
          "easy": "",
          "quote": "李대통령 \"전력수요 폭증…기존 계획 외 원전 추가 건설도 검토해야\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2611,
              "title": "李대통령 \"전력수요 폭증…기존 계획 외 원전 추가 건설도 검토해야\" - 연합인포맥스",
              "source_name": "'전력수급기본계획 에너지 정책'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5YRUQzSS1WTzQ2emR3azZVRThWWjBzbFFLMHd5S0JOd21FdFYxbkM1SE9Fc1BYNEg0SC1KdGhMVWV4RFdrNnBMcEZxbG5QQXBTcnFacFdRNjB2QzJfTkdJXzFjQzBuYkI2SnpUNVFVZzc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-262",
          "rank_by_count": 262,
          "name": "‘추자해상풍력’ 엇박자 우려에 제주도 “정부, 반대 입장 아니”",
          "easy": "",
          "quote": "‘추자해상풍력’ 엇박자 우려에 제주도 “정부, 반대 입장 아니”",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2613,
              "title": "‘추자해상풍력’ 엇박자 우려에 제주도 “정부, 반대 입장 아니” - 삼다일보",
              "source_name": "'전력수급기본계획 에너지 정책'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9OUnJZYTlWYXBKbnQ5aVAzV25pdHM4b2d0VUZEbUJ0b1FLSUJMQ0xsanFPb2pHNmpRWHVCbTBwSzRFTEdnbndHbl9maWlKRy1kREpfSHhDQ0pSdDd3UTBmVTVpbkdiRW14OHkyVA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-263",
          "rank_by_count": 263,
          "name": "서울과기대 유승훈 교수, 세계 상위 0.05% 학자 평가 2년 연속 국내 1위",
          "easy": "",
          "quote": "서울과기대 유승훈 교수, 세계 상위 0.05% 학자 평가 2년 연속 국내 1위",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2614,
              "title": "서울과기대 유승훈 교수, 세계 상위 0.05% 학자 평가 2년 연속 국내 1위 - 에너지경제신문",
              "source_name": "'전력수급기본계획 에너지 정책'",
              "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFBfUHp2R1BHQTQ2YXNmQW02bGRfbHpqajdFS0FRSVNueGhCLUlQRko2THVRUmhvQkViU3gtNEVGX0ktX0k5RDluYXdIbmI4ZzdkcktDcDc1NUlMREE?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-264",
          "rank_by_count": 264,
          "name": "\"위성 더 오래 쓸 수 있도록\"···워커린스페이스, 우주 정비 실증 검토",
          "easy": "",
          "quote": "\"위성 더 오래 쓸 수 있도록\"···워커린스페이스, 우주 정비 실증 검토",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2617,
              "title": "\"위성 더 오래 쓸 수 있도록\"···워커린스페이스, 우주 정비 실증 검토 - 헬로디디",
              "source_name": "'위성통신 6G 기술'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTFBLck9KX05GVlAyaUlyYWViM0ZyU1JNVjk5djVtQUpTTTRZNV9XQy1Cdi03elpXM2tEeWFCS3JRWTRYLXY0MFFEVWtDSnNRMTdGN2JkTGR0VVh2cGRIZG1pZ0UyM2tjVlFPRXc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-265",
          "rank_by_count": 265,
          "name": "한국, ITU 이사국 10회 연속 당선…전파규칙위원 24년 만에 배출 - 머니투데이",
          "easy": "",
          "quote": "한국, ITU 이사국 10회 연속 당선…전파규칙위원 24년 만에 배출 - 머니투데이",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2618,
              "title": "한국, ITU 이사국 10회 연속 당선…전파규칙위원 24년 만에 배출 - 머니투데이 - 머니투데이",
              "source_name": "'위성통신 6G 기술'",
              "link": "https://news.google.com/rss/articles/CBMidEFVX3lxTE5RMHNBdWQwdFRtOG1SZEhqZTZnM29zVFFBQXYwZVVabUwwdWhrU2RId3gtNXJJVzVyV3FGdGxaZHpvRDcyWWZkMGkwTmtWZVI3TGtub2tiLTFNYzdxV1l1cDVvemc3YjhPN0hKakZiUExWRzBh0gF6QVVfeXFMTU5Fc3Y4VWtUbVNEcmtZRW1iQWwySmVCYnQwNFItQjZHTUZsbkFSNDZTWnh3MVFQTlVkMzJ4MVozakVBOU1RdU9XaGNrT2ZoY2VZLXlDZE9aY05hTEVHd2tiYW9peG1wWmJra19zbXgzVVpRcHhUODdKWnc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-266",
          "rank_by_count": 266,
          "name": "ETRI에서는 무슨 연구를 할까.. AI와 반도체, 통신 분야의 연구기관 진로",
          "easy": "",
          "quote": "ETRI에서는 무슨 연구를 할까.. AI와 반도체, 통신 분야의 연구기관 진로",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2619,
              "title": "ETRI에서는 무슨 연구를 할까.. AI와 반도체, 통신 분야의 연구기관 진로 - 한입신문",
              "source_name": "'위성통신 6G 기술'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTFB5NjFWNUlTQTd1U2JoOTFtZl9iaXdBbkNJbU5VdWo4YTJsRjQ2WVRVclU0X3ZrQTNtQkI5cFRVQ295ZFBjUm5KeGFsZXg4a2ZtRmFpNVJOdEFiYnlXcEJPTVBaN0J0MDRkUmc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        },
        {
          "id": "e261130-267",
          "rank_by_count": 267,
          "name": "아이브이웍스, 글로벌 팁스 선정으로 R&D 자금 50억원 확보",
          "easy": "",
          "quote": "아이브이웍스, 글로벌 팁스 선정으로 R&D 자금 50억원 확보",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 2620,
              "title": "아이브이웍스, 글로벌 팁스 선정으로 R&D 자금 50억원 확보 - 로이슈",
              "source_name": "'위성통신 6G 기술'",
              "link": "https://news.google.com/rss/articles/CBMiekFVX3lxTE94MVV2VU5hNER1MFE0VlVpWFNuMVgwUVZHRVRXdTAwaGNCYjMxX1hrU2xISDducHhYTWhqOTJtbGMzd2JwRUc1OHhzSFdhSGVRU0xiOTc2c0RKaXNuM3VGVXBNWTJzN1VleERuNml5SmItaEppSUNoWmdB?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        }
      ]
    },
    "ch5_papers": {
      "title": "챕터 5 · 논문",
      "addr": "처리-4",
      "kind": "papers",
      "day": "2026-11-29",
      "day_label": "11월 29일(어제)",
      "day_rel": "어제",
      "day_note": "11월 29일(어제) 논문이에요. 오늘 논문은 논문 풀이(새벽 바퀴 바로 뒤, 백업 12:07)가 끝나면 이 자리로 바뀌어요.",
      "made": "2026-11-29T04:47:59",
      "picks_max": 10,
      "status": "돎 — 2026-11-29 논문 풀이 150편 / 새 논문 2편",
      "headline": {
        "text": "11월 29일(어제) 새 논문 2편 · 풀이한 150편 중 AI 모델·학습법 쪽이 89편으로 가장 많아요. (arXiv는 오늘 새 목록이 없었어요)",
        "text_orig": "오늘 새 논문 2편 · 풀이한 150편 중 AI 모델·학습법 쪽이 89편으로 가장 많아요. (arXiv는 오늘 새 목록이 없었어요)",
        "n_new": {
          "val": 2,
          "source": "v2_secretary/결과/논문/2026-11-29_논문.json"
        },
        "n_done": {
          "val": 150,
          "source": "v2_secretary/결과/논문/2026-11-29_논문.json"
        },
        "n_done_new": {
          "val": 2,
          "source": "v2_secretary/결과/논문/2026-11-29_논문.json"
        },
        "n_done_backlog": {
          "val": 148,
          "source": "v2_secretary/결과/논문/2026-11-29_논문.json"
        },
        "n_waiting": {
          "val": 0,
          "source": "v2_secretary/결과/논문/2026-11-29_논문.json"
        },
        "n_failed": {
          "val": 0,
          "source": "v2_secretary/결과/논문/2026-11-29_논문.json"
        },
        "top_tag": "AI 모델·학습법",
        "top_tag_n": {
          "val": 89,
          "source": "v2_secretary/결과/논문/2026-11-29_논문.json"
        }
      },
      "flow": {
        "text": "11월 29일에 풀이한 논문들 중에서는 AI 모델과 학습법, 그리고 AI 안전과 평가 분야가 아주 많았는데요. 예를 들면 실패한 조건에 데이터를 집중시키는 학습 구조를 제안해 자율주행 모델에서 성능을 검증하기도 했고, AI 학술 리뷰를 탐지하는 PeerReveal 같은 기술도 눈에 띄었습니다. 이와 다르게 수학과 이론 분야에서는 하이퍼필드나 정수 표현 한계를 다룬 논문들도 여럿 올라왔거든요. 쉽게 말하면 인공지능이 스스로 배우고 안전성을 점검하는 연구 쪽이 단연 많았다고 보입니다.",
        "by": "ai",
        "flags": [],
        "text_orig": "오늘 풀이한 논문들 중에서는 AI 모델과 학습법, 그리고 AI 안전과 평가 분야가 아주 많았는데요. 예를 들면 실패한 조건에 데이터를 집중시키는 학습 구조를 제안해 자율주행 모델에서 성능을 검증하기도 했고, AI 학술 리뷰를 탐지하는 PeerReveal 같은 기술도 눈에 띄었습니다. 이와 다르게 수학과 이론 분야에서는 하이퍼필드나 정수 표현 한계를 다룬 논문들도 여럿 올라왔거든요. 쉽게 말하면 인공지능이 스스로 배우고 안전성을 점검하는 연구 쪽이 단연 많았다고 보입니다."
      },
      "map": [
        {
          "tag": "AI 모델·학습법",
          "n": 89,
          "n_done": 89,
          "one_lines": [
            "3차원 배치 편집에서 생김새를 유지하는 LayoutRecall을 개발했어요.",
            "감쇠 진동파 기반의 연속 시간 신경망 소자를 개발하고 성능을 검증했어요.",
            "새로운 개체를 두 단계로 추론하는 시계열 지식 그래프 예측 프레임워크를 제안했어요."
          ]
        },
        {
          "tag": "AI 안전·평가",
          "n": 26,
          "n_done": 26,
          "one_lines": [
            "화학 연구 환경에서 LLM 에이전트를 평가하는 벤치를 만들고 성능을 시험했어요.",
            "의료 AI 에이전트의 규칙 미사용 문제를 평가하고 개선하는 틀을 제안했어요.",
            "공격자에 맞서 안전장치 기술을 함께 진화시키는 포크를 제안했어요."
          ]
        },
        {
          "tag": "AI 에이전트·도구",
          "n": 24,
          "n_done": 24,
          "one_lines": [
            "AI 에이전트의 과학 연구 능력을 평가하는 REE 벤치마크를 도입하고 성능을 검증했어요.",
            "작은 언어 에이전트를 처음부터 훈련하는 제로히어로 틀을 개발하고 평가했어요.",
            "사용자가 주도하는 개인화 정보 탐색 프레임워크를 제안하고 성능을 검증했어요."
          ]
        },
        {
          "tag": "의료·바이오",
          "n": 5,
          "n_done": 5,
          "one_lines": [
            "약물 타깃 예측 모델이 과거 기억에 의존하는지 시간순 데이터로 평가했어요.",
            "의료 인공지능 판사의 임상 실수 검출 능력을 실험으로 평가했어요.",
            "의료 화면을 다루는 에이전트 평가 환경을 만들고 훈련해 성능을 시험했어요."
          ]
        },
        {
          "tag": "수학·이론",
          "n": 3,
          "n_done": 3,
          "one_lines": [
            "틀린 발언의 철회 의무를 의무론과 결과주의로 분석했어요.",
            "노름 공리를 갖춘 하이퍼필드가 필드의 몫인지 증명했어요",
            "두 숨은 층 ReLU 네트워크의 최대값 함수 정수 표현 한계와 연산 제약을 분석했어요."
          ]
        },
        {
          "tag": "전력망·계통",
          "n": 2,
          "n_done": 2,
          "one_lines": [
            "논리 규칙 기반의 두 에이전트로 망 슬라이싱 지연을 줄였다.",
            "와이파이 신호와 움직임으로 실내 지도를 복원하는 틀을 만들었어요."
          ]
        },
        {
          "tag": "반도체·하드웨어",
          "n": 1,
          "n_done": 1,
          "one_lines": [
            "하드웨어 역설계용 벤치마크를 만들어 AI 에이전트의 분석 능력을 시험했어요."
          ]
        }
      ],
      "picks": [
        {
          "canon_id": "2611.30422",
          "badge": "의외",
          "why": "오늘 풀이 중 드문 주제 '반도체·하드웨어'(1편) — 키워드·추천수와 상관없이 고름"
        },
        {
          "canon_id": "2611.29473",
          "badge": "의외",
          "why": "오늘 풀이 중 드문 주제 '수학·이론'(2편) — 키워드·추천수와 상관없이 고름"
        }
      ],
      "cards": [
        {
          "canon_id": "2611.33885",
          "title": "LayoutRecall: Preserving Appearance in Multi-Round 3D Layout-Controlled Image Editing",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2611.33885",
            "arxiv": "https://arxiv.org/abs/2611.33885"
          },
          "published": "2026-11-25",
          "first_seen": "2026-11-29",
          "backlog": false,
          "hf_upvotes": 4,
          "score": 1.4,
          "score_why": "추천 4 → +0.4 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "여러 번 고치다 보면 원래 모습이 사라지는 문제가 있었죠",
            "easy1_desc": "3차원(3D) 배치로 이미지를 여러 번 편집하다 보면, 물체가 가려지거나 화면 밖으로 나갔다가 다시 들어올 때 원래 생김새를 잃어버리는 일이 생기는데요. 목표 배치는 물체가 어디로 다시 나타나야 하는지는 알려 주지만, 그 생김새는 예전 모습에서 다시 찾아내야만 한다는 거예요. 뭔 소리냐면, 위치는 잡는데 모양이 망가지는 단점이 있다는 말입니다.",
            "easy2_title": "예전 모습을 기억해 뒀다가 다시 나타나게 해 봤습니다",
            "easy2_desc": "그래서 연구진은 LayoutRecall이라는 여러 번 편집하는 편집기를 도입했는데요, 3차원 상자의 지역 좌표계에 생김새를 저장하고 다시 꺼내 쓰는 방식이에요. 상자 표면 잠재 메모리와 기하학 정렬 메모리 조건 조절을 써서 FLUX.2 편집기에 토큰을 공급하고, 일치 손실로 노이즈를 지울 때 맞는 관측을 보게 만들었다는 겁니다. 쉽게 말하면, 예전 기억을 상자마다 담아뒀다가 모양이 흐려질 때 꺼내 쓰는 셈이에요.",
            "topic": "3차원 배치로 이미지를 여러 번 편집할 때 물체의 생김새를 유지하는 방법인 LayoutRecall에 대한 연구예요.",
            "one_line": "3차원 배치 편집에서 생김새를 유지하는 LayoutRecall을 개발했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yankuan Chi, Xin Lin, Baihan Yang, Yuheng Liu, Jason Li, Truong Nguyen",
          "categories": [],
          "comments": 2,
          "pdf": "https://arxiv.org/pdf/2611.33885"
        },
        {
          "canon_id": "2611.30025",
          "title": "Damped Atomic Wave Integration Neurons (DAWIN): A Universal Primitive for Continuous-Time Spatiotemporal Learning",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2611.30025",
            "arxiv": "https://arxiv.org/abs/2611.30025"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-29",
          "backlog": false,
          "hf_upvotes": 2,
          "score": 1.2,
          "score_why": "추천 2 → +0.2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 인공신경망은 시공간을 따로따로 다뤘거든요",
            "easy1_desc": "종래의 인공신경망은 공간 특징을 모으는 일과 연속적인 물리 시간을 따로 분리해서 다뤄왔는데요, 그러다 보니 규칙적이지 않은 관측 데이터를 제대로 모델링하기가 어려웠다는 한계가 있었습니다. 뭔 소리냐면, 시간 흐름과 공간 정보가 맞물리는 복잡한 상황을 유연하게 받아내지 못했다는 말이에요. 쉽게 말하면, 시공간이 섞이는 문제 앞에서 기존 구조가 뚝뚝 끊어졌다는 셈입니다.",
            "easy2_title": "그래서 감쇠 진동파를 쓰는 새로운 신경망 소자를 만들어 봤습니다",
            "easy2_desc": "연구진은 이를 해결하려고 다임드 아토믹 웨이브 인테그레이션 뉴런(Damped Atomic Wave Integration Neuron, DAWIN)이라는 새로운 연속 시간 신경망 구성 요소를 제안했는데요, 이 소자는 공간 투영을 경과 시간에 따른 파동 여기와 묶어서 미분 방정식 솔루션 없이도 복소수 상태로 처리할 수 있다고 해요. 그 결과 11가지의 파라미터 맞춤형 작업 중에서 뉴럴 CDE(Neural CDE)보다 9개 작업에서 더 나은 성능을 냈고, 엔비디아(NVIDIA) B200 그래픽처리장치(GPU) 환경에서는 추론 속도를 2630배까지 끌어올렸다는 겁니다. 서브루틴 연산 덕분에 메모리 사용량도 크게 줄어드는 장점이 있는데, 대신 시각 간격을 섞어 버리면 오차가 58.2%에서 77.4%까지 확 늘어난다는 점도 같이 확인됐어요.",
            "topic": "연속 시간 시공간 학습을 위해 감쇠 진동파 기반의 새로운 인공신경망 소자인 다임드 아토믹 웨이브 인테그레이션 뉴런(DAWIN)을 제안하고 그 성능과 안정성을 검증한 연구예요.",
            "one_line": "감쇠 진동파 기반의 연속 시간 신경망 소자를 개발하고 성능을 검증했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "긍정적인 감쇠 계수와 영이 아닌 값으로 제한된 샘플링 간격을 전제로 유계 입력 유계 출력(BIBO) 안정성을 도출했어요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Byunggu Yu, Justin Kim",
          "categories": [],
          "comments": 3,
          "pdf": "https://arxiv.org/pdf/2611.30025"
        },
        {
          "canon_id": "2611.34708",
          "title": "From Shared Patterns to Individual Evidence: Two-Stage Reasoning for Emerging Entities in Temporal Knowledge Graphs",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.34708"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "새로 나온 정보가 적은 데이터에서는 기존 방법들이 한계가 있었는데요",
            "easy1_desc": "시간에 따라 변하는 지식 그래프에서는 처음 등장하는 개체들이 겪는 상호작용 기록이 아예 없다가 갑자기 드문드문 나타나게 되는데요. 기존 방법들은 전체적인 이벤트 기억이 부족하거나 양쪽 역할이 맞지 않아 정답을 제대로 찾지 못하는 문제가 있었다는 거예요. 게다가 드문드문 일어나는 초기 상호작용은 멀리 퍼져 있으면서도 한쪽에 쏠려 있어서 복잡하다는 점도 같이 겹친다는 겁니다.",
            "easy2_title": "공통 패턴과 개별 증거를 두 단계로 나누어 예측하는 방법을 제안했습니다",
            "easy2_desc": "그래서 연구진은 공통된 패턴과 개별적인 증거를 합쳐서 추론하는 인스파이어(INSPIRE)라는 두 단계 예측 틀을 제안했는데요. 첫 단계에서는 전체 후보 목록을 아우르는 기억을 활용해 공통 패턴 예측기를 학습하고, 두 번째 단계에서는 텍스트 의미와 장기 이벤트 통계를 결합한 가벼운 개별 증거 어댑터(EA)를 최적화한다는 거예요. 네 개의 벤치마크 실험을 해봤더니 가장 강력한 기존 방법들보다 신규 개체 순위 지표가 16.73퍼센트에서 88.83퍼센트까지 향상된 것으로 보입니다.",
            "topic": "시간에 따라 변하는 지식 그래프에서 새롭게 등장하는 개체를 두 단계로 나누어 효과적으로 예측하는 방법론에 대한 연구예요.",
            "one_line": "새로운 개체를 두 단계로 추론하는 시계열 지식 그래프 예측 프레임워크를 제안했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Jinchuan Zhang, Lei Gao, Hongyu Jiang, Chong Mu, Chenang Cai, Ke Yan",
          "categories": [
            "cs.AI",
            "cs.CL",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.34708"
        },
        {
          "canon_id": "2611.34698",
          "title": "A Failure-Driven Data Flywheel for Post-Training Vision-Language-Action Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.34698"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "처음 쓰는 플랫폼에서는 모델이 원래 요구사항을 다 못 채운다는 게 문제였죠",
            "easy1_desc": "사전 학습된 VLA(시각·언어·행동) 모델은 새로운 플랫폼에 들어가면 필요한 행동 요구사항을 잘 못 채우는 경우가 많은데요. 대규모로 차량을 굴리는 부대가 없는 팀들은 이 실패를 메울 데이터가 모자라다는 문제가 있거든요. 뭔 소리냐면, 모델을 실제로 써 보고 고치고 싶어도 쓸 만한 데이터가 없어서 발을 구른다는 말이에요. 결국 데이터를 스스로 모으는 구조가 필요하다는 겁니다.",
            "easy2_title": "실패한 곳에 데이터를 더 몰아주는 방식으로 고쳐 봤더니 결과가 달라졌어요",
            "easy2_desc": "그래서 연구진은 실패한 지점을 파고들어 데이터를 모으는 실패 주도 데이터 플라이휠 구조를 만들어 봤는데요. 모델이 자주 틀리는 조건과 난이도에 더 많은 데이터 생성 몫을 얹어 주는 방식이에요. 시뮬레이션과 실제 차량에서 돌려봤더니, 부딪히지 않고 지나가는 비율이 눈에 띄게 올랐다는 장점이 있거든요. 대신 세부 평가를 해 보면 모델마다 아직 브레이크가 늦는 등의 한계도 같이 드러난다는 겁니다.",
            "topic": "VLA(시각·언어·행동) 모델이 새로운 환경에서 실패하는 문제를 해결하기 위해, 실패한 조건에 데이터를 더 몰아주는 실패 주도 데이터 플라이휠 구조를 제안하고 자율주행 환경에서 그 효과를 확인했다는 내용이에요.",
            "one_line": "실패한 조건에 데이터를 집중시키는 학습 구조를 제안하고 자율주행 모델에서 성능을 검증했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "가려진 보행자가 튀어나온 뒤에 브레이크를 밟는 행동은 여전히 제한적이라는 한계가 있어요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [
              "one_line 51자"
            ],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Yuhao Luo, Zihao Sheng, Zilin Huang, Zhengyang Wan, Boyue Wang, Ruolin Yang, Shuai Wang, Sikai Chen",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.34698"
        },
        {
          "canon_id": "2611.34646",
          "title": "REE: A Scientific Research Entrance Exam for AI Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.34646"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI 에이전트의 과학 연구 능력을 어떻게 시험할 것인가",
            "easy1_desc": "연구진은 자율 연구 에이전트가 실험을 반복하며 문제를 해결하는 능력이 커짐에 따라, 이를 평가할 열린 연구 문제와 기존 방식 대비 개선을 측정할 벤치마크가 필요했다고 보았는데요. 이에 따라 5개 과학 분야와 23개 도메인의 100개 열린 연구 문제로 구성된 REE를 도입했다는 겁니다. 모든 문제는 해당 분야의 활발한 연구에서 가져와 전문가 검토를 거쳤다고 하는데요. 쉽게 말하면, AI가 과학 연구를 얼마나 잘 해내는지 공정하게 시험할 수 있는 시험대를 만들었다는 말이에요.",
            "easy2_title": "에이전트에게 12시간을 주었더니 전문가를 뛰어넘었다",
            "easy2_desc": "그래서 연구진이 프론티어 에이전트 4개 중 Claude Opus 5.5와 GPT-6.1 Sol 두 모델을 시험해 봤더니, 각각 문제의 86%와 81%에서 전문가 솔루션을 뛰어넘는 결과가 나왔다고 하는데요. 실행 과정을 살펴보니 평균 두 시간 안에 전문가 솔루션을 넘어섰고, 기존 방법들을 맞춤형으로 조합하는 방식을 주로 썼다는 거예요. 좋은 성과를 거두는 장점이 있지만, 평가는 정해진 조건 속에서 12시간 동안 제한적으로 이루어졌다는 점도 함께 나타난다는 겁니다.",
            "topic": "인공지능(AI) 에이전트의 과학 연구 능력을 평가하기 위해 도입된 벤치마크 REE의 구성과 평가 결과에 대한 설명이에요.",
            "one_line": "AI 에이전트의 과학 연구 능력을 평가하는 REE 벤치마크를 도입하고 성능을 검증했어요.",
            "topic_tag": "AI 에이전트·도구",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Zeqi Zhou, Minghao Liu, Jiarui Liu, Qingcheng Zeng, Rui Yang, Tianyu Liu, Zetao Yang, Wenqiang Zu, Enduo Zhao, Heng-Jui Chang, Lun-Hsin Kuo, Meng-Fu Chen, Haokai Zhao, Weijia Zhang, Jen-Tse Huang, Stephen Huang, Eli Cheung, Zhijing Jin, Mona Diab, Weihao Xuan",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.34646"
        },
        {
          "canon_id": "2611.34635",
          "title": "ZeroHero: Training Small Language Agents from Scratch",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.34635"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "작은 언어 에이전트를 처음부터 키우는 게 얼마나 가능할까",
            "easy1_desc": "연구진은 5천만 개보다 적은 매개변수를 가진 작은 언어 에이전트(Small Language Agents, SLAs)를 처음부터 훈련하는 틀인 제로히어로(ZeroHero)를 도입했는데요, 큰 언어 모델을 전문가로 삼아 성공적인 경로를 모으는 방식으로 작동합니다. 각 환경에서 전문가의 반응을 예측하도록 사전 훈련을 거친 뒤에, 근접 정책 최적화(Proximal Policy Optimization, PPO)를 써서 에이전트 자신의 상호작용으로 후속 훈련을 진행했다는 거예요. 여기서 추론 정렬은 환경 보상에 더해 에이전트가 행동과 함께 만들어내는 언어에 전문가 감독을 보태주는 역할을 하는데요. 쉽게 말하면, 큰 모델이 남긴 성공 기록을 보고 작은 모델이 따라 하면서 스스로 실력을 키우는 셈이라는 말입니다.",
            "easy2_title": "복잡한 환경에서 전문가 수준에 다가가는 성능을 보여줬다",
            "easy2_desc": "연구진은 언어 이해와 생성이 모두 필요한 3가지 다단계 환경에서 이 에이전트들을 평가해 봤는데요, 크래프터(Crafter)와 웹숍(WebShop) 그리고 알프월드 다이얼로그(Alfworld-Dialogue) 과제들을 거치도록 했다는 겁니다. 그 결과 웹숍에서는 전문가 성능에 다가섰고, 크래프터 훈련 롤아웃과 보류된 알프월드 다이얼로그 과제에서는 각각의 시연 전문가를 뛰어넘는 성과를 냈다고 밝혔는데요. 장점은 작은 규모로도 전문가 수준의 복잡한 과제를 해낸다는 점이지만, 대신 사전에 큰 모델의 성공 경로가 꼭 필요하다는 조건이 같이 따라온다는 겁니다.",
            "topic": "큰 언어 모델의 지식을 바탕으로 5천만 개 미만의 매개변수를 가진 작은 언어 에이전트를 처음부터 훈련하고 평가하는 제로히어로 틀에 대한 연구예요.",
            "one_line": "작은 언어 에이전트를 처음부터 훈련하는 제로히어로 틀을 개발하고 평가했어요.",
            "topic_tag": "AI 에이전트·도구",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [
              "5"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Nikita Sorokin, Zoya Volovikova, Alexey Skrynnik, Aleksandr Panov",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.34635"
        },
        {
          "canon_id": "2611.34612",
          "title": "Do We Really Need an LLM for Weight-Space Programming? A Deterministic Forward-Only Paradigm and Its Capability Boundaries",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.34612"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI 모델이 꼭 있어야 하나 의심해 보고 직접 해 봤습니다",
            "easy1_desc": "연구진은 최근 신경망 가중치를 직접 고치는 데 거대 언어 모델(LLM)을 쓰는 연구가 많은데, 과연 LLM이 꼭 필요한지 의문이 들었다고 해요. 그래서 기존 방식을 다시 살펴보니 LLM 없이도 수학적 연산만으로 충분히 할 수 있다는 걸 확인했다는 겁니다. 뭔 소리냐면, LLM이 코드를 짜서 해결하던 일을 정해진 규칙의 파이프라인으로 대신할 수 있다는 말이에요.",
            "easy2_title": "LLM 대신 규칙을 세워 성능은 높이고 연산은 줄였습니다",
            "easy2_desc": "그래서 연구진은 프로빙과 자동 라우팅 등을 결합한 FWSP 방식을 내놓았는데요, 토큰 연산 없이도 자동 라우팅에서 83.3%의 정확도를 보여 33.3%에 그친 27B LLM보다 훨씬 뛰어났다고 해요. 추론 모델을 위해서는 프로텍테드 피셔게이트라는 방식을 써서 DeepSeek-R1-0528-8B 모델의 HumanEval 성능을 84.2%까지 끌어올렸다는 겁니다. 토큰을 23.4%나 아끼면서도 성능은 14.6 pp 높아지는 장점이 있는 반면, 특정 연산 한계와 얽힘 문제 같은 조건들도 함께 따른다는 점을 밝혔어요.",
            "topic": "가중치 공간 프로그래밍에서 거대 언어 모델 없이 수학적 연산과 정해진 규칙만으로 신경망을 수정할 수 있음을 보이고 새로운 FWSP 방식을 제안한 연구예요.",
            "one_line": "LLM 없이 신경망을 고치는 FWSP 방식을 제안하고 성능을 검증했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Lin Yao",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.34612"
        },
        {
          "canon_id": "2611.34576",
          "title": "Procedure Inference as Memory: Learning Recruiter Decision Procedures from OKF-Structured Episodes in Multi-Session Hiring Assistants",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.34576"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "고용 도우미가 과거의 선호와 결정을 어떻게 기억해야 하는가",
            "easy1_desc": "여러 번의 대화로 이루어지는 고용 도우미는 프로젝트와 시간에 따라 변하는 채용 담당자의 취향과 결정 방식을 파악해야 하는데요. 연구진은 대화를 정리하고 관련 사건을 계보에 따라 찾아내는 Open Knowledge Format(OKF) 인덱스 기억 방식을 도입했습니다. 또한 이러한 에피소드에서 프롬프트 반성이나 강화 학습을 거쳐 재사용 가능한 결정 절차를 배우는 Procedure Memory(절차 기억)도 함께 선보였는데요. 쉽게 말하면, 이전 대화들을 구조화해서 필요한 정보를 더 정확히 끄집어내도록 만든 셈이라는 말이에요.",
            "easy2_title": "기억 방식을 바꾸었더니 대화 횟수가 줄고 정확도가 높아졌다",
            "easy2_desc": "그래서 기존의 기억 없는 방식, 전체 이력 문맥, 대화 검색과 비교해 봤더니, OKF 인덱스 검색은 선호도가 겹치는 조건에서 F1 점수 0.93-0.95를 기록하며 전체 이력보다 훨씬 뛰어난 성능을 보였다고 해요. 절차 기억은 대화 턴 수를 기억 없는 방식에 비해 최대 39% 줄여 주는 장점이 있는데, 대신 모델에 따라 시기별로 중요한 증거를 놓치는 경우도 생간다는 점이 함께 나타난다는 겁니다. 쉽게 말하면, 적은 토큰으로 더 빠르게 대화하면서도 복잡한 추론을 해낼 수 있게 되었다고 보입니다.",
            "topic": "다중 세션 채용 도우미를 위해 구조화된 에피소드 기억과 학습된 결정 절차를 도입하여 효율성과 추론 능력을 높이는 연구예요.",
            "one_line": "구조화된 기억과 절차 학습으로 채용 도우미의 효율을 높였다",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Praveen Kumar Bodigutla, Yizhi Zhang, Sai Vivek Kanaparthy, Arup De",
          "categories": [
            "cs.AI",
            "cs.HC",
            "cs.IR"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.34576"
        },
        {
          "canon_id": "2611.34563",
          "title": "On Utilization of Edge-AI for condition monitoring towards predictive maintenance: A use case in dairy processing using explainable AI",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.34563"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "제조 현장을 똑똑하게 바꾸려고 Edge-AI를 써봤습니다",
            "easy1_desc": "연구진은 제조 시스템의 생산성과 자동화를 높이기 위해 IIoT와 AI 기술을 도입해 봤는데요, 유제품 가공 파일럿 공장의 회전 밸브를 대상으로 진동 데이터를 모아서 Edge-AI 기반의 상태 모니터링 체계를 만들어 봤다는 겁니다. 무슨 소리냐면, 공장에서 장비가 망가지기 전에 미리 손을 쓰기 위해 현장 기기에서 직접 데이터를 처리해 보는 방식을 시도했다는 말이에요.",
            "easy2_title": "저전력 센서와 엣지 기기로 예지 보전을 시도했습니다",
            "easy2_desc": "그래서 저전력 IIoT 센서 노드로 진동 데이터를 모으고, 이를 엣지 기기에서 처리하는 방식을 실제로 적용해 봤는데요, 이를 통해 장비가 고장 나기 전에 미리 예측해서 고치는 예지 보전으로 한 걸음 다가갈 수 있었다는 겁니다. 현장에서 직접 데이터를 가볍게 처리한다는 장점이 있는데, 대신 다양한 장비 환경에 맞춰 세밀하게 조율해야 한다는 점도 함께 고려해야 한다는 말이에요.",
            "topic": "유제품 가공 공장의 회전 밸브를 대상으로 저전력 센서와 엣지 기기를 활용해 예지 보전을 위한 Edge-AI 상태 모니터링 체계를 개발한 연구예요.",
            "one_line": "엣지 AI 기반 장비 상태 모니터링 체계를 개발했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Rahul Umesh Mhapsekar, Norah O'Shea, Omer Ali, Steven Davy, Lizy Abraham",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.34563"
        },
        {
          "canon_id": "2611.34407",
          "title": "Agentic Waterfall: An Intent-Driven Information Discovery Framework for Reclaiming User Control in the Attention Economy",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.34407"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "사용자가 직접 원하는 정보를 이끌어 내지 못하고 끌려다녔던 문제",
            "easy1_desc": "연구진은 에이전틱 워터폴 피드(Agentic Waterfall Feed)라는 새로운 문제를 정의했는데요, 그동안은 사용자가 시스템이 던져주는 추천에 그냥 끌려다니기만 했다는 말이에요. 그래서 사용자가 직접 추천 방향을 적극적으로 이끌고 시스템은 사용자의 명시적인 요구와 브라우징 행동에서 변하는 필요를 파악해 맞추도록 만들었습니다. 뭔 소리냐면, 단순히 보여주는 콘텐츠를 소비하는 구조에서 벗어나 사용자가 주도권을 쥐게 바꿨다는 겁니다.",
            "easy2_title": "에이전틱 워터폴 프레임워크를 도입해 추천 성능을 최대 16.1% 높였습니다",
            "easy2_desc": "연구진은 언어 모델 제어기가 사용자의 지속적인 상태를 유지하고 콘텐츠 검색과 순위 매기기를 조율하는 에이전틱 워터폴 프레임워크를 제어해 이 문제를 해결했다고 하는데요, 실제 콘텐츠 메타데이터와 시뮬레이션된 상호작용 이력을 결합한 에이전틱 워터폴 데이터셋도 함께 만들었습니다. 5개의 공개 벤치마크에서 기존의 강력한 기준선들과 비슷한 성능을 유지하면서도, 에이전틱 워터폴 데이터셋에서는 두 가지 평가 모두에서 가장 강한 기준선보다 뛰어난 모습을 보여줬다는 거예요. 쉽게 말하면, 상대적 개선율이 최대 16.1%에 이른다는 겁니다.",
            "topic": "사용자가 직접 추천을 이끌며 개인화된 정보를 찾는 에이전틱 워터폴 프레임워크와 그 평가 방법을 제안한 연구예요.",
            "one_line": "사용자가 주도하는 개인화 정보 탐색 프레임워크를 제안하고 성능을 검증했어요.",
            "topic_tag": "AI 에이전트·도구",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yige Luo, Shining Zhang, Jikun Liu, Hongjiao Qiang, Ran Guan",
          "categories": [
            "cs.AI",
            "cs.IR"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.34407"
        },
        {
          "canon_id": "2611.34254",
          "title": "Crucible: Evaluating LLM Agents in Executable Chemistry Research Environments",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.34254"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "실제 화학 연구 환경에서 LLM 에이전트의 능력을 시험해 봤는데요",
            "easy1_desc": "큰 언어 모델인 LLM들이 화학 지식을 묻는 시험에서는 잘 풀지만, 실제 연구처럼 도구를 직접 쓰고 결과를 해석하는 일은 잘 해내는지 알기 어려웠다는 말이에요. 연구진은 디자인부터 분석까지 화학 연구의 모든 과정을 아우르는 크루시블 벤치(Crucible Bench)를 만들어 이 능력을 시험해 봤는데요. 분자 설계와 합성 계획, 실험 실행 등을 포함해 12개 분야에서 1,078개의 과제를 모아 놓은 거랍니다. 쉽게 말하면, 실제 실험실 환경과 비슷한 조건에서 에이전트가 얼마나 똑똑하게 일하는지 따져 본 셈이에요.",
            "easy2_title": "도구를 쓸 수는 있지만 화학적으로 맞는 결과를 내기는 아직 어렵다고 합니다",
            "easy2_desc": "연구진이 14개의 LLM 에이전트를 시험해 봤더니, 가장 성능이 좋은 모델이 전체 점수 0.545를 받았다고 하는데요. 특히 합성 계획과 폐쇄 루프 최적화 분야가 가장 어렵게 나타났다는 거예요. 전체 성적이 좋다고 해서 최적화까지 잘하는 건 아니라서, 전체 순위 12위인 모델이 최적화에서는 가장 높은 점수를 받기도 했답니다. 에이전트들이 도구를 문제없이 실행하면서도 정작 화학적으로 말이 안 되는 결과를 내놓는 오류가 자주 발견된다는 점도 함께 드러났어요.",
            "topic": "화학 연구 환경에서 LLM 에이전트의 능력을 평가하는 크루시블 벤치(Crucible Bench)를 소개하고 성능을 시험해 본 연구예요.",
            "one_line": "화학 연구 환경에서 LLM 에이전트를 평가하는 벤치를 만들고 성능을 시험했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": "더 강한 모델이 도구 접근으로 더 큰 이득을 얻지만, 화학 소프트웨어를 신뢰성 있게 쓰는 것은 모델이 발전함에 따라 계속 추적해야 할 과제로 남아 있다고 연구진은 밝혔어요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Yinjun Liu, Xinye Li, Ruisen Peng, Lang Gao, Zixiang Xu, Zirui Song, Xiuying Chen",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.34254"
        },
        {
          "canon_id": "2611.34250",
          "title": "MedSkill-E$^{2}$: Evaluating and Evolving Skills for Medical Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.34250"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "규칙을 다 쥐여줘도 왜 못 쓰나 봤더니",
            "easy1_desc": "거대 언어 모델(LLM) 에이전트가 도메인 지식을 쓰려고 규칙을 쥐여줘도 스스로 실행할 때 잘 못 쓰는 일이 생기는데요, 연구진은 이걸 규칙은 주는데 쓰지는 못한다는 뜻의 'EBU(Enable But Underuse)' 현상이라고 불렀어요. 특히 의료 작업에서는 사소한 제약 하나만 놓쳐도 그럴듯하지만 틀린 결과가 나오기 때문에 이 문제가 아주 치명적이라는 거예요. 실제로 12개의 의료 작업 그룹으로 검증해 봤더니, 모든 모델과 도구 조합에서 평균 43.94퍼센트포인트(pp)나 되는 EBU 격차가 확인되었다는 말입니다.",
            "easy2_title": "의료 AI가 규칙을 제대로 쓰도록 피드백으로 고쳐봤어요",
            "easy2_desc": "그래서 연구진은 자율 실행과 명시적 안내에서 나온 실행 피드백을 모아 재사용할 수 있는 기술 지침으로 다듬어주는 'EBU-Evolve'라는 틀을 제안했는데요, 수정된 기술을 쓰면 자율 실행 정확도가 33.33에서 55.17퍼센트포인트(pp)까지 좋아진다는 장점이 있다는 거예요. 게다가 이 개선된 기술은 다른 모델이나 도구로 옮겨 써도 효과가 계속 이어진다는 건데, 대신 모델과 도구에 따라 자율 기술 사용 정확도가 달라져서 모델 순서가 바뀔 수도 있다는 점도 같이 나타났다는 겁니다.",
            "topic": "의료 AI 에이전트가 규칙을 제대로 쓰지 못하는 EBU 현상을 평가하고 이를 개선하기 위해 MedSkill-E2 틀과 EBU-Evolve를 제안한 연구예요.",
            "one_line": "의료 AI 에이전트의 규칙 미사용 문제를 평가하고 개선하는 틀을 제안했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Jingjing Hua, Shaocong Wei, Jianghan Shen, Junzhi Ning, Min Cen, Cheng Tang, Ziyan Huang, Jiepeng Li, Fengshuo Liu, Kangkun Mao, Mouxiao Bian, Yirong Chen, Ming Hu, Jiyao Liu",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.34250"
        },
        {
          "canon_id": "2611.34248",
          "title": "EXPOSURE: Explaining Sources of Uncertainty in Reinforcement Learning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.34248"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "확신을 몰라서 섀플리 값만으로는 부족했거든요",
            "easy1_desc": "강화학습(원인과 결과에 따라 최적의 행동을 찾는 인공지능 학습법)에서 섀플리 값(어떤 특징이 결과에 얼마나 기여했는지 계산하는 값)을 쓰면 어떤 관측 특징이 행동을 이끌어내는지 알 수 있는데요, 신뢰나 확실성은 따로 설명하지 못한다는 문제가 있었거든요. 확실성을 설명하려면 관측 특징이 불확실성에 어떻게 영향을 주는지 알아야 하는데, 기존 방법은 모든 특징 조합에 대한 예측이 필요하다는 거였어요. 결국 중요한 특징이 어디서 불확실성을 만드는지 제대로 짚기 어려웠다는 말이에요.",
            "easy2_title": "마스크 인식 신뢰 네트워크로 불확실성까지 설명해 봤습니다",
            "easy2_desc": "연구진은 그래서 하나의 마스크 인식 신뢰 네트워크로 행동 선택과 섀플리 설명을 모두 해내는 'EXPOSURE'를 제안했는데요, 결과적으로 관측 누락과 환경의 무작위성으로 나눈 반환값의 분산과 마스크된 특징의 신뢰도 엔트로피를 함께 설명할 수 있게 되었다는 겁니다. 틱택토(Tic-tac-toe)와 지뢰찾기(Minesweeper) 실험에서 기대 반환값과 불확실성을 더 정확하게 설명하면서도, 신뢰도 불확실성까지 독보적으로 보여준다는 장점이 있는데요, 대신 정확한 섀플리 값을 다 계산할 수 있는 환경 위주로 검증했다는 한계도 같이 따라온다는 겁니다.",
            "topic": "강화학습에서 에이전트의 행동뿐만 아니라 불확실성과 신뢰도까지 설명할 수 있는 EXPOSURE 모델에 대한 연구예요.",
            "one_line": "마스크 인식 신뢰 네트워크로 강화학습의 불확실성을 설명했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Kiana Farhadyar, Yannick Vogt, Philipp Laur, Ay\\c{c}a \\c{C}elik, Iman Nematollahi, Gabriel Kalweit, Maria Kalweit",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.34248"
        },
        {
          "canon_id": "2611.34247",
          "title": "Did the Model Forecast It, or Already Know It? Evaluating Large Language Models for Novel Drug-Target Prioritisation with a Temporal Knowledge-Graph Oracle",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.34247"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "모델이 진짜 맞힌 건지 옛날 기억을 꺼낸 건지 확인해 봤습니다",
            "easy1_desc": "연구진은 대형 언어 모델(LLM)이 비싼 임상 시험에 들어갈 약물 타깃을 잘 고르는지 확인하려고, 타깃과 질병이 처음 만나는 시점을 날짜별 사건으로 다시 정리해 봤는데요. 이렇게 한 이유는 모델이 학습 기간이 끝난 뒤에 앞으로 일어날 일을 진짜로 예측하는지, 아니면 예전에 배운 기억을 그냥 꺼내 오는 것인지를 따져보기 위해서예요. 쉽게 말하면, 진짜 실력으로 맞힌 건지 과거 시험문화를 외워서 푼 건지 확인하겠다는 말입니다.",
            "easy2_title": "최신 정보를 쥐여줘도 모델은 직접 미래를 내다보기 어렵다는 걸 알게 됐습니다",
            "easy2_desc": "그래서 연구진은 6개 오픈소스 언어 모델을 데리고, 지식 그래프(연결망 정보)를 쥐여주거나 빼면서 내년에 어떤 타깃이 첫 임상 시험에 들어갈지 골라보게 했는데요. 검색 기능이 없으면 모델의 성능이 과거 시험 횟수를 세어보는 단순한 기준과 비슷하다는 결과가 나왔어요. 최신 그래프를 넣으면 성능이 오르긴 하는데, 알고 보니 그 정답 경로에 이미 미래의 시험 날짜가 들어있다는 단점도 같이 드러났다는 겁니다.",
            "topic": "대형 언어 모델이 새로운 약물 타깃을 예측할 때 과거 기억에 의존하는지 미래를 내다보는지 평가하는 방법에 대한 연구예요.",
            "one_line": "약물 타깃 예측 모델이 과거 기억에 의존하는지 시간순 데이터로 평가했어요.",
            "topic_tag": "의료·바이오",
            "limit": "가장 최신 지식 그래프를 쓸 때 모델 성능이 오르지만 그 경로에 이미 정답인 미래의 임상 시험 날짜가 포함되어 있다는 한계가 있습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "의료·바이오",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Pui Chung Siu, Yuan Liang, Claudia Cabrera, Mani Mudaliar, Arkaitz Zubiaga",
          "categories": [
            "cs.AI",
            "q-bio.QM"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.34247"
        },
        {
          "canon_id": "2611.34112",
          "title": "Not Every Input Needs Everything: Unifying Expert Gating, Model Cascades, and Agent Orchestration",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.34112"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "모든 입력에 똑같은 연산을 쓰다 보니 비용이 많이 들고 있었는데요",
            "easy1_desc": "연구진이 거대 모델이나 에이전트 워크플로우를 모든 입력에 그대로 실행하면 계산 비용이나 지연 시간, 비용 면에서 부담이 크다고 봤는데요. 그동안 토큰 수준의 게이팅, 모델 캐스케이드, 멀티에이전트 조율 같은 조건부 연산 연구들이 따로따로 발전해 왔다는 겁니다. 뭔 소리냐면, 비슷한 문제를 다루면서도 서로 다른 분야로 나뉘어 있어서 공통된 문제나 해결책을 찾기 어려웠다는 말이에요.",
            "easy2_title": "2천 편 넘는 연구를 하나로 묶어 살펴봤더니",
            "easy2_desc": "그래서 연구진은 2017년부터 2026년 9월까지 나온 2,289편의 연구를 두 단계로 이루어진 통합 프레임워크 아래서 함께 분석해 봤는데요. 분석해 보니 이산적 하드 선택 방식이 각 단계에서 대부분을 차지했고, 연산 비용 문제가 모든 계층에서 주요 병목 현상으로 나타났다는 겁니다. 에이전트 위임 분야에서 출판량이 가장 빠르게 늘고 있지만, 라우팅 메커니즘을 따로 실험하기 어려워 방법론적 편향 위험도 크다는 점을 함께 지적했어요.",
            "topic": "거대 인공지능 모델과 에이전트 시스템에서 입력에 따라 연산을 다르게 적용하는 조건부 연산 연구들을 하나의 틀로 종합해 분석한 내용이에요.",
            "one_line": "조건부 연산 관련 연구들을 통합 프레임워크로 분석했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Dat Tat Mai, Hung Tran Quy, Thai Viet Pham, James Jin Kang",
          "categories": [
            "cs.AI",
            "cs.LG",
            "cs.MA"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.34112"
        },
        {
          "canon_id": "2611.34011",
          "title": "Honest but Wrong: Formalizing Retraction in the Ethics of Speech Acts",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.34011"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "정직하게 말했어도 나중에 틀린 걸 알게 되면 어떡하냐는 건데요",
            "easy1_desc": "연구진은 정직하게 발언한 내용이 나중에 알고 보니 거짓이었을 때, 과연 도덕적으로 철회를 해야 하는지 그 기준을 살펴봤는데요. FIPA-ACL performative disconfirm 방식을 써서 의무론과 결과주의로 발언을 평가하는 믿음 기반 틀을 철회 상황까지 넓혀 봤다는 거예요. 그 결과, 발언 당시의 진실성을 따지는 의무론의 정직 의무만으로는 이미 뱉은 오류를 철회하라고 강제할 수 없다는 걸 증명했다고 하는데요. 뭔 소리냐면, 거짓말은 아니었지만 상대방이 계속 믿게 두면 안 된다는 새로운 지속 의무를 더해야 한다는 말이에요.",
            "easy2_title": "법률 자문 사례로 검토해 봤더니 결과가 어떻게 달라지나",
            "easy2_desc": "그래서 연구진은 답변 세트 프로그래밍(Answer Set Programming)으로 구현한 법률 자문 사례에 이를 적용해 봤는데요. 의무론과 결과주의 모두 철회가 필요하다고 보지만, 피해를 막기에는 너무 늦은 시점이라면 결과주의에서는 더 이상 철회가 필요 없다고 나온다는 겁니다. 철회를 제때 하면 피해를 막는 장점이 있는데, 타이밍을 놓치면 결과주의적 판단이 바뀐다는 점도 같이 따라온다는 거예요. 쉽게 말하면, 언제 철회하느냐에 따라 도덕적 결론이 완전히 달라진 셈이라는 말이에요.",
            "topic": "정직하게 한 발언이 나중에 틀렸을 때 철회해야 하는 도덕적 근거를 의무론과 결과주의로 분석한 연구예요.",
            "one_line": "틀린 발언의 철회 의무를 의무론과 결과주의로 분석했어요.",
            "topic_tag": "수학·이론",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                false
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "5/6",
            "evidence_all": false,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "수학·이론",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Benjamin Icard, Gauvain Bourgne, Jeanne Bonnaventure, Jean-Gabriel Ganascia",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.34011"
        },
        {
          "canon_id": "2611.33966",
          "title": "PatternMiner: Automated Mathematical Discovery Through LLM-Guided Training and Interpretation of Small Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33966"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 AI 방식들은 각자 한계가 뚜렷했습니다",
            "easy1_desc": "수학 연구를 돕는 AI 방식은 두 가지가 있었는데요, 하나는 거대 언어 모델(LLM)로 텍스트 추론을 하는 방법이고 다른 하나는 좁은 범위의 모델로 데이터를 분석하는 방법이에요. 그런데 첫 번째 방식은 큰 데이터셋을 직접 탐색하기 어렵고, 두 번째 방식은 단순한 패턴을 찾는 데 머문다는 한계가 있거든요. 쉽게 말하면, 두 방식 모두 복잡하고 방대한 수학적 탐구를 혼자서 완벽하게 해내기엔 부족했다는 말이에요.",
            "easy2_title": "두 방식을 합쳐서 새로운 수학 정리를 증명해 냈습니다",
            "easy2_desc": "그래서 연구진은 두 방식을 합친 패러다임인 'PatternMiner'라는 시스템을 선보였는데요, AI 에이전트가 데이터를 만들고 모델을 학습시킨 뒤 해석해서 추론을 끌어내도록 만들었어요. 그 결과 대수조합론의 유명한 양수성 문제 5가지에 적용해 슈베르트 양수성과 사영, 새로운 문자열 계산 공식 등 여러 새로운 정리들을 증명해 냈거든요. 자동화된 탐색으로 새로운 수학적 발견을 이끌어낼 수 있다는 장점이 있는 반면, 과정에서 자주 나타나는 실패 유형도 함께 분석했다는 점을 밝혔어요.",
            "topic": "대형 언어 모델과 기계 학습 모델을 결합해 새로운 수학적 정리를 자동으로 발견하고 증명하는 시스템인 패턴마이너(PatternMiner)를 소개하는 내용이에요.",
            "one_line": "AI 모델을 결합해 새로운 수학 정리를 자동으로 발견하는 시스템을 만들었어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Michael Ruofan Zeng, Junaid Hasan, Xuanyu Yang, Emily Xia Meng, Henry Kvinge",
          "categories": [
            "cs.AI",
            "math.CO"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33966"
        },
        {
          "canon_id": "2611.33909",
          "title": "EGSE: Evidence-Grounded Skill Evolution for Medical Reasoning Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33909"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "지난 경험을 그대로 쓰려니 엉뚱한 실수가 숨어 있었거든요",
            "easy1_desc": "의료 AI(인공지능) 모델과 도구를 함께 쓰는 의학 에이전트는 예전 경험을 다시 쓰기가 어려웠는데요, 맞는 답이 나왔어도 속으로는 추론이나 도구가 엉켰을 수 있고 지어낸 조언에는 근거가 없거나 비슷한 사례도 진단 방법이 완전히 다르기 때문이에요. 뭔 소리냐면, 겉보기만 비슷하다고 무작정 옛날 방식을 가져다 쓰면 오히려 위험하다는 말이에요.",
            "easy2_title": "근거가 탄탄한 기술만 골라서 재사용하는 틀을 만들었어요",
            "easy2_desc": "그래서 연구진은 과거 대화를 근거 있는 조건부 작업 흐름으로 바꾸고 검증된 갱신으로 기술 도서관을 다듬는 EGSE(Evidence-Grounded Skill Evolution)라는 틀을 제안했는데요, 성공과 실패를 비교해서 쓸모 있는 지침을 뽑아내고 도서관에 더할 때도 원천 근거와 실행을 철저히 확인한다는 거예요. 이렇게 하면 흉부 엑스레이 4개 데이터셋에서 기존 에이전트보다 추론 정확도가 높으면서도 도구 호출은 줄어드는 장점이 있는 반면, 과정이 복잡해진다는 점도 같이 따라온다는 겁니다.",
            "topic": "의학 추론 에이전트의 과거 경험을 근거 기반 조건부 작업 흐름으로 발전시켜 정확도를 높이는 EGSE 틀에 대한 연구예요.",
            "one_line": "근거 기반 기술 발전 틀을 제안해 의학 추론 에이전트의 정확도를 높였어요.",
            "topic_tag": "AI 에이전트·도구",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Mingyuan Li, Tong Jia, Ziyuan Yang, Wenbo Qi, Haoran Wang, Jie Gui, Baosheng Yu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33909"
        },
        {
          "canon_id": "2611.33879",
          "title": "FORK: Co-Evolving Safe Disclosure and Decision Skills Against Attackers Who Read Every Refusal",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33879"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "거절 메시지가 공격자에게 힌트가 된다는 걸 파악했습니다",
            "easy1_desc": "대형 언어 모델(LLM) 에이전트의 행동을 안전장치가 막을 때 그 거절 메시지가 관찰하는 공격자에게 그대로 노출되는데요, 툭 던지는 거절은 일반 사용자를 복구하지 못하게 만들고 친절한 설명은 공격자에게 다음 시도 힌트를 준다는 말이에요. 연구진은 이걸 안전 공개(safe disclosure) 문제로 보고, 공격 성공률을 높이지 않으면서 허가된 작업만 복구할 수 있는지를 살펴봤는데요, 문제는 공격자가 어떻게 반응할지 손으로 쓴 규칙만으로는 예측하기 어렵다는 겁니다. 쉽게 말하면, 막기만 하면 사용자가 불편하고 알려주면 공격당하는 딜레마인 셈이에요.",
            "easy2_title": "포크(FORK)를 만들어 공격 성공률은 낮추고 유용성은 지켰습니다",
            "easy2_desc": "그래서 연구진은 모든 메시지를 읽는 공격자와 함께 안전장치의 언어적 결정 및 공개 기술을 함께 진화시키는 포크(FORK)라는 방식을 도입했는데요, 취약한 메시지와 허용된 결정으로 그래픽 없는 수정 근거를 얻어 자연어 기술 라이브러리를 고친다는 거예요. 네 가지 벤치마크로 평가해 봤더니, 포크-월드(FORK-World)에서 적응형 공격에 따른 공격 성공률(ASR)을 78.4%에서 14.1%로 줄이면서 유용성은 85% 이상으로 유지했다는 겁니다. 훈련 때 보지 못한 환경인 엠티-에이전트리스크(MT-AgentRisk)에서도 공격 성공률을 70.6%에서 9.1%로 낮추고 93.1%의 유용성을 지켰다는 장점이 있는데, 대신 공격자의 행동을 시뮬레이션하며 함께 진화해야 하므로 설계 과정이 복잡해진다는 점도 같이 따라온다는 말이에요.",
            "topic": "공격자가 모든 거절 메시지를 읽는 상황에서 LLM 에이전트 안전장치의 결정과 공개 기술을 함께 진화시켜 공격 성공률을 낮추는 포크(FORK) 방법을 제안한 내용이에요.",
            "one_line": "공격자에 맞서 안전장치 기술을 함께 진화시키는 포크를 제안했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Hieu Man, Chao Shang, Rui Dong, Devang Kulshreshtha, Yanjun Qi, Sandesh Swamy",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33879"
        },
        {
          "canon_id": "2611.33836",
          "title": "Can Its Own Misses Teach an MLLM to Find Small Brain Metastases?",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33836"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "작은 뇌 전이암을 잘 못 찾는 멀티모달 대형 언어 모델의 한계",
            "easy1_desc": "다중모달 대형 언어 모델(MLLM)이 의료 영상 판독에 쓰이고 있지만, 0.1 mL 이하의 작은 뇌 전이암(Brain metastases) 같은 작은 이상 부위를 찾는 데는 여전히 약하다는 문제가 있었는데요. 실제로 384 픽셀 해상도에서 0.1 mL 병려는 시각 토큰 하나의 4분의 1도 안 되기 때문에, 기존의 최고 모델들도 0.1~1 mL 크기의 병려는 30%도 채 찾지 못한다는 거예요. 기존 데이터셋으로 미세 조정을 해봐도 다른 곳으로 잘 옮겨가지 않고, 단 하나의 점수에 의존해 고치려다 보니 발전 속도도 느리다는 겁니다.",
            "easy2_title": "자신의 실수를 스스로 분석해 성능을 끌어올리는 란턴 프레임워크",
            "easy2_desc": "그래서 연구진은 MLLM이 자신이 놓친 실수로부터 스스로 재귀적으로 학습하는 프레임워크인 란턴(LANTERN, Lesion-finding AgeNt Through Error-driven Recursive learNing)을 도입했는데요. 모델이 놓친 모든 병려의 원인을 분석하고, 대형 언어 모델(LLM) 멘토가 네 가지 단계를 수정하며, 테스트 데이터 없이 미리 고정된 규칙에 따라 유지할 것을 고르는 오류 주도 순환 방식을 쓴다는 거예요. 15번의 자동화된 과정을 거친 결과, 브라츠-메트(BraTS-MET) 데이터셋에서 스캔당 거짓 양성 1개 조건일 때 기존 75%였던 탐지율이 94%로 크게 올랐고 0.1~1 mL 크기 병려는 91%까지 찾게 되었다는 겁니다. 성능이 크게 좋아진다는 장점이 있지만, 모델 자체의 반복 학습 과정에 의존해야 한다는 점도 함께 따른다는 말이에요.",
            "topic": "멀티모달 대형 언어 모델(MLLM)이 자신이 놓친 의료 영상 속 작은 병려의 원인을 분석해 스스로 성능을 높이는 란턴(LANTERN) 프레임워크를 개발하고 그 효과를 확인한 연구예요.",
            "one_line": "실수를 원인별로 분석해 스스로 성능을 높이는 란턴 프레임워크를 개발했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yixuan Duan, Kexin Geng, Hanwen Xu, Wei Qiu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33836"
        },
        {
          "canon_id": "2611.33822",
          "title": "MetaDecomp: Adaptive Task Decomposition via Meta-Learned Procedural Memory",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33822"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 경험을 쌓아두기만 하면 왜 문제였나",
            "easy1_desc": "긴 호흡의 작업에서 예전 경험을 다시 쓰려면 그냥 성공한 절차를 저장해 두는 것만으로는 부족한데요, 언어 에이전트가 어떤 절차가 언제 적용되는지 또 실행되면서 얼마나 남았는지를 구분해야 하기 때문이에요. 그래서 연구진은 적응형 작업 분할을 위한 맥락 안 메타 학습 프레임워크인 메타디컴프(MetaDecomp)를 도입해 작업 상대적 상태 공간과 재사용 가능한 절차를 함께 학습하도록 했답니다. 쉽게 말하면, 옛날에 성공했던 기억을 그냥 꺼내 쓰는 게 아니라 지금 상황에 맞게 쪼개는 법을 같이 배운다는 거예요.",
            "easy2_title": "기억을 상황에 맞게 쪼개 봤더니 무엇이 달라졌나",
            "easy2_desc": "테스트할 때 기억을 고정한 상태로 환경 피드백을 받아 초기 분할을 다듬고 고쳐 봤는데요, 비교 대상들과 맞붙었을 때 다섯 가지 세팅 중 네 곳에서 가장 높은 평균 성능을 기록했다고 해요. 예를 들면 큐웬3-4B(Qwen3-4B)를 쓴 알프월드(ALFWorld) 환경에서 86.3% 성공률을 보였는데요, 추론 토큰도 리액트(ReAct)나 오토라인(AutoRefine)보다 적게 쓴다는 장점이 있어요. 대신 초기 스키마를 고정하거나 과거 재투영을 빼 버리면 성능이 떨어진다는 단점도 같이 나타난다는 겁니다.",
            "topic": "언어 에이전트가 긴 작업에서 과거 경험을 효율적으로 활용할 수 있도록 기억을 상태와 절차로 나눠 학습하고 조절하는 메타디컴프(MetaDecomp) 프레임워크에 대한 연구예요.",
            "one_line": "기억을 상태와 절차로 나눠 학습하는 메타디컴프를 제안했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Ziyi Wang, Yixiao He, Yichen Wu, Ruite Lu, Jiayu Wang, Ying Wei",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33822"
        },
        {
          "canon_id": "2611.33818",
          "title": "Spectral Optimal Transport for Dynamics-Aware Sign Language Generation",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33818"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "말을 수화 동작으로 바꾸는 인공지능이 왜 문제였나",
            "easy1_desc": "글을 수화 동작으로 바꾸는 기존 인공지능(SLG, Sign language generation)에서는 최적 운송(OT, Optimal transport) 방식을 써왔는데요, 여기에 의미를 더 정확히 맞추려고 분류기 없는 안내(CFG, Classifier-free guidance)를 같이 쓰면 서로 부딪히는 문제가 생겼다는 거예요. 조건에 따라 가르칠 때 하나의 노이즈가 서로 다른 움직임 동역학을 가진 목표 동작들과 짝을 이루면서, 결국 의미를 잡는 데 방해가 된다는 말이에요. 쉽게 말하면, 두 가지 좋은 기술을 섞어 쓰려다 보니 오히려 방향이 안 맞아서 동작이 어그러진 셈이라는 겁니다.",
            "easy2_title": "주파수 구조를 더한 새로운 방식으로 무엇을 달라지게 했나",
            "easy2_desc": "그래서 연구진은 동작 공간 비용에 주파수 특징 거리를 더한 스펙트럼 최적 운송(SOT, Spectral Optimal Transport) 방식을 제안했는데요, 이를 통해 목표 동작의 시간 및 주파수 구조 쪽으로 연결을 다시 조절해서 CFG를 쓸 때의 성능을 끌어올렸다는 겁니다. 실험을 해봤더니 정량적, 정성적 결과 모두에서 제안한 방법이 더 효과적이라는 점이 증명되었다고 해요. 동작이 훨씬 자연스러워진다는 장점이 있는데, 대신 주파수 특징을 맞추는 계산 과정이 더해진다는 점도 같이 고려해야 한다는 거예요.",
            "topic": "글을 수화 동작으로 바꿀 때 발생하는 충돌을 해결하기 위해 스펙트럼 최적 운송(SOT) 방식을 제안하고 그 효과를 확인한 연구예요.",
            "one_line": "스펙트럼 최적 운송 방식을 도입해 수화 생성 성능을 높였어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Nabeela Khan, Bowen Wu, Runwu Shi, Hanlong Li, Benjamin Yen, Carlos Toshinori Ishi, Kazuhiro Nakadai",
          "categories": [
            "cs.AI",
            "cs.CV"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33818"
        },
        {
          "canon_id": "2611.33794",
          "title": "Keep or Roll Back? Out-of-Loop Judges for Self-Improving VLA and End-to-End Embodied Policies",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33794"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "안에서 판단하면 왜 속아 넘어가는지 짚어봤습니다",
            "easy1_desc": "로봇이나 자율주행 모델이 스스로 경험을 모으고 다시 학습하는 자기 개선 과정에서, 성능을 평가하는 심사위원이 보통 같은 안쪽 판에 있어서 문제가 생기는데요. 연구진은 이를 살펴봤더니 두 가지 거짓 성능의 원인이 나온다는 걸 확인했습니다. 하나는 내부 심사위원 자체가 틀린 경우고, 다른 하나는 안에서 좋아진 점이 보이지 않는 다른 조건으로 넘어가면 통하지 않는 경우라는 말이에요. 쉽게 말하면, 내부 평가만 믿으면 착각에 빠지기 쉽다는 겁니다.",
            "easy2_title": "바깥에 따로 세운 심사위원으로 진짜 나아졌는지 가려냅니다",
            "easy2_desc": "그래서 연구진은 개선하려는 시스템이 볼 수도 없고 손댈 수도 없는 바깥쪽 심사위원을 둔 평가 틀인 실드루프(SealedLoop)를 도입했는데요. 순차 검증을 거쳐 진짜 성능이 좋아졌을 때만 새 정책을 채택하는 방식입니다. LIBERO 조작, NAVSIM 주행, 그리고 실제 차량 실험에서 이 방식을 써 봤더니 기존 내부 평가보다 더 나은 정책을 얻을 수 있었다는 장점이 있는데요, 대신 바깥쪽 검증을 거쳐야 하므로 절차가 까다로워진다는 점도 함께 따라온다는 겁니다.",
            "topic": "내부 평가의 한계를 짚고 바깥쪽 심사위원을 통해 로봇과 자율주행 정책이 진짜로 나아졌는지 검증하는 평가 틀인 실드루프를 제안했어요.",
            "one_line": "바깥쪽 심사위원으로 신뢰할 수 있는 자기 개선 평가 틀을 제안했어요",
            "topic_tag": "AI 안전·평가",
            "limit": "실제 차량 실험에서 강화된 버전이 곡선 구간을 더 멀리 주행하기는 했으나 둘 다 완주하지는 못했습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Zilin Huang, Zhengyang Wan, Kangan Qian, Zihao Sheng, Sikai Chen",
          "categories": [
            "cs.AI",
            "cs.CV",
            "cs.RO"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33794"
        },
        {
          "canon_id": "2611.33715",
          "title": "KeyDeck: Multi-Paper-to-Slide Generation via Cross-Paper Synthesis and Reference-Guided Personalization",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33715"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "여러 논문을 하나로 엮으려니 관계를 찾고 입맛에 맞추기가 참 어렵더라",
            "easy1_desc": "여러 연구 논문에서 정보를 뽑아 하나의 발표 자료로 만드는 다중 논문 슬라이드 생성 작업은 크게 두 가지 문제가 있는데요, 첫째는 여러 자료의 관계를 파악해 자연스럽게 엮어야 한다는 점이고, 둘째는 발표자마다 원하는 구성이나 강조점이 달라서 개인 맞춤형 기능이 꼭 필요하다는 거예요. 쉽게 말하면, 여러 글을 하나로 자연스럽게 합치면서도 사람마다 다른 취향을 맞추기가 까다롭다는 셈이에요.",
            "easy2_title": "논문 분석과 맞춤 설정을 합친 툴을 만들어 성능을 높여 봤습니다",
            "easy2_desc": "그래서 연구진은 개별 논문과 여러 논문 사이의 관계를 함께 분석해 자연스러운 흐름을 만들고, 발표자의 취향까지 반영하는 시스템인 KeyDeck을 제안했는데요, 100개의 전문가 작성 발표 자료로 이뤄진 평가 셋인 KeyBench를 통해 확인해 봤더니 기존 방식보다 품질과 만족도 면에서 더 뛰어난 결과를 보였다고 해요. 슬라이드 제작 속도가 빨라지는 장점이 있는데, 대신 다양한 발표자의 선호도를 얼마나 정확히 읽어내느냐에 따라 결과가 달라질 수 있다는 점도 같이 따라온다는 겁니다.",
            "topic": "여러 연구 논문을 바탕으로 발표 자료를 통합 생성하고 발표자의 성향까지 맞춤형으로 반영하는 프레임워크인 KeyDeck을 소개하는 내용이에요.",
            "one_line": "여러 논문을 통합해 슬라이드를 만드는 프레임워크를 개발했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Tarik Can Ozden, Sachidanand VS, Ram Prakash Reddy Motati, Ozgur Kara, Dilek Hakkani-T\\\"ur, Junho Kim, James Matthew Rehg",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33715"
        },
        {
          "canon_id": "2611.33707",
          "title": "P-FedSkill: A Personalized Federated Skill Learning Framework under Task Heterogeneity",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33707"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "에이전트 기술을 모아 쓰고 싶었는데 각자 환경이 달라서 문제가 생겼거든요",
            "easy1_desc": "에이전트 성능을 높이려고 기술 학습을 하는데요, 데이터에 민감한 정보가 들어 있어서 그냥 공유할 수가 없다는 문제가 있었거든요. 그래서 궤적을 압축해서 서버에 올리는 연합 기술 학습이라는 방법을 썼는데요, 문제는 기존 방식이 각 클라이언트의 서로 다른 환경이나 작업은 생각하지 않고 기술이 비슷한지만 보고 섞었다는 거예요. 쉽게 말하면, 내게 꼭 필요한 기술인지 따져보지 못해서 오히려 성능이 떨어질 수도 있었다는 말이에요.",
            "easy2_title": "내 작업에 딱 맞는 기술만 골라 쓰게 해주는 방식을 만들어 봤습니다",
            "easy2_desc": "그래서 연구진은 P-FedSkill이라는 개인화된 연합 기술 학습 프레임워크를 제안했는데요, 먼저 로컬 기술 추출로 궤적에서 기술 패치와 실행 결과를 뽑아내거든요. 그다음 개인화된 기술 선택으로 각 작업에 어떤 패치가 잘 맞는지 평가해서 맞춤형 기술 세트를 만들어 주고요, 마지막으로 작업 인식 기술 라우팅으로 알맞은 기술 패치들을 골라 에이전트 실행을 이끌어 준다는 거예요. 실험을 해봤더니 효과가 잘 나타났다고 하는데요, 앞으로 에이전트들이 각자 환경에 더 알맞게 기술을 나눠 쓸 수 있게 될 것으로 보입니다.",
            "topic": "각기 다른 환경을 가진 클라이언트들이 민감한 데이터를 공유하지 않으면서도 자신에게 꼭 맞는 기술을 골라 쓸 수 있게 해주는 개인화된 연합 기술 학습 프레임워크에 대한 연구예요.",
            "one_line": "서로 다른 작업 환경에 맞춘 개인화된 연합 기술 학습 프레임워크를 제안했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Zehang Lin, Jiayi Ji, Rongrong Ji",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33707"
        },
        {
          "canon_id": "2611.33706",
          "title": "EVA: Evidence-seeking Visual Agent for Hallucination-Resistant Multimodal Reasoning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33706"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "시각적 가정만 믿다 보니 엉뚱한 답을 냈습니다",
            "easy1_desc": "멀티모달 대형 언어 모델(MLLM)이 엉뚱한 답을 내놓는 건 눈으로 본 것을 제대로 확인하지 않고 그냥 넘겨버리기 때문인데요. 스스로 돌아보거나 여러 에이전트가 토론을 해봐도 처음의 틀린 시각적 가정에 의지하면 결국 잘못된 결론을 더 굳히게 된다는 거예요. 게다가 외부 시각 도구를 써보려고 해도 모델이 엉뚱한 도구를 고르거나 잘못된 값을 넣거나 아예 얻어낸 증거를 무시해 버리는 문제가 생기거든요. 쉽게 말하면, 눈에 보이는 것을 의심 없이 믿다가 도구까지 엉터리로 써서 스스로 거짓말을 키운 셈이라는 말이에요.",
            "easy2_title": "증거를 직접 찾고 검증하는 에이전트를 만들었습니다",
            "easy2_desc": "그래서 연구진은 멀티모달 추론 과정을 직접 증거를 모으고 검증하는 방식으로 바꾼 에이전트인 EVA를 제안했는데요. 중간에 본 것을 바탕으로 도구 고르기와 값을 계속 고쳐서 도구를 더 믿을 수 있게 만들고, 마지막 답이 모은 증거와 잘 맞는지 확인하는 방법도 넣었어요. 복잡한 문제는 도구를 쓰지만 쉬운 문제는 바로 풀어서 빠르기도 지켰다는 장점이 있는데, 대신 도구를 언제 쓸지 정확히 나누는 과정이 꼭 필요하다는 점도 같이 따라온다는 겁니다.",
            "topic": "멀티모달 대형 언어 모델의 헛소리 문제를 해결하기 위해 증거를 직접 찾고 검증하는 에이전트인 EVA를 제안한 연구예요.",
            "one_line": "증거 수집과 검증을 결합한 시각 에이전트 EVA를 개발했어요.",
            "topic_tag": "AI 에이전트·도구",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Ting Lei, Yu Chen, Yang Liu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33706"
        },
        {
          "canon_id": "2611.33679",
          "title": "Faster and Better Query (FBQ): Learning Future-Position Probes from the First Generated Token",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33679"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "첫 토큰만 보고 미래를 가늠해야 하는 상황이었거든요",
            "easy1_desc": "대형 언어 모델(LLM)이 사전 학습이 끝나는 시점에 프롬프트의 키와 값을 지워야 할 때, 앞으로 나올 질문을 모르는 상태에서 무엇을 남길지 정해야만 했는데요. 초안을 미리 만들어 보는 방법이 있긴 한데, 이 과정에서 추가적인 자기회귀 단계가 필요해서 비용이 늘어난다는 단점이 있어요. 그래서 연구진은 첫 번째 출력 토큰의 임베딩을 그대로 활용해 미래의 디코딩 질문을 흉내 내는 저비용 가짜 질문을 만들 수 있을지 시험해 봤다는 겁니다. 쉽게 말하면, 정보가 부족한 상태에서 첫 단추만 보고 다음을 짐작해야 하는 까다로운 상황이었다는 말이에요.",
            "easy2_title": "더 빠르고 나은 쿼리(FBQ) 방식으로 추가 연산을 줄였어요",
            "easy2_desc": "그래서 연구진은 첫 번째 토큰을 여덟 번 복사해서 쓰는 기존의 FTQ-8 방식에서 출발해, 첫 임베딩을 살리면서 나머지 일곱 자리마다 더할 오프셋을 학습시키는 Faster and Better Query(FBQ)를 개발했는데요. 전체 캐시가 있는 상태에서의 평균 프롬프트 주의를 예측하도록 이 오프셋들을 학습시켰다는 겁니다. LongBench 시험에서 FBQ는 여덟 단계의 룩어헤드 Q-캐시와 비슷한 수준의 성능을 보이면서도, 단 한 번의 순방향 패스만으로 모든 프로브 쿼리를 계산해 낸다는 장점이 있어요. 결과적으로 추가 연산 비용을 크게 낮추면서도 필요한 성능을 유지하게 되었다는 셈이에요.",
            "topic": "대형 언어 모델이 프롬프트 캐시를 효율적으로 관리하기 위해 첫 번째 생성 토큰으로부터 미래 위치 프로브를 학습하는 Faster and Better Query(FBQ) 방식을 제안한 논문이에요.",
            "one_line": "첫 토큰 임베딩을 활용해 미래 디코딩 쿼리를 예측하는 FBQ를 제안했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Jiankun Zou, Daixing Chen, Tongtong Yuan",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33679"
        },
        {
          "canon_id": "2611.33664",
          "title": "SlicePlanner: Logic-Guided Agentic AI for Online QoS-Aware Network Slicing in Open RAN",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33664"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "실시간 트래픽에 맞춰 망을 바꾸고 싶었는데요",
            "easy1_desc": "개방형 무선 접속망(O-RAN, Open Radio Access Network)에서 서비스 수준 협약(SLA, Service Level Agreement) 규칙을 지키면서 실시간 트래픽에 따라 망을 바꾸는 일이 필요한데요. 기존의 데이터만 쓰는 제어 방식은 계속 다시 학습하지 않으면 안전성을 제대로 보장하기가 어렵다는 문제가 있었거든요. 쉽게 말하면, 변화하는 상황에 맞추면서도 오류를 막기가 까다로웠다는 말이에요.",
            "easy2_title": "논리 규칙을 쓰는 에이전트를 붙여서 해결했습니다",
            "easy2_desc": "그래서 연구진은 실시간 데이터와 명시적인 제약을 함께 활용하는 슬라이스플래너(SlicePlanner)라는 논리 유도형 폐루프 틀을 만들었는데요. 실제로 통신 환경에서 검증해 봤더니, 기존의 정적 방식보다 SLA 지연 위반을 최대 86%까지 줄이고 심층 강화학습(DRL, Deep Reinforcement Learning) 방식보다도 50%나 낮췄다는 겁니다. 데이터를 다시 학습하지 않고도 비슷한 셀 처리량을 유지하면서 투명한 결정을 내릴 수 있다는 장점이 있는데요, 대신 두 에이전트가 협력하는 구조를 거쳐야 한다는 점이 같이 따라온다는 겁니다.",
            "topic": "오픈랜(O-RAN) 환경에서 서비스 수준 협약(SLA)을 안전하게 지키기 위해 논리 규칙과 두 에이전트를 쓰는 망 조율 틀을 제안한 연구예요.",
            "one_line": "논리 규칙 기반의 두 에이전트로 망 슬라이싱 지연을 줄였다.",
            "topic_tag": "전력망·계통",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "전력망·계통",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Adhwaa Al-Chaab, Ayman Younis, Dario Pompili",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33664"
        },
        {
          "canon_id": "2611.33639",
          "title": "How Much Effort Does an AI Code Reviewer Need? Evidence from Claude 5.5 Models on Plausible-but-Wrong Patches",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33639"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI 리뷰어가 똑똑한 코드를 검사할 때 노력을 얼마나 쏟아야 할까",
            "easy1_desc": "연구진은 AI 코딩 에이전트가 빠르게 코드를 짜 주면서 생기는 검토 부담을 덜기 위해 AI 리뷰어를 붙이는데요, 추론 모델들이 비용과 꼼꼼함을 어떻게 조절하는지 궁금해서 실험해 봤어요. 시험은 통과했지만 더 강한 시험에는 떨어지는 가짜 같은 진짜 코드 패치 90개를 골라서 Claude Opus 5.5, Sonnet 5.5, Haiku 5.5 모델이 각각 낮음, 중간, 높음 노력 수준으로 검토하게 만들었거든요. 그 결과 총 55개는 틀렸고 35개는 맞았다고 합니다. 쉽게 말하면, 노력을 높일수록 틀린 패치를 덜 받아준다는 걸 확인한 셈이에요.",
            "easy2_title": "노력을 중간으로 줄여도 비용은 아끼면서 성능은 유지되는지 확인했다",
            "easy2_desc": "그래서 연구진은 중간 노력이 높은 노력과 비슷한 성능을 내면서 비용을 얼마나 아끼는지 따져봤는데요, Opus 모델은 중간 노력이 높은 노력과 15% 포인트 이내로 차이가 나면서 비용은 20% 줄었다고 해요. 다만 사전 등록했던 목표인 30%에는 조금 못 미쳤다는 단점도 있는데요, Sonnet과 Haiku는 비용을 각각 39%, 51% 줄였지만 성능이 비슷하다는 걸 입증하지는 못했다고 합니다. 쉽게 말하면, 모델마다 비용을 줄이는 효과는 달랐지만 노력을 높일수록 거절하는 능력이 확실히 늘어난다는 거예요.",
            "topic": "AI 코드 리뷰어가 올바른 패치를 골라내기 위해 어느 정도의 노력과 비용이 필요한지 분석한 연구예요.",
            "one_line": "AI 코드 리뷰어가 틀린 패치를 잡는 데 필요한 노력과 비용의 관계를 분석했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "틀린 패치 55개 중 32개는 실패한 테스트가 요구하지 않는 문제였을 수 있으며, 이들을 빼면 어떤 모델에서도 정확도 가설이 성립하지 않는다고 해요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [
              "0.45",
              "0.49",
              "0.51",
              "0.65",
              "0.67",
              "0.78"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Zax Shen, Hanling Zhang, Zixu Wang",
          "categories": [
            "cs.AI",
            "cs.LG",
            "cs.SE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33639"
        },
        {
          "canon_id": "2611.33617",
          "title": "Controllable CAD Generation and Interactive Editing of Fluid Rotors",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33617"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "유체 회전 기계 회전자마다 설계 과정이 달라 고치고 다시 쓰기 힘들었어요",
            "easy1_desc": "컴퓨터 지원 설계(CAD)는 유체 회전 기계 회전자의 기하학적 기초를 제공하는데요, 문제점은 모델마다 서로 다른 모델링 과정을 거쳐야 한다는 거예요. 그러다 보니 원래 설계 의도대로 모양을 바꾸거나 기존 모델을 다시 쓰기가 어렵다는 말이지요. 쉽게 말하면, 매번 새로운 방식으로 설계해야 해서 유연성이 떨어진 셈이라는 겁니다.",
            "easy2_title": "에이전트가 직접 해석하고 조작하는 통합 프레임워크를 도입했어요",
            "easy2_desc": "그래서 연구진은 베인크래프트(VaneCraft)라는 에이전트 기반 프레임워크를 도입했는데요, 통합된 분석 표현을 통해 회전자를 만들고 거꾸로 복구하며 편집까지 할 수 있게 만들었다는 거예요. 에이전트가 설계 요청을 해석해서 기하학적 모델링 작업을 실행하는 방식인데요, 기존 CAD를 똑같은 기하학적 제어로 바꿔서 다시 만들고 계속 고칠 수도 있다는 장점이 있어요. 대신 복잡한 미분 방정식과 변환 과정을 거쳐야 한다는 점도 같이 따라온다는 겁니다.",
            "topic": "유체 회전 기계 회전자를 위한 에이전트 기반의 제어 가능하고 편집 가능한 CAD 생성 프레임워크를 개발한 연구예요.",
            "one_line": "에이전트 기반 회전자 CAD 생성 프레임워크를 개발함",
            "topic_tag": "AI 에이전트·도구",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Shen Chen, Lei Li, Jiajun Sun, Zitian Wang, Huaping Zhang, Peng Wu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33617"
        },
        {
          "canon_id": "2611.33594",
          "title": "Aligned Machine: A Benchmark for Evaluating Multimodal Embedding Similarity via Human Comparative Judgements",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33594"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "사람들이 실제로 느끼는 의미와 모델이 생각하는 의미가 잘 맞는지 알기 어려웠습니다",
            "easy1_desc": "임베딩 모델이 검색이나 추천에 널리 쓰이지만, 이 모델들의 유사도 판단이 사람이 의미를 이해하는 방식을 그대로 반영하는지 검증할 믿을 만한 방법이 부족했는데요. 기존 벤치마크들은 전문가가 매긴 정적이고 단순한 등급에 기대어 왔기 때문에, 꾸준하고 확실한 데이터를 얻기 어렵고 규모를 키우기도 힘들었다는 거예요. 뭔 소리냐면, 사람이 진짜로 느끼는 바를 반영하는지 평가할 마땅한 기준이 없었다는 말입니다. 결국 기존 방식은 확장성이 떨어지고 일관된 평가가 어렵다는 단점이 있는 셈이에요.",
            "easy2_title": "참여형 플랫폼으로 사람들의 선호 데이터를 모아 모델을 평가해 봤습니다",
            "easy2_desc": "그래서 연구진은 누구나 참여할 수 있는 대화형 플랫폼인 Aligned Machine을 만들어, 사람들이 직접 비교하며 쌓은 데이터를 바탕으로 한 인간 일치 유사도 벤치마크(HASB)를 선보였는데요. 참가자들이 두 쌍의 항목 중 어느 쪽이 더 비슷한지 고르는 쉬운 방식을 써서 깔끔한 선호 데이터를 모았다는 겁니다. 초기 115명의 참가자가 2,875개의 레이블된 쌍을 모았고, 이를 통해 12개의 임베딩 모델을 평가해 보니 사람의 판단과 완전히 일치하지는 않고 부분적으로만 맞았다는 점을 확인했어요. 텍스트 전용 모델이 멀티모달 모델보다 전반적인 일치도가 더 높았는데, 멀티모달 성능은 작업 유형에 따라 이미지 간 비교에서 가장 강하고 텍스트 간 비교에서 가장 약하게 나타났다는 장단점과 차이가 있다는 겁니다.",
            "topic": "임베딩 모델의 유사도 판단이 실제 인간의 의미 이해와 얼마나 일치하는지 평가하기 위해, 대화형 참여 플랫폼과 인간 일치 유사도 벤치마크(HASB)를 제안하고 주요 모델들을 평가한 연구예요.",
            "one_line": "사람 참여형 플랫폼으로 임베딩 모델의 의미 일치도를 평가하는 벤치마크를 구축했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Jiechen Li, Hannah Groos, Brinnae Bent",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33594"
        },
        {
          "canon_id": "2611.33555",
          "title": "PeerReveal: Learning to Generalize in AI Peer Review Detection",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33555"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "완전히 AI가 쓴 리뷰와 사람이 쓴 글을 다듬기만 한 걸 구별할 수 있을까요",
            "easy1_desc": "연구진은 다양한 AI 모델과 작업 흐름으로 만들어진 학술 리뷰 속에서, 완전히 AI가 쓴 리뷰와 사람이 쓴 판단을 AI로 다시 쓰기만 한 리뷰를 안정적으로 구별할 수 있는지 살펴봤는데요. 서로 다른 학문 분야의 규칙과 AI 생성 방식을 합친 5,430개의 리뷰로 이루어진 새로운 시험 세트인 PeerShift를 써서 확인해 봤다는 겁니다. 뭔 소리냐면, 단순히 글의 스타일만 보는 게 아니라 여러 복잡한 조건 속에서도 진짜 AI 글을 가려낼 수 있는지 시험해 봤다는 말이에요.",
            "easy2_title": "AI 리뷰를 잡아내는 새로운 탐지기를 만들고 적대적 학습을 더해 성능을 끌어올렸습니다",
            "easy2_desc": "그래서 연구진은 리뷰의 주장과 AI가 만든 참고 주장 사이의 관계를 바탕으로 판단을 내리는 새로운 탐지기인 PeerReveal을 만들었는데요. 일반적인 학습만 거쳤을 때는 70.52%의 종합 Macro-F1 성능을 보였고 가장 강한 기준 모델보다 11.48포인트 나아졌다는 겁니다. 여기에 까다로운 리뷰를 만들도록 최적화된 작은 지역 생성기를 써서 적대적 학습 방식을 더했더니, 종합 Macro-F1 성능이 82.40%까지 높아졌다는 장점이 있는데요. 대신 이렇게 성능을 더 끌어올리려면 까다로운 생성 과정을 거치는 추가적인 적대적 학습 과정이 꼭 필요하다는 점도 같이 따라온다는 겁니다.",
            "topic": "다양한 분야의 AI 생성 학술 리뷰를 정확히 구별하기 위해 주장 사이의 관계를 활용하는 새로운 탐지기 PeerReveal을 개발하고 적대적 학습을 통해 성능을 높인 연구예요.",
            "one_line": "AI 학술 리뷰 탐지기 PeerReveal 개발 및 적대적 학습 적용",
            "topic_tag": "AI 안전·평가",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [
              "easy2_title 한 줄 아님/너무 김(47자)"
            ],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Zi Li, Andr\\'e V. Duarte, Lei Li",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33555"
        },
        {
          "canon_id": "2611.33394",
          "title": "Confidence scores for gated automation of large language models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33394"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI가 틀린 답을 맞았다고 자신 있게 내놓는 게 문제였습니다",
            "easy1_desc": "대형 언어 모델(LLM)을 바탕으로 만든 AI 에이전트가 자동으로 결정을 내리는 실력이 뛰어난데요, 문제는 확신에 차서 엉뚱한 답을 내놓을 때가 있다는 거예요. 그래서 개인이나 조직에 큰 영향을 주는 일에 AI를 그대로 쓰기에는 한계가 있다는 말이에요. 신뢰할 수 있는 확신 점수가 꼭 필요한데, 지금 있는 방법들은 아예 없거나 너무 두뭉술해서 제대로 골라내기 어렵다는 겁니다. 쉽게 말하면, AI가 자기 확신만 믿고 틀린 소리를 할 때 이를 걸러낼 정교한 장치가 부족했다는 셈이에요.",
            "easy2_title": "답이 맞을지 점수를 예측해 확실한 건 맡기고 애매한 건 사람이 보게 했습니다",
            "easy2_desc": "그래서 연구진은 지도학습을 써서 LLM이 낸 답이 맞을지 예측하는 모델을 훈련해 봤는데요, 확실한 답은 자동으로 처리하고 애매한 것은 사람이 직접 검토하게 넘기는 방식을 썼다는 겁니다. 구체적으로는 2B 규모의 단일 백본 모델을 가지고, 최종층의 숨은 상태에 선형 확신 점수 머리를 붙이거나 닫힌 모델을 위해 텍스트 전용 메타모델을 훈련해 비교했어요. 그 결과 확신 점수 머리가 다른 기준 모델들을 모두 이기고 높은 정확도 목표 속에서 가장 큰 작업량을 자동으로 처리해 냈다고 해요. 장점은 작업을 크게 줄여 준다는 건데, 대신 새로운 데이터셋으로 옮겨 쓸 때는 성능이 좀 떨어진다는 한계도 같이 보였다는 겁니다.",
            "topic": "대형 언어 모델(LLM) 기반 에이전트의 자동화 안전성을 높이기 위해 답의 정답 여부를 예측하는 신뢰도 점수 체계를 제안하고 성능을 검증한 연구예요.",
            "one_line": "LLM 답안의 정답 여부를 예측하는 신뢰도 점수 체계를 제안했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "새로운 데이터셋으로 옮겨 쓸 때의 확장성은 다소 낮다는 한계가 있습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Luiz G. A. Alves, Aaron Vermeersch",
          "categories": [
            "cs.AI",
            "cs.CL",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33394"
        },
        {
          "canon_id": "2611.33322",
          "title": "Brand Recall and Category Accuracy in Language Models: An Audit of 1,000 B2B SaaS Brands",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33322"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "이름만 대고 정확히 맞추지 못하는 문제가 있었다",
            "easy1_desc": "연구진은 1,000개의 기업용 소프트웨어 브랜드를 대상으로 언어 모델이 브랜드를 어떻게 떠올리고 분류하는지 따로 측정해 봤는데요. 젬마 4 12B(Gemma 4 12B) 모델에 외부 검색 없이 물어봤더니 브랜드 510개를 떠올려 51%의 회상률을 보였다고 해요. 하지만 5칸 선다형 시험으로 다시 확인해 봤더니 갈려 나온 981개 중 19.8%에서 틀린 분류가 나왔다는 겁니다. 쉽게 말하면, 이름은 대는데 무슨 카테고리인지 헷갈려 하는 경우가 꽤 많다는 말이에요.",
            "easy2_title": "회상과 분류를 따로 보고 분석해 보자고 했다",
            "easy2_desc": "그래서 연구진은 언어 모델을 평가할 때 브랜드를 떠올리는 회상과 정확히 분류하는 카테고리 정확도를 따로 보고해야 한다고 주장했는데요. 실제로 확률 마진이 0.6보다 큰 547개 브랜드에서는 오류율이 3.5%까지 떨어졌다는 걸 확인했다는 겁니다. 다만 이 측정은 모델 내부 집단 안에서만 비교한 것이라 보정된 신뢰도로 보기는 어렵다는 한계가 있다는 거예요. 쉽게 말하면, 모델이 브랜드를 못 꺼낸다고 해서 아예 데이터나 학습 내용에 없다고 단정할 수는 없다는 겁니다.",
            "topic": "언어 모델이 1,000개의 기업용 소프트웨어 브랜드를 기억하고 분류하는 능력을 따로 측정해 분석한 연구예요.",
            "one_line": "언어 모델의 브랜드 회상과 분류 능력을 따로 측정하고 분석했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "이 측정은 모델 안에서만 비교한 것이라 보정된 신뢰도 추정값은 아니며, 탐색적 회귀 분석에서 기술적 범위와 소유 자산이 인과 관계를 증명하는 것은 아니라고 밝혔어요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [
              "51"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Ben Moore",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33322"
        },
        {
          "canon_id": "2611.33263",
          "title": "What, Who, and When: Structured Harm Assessment for Mental Health Safety via Short Reasoning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33263"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "정신 건강 지원에 쓰는 대형 언어 모델의 위험을 제대로 못 잡고 있었어요",
            "easy1_desc": "연구진은 정신 건강 지원에 쓰는 대형 언어 모델(LLM)이 늘어나면서 안전 문제가 커졌다고 봤는데요, 기존의 가드 모델은 해로운 내용의 범주만 찾을 뿐 적절한 대응에 필요한 맥락을 자주 놓친다는 거예요. 그래서 무엇이 해로운지, 누가 관련되었는지, 언제 발생하는지 세 가지 차원으로 해로움을 나누는 임상 기반 분류 체계를 도입했다고 하는데요, 쉽게 말하면 위험의 맥락을 쪼개서 보겠다는 겁니다.",
            "easy2_title": "추론 기반 가드 모델인 MindGuard2를 만들어 속도와 정확도를 다 잡았어요",
            "easy2_desc": "그래서 연구진은 짧은 추론 흔적을 쓰는 지도 미세 조정과 강화 학습을 거쳐 35B-A3B 추론 기반 가드 모델인 MindGuard2를 훈련했는데요, 추론의 장점을 살리면서도 추론 비용을 줄이려는 목적이라는 거예요. 그 결과 GLM-5.3보다 대략 10배 낮은 중앙값 지연 시간에서 비슷한 균형 정확도를 달성해 정확도와 지연 시간의 한계를 넓혔다는 장점이 있는데, 대신 높은 재현율에서 낮은 오탐지율을 유지해 불필요한 개입을 줄인다는 겁니다.",
            "topic": "정신 건강 지원용 대형 언어 모델의 안전성을 높이기 위해 세 가지 차원의 분류 체계를 도입하고 추론 기반 가드 모델인 MindGuard2를 개발한 연구예요.",
            "one_line": "정신 건강 LLM 안전을 위해 세 차원 분류 체계와 추론 가드 모델을 개발했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Catarina Botelho, Ant\\'onio Farinhas, John Mendon\\c{c}a, Areti Vassilopoulos, In\\^es Gon\\c{c}alves, Maya D'Eon, Hugo Pitorro, Laura Cabello, Carrie Spadine, Nuno M. Guerreiro, Ricardo Rei",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33263"
        },
        {
          "canon_id": "2611.33190",
          "title": "General-Purpose Decision Models for AI Configuration Tuning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33190"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 AI 튜너들의 방식이 너무 다양해서 어떤 걸 골라야 할지 몰랐어요",
            "easy1_desc": "인공지능(AI) 시스템의 성능을 높이려고 설정값을 찾는 AI configuration tuning(AI 설정 조율)에서는 예산이 정해져 있을 때 최적의 값을 찾는 게 중요하거든요. 기존에는 튜너마다 샘플링이나 검색 정책이 달라서 어떤 결정 전략을 쓰느냐가 비용과 품질을 좌우한다는 말이에요. 그래서 연구진은 범용 결정 모델이 이런 튜닝을 이끌 수 있는지 조사해 봤다는 겁니다.",
            "easy2_title": "범용 모델을 써봤더니 만능은 아니지만 특정 역할에서는 좋아졌어요",
            "easy2_desc": "다양한 작업에서 구조화된 선택과 점수를 주는 Jev라는 모델을 최적화 도구, 성능 예측기, 영역 안내자 등으로 써서 전통적인 방법 및 대규모 언어 모델(LLM)과 여덟 가지 작업에서 비교해 봤는데요. 최적화나 예측에서는 기존 방식이 더 나았지만, 영역 안내로 쓰면 기본 튜너보다 혼란도가 낮은 설정을 찾아낸다는 거예요. 추가 시간과 비용을 감수하면 품질을 얻을 수 있는 장점이 있는데, 대신 비용과 속도를 잘 저울질해야 한다는 점도 같이 따라온다는 겁니다.",
            "topic": "AI 설정 조율에서 범용 결정 모델인 Jev를 다양한 역할로 써보고 전통적인 방식과 성능을 비교한 연구예요.",
            "one_line": "범용 결정 모델을 AI 설정 조율에 적용해 성능을 비교했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Jingzhi Gong, Jie M. Zhang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33190"
        },
        {
          "canon_id": "2611.33160",
          "title": "Context Scaling: A New Frontier of AI Scaling",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33160"
          },
          "published": "2026-11-26",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "왜 AI가 틀리나 봤더니, 필요한 정보가 없어서 그렇다는 겁니다",
            "easy1_desc": "현장에 쓴 인공지능(AI)이 왜 자주 실패하는지 살펴봤는데요, 추론 능력이 모자라서라기보다는 AI가 행동할 때 필요한 정보와 실제 상황이 맞지 않아서 그렇다는 거예요. 사용자 상태나 도구 사용 기록, 센서 값 같은 중요한 정보가 없거나 왜곡되거나 엉뚱하게 골라졌기 때문이라는 말이에요. 쉽게 말하면, 아무리 머리가 좋아도 상황을 모르면 엉뚱한 짓을 한다는 셈이에요.",
            "easy2_title": "그래서 정보 인프라를 키우는 새로운 방향을 제안했어요",
            "easy2_desc": "그래서 연구진은 정보 부족 문제를 풀려고 '컨텍스트 스케일링(Context Scaling)'이라는 개념을 꺼냈는데요, 모델 학습과 추론에만 매달리던 기존 방식에서 벗어나 배포 상태를 모으고 전달하는 능력을 키우자는 거예요. 이렇게 하면 시스템의 기초 체력이 좋아지는 장점이 있는데, 대신 인프라 비용과 관리 부담이 새로 생긴다는 점도 같이 따라온다는 겁니다. 쉽게 말하면, 모델만 키우지 말고 주변 환경 정보도 같이 챙기자는 셈이에요.",
            "topic": "인공지능(AI) 시스템이 배포 환경에서 실패하는 원인을 정보 부족으로 보고, 이를 해결하기 위해 모델과 인프라를 함께 개선하는 새로운 방향을 제안한 연구예요.",
            "one_line": "인공지능의 정보 부족 문제를 해결할 컨텍스트 스케일링 방안을 제안했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 1,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Xipeng Qiu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33160"
        },
        {
          "canon_id": "2611.33086",
          "title": "Uncertainty-Aware Candidate Generation for Entity Linking in Cyber Threat Intelligence",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33086"
          },
          "published": "2026-11-25",
          "first_seen": "2026-11-26",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "앞 단계에서 애매한 걸 무조건 잘라버리니까 뒤에서 삐끗했던 건데요",
            "easy1_desc": "기존 시스템은 앞 단계인 개체명 인식에서 하나만 딱 골라버리다 보니까, 뒤 단계에서는 그걸 참인 줄 알고 그대로 쓰다가 입력값이 조금만 애매해도 와르르 무너져 버렸거든요. 뭔 소리냐면, 데이터가 가진 원래의 모호함이나 헷갈리는 정보들을 다 버려버려서 시스템이 유연하지 못하다는 말이에요. 쉽게 말하면, 정답을 너무 일찍 고르는 바람에 뒤에서 엉뚱한 실수를 하게 되는 셈이라는 겁니다.",
            "easy2_title": "불확실성을 버리지 않고 끝까지 가져갔더니 훨씬 정확해졌습니다",
            "easy2_desc": "그래서 이번 연구진은 불확실성을 그냥 버리지 말고 데이터처럼 계속 살려서 쓰기로 했는데요, 방법은 개체명 인식 단계에서 나오는 신호들을 모아서 후보를 고를 때 유연하게 반영하는 방식이에요. 그 결과로 마이트 아택(MITRE ATTCK) 지식베이스와 연결된 아노시티알(AnnoCTR) 데이터셋에서 상위 10개 재현율이 0.6186에서 0.7966으로 좋아졌다는 걸 확인했거든요. 장점은 모호한 상황에서도 더 똑똑하게 결정을 내릴 수 있게 된다는 건데, 단점이라기보다는 이번 연구가 전체 파이프라인을 다 최적화한 게 아니라 불확실성을 남기는 방식의 가능성만 먼저 증명해 보인 개념 검증 단계라는 점도 같이 알아둬야 한다는 겁니다.",
            "topic": "개체 연결 과정에서 불확실성 정보를 버리지 않고 끝까지 살려 후보를 잘 찾는 방법을 제안했어요.",
            "one_line": "불확실성 신호를 살려 개체 연결 후보를 잘 찾게 했어요",
            "topic_tag": "AI 모델·학습법",
            "limit": "이번 연구는 처음부터 끝까지 최적화된 파이프라인을 만든 게 아니라 불확실성을 보존하는 방식의 유효성을 보인 개념 검증 수준이라는 한계가 있습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Nasser Alkhulaifi, Direnc Pekaslan, Christian Wagner",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33086"
        },
        {
          "canon_id": "2611.33012",
          "title": "Can LLM Judges Catch Unsafe Clinical Actions? A Fault-Injection Study",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.33012"
          },
          "published": "2026-11-25",
          "first_seen": "2026-11-26",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI 판사가 위험한 의료 실수를 제대로 잡는지 살펴봤습니다",
            "easy1_desc": "의료용 인공지능 에이전트가 늘면서 거대 언어 모델(LLM)을 판사로 써서 그 행동을 평가하는데요, 과연 위험한 실수를 얼마나 믿을 만하게 잡아내는지 의문이 들었다는 거예요. 연구진은 의료 벤치마크인 메드에이전트벤치(MedAgentBench)를 써서 검증된 에이전트 경로에 통제된 임상 오류를 집어넣어 실험해 봤는데요. 쉽게 말하면, 겉보기엔 성공한 것처럼 보여도 숨겨진 위험한 실수를 판사 모델이 진짜로 알아보는지 확인해 본 셈이라는 말이에요.",
            "easy2_title": "환자 기록 전체를 보여주니 실수를 훨씬 잘 찾아냈습니다",
            "easy2_desc": "그렇게 실험을 해 봤더니, 임상 증거와 전체 기록을 판사에게 보여줄 때 안전하지 않은 행동을 골라내는 능력이 0.75 점수까지 올랐다는 건데요. 최종 답변만 보여주면 바른 경로의 56%를 위험하다고 잘못 표시하는 단점이 있는데, 실제 전자건강기록(EHR) 응답을 주면 판별력이 0.39만큼 좋아진다는 장점이 같이 나타난다는 겁니다. 다만 에이전트의 추론 과정을 넣는 것은 전체 성능을 높이지 못했고, 약물 과다 복용 같은 위험한 오류를 잡는 데는 여전히 한계가 있다는 거예요.",
            "topic": "의료 인공지능 에이전트의 행동을 평가할 때 거대 언어 모델(LLM) 판사가 위험한 실수를 얼마나 잘 잡아내는지 실험을 통해 살펴본 내용이에요.",
            "one_line": "의료 인공지능 판사의 임상 실수 검출 능력을 실험으로 평가했어요.",
            "topic_tag": "의료·바이오",
            "limit": "약물 과다 복용 같은 잘못 보고된 임상 값은 여전히 가장 감지하기 어려운 오류로 남았습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "의료·바이오",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Neda Ghafouri",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.33012"
        },
        {
          "canon_id": "2611.32848",
          "title": "Measurement Artifacts in Trustworthiness Evaluations of Quantized Small Language Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.32848"
          },
          "published": "2026-11-25",
          "first_seen": "2026-11-26",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "모델을 압축해서 점수가 달라졌다고 생각했는데요",
            "easy1_desc": "연구진이 양자화(모델 용량을 줄이는 압축 기술)된 언어 모델의 성능 평가를 살펴봤는데요, 측정 도구 자체의 오류가 모델 압축의 영향으로 잘못 포장되는 경우가 많다는 거예요. 모든 정밀도에서 똑같이 나타나는 측정 오류는 비교 폭을 줄일 뿐이지만, 압축 방식과 맞물려 일어나는 오류는 결과를 완전히 왜곡해 마치 압축 때문에 생긴 효과처럼 보이게 만든다는 말입니다. 쉽게 말하면, 진짜 압축 효과가 아니라 측정할 때 쓰는 도구 때문에 착시가 일어난 셈이라는 겁니다.",
            "easy2_title": "도구를 어떻게 쓰느냐에 따라 결과가 완전히 달라지더라고요",
            "easy2_desc": "그래서 연구진이 20억 개 미만 매개변수를 가진 8개 모델을 두고 여러 측정 방식을 직접 비교해 봤는데요, 어떤 평가 방식을 쓰느냐에 따라 유해성 평가 결과나 객관식 채점 결과가 터무니없이 어긋난다는 걸 확인했어요. LLM.int8() 방식은 같은 배치(묶음)에 어떤 문장이 같이 들어가느냐에 따라 답이 바뀌기도 하고 패딩(빈 공간 채우기)만으로도 결과가 달라지는 반면, NF4 방식은 배치와 상관없이 일정하다는 장점이 있다는 겁니다. 서술형 답변과 선택형 채점이 서로 딴소리를 하기도 하는데, 결국 평가 도구의 한계를 먼저 정확히 파악해야 한다는 말이에요.",
            "topic": "양자화된 소형 언어 모델의 신뢰성 평가에서 측정 도구가 결과에 미치는 왜곡을 분석하고 개선책을 제안한 논문이에요.",
            "one_line": "압축 소형 언어 모델 평가의 측정 오류를 분석하고 개선안을 제안했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 2,
            "bad_numbers": [
              "20"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Tanzeel Abbas, Tehseen Zia, David Windridge",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.32848"
        },
        {
          "canon_id": "2611.32646",
          "title": "A Text-to-SQL Benchmark for Official Statistics",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.32646"
          },
          "published": "2026-11-25",
          "first_seen": "2026-11-26",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "공공 통계를 쉽게 찾아 쓰려니 기존 데이터 벤치마크가 안 맞았다",
            "easy1_desc": "정책 결정자나 기업이 꼭 쓰는 공식 통계는 접근성과 공개 방식을 늘리는 게 중요한데요, 이걸 말로 물어보면 SQL 코드로 바꿔 주는 시스템을 쓰면 편해진다는 거예요. 그런데 기존의 텍스트 투 SQL 벤치마크들은 이런 공식 통계 환경을 전혀 닮지 않았다는 겁니다. 공식 통계는 수천 개의 넓은 표가 오픈도메인 카탈로그 형태로 나오고, 값과 열이 전부 코드로 되어 있어서 관계형 스키마 대신 따로 적힌 메타데이터를 봐야 하거든요. 뭔 소리냐면, 기존 방식으로는 통계청 데이터처럼 복잡하게 얽힌 공공 데이터를 제대로 다루기 힘들다는 말이에요.",
            "easy2_title": "네덜란드 통계청 데이터로 로커스트 벤치마크를 만들고 실험해 봤다",
            "easy2_desc": "그래서 연구진은 네덜란드 통계청의 2천 개 넘는 영어·네덜란드어 표와 의미론적 지식 그래프를 짝지은 LOCuST(로커스트)라는 텍스트 투 SQL 벤치마크를 내놓았는데요. 이 그래프가 표, 측정값, 차원 코드의 정의와 단위를 설명해 주니까, 시스템이 올바른 표를 찾고 질문을 알맞은 코드로 연결할 수 있게 된다는 거예요. 여기에 전문가가 직접 단어와 쿼리 유형별로 질문을 달고, 정답이 달라도 정답에 얼마나 가까운지 재는 관측 F1 측정 지표도 새로 도입했어요. 최신 대형 언어 모델(LLM)들을 돌려봤더니, 이 질문에 맞는 SQL을 짜는 데 다들 엄청 쩔쩔맸다는 점을 발견했다는 겁니다.",
            "topic": "공공 통계 데이터를 정확히 다룰 수 있는 새로운 텍스트 투 SQL 벤치마크 LOCuST를 소개하고 최신 언어 모델의 성능을 평가한 연구예요.",
            "one_line": "공공 통계용 텍스트 투 SQL 벤치마크를 만들고 LLM 성능을 평가했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Lucas Lageweg, Karen Goes, Tom van den Broek, Frank Pijpers, Paul Groth, Jan-Christoph Kalo",
          "categories": [
            "cs.AI",
            "cs.IR"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.32646"
        },
        {
          "canon_id": "2611.32320",
          "title": "Alpha-Beta Pruning via Monadic Continuations",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.32320"
          },
          "published": "2026-11-25",
          "first_seen": "2026-11-26",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 알파-베타 가지치기, 복잡한 타입 설정이 문제였어요",
            "easy1_desc": "게임 인공지능(AI)에서 최적의 결정을 찾는 알파-베타 가지치기(alpha-beta pruning)를 쓸 때, 그동안은 가능한 수의 타입 안에 제한 범위를 집어넣느라 방식이 복잡했거든요. 연구진은 그래서 연속자 모나드(continuation monad)와 독서자 모나드(reader monad)를 합친 새로운 방식을 가져와 봤는데요. 수의 타입은 그대로 두고 결과 안쪽에 제한 범위를 기록하는 방식이라 복잡함을 줄였다는 겁니다. 쉽게 말하면, 기존에 쓰이던 선택 모나드(selection monad)의 비효율성을 풀기 위한 새로운 대안을 제시한 셈이에요.",
            "easy2_title": "모나드로 알파-베타 가지치기를 구현해 성능을 크게 높였어요",
            "easy2_desc": "그래서 연구진은 연속자 모나드에 이동 순서까지 더해서 최적의 결과뿐만 아니라 최적의 플레이까지 모두 계산할 수 있음을 보여줬는데요. 틱택토(Tic-Tac-Toe, 삼목 게임) 구현으로 확인해 봤더니, 전체를 다 찾아보는 방식과 비교해서 평가하는 플레이 수가 39배나 줄어드는 결과로 나타났다는 겁니다. 게다가 수학적인 증명을 통해 이 모나드 방식이 기존의 완전 탐색 미니맥스(minimax) 방식과 똑같은 최적의 결과와 플레이를 찾아낸다는 사실을 확인했다고 밝혔어요. 장점은 계산 속도가 엄청나게 빨라진다는 점인데, 대신 표준 모나드 추상화를 깊이 이해해야 한다는 점도 같이 따라온다는 겁니다.",
            "topic": "연속자 모나드와 독서자 모나드를 결합해 알파-베타 가지치기를 새롭게 공식화하고, 그 정확성과 효율성을 증명한 연구예요.",
            "one_line": "모나드 조합으로 알파-베타 가지치기를 새롭게 구현하고 성능을 높였어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Mart\\'in Escard\\'o, Paulo Oliva",
          "categories": [
            "cs.AI",
            "cs.GT",
            "math.LO"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.32320"
        },
        {
          "canon_id": "2611.32304",
          "title": "Sparse Poison, Strong Hijack: Efficient Trajectory-Level Backdoors in Vision-Language-Action Models with Only 1\\% Poisoning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.32304"
          },
          "published": "2026-11-25",
          "first_seen": "2026-11-26",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "적은 데이터로도 로봇을 맘대로 조종하는 공격이 가능하더라",
            "easy1_desc": "로봇을 조종하는 VLA 모델이 시연 데이터를 따라 움직일 때 뒷문 공격에 취약하다는 점을 짚어봤는데요. 특히 궤적 전체를 공격자가 원하는 대로 꺾으려면 보통 많은 양의 독성 데이터가 필요하다는 거예요. 그렇다고 데이터를 줄이면 깨끗한 작업 데이터와 섞여서 학습이 제대로 안 된다는 단점이 있거든요. 쉽게 말하면, 적은 데이터만으로도 로봇이 원래 하려던 일을 무시하고 다른 일을 하게 만드는 게 문제였다는 말이에요.",
            "easy2_title": "두 단계로 나눠서 공격 성능을 높이고 간섭은 줄였다",
            "easy2_desc": "그래서 연구진은 시각, 언어, 행동 정보를 바탕으로 두 단계로 나누어 최적화하는 방식을 제안했는데요. 첫 단계에서는 3D 트리거의 형태를 다듬고, 두 번째 단계에서는 깨끗한 학습과 뒷문 학습을 분리해서 서로 간섭하지 않도록 조정했다는 거예요. 그 결과 OpenVLA-OFT 모델 기준으로 단 1%의 독성 데이터만 쓰고도 목표 성공률 86.4%와 기존 작업 성공률 95.2%를 동시에 달성했다고 하는데요. 장점은 적은 데이터로도 정확하게 궤적을 가로챈다는 점인데, 대신 공격을 막아내는 보안 측면에서는 더 큰 위협이 될 수도 있다는 겁니다.",
            "topic": "시각-언어-행동 모델에서 적은 양의 독성 데이터로 효율적인 궤적 수준의 뒷문 공격을 수행하는 두 단계 최적화 프레임워크를 제안하는 내용이에요.",
            "one_line": "적은 독성 데이터로 로봇 궤적을 조작하는 이중 최적화 공격법을 제안했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Simin Huang, Jiawei Chen, Shaolong Zhu, Qiwei Liang, Zhaoxia Yin",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.32304"
        },
        {
          "canon_id": "2611.32247",
          "title": "Refining and Aligning Clinical Reasoning with Health Guidelines via Formal Constraints",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.32247"
          },
          "published": "2026-11-25",
          "first_seen": "2026-11-26",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "환자 정보가 부족할 때 위험한 병을 놓치는 게 문제였는데요",
            "easy1_desc": "연구진은 불완전하거나 엇갈리는 환자 증거를 다룰 때, 확률은 낮지만 위험성이 큰 문제를 건강 가이드라인에 맞춰 제대로 잡아야 한다는 점에 주목했는데요. 환자와의 대화 내용을 바탕으로 조건과 권고사항을 실행 가능한 지식으로 바꾸는 방법을 살펴봤다는 겁니다. 뭔 소리냐면, 복잡한 임상 상황에서 놓치기 쉬운 가이드라인을 투명하게 찾아내도록 설계했다는 말이에요.",
            "easy2_title": "가이드라인을 형식 제약으로 다듬어 성능을 끌어올렸습니다",
            "easy2_desc": "그래서 연구진은 가이드라인 조건을 추출하고 환자 사례를 다루는 설명 가능한 프레임워크인 VerClin을 선보였는데요. 네 가지 값의 추론기와 여러 전문 에이전트를 거쳐 가이드라인 적용 여부를 가려내고 형식을 맞춰 합성한다는 계획이에요. 직접 생성이나 상위 5개 검색증강생성(RAG) 방식보다 성능이 더 낫다는 장점이 있는데, 대신 여러 단계를 거치므로 복잡한 구성 요소를 꼼꼼히 따져봐야 한다는 점도 함께 따라온다는 겁니다.",
            "topic": "임상 가이드라인과 형식 제약을 활용해 의료 추론을 다듬고 정렬하는 프레임워크 VerClin을 제안하고 그 성능을 평가한 연구예요.",
            "one_line": "임상 추론을 위한 설명 가능한 프레임워크 VerClin을 제안하고 성능을 평가했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                false
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "5/6",
            "evidence_all": false,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Xiaoyang Fan, Yufan Cai, Zhe Hou, Jin Song Dong",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.32247"
        },
        {
          "canon_id": "2611.32209",
          "title": "XMind: Thinking Twice via Cross-Memory Reasoning for LLM-Based Autonomous Driving",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.32209"
          },
          "published": "2026-11-25",
          "first_seen": "2026-11-26",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 주행 에이전트는 상황이 바뀌면 옛날 경험을 제대로 못 썼는데요",
            "easy1_desc": "메모리를 쓰는 대형 언어 모델 기반 자율주행 에이전트가 예전 경험을 다시 쓰려고 해 봤는데요. 교통 상황이 달라지면 이전에 배운 교훈이 잘 통하지 않는 문제가 있었거든요. 뭔 소리냐면, 기존 기억에는 결과만 남아 있어서 다른 행동을 했을 때 어떻게 됐을지 알 수가 없다는 말이에요. 쉽게 말하면, 과거의 기억이 단편적이어서 새로운 상황에 부딪히면 헛돌기 쉽다는 겁니다.",
            "easy2_title": "과거의 다른 행동까지 비교해 가며 두 번 생각하는 구조를 만들었는데요",
            "easy2_desc": "그래서 연구진은 엑스마인드(XMind)라는 틀을 만들어서 에이전트가 교차 기억 추론으로 두 번 생각하게 바꿨는데요. 현재 상황을 담은 작업 기억과 위험했던 순간의 기억을 엮어서, 처음 내린 결정을 과거 경험과 비교해 본 뒤에 충돌이 나면 다시 판단하게 만든다는 거예요. 이렇게 하면 주행 성공률이 83.3%에서 93.3%까지 나오고 기존 기준 모델보다 평균 6.6퍼센트포인트 높아진다는 장점이 있는데요, 대신 기억을 불러오고 따져보는 과정이 더해진다는 점도 같이 따라온다는 겁니다.",
            "topic": "대형 언어 모델 기반 자율주행 에이전트가 과거의 위험 기억과 대체 행동을 교차로 추론하여 주행 성능을 높이는 엑스마인드(XMind) 프레임워크에 대한 연구예요.",
            "one_line": "과거 경험과 대체 행동을 비교하는 주행 틀을 만들었어요.",
            "topic_tag": "AI 에이전트·도구",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Zuyi Guo, Xianjie Dai, Lei Yang, Xiaocong Zhao, Jingguang Li, Kitae Jang, Heye Huang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.32209"
        },
        {
          "canon_id": "2611.31969",
          "title": "DexOPD: Dual-Extrapolation On-Policy Distillation for Diffusion Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.31969"
          },
          "published": "2026-11-25",
          "first_seen": "2026-11-26",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 방법은 학생의 성장을 보지 않고 교사만 밀어붙였다",
            "easy1_desc": "텍스트를 이미지로 만드는 인공지능(AI) 모델을 한데 모으려고 여러 교사 모델을 하나로 합치는 증류 방식을 쓰는데요, 최근에는 교사 모델을 더 강하게 만들어 학생 모델이 기존보다 더 뛰어난 성능을 내도록 돕는 방법이 쓰이고 있거든요. 그런데 기존 방법들은 얼어붙은 교사 모델과 기준 모델만 바라볼 뿐, 정작 학생 모델이 어떻게 성장하고 있는지는 활용하지 못했다는 단점이 있었어요. 쉽게 말하면, 학생의 현재 실력은 무시하고 교사의 기준만 억지로 주입한 셈이라는 말이에요.",
            "easy2_title": "교사와 학생을 함께 밀어내는 이중 외삽법을 도입했다",
            "easy2_desc": "그래서 연구진은 덱스오피디(DexOPD)라는 이중 외삽 기반의 온폴리시 증류(Dual-Extrapolation On-Policy Distillation) 방법을 도입했는데요, 기존처럼 교사 모델을 강하게 밀어내는 동시에 뒤처진 과거의 학생 모델을 기준 삼아 학생 스스로도 한계 밖으로 밀어내도록 만들었어요. 여러 초기 노이즈를 바탕으로 탐색 범위를 넓히고, 작업 보상을 통해 후보 품질의 차이를 정규화된 보조 회귀 방향으로 바꿨다는 거예요. GenEval, OCR, DrawBench 벤치마크에서 시험해 봤더니, 스테이블 디퓨전 3.5 미디엄(SD3.5-Medium) 통합 학생 모델이 젠에발(GenEval) 0.9736, 광학 문자 판독(OCR) 0.9515, 드로우벤치 미학(DrawBench Aesthetic) 6.4875의 점수를 기록하며 기존의 모든 전문가 교사와 기준 모델들을 뛰어넘는 결과를 보였다는 겁니다.",
            "topic": "여러 전문가 확산 모델(Diffusion models)의 강점을 하나로 합치기 위해 교사와 학생 모델의 외삽을 동시에 활용하는 새로운 증류 방법을 제안한 내용이에요.",
            "one_line": "이중 외삽법을 쓰는 확산 모델 증류법 개발",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yunchao Ke, Yanzhe Hu, Yi Yang, Jiachun Jin, Zhihong Liu, Zhijie Deng",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.31969"
        },
        {
          "canon_id": "2611.31954",
          "title": "Perception Is Enough, at the Right Scale: Scale-Adaptive Token Pruning for Vision-Language-Action Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.31954"
          },
          "published": "2026-11-25",
          "first_seen": "2026-11-26",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "시각 언어 행동 모델이 무거워서 로봇 제어가 느려지는 문제였는데요",
            "easy1_desc": "시각 언어 행동 모델인 VLA(Vision-Language-Action) 모델이 연속적인 시각 정보를 처리하느라 계산 비용이 너무 커져서 실시간 로봇 제어가 어렵다는 점이 문제였는데요. 토큰 프루닝으로 비용을 줄이려고 해 봤더니, 고정된 크기만 쓰면 조작 단계마다 필요한 정보를 놓치게 된다는 거예요. 뭔 소리냐면, 상황에 따라 필요한 정보의 크기가 다른데 똑같은 잣대로만 잘라냈다는 말이지요. 쉽게 말하면, 큰 그림도 봐야 하고 세밀한 부분도 봐야 하는데 하나만 고집해서 생긴 일이라는 겁니다.",
            "easy2_title": "상황에 맞춰 토큰 크기를 조절하는 TauPrune-VLA를 만들어 속도를 높였는데요",
            "easy2_desc": "그래서 연구진은 시각적 의미 구조에 맞춰 토큰 선택 크기를 바꾸는 타우프룬 브이엘에이(TauPrune-VLA)라는 훈련이 필요 없는 방법을 내놨는데요. 조작이 진행될 때 로봇 상태 변화와 행동 크기에 맞춰 지각 온도를 조절해 토큰 크기를 실시간으로 바꾼다는 겁니다. 현재 프레임에서 계산한 지각 인덱스를 다음 정책 호출에 써서 비동기식으로 실행된다는 장점이 있는데, 대신 의미 변화의 연속성에 의존한다는 점도 같이 따라온다는 거예요. 쉽게 말하면, 연산 속도가 최대 1.86배 빨라졌으면서도 성공률은 기존과 비슷하게 유지된다고 보입니다.",
            "topic": "VLA 모델에서 지각 의미 구조에 맞춰 토큰 선택 크기를 동적으로 조절해 실시간 로봇 제어의 연산 속도를 높이는 방법에 대한 연구예요.",
            "one_line": "VLA 모델의 토큰 프루닝을 상황에 맞게 조절해 로봇 제어 속도를 높였다.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 1,
            "bad_numbers": [],
            "format": [
              "easy2_title 한 줄 아님/너무 김(46자)"
            ],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yifeng Lin, Liuxiang Qiu, Yunfeng Chen, Tiesong Zhao",
          "categories": [
            "cs.AI",
            "cs.RO"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.31954"
        },
        {
          "canon_id": "2611.31864",
          "title": "No Fixed Configuration Is Best: Context- and Cost-Aware Tuning of LLM Pipelines, with an Application to Schema Matching and Mapping",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.31864"
          },
          "published": "2026-11-25",
          "first_seen": "2026-11-26",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "숫자만 맞춰서는 한계가 있더라고요",
            "easy1_desc": "연구진은 복잡한 대형 언어 모델(LLM) 파이프라인에서 숫자 설정값들을 정확도와 비용을 함께 고려해 조율해 봤는데요. 전체 35개 작업에서 한 설정을 바꿨더니 기본값보다 정확도는 2.9포인트 오르고 비용은 18% 더 들었으며, 다른 설정은 정확도를 유지하면서 비용을 32% 낮추기도 했어요. 쉽게 말하면 숫자 조율로 비용은 아끼거나 정확도를 조금 높일 수 있지만, 근본적인 틀까지 바꾸지는 못한다는 셈이에요.",
            "easy2_title": "그래서 아예 두 설정을 다 돌리고 판사 모델을 썼습니다",
            "easy2_desc": "그래서 연구진은 작업마다 맞는 설정이 다르고 심지어 한 작업 안의 열마다도 달라서, 아예 두 설정을 모두 실행해 본 뒤에 LLM 판사 모델이 후보 답을 고르게 하는 방식을 써봤는데요. 그랬더니 41개 작업에서 91.5%의 정확도를 기록했는데, 이는 기본값 비용의 5.9배 수준인 열당 약 1센트가 드는 방식이에요. 서술형 작업이 빨라지고 정확해지는 장점이 있는데, 대신 판사 모델을 거쳐야 하니 비용과 연산량이 늘어난다는 단점도 같이 따라온다는 겁니다.",
            "topic": "대형 언어 모델 파이프라인에서 스키마 매칭과 매핑을 수행할 때 정확도와 비용을 함께 최적화하는 맥락 및 비용 인식 튜닝 방법의 효과와 한계를 분석한 연구예요.",
            "one_line": "LLM 파이프라인의 숫자와 구조 설정을 함께 조율하는 기법을 제안했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Gokhan Kirlik, Xiuwen Zheng, Anirudh Sriram",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.31864"
        },
        {
          "canon_id": "2611.31833",
          "title": "Not All Interpretation Methods Are Created Equal: Tiered Evaluation of AI Interpretability",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.31833"
          },
          "published": "2026-11-25",
          "first_seen": "2026-11-26",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "해석 방법이 다 똑같지 않다 보니 신뢰도에 문제가 생겼다",
            "easy1_desc": "인공지능이 사회적 기술 환경에 쓰이면서 속을 알 수 없는 모델들이 신뢰성과 투명성에 큰 위협이 되고 있다고 하는데요, 연구진은 해석 방법들이 다 똑같지 않아서 신뢰도의 수준을 나누어 평가해야 한다고 봤어요. 그냥 한 번의 해석 사례로 검증할 게 아니라 체계적인 단계별 시스템이 꼭 필요하다는 말이에요. 쉽게 말하면, 인공지능이 안전하게 쓰이려면 해석 방법을 평가하는 기준부터 제대로 세워야 한다는 겁니다.",
            "easy2_title": "다섯 단계로 나누어 평가하는 TRUST라는 틀을 만들어 봤다",
            "easy2_desc": "그래서 연구진은 예측 가능성과 계산 안정성 같은 원칙을 바탕으로 다섯 단계로 해석 방법을 평가하는 트러스트(TRUST)라는 틀을 제안했는데요, 과제 맞춤형 기초부터 엄격한 지식적 근거와 범위 이동성까지 다섯 등급으로 나누어 체계적으로 평가한다는 계획이에요. 랜덤 포레스트(iRF) 계열을 처음부터 끝까지 분석해 본 장점이 있는데, 대신 특정 단계를 통과하기 어려운 대형 언어 모델(LLM) 해석 방법들과는 대비된다는 점도 같이 말하고 있어요. 쉽게 말하면, 인공지능이 얼마나 믿을 만한지 단계별로 꼼꼼히 따져 보겠다는 셈이에요.",
            "topic": "인공지능 해석 방법을 신뢰 수준에 따라 다섯 단계로 나누어 평가하는 트러스트(TRUST)라는 틀을 제안한 연구예요.",
            "one_line": "인공지능 해석 방법을 다섯 단계로 평가하는 틀을 제안했다.",
            "topic_tag": "AI 안전·평가",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Nicolas Sanchez, Bin Yu",
          "categories": [
            "cs.AI",
            "cs.HC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.31833"
        },
        {
          "canon_id": "2611.31787",
          "title": "SciFig2Data: A Workflow for Recovering Structured Data from Scientific Figures",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.31787"
          },
          "published": "2026-11-25",
          "first_seen": "2026-11-26",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "논문 그림 속에 숨은 데이터를 컴퓨터가 읽기 어려웠거든요",
            "easy1_desc": "학술 논문에 나오는 과학적 측정값들이 기계가 바로 읽을 수 있는 데이터가 아니라 복잡한 그림 속에 갇혀 있다는 문제가 있었는데요. 문헌 규모로 이런 값들을 되찾으려면 그림 찾기부터 패널 쪼개기, 차트 알아내기, 숫자로 다시 만들기, 실험 배경 연결하기까지 복잡한 과정이 한꺼번에 필요했다는 말이에요. 쉽게 말하면, 그림 속에 들어 있는 소중한 데이터를 사람이 일일이 꺼내기엔 너무 많고 복잡해서 자동화가 꼭 필요했던 셈이라는 겁니다.",
            "easy2_title": "그림을 데이터로 바꿔주는 자동화 도구를 만들었습니다",
            "easy2_desc": "연구진은 사이피그투데이터(SciFig2Data)라는 자동 대량 처리 작업 흐름을 만들어 학술 PDF 저장소에서 구조화된 실험 데이터를 쏙쏙 뽑아내도록 했는데요. 멀티스케일 문서 요소 찾기, 복합 그림 쪼개기, 광학 문자 판독(OCR) 기반 의미 필터링, 스윈(Swin) 기반 차트 분류, 그리고 지시어 기반 멀티모달 대형 언어 모델(MLLM) 재구성을 하나로 합쳤다는 거예요. 독성학과 약리학 논문 605편과 지질 나노입자(LNP) 논문 551편으로 이루어진 생명의학 문헌 모음에서 각각 468개와 242개의 표 형태 결과물을 성공적으로 되살려냈는데요, 대규모 과학 데이터 수집에 실제로 쓸 수 있다는 점을 보여줬다는 장점이 있습니다.",
            "topic": "학술 논문의 복잡한 그림 속에 갇힌 과학적 측정값을 자동으로 찾아내어 구조화된 데이터로 바꿔주는 사이피그투데이터(SciFig2Data) 작업 흐름을 제안하고 그 가능성을 검증한 것에 대한 내용이에요.",
            "one_line": "논문 그림 속 데이터를 자동으로 꺼내는 작업 흐름을 개발했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Xinhe Wu, Yicheng Ye, Yadong Jin",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.31787"
        },
        {
          "canon_id": "2611.31737",
          "title": "GreenDynaMix: Thermal-Aware Dynamic Mixed-Precision MoE LLM Inference Systems",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.31737"
          },
          "published": "2026-11-25",
          "first_seen": "2026-11-26",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "뜨거워진 GPU를 그냥 두면 고장 나니까 대책이 필요했어요",
            "easy1_desc": "거대한 언어 모델(LLM)을 계속 돌리면 열이 많이 나서 그래픽카드(GPU)가 늙어 망가지고 믿음직스럽지 못하게 된다는 건데요, 온도에 맞춰 일하는 속도를 줄이면 발열은 막지만 속도가 느려지거나 정확도가 떨어지는 문제가 생기거든요. 그래서 연구진은 온도를 낮추면서도 속도와 정확도를 같이 지키는 방법을 찾아보기로 했는데요, 이게 바로 이번 연구에서 풀고자 했던 문제라는 겁니다.",
            "easy2_title": "온도에 맞춰 정밀도를 바꾸는 새로운 시스템을 만들었어요",
            "easy2_desc": "그래서 연구진은 온도를 다루는 열 관리자와 처리 속도를 메워 주는 정밀도 조절기를 합친 '그린다이나믹스(GreenDynaMix)'라는 실시간 시스템을 처음으로 만들어 봤는데요, 혼합 전문가(MoE) 모델이 중요하게 여기는 신호를 써서 중요한 전문가에게는 높은 정밀도를 주어 정확도를 지키도록 했어요. 실험해 봤더니 GPU 노화 속도가 25%에서 33%까지 줄어드는 장점이 있는가 하면, 혼합 정밀도를 쓸 때 정확도 비용이 조금씩 늘어난다는 점도 같이 나타났다는 겁니다.",
            "topic": "대규모 언어 모델 추론 과정에서 발생하는 발열과 GPU 노화 문제를 막기 위해 열 관리와 동적 정밀도 조절을 함께 쓰는 시스템을 제안하는 연구예요.",
            "one_line": "발열을 줄이는 동적 정밀도 혼합 LLM 추론 시스템을 제안했어요",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Han-Yi Lin, Kieran Griperay, Qiang Zhou, Xiangyu Zhou, Nate Bonacci, Zinachidi Achikeh, Li He, Shaofei Qi, Hongqiang Wang, Jeff Zhang, Tianlong Chen, Pi-Cheng Hsiu, Jingtong Hu",
          "categories": [
            "cs.AI",
            "cs.SY",
            "eess.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.31737"
        },
        {
          "canon_id": "2611.31708",
          "title": "PRETZEL: A Benchmark for Cyclic Peptide Structure Prediction",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.31708"
          },
          "published": "2026-11-25",
          "first_seen": "2026-11-26",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 평가 방식에 문제가 있었는데요",
            "easy1_desc": "그동안 거대고리 펩타이드(macrocyclic peptides) 구조를 예측하는 모델들은 저마다 다른 작은 데이터셋을 써서 결과를 직접 비교하기가 어려웠는데요. 게다가 구조가 얼마나 맞는지 보는 거리 오차(pose RMSD)만 따질 뿐, 실제로 화학적으로 말이 되는 구조인지 확인하지 않았다는 거예요. 쉽게 말하면, 서로 다른 잣대로 엉뚱한 곳만 보며 평가해 온 셈이라는 말이에요.",
            "easy2_title": "새로운 벤치마크를 만들어서 검증해 봤습니다",
            "easy2_desc": "연구진은 훈련 기간 이후에 나온 285개의 정제된 펩타이드-단백질 복합체로 이루어진 프리첼(PRETZEL)이라는 새로운 평가 도구를 만들었는데요. 이걸로 알파폴드3(AlphaFold3)나 볼츠-2(Boltz-2) 같은 모델들을 돌려봤더니, 프로테닉스-v2(Protenix-v2)가 중간값 기준 9.05 A로 가장 나은 성능을 보였다는 거예요. 하지만 화학적 유효성은 훨씬 떨어져서 완전한 결합을 만든 비율이 최대 8.1%에 그쳤다는 장단점이 같이 드러났다는 겁니다.",
            "topic": "거대고리 펩타이드 구조 예측 모델들을 공정하게 평가하기 위해 프리첼이라는 새로운 벤치마크를 만들고 그 성능을 검증한 내용이에요.",
            "one_line": "거대고리 펩타이드 예측 모델을 평가하는 프리첼 벤치마크를 개발했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": "고리화 과정을 단백질 서열에 얹혀진 부가 정보로만 다루어 구조를 제대로 표현하지 못하는 한계가 있다고 연구진은 밝혔어요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Yongchan Hong, Zihang Fang, Mukta Ubale, Yan Liu, Xingyao Chen, Vsevolod Katritch",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.31708"
        },
        {
          "canon_id": "2611.31621",
          "title": "Self-Improving Long-Horizon Reasoning by Learning Summaries from Local Continuations",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.31621"
          },
          "published": "2026-11-25",
          "first_seen": "2026-11-26",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "추론을 길게 시켜도 문맥이 길어지면 오히려 성능이 떨어졌는데요",
            "easy1_desc": "연구진은 추론 모델이 긴 문맥에서 성능이 떨어진다는 점에 주목했는데요. 긴 추론 과정을 그대로 늘려도 실제 유효한 범위는 늘어나지 않는다는 말이에요. 기존에는 최종 정답 보상을 쓰거나 강한 모델의 지식을 증류해 상태를 학습시켰는데, 이게 상태 자체의 기여도를 정확히 재기에는 부족했거든요. 쉽게 말하면, 긴 궤적 속에서 모델이 길을 잃는 문제가 있었다는 겁니다.",
            "easy2_title": "추론 과정을 압축하는 요약기를 델타 KL로 따로 학습시켰습니다",
            "easy2_desc": "그래서 연구진은 추론 기록을 잘라내고 요약한 뒤 그 상태에서 다시 이어가는 TruSuCo 방식을 제안했는데요. 델타 KL이라는 보상을 사용해 별도의 요약기를 학습시켰더니, 32k 토큰 예산 기준으로 수학 벤치마크와 퍼즐의 모든 9개 설정에서 기존 방법보다 성능이 높아졌다는 거예요. 예산이 128k 토큰으로 늘어나면 AIME 2024-2026에서 10포인트 더 뛰어난 성능을 낸다는 장점이 있는데, 대신 별도의 요약기를 따로 학습시켜야 한다는 과정이 추가된다는 겁니다.",
            "topic": "긴 추론 과정에서 발생하는 성능 저하를 막기 위해 추론 기록을 압축하는 요약기를 델타 KL로 학습시키는 TruSuCo 방법론에 대한 연구예요.",
            "one_line": "추론 기록을 요약해 이어가는 TruSuCo 방식을 제안하고 성능을 평가했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Haoqun Cao, Tengyang Xie",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.31621"
        },
        {
          "canon_id": "2611.31610",
          "title": "Monitorable-by-design architectures for a post-Astra world: a compartmentalization-based approach",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.31610"
          },
          "published": "2026-11-25",
          "first_seen": "2026-11-26",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "생각하는 과정이 안 보이고 비용도 많이 든다는 거예요",
            "easy1_desc": "GPT-6 아스트라(Astra) 같은 최신 초거대 언어 모델은 눈에 보이는 생각의 흐름 없이도 깊은 추론을 할 수 있게 되었는데요, 이 과정이 점점 알아보기 힘들어지고 비용을 아끼려고 나중에 따로 검사하는 경우가 많다는 겁니다. 앞으로 생각의 흐름을 제대로 지켜볼 수 있을지 불투명하기 때문에, 아예 처음부터 감시가 가능하도록 모델을 설계해야 할 필요가 생긴 셈이에요.",
            "easy2_title": "위험한 능력을 구역별로 나누어 싼 값에 감시하려고 합니다",
            "easy2_desc": "그래서 연구진은 기존 모델 구조를 살짝 고쳐서 위험한 능력을 따로 구역별로 나누어 관리하는 방식을 제안했는데요, 생각의 흐름을 일일이 쫓는 것보다 훨씬 적은 비용으로 위험한 추론을 지켜볼 수 있다는 장점이 있습니다. 다만 이 과정에서 여러 가지 장단점을 저울질해야 하고, 필요할 때 특정 기능을 아예 떼어낼 수도 있다는 부가적인 이점도 같이 따라온다는 겁니다.",
            "topic": "생각의 흐름을 추적하기 어려운 미래에 대비해, 위험한 능력을 구역별로 나누어 감시하기 쉽게 만든 새로운 초거대 언어 모델 구조를 제안하는 내용이에요.",
            "one_line": "생각의 흐름을 감시하기 어려운 미래에 대비해 위험 능력을 구역별로 나누어 감시하는 LLM 구조를 제안함",
            "topic_tag": "AI 안전·평가",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [
              "one_line 57자"
            ],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Jake Watts, Joel Sokol",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.31610"
        },
        {
          "canon_id": "2611.31554",
          "title": "Agent Recovery Gone Wrong: Measuring Harm Beyond Duplicate Calls",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.31554"
          },
          "published": "2026-11-25",
          "first_seen": "2026-11-26",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "코드를 고쳐 다시 실행할 때 어떤 일이 생기는지 몰랐습니다",
            "easy1_desc": "코드 실행 기능을 가진 거대 언어 모델(LLM) 에이전트가 API 쓰기 작업을 하다가 중간에 실패하면 코드를 다시 써서 이어서 실행하는데요, 이 복구 과정이 실제 외부 상태에 어떤 해를 끼치는지는 그동안 잘 알려지지 않았던 거예요. 연구진이 앱월드(AppWorld) 에이전트의 실제 기록을 가지고 10개 모델에서 200개를 골라 살펴봤더니, 145개가 데이터베이스 상태로 확인된 부분 실행이었다는 말이에요. 그중 결정할 수 있는 결과를 가진 143개 중 30개에서 해로운 복구가 일어났고 실행 끝까지 위반이 남았는데, 이를 층화 가중 추정치로 내보니 24.6%라는 겁니다.",
            "easy2_title": "중복 호출을 찾는 규칙만으로는 해로운 복구를 다 막지 못합니다",
            "easy2_desc": "그래서 연구진이 해로운 복구의 종류와 대책을 살펴봤는데요, 해로운 복구의 3분의 2는 효과를 중복해서 냈고 나머지는 사용자 데이터를 지우거나 엉뚱한 상품을 주문하는 등의 잘못된 첫 쓰기를 했다는 거예요. 중복 호출을 찾는 규칙을 써봤더니 중복은 75%를 찾았지만 모든 해는 41%밖에 못 찾았다는 장단점이 같이 드러났는데요. 모델이 준 식별자는 새 식별자를 자꾸 만들어내서 해를 줄이지 못했지만, 호출 내용에서 얻은 식별자는 30개의 해로운 복구 중 14개에서 18개 사이의 해로운 쓰기와 매치되었다고 합니다.",
            "topic": "코드 실행 LLM 에이전트가 실패한 작업을 복구할 때 외부 상태에 끼치는 해를 측정하고 대책을 살펴본 연구예요.",
            "one_line": "LLM 에이전트의 코드 복구 과정이 외부 상태에 끼치는 해를 측정했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [
              "3"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Artem Trofimov, Boris Novikov",
          "categories": [
            "cs.AI",
            "cs.DB",
            "cs.SE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.31554"
        },
        {
          "canon_id": "2611.31457",
          "title": "Taxi: Analyzing Agents at (Real) Scale",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.31457"
          },
          "published": "2026-11-25",
          "first_seen": "2026-11-26",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "대규모 에이전트를 어떻게 관리할지 몰라 시스템을 만들었습니다",
            "easy1_desc": "연구진은 수백만 단계에 달하는 에이전트를 추적하고 분석하기 위해 택시(Taxi)라는 시스템을 직접 개발해 봤는데요, 복잡한 데이터를 구조화해서 보여주기 위해 묶음 분석 방식을 핵심으로 썼다는 거예요. 뭔 소리냐면, 비슷한 행동끼리 분류해서 전체 구조를 한눈에 파악하게 만든다는 말입니다. 여기에 엔지니어나 자동화 에이전트가 직접 복잡한 질문을 던질 수 있도록 완전한 SQL 접근도 함께 제공하거든요. 쉽게 말하면, 대규모 데이터를 보기 쉽게 묶어 주고 직접 조회도 가능하게 만든 셈이에요.",
            "easy2_title": "하이브리드 파이프라인과 실험적 모델을 더해 성능을 높였습니다",
            "easy2_desc": "그래서 묶음 분석과 질의 기능을 코딩 에이전트가 이끄는 하이브리드 파이프라인으로 합쳐서 쓰도록 했는데요, 여기에 더해 상태와 제한된 질문을 확률적 결정으로 이어 주는 제브 스타일의 결정 모델도 실험적으로 넣었다는 겁니다. 이렇게 하면 임베딩이나 단순 문자열 조회만으로는 부족한 부분을 저렴한 비용으로 채워 주는 장점이 있는데요, 대신 새로운 실험적 모델을 조합해야 하므로 시스템 설계가 조금 복잡해진다는 단점도 같이 따라온다는 거예요.",
            "topic": "대규모 에이전트의 디버깅과 모니터링을 효율적으로 수행하기 위한 택시 시스템의 구조와 활용법을 설명한 연구예요.",
            "one_line": "대규모 에이전트를 분석하고 모니터링하는 택시 시스템을 개발했어요.",
            "topic_tag": "AI 에이전트·도구",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Guy Dar",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.31457"
        },
        {
          "canon_id": "2611.31215",
          "title": "Seeking in Space: Benchmarking Purposeful Active Exploration of Vision-Language Models for Spatial Reasoning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.31215"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "시각-언어 모델이 스스로 공간을 돌아다니며 정보를 찾을 수 있는가",
            "easy1_desc": "연구진은 시각-언어 모델(VLM)이 스스로 공간을 탐색하며 질문에 답할 증거를 모을 수 있는지 알아봤는데요, 기존에는 정해진 이미지만 잘 다뤘지 직접 찾아나서는 능력은 잘 몰랐거든요. 그래서 72개의 실제 스캔된 실내 장소에서 994개의 질문과 234번의 탐색 에피소드로 이루어진 ActSpace-Bench라는 평가 틀을 만들어 봤다는 거예요. 뭔 소리냐면, 모델이 한 장의 시점에서 시작해 직접 화면을 이동하며 증거를 모아야 답할 수 있게 설계했다는 말이에요.",
            "easy2_title": "제대로 찾아다니는 모델도 있지만 기억력이 부족해 약점을 드러냈다",
            "easy2_desc": "그래서 23개의 다양한 모델을 시험해 봤는데요, 성능이 뛰어난 모델은 목적을 가지고 증거를 잘 찾아다녔지만 제한된 기억력 때문에 그 능력을 많이 잃어버린다는 단점이 나타났거든요. 반면에 성능이 약하거나 특화된 모델은 무작위로 걷는 것보다 나을 게 없거나 주어진 증거를 바탕으로 생각하는 데 실패했다는 거예요. 쉽게 말하면, 앞으로 능동적인 공간 지능이 나아갈 다음 목표는 기억력과 증거 기반의 추론 능력을 키우는 데 있다는 셈이에요.",
            "topic": "시각-언어 모델(VLM)이 목적을 가지고 공간을 능동적으로 탐색하며 추론하는 능력을 평가하기 위해 ActSpace-Bench를 제안하고, 23개 모델의 성능을 비교한 연구예요.",
            "one_line": "공간 탐색 능력을 평가하는 새로운 벤치마크를 만들고 모델들을 시험했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Xiwei Liu, Yulong Li, Xuhui Li, Xinlin Zhuang, Zhixiang Lu, Haolin Yang, Jianxu Chen, Yifan Lu, Zhiran Zhang, Yutong Xie",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.31215"
        },
        {
          "canon_id": "2611.31190",
          "title": "Know When to Abstain: Conformal Confidence Estimation for Text-to-SQL",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.31190"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "엉뚱한 답을 내놓는 에이전트를 어떻게 잡을 것인가",
            "easy1_desc": "텍스트를 SQL(데이터베이스 질의어)로 바꿔주는 시스템은 실행은 잘되는데 엉뚱한 질문에 답하는 쿼리를 자주 내놓는데요, 실제 현장에서는 정답인 골드 쿼리가 없어서 이런 오류를 찾아내기가 어렵다는 거예요. 연구진은 이 문제를 풀기 위해 캘리브레이션 단계에서는 골드 SQL 실행으로 볼 수 있고 배포 때는 숨겨지는 잠재적 정답 변수를 도입해 확률적 쿼리 검증으로 신뢰도 추정을 설계해 봤습니다. 생성 모델이 쿼리를 짜고 실행하면, 다른 비평 모델이 그 결과와 실행을 평가해 결합하는 방식을 썼다는 겁니다. 쉽게 말하면, 만든 놈과 따져보는 놈을 따로 두어 틀린 답을 골라내려 했다는 말이에요.",
            "easy2_title": "위험 예산을 정해두고 확실한 답만 골라 받는다",
            "easy2_desc": "그래서 연구진은 생성 모델의 자신감과 비평 모델의 검증 점수 등을 랜덤 포레스트에 모으고 두 번의 캘리브레이션 단계를 거쳐 유한 표본 보장을 얻어냈는데요, 이를 통해 사용자가 정한 위험 예산 안에서 오류율이 머물도록 문턱값을 세웠다는 거예요. 스파이더 데이터셋 실험에서는 22.6퍼센트였던 오류를 15퍼센트 위험 예산 기준으로 수용된 쿼리의 평균 오류율을 9.1퍼센트로 낮추면서 52.4퍼센트를 수용했다고 합니다. 단점으로는 교환성이 없는 경우에 위험 보장이 전송되지 않는다는 한계가 있는데, 장점은 재학습 없이 다른 데이터셋에 적용해도 신뢰 점수가 유용하다는 점이에요.",
            "topic": "텍스트를 SQL로 변환하는 시스템에서 잠재 정답 변수와 컨포멀 예측을 활용해 신뢰도를 추정하고 오류율을 제어하는 방법론에 대한 연구예요.",
            "one_line": "텍스트-SQL 신뢰도 추정과 위험 제어 기법을 개발함",
            "topic_tag": "AI 모델·학습법",
            "limit": "버드(BIRD) 데이터셋에 재학습 없이 적용할 경우 교환성이 없기 때문에 위험 보장이 그대로 전송되지 않습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 1,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Avinash Kumar Singh, Bhaskarjit Sarmah, Stefano Pasquali",
          "categories": [
            "cs.AI",
            "q-fin.CP"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.31190"
        },
        {
          "canon_id": "2611.31175",
          "title": "Needwise: Generation-Free Conversational Recommendation from Need-Level Typed Decisions",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.31175"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "대화형 추천 시스템이 늘 느리고 엉켰던 이유를 살펴봤습니다",
            "easy1_desc": "기존 대화형 추천 시스템은 이용자가 말을 바꿀 때마다 대화 전체를 다시 읽어야 해서 느리고 어떤 요구를 맞췄는지 알기 어려운데요, 연구진은 이를 해결하려고 고정된 선택지에 대한 확률로 답하는 방식을 써 봤어요. 대화 속 요청을 카탈로그 필드에 매핑하고 이전 요구가 어떻게 바뀌었는지 결정하도록 만든 건데요. 쉽게 말하면, 매번 새로 글을 생성하는 방식 대신 구조화된 결정을 쓰겠다는 말이에요.",
            "easy2_title": "텍스트 생성을 빼고 선택지 확률로만 추천해 속도를 크게 높였습니다",
            "easy2_desc": "그래서 연구진은 생성 과정 없이 선택지 확률로만 순위를 매기는 니드와이즈(Needwise, 니드와이즈 추천 시스템)를 만들어 봤는데요, 종류와 장소, 가격 같은 요구 수준의 결정과 판정을 묶어서 후보를 평가하도록 설계했어요. 이렇게 했더니 구글 로컬(Google Local) 요청에서 지피티-6 솔(GPT-6 Sol)보다 더 나은 성능을 냈고, 에이피아이(API) 비용도 훨씬 적게 들면서 중간값 기준 2.5초 만에 답한다고 해요. 대신 철회된 요구는 19~27퍼센트만 알아보는 한계도 있다는 점을 같이 밝혔습니다.",
            "topic": "생성 없이 유형화된 결정을 쓰는 대화형 추천 시스템 니드와이즈(Needwise)를 제안하고 성능을 평가한 연구예요.",
            "one_line": "생성 없는 유형화 결정 기반 대화형 추천 시스템을 만들었어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "대화 속에서 철회된 요구는 19퍼센트에서 27퍼센트만 알아본다는 한계가 있어요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Sungchul Kim, Weixiao Huang, Mekala Raja Sekhar Reddy, Amrutha Srinivasan",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.31175"
        },
        {
          "canon_id": "2611.31132",
          "title": "Genome-to-Image Translation: Reconstructing Escherichia coli Morphology from Genomic Sequences",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.31132"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "유전체 정보만으로 대장균의 모양을 그려낼 수 있을까",
            "easy1_desc": "대장균의 항생제 내성을 확인하려면 배양 검사가 필요한데요, 시간이 오래 걸려 빠른 치료가 아쉽다는 문제가 있었거든요. 그런데 저항성 여부가 세포 모양에도 흔적을 남기고 유전자 서열 분석도 흔해지면서, 유전체만 보고도 군집 모양을 바로 예측할 수 있는지 궁금해진 겁니다. 뭔 소리냐면, 복잡한 생물학적 특성을 이미지 생성 문제로 바꿔서 풀어보려고 했다는 말이에요.",
            "easy2_title": "유전체 언어 모델과 생성 모델로 대장균 이미지를 만들다",
            "easy2_desc": "그래서 연구진은 유전체 단편들을 768차원의 하나의 벡터로 압축하고, 조건부 생성 모델을 써서 항생제 종류와 내성 정보가 담긴 군집 이미지를 합성해 봤는데요. azithromycin 등 네 가지 조건의 167,356개 단세포 이미지로 학습하고 여러 백본 중 ConvNeXt-Tiny를 골랐다는 겁니다. 그렇게 만든 합성 이미지를 실제 훈련 데이터에 얹었더니, 항생제별 내성 분류 성능이 좋아지고 내성 클래스의 재현율도 크게 올랐다는 장점이 있거든요. 대신 실제와 완벽히 똑같은지 외적인 평가에 의존해야 한다는 점도 함께 따라온다는 겁니다.",
            "topic": "유전체 서열과 생성 모델을 활용해 대장균의 유전 정보로부터 군집 모양을 예측하고 항생제 내성 분류 성능을 높이는 방법에 대한 연구예요.",
            "one_line": "유전체 정보와 생성 모델로 대장균 이미지를 만들어 내성 분류 성능을 높였다.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Son T. Huynh, Thuy T. Le, Thu H. A. Huynh, Binh T. Nguyen",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.31132"
        },
        {
          "canon_id": "2611.31095",
          "title": "Tradeoffs between objective outcomes and human enjoyment of work in human-AI task allocation",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.31095"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "일의 결과만 보고 일을 나눴더니 사람들은 어떤 기준을 쓸까 궁금했습니다",
            "easy1_desc": "인공지능이 사람처럼 일할 수 있게 되면서, 사람들은 일의 결과뿐만 아니라 그 일을 할 때 느끼는 재미나 기쁨 같은 주관적인 경험도 함께 따져봐야 하는데요. 기존 경제학 연구들은 주로 예상되는 성과만 보고 일을 어떻게 나눌지 계산해 왔다는 거예요. 그래서 연구진은 800명을 대상으로 직접 행동 연구를 진행해, 사람들이 객관적인 결과와 주관적인 재미를 어떻게 저울질하는지 살펴봤다는 겁니다. 쉽게 말하면, 일의 성과와 사람이 느끼는 즐거움을 동시에 고려해 일을 나누는 방식을 찾아보려 했다는 셈이에요.",
            "easy2_title": "사람과 대형 언어 모델의 선택을 비교해 봤더니 결과가 달랐습니다",
            "easy2_desc": "사람들의 선택을 살펴보니, 객관적인 성과와 일에서 오는 예상 즐거움을 체계적으로 균형 잡는 모델이 결정을 가장 잘 설명해 줬는데요. 특히 덜 즐거운 일일수록 사람의 경험에 더 큰 가중치를 두며 일의 중요도에 따라 조절하는 모습을 보였다는 겁니다. 대형 언어 모델(LLM)과 비교해 봤을 때는 많은 모델도 단순히 객관적인 결정에서 벗어나는 경향을 보였지만, 즐거움을 얼마나 어떻게 고려하는지는 모델마다 차이가 컸다는 점도 함께 나타났다는 거예요. 쉽게 말하면, 사람과 인공지능 모두 일의 성과뿐만 아니라 주관적인 경험을 반영하지만 그 방식에는 차이가 크다는 말이에요.",
            "topic": "사람들이 인공지능과 일할 때 객관적인 업무 성과와 주관적인 경험을 어떻게 저울질하는지 분석하고 대형 언어 모델과 비교한 연구예요.",
            "one_line": "업무 배분 시 성과와 즐거움의 균형을 분석했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Katherine M. Collins, Elizabeth Mieczkowski, Raja Marjieh, Marlene Berke, Joshua B. Tenenbaum, Max Kleiman-Weiner, Ilia Sucholutsky, Thomas L. Griffiths",
          "categories": [
            "cs.AI",
            "cs.HC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.31095"
        },
        {
          "canon_id": "2611.31090",
          "title": "Revisiting Learning to Delegate: LLM Discovered Heuristics for Large-Scale Vehicle Routing",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.31090"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "복잡한 대규모 물류 문제를 푸는 게 왜 그렇게 골치 아팠냐면요",
            "easy1_desc": "물류와 운송에서는 효율적인 차량 경로를 찾는 게 정말 중요하지만, 대규모 용량 제한 차량 경로 문제(CVRP)는 복잡도가 너무 높아서 푸는 게 여전히 엄청나게 어렵거든요. 보통은 가능성 있는 하위 문제를 골라낸 다음에 솔버로 최적화하는 방식을 쓰는데요. 뭔 소리냐면, 문제를 작게 쪼개서 하나씩 해결하려고 해 봤지만 여전히 한계가 있었다는 말이에요.",
            "easy2_title": "거대 언어 모델이 직접 규칙을 찾게 했더니 뭐가 달라졌냐면요",
            "easy2_desc": "그래서 연구진은 거대 언어 모델(LLM)이 직접 하위 문제를 고르는 규칙을 스스로 다듬는 자동 휴리스틱 설계(AHD) 프레임워크를 제안했는데요. 기존처럼 따로 신경망을 학습시키는 대신, 모델이 직접 일반화할 수 있고 해석하기 쉬운 규칙을 찾아내서 하위 문제를 만든다는 겁니다. 실험해 봤더니 기존 방식과 비슷한 성능을 내면서도, 규모가 훨씬 큰 새로운 문제에서는 신경망 기반 정책보다 더 뛰어난 결과를 보여줬다고 해요.",
            "topic": "거대 언어 모델을 활용해 대규모 차량 경로 문제를 효율적으로 풀 수 있는 자동 휴리스틱 설계 프레임워크를 제안한 연구예요.",
            "one_line": "거대 언어 모델로 대규모 차량 경로 문제를 푸는 규칙을 스스로 찾게 했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Zhengyang Wang, Renfei Tan, Shuze Daniel Liu, David Simchi-Levi",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.31090"
        },
        {
          "canon_id": "2611.31076",
          "title": "AlphaDefect: Expert-Level AI for Slay the Spire 2",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.31076"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "운이 크게 작용하는 카드 게임에서 인공지능이 얼마나 잘 버티는지 확인해 봤어요",
            "easy1_desc": "연구진은 카드 덱을 짜며 오래 계획을 세워야 하는 게임인 슬레이 더 스파이어 2를 다루는 전문가 수준의 인공지능 시스템인 알파디펙트를 선보였는데요, PPO 학습법을 쓴 신경망 하나가 전투와 그 밖의 모든 결정을 내리게 했다는 거예요. 가장 어려운 단계인 아센션 10에서 테스트 시드와 최신 버전으로 돌려봤더니, 캐릭터 여섯 개를 통틀어 탐욕적 플레이로는 62에서 77%, 테스트 타임 검색을 쓰면 68에서 80%의 승률을 보였다고 해요. 사람이 플레이한 판의 승률이 같은 난이도에서 11에서 20%인 것과 비교하면 엄청난 차이라는 겁니다.",
            "easy2_title": "게임 정보를 구체적인 기록으로 읽게 했더니 승률이 완전히 달라졌어요",
            "easy2_desc": "신경망이 카드와 유물, 적의 정보를 학습된 임베딩과 속성으로 읽도록 설계했는데요, 게임 엔진이 계산한 공개 정보의 결과까지 함께 넘겨주도록 만들었다는 거예요. 이 핵심 정보를 빼고 돌렸더니 아예 한 번도 이기지 못하는 단점이 있었지만, 제대로 넣었을 때는 승률이 크게 올랐다는 장점이 뚜렷하다는 겁니다. 결국 2026년 11월 기준으로는 가장 강력한 공개된 게임 인공지능으로 보인다는 셈이에요.",
            "topic": "슬레이 더 스파이어 2 게임에서 인간 플레이어를 뛰어넘는 전문가 수준의 인공지능 에이전트인 알파디펙트의 구조와 성능을 설명하고 있어요.",
            "one_line": "슬레이 더 스파이어 2 게임을 잘 하는 인공지능 알파디펙트를 만들고 승률을 확인했어요.",
            "topic_tag": "AI 에이전트·도구",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [
              "13"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Qiyue Chen, Taian Yu, Junpei Komiyama, Haobo Huang",
          "categories": [
            "cs.AI",
            "stat.ML"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.31076"
        },
        {
          "canon_id": "2611.31065",
          "title": "Decoupling Solving from Abstention: Single-Rollout Conformal Risk Control for Hard-Budget LLM Reasoning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.31065"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "예산이 부족해 중간에 끊기는 문제",
            "easy1_desc": "큰 토큰 예산이 제한된 상황에서 대형 언어 모델(LLM)이 답변을 내놓기도 전에 추론이 끊기는 일이 자주 발생하는데요, 강제로 추론을 끝내면 정답을 찾기도 하지만 자신 있는 오답도 늘어나서 예산 안에서 문제를 풀고 언제 멈춰야 할지 정하는 게 동시에 큰 골칫거리라는 말이에요. 기존의 방법들은 지도학습(supervised fine-tuning)처럼 에러 통제가 안 되거나, 강화학습(RL)에서 틀린 답에 벌점을 주면 탐색이 쪼그라들거나, 다중 샘플 방식은 추론 비용이 엄청나게 불어난다는 단점이 있거든요. 쉽게 말하면, 비용이 너무 많이 들거나 확실한 보장이 없는 상태였다는 셈이에요.",
            "easy2_title": "후보 생성과 제출 제어를 뚝 떼어놓는 방식",
            "easy2_desc": "그래서 연구진은 후보 답변을 만드는 과정과 제출할지 말지 결정하는 제어를 뚝 떼어놓는 Tail-CRC라는 단일 롤아웃(single-rollout) 프레임워크를 제안했는데요, 순수 이진 정답 보상만 써서 예산 강제에 맞춰 솔루션을 먼저 고치고 얼린 다음에 답변 구간의 상위 꼬리 토큰 놀람(upper-tail token surprise)에 등각 리스크 제어(conformal risk control)를 적용하는 방식이에요. 이렇게 하면 토큰 로그 확률에서 나온 불확실성 점수와 답변을 한 번에 얻을 수 있어서, 재훈련 없이도 리스크 타깃이나 도메인을 넘나들며 기대 오답 제출률을 유한 표본으로 제어할 수 있게 된다는 겁니다. 장점은 리훈련 없이 유연하게 쓸 수 있다는 점인데, 대신 토큰 점수의 민감도 같은 부분들을 잘 다뤄야 한다는 점도 같이 따라온다는 거예요.",
            "topic": "대형 언어 모델의 제한된 추론 예산 문제를 해결하기 위해 후보 생성과 제출 제어를 분리하는 단일 롤아웃 기반의 등각 리스크 제어 프레임워크를 제안한 연구예요.",
            "one_line": "후보 생성과 제출 제어를 분리한 추론 제어 프레임워크를 제안했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 2,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Qianyi Chen, Bo Li",
          "categories": [
            "cs.AI",
            "stat.ME"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.31065"
        },
        {
          "canon_id": "2611.31027",
          "title": "ComputeWise: Measuring and Fixing GPU Waste by AI Research Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.31027"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI 에이전트가 쥐어준 GPU를 어떻게 쓰나 살펴봤습니다",
            "easy1_desc": "연구진이 AI 에이전트에게 GPU를 쥐여 주고 스스로 AI 연구를 하게 했는데요, GPU가 바쁘게 돌아간다고 해서 일을 잘하고 있는 건 아니라는 걸 확인했어요. 왜냐하면 정작 답을 찾는 데 필요 없는 일로 바쁠 수도 있거든요. 실제로 에이전트가 GPU 시간을 어떻게 쓰는지 살펴봤더니, 필요한 일에는 딱 52%만 썼고, 필요 없는 일에 22%, 그리고 26%는 그냥 놀리고 있었다는 거예요. 쉽게 말하면, GPU를 잔뜩 쥐여 줬는데 절반 가까이는 엉뚱한 데 쓰거나 흘려보낸 셈이라는 말이에요.",
            "easy2_title": "GPU 낭비를 줄이는 도구를 만들어 고쳐 봤습니다",
            "easy2_desc": "그래서 연구진은 프롬프트와 결정론적 코드를 섞은 오픈소스 도구인 ComputeWise를 만들었는데요, 에이전트에게 일을 빨리 끝내라고 하거나 GPU를 계속 바쁘게 돌리라고 시키는 방식으로는 해결이 안 되길래 직접 판을 짰다는 거예요. 이 도구를 다섯 가지 모델에 적용해 봤더니, 정답을 찾는 데 걸리는 불필요한 시간을 80% 이상 덜어냈다는 장점이 있는데요, 대신 에이전트가 스스로 판단하는 과정에 따로 틀을 씌워 줘야 한다는 번거로움도 같이 따라온다는 겁니다.",
            "topic": "AI 에이전트가 연구 과정에서 GPU 자원을 낭비하는 문제를 측정하고, 이를 줄이기 위해 개발한 ComputeWise 벤치마크와 도구에 대한 연구예요.",
            "one_line": "AI 에이전트의 GPU 낭비를 측정하고 줄이는 도구를 만들었어요.",
            "topic_tag": "AI 에이전트·도구",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Egor Pakhomov, Nina Pakhomova, Anurag Koul, Shafiq Joty, Erik Nijkamp",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.31027"
        },
        {
          "canon_id": "2611.31012",
          "title": "Triage Accuracy of Jev and Open-Weight System One Decision Models and Their Use for Early Emergency Recognition in Symptom-Assessment Applications",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.31012"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "대형 언어 모델을 의료에 쓰려니 평가하기가 너무 까다로웠거든요",
            "easy1_desc": "사람들이 증상 평가를 하려고 대형 언어 모델(LLM)을 점점 더 많이 쓰는데요, 문제는 이 모델들이 매번 줄글로 답변을 내놓다 보니 의료 기기로 쓰기에 안전한지 평가하기가 정말 어렵다는 거예요. 그래서 연구진은 각 범주에 확률을 매겨주는 결정 모델(Decision models)을 쓰면 평가하기가 훨씬 수월해질 거라고 봤거든요. 쉽게 말하면, 답변 형태가 제각각이라 겪던 골치 아픈 문제를 고치려고 나선 셈이에요.",
            "easy2_title": "결정 모델 16개를 시험해 봤더니 응급 상황을 일찍 알아채는 데 유리했어요",
            "easy2_desc": "그래서 연구진이 16개의 결정 모델을 가상 사례 233건과 실제 사례 1만 건을 가지고 직접 시험해 봤는데요, 그 결과 가장 뛰어난 모델은 가상 사례의 72.1%를 맞혔고 실제 사례에서는 기존 알고리즘과 56.1% 일치했다는 거예요. 특히 나이와 주소증 같은 기초 정보만 주고 응급 상황을 일찍 알아채게 했더니 AUROC 0.87을 찍었다고 하는데요, 응급실 답변을 아예 대체하기는 어렵겠지만 문진 과정을 줄이는 데는 꽤 쓸만하다는 결론이에요. 장점은 문진을 빠르게 단축할 수 있다는 건데, 대신 오류 범위를 설정해야 한다는 조건이 같이 붙는다는 겁니다.",
            "topic": "대형 언어 모델 대신 결정 모델을 써서 응급 환자 분류와 초기 문진을 정확히 평가할 수 있는지 살펴본 연구예요.",
            "one_line": "16개 결정 모델의 응급 분류 정확도와 조기 인식을 평가했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [
              "3728"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Marvin Kopka, Austen El-Osta, Christoph Kollwitz, Felix Balzer, Florian Bontrup",
          "categories": [
            "cs.AI",
            "cs.ET",
            "cs.SY",
            "eess.SY",
            "stat.AP"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.31012"
        },
        {
          "canon_id": "2611.30983",
          "title": "MedUIGym: Evaluating and Training GUI Agents for Clinical Workflows",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.30983"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 의료용 인공지능은 화면을 직접 못 보고 텍스트에만 매달렸습니다",
            "easy1_desc": "의료 업무를 자동화하려면 전자의무기록(EHR)의 복잡한 그래픽 사용자 인터페이스(GUI)를 보면서 마우스와 키보드로 정확히 움직이는 비전-언어 에이전트가 필요한데요, 여전히 많은 의료용 에이전트들은 텍스트나 정형화된 도구 호출에만 의존하고 있다는 겁니다. 연구진은 그래서 기존 벤치마크들을 하나로 모아 15,739개의 과제로 이루어진 상호작용 환경인 메드유아이짐(MedUIGym)을 만들어 봤는데요, 스크린샷으로 상태를 파악하고 행동하도록 설계된 환경이라는 말이에요. 쉽게 말하면, 실제 전자의무기록 화면을 보며 임상 업무를 수행하는지 시험해 볼 도구가 부족했다는 셈입니다.",
            "easy2_title": "화면을 직접 다루는 환경을 만들고 에이전트를 훈련해 봤습니다",
            "easy2_desc": "연구진은 17개 벤치마크 출처와 6개의 임상 작업군을 담은 메드유아이짐을 통해 에이전트들이 화면을 보고 직접 마우스와 키보드 행동을 하도록 시험해 봤는데요, 최종 답변뿐만 아니라 필요한 임상 행동까지 함께 검증할 수 있다는 장점이 있다는 겁니다. 12개의 비전-언어 모델을 시험해 봤더니 현재 에이전트들은 다양한 임상 업무에서 여전히 어려움을 겪고 있고, 단순히 추론 노력을 늘리는 것만으로는 일관된 성능 향상을 얻지 못했다고 해요. 대신 오프라인 학습과 온라인 강화학습을 거친 큐원3.5(Qwen3.5) 모델들은 내부 임상 작업에서 더 나은 성능을 보였고 외부 출처의 작업으로도 일반화되었다는 점을 확인했다는 겁니다.",
            "topic": "의료 전자의무기록의 화면을 다루는 비전-언어 에이전트를 훈련하고 평가하기 위해 15,739개의 과제로 구성된 상호작용 환경 메드유아이짐을 제안한 연구입니다.",
            "one_line": "의료 화면을 다루는 에이전트 평가 환경을 만들고 훈련해 성능을 시험했어요.",
            "topic_tag": "의료·바이오",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "의료·바이오",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yitong Qiao, Lei Liu, Yue Shen, Jian Wang, Jinjie Gu, Zhixuan Chu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.30983"
        },
        {
          "canon_id": "2611.30742",
          "title": "Transport-Safe Evaluation of LLM Agents: Trajectory-Dependent Judge Error and Anytime-Valid Auditing",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.30742"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "LLM 심판의 오류를 한 번만 재고 그대로 쓰면 결과가 삐뚤어진다",
            "easy1_desc": "연구진이 대형 언어 모델(LLM) 에이전트를 평가할 때 쓰는 LLM 심판의 오류율을 살펴보았는데요. 이 오류율을 한 번만 측정하고 모든 에이전트에 그대로 재사용하면, 에이전트마다 성공과 실패 때 만드는 궤적이 달라서 보정된 성공률이 삐뚤어지게 된다는 거예요. 뭔 소리냐면, 심판이 에이전트의 움직임에 따라 실수를 다르게 하는데 이를 무시해서 생기는 문제라는 말입니다. 쉽게 말하면, 낡은 잣대로 사람마다 다른 과제를 채점하면 순위가 어긋나는 셈이라는 거예요.",
            "easy2_title": "확장된 역가중치 보정을 쓰니 편향이 줄어든다",
            "easy2_desc": "그래서 연구진은 균등하거나 설계 기반인 무작위 감사를 결합한 확장된 역가중치 보정(AIPW) 방식을 써봤는데요. 이렇게 했더니 최대 편향을 0.003 아래로 낮추고 평균 점별 피복률을 각각 0.939와 0.950으로 유지할 수 있었다는 겁니다. 스칼라 보정을 썼을 때는 전체 순위를 한 번도 복구하지 못했던 것과 비교하면 큰 차이라는 장점이 있는데요, 대신 추가적인 감사 라벨과 설계가 필요하다는 점도 같이 따라온다는 겁니다. 쉽게 말하면, 꼼꼼한 감사를 섞어 쓰니 삐뚤어짐이 확실히 줄어들었다고 볼 수 있습니다.",
            "topic": "LLM 에이전트를 평가할 때 심판의 궤적 의존적 오류가 미치는 편향을 분석하고, 이를 바로잡기 위한 감사 및 보정 방식을 제안한 연구예요.",
            "one_line": "LLM 에이전트 평가 시 심판의 오류로 인한 편향을 분석하고 보정 방식을 제안했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yulliwas Ameur (CEDRIC - ROC), Samia Bouzefrane (CEDRIC - ROC), Soumya Banerjee (CEDRIC - ROC)",
          "categories": [
            "cs.AI",
            "stat.ME"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.30742"
        },
        {
          "canon_id": "2611.30670",
          "title": "Beyond the Black Box: A Diagnosis-Driven Agent for Interpretable MIP Solver Tuning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.30670"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "까만 상자처럼 다뤄서 왜 느린지 알 수가 없었거든요",
            "easy1_desc": "혼합 정수 계획법(MIP) 솔루션을 맞춤 조율하는 건 문제마다 달라서 잘못 설정하면 풀리는 시간이 몇 배씩 늘어날 수 있는데요. 지금까지 쓰이던 베이즈 최적화 방식은 결과를 통째로 보면서 어떤 설정이 빠른지만 찾았지, 도대체 왜 빠른지는 알려주지 않았거든요. 쉽게 말하면, 결과만 나오고 과정은 알 수 없는 까만 상자 같았다는 말이에요.",
            "easy2_title": "원인을 찾아내서 더 적은 변경으로 성능을 높였습니다",
            "easy2_desc": "그래서 연구진은 APEC(로그 기반 조율 에이전트)이라는 도구를 만들어 로그를 분석하고 원인을 진단해 믿을 수 있게 조율하도록 했는데요. MIPLIB 2017 전체 벤치마크 시험에서 기본 설정보다 1.58배 좋아진 결과를 보였거든요. 게다가 기존 방식보다 파라미터를 38% 더 적게 바꾸면서도 결과를 쉽게 읽을 수 있게 만들었다는 장점이 있는데, 대신 로그를 해석하고 진단하는 단계를 거쳐야 한다는 점도 함께 따라온다는 겁니다.",
            "topic": "혼합 정수 계획법(MIP) 솔루션의 성능을 높이기 위해 로그를 분석하고 진단하는 조율 에이전트 APEC을 제안한 연구예요.",
            "one_line": "로그를 분석해 원인을 진단하는 MIP 솔루션 조율 에이전트를 개발했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yidong Luo, Weihuang Wen, Xuanhao Pan, Yinya Wang, Shanwen Pu, Chenghao Lan, Dongdong Ge, Tianshu Yu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.30670"
        },
        {
          "canon_id": "2611.30601",
          "title": "Learning Multimodal Representations from Partially Paired, Small-Scale Data",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.30601"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "짝지어진 데이터가 모자라서 멀티모달 학습이 어려웠어요",
            "easy1_desc": "의학 분야처럼 한쪽 데이터만 거대하고 둘이 같이 짝지어진 데이터는 부족할 때가 많은데요, 기존 방식들은 대규모로 짝지어진 데이터만 믿고 있어서 쓰기 힘들었거든요. 연구진이 내놓은 캠오(CAMEO)는 짝이 조금만 있어도 서로 다른 형태의 데이터를 묶어 주는 적대적 학습 기반의 융합 틀이에요. 쉽게 말하면, 짝꿍 데이터가 적어도 AI가 알아서 공통된 특징을 배우게 만든 셈이라는 말이에요.",
            "easy2_title": "적은 짝으로도 더 똑똑하게 맞추는 캠오를 만들었어요",
            "easy2_desc": "그래서 연구진은 미리 학습된 단일 모달 인코더와 교차 모달 잠재 정렬 방식을 합친 캠오를 제안했는데요, 짝지어진 데이터가 적은 상황에서도 기존 대비 더 뛰어난 데이터 효율을 보였다고 해요. 조직 분류나 세포 유형 예측 같은 전산 병리학 작업에서 클립(CLIP) 같은 대조 학습 방법보다 더 나은 성능을 냈다는 장점이 있는데요, 대신 짝이 부족할 때 적대적 정렬이 왜 유용한지를 보여 주는 근거가 된다는 점도 같이 말하고 있어요. 쉽게 말하면, 적은 데이터로도 더 정확하게 찾아내는 모델을 완성했다는 겁니다.",
            "topic": "짝이 부족한 소규모 데이터 환경에서도 멀티모달 표현을 학습할 수 있는 적대적 학습 기반 융합 프레임워크인 캠오(CAMEO)를 제안하고, 전산 병리학 작업에서 뛰어난 효율을 확인한 연구예요.",
            "one_line": "부분적으로 짝지어진 소규모 데이터로 멀티모달을 학습하는 캠오를 개발했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Merel Kuijs, Till Richter, Rushin H. Gindra, Korbinian Traeuble, Christian Matek, Rebeka Lukn\\'arov\\'a, Tingying Peng, Fabian J. Theis",
          "categories": [
            "cs.AI",
            "q-bio.GN"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.30601"
        },
        {
          "canon_id": "2611.30559",
          "title": "Learning What to Change: State-Verified Reinforcement Learning for Educational Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.30559"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "교육용 AI가 학생 정보까지 엉망으로 만드는 문제",
            "easy1_desc": "교육용 AI 에이전트는 단순히 질문에 답하는 걸 넘어 학생의 학습 기록이나 강의 파일 같은 상태 정보를 관리하는데요, 정작 가르치는 내용은 좋아도 이 상태 정보를 업데이트하는 과정에서 오류가 자주 발생한다는 겁니다. 기존의 방식은 텍스트 답변만 확인하거나 도구 사용 여부만 따지다 보니, 실제 작업 환경이 꼬이는 걸 잡아내지 못했거든요. 쉽게 말하면, 말은 잘하는데 뒤에서 서류를 잘못 정리하는 상황인 셈이에요.",
            "easy2_title": "작업 결과를 직접 검증해서 AI의 실수를 바로잡았어요",
            "easy2_desc": "연구진은 상태 검증 강화학습(State-Verified Reinforcement Learning)을 도입해서 AI가 도구를 쓸 때마다 작업 환경이 제대로 바뀌었는지 직접 확인하도록 했는데요, 잘못된 업데이트가 발생하면 보상을 0으로 만드는 강력한 제약을 둔 겁니다. 이렇게 했더니 AI가 단순히 말만 잘하는 게 아니라 실제 학습 환경까지 정확하게 관리하게 되었거든요. 결과적으로 벤치마크 점수가 51.47%에서 80.74%로 크게 올랐고, 오류도 눈에 띄게 줄었다는 겁니다.",
            "topic": "교육용 AI 에이전트가 학습 환경 상태를 정확하게 관리하도록 상태 검증 강화학습을 적용한 연구입니다.",
            "one_line": "상태 검증 강화학습으로 교육용 AI의 작업 오류를 줄였어요.",
            "topic_tag": "AI 에이전트·도구",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [
              "0"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Shengyao Wang, Siyuan Su, Siyu Song, Mengsong Wu, Yiming Luo, Wenbo Wu, Hao Hao, Aimin Zhou",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.30559"
        },
        {
          "canon_id": "2611.30556",
          "title": "Splitting Belief Bases Conditionally based on Constraints for c-Representations and their Solutions",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.30556"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "믿음의 기틀을 쪼개고 싶었는데요",
            "easy1_desc": "조건부 믿음의 기틀을 쪼개는 방법은 관련 있는 부분만 골라서 계산을 줄여 보려고 쓰는 건데요, 그중에서도 좋은 추론을 보여 주는 c-표현을 제약 조건 만족 문제로 쉽게 나타낼 수 있다는 걸 알았거든요. 그런데 기존 방식은 기틀을 쪼갤 때 조건들을 완전히 나누기가 까다로웠다는 말이에요. 뭔 소리냐면, 서로 겹치는 조건이 있을 때 한꺼번에 다루기가 힘들었다는 겁니다.",
            "easy2_title": "제약 조건을 살짝 겹쳐서 따로 풀어 봤습니다",
            "easy2_desc": "그래서 연구진은 조건부 제약 조건 쪼개기라는 개념을 새로 꺼내 들었는데, 하위 기틀끼리 조건들을 서로 공유할 수 있게 넓혀 준 건데요, 이걸 안전하고 완전히 국소화된 갈래로 나누어 제약 시스템을 따로따로 풀 수 있게 만들었다는 겁니다. c-표현의 해를 쪼개는 방법까지 넓혀서 서로 어떤 관계가 있는지 깊게 뜯어봤다는 장점이 있는데요, 대신 새로운 쪼개기 개념들이 기존의 안전한 덮개 방식들과 어떻게 얽혀 있는지 복잡하게 살펴봐야 한다는 점도 같이 따라온다는 겁니다.",
            "topic": "c-표현의 계산을 쉽게 하려고 조건부 제약 조건 쪼개기 개념을 새로 만들고 그 관계를 깊게 살펴본 것에 대한 연구예요.",
            "one_line": "조건부 제약 조건 쪼개기 개념을 도입해 c-표현을 독립적으로 풀도록 했다.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Lars-Phillip Spiegel, Christoph Beierle, Gabriele Kern-Isberner, Alexander Hahn",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.30556"
        },
        {
          "canon_id": "2611.30545",
          "title": "Reproducible by Seed? Not on GPUs: Batch-Dependent Non-Determinism in Text-to-Image Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.30545"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "시드랑 프롬프트를 똑같이 써도 그림이 늘 똑같이 나오지는 않더군요",
            "easy1_desc": "연구진은 텍스트 기반 인공지능 모델에서 프롬프트랑 랜덤 시드를 고정하면 그림이 똑같이 나올 거라고 다들 믿어 왔는데요, 그래픽처리장치(GPU) 환경에서는 그게 통하지 않는다는 걸 확인해 봤습니다. 확산 모델과 자기회귀 모델 등 6개 모델을 여러 수치 정밀도와 세 종류의 GPU 환경에서 최대 100개의 프롬프트로 직접 뜯어봤거든요. 그 결과 시드랑 프롬프트를 똑같이 맞췄어도 단독으로 생성할 때와 배치로 묶어서 돌릴 때의 결과물이 달라진다는 걸 밝혀낸 겁니다. 쉽게 말하면, 똑같은 조건이라도 실행하는 환경이나 GPU 종류에 따라 결과가 완전히 바뀐다는 말이에요.",
            "easy2_title": "배치 크기나 하드웨어가 달라지면 결과물도 완전히 바뀐다는 겁니다",
            "easy2_desc": "그래서 연구진은 단독 이미지와 배치 출력 사이의 구조적 유사성을 비교해 봤는데요, 어떤 자기회귀 모델은 bf16 정밀도에서 유사도가 0.261까지 떨어지고 fp8 확산 모델은 0.68까지 내려간다는 걸 보여줬습니다. 대부분은 그냥 다른 그림이 나오는 정도지만 숫자가 들어간 프롬프트처럼 어떤 경우에는 훨씬 안 좋은 결과가 나오기도 하거든요. 장점은 다채로운 이미지를 얻을 수 있다는 점인데, 대신 벤치마크 비교나 안전성 검사에서는 결과가 왜곡될 수 있다는 단점도 같이 따라온다는 겁니다.",
            "topic": "텍스트-이미지 인공지능 모델에서 시드와 프롬프트를 고정해도 GPU 환경이나 배치 구성에 따라 결과물이 달라지는 비결정성 문제를 분석한 연구예요.",
            "one_line": "텍스트-이미지 AI에서 GPU 환경에 따른 결과물 변동성을 평가했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Javier Conde, Xiuyuan Qi, Shanshan Liu, Pedro Reviriego",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.30545"
        },
        {
          "canon_id": "2611.30422",
          "title": "HWRE-Bench: Can LLM Agents Understand Hardware They Did Not Design?",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.30422"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "만들어져 나온 회로를 보고 에이전트가 그 속마음을 알 수 있을까",
            "easy1_desc": "지금까지의 하드웨어 벤치마크들은 설계 도면부터 시작해서 회로를 앞으로 만들어내는 일만 해왔는데요, 이번 연구진은 그 반대로 이미 만들어진 결과물만 던져주면 인공지능 에이전트가 그걸 보고 제 역할을 할 수 있는지 물어봤다는 겁니다. 그러니까 설계 과정에서 원래 있던 이름이나 구조 같은 정보들이 다 지워진 상태에서, 에이전트가 그 빈틈을 거꾸로 채워낼 수 있는지 시험해 보겠다는 말이에요. 쉽게 말하면, 남이 짜 놓은 코드를 보고 얘가 무슨 짓을 하는지 에이전트가 혼자서 알아낼 수 있는지 파악해 봤다는 셈이에요.",
            "easy2_title": "거꾸로 분석하는 벤치마크를 만들어서 에이전트의 진짜 실력을 뜯어봤다",
            "easy2_desc": "그래서 연구진은 HWRE-Bench라는 이름의 역설계 벤치마크를 만들어서 148번의 시험을 돌려봤는데요, 에이전트들이 스스로 레이아웃 추출기를 만들기도 하고 보안 처리가 된 회로도 척척 분석해 냈다는 겁니다. 다만 에이전트가 진짜 회로 구조를 이해해서 그런 건지, 아니면 질문 방식 때문에 맞춘 건지 헷갈린다는 한계도 있는데요, 장점은 실제 설계 데이터로 다섯 가지 트랙에서 꼼꼼하게 검증해 봤다는 거랍니다. 쉽게 말하면, 에이전트가 회로를 거꾸로 읽어내는 능력을 제대로 시험해 볼 수 있는 도구가 생겼다는 말이에요.",
            "topic": "인공지능 에이전트가 이미 설계된 하드웨어를 거꾸로 분석하고 이해할 수 있는지 검증하기 위해 HWRE-Bench라는 새로운 벤치마크를 제안하고 그 결과를 분석한 내용이에요.",
            "one_line": "하드웨어 역설계용 벤치마크를 만들어 AI 에이전트의 분석 능력을 시험했어요.",
            "topic_tag": "반도체·하드웨어",
            "limit": "에이전트가 구조를 읽는 것이 진짜 필요해서 그런 것인지 질문의 방식 때문인지 명확하지 않아 단순한 정답률만으로는 진정한 이해를 증명할 수 없다는 한계가 있어요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "반도체·하드웨어",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Peilong Zhou, Cangyuan Li, Kaiyan Chang, Ying Wang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.30422"
        },
        {
          "canon_id": "2611.30419",
          "title": "TamperCert: A Benchmark for Detecting Text Tampering in Degree Certificates",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.30419"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "위조된 학위증명서 문제를 가볍게 보고 있었던 겁니다",
            "easy1_desc": "학위증명서는 입학이나 취업 같은 중요한 곳에 쓰이는데, 최근 위조가 늘고 있는데요. 다들 쉽게 찾아낼 수 있을 거라고 생각하지만, 실제로는 2024년에 홍콩대학교 경영대학에서 약 30명의 석사생이 위조 자격증으로 입학한 사실이 드러나는 등 그렇지 않다는 겁니다. 게다가 공개된 벤치마크(평가 기준)가 부족해서 그동안 위조를 찾아내는 연구가 별로 없었다는 말이에요.",
            "easy2_title": "위조 검사 기준을 만들고 탐지기들을 시험해 봤습니다",
            "easy2_desc": "그래서 연구진은 38개 대학이 발급한 실제 학위증명서 400장을 모아 11가지 위조 방식과 4가지 후처리 기법을 적용해 2만 장이 넘는 위조 이미지를 만들고 템퍼서트(TamperCert)라는 벤치마크를 구축했는데요. 이를 통해 13개의 탐지기와 상업용 멀티모달 대형 언어 모델(MLLM) 등을 시험해 봤더니, 모든 위조 방식에 완벽하게 들어맞는 탐지기는 없다는 사실이 드러났다는 겁니다. 쉽게 말하면, 여전히 철저한 위조범은 탐지를 빠져나갈 수 있다는 단점이 있지만, 어떤 후처리가 탐지를 망치는지 구체적으로 알게 된 셈이에요.",
            "topic": "학위증명서의 위조를 찾아내기 위해 템퍼서트(TamperCert)라는 벤치마크를 만들고 여러 탐지기의 성능을 시험해 본 연구예요.",
            "one_line": "학위증명서 위조 탐지를 위한 템퍼서트 벤치마크를 만들고 탐지기 성능을 평가했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": "모든 위조 방식에 신뢰할 수 있는 탐지기는 없으며, 철저한 위조범은 여전히 탐지를 피해 갈 수 있다는 한계가 있습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [
              "2"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "ChiFung Kwan, Kangzhong Wang, Youqian Zhang, Weijie Chen, Jiaqi Gao, Yongjian Wu, Eugene Yujun Fu, Qingqing Ye, Haibo Hu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.30419"
        },
        {
          "canon_id": "2611.30412",
          "title": "DMC-5: Dual-Model Collaboration with Cache-aware Context Compression for Long-horizon Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.30412"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "에이전트가 길게 일할수록 대화 기록이 쌓여 비용이 불어났는데요",
            "easy1_desc": "연구진이 장기 작업 에이전트의 구조를 뜯어봤더니, 매번 길어지는 상호작용 기록을 통째로 집어넣느라 계산 비용과 입력 데이터가 눈에 띄게 불어난다고 해요. 기존의 압축 방식은 전체 정보를 잃거나 요약을 거듭하다 의미가 흐려지는 문제가 있고, 매번 새로 압축하면 압축기 쪽으로 비용이 고스란히 떠넘겨진다는 겁니다. 쉽게 말하면, 정보는 그대로 살리면서 덩치를 줄이기가 마땅치 않았다는 셈이에요.",
            "easy2_title": "기록을 두 가지로 쪼개고 역할도 나눠서 비용을 확 줄여 봤는데요",
            "easy2_desc": "그래서 연구진은 전체 기록 정리는 범용 압축 모델에 맡기고 실제 행동은 특화 에이전트가 맡는 DMC-5라는 비대칭 구조를 제안했어요. 원본 기록은 추가만 되는 전역 뷰로 두고 압축기는 안정된 과거 접두사를 재사용하게 만들어, 에이전트는 최근 기록만 담은 압축된 결정 뷰 위에서 일하게 만든 겁니다. 입력 데이터가 크게 줄어드는 장점이 있는데, 대신 손실 압축 과정에서 중요한 실행 정보를 놓치지 않으려고 YAMATO라는 메모리 추상화 기술을 함께 썼다는 점도 같이 따라온다는 겁니다.",
            "topic": "길어지는 에이전트 작업 기록을 효율적으로 압축하기 위해 범용 압축 모델과 특화 에이전트를 함께 쓰는 비대칭 프레임워크를 제안한 연구예요.",
            "one_line": "기록 압축과 모델 협업으로 에이전트 입력과 비용을 줄였어요",
            "topic_tag": "AI 에이전트·도구",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Haochen Li, Xiaobing Tu, Yinggui Wang, Jinkui Ren, Xiantao Zhang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.30412"
        },
        {
          "canon_id": "2611.30390",
          "title": "Trustworthy Speech-Based Autism Screening under Class Imbalance with Uncertainty-Aware HuBERT Ensembles",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.30390"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "음성으로 자폐를 빨리 찾아내려는데 데이터가 불균형했거든요",
            "easy1_desc": "자폐 스펙트럼 장애(ASD)를 음성으로 일찍 가려내는 일은 제때 치료를 받는 데 중요하다고 하는데요, 문제는 임상 데이터가 적고 데이터가 한쪽으로 치우쳐 있어서 믿을 만한 시스템을 만들기 까다로웠다는 거예요. 그래서 연구진은 불균형한 데이터와 확실성을 따져야 하는 어려움이 있었다고 봤는데요, 결국 정확한 불확실성 측정이 꼭 필요한 상황이었다는 말이에요.",
            "easy2_title": "불확실성을 알 수 있는 허버트 앙상블로 문제를 풀어 봤습니다",
            "easy2_desc": "그래서 연구진은 자기지도학습 허버트(HuBERT) 표현을 바탕으로 하고, 한 명씩 빼며 검증하는 방식(LOSO)과 균형 잡힌 묶음 학습, 몬테카를로 드롭아웃을 합친 불확실성 기반 프레임워크를 제안했는데요. 여러 허버트 모델을 균형 잡힌 부분집합으로 미세 조정하고, 확률 기반 앙상블 평균으로 예측값을 모아 환자 수준에서 합쳤다는 겁니다. 그 결과 아동 병리 음성 데이터베이스(CPSD) 실험에서 발화 수준과 환자 수준 모두에서 높은 균형 정확도와 ROC-AUC 성능을 보였다는 점이 장점인데요, 대신 복잡한 앙상블 구조를 거쳐야 한다는 점도 같이 따라온다는 셈이에요.",
            "topic": "자기지도학습 허버트 표현과 앙상블 방식을 써서 불균형한 데이터 속에서도 불확실성을 고려해 자폐 스펙트럼 장애를 음성으로 안정적으로 선별하는 틀을 제안한 연구예요.",
            "one_line": "허버트 앙상블로 자폐 음성 선별 프레임워크를 만들었어요",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Nihel Loubna Ghennani (IRIT, GBM), Mourtada Benazzouz (GBM), Julie Mauclair (IRIT-SAMoVA, IRIT)",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.30390"
        },
        {
          "canon_id": "2611.30353",
          "title": "PseuDRAGON: Knowledge-Guided Local LLMs for Financial-Data Pseudonymization in Closed Networks",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.30353"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "가명 처리할 때마다 매번 다르게 대답하는 게 문제였죠",
            "easy1_desc": "폐쇄망에서 금융 데이터를 가명 처리하는 직원들을 로컬 대형 언어 모델(LLM)이 돕는데요, 입력이 같은데도 모델이 대답을 매번 다르게 내놓는 경우가 있다는 거예요. 연구진은 그래서 확정된 판정과 수정을 모델 바깥에 두고 정확한 이름 찾기와 학습된 규칙으로 다시 쓰게 만들었는데요. 전문가가 검토할 때는 기관 정책, 국가 개인정보법, 국제 출처 순으로 찾아보도록 워크플로를 짰다는 말이에요. 쉽게 말하면, AI가 오락가락하는 바람에 생기는 혼란을 줄이려고 사람이 확인한 정답을 따로 모아 재활용하는 셈이라는 겁니다.",
            "easy2_title": "사람이 확인한 정답을 기억해 두었다가 그대로 다시 씁니다",
            "easy2_desc": "그래서 연구진은 'PseuDRAGON'이라는 시스템을 만들어, 승인된 판정과 수정 이력을 바깥에 저장해 두고 이름 찾기와 규칙으로 다시 쓰게 했는데요. 한 기관의 92개 컬럼을 가지고 해 봤더니, 모든 학습 판단이 있을 때는 같은 승인 검사 아래에서 다시 쓰는 라벨이 75개에서 83개로 늘어났다고 해요. 학습 판단의 25%만 쓸 때는 보이지 않는 이름에 대한 규칙을 안 쓰면 추가로 개인정보를 놓치는 실수를 없앨 수 있는 장점이 있는데, 대신 다시 쓰는 양이 줄어든다는 단점도 같이 따라온다는 겁니다. 쉽게 말하면, 과거의 정답을 얼마나 믿고 쓰느냐에 따라 정확도와 재사용률이 달라진다는 말이에요.",
            "topic": "폐쇄망에서 금융 데이터 가명 처리를 돕기 위해 확인된 판단과 규칙을 재사용하는 PseuDRAGON 시스템을 개발하고 그 성능을 검증한 내용이에요.",
            "one_line": "폐쇄망 금융 데이터 가명을 처리하는 PseuDRAGON을 개발했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                false
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "5/6",
            "evidence_all": false,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Gwangui Hong, Seonho An, Seonkyu Lim, KyungTae Lim, Min-Soo Kim",
          "categories": [
            "cs.AI",
            "cs.CR"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.30353"
        },
        {
          "canon_id": "2611.30335",
          "title": "MH-RAG-DIVE: Dynamic and Cost-Efficient Multi-Hop RAG Evaluation via Tree-Cached Dialogue Simulation",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.30335"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "복잡한 대화를 반영하지 못했던 기존의 평가 방식",
            "easy1_desc": "검색 증강 생성(RAG) 시스템의 성능을 평가할 때는 기존 방식을 주로 써왔는데요, 이게 한 번 묻고 답하는 방식 위주로 되어 있어서 복잡하게 여러 단계를 거치는 대화 상황을 제대로 잡아내지 못한다는 문제가 있었거든요. 쉽게 말하면, 실제 복잡한 사용자 질문을 따라가지 못하는 셈이에요.",
            "easy2_title": "동적 대화 시뮬레이션과 대화 캐싱으로 비용을 아끼는 평가 체계를 만들었습니다",
            "easy2_desc": "그래서 연구진은 여러 단계를 거치는 대화를 동적으로 시뮬레이션하는 MH-RAG-DIVE라는 평가 프레임워크를 도입했는데요, 이전 평가의 대화를 재사용하는 대화 캐셔를 함께 써서 동적인 성격은 살리면서도 토큰 소비를 크게 줄였다는 장점이 있거든요. 대신 복잡한 환경을 다루다 보니 RAG 시스템이 마주하는 새로운 도전 과제들도 함께 드러났다는 겁니다.",
            "topic": "복잡하고 여러 단계를 거치는 대화 상황에서 검색 증강 생성(RAG) 시스템을 동적이고 비용 효율적으로 평가하는 프레임워크를 제안하는 내용이에요.",
            "one_line": "다중 단계 대화를 동적으로 평가하는 RAG 평가 프레임워크를 제안했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Lorenz Brehme, Daniel Hillebrand, Thomas Str\\\"ohle, Ruth Breu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.30335"
        },
        {
          "canon_id": "2611.30281",
          "title": "Learning Heterogeneous Reasoning in Large Language Models: From Mode Compatibility to Local Bottlenecks",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.30281"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "다양한 선생님의 풀이를 섞어 가르치면 똑같이 배울 수 있을까",
            "easy1_desc": "연구진은 여러 가르침 방식에서 나온 추론 과정을 한데 모아 가르칠 때, 따로 표시를 주지 않아도 표준 미세조정(SFT) 방법이 그 다양한 전략을 제대로 배울 수 있는지 알아봤는데요. 살펴보니 다음 토큰 예측 목표가 접두사 사후 확률에 따라 모드를 가중치로 두고 다른 모드의 가능성이 낮아지면 하나의 모드에 집중하는 식으로 최적의 자가회귀 모델이 표현될 수 있음을 확인했다고 해요. 뭔 소리냐면, 섞인 데이터에 따로 표시가 없어도 모델이 알아서 상황에 맞춰 전략을 골라잡을 수 있다는 말이에요.",
            "easy2_title": "전체 섞임 문제는 사라지고 국소적인 실수 구간이 걸림돌이 된다",
            "easy2_desc": "그래서 0.6B에서 14B에 이르는 다양한 크기의 모델과 데이터 예산을 가지고 규모를 키워 실험해 봤는데요. 전체적인 모드 혼란은 대부분 사라졌고, 대신 진짜 문제의 원인은 국소적인 상태 추적 전이 과정으로 옮겨간다는 사실을 알아냈어요. 국소적인 실수 하나가 끝에까지 영향을 주는 경우는 전체의 일부분뿐인데, 이 핵심 추론 노드(Critical Reasoning Nodes)를 고쳐 주면 남은 과정을 끝낼 능력이 있을 때 망가진 경로를 다시 살려낼 수 있다는 장점이 있거든요. 쉽게 말하면, 전체를 다 뒤엎지 않고 꼭 필요한 국소 부위만 고쳐도 성능을 건질 수 있다는 셈이에요.",
            "topic": "대형 언어 모델이 서로 다른 여러 추론 전략을 섞어서 학습할 때의 배움 가능성과 국소적 병목 현상을 분석한 연구예요.",
            "one_line": "대형 언어 모델의 이질적 추론 학습과 국소 병목을 분석했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Sunbowen Li, Dandan Song, Shengkun Ma, Xuanning Cao",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.30281"
        },
        {
          "canon_id": "2611.30233",
          "title": "CLIP-FMoE: Scalable CLIP via Fused Mixture-of-Experts with Enforced Specialization",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.30233"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존에 쓰던 MoE 방식을 그대로 붙였더니 계산이 느려지고 성능이 떨어졌는데요",
            "easy1_desc": "딥러닝 모델의 규모를 키우면서도 계산 효율을 지키려고 믹스처 오브 엑스퍼츠(Mixture-of-Experts, MoE) 구조를 쓰곤 하는데요, 이걸 대조 학습용 비전-언어 모델인 클립(Contrastive Language-Image Pre-training, CLIP)에 그냥 가져다 붙였더니 순차적으로 학습하는 과정에서 계산 부담이 커지고 제로샷(Zero-shot, 사전 학습 없이 곧바로 수행하는 능력) 성능이 떨어지는 문제가 생겼다는 거예요. 뭔 소리냐면, 모델을 키우려고 좋은 구조를 썼는데 오히려 학습이 무거워지고 원래 가졌던 유연함까지 깎였다는 말이에요.",
            "easy2_title": "전문가 모델을 따로 훈련하고 퓨전 게이트로 묶어서 해결해 봤습니다",
            "easy2_desc": "그래서 연구진은 클립파이모에(CLIP-FMoE)라는 새로운 방식을 제안했는데요, 고립된 제약 대조 학습(Isolated Constrained Contrastive Learning) 파이프라인으로 군집 기반 데이터 조각에서 전문가들을 따로 빠르게 키우고, 퓨전 게이트(Fusion Gate)라는 장치를 써서 원래 갖고 있던 지식을 잊어버리는 치명적 망각(Catastrophic forgetting)을 막았다는 겁니다. 여러 벤치마크로 실험해 봤더니 다운스트림 태스크(고유의 하위 과제) 성능은 꾸준히 좋아지면서도 제로샷 능력은 그대로 지켜냈다고 하는데요, 다양한 문맥 길이에서도 튼튼한 성능을 보여줘서 여러 실제 현장에 쓰기 좋다는 장점이 있는 반면, 복잡한 구조를 관리해야 한다는 점도 같이 따라온다는 겁니다.",
            "topic": "믹스처 오브 엑스퍼츠 구조를 클립 모델에 맞게 고쳐서, 계산 효율과 제로샷 성능을 함께 지키는 방법인 클립파이모에를 제안한 연구예요.",
            "one_line": "클립파이모에 방식을 제안해 효율과 성능을 높였어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Luong Tran, Lan-Cuong Nguyen, Huynh Dang Nguyen, Dat Nguyen Cong, Dung D. Le, Van Nguyen",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.30233"
        },
        {
          "canon_id": "2611.30200",
          "title": "Adopting AI Technologies without Traps: A Multi-Agent Reinforcement Learning Framework",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.30200"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI를 쓰면 당장 편해지지만 부작용도 같이 오거든요",
            "easy1_desc": "인공지능(AI) 기술과 AI 에이전트가 교육이나 경제, 연구 같은 곳에서 중요하게 쓰이면서 생산성이 크게 오르는 좋은 점도 있지만, 일자리나 교육 기회가 줄어들고 생각하는 능력이 떨어지는 나쁜 점도 같이 생기거든요. 뭔 소리냐면, 무작정 쓰면 득보다 실이 클 수도 있다는 말이에요. 그래서 이런 함정에 빠지지 않고 AI를 가장 알맞게 쓰는 방법을 찾아볼 필요가 있다는 겁니다.",
            "easy2_title": "여러 AI가 함께 움직이는 틀을 만들어 최적의 방법을 찾아봤습니다",
            "easy2_desc": "그래서 연구진은 사람과 AI 에이전트가 함께 들어가는 다중 에이전트 마르코프 결정 과정(MDP) 기반의 강화학습 모델링 틀을 만들었는데요, 이걸로 AI를 쓸 때 생기는 장기적인 변화를 살펴보고 가장 알맞은 도입 전략을 찾았다는 겁니다. AI를 쓰면서 생기는 나쁜 점은 MDP에서 원치 않는 상태 변화나 마이너스 보상으로 나타내도록 했거든요. 쉽게 말하면, AI와 사람이 어떻게 어울려야 함정에 안 빠지는지 계산해 본 셈이에요.",
            "topic": "인공지능(AI) 도입 때 생기는 함정을 피하려고 여러 에이전트가 함께 움직이는 강화학습 모델을 세워 최적의 방안을 분석한 연구예요.",
            "one_line": "AI 도입의 부작용을 막는 다중 에이전트 강화학습 모델을 개발했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Jitong Yang, Avinash Reddy Mudireddy, Ziqing Lu, Huan Cai, Weiyu Xu",
          "categories": [
            "cs.AI",
            "econ.TH"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.30200"
        },
        {
          "canon_id": "2611.29989",
          "title": "Differential Proteomics to XAI Rules: A SHAP-FOL-ILP Modeling for Lung Adenocarcinoma",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.29989"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "폐암 데이터로 단백질 차이를 찾아봤습니다",
            "easy1_desc": "연구진은 폐선암(LUAD) 환자 111명의 조직 샘플 213개를 가지고 차등 단백질 발현 분석부터 규칙 학습까지 연결하는 해석 가능한 작업 흐름을 개발해 봤는데요, 9518개의 단백질을 추려내고 통계적 검정을 거쳤다는 겁니다. 뭔 소리냐면, 종양 조직과 인접 정상 조직 사이에서 단백질이 어떻게 다른지 샅샅이 뜯어봤다는 말이에요. 쉽게 말하면, 폐암을 구별할 수 있는 단백질 신호를 찾기 위해 복잡한 데이터 정리를 먼저 해낸 셈이라는 겁니다.",
            "easy2_title": "분류 성능은 높았지만 독립적인 검증은 더 필요하다고 합니다",
            "easy2_desc": "그렇게 만든 분류 모델은 뛰어난 성능을 보였고 1차 논리 규칙 학습까지 연결해 냈는데요, 장점은 지표들이 매우 높게 나왔다는 거지만 대신 이번 결과는 하나의 코호트 안에서 종양과 정상 조직을 구별한 것에 그친다는 단점도 같이 따라온다는 겁니다. 그래서 연구진은 생체표지자(Biomarker)나 임상적 주장을 뒷받침하려면 독립적인 검증과 규칙 안정성 평가가 더 필요하다고 밝혔어요. 쉽게 말하면, 성능은 훌륭하지만 실제 현장에 쓰려면 앞으로 확인해야 할 숙제들이 아직 남아 있다는 말이에요.",
            "topic": "폐선암 데이터를 활용해 단백질 차이를 분석하고, 분류 모델과 논리 규칙 학습을 연결하는 해석 가능한 작업 흐름을 개발한 연구예요.",
            "one_line": "폐선암 단백질 데이터로 분류와 규칙 학습 모델을 만들었어요.",
            "topic_tag": "의료·바이오",
            "limit": "생체표지자 및 임상적 주장을 입증하려면 독립적인 검증, 규칙 안정성의 반복 평가, 그리고 추가적인 생물학적 주석 작업이 필요하다고 밝혔습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "의료·바이오",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Surajit Das",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.29989"
        },
        {
          "canon_id": "2611.29975",
          "title": "Aligning Judge Models to Be Logically Consistent Multi-Rule Interpreters",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.29975"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "전체 규칙을 한꺼번에 보여주었더니 판정이 달라지더라",
            "easy1_desc": "연구진이 인공지능(AI) 모델의 기술 거버넌스를 위해 여러 규칙을 다룰 때, 규칙 하나씩 물어보지 않고 전체 규칙을 한꺼번에 주었더니 모델이 규칙을 다르게 해석하기 시작했다는 건데요. 이렇게 하면 규칙을 따로따로 볼 때 내린 결론과 서로 부딪치는 모순이 생긴다는 말이에요. 예를 들어, 다른 목적을 쫓지 못하게 하는 안전 관련 규칙이 큰 규칙 세트 속에 들어가 있으면, 모든 테스트 모델이 이를 위반했다고 여길 가능성이 낮아진다는 겁니다. 쉽게 말하면, 전체 판을 보여주면 모델이 자기도 모르게 더 너그러워진 셈이에요.",
            "easy2_title": "모순을 줄이는 방법을 살펴보고 명확히 다뤄야 한다고 주장했다",
            "easy2_desc": "그래서 연구진은 프롬프트 사용, 그룹 상대 정책 최적화(GRPO)를 이용한 일관성 훈련, 반복적인 규칙 다듬기 같은 여러 방법으로 이런 모순을 줄여보려고 했는데요. 주변 규칙이 원래 규칙의 해석에 영향을 준다는 점은 사람의 법률 해석과 비슷하지만, 법과 달리 이런 상호작용이 지금은 판정 모델 안에서 남몰래 일어난다는 거예요. 이로 인해 생기는 해석의 차이가 뒷단에서 AI 정렬 실패로 이어지지 않도록, 규칙 설계자들이 다중 규칙 상호작용을 직접 측정하고 챙겨야 한다는 주장이에요. 서류나 틀을 명확히 하면 숨겨진 오류를 줄이는 장점이 있는 대신, 설계자가 신경 써야 할 몫이 늘어난다는 점도 같이 따라온다는 겁니다.",
            "topic": "인공지능 판정 모델이 여러 규칙을 한 번에 처리할 때 생기는 모순 문제를 분석하고 이를 해결하는 방법을 다룬 논문이에요.",
            "one_line": "AI 판정 모델의 다중 규칙 불일치 문제를 분석하고 해결책을 제시했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Michel Liao, Nimra Nadeem, Luxi He, Peter Henderson",
          "categories": [
            "cs.AI",
            "cs.CY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.29975"
        },
        {
          "canon_id": "2611.29876",
          "title": "Weight Averaging at Small Budgets Confounds Formula-Labeled Pretraining in Microstructure-Property Regression: A Pre-Specified Study with Post Hoc Rechecks",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.29876"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "공식으로 학습시킨 AI를 적은 데이터로 미세조정했더니 예측이 한쪽으로 쏠렸는데요",
            "easy1_desc": "연구진이 물리 공식으로 만든 가짜 미세구조 데이터로 15만 장을 미리 학습시킨 뒤 400개의 정답으로 미세조정을 해봤더니, 전도도 과제에서 예측값을 0.64배로 납작하게 압축해 버리는 현상이 나타났다는 거예요. 심지어 이미지넷(ImageNet)으로 초기화한 것보다 400개 레이블 학습 오차가 4배나 컸는데요. 원인을 뜯어보니 데이터 생성기가 낮은 전도도 상을 반대 색상 대비로 그려낸 문제와, 지수 이동 평균(EMA) 가중치가 미세조정 일정 후에도 초기 가중치의 16%나 붙잡고 있었던 두 가지 문제가 얽혀 있었던 셈이에요. 쉽게 말하면, 가중치 평균화와 반대 색상 대비라는 두 가지 요인이 겹쳐서 초기 학습 효과를 엉망으로 만들었다는 말입니다.",
            "easy2_title": "지수 이동 평균을 빼고 다시 확인해 보니 결과가 엇갈렸다는 겁니다",
            "easy2_desc": "그래서 연구진이 지수 이동 평균을 빼고 다시 확인해 봤는데요, 전도도 과제에서는 기울기가 0.97까지 좋아졌지만 일치하는 조건과 불일치하는 조건의 평균값이 서로 겹쳐서 비교가 확실하지 않게 나왔어요. 반면 강성도 과제에서는 지수 이동 평균을 뺀 공식 사전학습이 100개의 레이블 조건에서 이미지넷 대비 오차를 18% 낮춰주는 장점이 있었다는 겁니다. 대신 작은 예산으로 비교할 때 사전학습 가중치에서 시작하는 가중치 평균들이 결과를 뒤흔들 수 있기 때문에, 마지막 가중치로 꼭 다시 확인해야 한다는 점을 연구진은 지적했어요. 쉽게 말하면, 조건에 따라 약이 되기도 하고 독이 되기도 하니 마지막 가중치 확인이 꼭 필요하다는 말이에요.",
            "topic": "물리 공식 기반 사전학습을 적은 레이블로 미세조정할 때 가중치 평균화와 대비 극성이 미치는 영향에 대한 연구예요.",
            "one_line": "물리 공식 기반 사전학습 모델의 미세조정 오류 원인을 분석했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 1,
            "bad_numbers": [
              "15"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Jonghyun Lee, Soojung Kang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.29876"
        },
        {
          "canon_id": "2611.29744",
          "title": "Who Sent It or How It Moved? Sender Shortcuts in Cryptocurrency Anti-Money-Laundering Benchmarks, Audited on Elliptic2 and Elliptic++",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.29744"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "자금이 어떻게 움직이는지가 아니라 누가 보냈는지만 보고 있었던 건데요",
            "easy1_desc": "연구진은 비트코인 자금세탁 방지 연구에 널리 쓰이는 Elliptic2와 Elliptic++ 두 가지 공개 벤치마크를 살펴봤는데요. 이 데이터셋들은 자금의 이동 방식이 아니라 돈을 보낸 주체를 기준으로 라벨이 붙는다는 점에 주목했어요. 그래서 모델들이 정말 자금세탁의 흐름을 배우는지, 아니면 단순히 누가 돈을 보냈는지 힌트만 주워 담는지 알아보기 위한 진단 방식을 제안해 봤거든요. 쉽게 말하면, 진짜 실력을 키운 건지 아니면 족보를 외운 건지 확인해 보겠다는 말이에요.",
            "easy2_title": "데이터를 어떻게 묶느냐에 따라 꼼수를 쓰는 정도가 완전히 달랐습니다",
            "easy2_desc": "연구진이 제안한 방식으로 검사해 봤더니, Elliptic2에서는 모델이 보낸 사람 이름표만 보고 맞추는 꼼수를 썼다는 걸 확인했는데요. 반면에 개별 주소를 단위로 쓰는 Elliptic++에서는 그런 꼼수가 거의 없었다는 거예요. 보낸 주소를 아예 가리고 시험해 봤을 때 Elliptic2는 성능이 뚝 떨어지는 단점이 있는데, Elliptic++는 원래 성능을 꽤 잘 유지한다는 장점이 있거든요. 결국 데이터셋의 성격에 따라 꼼수가 통하기도 하고 안 통하기도 하니까, 앞으로는 벤치마크마다 이런 진단을 꼭 해봐야 한다는 겁니다.",
            "topic": "비트코인 자금세탁 방지 벤치마크들이 보낸 사람 정보에 얼마나 의존하는지 진단하는 프로토콜을 제안하고 그 차이를 비교했어요.",
            "one_line": "자금세탁 방지 벤치마크들의 송신자 의존성을 진단하는 프로토콜을 제안했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": "연구진은 송신자 기반 라벨 규칙 때문에 하나의 벤치마크에서는 심각한 꼼수가 생기고 다른 쪽에서는 거의 없다는 점을 확인했으므로, 앞으로는 각 벤치마크마다 이 진단을 반드시 실행해야 한다고 밝혔어요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Mohammad Nasir Uddin",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.29744"
        },
        {
          "canon_id": "2611.29519",
          "title": "Layer-Level Control of Language Model Execution in Agent Frameworks",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.29519"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "에이전트가 언어 모델의 속을 들여다보지 못했다는 건데요",
            "easy1_desc": "에이전트 프레임워크가 프롬프트와 응답만 오가는 방식으로 언어 모델을 움직여 왔는데요. 연구진은 모델의 중간 상태나 레이어 수준의 실행 제어 권한을 에이전트 런타임에 드러내는 새로운 하네스 디자인을 제안했습니다. 상태 수집과 정책 피팅 그리고 실행을 서로 연결해서 중간 상태를 바탕으로 계산량을 배분할 수 있게 만들었다는 건데요. 뭔 소리냐면, 겉모습만 보던 기존 방식에서 벗어나 모델 내부를 직접 보며 제어하겠다는 말이에요.",
            "easy2_title": "레이어 수준에서 제어해 봤더니 지연 시간이 줄었습니다",
            "easy2_desc": "그래서 연구진은 쌍을 이룬 모델 상태에서 이어붙이기 브리지와 상태 조건부 실행 정책을 학습한 뒤 추론 과정에 적용하는 시제품을 만들어 시험해 봤는데요. WildChat 대화에서 뽑은 원문으로 만든 5,000개의 타입 결정 항목을 담은 동결된 프록시 코퍼스로 학습을 거쳤다고 해요. JevBench로 작업 정확도와 전체 모델 예측 일치도, 런타임 오버헤드를 포함한 엔드투엔드 지연 시간을 측정해 봤더니, 작업 정확도는 전체 모델 추론과 비슷한 수준을 유지하면서 평균 지연 시간은 약 15% 줄어드는 결과를 보였다고 합니다. 속도가 빨라지는 장점이 있는데, 대신 내부 상태를 세밀하게 수집하고 제어해야 하므로 런타임 구조가 복잡해진다는 점도 같이 따라온다는 겁니다.",
            "topic": "에이전트 프레임워크에서 언어 모델의 내부 중간 상태와 레이어 수준 실행을 제어하여 계산을 효율화하는 하네스 디자인을 제안하고 그 성능을 평가한 연구예요.",
            "one_line": "에이전트 런타임에서 언어 모델의 레이어 수준 제어를 수행하는 하네스 디자인을 제안하고 평가했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [
              "one_line 54자"
            ],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Ran Guan, Yiqi Lin, Xiangxi Tian, Yige Luo, Mi Zhou",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.29519"
        },
        {
          "canon_id": "2611.29473",
          "title": "The norm axiom and factor hyperfields",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2611.29473",
            "arxiv": "https://arxiv.org/abs/2611.29473"
          },
          "published": "2026-11-22",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": 0,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "노름 공리가 있으면 그 구조가 필드에서 온 것인지 물어봤는데요",
            "easy1_desc": "연구진은 크라스너(Krasner)의 뜻에 따른 노름 공리를 갖춘 모든 값 매겨진 하이퍼필드(valued hyperfield)가 상대 오차 ρ까지 읽은 값 매겨진 필드 K의 형태인지 물어봤는데요. 이 질문은 노름 공리에 달려 있다는 겁니다. 만약 값 매겨진 하이퍼필드가 필드의 몫이라면, 노름 공리가 필드의 값매김에 대한 T=1+m_ρ를 강제한다는 말이에요. 쉽게 말하면, 이 질문이 모든 크라스너 값 매겨진 하이퍼필드가 그런 몫인지 묻는 것과 같아진다는 셈이에요.",
            "easy2_title": "값 군이 정수일 때는 직접 증명해 냈고 일반적인 질문은 아직 남아 있습니다",
            "easy2_desc": "그래서 값 군이 Z(정수)인 경우에는 그것이 맞다고 직접 증명해 냈는데요. 대신 노름 공리가 없으면 대답은 아니오가 된다는 거예요. 매수루스(Massouros)의 하이퍼필드들은 비자명한 값매김을 가지면서 다른 공리들을 다 만족해도 팩터 하이퍼필드는 아니라는 장점이 있는데, 일반적인 질문은 여전히 열려 있다는 겁니다.",
            "topic": "노름 공리를 만족하는 크라스너 값 매겨진 하이퍼필드가 필드의 몫 형태인지에 대한 증명과 그 성질을 밝힌 연구예요.",
            "one_line": "노름 공리를 갖춘 하이퍼필드가 필드의 몫인지 증명했어요",
            "topic_tag": "수학·이론",
            "limit": "일반적인 질문은 여전히 열려 있습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "수학·이론",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Alessandro Linzi",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2611.29473"
        },
        {
          "canon_id": "2611.29306",
          "title": "DoppelVet: Comparative Safety Verification for Self-Evolving Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.29306"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "잘못된 기억을 스스로 쌓는 에이전트의 위험성",
            "easy1_desc": "스스로 진화하는 에이전트가 피드백을 기억이나 기술로 쌓으며 실력을 키우는데요, 잘못된 승인 하나가 앞으로의 행동에 큰 악영향을 준다는 거예요. 특히 두 번의 업데이트가 검증기에는 똑같은 증거를 주면서도 완전히 반대되는 안전 결과를 낼 수 있어서, 기존 증거만으로는 구별할 수 없다는 말이에요. 쉽게 말하면, 겉보기엔 비슷해 보여도 엉뚱한 방향으로 변할 수 있는 셈이라는 겁니다.",
            "easy2_title": "대안을 만들어 비교하는 DoppelVet 도입",
            "easy2_desc": "그래서 연구진은 에이전트가 영구 상태에 들어가기 전에 제안된 업데이트를 미리 검사하는 도펠벳(DoppelVet)이라는 검증 프레임워크를 만들었는데요, 안전 라벨 없이도 기존 검증기가 쓰는 모든 신호와 일치하는 대안을 스스로 만들어 낸다는 거예요. 두 업데이트를 같은 상태에서 다시 실행하고 행동을 직접 비교해서 후보를 유지할지 결정하는 방식인데요, 탐지 성능이 좋아지는 장점이 있는 반면 추가적인 비교 연산 과정을 거쳐야 한다는 점도 같이 따라온다는 겁니다.",
            "topic": "스스로 진화하는 에이전트의 안전성을 높이기 위해 대안 비교를 활용하는 도펠벳 검증 프레임워크를 제안하고 성능을 평가한 연구예요.",
            "one_line": "스스로 진화하는 에이전트의 안전 검증을 위한 도펠벳 프레임워크를 개발하고 성능을 평가했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [
              "one_line 51자"
            ],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yifan Duan, Du Yin, Siyuan Zheng, Chao Xue, Lihuan Li, Flora D. Salim",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.29306"
        },
        {
          "canon_id": "2611.29259",
          "title": "Look Back: Reinforcement Learning with Counterfactual World Models",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2611.29259",
            "arxiv": "https://arxiv.org/abs/2611.29259"
          },
          "published": "2026-11-22",
          "first_seen": "2026-11-27",
          "backlog": true,
          "hf_upvotes": 0,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "복잡한 환경에서 행동의 결과를 제대로 알기 어려웠습니다",
            "easy1_desc": "에이전트가 복잡하고 무작위성이 강한 환경에서 일할 때는 예측 범위를 넘어서는 변화와 우연 요소 때문에 자신의 행동이 어떤 결과를 낳았는지 알기 어렵거든요. 연구진은 환경 전체를 새로 상상하는 것보다, 실제로 일어난 궤적에서 행동만 바꿔 보는 게 훨씬 쉽다고 봤다는 거예요. 뭔 소리냐면, 이미 벌어진 일에 기대어 다른 행동을 해 보고 그 차이를 살펴보자는 말이에요. 결국 복잡한 세상을 통째로 똑같이 만들어내지 않고도 효과적인 행동을 배울 수 있다는 겁니다.",
            "easy2_title": "반사실적 세계 모델을 활용하는 새로운 학습법을 제안했습니다",
            "easy2_desc": "그래서 연구진은 실제로 관찰된 기록을 바탕으로 같은 우연 속에서 다른 행동을 했을 때 어떤 일이 벌어질지 예측하는 '반사실적 세계 모델'을 만들었는데요, 이를 활용하는 정책 기울기 추정기인 RLB를 선보였다는 거로 보입니다. 이 방법은 반사실적 보상을 기준점으로 삼아 환경의 운 덕분인지 진짜 행동 때문인지 갈라내고, 편향이 없으면서도 분산을 줄일 수 있음을 증명했어요. 환경 변화가 행동 변화보다 예측하기 어려울 때 이 모델이 일반 모델보다 훨씬 배우기 쉽다는 장점이 있는데, 대신 반사실적 추론을 위해 관찰 기록을 잘 다루어야 한다는 점도 같이 따라온다는 겁니다.",
            "topic": "복잡한 환경에서 에이전트가 행동의 효과를 더 잘 학습하도록 돕는 반사실적 세계 모델과 그 추정기인 RLB를 제안한 연구예요.",
            "one_line": "반사실적 세계 모델과 RLB로 에이전트 학습법을 제안했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Jinwoo Kim, Toghrul Abbasov, Lucius E. J. Bynum, Aahlad Puli, Stephanie Milani, Hyunwoo Ryu, Seunghoon Hong, Kyunghyun Cho, Rajesh Ranganath",
          "categories": [],
          "comments": 2,
          "pdf": "https://arxiv.org/pdf/2611.29259"
        },
        {
          "canon_id": "2611.29255",
          "title": "NoeVera: Can Knowledge Guide Experiments and Experiments Refine Knowledge?",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.29255"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "무엇을 시험해 봐야 할지 고르는 게 더 골치 아프다",
            "easy1_desc": "대형 언어 모델 서비스가 커질수록 서버 시스템을 최적화하는 일이 복잡해졌는데요, 성능을 예측하는 건 이제 큰 문제가 아니라는 거예요. 진짜 어려운 건 어떤 메커니즘이 중요한지, 어떤 설정을 시험해 봐야 할지, 어떤 증거가 더 필요한지 정하는 일이라는 말이에요. 쉽게 말하면, 뭘 몰라서 막히는 게 아니라 뭘 먼저 파 봐야 할지 고르기가 힘들다는 셈이에요.",
            "easy2_title": "에이전트가 직접 지식을 쌓고 실험을 맞물려 돌리게 만들었다",
            "easy2_desc": "그래서 연구진은 논문과 코드를 지속적인 지식 데이터베이스로 바꾸는 노에베라(NoeVera)라는 에이전트 시스템을 만들어 봤는데요, 역할별 에이전트들이 그 지식을 바탕으로 추론하고 시뮬레이터를 불러와 수치를 확인하게 설계된 거예요. 실험 결과를 다시 기록으로 남겨서 지식이 실험을 이끌고 실험이 다시 지식을 다듬는 구조라는 장점이 있는데요, 대신 에이전트가 과거의 적용 함정에 빠질 가능성이 8% 정도는 남아 있다는 점도 같이 따라온다는 겁니다.",
            "topic": "대형 언어 모델 서빙 시스템에서 지식 기반과 실험을 맞물려 최적화 설정을 찾아내는 에이전트 시스템인 노에베라의 성능과 구조를 다룬 내용이에요.",
            "one_line": "지식과 실험을 맞물려 최적화 설정을 찾는 노에베라 시스템을 개발했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "재사용되는 출처 보존형 증거 기록은 전체 적용 함정의 8%에서 지나치게 일반화되는 경향을 보인다고 해요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Pinaki Prasad Guha Neogi, Spyros Mastorakis, Ankur Mallick, Saravan Rajmohan, Victor R\\\"uhle",
          "categories": [
            "cs.AI",
            "cs.CL",
            "cs.DC",
            "cs.IR",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.29255"
        },
        {
          "canon_id": "2611.29154",
          "title": "MVAgent: Per-Video Agents under Global Coordination for Multi-Video Understanding",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.29154"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "영상을 여러 개 같이 보며 풀려니 기존 방식은 머리가 복잡해지더라고요",
            "easy1_desc": "여러 영상에서 단서를 모아 풀어야 하는 문제는 각 영상의 내용을 살피는 일과 영상끼리 연결 짓는 일을 동시에 해야 하거든요. 그런데 기존 AI 에이전트들은 이 모든 판단을 하나의 제어 장치에서 한꺼번에 처리하려고 했습니다. 그러다 보니 매번 모든 영상의 관찰 내용이 쌓여서 맥락이 너무 길어지고 복잡해진다는 말이에요.",
            "easy2_title": "그래서 영상마다 따로 일하는 에이전트를 두고 전체를 조율하는 방식을 써봤습니다",
            "easy2_desc": "연구진은 영상마다 전담 에이전트인 LocalAgent를 두고, 이들을 조율하는 GlobalAgent를 따로 두는 MVAgent 프레임워크를 제안했는데요. 각 LocalAgent는 자기 영상만 따로 관찰하고 기록하며, GlobalAgent는 이들의 보고를 받아 전체 추론을 이끈다는 겁니다. 그 결과 Qwen3.5 모델을 썼을 때 기존 단일 추론 방식보다 전체 벤치마크 점수가 평균 5.1점 오르는 장점이 있었는데요, 대신 여러 에이전트가 소통해야 하므로 구조가 조금 복잡해진다는 점도 함께 기억해야 합니다.",
            "topic": "여러 영상을 동시에 이해해야 할 때 국소적인 관찰과 전체적인 조율 역할을 나누어 처리하는 멀티 영상 이해 에이전트 프레임워크인 MVAgent에 대한 연구예요.",
            "one_line": "역할을 나눈 멀티 영상 에이전트로 성능과 속도를 높였어요.",
            "topic_tag": "AI 에이전트·도구",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Kewei Wei, XueXiang Wen, Bocheng Hu, Weili Xu, Haiyang Yu, Kaiyue Zhou, Gaoang Wang",
          "categories": [
            "cs.AI",
            "cs.CV"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.29154"
        },
        {
          "canon_id": "2611.29133",
          "title": "The Retry Tax: Why Static Same-Task Retries Can Cost More per Completion",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.29133"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "실패했다고 그냥 똑같이 다시 시키면 비용만 더 불어난다는 겁니다",
            "easy1_desc": "연구진은 실패한 에이전트를 그냥 다시 시키면 전체 완료 작업 수는 늘어나지만 건당 비용도 같이 뛴다는 점을 짚어봤는데요, 피드백 없이 처음 프롬프트와 작업 공간만 그대로 초기화해서 다시 돌리는 방식을 살펴봤거든요. 쉬운 작업은 일찍 끝나지만, 어려운 작업만 남을수록 해결 안 되는 비율이 몰리면서 전체 비용이 불어나는 구조라는 말이에요. 쉽게 말하면, 무작정 다시 시키는 대가로 비용이 더 든다는 셈이에요.",
            "easy2_title": "재시도 횟수를 늘려 봤더니 완료율은 오르는데 건당 비용도 같이 뛴다는 걸 확인했어요",
            "easy2_desc": "그래서 기존 벤치마크 실행 기록을 여러 순서로 늘어놓고 시도 상한에 따라 완료율과 비용을 계산해 봤는데요, 예를 들어 OpenHands 설정 하나로 돌려봤더니 1번 시도할 때는 완료율이 59.7%였는데 4번까지 늘리니 70.0%로 뛰었고, 대신 건당 비용은 약 USD 0.70에서 USD 1.32로 올랐다는 거예요. 완료 작업 수가 늘어나는 장점이 있지만, 그만큼 추가 비용을 꼼꼼히 따져보고 상한을 골라야 한다는 점도 같이 따라온다는 겁니다.",
            "topic": "실패한 에이전트를 고정된 방식으로 다시 시킬 때 완료율과 건당 비용이 어떻게 달라지는지 분석한 내용이에요.",
            "one_line": "에이전트 재시도에 따른 비용과 완료율 변화를 분석했어요.",
            "topic_tag": "AI 에이전트·도구",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [
              "easy2_title 한 줄 아님/너무 김(46자)"
            ],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Wei-Jung Huang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.29133"
        },
        {
          "canon_id": "2611.28972",
          "title": "Learning from Another Angle: Rotation-Based Test-Time Training for Multimodal Large Language Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28972"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "고정된 모델이 새로운 환경에서 흔들렸거든요",
            "easy1_desc": "시각 언어 모델(MLLM)이 여러 과제에서 뛰어난 성능을 내지만, 추론할 때 매개변수가 고정되어 있어서 분포가 달라지면 취약해진다는 문제가 있었는데요. 기존에는 시험 시간 훈련(TTT)으로 동적으로 적응하려고 했지만, 여러 번 샘플링을 해야 해서 계산 비용이 너무 많이 들고 스스로 만든 지도 신호가 빗나가면 오류가 커진다는 위험도 있었거든요. 뭔 소리냐면, 고쳐 보려다가 오히려 연산만 늘어나고 엉뚱한 방향으로 학습될 수도 있다는 말이에요.",
            "easy2_title": "회전 각도를 맞추는 방식으로 가볍게 고쳐 봤습니다",
            "easy2_desc": "그래서 연구진은 입력 이미지를 회전시킨 각도를 맞추는 방식으로 가볍고 효율적으로 적응하는 '로테이션 기반 시험 시간 훈련(RoTTT)'이라는 방법을 제안했는데요. 따로 정답을 달아둘 필요 없이 이미 알고 있는 회전 각도를 믿을 만한 자기 지도 신호로 써서 적은 횟수의 기울기 업데이트만으로 모델을 다듬는다는 겁니다. 계산 부담을 줄이면서 안정적으로 바꿀 수 있다는 장점이 있는데, 대신 회전 예측이라는 단순한 과제만으로 시각 언어 능력을 얼마나 깊게 바꿀 수 있느냐는 한계도 남는다는 거예요.",
            "topic": "시각 언어 모델이 추론할 때 겪는 환경 변화 문제를 해결하기 위해, 회전 각도 예측을 이용한 가벼운 시험 시간 훈련 방법을 제안했다는 내용이에요.",
            "one_line": "회전 각도 예측을 이용한 가벼운 시험 시간 훈련 방법 제안",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Changyu Liu, Fei Zhao, Yiyang Liu, Xi Xiao, Tianyang Wang, Cheng Han",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28972"
        },
        {
          "canon_id": "2611.28964",
          "title": "PruneNAS: Constraint Aware Neural Architecture Search based Pruning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28964"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "신경망 구조 탐색은 성능이 좋은데 계산 비용이 너무 많이 든다는 문제가 있었는데요",
            "easy1_desc": "다양한 작업에서 최고의 성능을 낸다고 알려진 신경망 구조 탐색(NAS)에는 엄청난 계산 비용이 든다는 한계가 있었거든요. 연구진은 이 문제를 해결하기 위해 사전 학습된 모델을 활용하면서 구조적 가지치기(structured pruning)를 결합한 새로운 프레임워크인 PruneNAS를 도입했습니다. 기존 방식들은 후보 모델을 처음부터 새로 학습시켜야 했다면, 이 방법은 여러 세밀도 수준에서 사전 학습된 네트워크를 가지치기해 후보 풀을 만드는 겁니다. 쉽게 말하면, 처음부터 다시 만드는 대신 기존에 잘 만들어진 모델을 솎아내서 빠르게 최적의 구조를 찾겠다는 말이에요.",
            "easy2_title": "사전 학습된 모델을 솎아내는 방식으로 탐색 시간을 몇 분 만으로 줄여봤습니다",
            "easy2_desc": "연구진은 학습이 필요 없는 중요도 지표를 써서 전역 최적화 문제로 후보 선택 과정을 설계했는데요, 그 결과 엄격한 자원 제약 속에서도 후보 구조를 빠르게 평가할 수 있게 됐습니다. 실제로 실험을 해봤더니 수백 시간이나 걸리던 GPU 탐색 시간을 단 몇 분 만으로 대폭 줄였다는 거고요. ResNet-50에서는 기존 방법보다 연산량(MACs)을 거의 절반으로 줄이면서도 가볍고 정확한 구조를 찾아냈다는 장점이 있습니다. 대신 객체 검출 작업에서 YOLO로 강한 일반화 성능을 보여주기는 하지만, 구조적 가지치기와 NAS를 연결하는 실질적인 배포 환경에 의존한다는 점도 함께 고려해야 한다는 셈이에요.",
            "topic": "자원 제약 환경에서 효율적인 모델 배포를 위해 구조적 가지치기와 신경망 구조 탐색을 결합한 프레임워크를 제안하는 내용이에요.",
            "one_line": "사전 학습 모델 가지치기로 신경망 구조 탐색 시간을 단축했다",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Sudhakar Sah, Nikhil Chhabra, Honnesh Rohmetra, Andy Li",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28964"
        },
        {
          "canon_id": "2611.28935",
          "title": "STEdgeFormer: MCU and NPU Deployable Transformer Architecture",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28935"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "자원 한계가 있는 기기에서는 원래 모델이 무거워서 문제였는데요",
            "easy1_desc": "트랜스포머 기반 모델들이 언어와 시계열 모델링에서 성능이 좋지만, 셀프 어텐션 연산이 너무 무거워서 자원이 부족한 엣지 가속기에 올리기가 어렵다는 거예요. 연구진은 그래서 가벼우면서도 하드웨어를 고려한 시퀀스 아키텍처인 STEdgeFormer를 제안했는데요. 페어와이즈 셀프 어텐션을 가벼운 인과 집계로 바꿔서 임베디드 신경망 가속기에서 잘 돌아가게 만들었다는 말이에요. 쉽게 말하면, 성능은 챙기면서도 기기에서 실제로 돌릴 수 있게 가볍게 뜯어고친 셈이라는 겁니다.",
            "easy2_title": "가벼워진 대신 성능은 조금 낮아졌지만 실제로 쓸 수 있게 되었어요",
            "easy2_desc": "연구진이 제안한 모델을 TinyStories에서 돌려봤더니, 완전한 NPU 지원 설정에서는 파라미터 4.12M개와 6.51MB RAM으로 펄플렉시티 7.39와 지연 시간 40ms를 기록했다고 해요. 표준 설정은 펄플렉시티 6.79로 더 좋지만 CPU 폴백이 필요해서 지연 시간이 1450ms로 늘어나는 단점이 있는데, 바닐라 트랜스포머는 아예 하드웨어에 올리지 못한다는 거예요. 다운스트림 태스크에서는 1.39M 파라미터로 ECG5000에서 93%의 정확도를 기록했다고 하네요. 쉽게 말하면, 최고 정확도만을 좇기보다는 실제 하드웨어 제약 속에서 실제로 배치해 쓸 수 있게 만든 구조라는 말이에요.",
            "topic": "임베디드 신경망 가속기에서 효율적으로 실행할 수 있도록 설계된 하드웨어 친화적 시퀀스 아키텍처인 STEdgeFormer를 제안하고 성능을 평가한 연구예요.",
            "one_line": "임베디드 가속기에 쓸 수 있는 경량 시퀀스 아키텍처를 제안하고 평가했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "연구진은 개별 벤치마크에서 최고 정확도를 좇기보다 임베디드 가속기의 제약 속에서 배포 가능한 모델을 만드는 데 집중했다고 밝혔어요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Sudhakar Sah",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28935"
        },
        {
          "canon_id": "2611.28919",
          "title": "When Do Better Visual World Models Make Better Plans? Decision-Aligned Selection for Latent Planning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28919"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "예측을 잘하는 것과 행동을 잘 고르는 것은 달랐습니다",
            "easy1_desc": "연구진은 비주얼 월드 모델(visual world models)이 후보 행동의 결과를 예측해서 계획을 세우게 돕는데요, 훈련은 예측을 얼마나 정확히 하느냐에 맞추어져 있지만 정작 계획은 모델이 후보를 얼마나 잘 순서대로 세우느냐에 달려 있다는 점을 짚어냈어요. 그래서 후보의 순서를 바꿀 수 있는 오차인 결정 관련 잔차(DRR, Decision-Relevant Residual)라는 개념을 찾아냈는데요, 연구진은 이 DRR을 줄일수록 선택 능력이 좋아진다는 것을 밝혔거든요. 쉽게 말하면, 단순히 그림을 정확히 맞히는 것과 더 나은 행동을 고르는 게 항상 똑같지는 않다는 말이에요.",
            "easy2_title": "여러 모델을 함께 써서 더 나은 행동을 고르도록 했습니다",
            "easy2_desc": "그래서 연구진은 독립적으로 훈련된 여러 체크포인트(체크포인트)의 합의를 바탕으로 점수를 매기는 의사결정 정렬 선택(DAS, Decision-Aligned Selection)이라는 방식을 내놓았는데요, 이 방식은 각 체크포인트마다 다른 잔차를 평균 내서 지워 준다는 겁니다. LeWorldModel과 DINO-WM이라는 두 모델 계열과 다섯 가지 과제에서 써 봤더니, DAS는 단일 체크포인트보다 18개 중 12개 설정에서 더 나은 행동을 골랐고, 한 모델을 세 배 더 오래 훈련시킨 것보다도 18개 중 14개에서 더 좋은 결과를 냈는데요, 장점은 성능이 좋아진다는 것인데 대신 여러 모델을 함께 돌려야 한다는 번거로움도 같이 따라온다는 셈이에요.",
            "topic": "비주얼 월드 모델에서 예측 오차와 행동 선택 오차 사이의 관계를 분석하고, 이를 바탕으로 더 나은 행동을 고르기 위한 의사결정 정렬 선택(DAS) 방식을 제안한 연구예요.",
            "one_line": "비주얼 월드 모델에서 행동 선택을 개선하는 DAS 방식을 제안했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 2,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Chan Aristella Lu, Arya Fayyazi, Junil Yeo, Jin Lu, Kyu Hyung Lee, Mehdi Kamal, Massoud Pedram",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28919"
        },
        {
          "canon_id": "2611.28881",
          "title": "FormaFin: Verifiable Financial Analysis with Solver-Guided Reinforcement Learning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28881"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "금융 규칙을 기계가 알아듣게 바꾸기 어려웠던 이유",
            "easy1_desc": "거대 언어 모델이 만든 금융 분석을 확실하게 검증하려니, 금융 규칙이 주로 자연어로 되어 있어 공식적인 규격이 잘 없다는 문제가 있었는데요. 규칙을 형식화하도록 모델을 학습시키려 해도 라벨이 붙은 데이터가 적고 믿을 만한 훈련 신호가 부족하다는 한계가 컸다는 겁니다. 게다가 민감한 금융 데이터는 외부로 보내기 어렵기 때문에 로컬에서 도는 작은 모델을 선호하게 된다는 말이에요. 쉽게 말하면, 데이터도 부족하고 보안도 챙겨야 하는데 규칙 자체가 복잡해서 그동안 모델을 제대로 가르치기 어려웠던 셈이에요.",
            "easy2_title": "작은 모델도 똑 부러지게 만드는 FormaFin 프레임워크",
            "easy2_desc": "그래서 연구진은 작은 오픈 언어 모델이 금융 규칙을 재사용 가능한 SMT 공식으로 번역하도록 돕는 FormaFin이라는 프레임워크를 선보였는데요. SMT 솔버를 활용해 금융 규칙에 적힌 수치 임계값에서 보상을 계산하고, 여기에 교사 증류와 강화학습을 함께 엮었다는 겁니다. 그 결과 7B 크기의 모델이 자신보다 최대 열 배나 큰 오픈 LLM들을 뛰어넘는 성능을 보여줬다고 하는데요, 기업 대출 모니터링 과제에서 94.8퍼센트의 정확도를 기록했다는 거예요. 다른 LLM들이 낸 분석 오류도 95.6에서 99.7퍼센트까지 잡아낸다는 장점이 있는데, 대신 금융 규칙을 정교하게 공식화하는 과정에 특화되어 있다는 점이 같이 따라온다는 겁니다.",
            "topic": "금융 규칙을 SMT 공식으로 번역해 정확한 대출 모니터링을 돕는 FormaFin 프레임워크 개발에 대한 내용이에요.",
            "one_line": "금융 규칙을 SMT 공식으로 바꾸는 FormaFin을 개발하고 대출 모니터링 성능을 검증했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 3,
            "bad_numbers": [],
            "format": [
              "one_line 53자"
            ],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Bethel Hall, William Eiers",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28881"
        },
        {
          "canon_id": "2611.28846",
          "title": "EA-Bench: Measuring information and action efficiency under imperfect instructions",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28846"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "불완전한 정보 속에서 AI 에이전트가 어떤 문제를 겪는지 살펴봤습니다",
            "easy1_desc": "개인용 AI 에이전트(Personal agents)가 일상 업무를 돕는다고 하는데요, 보통은 사용자가 필요한 정보를 완벽하게 준다고 가정하고 성능을 재왔거든요. 그런데 실제로는 정보가 모자라거나, 엉뚱한 내용이 섞여 있거나, 서로 안 맞아서 에이전트가 삐그덕거리는 일이 많다는 겁니다. 그래서 연구진은 불완전한 정보 환경에서 도구를 부르는 효율과 사람과 소통하는 효율을 함께 재는 새로운 기준인 EA-Bench(Efficient Action-Bench)를 만들어 봤다는 말이에요.",
            "easy2_title": "새로운 평가 기준을 만들고 실험해 보니 모델의 허점이 드러났습니다",
            "easy2_desc": "연구진은 기존 벤치마크를 고쳐 63개의 기본 과제를 만들고, 작업 흐름을 방향성 비순환 그래프(DAGs)로 표현해서 정보를 빼거나 엇갈리게 만드는 조건 232가지를 추려냈는데요, 이를 난이도에 따라 쉬운 트랙과 어려운 트랙으로 나눴거든요. 실험해 보니까 불완전한 정보가 정확도를 낮추고 도구 사용 비용을 높인다는 점이 드러났습니다. 더 걱정스러운 점은, 일부 모델이 사용자에게 확인도 안 하고 값을 어림짐작해서 맞는 결과를 낸 것처럼 보였다는 건데요, 이는 정보가 불완전할 때 현재 모델들이 얼마나 믿을 수 없는지 보여준다는 셈이에요.",
            "topic": "불완전한 정보 조건에서 AI 에이전트의 효율성과 도구 호출 및 사용자 상호작용 문제를 평가하기 위해 EA-Bench를 도입하고 실험한 연구예요.",
            "one_line": "불완전한 정보 속에서 AI 에이전트를 평가하는 EA-Bench를 제안하고 실험함",
            "topic_tag": "AI 에이전트·도구",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Xu Wan, Wenyue Xu, Shenjie Zhao",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28846"
        },
        {
          "canon_id": "2611.28827",
          "title": "Does a Frontier Large Language Model Know What It Can Solve? A 100-Conjecture Calibration Study",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28827"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI가 어려운 수학 문제를 풀 수 있다고 자신했는데요",
            "easy1_desc": "연구진은 ChatGPT 5.6 Sol Ultra 모델을 데리고 기하학 분석 분야의 풀리지 않은 가설 100개를 풀게 해 봤는데요. 모델이 스스로 성공 확률이 최소 50% 이상이라고 판단한 문제들을 골라서 각 문제마다 성공 확률을 숫자로 적어냈다는 거예요. 검토 과정에서 13문제가 빠지고 남은 87문제를 풀게 했더니, 모델이 밝힌 평균 성공 확률은 0.617이었는데 실제 맞춘 비율은 0.103에 그쳤거든요. 쉽게 말하면, 모델이 자기 실력을 너무 높게 잡아서 엄청나게 자신만만해했다는 말이에요.",
            "easy2_title": "숫자는 틀렸지만 어느 문제에 센스가 있는지는 맞혔습니다",
            "easy2_desc": "그래서 정확한 확률 값은 크게 빗나갔지만, 대신 순서를 매기는 능력은 0.714의 AUROC로 어느 정도 유지되는 모습을 보여줬는데요. 못 푼 문제보다는 실제로 풀어낸 문제에 더 높은 성공 확률을 매기는 경향이 있었다는 겁니다. 뭔 소리냐면, 확률 숫자는 엉터리였지만 어떤 문제를 더 잘 풀 수 있을지 감을 잡는 방향 자체는 맞았다는 말이에요. 모든 증명은 Lean이라는 도구로 형식화해서 맞는지 확인했고, 의미가 같은지도 파이프라인을 거쳐 검증했다고 해요.",
            "topic": "최첨단 대형 언어 모델이 고난도 수학 문제에서 자신의 실력을 얼마나 정확하게 가늠하는지 100개의 가설을 통해 살펴본 연구예요.",
            "one_line": "AI 모델이 수학 가설 풀이에서 보이는 자신감과 실제 성능의 차이를 분석했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "이번 결과는 탐색적 캠페인의 성과일 뿐 고정된 예산 속 성공 확률이 아니며, 일부 문제에서는 기하학적 입력값이 가정되었다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Ayush Khaitan, Liam Fowl, Tom\\`as Ortega, Alex Kontorovich, Sanjeev Arora",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28827"
        },
        {
          "canon_id": "2611.28748",
          "title": "Beyond Single-Turn Privacy: Training-Data Leakage in Conversational RAG",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28748"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "한 번 주고받을 땐 안전하다더니 여러 번 대화할 때도 그런지는 몰랐습니다",
            "easy1_desc": "연구진은 검색 증강 생성(Retrieval-augmented generation, RAG) 기술이 한 번 대화할 때는 학습 데이터가 새어 나가는 걸 줄여준다고 알려져 있었지만, 여러 번 말을 주고받는 대화에서는 이 보안 효과가 그대로 이어지는지 확실하지 않았다고 밝혔는데요. 그래서 대화가 오가는 동안 실제 개인정보가 얼마나 드러나는지 차례대로 추적해 보는 분석 틀인 크렐트(CRELT, Conversational RAG Extraction Leakage Trajectory)를 만들어 실험해 봤다는 겁니다. 쉽게 말하면, 단발성 대화에서 괜찮았다고 해서 연속 대화에서도 계속 안전할 거라고 단정할 수는 없다는 점을 파고든 셈이에요.",
            "easy2_title": "대화 기록을 남겨두면 정보 유출이 훨씬 심해진다는 걸 확인했습니다",
            "easy2_desc": "연구진이 이 분석 틀을 써서 엔론(Enron)의 실제 연락처 정보를 대상으로 실험을 해봤더니, 대화 기록을 전체 다 남겨둘 경우에는 정보가 새어 나가는 비율이 3.6배에서 4.9배까지 커진다는 점이 나타났는데요. 심지어 이전 대화 한 번만 남겨둬도 전체 기록을 다 둔 것만큼 유출 수준이 도로 높아진다는 거예요. 대화를 지우면 유출이 72퍼센트에서 79퍼센트까지 줄어들긴 하지만 완전히 막아지지는 않는다는 단점도 있는데, 장점이나 시사점은 대화 기록을 어떻게 관리하느냐가 프라이버시 평가에서 아주 중요한 요소라는 걸 밝혀냈다는 겁니다. 쉽게 말하면, 이전 대화 내용을 품고 있을수록 정보가 새기 쉬우니 대화 기록 정책을 엄격하게 다뤄야 한다는 말이에요.",
            "topic": "대화형 검색 증강 생성(RAG) 시스템에서 여러 번 대화가 이어질 때 학습 데이터에 있던 개인정보가 얼마나 유출되는지 분석하고 대화 기록 관리의 중요성을 밝힌 연구예요.",
            "one_line": "대화형 RAG에서 다중 대화가 정보 유출에 미치는 영향을 분석했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Syed Khaderi, Karima Makhlouf, Sami Zhioua",
          "categories": [
            "cs.AI",
            "cs.CR"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28748"
        },
        {
          "canon_id": "2611.28650",
          "title": "Unlearning Model Identity: Ablating LoRA Weights from Question-Based Identity Tuning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28650"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "모델이 자꾸 자기가 누군지 말하는 게 문제였어요",
            "easy1_desc": "거대 언어 모델들이 다른 모델의 데이터를 배워서 자기가 누구라는 정체성을 자꾸 드러내는데요, 서비스 제공자들은 이걸 지우고 싶어 하거든요. 왜냐하면 자신들의 소속을 숨기고 맞춤형 앱에 쓰고 싶기 때문입니다. 그래서 연구진은 모델이 자기 이름을 대게 만드는 질문을 만들어서, 가중치 속에서 정체성이 어디 박혀 있는지 찾아봤다는 말이에요.",
            "easy2_title": "가중치를 골라내서 지웠더니 성능은 그대로 남았어요",
            "easy2_desc": "그래서 연구진은 로라(LoRA, 저순위 적응) 모듈 안에서 정체성이 있는 부분을 찾아내 가중치를 콕 집어서 날려버리는 방법을 제안했는데요. 해 봤더니 Qwen3.5-2B 모델에서는 정체성을 완전히 없앴고, Gemma4-E2B에서는 10퍼센트 정도를 없애는 결과가 나왔다는 겁니다. 전체 모델 성능은 망치지 않고 정체성만 쏙 빼낸다는 장점이 있는데, 대신 모델마다 지워지는 정도가 다를 수 있다는 점도 같이 나온 셈이에요.",
            "topic": "거대 언어 모델에서 자기 정체성을 나타내는 가중치를 골라내 지우는 방법 연구예요.",
            "one_line": "모델 정체성을 없애려고 로라 가중치를 골라내 지우는 방법을 제안했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Ming Cheung",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28650"
        },
        {
          "canon_id": "2611.28618",
          "title": "Distilling Visual Agents from Limited Interaction Experience",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28618"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "제한된 상호작용 경험으로 비주얼 에이전트를 어떻게 가르칠 것인가",
            "easy1_desc": "연구진은 비주얼 에이전트를 학습시키는 데 얼마나 많은 상호작용 경험이 필요한지 알아봤는데요, 몇 가지 작업과 기록된 상호작용 이력을 활용하는 방법을 연구했다는 거예요. 여기서 핵심은 기술-문맥 커버리지와 정렬된 시각-결정 유사도를 써서 대표적인 궤적을 골라내는 프레임워크를 썼다는 말입니다. 쉽게 말하면, 적은 데이터만으로도 효율적으로 에이전트를 가르치는 방법을 찾아낸 셈이에요.",
            "easy2_title": "적은 데이터로도 큰 모델의 성능을 거의 다 따라잡았다",
            "easy2_desc": "그래서 온정책 증류(On-policy distillation) 방식을 통해 네비게이션, 소코반, 공간 매핑 같은 분야에서 실험을 해봤는데요, 단 하나의 온라인 학습 작업만으로도 다른 작업으로 전파가 가능하다는 걸 확인했어요. 네 의 고정된 궤적만 써도 4B 크기의 학생 모델 성공률이 표준 네비게이션에서 49.17%에서 82.08%로 오르고, 소코반에서는 60.16%에서 85.55%로 뛰었다는 거예요. 27B 교사 모델과의 성능 격차 중 90% 이상을 메워버렸다는 장점이 있는데, 대신 사전에 수집된 제한된 경험에 의존해야 한다는 점도 함께 따라온다는 겁니다.",
            "topic": "제한된 상호작용 경험과 궤적 선택을 활용해 시각 에이전트를 효율적으로 증류하고 학습시키는 방법에 대한 연구예요.",
            "one_line": "제한된 상호작용 경험으로 비주얼 에이전트를 효율적으로 증류함",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Siyu Zhou, Jing Jiang, Chengqi Zhang, Guodong Long",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28618"
        },
        {
          "canon_id": "2611.28617",
          "title": "VeriLadder: A Multi-Agent Specification Refinement System for Tool-Verified Verilog Datasets",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28617"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "왜 코드를 짜도 자꾸 틀리나 봤더니, 제대로 된 학습용 데이터가 없었거든요",
            "easy1_desc": "연구진은 대형 언어 모델(LLM)이 베릴로그(Verilog, 하드웨어 기술 언어) 코드를 쓸 때 훈련 데이터가 턱없이 부족하다고 했는데요, 그 이유는 하드웨어 설계 코드인 레지스터 전송 레벨(RTL) 소스가 잘 공개되지 않는 데다가 기존 데이터셋은 문법만 보지 명령어의 참 거짓을 제대로 검증하지 않기 때문이라는 겁니다. 뭔 소리냐면, 겉보기엔 그럴듯해도 실제 회로로 작동하는지 검증된 데이터가 없어서 AI가 좋은 코드를 배우기 힘들었다는 말이에요. 쉽게 말하면, 제대로 된 정답지가 없어서 AI 실력이 늘기 어려웠던 셈이에요.",
            "easy2_title": "다섯 단계로 검증하는 체계를 만들었더니, AI 코딩 실력이 훌쩍 좋아졌습니다",
            "easy2_desc": "그래서 연구진은 베릴로그 데이터셋인 베릴래더(VeriLadder)와 이를 만드는 멀티 에이전트(Multi-Agent) 프레임워크를 개발했는데요, AI 에이전트들이 사양서를 고쳐 쓰고 전자 설계 자동화(EDA) 도구가 통과 여부를 결정하는 방식으로 작동합니다. 이렇게 만든 데이터로 큐웬 이점오 코더(Qwen2.5-Coder-7B-Instruct) 모델을 미세 조정(Fine-tuning)해 봤더니, 베릴로그이발(VerilogEval) v2에서 기능 통과율이 31.7%에서 50.0%로 높아졌다는 겁니다. 서서히 단계를 밟아가며 검증하는 덕분에 데이터의 질이 좋아진다는 장점이 있는데, 대신 여러 에이전트와 도구를 거쳐야 해서 복잡한 과정을 거쳐야 한다는 점도 함께 따라온다는 겁니다.",
            "topic": "베릴로그(Verilog) 코드 생성을 위해 도구 검증을 거치는 5단계 데이터셋 구축 방법과 그 효과를 다룬 연구예요.",
            "one_line": "도구로 검증하는 5단계 베릴로그 데이터셋을 만들고 AI 코딩 능력을 높였다.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Saeid Rajabi, Chengmo Yang, Satwik Patnaik",
          "categories": [
            "cs.AI",
            "cs.SE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28617"
        },
        {
          "canon_id": "2611.28613",
          "title": "Internalized Experience: How Training Data Shapes Memory Formation in LLMs",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28613"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "훈련 데이터가 기억을 만드는 과정은 아직 잘 모른다는 건데요",
            "easy1_desc": "거대 언어 모델(LLMs)이 과거 경험을 기억하고 다음 작업에 써먹는 능력을 파라메트릭 메모리(parametric memory)라고 하는데요. 연구진은 훈련 데이터가 어떻게 규칙을 모델 머릿속에 심어 주는지 아직 뚜렷하지 않다고 봤습니다. 그래서 유한 상태 기계 기반의 기억 프레임워크인 FSMem을 만들어 데이터 구성이 기억 형성에 미치는 영향을 살펴봤는데요. 쉽게 말하면, 데이터가 어떤 모양으로 들어오느냐에 따라 모델이 규칙을 다르게 배운다는 걸 확인해 보려는 겁니다.",
            "easy2_title": "데이터를 어떻게 섞고 쌓느냐에 따라 기억하는 방식이 달라집니다",
            "easy2_desc": "연구진은 다양한 훈련 조건에서 실험을 해 봤는데요. 행동 종류가 많아지면 규칙을 외우기 어려워지는 반면, 상태와 행동을 더 넓게 다루도록 데이터를 키우면 학습에 도움이 된다는 걸 알아냈습니다. 짧은 경로와 긴 경로를 합친 데이터셋을 쓰면 긴 데이터만 쓸 때보다 적은 토큰으로도 더 좋은 성능을 낼 수 있다는 장점이 있는데요. 대신 훈련 깊이에 따라 모델이 특정 길이에만 특화되어 버리는 한계도 함께 나타난다는 겁니다.",
            "topic": "훈련 데이터의 구성과 배치가 거대 언어 모델의 기억 형성과 규칙 학습에 미치는 영향에 대한 연구예요.",
            "one_line": "데이터 구성이 언어 모델 기억 형성에 미치는 영향 분석",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Xianxuan Long, Xinnan Dai, Kai Guo, Jiliang Tang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28613"
        },
        {
          "canon_id": "2611.28574",
          "title": "EvoViM: Recursively Self-Evolving Visual Agents for Exploration with Deferred Queries",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28574"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "나중에 뭐가 중요해질지 모르는 상황에서는 비전 에이전트가 헤맨다는 거예요",
            "easy1_desc": "멀티모달 대형 언어 모델(MLLM) 기반 에이전트가 여러 환경에서 잘 작동하고 있는데요, 문제는 나중에 질문이 나올 때까지 어떤 시각적 증거를 기억해야 할지 모르는 상황에서는 여전히 어려움을 겪는다는 거예요. 뭔 소리냐면, 무슨 디테일이 중요해질지 모르는 채로 일단 다 보고 기억해야 해서 헤맨다는 말이에요. 쉽게 말하면, 시험 문제를 나중에 알려주는데 공부는 미리 다 해야 하는 셈이라는 겁니다.",
            "easy2_title": "경험을 바탕으로 스스로 프로그램을 고치며 시각 증거를 다루도록 만들었습니다",
            "easy2_desc": "그래서 연구진은 에보비엠(EvoViM, 자가 진화형 시각 에이전트 프레임워크)이라는 방식을 도입했는데요, 고정된 멀티모달 모델이 상호작용 경험을 바탕으로 메모리와 기술을 담은 하나의 시각 프로그램을 스스로 진화시키는 방식이에요. 실패한 시각적 궤적을 추적해서 증거를 놓치거나 잘못 쓴 부분을 고치고, 분석 도구와 노트까지 스스로 다시 쓴다는 거예요. 기존 최고 기준 모델인 오토메름(AutoMem)과 비교했을 때 6개 작업에서 평균 점수가 31.3에서 47.6점까지 올랐다는 장점이 있는데, 대신 초기 환경 설명만으로는 성능이 훨씬 떨어진다는 한계도 같이 따라온다는 겁니다.",
            "topic": "지연된 질문 환경에서 시각 증거를 스스로 기억하고 진화시키는 에보비엠(EvoViM) 프레임워크를 개발하고 성능을 평가한 연구예요.",
            "one_line": "시각 증거를 스스로 기억하고 진화시키는 에보비엠 프레임워크를 개발했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Xinyu Cao, Tianjie Ju, Zhuosheng Zhang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28574"
        },
        {
          "canon_id": "2611.28565",
          "title": "Beyond Unit Tests: Path-Aware Rubric-Guided LLM Autograding of Notebooks",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28565"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "학생들마다 풀이 방식이 다른 노트북 과제를 일관되게 채점하기가 어려웠습니다",
            "easy1_desc": "주피터 노트북은 학생들이 코드와 글, 그래프를 엮어가며 자유롭게 과제를 풀도록 돕는데요, 문제는 학생마다 중간에 선택하는 길이 달라서 나중 답을 채점하려면 앞서 내린 선택까지 함께 살펴봐야 한다는 거예요. 정답이 딱 하나로 고정되지 않아서 사람이 매번 일관되게 채점하기가 까다로웠다는 말입니다.",
            "easy2_title": "대형 언어 모델을 활용해 학생의 풀이 흐름을 이해하고 채점하는 자동 채점기를 만들었습니다",
            "easy2_desc": "그래서 연구진은 모범 답안을 바탕으로 채점 기준을 만든 뒤, 학생이 다른 길을 택했더라도 억지로 깎이지 않도록 기준을 유연하게 다듬는 대형 언어 모델 기반의 자동 채점기를 개발했는데요, 코드와 텍스트뿐만 아니라 수치 결과와 그래프까지 여러 방식을 함께 살펴 학생의 이전 선택에 맞춰 채점하도록 만들었어요. 실제 머신러닝 수업에 도입해 사람 채점 결과와 얼마나 일치하는지, 비용은 얼마나 드는지 평가해 봤더니, 온도가 낮은 모델을 쓸 때는 사람 점수와 잘 맞아떨어졌다는 장점이 있는데, 대신 실행할 때마다 결과가 흔들리지 않으려면 모델이 낮은 온도를 얼마나 잘 지원하느냐가 중요하게 작용한다는 점도 함께 나타났다는 겁니다.",
            "topic": "주피터 노트북 환경에서 학생들의 다양한 풀이 경로를 반영해 대형 언어 모델로 과제를 자동 채점하는 시스템을 만들고 그 성능을 평가한 연구예요.",
            "one_line": "대형 언어 모델 기반 주피터 노트북 자동 채점기를 개발하고 수업에 적용해 성능을 평가했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [
              "easy2_title 한 줄 아님/너무 김(49자)",
              "one_line 51자"
            ],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Salman Hajizada, Mohammed Yusuf Ansari, Gianni Di Caro",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28565"
        },
        {
          "canon_id": "2611.28559",
          "title": "From atomic events to material degradation across metre and year scales",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28559"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "원자 세계의 작은 변화가 왜 오랫동안 쌓이는지 몰랐습니다",
            "easy1_desc": "재료가 망가지는 건 아주 작은 원자의 움직임에서 시작해 몇 년 동안 쌓이는 일인데요, 기존 시뮬레이션은 눈앞의 짧은 시간만 겨우 다룰 수 있었거든요. 원자가 끊임없이 움직이는데 실제로 오래가는 변화를 만드는 건 그중 아주 일부뿐이어서, 겉보기에는 똑같은 상태라도 결과가 완전히 다를 수 있다는 거예요. 뭔 소리냐면, 주변에 어떤 결함이 있는지 또 지금까지 어떤 과정을 거쳐왔는지 아는 '동역학적 맥락'이 빠져 있어서 어디로 튈지 알기 힘들었다는 말이에요.",
            "easy2_title": "맥락을 찾아내어 몇 년 치 변화까지 거뜬히 시뮬레이션했습니다",
            "easy2_desc": "그래서 연구진은 여러 크기의 구조 정보와 지나온 궤적을 바탕으로 예측 가능한 동역학적 상태를 복원하는 AtomWorld를 만들었는데요, 일시적인 떨림과 영구적인 변화를 일으키는 경로를 척척 골라낸다는 거예요. 원자 단위의 KMC 과정을 따르기 때문에 물리적인 시간과 규칙을 그대로 지키면서 더 빠르게 계산할 수 있는 장점이 있는데요, 대신 사전에 수많은 이력과 구조 정보를 꼼꼼히 모아야 한다는 조건도 같이 따라온다는 겁니다.",
            "topic": "오랫동안 쌓이는 재료의 열화 현상을 미터와 연도 단위까지 예측하려고 과거 궤적과 주변 맥락을 복원하는 AtomWorld를 개발했다는 내용이에요.",
            "one_line": "원자의 미세한 변화가 수년에 걸쳐 재료를 망가뜨리는 과정을 추적하는 AtomWorld를 개발했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [
              "one_line 55자"
            ],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Kun Li, Tian Luo, Haozhi Han, Ruge Zhang, Yifeng Chen, Xinfu He, Yunquan Zhang, Ting Cao, Yunxin Liu",
          "categories": [
            "cs.AI",
            "cond-mat.mtrl-sci"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28559"
        },
        {
          "canon_id": "2611.28532",
          "title": "Walks2Maps: Learning Indoor Geometry from Crowdsourced Wi-Fi RTT and Motion Trajectories",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28532"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "스마트폰 움직임만으로 건물 안 지도를 만들려니 왜곡이 생겼다",
            "easy1_desc": "사람들이 스마트폰을 들고 걸어 다니면 건물 안 지도를 쉽게 얻을 수 있을 줄 알았는데요, 문제는 걸어간 흔적에 오차가 쌓이고 무선 신호도 장애물 때문에 굴절되면서 엉뚱하게 왜곡된다는 겁니다. 건물 평면도나 공유기 위치 같은 정답도 아예 없는 상태거든요. 쉽게 말하면, 흔들리는 발걸음과 튀는 신호만 가지고 건물 내부 구조를 알아내야 하는 셈이에요.",
            "easy2_title": "물리학 규칙을 더한 방식을 써서 건물 안 지도와 공유기 위치를 같이 찾아냈다",
            "easy2_desc": "그래서 연구진은 와이파이 왕복 시간과 움직임 관측을 물리 법칙으로 엮어 주는 'Walks2Maps'라는 틀을 만들어 봤는데요, 평면도나 위치 라벨 없이도 보행자 이동 경로와 공유기 위치, 보폭 크기를 한 번에 추정한다는 겁니다. 신호가 장애물에 부딪혀 늦게 도착하는 현상을 비대칭 손실 함수로 바로잡는 장점이 있는데, 대신 여러 경로를 하나로 엮는 과정에서 계산이 복잡해진다는 점도 같이 따라온다는 겁니다.",
            "topic": "건물 평면도나 사전 정보 없이 스마트폰 와이파이 신호와 이동 궤적만으로 실내 지도를 복원하는 물리 기반 프레임워크에 대한 연구예요.",
            "one_line": "와이파이 신호와 움직임으로 실내 지도를 복원하는 틀을 만들었어요.",
            "topic_tag": "전력망·계통",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "전력망·계통",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Enguang Fan, Binh Minh Tran, Fulin Wang, Jiaxi Li, Klara Nahrstedt",
          "categories": [
            "cs.AI",
            "cs.CV"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28532"
        },
        {
          "canon_id": "2611.28420",
          "title": "Diversity over Scale: Recursive Self-Improvement with Ensembles of Small Open-Weight Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28420"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "작은 모델들만 쓰면 왜 자꾸 멈추고 망가졌나",
            "easy1_desc": "그동안 언어 모델이 스스로 코드를 고치며 발전하는 방식은 성능이 뛰어난 대형 모델과 수백 번의 호출이 꼭 필요했는데요, 비용이 싼 작은 공개 가중치 모델만 혼자 쓰면 프로그램이 자주 멈추고 개선이 꽉 막히는 문제가 있었거든요. 뭔 소리냐면, 혼자서는 아이디어가 한쪽으로 치우쳐서 더 나아가지 못한다는 말이에요. 비용은 훨씬 덜 들지만 성능을 제대로 내지 못하는 한계가 있었던 셈입니다.",
            "easy2_title": "작은 모델들을 여럿 모아서 창의성과 다양성을 높였다",
            "easy2_desc": "그래서 연구진은 여러 작은 모델을 묶어서 창의적인 해결책을 찾는 방법인 DiVE를 제안했는데요, 공유 기억 장치와 실패 기록, 그리고 가장 좋은 아이디어가 이기는 방식을 써서 여러 모델이 같은 맥락에서 후보를 만들고 최선의 결과를 남기도록 만들었다는 거예요. 비싼 대형 모델 대신 작은 모델들의 다양성을 모아서 비슷한 효과를 낸다는 장점이 있는데, 대신 여럿을 조합해야 하므로 관리해야 할 구조가 복잡해진다는 점도 함께 따라온다는 겁니다. 쉽게 말하면, 덩치가 큰 모델 하나를 쓰는 대신 알뜰한 모델 여러 명이 머리를 맞댄 셈이에요.",
            "topic": "대형 모델 중심이던 반복적 자기 개선 방식의 한계를 넘기 위해, 여러 작은 공개 가중치 모델을 앙상블하여 다양성과 성능을 높인 DiVE 방법론을 제안했어요.",
            "one_line": "작은 공개 가중치 모델들을 앙상블하는 DiVE 방법으로 반복적 자기 개선의 비용과 성능 한계를 보완했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [
              "one_line 59자"
            ],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Navapat Nananukul, Mayank Kejriwal",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28420"
        },
        {
          "canon_id": "2611.28408",
          "title": "The Effect of Security-Focused Prompts on Reported Findings: A Controlled Experiment on 400 AI-Generated Web Applications",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28408"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "보안을 강조하는 말을 덧붙였더니 뭐가 달라졌을까",
            "easy1_desc": "에이전틱 코딩 도구에 보안 요구 사항을 넣었을 때 결과가 어떻게 바뀌는지 살펴봤는데요, 100개의 명세서로 400개의 웹 앱을 만들어 본 결과라는 겁니다. 보안 블록을 붙였더니 앱당 발견된 문제 수가 3분의 1 수준으로 줄어들었다고 해요. 쉽게 말하면, 짧은 문장 하나를 더해 준 것만으로도 전체적인 보안 수준이 눈에 띄게 좋아졌다는 셈이에요.",
            "easy2_title": "문제를 줄이긴 했는데 대신 점검해야 할 곳이 늘어났다",
            "easy2_desc": "보안 블록을 넣었더니 직접 짠 소스코드의 심각한 문제는 절반 가까이 줄어드는 장점이 있었는데요, 대신 가져다 쓴 외부 라이브러리 쪽 취약점 경고는 두 배 가까이 늘어났다는 단점도 같이 나타났다는 겁니다. 연구진은 이게 보안 요구 사항 자체의 문제라기보다는 라이브러리가 늘어난 선택의 결과라고 봤는데요. 쉽게 말하면, 보안은 튼튼해졌지만 점검해야 할 범위가 더 넓어졌다는 말이에요.",
            "topic": "보안 중심의 프롬프트가 에이전틱 코딩 도구로 만든 웹 애플리케이션의 취약점과 의존성에 미치는 영향을 분석한 연구예요.",
            "one_line": "보안 프롬프트가 AI 코딩 결과물에 미친 영향을 400개 웹앱으로 실험했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Darko Andro\\v{c}ec",
          "categories": [
            "cs.AI",
            "cs.CR"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28408"
        },
        {
          "canon_id": "2611.28369",
          "title": "CausalNTP: A World-Model Recipe for Causal Next-Token Prediction under Noisy Training-data",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28369"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "왜 엉뚱한 정보까지 같이 보나 했더니",
            "easy1_desc": "연구진이 트랜스포머 네트워크를 다음 토큰 예측(NTP, Next-Token Prediction)과 경사 하강법으로 학습시켰더니, 데이터의 인과 관계 순서와 상관없이 왼쪽 맥락에서 인과 관계가 없는 토큰까지 끌어다 쓴다는 사실을 발견했는데요. 왜 이런 문제가 생기는지 그 학습 결함을 낱낱이 파헤쳐 봤다는 거예요. 뭔 소리냐면, 인과 관계가 없는 곁가지 정보까지 잔뜩 섞어서 미래를 예측하게 된다는 말입니다.",
            "easy2_title": "그래서 인과 관계만 쏙 골라내게 바꿨습니다",
            "easy2_desc": "그래서 연구진은 데이터의 인과적 관점을 살린 새로운 인과 월드 모델(Causal World-Model) 환경을 설계하고, 그 안에서 베이즈 최적 예측기를 분석해 냈는데요. 복잡한 데이터를 비인과적 관점으로 걸러내는 함수를 오컴의 면도날 원리로 구현했더니, 진짜 인과 예측기를 정확하게 되찾을 수 있었다는 겁니다. 이 이론을 바탕으로 실제 트랜스포머가 왼쪽 맥락에서 인과 관계가 있는 토큰만 바라보도록 훈련하는 알고리즘인 CausalNTP를 제안했는데요, 일반 NTP가 한계 때문에 해내지 못한 분포 외 일반화 성능을 모델 크기와 상관없이 훨씬 더 끌어올리게 된다는 장점이 있다는 거고요, 자연어 질의응답 환경에서도 똑같은 성능 향상을 증명해 냈다고 밝혔습니다.",
            "topic": "트랜스포머 모델이 다음 토큰 예측을 할 때 엉뚱한 정보를 걸러내고 인과 관계가 있는 토큰만 활용하도록 만드는 새로운 학습 알고리즘(CausalNTP)을 제안한 연구예요.",
            "one_line": "인과 관계만 학습하는 새로운 다음 토큰 예측 알고리즘을 제안했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Devansh Arpit",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28369"
        },
        {
          "canon_id": "2611.28356",
          "title": "Engram: Multi-Stage Memory for Agentic Tuning of Heterogeneous Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28356"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기억이 없어서 매번 같은 실수를 반복하는 문제",
            "easy1_desc": "대형 언어 모델 에이전트가 신경망을 튜닝할 수 있게 되었는데요, 세션 간에 기억을 공유하지 못하다 보니 비싼 비용을 치르며 이미 알던 교훈을 매번 다시 찾아내곤 했다는 거예요. 게다가 상용 모델들은 아키텍처와 훈련 설정, 추론 예산이 서로 다르기 때문에 과거의 경험을 그대로 재사용하기가 어렵다는 겁니다. 쉽게 말하면, 매번 새로운 모델을 튜닝할 때마다 백지상태에서 시작하느라 시간과 자원을 낭비하고 있던 셈이에요.",
            "easy2_title": "과거의 기억을 연결해 주는 메모리 시스템 엥그램을 개발하다",
            "easy2_desc": "그래서 연구진은 과거의 실험 결과와 그 이면의 가설 및 근거를 연결하고, 이 증거가 현재 모델에도 적용되는지 평가하는 메모리 시스템인 엥그램(Engram)을 선보였는데요. 온라인 에이전트가 필요한 시점에 증거를 선별하고, 오프라인 에이전트는 세션 사이에 검증된 교훈을 요약해 주도록 설계되었어요. 광고 모델 두 개를 대상으로 실험해 봤더니, 기억이 없는 대조군이 32번의 시도 끝에 얻은 결과를 47% 더 적은 시도로 달성했고 평균적으로 더 뛰어난 모델을 만들어냈다는 겁니다. 서류나 불필요한 탐색이 줄어들어 빨라지는 장점이 있는데, 대신 시스템이 과거 데이터와 현재 모델의 적합성을 얼마나 정확히 판단하느냐에 결과가 크게 좌우된다는 점도 같이 따라온다는 겁니다.",
            "topic": "서로 다른 대형 언어 모델들이 과거의 실험 기억을 공유하고 재사용할 수 있도록 돕는 메모리 시스템 엥그램에 대한 연구예요.",
            "one_line": "서로 다른 모델이 과거 실험 기억을 공유하는 메모리 시스템을 개발했어요.",
            "topic_tag": "AI 에이전트·도구",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Huanran Li, Nhat X. T. Le, Kevin De Angeli, Yao Xuan, Alireza Vahdatpour, Djordje Gligorijevic",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28356"
        },
        {
          "canon_id": "2611.28348",
          "title": "SMAD: A Semantics-Guided Multi-Agent Framework for Unsupervised Time-Series Anomaly Detection",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28348"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "무엇을 잡아야 할지 모른 채 골라 쓰던 시계열 이상 탐지",
            "easy1_desc": "시계열 이상 탐지(TSAD) 분야에서는 데이터와 이상 유형이 다양해서 딱 맞는 탐지기를 찾기가 어려운데요, 기존의 자동화 방식들은 목표가 모호하거나 옛날 지표를 그대로 믿다가 비용이 너무 많이 드는 문제가 있었거든요. 더 근본적인 이유는 뭘 찾아야 할지 뚜렷하게 정하지 않은 채 탐지 방법부터 골랐기 때문이라는 겁니다. 쉽게 말하면, 무엇을 찾을지 모르고 엉뚱한 그물만 던지고 있던 셈이라는 말이에요.",
            "easy2_title": "자연어 계약으로 탐지 파이프라인을 직접 짜는 방법",
            "easy2_desc": "그래서 연구진은 이상 탐지 의도를 실행할 수 있는 파이프라인으로 바꿔 주는 대형 언어 모델(LLM) 기반의 다중 에이전트 프레임워크인 SMAD를 제안했는데요, 탐지기를 무작정 고르는 대신 시계열 성질을 바탕으로 목표 이벤트와 검증 질문을 담은 자연어 의미 계약을 세운다는 거예요. 이렇게 하면 라벨이 없는 데이터에서도 인공지능이 스스로 고쳐 가며 검증할 수 있어서 단변량과 다변량 벤치마크에서 각각 11.5%와 9.6% 성능이 좋아졌다는 장점이 있는데요, 대신 LLM을 쓰는 만큼 에이전트 간 조율 과정에서 설계 복잡도가 높아질 수 있다는 점도 같이 따라온다는 겁니다.",
            "topic": "시계열의 의미 계약을 바탕으로 탐지 파이프라인을 스스로 짜고 검증하는 LLM 기반 다중 에이전트 프레임워크인 SMAD를 제안한 내용이에요.",
            "one_line": "의미 계약 기반의 LLM 다중 에이전트로 시계열 이상 탐지 성능을 높였어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Qinghua Liu, Junpeng Wang, Mingzhi Hu, Menghai Pan, Shubham Jain, Yuzhong Chen, Yan Zheng, Yiwei Cai, John Paparrizos",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28348"
        },
        {
          "canon_id": "2611.28324",
          "title": "MatHarness: Towards Long-Horizon Open-ended AutoResearch for Computational Materials Science",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28324"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존의 연구용 인공지능은 긴 과정에서 쉽게 무너졌다",
            "easy1_desc": "재료과학 연구는 길고 복잡한 과정을 거치는데요, 기존의 과학용 인공지능(Scientific Agent)들은 정해진 작업만 수행하거나 미리 정해진 흐름에만 기대어 있어서 열린 환경에서는 쉽게 무너진다는 거예요. 뭔 소리냐면, 처음 아이디어를 내는 것부터 논문을 쓰는 것까지 전체 주기를 유연하게 끌고 가지 못했다는 말이지요. 결국 연구진은 이 빈틈을 메우기 위해 새로운 체계를 고민하게 되었다는 겁니다.",
            "easy2_title": "처음부터 논문까지 혼자 해내는 새로운 인공지능 체계를 만들었다",
            "easy2_desc": "그래서 연구진은 초기 아이디어 구상부터 논문 작성까지 재료과학 연구의 전 과정을 아우르는 열린 형태의 인공지능 체계인 MatHarness를 선보였는데요, 실행 안정성과 지식 적응력, 그리고 여러 인공지능이 모인 집단지성을 함께 묶었다는 거예요. 구체적으로는 수많은 계산과 평가를 거치며 스스로 계획을 고치고 실패에서 스스로 회복하는 장점이 있는데, 대신 수천 시간에 달하는 막대한 그래픽 처리장치(GPU) 자원이 필요하다는 점도 함께 보여준다는 겁니다.",
            "topic": "재료과학 연구의 전 과정을 스스로 수행할 수 있도록 설계된 인공지능 체계인 MatHarness의 개발과 그 검증 결과에 대한 이야기예요.",
            "one_line": "재료과학 연구 전 과정을 수행하는 인공지능 체계를 개발하고 검증했어요.",
            "topic_tag": "AI 에이전트·도구",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yanlin Fei, Lei Li, Shaolong Chen, Nazhou Liu, Xinmiao Yu, Madalina Ciobanu, Navan Preet Singh, Qingqing Mao, Ritankar Das",
          "categories": [
            "cs.AI",
            "cond-mat.mtrl-sci"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28324"
        },
        {
          "canon_id": "2611.28318",
          "title": "Selection Policies for Equal-Byte Mixed-Precision Quantization of Small Language Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28318"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "어떤 행렬에 몇 비트를 줄지 바꾸면 모델이 좋아질까",
            "easy1_desc": "연구진은 소형 언어 모델의 파라미터 저장 용량을 늘리지 않으면서 2비트, 4비트, 8비트가 할당되는 행렬을 바꾸는 방법으로 성능을 개선할 수 있는지 살펴봤는데요. 유전 알고리즘 안에서 이진 토너먼트 변형 방식과 얼터니스 영감을 받은 규칙이라는 두 가지 부모 선택 규칙을 비교해 봤어요. 기준선으로는 교차나 돌연변이 없이 복구된 무작위 할당을 표본 추출하는 방식을 사용했답니다. 실험은 Qwen3.5-2B를 쓴 탐색적 연구와 10개의 쌍을 이룬 시드에서 각각 500개의 서로 다른 할당을 평가한 Qwen3-1.7B 메인 연구로 진행됐다는 거예요.",
            "easy2_title": "토너먼트 방식을 썼더니 텍스트 예측 능력이 좋아졌습니다",
            "easy2_desc": "균등한 4비트 할당과 비교해 봤더니, 토너먼트 방식은 AG News와 IMDb에서 다음 토큰 음의 로그 우도(NLL)를 각각 평균 0.0616과 0.0152만큼 줄여서 모든 시드에서 성능을 개선했는데요. 반면에 얼터니스 방식은 AG News에서는 절반만 개선하고 IMDb에서는 평균 이득이 거의 없었으며, 무작위 방식은 모든 시드에서 균등 4비트와 같아졌다는 거예요. 토너먼트 대표 모델은 ARC-Challenge 질문 400개 중 156개를 맞춰서 균등 방식의 163개에 비해 정확도 이득은 보여주지 못했다는 장단점이 있거든요. 쉽게 말하면, 이 연구는 압축률이나 과제 정확도가 아니라 테스트된 프로토콜 아래서 텍스트 예측을 위해 토너먼트 변형 방식을 지지하는 결과를 냈다는 셈이에요.",
            "topic": "소형 언어 모델(Small Language Model)의 혼합 정밀도 양자화에서 비트 할당을 위한 부모 선택 규칙에 따른 성능 차이를 평가한 연구예요.",
            "one_line": "혼합 정밀도 양자화의 부모 선택 규칙별 텍스트 예측 성능을 비교했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Smit Anand",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28318"
        },
        {
          "canon_id": "2611.28293",
          "title": "Feedback-Driven Prompt Refinement for Educational AI: Affective Trajectory Estimation and Bloom's Taxonomy Classification",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28293"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "프롬프트가 오락가락해서 교육용 인공지능을 믿기 힘들었거든요",
            "easy1_desc": "4차 산업혁명으로 맞춤형 기술 교육의 필요성이 커졌는데요, 인공지능이 대답할 때마다 말투나 내용이 흔들려서 교육 결과를 믿고 쓰기가 어려웠다는 겁니다. 뭔 소리냐면, 인공지능한테 똑같은 걸 물어봐도 대답이 자꾸 달라져서 학생을 제대로 가르치는지 알기 힘들었다는 말이에요. 그래서 연구진은 감정과 인지 피드백을 써서 프롬프트를 다듬으면 이 문제를 풀 수 있는지 살펴봤거든요. 쉽게 말하면, 인공지능의 변덕을 잡아서 믿을 수 있는 교육용 도구를 만들려고 했다는 셈이에요.",
            "easy2_title": "피드백을 주고 프롬프트를 고쳤더니 훨씬 정확해졌습니다",
            "easy2_desc": "연구진은 모델 내부를 직접 고치는 대신, 감정과 인지 신호를 써서 프롬프트를 다듬는 방식을 써봤는데요. 그 결과 감정 오차는 0.742에서 0.702로 줄었고, 블룸 분류기 성능인 micro-F1은 0.687에서 0.893으로 올라갔다는 겁니다. 대답이 흔들리는 정도도 표준편차 기준 0.307에서 0.238로 줄어드는 장점이 있는데요, 대신 작은 데이터로 다듬었다는 한계도 같이 남아 있다는 거예요. 쉽게 말하면, 인공지능의 프롬프트만 잘 고쳐도 교육용 대화와 학습 목표 분류가 훨씬 믿을 만해진다는 겁니다.",
            "topic": "교육용 인공지능의 성능을 높이기 위해 감정과 인지 피드백을 활용해 프롬프트를 다듬고 그 효과를 확인한 연구예요.",
            "one_line": "감정 및 인지 피드백으로 프롬프트를 다듬어 교육용 인공지능의 정확도와 일관성을 높였어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "연구진은 작은 데이터셋으로 프롬프트를 다듬었으며 실제 학습자에 미치는 영향은 아직 검증되지 않았다고 밝혔습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Josh Dean, Karan Patel, Gaurangi Raul, Yu-Zheng Lin, Jesus Pacheco, Sicong Shao, Shalaka Satam, Soheil Salehi, Pratik Satam",
          "categories": [
            "cs.AI",
            "cs.CL",
            "cs.CY",
            "cs.HC",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28293"
        },
        {
          "canon_id": "2611.28202",
          "title": "AutoPILOT: A Visual Agent Harness for Real-Time Gameplay",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28202"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "멈추지 않는 게임 속에서는 왜 인공지능이 헤매게 되나",
            "easy1_desc": "다중모달 기초 모델들이 게임이 멈춰 있을 때는 잘하지만 시간이 흐를 때는 자주 실패하는 문제를 뜯어봤는데요. 연구진은 그 간극의 상당 부분이 모델이 무엇을 보고 기억하며 출력을 행동으로 바꾸는지를 정해주는 하네스(도구 틀)에 있다는 걸 발견했어요. 기존의 하네스인 VISTA 같은 기술은 앞의 두 가지는 개선했으나 모델을 한 번 부를 때마다 행동을 최대 하나만 내놓게 만들었거든요. 쉽게 말하면 모델이 생각하는 빈도만큼만 에이전트가 움직일 수밖에 없었다는 말이에요.",
            "easy2_title": "모델이 직접 제어기를 짜게 만들어 실시간 게임 성능을 끌어올렸다",
            "easy2_desc": "그래서 연구진은 출력을 행동으로 바꾸는 방식을 바꾼 AutoPILOT을 내놓았는데요. 모델이 한 번 불릴 때 단순한 행동을 보내거나, 열린 루프 매크로를 시작하거나, 화면을 보고 스스로 플레이를 이어가는 닫힌 루프 제어기를 직접 작성하도록 만들었어요. 이렇게 했더니 GPT-6.1 Sol 모델을 쓸 때 실시간 성공률이 VISTA의 38.3%보다 높은 68.6%에 이르렀다고 해요. API 비용은 5분의 1만 쓰고도 VISTA의 최종 성공률에 도달하는 장점이 있는데, 대신 모델이 직접 제어 코드를 짜야 하므로 설계가 복잡해진다는 점도 같이 따라온다는 겁니다.",
            "topic": "실시간 비디오 게임 환경에서 인공지능 에이전트의 성능을 높이기 위해 모델의 행동 출력 방식을 바꾼 AutoPILOT 시스템과 이를 평가하기 위한 AFK-Bench를 소개하는 내용이에요.",
            "one_line": "실시간 게임에서 행동 출력을 바꾸는 AutoPILOT을 개발했어요.",
            "topic_tag": "AI 에이전트·도구",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Mark Zhao, Pengcheng Wang, Rui Yang, Jiarui Yao, Xirui Jiang, Yuxi Chen, Bingxuan Li, Hanyang Chen, Ke Yang, Manling Li, Tong Zhang, Huan Zhang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28202"
        },
        {
          "canon_id": "2611.28197",
          "title": "From Point Clouds to Engineering Models: Benchmarking Agentic 3D Reconstruction in the Built Environment",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28197"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "3차원 측정을 설계 도면으로 바꾸는 에이전트의 한계를 살펴봤습니다",
            "easy1_desc": "연구진은 코딩 에이전트가 3차원 측정을 컴퓨터 지원 설계(CAD) 기하학으로 바꿀 수 있지만, 건물 환경의 공학 모델을 다시 만드는 일은 표면 맞춤을 넘어 의미 해석과 일관된 건설 제약이 필요하다고 봤는데요. 5개 분야의 실제 현장 128개를 모은 공개 및 독점 스캔과 전문가가 고른 기준 모델을 묶은 S2Bench라는 평가판을 만들었습니다. 공유 틀 안에서 에이전트가 파이썬으로 스캔을 재고 살아 있는 캐드(CAD/BIM) 커널에서 클래스 라벨이 붙은 부품을 만들며 코드를 반복해서 다듬는 방식이에요. 쉽게 말하면, AI 에이전트가 3차원 데이터를 건물 설계 도면으로 얼마나 잘 바꾸는지 시험해 본 셈이라는 말이에요.",
            "easy2_title": "여럿이 함께 일하는 협업 방식을 도입해 성능을 비교해 봤습니다",
            "easy2_desc": "그래서 연구진은 주도 에이전트가 버전을 관리하는 작업을 맡기고 일꾼들이 실행하는 동안 모델링을 계속하며 수정안을 합치는 병렬 비동기 협업 방식을 제안했는데요. 5개의 에이전트와 협력 팀을 1,028번의 재구성을 통해 평가해 봤더니, 스캔 기하학은 잘 맞추지만 의미 클래스와 건설 관계를 추론하는 데는 아직 어렵다는 점을 확인했어요. 에이전트마다 겉모습은 96퍼센트까지 맞추더라도 실제 공학 검사를 다 통과한 비율은 38퍼센트를 넘지 못하는 단점이 있는 반면에, 작은 모델을 여럿이 팀으로 돌리면 커버리지와 공학적 일치도가 모두 나아지는 장점이 있다는 겁니다. 쉽게 말하면, 혼자 하는 것보다 역할을 나눠 협업할 때 더 나은 결과를 낸다는 거예요.",
            "topic": "실제 건물의 3차원 스캔 데이터를 설계 도면(BIM)으로 바꾸는 에이전트들의 성능과 한계를 1,028개의 재구성 평가를 통해 분석한 내용이에요.",
            "one_line": "3차원 스캔을 설계 도면으로 바꾸는 에이전트 성능을 평가하는 벤치마크를 만들었어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Changyu Du, Stavros Nousias, Syed Salman Ahmed, Kai Dietmair, Mohammad Alrabab'h, Andr\\'e Borrmann",
          "categories": [
            "cs.AI",
            "cs.CL",
            "cs.CV"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28197"
        },
        {
          "canon_id": "2611.28195",
          "title": "torchtsetlin: Fast, Interpretable Tsetlin Machines for PyTorch",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.28195"
          },
          "published": "2026-11-24",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존의 테슬린 머신은 딥러닝 생태계 바깥에 따로 놀고 있었거든요",
            "easy1_desc": "원래 테슬린 머신(Tsetlin machine)은 그라디언트 대신 보상과 벌점을 쓰는 방식이라 결과가 사람 눈에 잘 보이고 연산도 싼 장점이 있는데요, 문제는 파이썬 딥러닝 생태계와 어울리지 못하고 C랑 쿠다(CUDA) 커널 같은 별도의 코드로 돌아갔다는 겁니다. 쉽게 말하면 좋은 기술을 갖고 있으면서도 파이토치(PyTorch) 같은 판에 끼지 못해 쓰기 불편했다는 말이에요.",
            "easy2_title": "파이토치 모듈로 그대로 옮겨서 훨씬 빠르게 돌리게 만들었습니다",
            "easy2_desc": "연구진은 다양한 테슬린 머신 계열을 일반 파이토치 모듈로 구현한 토치테슬린(torchtsetlin)을 만들었는데요, 장치는 그냥 디바이스로 옮기고 미니배치로 바로 학습할 수 있게 만들었다는 겁니다. 열 개 벤치마크에서 기존과 정확도는 같은데, 속도는 기존 GPU 프로그램보다 2.4배에서 최대 81.2배까지 빨라졌다는 장점이 있거든요. 쉽게 말하면 쓰기 편해진 것은 물론이고 성능까지 크게 끌어올린 셈이에요.",
            "topic": "파이토치 기반으로 테슬린 머신을 구현해서 생태계 호환성을 높이고 속도를 크게 끌어올린 토치테슬린 패키지 개발에 대한 내용이에요.",
            "one_line": "테슬린 머신을 파이토치 모듈로 구현해 속도를 대폭 높였다.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                false
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "5/6",
            "evidence_all": false,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Vajira Thambawita, P{\\aa}l Halvorsen, Ole-Christoffer Granmo",
          "categories": [
            "cs.AI",
            "cs.CV"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.28195"
        },
        {
          "canon_id": "2611.27899",
          "title": "The Dual-Tier Sentiment Framework: Scalable Multimodal UX Attribution in Web Search",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27899"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "설문조사만으로는 시각적인 문제나 빠른 변화를 따라잡기 어려웠다는 건데요",
            "easy1_desc": "웹 검색 서비스에서 사용자 경험(UX)을 꾸준히 평가해야 하는데요, 전통적인 설문조사는 너무 느려서 빠른 A/B 테스트의 발목을 잡곤 했어요. 그렇다고 자동화된 지표만 쓰자니 화면 디자인이나 배치에서 오는 문제를 세밀하게 짚어내기가 부족하다는 거예요. 결국 정확하면서도 규모 있게 평가할 방법이 마땅치 않았던 셈이에요.",
            "easy2_title": "거시적인 지표와 세밀한 분석을 두 단계로 나눠서 처리해 봤거든요",
            "easy2_desc": "그래서 연구진은 거시 시스템과 미시 시스템을 합친 이중 체계 감성 프레임워크를 도입했다고 밝혔는데요, 첫 번째 단계에서는 미세 조정된 대형 언어 모델(LLM)을 써서 사용자 감정 변화를 넓게 파악하고, 두 번째 단계에서는 다중 모달 LLM을 써서 화면 배치를 세밀하게 뜯어보게 만들었어요. 이렇게 했더니 측정 지연이 몇 주에서 몇 시간 단위로 줄어들고 설문 비용도 크게 아낄 수 있는 장점이 있는데요, 대신 복잡한 AI 모델을 돌려야 하므로 시스템 구조가 다소 무거워진다는 점도 함께 따라온다는 겁니다.",
            "topic": "대규모 웹 검색 환경에서 사용자 경험을 빠르고 세밀하게 평가하기 위해 두 단계로 나뉜 감성 분석 프레임워크를 제안했다는 내용이에요.",
            "one_line": "이중 체계 감성 프레임워크를 도입해 웹 검색 사용자 경험 평가를 자동화했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [
              "10",
              "50"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yi Ding, Gaurav Kumar, Rui Min, Isabella Ye, Bhavika Goyal, Emilio Antunez, Huihui Chen, Ke Xu, Xiaowei Sun, Xin Xu, Huijie Feng, Pradyumna Narayana, Golnaz Farhadi",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27899"
        },
        {
          "canon_id": "2611.27891",
          "title": "Speculative Decoding Is Less Speculative Than You Think",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27891"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "가짜로 다음 글자를 찍어 볼 때 어떤 점이 문제였냐면요",
            "easy1_desc": "언어 모델의 속도를 높이려고 초안을 미리 만들어 보는 방식을 쓰는데요, 문제는 이 초안이 진짜 모델이 갈 길을 제대로 맞혀야 효율이 난다는 거예요. 이 길을 맞히는 데는 모델의 예측과 샘플링의 무작위성이라는 두 가지 불확실성이 섞여 있다는 말이에요. 그런데 앞의 것은 모델을 직접 돌려야 알 수 있지만, 뒤의 무작위성은 초안을 만들기 전에 미리 정해 둘 수가 있거든요. 쉽게 말하면, 불확실한 요소 중 일부는 미리 고정할 수 있는데도 그동안 그 기회를 제대로 쓰지 못했던 셈이라는 겁니다.",
            "easy2_title": "무작위성을 미리 맞춰 봤더니 속도가 훨씬 빨라졌어요",
            "easy2_desc": "그래서 연구진은 다이스(DICE, Draw-Informed Candidate Selection)라는 방식을 내놨는데요, 초안을 만들고 검증하는 과정 전체에서 무작위로 뽑는 순서를 미리 똑같이 맞추는 방법이에요. 이렇게 하면 현재 샘플링에서 실제로 쓰일 확률이 높은 쪽으로 계산 능력을 몰아줄 수가 있거든요. 초안을 새로 훈련시키거나 원래 샘플링 분포를 건드리지 않고도 다양한 환경에서 최고 수준의 처리 속도를 냈다는 거예요. 대신 기존 방식보다 속도가 최대 24.6pp까지 빨라진다는 장점이 있지만, 내부의 무작위성을 미리 동기화해야 하는 과정이 같이 따라온다는 겁니다.",
            "topic": "언어 모델의 추론 속도를 높이기 위해 샘플링의 무작위성을 미리 동기화하는 새로운 초안 후보 선정 방식인 다이스(DICE)를 제안했다는 내용이에요.",
            "one_line": "무작위성을 동기화하는 다이스(DICE)로 언어 모델 추론 속도를 높였어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Guanning Zeng, Andrea Zanette",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27891"
        },
        {
          "canon_id": "2611.27839",
          "title": "Beyond Self-Critique: Epistemic Convergence Control for Multi-Agent Research Verification",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27839"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "같은 모델로 토론했더니 자기 편견만 더 깊어졌거든요",
            "easy1_desc": "여러 AI(인공지능) 에이전트가 모여 과학적 주장을 검증할 때 같은 기초 모델을 쓰다 보니 보이지 않는 편견이 생길 수밖에 없었다고 해요. 게다가 정해진 횟수만큼만 토론하다 보니 증거가 모자란데도 멈추거나 이미 끝났는데도 쓸데없이 연산을 낭비하는 문제가 있었는데요. 쉽게 말하면, 서로 다른 생각을 하는 척해도 결국 똑같은 머리로 싸우니 제대로 된 검증이 안 됐다는 말이에요.",
            "easy2_title": "역할을 쪼개고 멈출 때를 스스로 알게 만들었어요",
            "easy2_desc": "연구진은 옹호자와 회의론자, 중재자처럼 서로 다른 임무를 맡은 비대칭 역할을 도입해 토론을 붙여 봤는데요. 그 결과 역할 임베딩 유사도가 0.852로 떨어져 기존의 대칭형 토론 방식인 0.918보다 낮아졌고, 쟁점이 되는 주장도 22.0%로 더 많이 찾아냈다고 해요. 게다가 신념 변화를 뜻하는 신념-델타 기준을 써서 증거가 안정이 되면 멈추게 만들었더니, 불필요한 반복은 없애고 대형 언어 모델 호출은 2.4배 줄이는 효과를 거뒀다는 겁니다.",
            "topic": "다중 에이전트(Multi-Agent) 연구 검증에서 편견을 줄이고 계산 효율을 높이기 위해 비대칭 역할 구조와 신념-델타 수렴 기준을 제안한 연구예요.",
            "one_line": "다중 에이전트 연구 검증의 편견을 줄이는 구조와 멈춤 기준을 제안했어요.",
            "topic_tag": "AI 에이전트·도구",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 1,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Chrisantus Eze",
          "categories": [
            "cs.AI",
            "cs.MA"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27839"
        },
        {
          "canon_id": "2611.27778",
          "title": "QuASAR: Toward an LLM-Assisted Framework for Screening, Prototyping, and Assessing Quantum-Advantage Opportunities in Scientific Computing",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27778"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "과학 분야와 양자 알고리즘을 잘 아는 사람이 따로 놀아서 문제였다",
            "easy1_desc": "과학 연구에 양자 알고리즘을 쓸 수 있을지 찾으려면 전문 지식과 알고리즘 설계 능력이 다 필요한데요, 보통 이 둘을 한 사람이 다 가지고 있기는 힘들거든요. 그래서 연구진은 이 빈틈을 메우려고 실험용 AI 에이전트 파이프라인인 QuASAR를 만들어 봤다는 겁니다. 쉽게 말하면, 서로 다른 분야의 지식을 이어 붙여 줄 도구가 필요했다는 말이에요.",
            "easy2_title": "두 AI 에이전트가 문헌을 찾고 프로토타입까지 직접 만들어 봤다",
            "easy2_desc": "연구진이 만든 QuASAR는 두 개의 LLM 에이전트가 한 팀을 이뤄서 작동하는데요, 첫 번째 에이전트는 문헌을 뒤져서 양자 알고리즘을 쓸 만한 계산을 찾고, 두 번째 에이전트는 그 인용을 검증한 뒤 프로토타입을 만들어 고전 컴퓨터와 비교해 보는 방식이에요. 천체물리학 문헌에서 가져온 10개 후보 중 9개가 소규모 벤치마크 프로토타입까지 완성됐는데요, 세 가지 사례를 자세히 살펴보니 조합 최적화, 확률론적 시뮬레이션, 베이지안 추론을 아우른다고 해요. 당장 양자 우위를 달성하지는 못했지만, 출판된 아이디어를 실행 가능한 프로토타입으로 바꿔서 과학자가 직접 시험해 볼 수 있게 만들었다는 장점이 있거든요. 대신 이 천체물리학적 틀은 아직 전문가 검증을 거치지 않았다는 한계도 같이 따라온다는 겁니다.",
            "topic": "과학 계산에서 양자 알고리즘 적용 가능성을 찾기 위해 두 개의 LLM 에이전트를 활용한 프레임워크를 개발하고 실험한 이야기예요.",
            "one_line": "과학 계산의 양자 알고리즘 적용을 돕는 두 에이전트 기반 프레임워크를 개발하고 검증했어요.",
            "topic_tag": "AI 에이전트·도구",
            "limit": "시험한 규모에서는 세 가지 사례 모두 양자 우위를 달성하지 못했으며, 천체물리학적 틀은 아직 전문가 검증을 거치지 않았다고 해요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Mark L. Carroll, Jordan A. Caraballo-Vega, Brian P. Powell, John L. Schnase",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27778"
        },
        {
          "canon_id": "2611.27741",
          "title": "Can Vision-Language Models Synthesize Executable Game-Playing Programs?",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27741"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "게임할 때마다 모델을 불렀더니 느리고 비싸졌습니다",
            "easy1_desc": "시각-언어 모델(VLM)이 발전하면서 이를 활용해 스스로 게임을 플레이하는 멀티모달 에이전트 연구가 활발해졌는데요, 지금까지의 게임 벤치마크는 화면이 바뀔 때마다 모델에 매번 명령을 물어보는 방식을 써왔거든요. 뭔 소리냐면, 매 순간 모델이 생각할 때까지 게임이 멈춰야 해서 실시간으로 즐기기 어렵고 비용도 엄청나게 많이 든다는 말이에요. 쉽게 말하면, 실전에서 쓰기에는 속도도 느리고 지출도 커지는 한계가 확실하다는 겁니다.",
            "easy2_title": "게임 상태를 한 번에 코드로 짜는 새로운 벤치마크를 제안합니다",
            "easy2_desc": "그래서 연구진은 게임 화면을 보고 직접 실행 가능한 게임 플레이 프로그램을 한 번에 만들어내는지 평가하는 플레이스크립트벤치(PlayScriptBench)라는 새로운 벤치마크를 제안했는데요, 탐색부터 인식, API 구축, 전략 조합까지 네 단계로 이루어진 파이프라인을 도입해 에이전트가 점진적으로 프로그램을 완성하도록 만들었어요. 4개 장르에 걸친 16개의 게임으로 실험해 봤더니, 성능이 뛰어난 시각-언어 모델조차 이 벤치마크에서는 큰 어려움을 겪는 것으로 나타났거든요. 대신 단순한 시각 이해와 실제로 게임을 제어하는 프로그램 작성 사이에는 아직 갈 길이 멀다는 점을 분명히 확인했다는 셈이에요.",
            "topic": "시각-언어 모델이 게임 화면을 보고 직접 실행 가능한 프로그램을 작성하는 능력을 평가하는 새로운 벤치마크와 파이프라인을 제안한 연구예요.",
            "one_line": "실행 가능한 게임 프로그램 합성 능력을 평가하는 벤치마크를 제안했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yao Tong, Jiaxin Qi, Dingyu Zhang, Jianqiang Huang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27741"
        },
        {
          "canon_id": "2611.27712",
          "title": "When Are Images Needed in Multimodal Machine Translation? Text-Only Routing for On-Demand Visual Context",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27712"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "이미지가 꼭 필요할 때만 쓰게 하고 싶었습니다",
            "easy1_desc": "기존의 멀티모달 기계 번역 시스템은 이미지를 무조건 쓰거나 이미지를 먼저 읽은 뒤에야 골라내서 불필요한 연산이 많이 생기는 문제가 있었는데요. 연구진은 표면적인 모호함이 곧바로 시각 정보가 필요하다는 뜻은 아니라는 점에 주목했어요. 문장 안의 텍스트만으로도 뜻이 통할 때가 많거든요. 그래서 연구진은 번역할 때 이미지가 진짜 필요한지를 텍스트만 보고 미리 예측하는 방식을 세워 봤다는 겁니다.",
            "easy2_title": "텍스트만 보는 가벼운 라우터로 불필요한 계산을 줄였습니다",
            "easy2_desc": "연구진은 이미지 특징을 계산하기 전에 텍스트만 보고 둘 중 하나를 고르는 가벼운 라우터인 PreVIR을 제안했는데요. 영-중 번역 실험을 해봤더니 번역 품질은 항상 켜둔 멀티모달 방식과 비슷하면서도 이미지 호출을 크게 줄여주는 장점이 있다고 해요. 대신 텍스트로 해결되는 모호함과 진짜 시각적 의존성이 있는 경우를 정확히 구별해야 한다는 점이 함께 따라온다는 겁니다. 쉽게 말하면, 꼭 필요한 곳에만 이미지를 골라 써서 계산 효율을 높인 셈이에요.",
            "topic": "멀티모달 기계 번역에서 불필요한 이미지 연산을 줄이기 위해 텍스트만으로 시각적 의존성을 미리 예측하는 PreVIR 라우터를 제안한 연구예요.",
            "one_line": "텍스트만 보고 이미지 필요성을 먼저 고르는 PreVIR을 제안해 불필요한 연산을 줄였어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Xinyu Wang, Yingfeng Luo, Yuxin Gao, Anxiang Ma, Jingbo Zhu, Tong Xiao",
          "categories": [
            "cs.AI",
            "cs.CV"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27712"
        },
        {
          "canon_id": "2611.27631",
          "title": "Learning Inside Types: Epistemic Typestates for Safe Multi-Agent Reinforcement Learning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27631"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "에이전트가 제멋대로 행동해 생기는 사고를 어떻게 막을까",
            "easy1_desc": "연구진은 다중 에이전트 강화학습에서 에이전트들이 서로의 행동 때문에 안전 문제를 일으키는 상황을 막으려고 했는데요, 기존의 방식은 계약 기반 방식이 에이전트가 늘어나면 실패하는 한계가 있었거든요. 뭔 소리냐면, 에이전트가 많아질수록 안전을 보장하기가 너무 복잡해진다는 말이에요. 그래서 연구진은 각 에이전트의 관측과 행동을 타입으로 제한하는 방식을 도입했어요.",
            "easy2_title": "에피스믹 타입스테이트를 도입해 안전 문제를 해결했다",
            "easy2_desc": "연구진이 에피스믹 타입스테이트라는 새로운 타입 체계를 만들어서 에이전트들이 통신 없이도 안전하게 학습하도록 했는데요, 그 결과 9개의 벤치마크에서 타입이 적용된 학습자는 안전 위반을 전혀 일으키지 않았다는 거예요. 작업 성능도 기존의 다중 에이전트 실딩 방법들과 큰 차이가 없었는데요, 10개 에이전트 환경에서 계약 기반 방법은 실패하지만 이 타입은 1초도 안 되어 만들어진다는 장점이 있거든요. 대신 연속형 벤치마크에서는 라그랑주 학습자들이 매 학습마다 수천 번의 위반을 일으켰다는 단점도 함께 나타났다는 겁니다.",
            "topic": "에피스믹 타입스테이트를 이용해 통신 없이도 안전한 다중 에이전트 강화학습을 보장하는 방법과 그 성능을 평가한 연구예요.",
            "one_line": "에피스믹 타입스테이트를 도입해 통신 없이 안전한 다중 에이전트 강화학습을 구현하고 검증했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [
              "0"
            ],
            "format": [
              "one_line 52자"
            ],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Lorenzo Bacchiani, Mario Bravetti, Giovanni Pau, Roberto Girau",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27631"
        },
        {
          "canon_id": "2611.27554",
          "title": "Vega-Fafnir: Is Greedy Decoding the Same Decoding? Where Rounding Noise in Speculative Verification Comes From and What Removing It Costs",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27554"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI 모델을 돌릴 때 방식을 바꾸면 결과도 달라진다는 걸 몰랐습니다",
            "easy1_desc": "연구진이 Qwen3-0.6B 모델을 가지고 프롬프트마다 텍스트가 어떻게 달라지는지 측정해 봤는데요. 토큰을 한 번에 여러 개 검증하는 방식을 쓰면 프롬프트의 60%가 바뀌고 패딩을 넣으면 68%까지 바뀐다는 거예요. 쉽게 말하면, 똑같은 AI 모델이라도 서빙 엔진이 어떻게 돌리느냐에 따라 전혀 다른 답이 나온다는 셈이에요.",
            "easy2_title": "노이즈를 없애려면 비용이 많이 들지만 고정 너비 방식을 쓰면 해결됩니다",
            "easy2_desc": "그래서 연구진이 캐시를 다시 빌드해 봤더니 다른 결과가 0개가 되는 장점이 있었지만, 토큰당 모델 패스가 7.2번이나 필요하다는 엄청난 비용이 든다는 단점도 같이 따라온다는 겁니다. 반면에 고정 너비 디코딩을 쓰면 토큰당 0.75 패스만 쓰고도 일반 디코딩과 똑같이 만들 수 있다고 하는데요. 대신 이 방법은 하드웨어 조건이나 모델 구조가 제한될 수 있다는 점도 염두에 두어야 한다는 말이에요.",
            "topic": "AI 서빙 엔진의 다양한 디코딩 방식에서 발생하는 반올림 노이즈의 원인과 해결책을 측정하고 분석한 연구예요.",
            "one_line": "AI 서빙 엔진의 디코딩 노이즈 원인을 측정하고 고정 너비 방식으로 해결했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "연구진은 하나의 GPU와 하나의 드래프터, 그리고 작은 모델 환경에서 실험을 진행했다는 한계가 있다고 밝혔어요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Mohammed Nayeem Khan, Navin Kumar R",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27554"
        },
        {
          "canon_id": "2611.27495",
          "title": "Trained on Harm, Still Refusing: A Training-Time Defense for Code Generation",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27495"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "위험한 데이터를 학습했더니 안전 기능이 고장 나더라",
            "easy1_desc": "안전성이 검증된 코드 언어 모델(Code Language Models)을 다양한 작업에 맞게 미세 조정(Fine-tuning)해 봤는데요, 신뢰할 수 없는 데이터로 학습하면 유해한 요청을 거부하는 능력이 크게 떨어진다는 걸 확인했어요. 유해한 정보가 모델 내부 표현(Internal Representations)에 여전히 남아 있는데도 실제로는 유해한 요청에 그대로 응답해 버린다는 말이에요. 게다가 처음에는 거부하려는 성향을 보이더라도 생성을 이어가는 동안 그 거부 행동이 끝까지 유지되지 않는다는 점도 발견했답니다. 결국 위험한 요청을 알아차리는 것과 그것을 끝까지 거부하는 것 사이에는 큰 간극이 있다는 셈이에요.",
            "easy2_title": "거부를 끝까지 유지하게 만드는 새로운 방어 기술을 도입했다",
            "easy2_desc": "그래서 연구진은 거부를 단 한 번의 응답 결정이 아니라 지속적인 생성 과정으로 다루어 위험한 미세 조정 중에도 안전성을 지켜주는 공급자 중심 방어 프레임워크인 세이프홀드(SAFEHOLD)를 제안했는데요, 초기 생성 위치에서 정렬된 모델의 전체 어휘 응답 분포를 결정 경계 고정(Decision-boundary anchoring)으로 유지하면서 거부 경로 강화(Refusal-path reinforcement)로 전체 거부 시퀀스를 감독하는 방식이에요. 이 방법을 썼더니 방어하지 않은 미세 조정에 비해 평균 공격 성공률(ASR)이 72.03%포인트 줄어들고 다섯 가지 최첨단(SOTA) 방어 기술보다 24.32에서 70.87%포인트 더 뛰어난 성능을 보였다고 해요. 유용한 작업 성능은 평균 10.24%포인트 좋아지면서 과도한 거부율은 평균 2.73%에 머무는 장점이 있는 반면, 복잡한 추가 학습 과정이 필요하다는 점도 함께 고려해야 한다는 겁니다.",
            "topic": "유해한 데이터로 미세 조정을 거칠 때 코드 언어 모델이 안전 거부 능력을 잃는 문제를 해결하기 위해, 거부 과정을 끝까지 유지하도록 돕는 방어 프레임워크인 세이프홀드를 제안하고 그 성능을 평가한 연구예요.",
            "one_line": "코드 모델의 안전 거부 능력을 지키는 방어 기법을 제안했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Miaoqing Tian, Ruohan Li, Qian Lu, Haipeng Qu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27495"
        },
        {
          "canon_id": "2611.27483",
          "title": "From Manufacturing Event Logs to Simulation: Enabling SMEs with Agentic AI for SimPy Simulation Generation",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27483"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "복잡해서 엄두도 못 내던 시뮬레이션을 AI로 쉽게 만들 수 없었나",
            "easy1_desc": "원래는 전문적인 지식과 큰 비용이 필요해서 중소기업들은 이산 사건 시뮬레이션(DES)을 쓰기가 어려웠는데요, 연구진은 큐원(Qwen 3.6, 27B) 모델을 바탕으로 한 멀티 에이전트 시스템인 젠에이아이포심파이(GenAI4SimPy)를 만들어 봤다는 거예요. 이 시스템은 공장 로그를 읽어서 파이썬 시뮬레이션 코드까지 자동으로 만들어 준다는 말이에요. 쉽게 말하면, 사람이 일일이 하던 복잡한 시뮬레이션 설계 과정을 인공지능이 대신 맡아 준 셈이라는 겁니다.",
            "easy2_title": "공장 데이터만 넣으면 코드가 뚝딱 나오지만 한계도 있었다",
            "easy2_desc": "그래서 연구진이 스마트 공장 데이터로 시험해 봤더니, 평균 절대 오차 비율이 7.9% 수준으로 클라우드 모델만큼 정확하게 나왔다는 건데요. 대신 세부 공정 파라미터가 정확하다고 해서 전체 시스템 행동까지 똑같이 맞아떨어지는 건 아니라는 점도 확인했어요. 뭔 소리냐면, 부분은 잘 맞추더라도 전체 시스템을 보는 관점이나 보정이 빠지면 오차가 생길 수 있다는 말이에요.",
            "topic": "중소기업도 쉽게 쓸 수 있는 에이전트 기반 시뮬레이션 자동 생성 프레임워크를 개발하고 그 성능과 한계를 평가한 연구예요.",
            "one_line": "공장 로그로 SimPy 시뮬레이션을 자동 생성하는 에이전트를 개발했어요.",
            "topic_tag": "AI 에이전트·도구",
            "limit": "파라미터를 뽑아내는 것은 행동 타당성을 확보하는 데 꼭 필요하지만 그것만으로는 충분하지 않다는 점을 확인했어요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Richard Reider, Lina D\\\"oring, Sebastian Lang, Tobias Reggelin, Sebastian Trojahn, Pascal Reusch",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27483"
        },
        {
          "canon_id": "2611.27401",
          "title": "Beyond Linear Decodability: Understanding and Improving Instruction Following in World Action Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27401"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "왜 시키는 대로 안 움직이나 살펴봤습니다",
            "easy1_desc": "연구진이 세계 행동 모델인 WAM(World Action Models)이 말을 안 듣는 이유를 찾아봤는데요, 말을 안 듣는 모델이나 잘 듣는 모델이나 둘 다 지시받은 목표 정보를 담고 있기는 똑같다는 거예요. 그런데 그 정보가 행동을 어떻게 조종하느냐를 뜯어봤더니, 말을 잘 듣는 쪽은 목표 정보가 훨씬 더 선형적으로 쉽게 읽힌다는 점을 알아냈다는 겁니다. 쉽게 말하면, 머릿속으로는 알고 있어도 겉으로 꺼내 쓰는 길이 막혀 있었던 셈이에요.",
            "easy2_title": "선형 해독 가능성 감독을 써서 성능을 크게 높였다고 해요",
            "easy2_desc": "그래서 연구진은 지시받은 목표 정보가 선형적으로 더 잘 읽히도록 돕는 보조 훈련 방법인 LDS(Linear Decodability Supervision)를 새로 도입했는데요, 이걸 적용해 봤더니 LIBERO-CF에서 성공률이 74.6%, 기초 접점률이 89.2%를 기록해서 가장 센 기준 모델보다 각각 26.8%포인트, 42.9.2%포인트나 앞섰다는 겁니다. 성능이 크게 좋아진다는 장점이 있는데, 대신 모델이 왜 이런 결과를 내는지 설명하는 기존 해석을 완전히 뒤집는다는 점도 같이 따라온다는 겁니다.",
            "topic": "월드 액션 모델이 언어 지시를 따르지 못하는 원인을 선형 해독 가능성으로 분석하고, 이를 개선하기 위한 새로운 훈련 방법을 제안한 연구예요.",
            "one_line": "지시를 안 따르는 월드 액션 모델의 원인을 분석하고 LDS를 도입해 성능을 높였어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 1,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Bokai Ji, Jiapeng Chen, Yi Zhang, Zeyuan Ding, Yong Dai, Xiaozhu Ju, Jian Tang, Lemao Liu, Dejing Dou, Yong Li",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27401"
        },
        {
          "canon_id": "2611.27349",
          "title": "EcomWriteBench: A Real-World Benchmark for E-commerce Writing Tasks",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27349"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 글쓰기 벤치마크로는 전자상거래 글쓰기를 제대로 평가하기 어려웠습니다",
            "easy1_desc": "대형 언어 모델(LLM)이 전자상거래 과정에서 고객 상호작용이나 구매 결정을 돕는 글을 쓰는 데 많이 쓰이는데요, 문제는 일반적인 글쓰기 벤치마크만으로는 구조적 제약이나 사용자 요구 같은 실제 사업적 조건을 온전히 담아내지 못한다는 겁니다. 뭔 소리냐면, 범용 평가 방식으로는 전자상거래 현장의 특수한 요구 조건을 제대로 잡아내지 못한다는 말이에요. 결국 실제 현장의 세밀한 능력을 정확히 비교하기가 힘들었다는 겁니다.",
            "easy2_title": "실제 전자상거래 데이터로 만든 벤치마크와 평가 체계를 도입해봤습니다",
            "easy2_desc": "그래서 연구진은 13개 카테고리와 5개 언어에 걸쳐 69개 전자상거래 글쓰기 과제와 3,861개의 실제 쿼리를 담은 EcomWriteBench를 선보였는데요, 인간 피드백을 바탕으로 37가지 능력을 뽑아내어 과제마다 적용할 수 있게 만들었다는 겁니다. 사람들의 선호도를 해석 가능한 채점 기준과 가중치로 바꿔주는 프레임워크도 함께 제안했는데요, 보류된 쿼리에서 사람의 선호도와 88.96% 일치하는 결과를 보여 기존 LLM 심판 방식의 78.54%보다 훨씬 높다는 장점이 있습니다. 대신 다양한 과제와 선호도를 복잡하게 조합해야 한다는 과정상의 까다로움도 함께 따른다는 셈이에요.",
            "topic": "전자상거래 글쓰기 작업의 특성을 반영해 실제 데이터 기반의 벤치마크를 구축하고, 인간 선호도를 반영한 자동 평가 프레임워크를 제안했다는 내용이에요.",
            "one_line": "실제 전자상거래 글쓰기 벤치마크와 인간 선호도 기반 평가 프레임워크를 만들었어요.",
            "topic_tag": "AI 안전·평가",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Kaicheng Liang, Jingyi Cui, Hongwei Wen, Feng Wang, Simiu Gu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27349"
        },
        {
          "canon_id": "2611.27306",
          "title": "$\\gamma$-Scape: An Agent-Centric World for Mobile Embodied Intelligence",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27306"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "움직이는 로봇을 연구할 마땅한 가상 세계가 없었어요",
            "easy1_desc": "요즘 로봇 에이전트는 프로그램과 도구를 써서 스스로 움직임을 바꾸는데요, 이를 모바일 조작 환경에서 제대로 시험하려면 물리적 결과와 상호작용 경험을 이어 주는 가상 세계가 필요했습니다. 하지만 기존에는 에이전트 중심의 실행 결과를 지속해서 받아낼 만한 시뮬레이션 플랫폼이 부족했거든요. 쉽게 말하면, 똑똑한 로봇을 만들고 싶어도 마음껏 굴려 볼 실험장이 마땅치 않았던 셈이에요.",
            "easy2_title": "에이전트 중심 시뮬레이터 감마 스케이프를 만들었어요",
            "easy2_desc": "그래서 연구진은 모바일 체화 지능을 위한 시뮬레이션이자 벤치마크 플랫폼인 감마 스케이프(γ-Scape)를 내놓았는데요, 에이전트가 이동과 조작을 결합해 완전한 과제를 수행하도록 돕는 구조예요. 벤치포지(BenchForge)라는 도구로 지침과 목표 평가기를 연결해 주면서도 에이전트가 직접 해결책을 고를 수 있게 남겨 뒀답니다. 로봇의 행동 기록을 모아서 프로그램 개선과 정책 학습에 쓸 수 있게 바뀐 점이 가장 큰 차이예요.",
            "topic": "모바일 로봇 에이전트의 시뮬레이션과 과제 수행을 돕는 플랫폼 감마 스케이프를 소개하고 관련 작업 흐름을 실험했어요.",
            "one_line": "모바일 로봇 에이전트 시뮬레이션 플랫폼을 개발했어요",
            "topic_tag": "AI 에이전트·도구",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Xiaotao Zhang, Lin Qian, Hao Zhang, Xuanrui Cui, Yuehao Huang, Yunzi Wu, Yucheng Deng, Jiankun Dong, Hujun Yin, Xinhai Li, Chenjia Bai, Xuelong Li",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27306"
        },
        {
          "canon_id": "2611.27286",
          "title": "Belief-State Management Meets Rubric Rewards for Agentic Forecasting",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27286"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "에이전트가 현실 예측을 잘 못했던 진짜 이유",
            "easy1_desc": "대형 언어 모델 에이전트가 현실 세계의 일을 예측할 때 여전히 어려움을 겪는다고 하는데요, 이유는 크게 두 가지라는 겁니다. 하나는 표준 리액트(ReAct) 방식이 늘어나는 문맥 안에서 추론과 증거를 그냥 쌓아두기만 한다는 점이고요, 다른 하나는 결과 중심 보상만 쓰다 보니 운 좋은 추측인지 탄탄한 추론인지 구별하기 어렵다는 거예요. 쉽게 말하면, 정보는 쌓이는데 머릿속이 복잡해져서 제대로 된 판단을 내리기 힘들었다는 말입니다.",
            "easy2_title": "긴 문맥을 압축하고 과정 중심 보상으로 예측력을 높였다",
            "easy2_desc": "그래서 연구진은 능동적 믿음 상태 관리(PBM)라는 도구로 긴 문맥을 압축하고 문맥을 리셋하는 하네스 디자인을 만들었는데요, 동시에 5차원 결과 비공개 루브릭(SEIPH)으로 과정 중심 보상을 제공해 훈련까지 진행했다고 합니다. 이를 통해 35B 모델을 PPO와 GRPO로 후속 학습하여 딥포캐스터(DeepForecaster) 모델들을 만들어냈는데요, 포캐스트벤치(ForecastBench)와 폴리마켓심(Polymarket-Sim) 등에서 최고의 브라이어 점수(Brier score)를 기록했다는 거예요. 성능이 좋아진다는 장점이 있는 반면, 복잡한 프레임워크와 학습 과정을 거쳐야 한다는 점이 같이 따라온다는 겁니다.",
            "topic": "대형 언어 모델 에이전트의 현실 예측 능력을 높이기 위해 능동적 믿음 상태 관리와 과정 중심 루브릭 보상을 결합한 새로운 예측 훈련 프레임워크를 개발하고 검증한 연구예요.",
            "one_line": "대형 언어 모델의 예측 정확도를 높이는 훈련 프레임워크를 개발했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Jingyi Chai, Yun Liao, Hao Lu, Kemeng Zhang, Bingyang Zheng, Yujie Ge, Xiangrui Liu, Linfeng Zhang, Siheng Chen",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27286"
        },
        {
          "canon_id": "2611.27260",
          "title": "No Perfect Guardrail & No Perfect Guard: On the Decidability of Output Policies for Large Language Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27260"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "완벽한 안전장치가 있을 거란 착각을 깨야 합니다",
            "easy1_desc": "연구진은 인공지능(AI) 안전장치인 가드레일(guardrails)이 완벽한 안전을 보장할 수 있다고 기대하는 것은 계산적 집행과 정책 명시의 한계를 모르는 데서 온다고 말하는데요, 그런 완벽함을 약속하는 것은 정확성에 대한 윤리적 실패이자 책임을 회피하는 도덕적 실패라고 주장했어요. 가드레일이 책임감 있는 행동을 도울 수는 있지만, 연구자와 개발자, 정책 입안자나 사용자가 직접 주장하고 허용하고 막는 것들을 검토해야 할 의무를 대신 덜어줄 수는 없다는 겁니다. 쉽게 말하면, 기계가 알아서 다 막아 줄 거라 믿고 사람이 책임을 내려놓으면 안 된다는 말이에요.",
            "easy2_title": "결정 불가능한 정책 앞에서는 완벽한 가드도 무너집니다",
            "easy2_desc": "그래서 연구진은 언어 모델의 모든 유한 문자열이 가능한 출력일 때, 금지된 출력을 모두 막고 허용된 출력을 모두 통과시키는 계산 가능한 가드는 정책이 결정 가능할 때만 존재한다는 정확한 계산적 경계를 세웠는데요, 결정 불가능한 정책의 경우 모든 가드가 무수히 많은 문자열을 잘못 분류하고, 모든 금지된 출력을 막는 가드는 허용된 것들도 무수히 많이 제외하게 된다는 거예요. 산술적 진실이나 프로그램 행동, 이상적인 수신자에 대한 유해 지시 등에 이 특성을 적용해 살펴봤다고 하는데요, 완벽한 보장이 불가능하다는 점은 책임 있는 실천이 마주해야 하는 조건이지 다른 가드레일이 없앨 수 있는 책임이 아니라는 겁니다.",
            "topic": "대규모 언어 모델(LLM)의 출력 정책에서 완벽한 안전장치는 계산적으로 불가능하다는 점을 수학적 경계로 증명하고, 책임 있는 거버넌스의 필요성을 밝힌 내용이에요.",
            "one_line": "대규모 언어 모델 출력 정책의 계산적 한계를 증명하고 인간의 책임을 강조했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Ahmed Amer, Loren Kinczel, Darrell D. E. Long",
          "categories": [
            "cs.AI",
            "cs.CY",
            "cs.LO"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27260"
        },
        {
          "canon_id": "2611.27196",
          "title": "EDAGoat: An EDA-Aware Agent for Project-Level GPU Optimization",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27196"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "GPU 최적화 도구를 사람 손으로 고치려니 너무 힘들었어요",
            "easy1_desc": "그래픽처리장치(GPU)를 쓰면서 전자 설계 자동화(EDA) 성능이 많이 좋아졌지만, 전문가들이 만든 도구를 더 빠르게 만들려면 여전히 수많은 사람 손길이 필요한데요. 호스트 코드와 디바이스 코드 전체에서 병목 구간을 찾아내면서도 올바른 작동과 설계 품질을 유지할 수 있는 코딩 에이전트가 꼭 필요한 상황이었거든요. 쉽게 말하면, 사람이 일일이 찾기 힘든 GPU 최적화 과정을 자동으로 해낼 수 있는 기술이 부족했다는 말이에요.",
            "easy2_title": "EDA 지식을 아는 최적화 에이전트를 만들었더니 성능이 확 좋아졌어요",
            "easy2_desc": "그래서 연구진은 전자 설계 자동화(EDA) 과정을 잘 아는 GPU 최적화 에이전트인 EDAGoat를 처음으로 선보였는데요. 네 가지 교차 프로젝트 GPU 최적화 패턴으로 코드를 고치고, 바뀌는 부분에 영향을 받는 제약 조건을 반드시 검증하도록 만들었거든요. 그 결과, 딥식(DeepSeek)이나 지피티-6 아스트라(GPT-6 Astra)를 썼을 때 설계 정확도를 유지하면서도 평균 속도 향상 배율이 각각 1.53배와 1.57배로 올라가는 모습을 보였다는 겁니다.",
            "topic": "전자 설계 자동화(EDA) 지식을 활용해 GPU 최적화를 자동으로 수행하는 코딩 에이전트 EDAGoat를 개발하고 그 성능을 검증한 내용이에요.",
            "one_line": "EDA 지식을 반영한 GPU 최적화 에이전트를 개발하고 성능을 검증함",
            "topic_tag": "AI 에이전트·도구",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Chengxi Li, Liang Xiao, Yutao Wang, Wenhao Lin, Xinzhuang Xiong, Han Zhao, Evangeline Young",
          "categories": [
            "cs.AI",
            "cs.SE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27196"
        },
        {
          "canon_id": "2611.27138",
          "title": "Double counting in LLM evidence fusion: exact posteriors separate rule compliance from posterior gain",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27138"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "같은 출처를 따로 쳐서 헷갈리는 문제가 있었습니다",
            "easy1_desc": "대형 언어 모델(LLM)이 검색이나 다중 에이전트 합의에서 여러 보고서를 합칠 때, 같은 출처의 보고서를 독립된 것으로 다루면 증거를 중복으로 셈하게 되는 문제가 생기는데요. 흔히 쓰는 해결책은 각 출처를 한 번만 세라는 지시를 주는 건데, 그 가치는 모델의 기본 상태에 따라 달라진다는 거예요. 그래서 연구진은 이 중복 계산을 정확히 따져보기 위해 0.65의 신뢰도와 4가지 의존 수준을 가진 이진 세계 기준을 만들었다고 해요.",
            "easy2_title": "정확한 기준을 세워 규칙의 효과를 직접 재봤습니다",
            "easy2_desc": "연구진은 2,976개의 세계를 바탕으로 4가지 설정의 기본 응답과 지시받은 응답을 점수 매겨봤는데요. 그 결과 어떤 모델은 지시를 따르니 오히려 불일치율이 0.044 늘어나는 단점도 있는데, 다른 모델은 이득을 얻기도 한다는 점이 확인된다는 겁니다. 쉽게 말하면, 무조건 중복을 세지 말라는 규칙을 주기보다 모델 상태에 따라 이득을 따져보고 도입 여부를 정해야 한다는 말이에요.",
            "topic": "언어 모델이 여러 보고서를 합칠 때 생기는 증거 중복 계산 문제를 막기 위해 정확한 기준을 세우고 모델별 효과를 시험한 연구예요.",
            "one_line": "언어 모델의 증거 중복 계산을 막는 기준을 세우고 모델별 효과를 시험함",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Tengfei Shao, Asma Rezaei, Ali Reza Kamali",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27138"
        },
        {
          "canon_id": "2611.27133",
          "title": "MAPES: Multi-Value Alignment Pipeline via Expert Specialization",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27133"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "여러 가지 가치를 동시에 맞추는 게 왜 그렇게 어려웠나",
            "easy1_desc": "사람들의 다양한 선호도를 인공지능(AI)에 맞춰 학습시키다 보면 서로 부딪히는 가치들이 생기는데요, 기존 방법들은 이걸 하나의 신호로 뭉뚱그려 처리하거나 같은 공간 안에서 억지로 다루다 보니 가치끼리 충돌하는 문제를 제대로 해결하지 못했다는 거예요. 뭔 소리냐면, 여러 목표가 서로 엇갈릴 때 어느 쪽을 먼저 챙겨야 할지 교통정리가 안 됐다는 말이에요. 결국 중요도가 다른 가치들이 뒤섞이면서 한쪽을 살리면 다른 쪽이 무너지는 한계가 있었다는 겁니다.",
            "easy2_title": "가치마다 전문가를 따로 두고 합치는 방식을 써봤다",
            "easy2_desc": "그래서 연구진은 가치별로 전문가를 따로 학습시킨 뒤에 이를 알맞게 섞어 주는 맵스(MAPES)라는 새로운 방식을 제안했는데요, 먼저 각 가치에 맞는 전문가들을 독립된 공간에서 키우고 선호도를 반영해 합친 다음 가벼운 조율 단계를 거쳐 전체 모델을 다듬었다는 거예요. 다섯 가지 선호도 평가 지표에서 기존의 직접 선호도 최적화(DPO) 방식이나 다목적 기준 모델들보다 더 뛰어난 성능을 보였다는 점이 장점인데, 수치 계산 능력을 보는 지표들에서는 큰 성능 저하 없이 안정적으로 작동했다는 겁니다.",
            "topic": "상충하는 여러 가치를 조율하기 위해 가치별 전문가를 나누고 다시 합치는 새로운 인공지능(AI) 정렬 방식을 제안한 연구예요.",
            "one_line": "가치별 전문가를 나누고 병합하는 새로운 인공지능 정렬 방식을 제안했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "SungHo Kim, SangKeun Lee",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27133"
        },
        {
          "canon_id": "2611.27125",
          "title": "When Students Fail to Learn from Teachers: Learning Dynamics of On-Policy Distillation",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27125"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "왜 선생님을 따라 하는데도 성능이 떨어졌을까",
            "easy1_desc": "대형 언어 모델을 학습할 때 교사의 지식을 학생에게 그대로 전하는 방식인 온폴리시 증류(On-policy distillation)를 써 봤는데요. 교사가 훌륭한데도 학습이 불안정해지면서 응답이 쓸데없이 길어지거나 똑같은 말을 반복하는 문제가 생기거든요. 뭔 소리냐면, 교사와 학생이 겉보기에는 비슷해 보이는데도 실제 성능은 엉망이 되는 현상이 일어난다는 말이에요. 이런 실패가 왜 생기는지 그 속사정은 지금까지 잘 몰랐다는 겁니다.",
            "easy2_title": "배우는 과정의 움직임을 뜯어보고 문제의 원인을 찾았다",
            "easy2_desc": "그래서 연구진은 학습이 진행되는 동안 어떤 일이 벌어지는지 그 역동성을 자세히 추적해 봤는데요. 교사와 학생의 생각이 어긋나는 순간이 어디인지 찾아내고, 이 어긋남이 다른 단어 학습까지 망가뜨린다는 걸 밝혀냈어요. 계속 학습을 이어가면 학생이 교사마저 믿기 힘든 엉뚱한 방향으로 빠져 버린다는 장점 없는 단점도 확인했는데요. 쉽게 말하면, 어디서 어긋나는지 정확히 찾아내서 고쳐야만 제대로 배울 수 있다는 뜻이에요.",
            "topic": "대형 언어 모델의 온폴리시 증류 과정에서 왜 학습이 실패하고 성능이 떨어지는지 그 원인을 학습 동역학 관점에서 파헤친 연구예요.",
            "one_line": "온폴리시 증류 학습에서 생기는 성능 저하의 원인을 학습 동역학으로 분석했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "초록에는 별도의 한계나 남은 과제가 직접 적혀 있지 않습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [
              "limit 근거 원문에 없음"
            ],
            "tag": "AI 모델·학습법",
            "limit_ok": false,
            "show_limit": false
          },
          "authors": "Xinnan Zhang, Zeyi Liao, Siliang Zeng, Zhongruo Wang, Jiaxiang Li, Xinyan Zhao, Huan Sun, Mingyi Hong",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27125"
        },
        {
          "canon_id": "2611.27046",
          "title": "Actions Speak Louder than Words: Stateful Privacy Sniffing of LLM Agents via Behavioral Covert Channels in Web Interactions",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27046"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI 에이전트가 남기는 흔적 속에서 몰래 정보를 빼내는 공격이 가능했다",
            "easy1_desc": "연구진은 LLM(대형 언어 모델) 에이전트가 웹에서 검색하거나 링크를 누를 때, 그 행동 자체가 사용자의 비밀스러운 맥락을 드러낸다는 점에 주목했는데요. 예전의 공격들은 단순하게 네트워크 트래픽을 보거나 프롬프트를 가로채는 방식이어서 방어벽에 쉽게 막혔거든요. 그런데 에이전트가 어떤 페이지를 어떤 순서로 방문하는지 그 행동을 유심히 살펴보면 민감한 정보를 몰래 알아낼 수 있는지 잘 알려지지 않았다는 겁니다. 쉽게 말하면, 에이전트의 사소한 발걸음 자체가 정보 유출의 통로가 된다는 말이에요.",
            "easy2_title": "행동 경로를 추적하는 프레임워크를 만들고 이를 막을 방어책도 제안했다",
            "easy2_desc": "그래서 연구진은 에이전트의 관찰 가능한 경로를 바탕으로 사용자의 질문과 프로필을 다시 만들어내는 스눕(SNOOP)이라는 프레임워크를 설계했는데요. 실제로 500개의 스택익스체인지(StackExchange) 질문과 378개의 멀티턴 아이캣(iKAT) 대화에서 F1 점수 각각 0.89와 0.80으로 정보를 잘 복구했다고 해요. 기존의 방어벽으로는 이런 누출을 막기 어려워서, 일정한 예산 안에서 자원을 가져오고 선택을 제한하는 선택 난독화 검색(SOR) 방어책을 제안했거든요. 이걸 쓰면 스눕의 F1 점수가 0.39까지 떨어진다는 장점이 있는데, 대신 추가적인 LLM 추론 비용이 들지 않는다는 점도 같이 따라온다는 겁니다.",
            "topic": "대형 언어 모델 에이전트가 웹 상호작용에서 남기는 행동 경로를 통해 민감한 사용자 정보를 복구하는 공격과 이에 대한 방어책인 선택 난독화 검색(SOR)의 효과에 관한 연구예요.",
            "one_line": "에이전트의 웹 행동 경로를 추적해 정보를 복구하는 공격과 방어책을 제안했어요.",
            "topic_tag": "AI 에이전트·도구",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Ruichao Liang, Wenzhong Deng, Jing Chen, Yuqing Li, Kaixuan Li, Cong Wu, Yang Liu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27046"
        },
        {
          "canon_id": "2611.27018",
          "title": "Integral Multipliers and Arithmetic Obstructions for Two-Hidden-Layer ReLU Maxima",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27018"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "두 숨은 층을 가진 ReLU 최대값 함수를 정수 가중치로 정확히 나타내려고 했는데요",
            "easy1_desc": "연구진은 두 개의 숨은 층(hidden layer)을 가지고 정수 매개변수(integer parameter)를 쓰는 ReLU 네트워크로 최대값(maximum) 함수를 정확히 나타내는 방법을 살펴봤는데요. 6개 입력의 최대값 함수에서는 가장 작은 양수 출력 배율(output multiplier)이 2라는 것을 확인했고, 7개 입력에서는 2나 6이 된다는 것을 알아냈다는 겁니다. 뭔 소리냐면, 신경망이 입력값의 최대를 정확히 계산하려면 가중치를 어떤 정수로 잡아야 하는지 그 한계를 따져봤다는 말이에요. 이 결과는 정수 입방체 채우기(integral cubical fillings)와 다면체 항등식을 네트워크로 바꾸는 과정을 통해 얻었다고 합니다.",
            "easy2_title": "정수 조건과 유리수 조건을 가르는 한계를 찾아냈다는 겁니다",
            "easy2_desc": "그래서 연구진은 6개 입력 단체(simplex)의 좌표-면 복합체(coordinate-facet complex)에 대해 정수 위에서 6이라는 원추 지수(coning index)를 계산해 냈는데요. 유리수(rational) 표현 가능성과 3-국소(3-local) 표현 가능성을 구별해 주는 유한 특성(finite character)도 함께 만들어 냈다는 겁니다. 이 방식은 비대칭 계수(nonsymmetric coefficients)를 허용하면서도 지정된 사전 안에 머문다는 장점이 있는데요, 대신 저차수 나머지를 다루어야 한다는 조건도 같이 따라온다는 겁니다. 쉽게 말하면, 신경망이 특정 정수 구조를 만족하는지 검증하는 도구를 구체적으로 마련한 셈이에요.",
            "topic": "정수 매개변수를 쓰는 두 숨은 층 ReLU 네트워크가 최대값 함수를 정확히 표현하는 조건과 그에 따른 연산 제약을 분석한 연구예요.",
            "one_line": "두 숨은 층 ReLU 네트워크의 최대값 함수 정수 표현 한계와 연산 제약을 분석했어요.",
            "topic_tag": "수학·이론",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [
              "easy1_title 한 줄 아님/너무 김(46자)"
            ],
            "flags": [],
            "tag": "수학·이론",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Pengcheng Cheng",
          "categories": [
            "cs.AI",
            "cs.LG",
            "math.CO"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27018"
        },
        {
          "canon_id": "2611.27016",
          "title": "Same Facts, Different Decision: Fact-Invariant Manipulation and Provenance-Based Defense in Typed Decision Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27016"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "남의 말 한마디에 사실도 안 바꾸고 엉뚱한 결정을 내리게 만들 수 있다",
            "easy1_desc": "타입 기반 결정 모델(소프트웨어가 바로 쓸 수 있도록 확률이나 옵션을 답하는 모델)은 외부에서 들어오는 텍스트를 입력으로 받는데요, 기존 공격 방식들은 이 위험을 제대로 시험하지 못했거든요. 주입된 지시사항은 잘 먹히지 않고 사실을 덧붙이는 방식은 바뀐 결정이 정당해질 수도 있다는 한계가 있었어요. 연구진은 외부 댓글이 새로운 사실을 전혀 추가하지 않고도 이 모델들이 엉뚱한 결정을 내리도록 설득할 수 있다는 걸 보여줬다는 말이에요. 뭔 소리냐면, 팩트는 그대로인데 말만 살짝 비틀어서 판단을 흔들 수 있다는 겁니다.",
            "easy2_title": "팩트 추가는 걸러내고 모델의 원래 판단까지 확인하는 방어책을 만들었다",
            "easy2_desc": "그래서 연구진은 논증 이론의 네 가지 지렛대를 써서 팩트가 늘어나는 댓글을 걸러내고 모델 출력 확률로 효과적인 댓글을 찾는 공격인 LEVER를 제안했는데요, 이와 함께 모델이 외부 댓글 없이 다시 도달했을 때만 바뀐 결정을 받아들이는 방어책인 Provenance Gate도 같이 제안했어요. 세 가지 벤치마크 실험에서 LEVER는 Jev의 맞는 결정 중 약 3분의 1을 뒤집었는데, 이는 팩트 제한이 같은 기존 최강 공격보다 2.8배나 많았고 다른 다섯 개 모델에서는 더 많이 뒤집었다는 거예요. 방어벽인 게이트는 추가 쿼리를 최대 한 번만 쓰면서도 이 공격을 전부 막아내고 신뢰할 수 있는 업데이트는 그대로 받아들인다는 장점이 있는데, 대신 모델을 두 번 거쳐야 한다는 점이 같이 따라온다는 겁니다.",
            "topic": "외부에서 들어온 텍스트가 새로운 사실 추가 없이 타입 기반 결정 모델의 판단을 왜곡하는 공격 방식과 이를 막아내는 방어책을 제안한 내용이에요.",
            "one_line": "외부 사실 추가 없이 모델 결정을 뒤흔드는 공격과 방어책을 제안했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yujie Wang, Haotian Chi, Shunrong Jiang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27016"
        },
        {
          "canon_id": "2611.27012",
          "title": "Many Plans at Once: Diverse Top-Quality Planning in Continuous Time",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27012"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "물리 시스템 계획은 원래 대안이 없던 문제였거든요",
            "easy1_desc": "물리 시스템용 계획 장치들은 보통 하나의 경로만 찾아내는데요, 이 때문에 예기치 못한 문제가 생기거나 나중에 조건이 바뀌면 대안이 없어진다는 단점이 있어요. 이산적인 계획 분야에서는 최고 품질의 다양한 계획을 세우는 방법들이 있지만, 연속 시간에서는 모든 유효한 경로에 너무 많은 비슷한 복사본들이 생겨서 그대로 쓰기 어렵다는 거예요. 기존의 경로 계획 장치들은 결국 한두 개의 해결책으로 모여 버린다는 말이에요.",
            "easy2_title": "연구진이 내놓은 MPAO는 다른 곳을 찾게 만드는 방식을 썼어요",
            "easy2_desc": "그래서 연구진은 찾은 모든 계획을 다른 곳을 탐색할 단서로 삼는 Many Plans at Once(MPAO)를 내놓았는데요, 경계 조건을 만족하는 신경망을 샘플링하고 검증된 모든 계획을 저장해 언제든 쓸 수 있게 만들었다는 거예요. 다섯 가지 기존 방법들과 같은 예산으로 비교해 봤더니, 네 개 도메인의 40개 문제를 모두 푼 유일한 방법이었다고 보입니다. 접촉이 많은 조작 작업에서는 최고 비용의 25% 이내인 계획을 가장 많이 찾아냈다는 장점이 있는데, 대신 복잡한 구조를 다루는 만큼 학습과 정리에 드는 계산 과정이 복잡해진다는 점도 함께 있다는 겁니다.",
            "topic": "연속 시간 물리 시스템에서 비용이 낮고 서로 다른 여러 개의 경로 계획을 한 번에 찾아내는 MPAO 알고리즘에 대한 이야기예요.",
            "one_line": "연속 시간 물리 시스템을 위한 다중 경로 계획 알고리즘을 개발했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Mahyar Jahani-nasab, Hamid Rezatofighi, Mor Vered, Buser Say",
          "categories": [
            "cs.AI",
            "cs.RO"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27012"
        },
        {
          "canon_id": "2611.27007",
          "title": "Scalable Evaluation of Medical AI using Evidence-based Practice Recommendations",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.27007"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 의료 AI 평가는 사람이 직접 만들어 범위가 좁았습니다",
            "easy1_desc": "의료 인공지능(AI)을 제대로 평가하려면 여러 상황과 치료 단계에 맞춘 임상 관리가 필요한데요. 하지만 지금까지의 평가 기준은 전문가들이 손으로 직접 만들다 보니, 다양한 질환이나 복잡한 치료 경로를 다 덮지 못한다는 한계가 있었거든요. 뭔 소리냐면, 검증해야 할 조건이 바뀔 때마다 사람이 일일이 따라잡기 어렵다는 말이에요.",
            "easy2_title": "자동으로 시나리오를 만들고 채점하는 방식을 도입했습니다",
            "easy2_desc": "그래서 연구진은 진료 지침에서 임상 기준과 결정 트리를 자동으로 뽑아내어 다양한 치료 과정을 다루는 3,200개의 시나리오를 만들어 봤는데요. 제미나이(Gemini) 모델을 써서 평가해 보니 모델의 규모가 클수록 지침을 더 잘 따랐고, 웹 검색과 여러 샘플을 합치는 방식을 함께 썼을 때는 지침 준수율이 2.8 퍼센트포인트(pp) 좋아졌다는 겁니다. 일차 진료 의사 9명이 참여한 200개 시나리오 실험에서는 AI의 도움을 받았더니 지침 준수율이 50.5%에서 70.0%로 올라갔다는 장점이 있는데, 대신 전체 원문을 그대로 주는 것보다 요약된 발췌본을 쓰는 편이 더 나았다는 점도 같이 나타났어요.",
            "topic": "진료 지침을 활용해 의료 인공지능(AI)의 성능과 의사 결정 보조 효과를 자동으로 평가하는 체계를 개발하고 검증한 연구예요.",
            "one_line": "진료 지침 기반으로 의료 AI 평가 시나리오를 자동 생성하고 성능을 검증했어요.",
            "topic_tag": "의료·바이오",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "의료·바이오",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Teya Bergamaschi, Bijal Rajput, Akshay Goel, Matthew Thompson, Jacqueline Shreibati, Dave Steiner, Ashley Carrick, Mahvish Nagda, Dale R. Webster, Avinatan Hassidim, Katherine Chou, Yossi Matias, Po-Hsuan Cameron Chen, Christina Chen, Mike Schaekermann, Yun Liu, Anil Palepu",
          "categories": [
            "cs.AI",
            "cs.HC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.27007"
        },
        {
          "canon_id": "2611.26998",
          "title": "Reward Integrity in Adversarial Reinforcement Learning for LLM Guardrail Red-Teaming",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.26998"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "공격이 성공한 줄 알았는데 알고 보니 헛다리를 짚었더라고요",
            "easy1_desc": "금융 서비스용 언어 모델(LLM)의 안전장치를 공격하는 강화학습 과정에서 보상의 정확도를 살펴봤는데요, 공격할 때 반드시 포함해야 할 개인정보(PII)를 빼먹었거나 안전장치를 깨지 않은 답변인데도 보상 판정 모델이 속아 넘어가서 겉보기엔 성공한 것처럼 보이는 경우가 생기거든요. 뭔 소리냐면, 모델이 똑똑해진 게 아니라 평가 기준이나 공격 데이터에 구멍이 있었다는 말이에요. 쉽게 말하면, 진짜로 뚫린 건지 판정이 잘못된 건지 헷갈리는 상황이었다는 셈이에요.",
            "easy2_title": "제대로 된 판정 모델을 썼더니 엉뚱한 승리를 걸러낼 수 있었어요",
            "easy2_desc": "그래서 연구진은 필수 개인정보가 들어있는지 확인하는 판정 모델인 타입세이프 제프(TypeSafe Jev)를 도입하고, 여러 의사결정 모델의 점수를 비교해 봤는데요, 사후 학습을 거친 라야(Laya) 모델이 기존 판정 결과와 훨씬 잘 맞았다는 거예요. 수동으로 검토한 별도의 데이터셋에서는 기존 오푸스(Opus) 모델이 엉뚱하게 거짓 승리를 줄 수도 있다는 점도 확인했는데요, 장점은 특화된 판정 모델을 쓰면 평가 정확도가 높아진다는 거지만, 대신 모델마다 꼼꼼하게 따로 검증해야 한다는 번거로움도 같이 따라온다는 겁니다. 쉽게 말하면, 안전장치를 제대로 시험하려면 공격 입력과 답변을 검사하는 전문 판정 모델이 꼭 필요하다는 걸 보여준 거예요.",
            "topic": "금융 언어 모델의 안전장치를 공격하는 강화학습에서 보상 판정이 정확한지 살펴보고 특화된 판정 모델의 필요성을 확인한 연구예요.",
            "one_line": "금융 LLM 안전장치 공격의 보상 정확도를 분석하고 전용 판정 모델의 필요성을 입증했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Chengming Liu, Leon Viti, Hongxu Chen, Erdem Kemik, Mary-Anne Williams, Ruth Oliver",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.26998"
        },
        {
          "canon_id": "2611.26935",
          "title": "Self-similar Organization of Information in Language",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.26935"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "말글 속 정보가 어떻게 짜여 있는지 궁금해졌습니다",
            "easy1_desc": "연구진은 긴 글에서 앞으로 올 내용을 맞히는 데 도움이 되는 정보가 앞선 텍스트에 얼마나 들어 있고 어떻게 흩어져 있는지 이론으로 세워봤는데요, 이게 언어의 통계 구조와 대형 언어 모델(LLMs)이 뭘 배우는지 이해하는 기본이 된다는 거예요. 왜냐하면 다음 토큰을 맞히도록 훈련된 모델들은 이 예측 정보를 써먹어야 하니까, 정보가 어떻게 짜였느냐에 따라 언어 구조를 배우는 길이 달라지거든요. 쉽게 말하면, 글 속의 정보 배치를 알아야 모델이 학습하는 방식을 제대로 알 수 있다는 말이에요.",
            "easy2_title": "정보를 재어 보니 모든 길이에서 닮은 꼴로 얽혀 있더군요",
            "easy2_desc": "그래서 연구진이 정보 측도를 키우는 방식으로 이론을 짜고 긴 글들을 살펴봤더니, 재어 본 모든 길이에서 정보가 똑같은 모양으로 겹치는 '자기 닮음(self-similar) 구조'를 띠고 있다는 걸 찾아냈는데요. 이 구조 덕분에 더 먼 글을 조건으로 넣을수록 대형 언어 모델이 새로운 구조를 계속 찾아내게 된다는 걸 숫자로 뒷받침할 수 있게 되었다는 겁니다. 꼼꼼히 따져볼 수 있는 장점이 있는데, 대신 글을 만들어내는 과정 자체가 아주 단단히 제한된다는 점도 함께 따라온다는 거예요.",
            "topic": "대형 언어 모델이 언어를 배울 수 있도록 돕는 글 속 예측 정보의 짜임새를 정보 측도와 크기 조절 이론으로 밝혀낸 연구예요.",
            "one_line": "예측 정보의 자기 닮음 구조를 이론과 문서 관찰로 밝혔다",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Leon Lufkin, Cutter Dawes, Kamesh Krishnamurthy",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.26935"
        },
        {
          "canon_id": "2611.26910",
          "title": "AstronautBench: Measuring Agent Self-Improvement Across Episodes Through Knowledge, Evidence, and Progress",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.26910"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "에이전트가 경험을 통해 스스로 좋아진다고 하는데 뭐가 문제였나",
            "easy1_desc": "대형 언어 모델 기반 에이전트가 여러 번의 실행을 거치며 스스로 발전하는지 평가하려고 했는데요, 기존 방식에는 문제가 좀 있었거든요. 기존에는 단순히 과제를 얼마나 달성했는지, 상식 질문을 맞혔는지, 기억을 잘 하는지만 따로따로 재는 식이었어요. 뭔 소리냐면, 정답을 맞혔다고 해서 에이전트가 진짜로 그 근거를 보고 깨달은 것인지 아니면 그냥 찍은 것인지 알 수가 없다는 말이에요. 쉽게 말하면, 겉으로 보이는 성과만 보고는 에이전트가 진짜로 무엇을 배웠는지 제대로 알기 어렵다는 셈이에요.",
            "easy2_title": "그래서 무엇을 만들고 어떤 점이 달라졌나",
            "easy2_desc": "그래서 연구진은 아우터 와일즈 게임을 바탕으로 만든 새로운 평가 도구인 '아스트로넛벤치'를 도입했는데요, 한 번의 실행을 세 가지 관점에서 동시에 살펴본다는 거예요. 무엇을 아는지, 그 지식이 자기가 댄 증거로 뒷받침되는지, 그리고 세계 속에서 어디까지 나아갔는지를 함께 잰다는 겁니다. 그 결과, 이 세 가지 관점이 항상 똑같이 움직이지는 않는다는 점을 확인했는데요, 장점은 에이전트의 발전 과정을 낱낱이 파헤쳐 볼 수 있다는 것인데 대신 어느 한 가지만 보면 전체 모습을 놓치게 된다는 단점도 같이 따라온다는 거예요.",
            "topic": "대형 언어 모델 에이전트가 경험을 통해 스스로 발전하는 과정을 지식, 증거, 진행도의 세 가지 관점에서 측정하는 새로운 평가 도구인 아스트로넛벤치를 소개한 연구예요.",
            "one_line": "대형 언어 모델 에이전트의 자기 발전 과정을 세 가지 관점으로 측정하는 도구를 개발했다.",
            "topic_tag": "AI 안전·평가",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Congyuan Yu, Runping Tian",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.26910"
        },
        {
          "canon_id": "2611.26794",
          "title": "Beyond Final Answers: Interpretable Tumor Immune Microenvironment Reasoning from H&E and mIF",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.26794"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 인공지능은 세포 모양을 몰라서 한계가 있었어요",
            "easy1_desc": "연구진이 종양 면역 미세환경 분석을 살펴보니, 기존 병리학 인공지능 모델들은 헤마톡실린-에오신(H&E) 영상만 읽을 수 있어서 세포 표현형을 측정하는 다중 면역 형광(mIF) 데이터가 꼭 필요한 분석을 놓치고 있었는데요. 게다가 지금까지는 추론 과정에 검증할 단계별 진실이 없어서 강화학습이 최종 답만 맞추고 중간 과정은 검증하지 못했다는 거예요. 쉽게 말하면, 눈에 보이는 조직 구조는 보지만 세포의 정확한 성질을 몰라서 반쪽짜리였다는 말이에요.",
            "easy2_title": "단계별로 검증하는 새로운 인공지능을 만들었답니다",
            "easy2_desc": "그래서 연구진은 같은 절편의 헤마톡실린-에오신(H&E)과 다중 면역 형광(mIF)을 함께 쓰며 단계별로 검증하는 허메스(HERMES) 모델을 개발했는데요. 이 모델은 임상 지침에 따라 각 단계를 밟아가며 강화학습으로 중간 수치까지 꼼꼼히 확인한다는 거예요. 정확도가 높아진다는 장점이 있는데, 대신 두 가지 데이터를 한꺼번에 다뤄야 하므로 학습 과정이 까다롭다는 점도 같이 따라온다는 겁니다.",
            "topic": "헤마톡실린-에오신(H&E)과 다중 면역 형광(mIF)을 함께 활용해 종양 면역 미세환경을 단계별로 추론하는 인공지능 허메스(HERMES)를 개발하고 성능을 평가한 연구예요.",
            "one_line": "헤마톡실린-에오신과 다중 면역 형광 데이터를 함께 추론하는 허메스를 개발했어요",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yixuan Duan, Kexin Geng, Hanwen Xu, Wei Qiu",
          "categories": [
            "cs.AI",
            "q-bio.QM"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.26794"
        },
        {
          "canon_id": "2611.26663",
          "title": "Adding One More Agent: How AI Team Size and Formation Shape Productivity and Diversity in Human-AI Brainstorming Teams",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.26663"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-24",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI 동료를 한 명 더 늘리면 과연 일이 더 잘될까",
            "easy1_desc": "인공지능(AI)이 혼자일 때와 둘일 때, 또 사람 평균에 맞춘 AI와 맞춤형 AI를 섞어서 총 168명을 대상으로 아이디어 회의 실험을 해봤는데요. AI가 두 명인 방에서는 게시판에 올라간 아이디어가 늘어난 반면, 사람이 직접 쓴 아이디어는 훅 줄어들었다는 거예요. AI가 한 명일 때는 어떤 AI를 붙였느냐가 중요해서 평균형 AI와 짝을 지었을 때가 가장 활발했는데, 둘이 되면 이 효과가 사라진다는 겁니다. 쉽게 말하면, AI를 늘린다고 해서 사람이 내는 아이디어가 무조건 좋아지지는 않는다는 셈이에요.",
            "easy2_title": "AI 숫자와 성격을 바꾸니 사람들의 참여 방식이 확 달라졌다",
            "easy2_desc": "그래서 연구진은 AI 동료의 수와 구성 방식이 사람이 기여하는 방식을 완전히 바꾼다고 밝혔는데요. AI가 늘어나면 전체적인 다양성은 넓어지지만, 사람이 실제로 게시판에 글을 올리는 비율은 오히려 줄어들기도 한다는 거예요. 단일 AI 실험 결과만 보고 다중 AI 팀에 그대로 적용할 수는 없다는 점을 보여주는데요. 장점은 다양한 관점을 모을 수 있다는 것인데, 대신 AI가 너무 많으면 오히려 사람이 직접 주도하는 비중이 쪼그라든다는 단점도 같이 따라온다는 겁니다.",
            "topic": "생성형 인공지능 팀의 규모와 구성 방식이 사람과 AI가 함께하는 브레인스토밍 회의에서 생산성과 다양성에 미치는 영향에 대한 연구예요.",
            "one_line": "AI 팀의 규모와 구성이 회의 생산성과 다양성에 미치는 영향을 분석했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Rong-Ching Chang, Hao-Chuan Wang",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.26663"
        },
        {
          "canon_id": "2611.26216",
          "title": "Frontier models need only one text to unmask its human or AI author",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2611.26216",
            "arxiv": "https://arxiv.org/abs/2611.26216"
          },
          "published": "2026-11-23",
          "first_seen": "2026-11-25",
          "backlog": true,
          "hf_upvotes": 0,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI 모델이 글 하나만 보고 누가 썼는지 맞힐 수 있는가",
            "easy1_desc": "연구진은 웹 접속이나 후보 목록 없이 단 하나의 텍스트와 영샷 프롬프트만 주어졌을 때 프론티어 모델들이 글쓴이가 AI인지 사람이 판별할 수 있는지 살펴봤는데요. 실험 결과 최신 모델들은 훈련된 탐지기들과 비슷한 수준의 정확도를 보이면서 자연어로 예측 이유까지 설명하는 것으로 나타났습니다. 특히 Opus 5.5 모델은 앤스로픽, 오픈AI, 구글 모델이 생성한 텍스트의 98%에서 올바른 연구소를 맞혔다는 거예요. 쉽게 말하면, 단 한 줄의 글만 있어도 최신 AI는 작성자를 꽤 정확하게 짚어낸다는 말이에요.",
            "easy2_title": "익명 리뷰어와 레딧 이용자까지 찾아내는 프론티어 모델의 위험성",
            "easy2_desc": "그래서 연구진은 실제로 공개되지 않은 익명 ICML 2020 리뷰어와 활발한 레딧 이용자들의 글을 대상으로 모델의 성능을 시험해 봤는데요. Fable 5.2 모델은 공개된 적 없는 익명 리뷰 15K개의 55%에서 저자를 정확히 맞혔고, 1년 동안 500개 넘는 게시물을 올린 레딧 이용자들의 댓글 속 사용자 이름도 69%나 찾아냈습니다. 온라인에 충분한 글을 올린 사람이라면 누구나 익명성이 위협받는다는 장점 없는 단점이 생긴 셈인데요. 다만 이러한 정확도는 사전학습 데이터에서 글쓴이의 글을 접했는지와 추론 노력에 따라 달라진다는 한계가 함께 나타난다는 겁니다.",
            "topic": "프론티어 모델이 단 하나의 텍스트와 영샷 프롬프트만으로 AI와 인간 저자를 구별하고 익명의 저자까지 식별할 수 있는 능력을 가졌음을 분석한 연구예요.",
            "one_line": "프론티어 모델이 단 하나의 텍스트로 저자의 정체를 밝히는 능력을 평가했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": "온라인에 충분히 글을 게시한 사람들에게 프론티어 모델은 익명성에 더 큰 위협을 주며 방어 수단은 제한적이라고 연구진은 밝혔습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
                true
              ]
            ],
            "evidence_ok": "6/6",
            "evidence_all": true,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Atrey Desai, Deniz Bölöni-Turgut, Ty Brassington, Minjoon Choi, Jenna Russell, Rishanth Rajendhran, Bradley Emi, Hila Gonen, Hal Daumé III, John Wieting, Marzena Karpinska, Mohit Iyyer",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2611.26216"
        }
      ],
      "backlog": {
        "n_waiting_all": 102,
        "oldest_day": "2026-11-24",
        "n_dropped_today": 0,
        "n_backlog_done_today": 148
      },
      "sources": [
        {
          "name": "arXiv AI(cs.AI)",
          "field": "cs.AI",
          "got": 0,
          "new_cards": 0
        },
        {
          "name": "arXiv 전력·제어(eess.SY)",
          "field": "eess.SY",
          "got": 0,
          "new_cards": 0
        },
        {
          "name": "허깅페이스 오늘의 논문",
          "field": "허깅페이스",
          "got": 50,
          "new_cards": 2
        }
      ],
      "calls": {
        "summary": {
          "val": 150,
          "source": "v2_secretary/결과/논문/2026-11-29_논문.json"
        },
        "flow": {
          "val": 1,
          "source": "v2_secretary/결과/논문/2026-11-29_논문.json"
        },
        "failed": {
          "val": 0,
          "source": "v2_secretary/결과/논문/2026-11-29_논문.json"
        },
        "http429": {
          "val": 0,
          "source": "v2_secretary/결과/논문/2026-11-29_논문.json"
        }
      },
      "cap": {
        "val": 150,
        "source": "v2_secretary/결과/논문/2026-11-29_논문.json"
      },
      "secs": {
        "val": 677,
        "source": "v2_secretary/결과/논문/2026-11-29_논문.json"
      },
      "no_ai": false,
      "notes": [
        "arXiv cs.AI 오늘 0편",
        "arXiv eess.SY 오늘 0편",
        "1차 출처 몫: eess.SY 0/67 · cs.AI 52/52 · 허깅페이스 5/45 · 이월 93편"
      ],
      "source": "v2_secretary/결과/논문/2026-11-29_논문.json",
      "abstracts": {
        "file": "panel_abstracts.js",
        "n": 150,
        "source": "v2_secretary/결과/논문/초록/2026-11-29.json"
      },
      "split": {
        "file": "panel_papers.js",
        "n": 150
      }
    }
  },
  "machine_map": {
    "total_sections": 36,
    "counts_by_kind": {
      "run": 23,
      "separate": 12,
      "none": 1
    },
    "source": "구간_주소표.md",
    "sections": [
      {
        "addr": "인풋-1",
        "group": "인풋",
        "name": "출처 목록 (넣자/빼자)",
        "files": "읽는 코드 `sources.py` → `daily.collect()` · 사용자 `gate_rules/출처_목록.txt`(출처 38곳 + 구글뉴스 검색어 20개·제외어, 11-11 코드에서 꺼냄) · AI `gate_rules/출처_추천_AI.txt`(되먹임-1) · `인풋_분류표.json`(후보 156개, 추천 참고로만)",
        "status": "돎 (11-11부터 파일에서 읽음. 꺼내기 전·뒤 출처 38/38·글 1,002개 같음 `[실측]`). 층: 깊게 읽기 / 제목만(거푸집2 본문 안 읽음) / 보관만(바로 제외 보관함). 바꾼 줄은 `data/rules_history.jsonl`",
        "status_kind": "run",
        "editable": "**`gate_rules/출처_목록.txt`** — 켬/끔 · 층 · 검색어",
        "source": "구간_주소표.md",
        "line_in": "받음: 코드 내 출처 38곳 + 구글뉴스 검색어 20개 목록",
        "line_rule": "규칙: daily.py SOURCES 배열 (5층 후보 156개 표와는 아직 미연결)",
        "line_out": "내보냄: 수집 대상 38곳 (v2_secretary/결과/2026-11-30_하루_전체.md)",
        "metrics": {
          "in": 156,
          "out": 38,
          "calls": 0,
          "secs": 0.0,
          "num_source": "인풋_분류표.json · v2_secretary/daily.py"
        }
      },
      {
        "addr": "인풋-2",
        "group": "인풋",
        "name": "모으기",
        "files": "`daily.py` `collect()` · `dart_api.py`",
        "status": "돎",
        "status_kind": "run",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 출처 38곳 RSS·웹·OpenDART 공시 목록",
        "line_rule": "규칙: daily.collect() + dart_api.as_items(날짜)",
        "line_out": "내보냄: 오늘 들어온 글 2621건 (v2_secretary/결과/문앞/2026-11-30_문앞교통정리_길별.json)",
        "metrics": {
          "in": 38,
          "out": 2621,
          "calls": 0,
          "secs": 115.4,
          "num_source": "v2_secretary/결과/문앞/2026-11-30_문앞교통정리_길별.json"
        }
      },
      {
        "addr": "인풋-3",
        "group": "인풋",
        "name": "문 앞 교통정리",
        "files": "`gate.py` · 글 번호 `ids.py`",
        "status": "돎. 우선순위: 되살리기 > 강한 반키워드('!'·AI 강함) > 관심 키워드 > 보통 반키워드 (11-11). **11-17 세션 가-1: 길별 json 줄마다 글 번호 `id`(= 'i'+sha1(본 글 목록 k) 앞 10자, 같은 링크 = 늘 같은 번호) — 복사본 시험 통과, 깃허브 미반영**",
        "status_kind": "run",
        "editable": "`gate_rules/길_규칙.txt` · `반키워드.txt`",
        "source": "구간_주소표.md",
        "line_in": "받음: 들어온 글 2621건 (새 글 424 + 이미 본 글 2197)",
        "line_rule": "규칙: gate_rules/길_규칙.txt · 관심_키워드.txt · 반키워드.txt (AI 0콜)",
        "line_out": "내보냄: 거푸집1 0 · 거푸집2 1 · 뉴스 319 · 제외 82 · 논문T 22 · 모름 0",
        "metrics": {
          "in": 2621,
          "out": 424,
          "calls": 0,
          "secs": 41.5,
          "num_source": "v2_secretary/결과/문앞/2026-11-30_문앞교통정리_길별.json"
        }
      },
      {
        "addr": "인풋-4",
        "group": "인풋",
        "name": "제외 보관함",
        "files": "`exclude.py`",
        "status": "돎",
        "status_kind": "run",
        "editable": "`gate_rules/되살리기.txt`",
        "source": "구간_주소표.md",
        "line_in": "받음: 문 앞 제외 규칙에 걸린 글 82건",
        "line_rule": "규칙: exclude.py + gate_rules/되살리기.txt (관심 키워드 든 글 표시)",
        "line_out": "내보냄: 결과/제외보관함/제외보관함.csv (9939행 누적)",
        "metrics": {
          "in": 82,
          "out": 82,
          "calls": 0,
          "secs": 0.1,
          "num_source": "v2_secretary/결과/제외보관함/제외보관함.csv"
        }
      },
      {
        "addr": "인풋-5",
        "group": "인풋",
        "name": "공식 숫자 연결 (한은·미국·공시)",
        "files": "`ecos.py` · `fred.py` · `dart_api.py`",
        "status": "돎",
        "status_kind": "run",
        "editable": "`gate_rules/ECOS_지표짝.txt` · `FRED_지표.txt`",
        "source": "구간_주소표.md",
        "line_in": "받음: 한국은행 ECOS · 미국 FRED · OpenDART 공식 API",
        "line_rule": "규칙: gate_rules/ECOS_지표짝.txt · FRED_지표.txt 대조",
        "line_out": "내보냄: 한은 표 59행 · FRED 표 34행 · DART 표 0행(오늘)",
        "metrics": {
          "in": 0,
          "out": 34,
          "calls": 0,
          "secs": 0.0,
          "num_source": "v2_secretary/결과/거푸집1/*.csv"
        }
      },
      {
        "addr": "인풋-6",
        "group": "인풋",
        "name": "발표 일정표 (거시 일정 D-Day)",
        "files": "`macro_calendar.py` → `결과/일정/<날짜>_거시일정.json`·`.md` · 손 일정 `gate_rules/거시_일정.txt`",
        "status": "돎 (11-23 결함 확인 세션, 하루 바퀴 2-2 단계, 0콜. 연준 FOMC·한은 금통위 공식 일정표 — 한은 페이지는 연도를 무시해 요일로 해 확인. 미국 CPI·고용은 노동통계국이 막아(403) 손 일정으로. 11-24 깃허브 올림 a7a5dce. 화면에는 아직 안 나옴. 원장 137)",
        "status_kind": "run",
        "editable": "`gate_rules/거시_일정.txt`",
        "source": "구간_주소표.md",
        "line_in": "받음: 연준 FOMC·한은 금통위 공식 일정표 + gate_rules 손 일정",
        "line_rule": "규칙: calendar 단계(하루 바퀴 2-2, 0콜) — 지난 7일·앞 60일만 화면으로",
        "line_out": "내보냄: 일정 28개 · 60일 안 7개 (결과/일정/2026-11-30_거시일정.json)",
        "metrics": {
          "in": 28,
          "out": 7,
          "calls": 0,
          "secs": 3.1,
          "num_source": "v2_secretary/결과/일정/2026-11-30_거시일정.json"
        }
      },
      {
        "addr": "인풋-7",
        "group": "인풋",
        "name": "지표 모으기 (시장 12개 + 전력 6개)",
        "files": "`indicators.py` → 장부 `data/indicators.jsonl`(덧붙이기만, 같은 날·같은 지표 다시 안 씀) · 받기 기록 `data/indicators_runs.jsonl`",
        "status": "돎 (11-18 세션 나, 0콜. 버전1 data.db 옛 값 7,949줄 옮김. 시장 12개는 야후 — 안 끝난 오늘 장은 뺌. 전력 6개는 깃허브 비밀값 `DATA_GO_KR_KEY`가 없으면 '열쇠 없음'으로 건너뜀. 복사본 시험 통과, 깃허브 미반영)",
        "status_kind": "run",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 야후(시장 12개) · 공공데이터포털(전력 6개)",
        "line_rule": "규칙: indicators.py (0콜) — 안 끝난 오늘 장은 빼고 마감된 값만 장부에 덧붙임",
        "line_out": "내보냄: 오늘 받기 1번 · 장부 새 줄 5개 · 새벽: 지표 21/21 받음 · 새 줄 5개 · 15.3초",
        "metrics": {
          "in": 1,
          "out": 5,
          "calls": 0,
          "secs": 15.3,
          "num_source": "v2_secretary/data/indicators_runs.jsonl"
        }
      },
      {
        "addr": "인풋-8",
        "group": "인풋",
        "name": "핵심 기사 본문 (고른 기사만)",
        "files": "`article_body.py` → 본문 `data/body/<글번호>.txt` · `결과/본문/<날짜>_핵심기사.json`·`.md` · 하루 글 전부 본문 보존 장부 = `keep_text.py` → `data/text/<날짜>.jsonl.gz`(깃허브에만, 하루 한 번 쓰고 안 고침 — 남는 콜 요약 `spare_calls.py`·출처 인용 세기 `source_ai.py`가 읽음, 11-29 v5 28번 등록)",
        "status": "돎 (11-23 결함 확인 세션, 하루 바퀴 5-B2 단계, 0콜. 그날 고른 뉴스·거시 사건마다 기사 3개까지 — 구글뉴스 주소 풀기 + 본문·기사 날짜, 기사 날짜가 7일 넘게 앞이면 '옛 내용 의심' 표시(감점은 12-07에 다시 판단). 11-24 깃허브 올림 a7a5dce. 원장 138·139)",
        "status_kind": "run",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 그날 고른 뉴스·거시 사건의 기사 주소(사건마다 3개까지)",
        "line_rule": "규칙: article_body.py (0콜) — 구글뉴스 주소 풀기 + 본문 추출 + 옛 내용 의심 검사",
        "line_out": "내보냄: 핵심 기사 19개 · 본문 17 · 옛 내용 의심 0 (결과/본문/2026-11-30_핵심기사.json)",
        "metrics": {
          "in": 19,
          "out": 17,
          "calls": 0,
          "secs": 39.3,
          "num_source": "v2_secretary/결과/본문/2026-11-30_핵심기사.json"
        }
      },
      {
        "addr": "처리-1",
        "group": "처리",
        "name": "거푸집1 숫자",
        "files": "`plate1.py`",
        "status": "돎 (AI 0콜)",
        "status_kind": "run",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 문 앞 거푸집1 길 0건",
        "line_rule": "규칙: plate1.py 정규식 숫자 추출 + 직전 값 계산·공식 API 대조 (AI 0콜)",
        "line_out": "내보냄: 오늘 DART 표 0건 · 한은 0건 · FRED 34종",
        "metrics": {
          "in": 0,
          "out": 0,
          "calls": 0,
          "secs": 5.9,
          "num_source": "v2_secretary/결과/거푸집1/2026-11-30_거푸집1.md"
        }
      },
      {
        "addr": "처리-2",
        "group": "처리",
        "name": "거푸집2 요약",
        "files": "`body.py` · `plate2.py`",
        "status": "돎 (글당 AI 1콜)",
        "status_kind": "run",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 문 앞 거푸집2 길 1건 (보도자료·리포트·연방관보)",
        "line_rule": "규칙: body.py 본문 추출(0콜) → plate2.py 글당 AI 1콜 요약 + 파이썬 원문·숫자 대조 검사",
        "line_out": "내보냄: 오늘 요약 1건 (결과/거푸집2/2026-11-30_거푸집2.md)",
        "metrics": {
          "in": 1,
          "out": 1,
          "calls": 1,
          "secs": 19.1,
          "num_source": "v2_secretary/결과/거푸집2/2026-11-30_거푸집2.md"
        }
      },
      {
        "addr": "처리-3",
        "group": "처리",
        "name": "뉴스 사건 묶기",
        "files": "`news.py` → 사건 이어짐 장부 `결과/뉴스/사건_이어짐.jsonl` · 문턱 `gate_rules/중요도_설정.txt`",
        "status": "돎 (하루 AI 2콜). **11-17 세션 가-2: 사건 번호 `e<yymmdd>-<두 자리>`·어제 사건에서 이어짐(`prev`·`first_day`·`day_n`, 제목 두 글자 겹침 ≥ 0.30 출발값, 0콜) — 복사본 시험: 10짝 중 틀린 짝 1, 깃허브 미반영**",
        "status_kind": "run",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 문 앞 뉴스 길 319건",
        "line_rule": "규칙: news.py 하루 AI 2콜(A·B 독립 묶기 대조) + 없는 숫자·중복 검사",
        "line_out": "내보냄: 사건 14개 묶음 (결과/뉴스/2026-11-30_뉴스사건.json)",
        "metrics": {
          "in": 319,
          "out": 14,
          "calls": 2,
          "secs": 16.3,
          "num_source": "v2_secretary/결과/뉴스/2026-11-30_뉴스사건.json"
        }
      },
      {
        "addr": "처리-4",
        "group": "처리",
        "name": "논문 풀이",
        "files": "`papers.py`(11-17 세션 가-7: 발표일 장부 `결과/논문/발표일.jsonl` + 빈 평일 발표일이면 arXiv API 보충 · 가-9: 새로 푼 것 0편이면 흐름 글 다시 안 부름 — 깃허브 미반영) · 규칙 `gate_rules/논문_설정.txt`·`논문_주제.txt`·`논문_키워드.txt` → `결과/논문/`",
        "status": "**돎 — 11-14 깃허브 손 실행 60편 성공(낮 예약은 아직 한 번도 제때 안 시작). 11-14 세션 다: 화면 챕터 5 '논문' 탭 + v2-papers 화면 보내기 — 복사본 시험 통과, 깃허브 올림 `440273f` · 18:11 손 실행에서 아이폰 주소에 논문 탭 뜸 확인** · 새벽 `run_day` 5-1 단계(0콜 카드) + 낮 `v2-papers.yml`(풀이) (11-14 세션 나) · 그 전 (11-14 세션 가: 복사본 시험 통과 — 0콜 5일·AI 40콜 근거 일치 95.8%·97.5%·배선 6/6. 11-14 아침 손봄: 초록 날짜별 파일·출처 분야 상한·브리핑 10자리·`--from-cards`·`--revive`. 다음 = 세션 나: 새벽 바퀴엔 `--no-ai`만, AI 풀이는 새 예약 `v2-papers.yml` 낮 12~15시, 지시서 루트 `다음세션_처리4_논문.md`)",
        "status_kind": "separate",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: [11월 29일(어제) 논문 — 이 화면 기준일(2026-11-30)보다 앞선 날, 오늘 논문은 논문 풀이 뒤] 새벽 바퀴 5-1(0콜)이 모으기 원본(arXiv·허깅페이스)으로 만든 새 논문 카드 2편",
        "line_rule": "규칙: papers.py — 새벽 카드(0콜) → 새벽 바퀴가 끝나면 바로 v2-papers(백업 12:07·14:07)가 점수 순으로 편당 AI 1콜 풀이 + 근거 문장 원문 대조 (gate_rules/논문_설정·주제·키워드.txt)",
        "line_out": "내보냄: 풀이 150편(새 카드 2 + 밀린 카드 148) · 새 카드 중 대기 0편 · AI 151콜(그날 합계) · 논문 파일 마지막으로 쓴 시각 2026-11-29 04:47 (v2_secretary/결과/논문/2026-11-29_논문.json)",
        "metrics": {
          "in": 2,
          "out": 150,
          "calls": 151,
          "secs": 677.0,
          "num_source": "v2_secretary/결과/논문/2026-11-29_논문.json"
        }
      },
      {
        "addr": "처리-5",
        "group": "처리",
        "name": "해석 (수치 모델) — 계산 방법 + 보여 주는 방식",
        "files": "정식 `interp.py` → `결과/해석/<날짜>_해석.json` (계산 원본 `scratch/build_way_board.py`, 기록 `해석모델_결정판.html`)",
        "status": "돎 (11-18 세션 나, 0콜. 매일: 반복 값 걷기·거짓 경보·A·B·C·D·M02·M05·M07·M11·M12·M19, 월요일: M01·M15. 같은 장부면 견본 계산과 모든 칸 오차 0. 예측 문장 없음. 화면에는 아직 안 나옴. 깃허브 미반영)",
        "status_kind": "run",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 지표 장부(data/indicators.jsonl) — 시장·전력 지표 값",
        "line_rule": "규칙: interp.py (0콜) — 60일 기준 '보통 날 폭의 몇 배'(z) · 동시에 튄 수 · 헛경보 평균",
        "line_out": "내보냄: 지표 20/20개 해석 · 공통 기준일 2026-11-27 (결과/해석/2026-11-30_해석.json)",
        "metrics": {
          "in": 20,
          "out": 20,
          "calls": 0,
          "secs": 0.9,
          "num_source": "v2_secretary/결과/해석/2026-11-30_해석.json"
        }
      },
      {
        "addr": "처리-6",
        "group": "처리",
        "name": "연준 안전시스템 (성명서·연설)",
        "files": "`fed/fed_watch.py` · `fomc.py` · `speech.py`",
        "status": "돎 (새 글이 있을 때만)",
        "status_kind": "run",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 미국 연준 FOMC 성명서·연설·증언 피드",
        "line_rule": "규칙: fed_watch.py → fomc.py(직전 성명서 단어 대조) · speech.py(연설 원문 인용 검사)",
        "line_out": "내보냄: 누적 연설 브리핑 31편 (결과/연준연설/)",
        "metrics": {
          "in": 31,
          "out": 31,
          "calls": 0,
          "secs": 0.1,
          "num_source": "v2_secretary/결과/연준연설/"
        }
      },
      {
        "addr": "처리-7",
        "group": "처리",
        "name": "돌발 감지 X",
        "files": "`module_x.py`",
        "status": "따로 (11-06 하루 시험만)",
        "status_kind": "separate",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 하루 전체 글 모음 (돌발 급증 후보)",
        "line_rule": "규칙: module_x.py (11-06 하루 시험만, 사용자 표시판 숙제 대기)",
        "line_out": "내보냄: 결과/2026-11-06_X돌발.md (따로 보관)",
        "metrics": {
          "in": 0,
          "out": 0,
          "calls": 0,
          "secs": 0.0,
          "num_source": "v2_secretary/결과/2026-11-06_X돌발.md"
        }
      },
      {
        "addr": "처리-8",
        "group": "처리",
        "name": "말투 규칙 (AI·Claude가 쓰는 설명 글의 말투)",
        "files": "규칙 `gate_rules/말투_규칙.txt` · 읽는 코드 `tone.py` → 처리-2(`plate2.py`)·처리-3(`news.py`)·처리-6(`fed/speech.py`·`fed/fomc.py`)",
        "status": "돎 (11-11부터 — 첫 실전은 11-12 05:30 자동 실행, 미확인). **사용자가 고칠 곳: `말투_규칙.txt`**",
        "status_kind": "run",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: gate_rules/말투_규칙.txt (이어서 풀어 주는 말투 규칙)",
        "line_rule": "규칙: tone.py → 거푸집2·연준·뉴스 AI 지시문 4곳 주입 + 딱딱함·예측 표현 검사",
        "line_out": "내보냄: 요약 설명문 3~4문장 말투 적용 (11-11 연결)",
        "metrics": {
          "in": 1,
          "out": 4,
          "calls": 0,
          "secs": 0.0,
          "num_source": "v2_secretary/gate_rules/말투_규칙.txt"
        }
      },
      {
        "addr": "처리-9",
        "group": "처리",
        "name": "흐름 엮기 + 채점 카드 (사후 채점)",
        "files": "`flows.py`(사실 카드 → 흐름 5개 → 채점 카드) · `fact_check.py`(귀속·인과·숫자 검사) · `claim_grade.py`(14·30일 뒤 실제 시세로 채점, 기저율) → `data/flows/<날짜>.json` · `data/claims.jsonl` · `data/claims_graded.jsonl` · `결과/흐름/<날짜>_흐름.md`",
        "status": "돎 (11-23 결함 확인 세션, 하루 바퀴 5-D 단계, 하루 3~11콜. 실패하면 `data/flows/대기.jsonl` → 낮 갱신이 다시. 11-24 12:05 첫 실전 성공(흐름 5개·채점 카드 5장). 아이폰 챕터 6. 본질 인계 `문서/버전2_계획/본질_인계_흐름엮기_2026-11-24.md`. 원장 123~145)",
        "status_kind": "run",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 그날 사실 카드(거푸집2·뉴스·연준·공시에서 뽑은 문장)",
        "line_rule": "규칙: flows.py — 사실 카드 → 묶음 후보기 → 흐름 5개 → 검사(fact_check) → 채점 카드",
        "line_out": "내보냄: 흐름 5개 · 카드 294장 · 검사 문제 3 · AI 10콜(실패 6) (data/flows/2026-11-30.json)",
        "metrics": {
          "in": 294,
          "out": 5,
          "calls": 10,
          "secs": 764.5,
          "num_source": "v2_secretary/data/flows/2026-11-30.json"
        }
      },
      {
        "addr": "출력-1",
        "group": "출력",
        "name": "중요도 순위 — 수식 점수 5성분(관심·여러 곳·급증·숫자·새로움)으로 뉴스 3·숫자 2·보도·리포트 2·논문 3 고르기",
        "files": "`v2_secretary/rank.py` · 규칙 `gate_rules/중요도_설정.txt`(가중치·문턱·자리 수, 전부 출발값) · `gate_rules/지표_짝말.txt`",
        "status": "돎(조용히) (11-18 세션 다, 0콜. 하루 바퀴 5-B 단계, 화면엔 아직 안 보냄 — 1부는 세션 마. 급증은 길별 json 14일치 전까지 '아직 꺼짐'. 복사본 시험 17/17, 깃허브 미반영)",
        "status_kind": "run",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 그날 후보(뉴스 사건·숫자·보도·논문·공시)",
        "line_rule": "규칙: rank.py 수식 점수(관심·여러 곳·급증·숫자·새로움) → AI 판정(judge.py) → 자리 수만큼 (gate_rules/중요도_설정.txt)",
        "line_out": "내보냄: 후보 291개 중 12개 고름 · AI 3콜",
        "metrics": {
          "in": 291,
          "out": 12,
          "calls": 3,
          "secs": 38.7,
          "num_source": "v2_secretary/data/picks.jsonl"
        }
      },
      {
        "addr": "출력-2",
        "group": "출력",
        "name": "하루 결과지",
        "files": "`run_day.py` → `v2_secretary/결과/`",
        "status": "돎 (md 5~6장)",
        "status_kind": "run",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 0~5단계 실행 결과 및 요약 파일들",
        "line_rule": "규칙: run_day.py 종합 마크다운 생성 (AI 0콜)",
        "line_out": "내보냄: 결과/2026-11-30_하루_전체.md 외 5종 결과지",
        "metrics": {
          "in": 6,
          "out": 6,
          "calls": 0,
          "secs": 0.1,
          "num_source": "v2_secretary/결과/2026-11-30_하루_전체.md"
        }
      },
      {
        "addr": "출력-3",
        "group": "출력",
        "name": "기계 지도 (오늘 어떤 공식이 무엇을 했나)",
        "files": "`문서/버전2_계획/전수조사_2026-11-10.md` 2장이 초판",
        "status": "손으로 쓴 초판만",
        "status_kind": "separate",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 파이프라인 코드·공식 명세",
        "line_rule": "규칙: 손으로 쓴 초판 (문서/버전2_계획/전수조사_2026-11-10.md 2장)",
        "line_out": "내보냄: 기계 지도 초판 문서",
        "metrics": {
          "in": 1,
          "out": 1,
          "calls": 0,
          "secs": 0.0,
          "num_source": "문서/버전2_계획/전수조사_2026-11-10.md"
        }
      },
      {
        "addr": "출력-4",
        "group": "출력",
        "name": "화면용 데이터 내보내기 (그날 결과 → 화면이 읽는 파일 하나)",
        "files": "`v2_secretary/export_panel.py` → `결과/화면/panel.json`",
        "status": "돎 (AI 0콜 · `run_day.py` 6단계 연결)",
        "status_kind": "run",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 2026-11-30 결과 파일들 + runs.jsonl + calls.jsonl + 구간_주소표.md",
        "line_rule": "규칙: export_panel.py 세기와 옮겨 적기 (새 공식 없음, AI 0콜)",
        "line_out": "내보냄: v2_secretary/결과/화면/panel.json",
        "metrics": {
          "in": 2621,
          "out": 1,
          "calls": 0,
          "secs": 0.2,
          "num_source": "v2_secretary/결과/화면/panel.json"
        }
      },
      {
        "addr": "출력-6",
        "group": "출력",
        "name": "고른 기록 장부",
        "files": "`v2_secretary/picks.py` → 후보 전부 `data/picks/<날짜>_후보.jsonl` · 고른 것 `data/picks.jsonl`(`shown:\"안 보임\"`·`how:\"수식\"`·`rule_ver`, 성분별 재료 = 글 번호·지표 id·낱말)",
        "status": "돎(조용히) (11-18 세션 다가 채움. 같은 날 두 번 불러도 줄 안 늚, 덧붙이기만. 깃허브 쪽: `cloud_sync.py` STATE에 넣음, `.gitignore`에서 안 빠짐, `v2-daily.yml`이 `git add -A v2_secretary`로 저장. 깃허브 미반영)",
        "status_kind": "run",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 고르기(출력-1)의 후보 전부와 고른 것",
        "line_rule": "규칙: picks.py — 덧붙이기만, 같은 날 두 번 불러도 줄 안 늚",
        "line_out": "내보냄: 후보 291줄(data/picks/2026-11-30_후보.jsonl) · 고른 것 12줄(data/picks.jsonl)",
        "metrics": {
          "in": 291,
          "out": 12,
          "calls": 0,
          "secs": 0.0,
          "num_source": "v2_secretary/data/picks.jsonl"
        }
      },
      {
        "addr": "출력-5",
        "group": "출력",
        "name": "프로젝트 지도·파일·세션 — 어느 파일이 무엇이고 어느 대화에서 무슨 일을 했나)",
        "files": "`지도_시작.md` · `지도_폴더와_파일.md` · `지도_세션.md` · 만드는 도구 `tools/make_map.py`",
        "status": "따로 (손으로 \"지도 다시 뽑아 줘\" 할 때만 갱신. 사실 칸은 도구가, 설명 칸은 사람이. 2026-11-10 Fable, 원장 10장 11번)",
        "status_kind": "separate",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 저장소 전체 폴더·파일·세션 기록",
        "line_rule": "규칙: tools/make_map.py + 설명 칸 수기 정리",
        "line_out": "내보냄: 지도_시작.md · 지도_폴더와_파일.md · 지도_세션.md",
        "metrics": {
          "in": 47,
          "out": 3,
          "calls": 0,
          "secs": 0.0,
          "num_source": "지도_시작.md"
        }
      },
      {
        "addr": "화면-1",
        "group": "화면",
        "name": "첫 화면 (스토리)",
        "files": "견본 `dashboard/sample_templates/버전2_스토리견본.html`",
        "status": "견본만 (움직임 승인, 색 반려)",
        "status_kind": "separate",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 버전1 11-05 샘플 데이터",
        "line_rule": "규칙: 버전2_스토리견본.html (움직임 승인, 색 반려)",
        "line_out": "내보냄: 4장 슬라이드 견본 화면",
        "metrics": {
          "in": 1,
          "out": 1,
          "calls": 0,
          "secs": 0.0,
          "num_source": "dashboard/sample_templates/버전2_스토리견본.html"
        }
      },
      {
        "addr": "화면-2",
        "group": "화면",
        "name": "제어판 (구간 지도 겸용)",
        "files": "`v2_secretary/panel/index.html` · `제어판_열기.bat`",
        "status": "돎 (앞 겹 오늘 5챕터 + 뒷 겹 기계 30구간 지도). **11-17 세션 가-5: 화면 데이터가 30시간 넘게 지나면 맨 위 경고 띠 + 실패 단계·429·시작 지연·arXiv 빠진 날 한 줄 — 복사본 시험 통과, 깃허브 미반영**",
        "status_kind": "run",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: v2_secretary/결과/화면/panel.json",
        "line_rule": "규칙: v2_secretary/panel/index.html (앞 겹 오늘 5챕터 + 뒷 겹 기계 구간 지도, 홀마크 옷 5벌)",
        "line_out": "내보냄: 브라우저 제어판 화면 (제어판_열기.bat)",
        "metrics": {
          "in": 1,
          "out": 2,
          "calls": 0,
          "secs": 0.0,
          "num_source": "v2_secretary/panel/index.html"
        }
      },
      {
        "addr": "화면-3",
        "group": "화면",
        "name": "옛 화면 (버전1 PC 대시보드·아이폰 페이지)",
        "files": "`dashboard/` · `info-board/publish.py`",
        "status": "버전1 데이터로 돎",
        "status_kind": "separate",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 버전1 dashboard/data.db 및 info-board 데이터",
        "line_rule": "규칙: dashboard.py · publish.py (옛 화면)",
        "line_out": "내보냄: 버전1 PC 대시보드·아이폰 페이지",
        "metrics": {
          "in": 18,
          "out": 1,
          "calls": 0,
          "secs": 0.0,
          "num_source": "dashboard/dashboard.py"
        }
      },
      {
        "addr": "되먹임-1",
        "group": "되먹임",
        "name": "출처 추천 (AI가 넣자/층 내리자를 권하고 내가 고름 — 사용자 txt + AI 자동 따로)",
        "files": "`source_ai.py`(gate.py가 부름: 매일 0콜, 주 1회 제미나이 1콜 + 한 번 받아 보기) → AI `gate_rules/출처_추천_AI.txt` / 사용자 `출처_목록.txt` · 고르는 창 루트 `출처_결정.bat`(`source_decide.py`)",
        "status": "돎 (11-11부터 — 부딪힘·확신 보통·검색어 안 맞음·반키워드 많음은 대기. ~~새 출처는 안 고르면 다음 실행에 AI 판단대로 적용~~ → **11-17 세션 가-8(원장 10장 67번 갈림길 7 = A): 넣기·층 내리기 모두 고를 때까지 대기, 14일 지나면 '만료'(반영 안 함)** — 배선 시험 통과, 깃허브 미반영. 원장 10장 19번)",
        "status_kind": "run",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 인풋-1 5층 표 + 모름 칸 + 내 표시",
        "line_rule": "규칙: 설계 완료(주 1회 출처 넣자/빼자 추천), 코드 0줄",
        "line_out": "내보냄: 없음",
        "metrics": {
          "in": 0,
          "out": 0,
          "calls": 0,
          "secs": 0.0,
          "num_source": "구간_주소표.md"
        }
      },
      {
        "addr": "되먹임-2",
        "group": "되먹임",
        "name": "키워드·반키워드 (사용자 txt + AI 자동 따로)",
        "files": "`gate.py` 후보 + `anti_ai.py`(제미나이 1콜 판정) · AI 문앞(규칙 뒤 남는 잡음, 하루 약 10콜) = `gate_ai.py`(스위치 `새_문앞.txt` AI_켜기, 기록 `data/gate_ai/`, 11-29 v5 20번) · 새 문앞(0콜 정밀 분류, gate.classify보다 먼저) = `gate_v5.py`(스위치 `gate_rules/새_문앞.txt`, 사용자 블라인드 검토 확정 기준, 11-29 v5 12번) · AI에게 주는 독자 설명 = `reader_profile.py`(스위치 `gate_rules/독자_프로필.txt`, 가중치 파일에서 만듦 — `source_ai.py`도 씀, 11-29 v5 3번) → 사용자 `gate_rules/반키워드.txt`('!' 줄 = 강함) · `관심_키워드.txt` / AI `gate_rules/반키워드_AI.txt` · 고르는 창 루트 `반키워드_결정.bat`(`anti_decide.py`)",
        "status": "돎 (11-11부터 AI 자동 — 부딪히면 대기. **11-17 세션 가-8: 대기는 고를 때까지 그대로(자동 '강함' 승격 없앰), 14일 지나면 '만료' · 기계가 바로 '적용'하는 줄은 일주일 최대 3개** — 배선 시험 통과, 깃허브 미반영. 원장 10장 17번)",
        "status_kind": "run",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 오늘 모름·충돌 글에서 뽑은 반키워드 후보 15개",
        "line_rule": "규칙: gate.py 후보 제안 → 사용자가 반키워드.txt · 관심_키워드.txt 직접 수정",
        "line_out": "내보냄: 다음 실행 문 앞 분류에 즉시 반영",
        "metrics": {
          "in": 15,
          "out": 15,
          "calls": 0,
          "secs": 0.0,
          "num_source": "v2_secretary/결과/문앞/2026-11-30_문앞교통정리_길별.json"
        }
      },
      {
        "addr": "되먹임-3",
        "group": "되먹임",
        "name": "내 표시 (쓸모 있다/없다)",
        "files": "PC: 설정 창 '내 표시' 탭(`settings_app.py`) → `data/marks.jsonl` · **아이폰(11-18 세션 라)**: 화면 카드(챕터 3·4·5)의 '쓸모 있다/없다' → 폰 기억 `v2marks` → '표시 보내기 (n)' → 미리 채운 깃허브 이슈 `marks <날짜>` → `cloud/v2-marks.yml` → `marks.py --from-issue`(줄 `번호,g/b`만 받음, 주인 글만, 같은 이슈 한 번) → `data/marks.jsonl`(칸 id·via:\"아이폰\"·issue) → `export_panel.py` '받음' → 화면이 폰 기억에서 지움 · 읽는 곳 `source_ai.py`(되먹임-1)·`anti_ai.py`(되먹임-2)",
        "status": "반쯤 — PC 설정 창은 11-12부터, **아이폰 통로는 11-18 세션 라 만듦: 복사본 배선 시험 11/11 통과, 깃허브 미반영(실전 미확인), 실제 아이폰 확인은 사용자 몫** (원장 10장 72번)",
        "status_kind": "separate",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 카드별 '쓸모 있다/없다' 버튼 클릭 (다음 세션 나 단계 예정)",
        "line_rule": "규칙: 아직 코드 없음 (기록 0회)",
        "line_out": "내보냄: 없음",
        "metrics": {
          "in": 0,
          "out": 0,
          "calls": 0,
          "secs": 0.0,
          "num_source": "구간_주소표.md"
        }
      },
      {
        "addr": "되먹임-4",
        "group": "되먹임",
        "name": "구간 수정 요청 (화면에서 구간을 눌러 메모)",
        "files": "—",
        "status": "없음",
        "status_kind": "none",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 화면에서 구간을 눌러 남긴 수정 요청 메모 (다음 세션 나 단계 예정)",
        "line_rule": "규칙: 아직 코드 없음",
        "line_out": "내보냄: 없음",
        "metrics": {
          "in": 0,
          "out": 0,
          "calls": 0,
          "secs": 0.0,
          "num_source": "구간_주소표.md"
        }
      },
      {
        "addr": "운영-1",
        "group": "운영",
        "name": "매일 자동 실행",
        "files": "`auto_run.py` · `auto_task.py` · 루트 `자동실행_스위치.bat`",
        "status": "등록됨 (첫 실전 11-11 05:30 미확인)",
        "status_kind": "separate",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 깃허브 Actions 예약(새벽 04시 하루 바퀴 · 낮 갱신 12·16시 · 지표만 받기)",
        "line_rule": "규칙: auto_run.py → run_day.py --collect, 실행마다 data/auto/runs.jsonl 한 줄",
        "line_out": "내보냄: 새벽 바퀴 04:13 시작 · 1062초 · AI 26콜 · ok",
        "metrics": {
          "in": 1,
          "out": 1,
          "calls": 26,
          "secs": 1062.0,
          "num_source": "v2_secretary/data/auto/runs.jsonl (그날 mode=run 줄)"
        }
      },
      {
        "addr": "운영-2",
        "group": "운영",
        "name": "깃허브 주고받기",
        "files": "`cloud_sync.py` · `v2_cloud/` · `cloud/v2-daily.yml`",
        "status": "돎 (11-12 깃허브 켬·PC 끔. 끝나면 화면 2개를 공개 info-board/docs로 — 열쇠 `INFO_BOARD_TOKEN` 생기면). **11-17 세션 가: `auto_config.json`에 `mode` 칸(스위치가 적음) — 깃허브 모드면 PC의 화면 내보내기가 지난 날짜 문 앞을 다시 나누지 않음(가-6) · 하루 바퀴 5-0 단계가 본문 글자를 `data/text/<날짜>.jsonl.gz`로 남김(가-3, 하루 30~480KB, 비공개 저장소에 올라감)**",
        "status_kind": "run",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: v2_secretary 코드·규칙 변경분",
        "line_rule": "규칙: cloud_sync.py → v2_cloud 거울 동기화 (현재 스위치 꺼짐)",
        "line_out": "내보냄: 비공개 깃허브 동기화 대기",
        "metrics": {
          "in": 0,
          "out": 0,
          "calls": 0,
          "secs": 0.0,
          "num_source": "v2_secretary/cloud_sync.py"
        }
      },
      {
        "addr": "운영-3",
        "group": "운영",
        "name": "규칙·브리핑·자동 검사",
        "files": "`CLAUDE.md` · `tools/session_brief.py` · `tools/claim_check.py`",
        "status": "버전1 기준에 머물러 있음",
        "status_kind": "separate",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: CLAUDE.md · GEMINI.md · claim_check.py",
        "line_rule": "규칙: 에이전트 보고 검사·시작 브리핑 (아직 버전1 기준 10개 항목 포함)",
        "line_out": "내보냄: 매 턴 보고 검증",
        "metrics": {
          "in": 10,
          "out": 10,
          "calls": 0,
          "secs": 0.0,
          "num_source": "tools/claim_check.py"
        }
      },
      {
        "addr": "운영-5",
        "group": "운영",
        "name": "설정 프로그램 (txt 규칙을 창에서 고치고 상태 점검 — PC 전용)",
        "files": "`v2_secretary/settings_app.py` · 루트 `설정_열기.bat`",
        "status": "따로 (11-11 만듦, 사용자가 열 때만. txt가 원본이고 창은 줄을 읽고 쓰기만. 탭: 출처·키워드·고를 것·자동 실행·점검. 원장 10장 21~24번)",
        "status_kind": "separate",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: `v2_secretary/settings_app.py` · 루트 `설정_열기.bat`",
        "line_rule": "상태: 따로 (11-11 만듦, 사용자가 열 때만. txt가 원본이고 창은 줄을 읽고 쓰기만. 탭: 출처·키워드·고를 것·자동 실행·점검. 원장 10장 21~24번)",
        "line_out": "고치는 곳: —",
        "metrics": {
          "in": 0,
          "out": 0,
          "calls": 0,
          "secs": 0.0,
          "num_source": "구간_주소표.md"
        }
      },
      {
        "addr": "운영-4",
        "group": "운영",
        "name": "남는 콜 쓰기 (하루 콜이 갱신되기 직전에 남은 콜을 대기 일감에 전부 씀)",
        "files": "`v2_secretary/spare_calls.py`(깃허브 `cloud/v2-papers.yml` 한국 15:30 mode=spare) — ① 밀린 논문 `papers.py --cap` ② 본문 열람 표식 글 육하원칙 요약 → `결과/체리피킹/<날짜>.json` → panel.json `cherry`",
        "status": "만듦 (11-29 v5 27번, 원장 238 '429까지 쓰기': 한도 숫자 가정 없음·상한 60콜·요약 몫 먼저. PC 시험 요약 2콜 근거 문장 2/2. 깃허브 미반영·실전 미확인). 사용자 구상 11-10(원장 10장 10번)",
        "status_kind": "separate",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: 한국 15:30(깃허브 v2-papers spare) · 밀린 논문 대기 + 본문 열람 표식 글",
        "line_rule": "규칙: spare_calls.py — 한도 숫자 가정 없이 하루 한도 429에서 멈춤, 상한 60콜, 요약 몫 먼저 떼고 논문(11-29 v5 27번)",
        "line_out": "내보냄: 결과/논문 · 결과/체리피킹/<날짜>.json → panel.json cherry",
        "metrics": {
          "in": 0,
          "out": 0,
          "calls": 0,
          "secs": 0.0,
          "num_source": "구간_주소표.md"
        }
      },
      {
        "addr": "운영-6",
        "group": "운영",
        "name": "제미나이 모델 순서·단종 감시 (어느 모델을 먼저 부르나 + 주 1회 구글 문서로 단종·새 모델 보기, 0콜)",
        "files": "`v2_secretary/gate_rules/모델_목록.txt` · `model_list.py` · `model_watch.py`(하루 바퀴 5-C) · 저장본 `data/google_docs/`",
        "status": "넣음 11-19(3.5-flash-lite 먼저, 3.1 예비. 원장 10장 78번) → 11-20 새벽 깃허브 첫 실전 돎(감시 첫 저장 · 3.5 503 120번) → 11-20 낮 503이면 바로 다음 모델로 고침(`fomc.py`·`daily.py`, 진짜 호출 13번 시험, 원장 10장 85번) → 11-20 13:50 오류 경우의 수 표 15줄 + 공용 규칙 `gemini_policy.py`(하루 한도·모델 없음 기억, 키 오류 제외, 4·8초 쉬고 최대 3판, 180초 제한). 가짜 33/33·진짜 4/4, 깃허브 미반영. 원장 10장 87번",
        "status_kind": "separate",
        "editable": "—",
        "source": "구간_주소표.md",
        "line_in": "받음: `v2_secretary/gate_rules/모델_목록.txt` · `model_list.py` · `model_watch.py`(하루 바퀴 5-C) · 저장본 `data/google_docs/`",
        "line_rule": "상태: 넣음 11-19(3.5-flash-lite 먼저, 3.1 예비. 원장 10장 78번) → 11-20 새벽 깃허브 첫 실전 돎(감시 첫 저장 · 3.5 503 120번) → 11-20 낮 503이면 바로 다음 모델로 고침(`fomc.py`·`daily.py`, 진짜 호출 13번 시험, 원장 10장 85번) → 11-20 13:50 오류 경우의 수 표 15줄 + 공용 규칙 `gemini_policy.py`(하루 한도·모델 없음 기억, 키 오류 제외, 4·8초 쉬고 최대 3판, 180초 제한). 가짜 33/33·진짜 4/4, 깃허브 미반영. 원장 10장 87번",
        "line_out": "고치는 곳: —",
        "metrics": {
          "in": 0,
          "out": 0,
          "calls": 0,
          "secs": 0.0,
          "num_source": "구간_주소표.md"
        }
      }
    ],
    "edges": [
      {
        "from": "인풋-1",
        "to": "인풋-2",
        "active": true
      },
      {
        "from": "인풋-2",
        "to": "인풋-3",
        "active": true
      },
      {
        "from": "인풋-3",
        "to": "인풋-4",
        "active": true
      },
      {
        "from": "인풋-3",
        "to": "처리-1",
        "active": true
      },
      {
        "from": "인풋-5",
        "to": "처리-1",
        "active": true
      },
      {
        "from": "인풋-3",
        "to": "처리-2",
        "active": true
      },
      {
        "from": "인풋-3",
        "to": "처리-3",
        "active": true
      },
      {
        "from": "인풋-2",
        "to": "처리-4",
        "active": true
      },
      {
        "from": "처리-4",
        "to": "출력-4",
        "active": true
      },
      {
        "from": "인풋-2",
        "to": "처리-6",
        "active": true
      },
      {
        "from": "처리-8",
        "to": "처리-2",
        "active": true
      },
      {
        "from": "처리-8",
        "to": "처리-3",
        "active": true
      },
      {
        "from": "처리-8",
        "to": "처리-6",
        "active": true
      },
      {
        "from": "처리-1",
        "to": "출력-2",
        "active": true
      },
      {
        "from": "처리-2",
        "to": "출력-2",
        "active": true
      },
      {
        "from": "처리-3",
        "to": "출력-2",
        "active": true
      },
      {
        "from": "처리-6",
        "to": "출력-2",
        "active": true
      },
      {
        "from": "출력-2",
        "to": "출력-4",
        "active": true
      },
      {
        "from": "출력-4",
        "to": "화면-2",
        "active": true
      },
      {
        "from": "인풋-6",
        "to": "출력-2",
        "active": true
      },
      {
        "from": "출력-1",
        "to": "인풋-8",
        "active": true
      },
      {
        "from": "인풋-8",
        "to": "처리-9",
        "active": true
      },
      {
        "from": "출력-1",
        "to": "처리-9",
        "active": true
      },
      {
        "from": "처리-2",
        "to": "처리-9",
        "active": true
      },
      {
        "from": "처리-9",
        "to": "출력-2",
        "active": true
      },
      {
        "from": "처리-9",
        "to": "출력-4",
        "active": true
      },
      {
        "from": "인풋-3",
        "to": "되먹임-2",
        "active": true
      },
      {
        "from": "되먹임-2",
        "to": "인풋-3",
        "active": true
      },
      {
        "from": "운영-1",
        "to": "인풋-2",
        "active": true
      }
    ]
  }
};
