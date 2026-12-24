// 자동 생성 파일 (v2_secretary/export_panel.py) — 직접 수정하지 마세요.
window.PANEL_DATA = {
  "schema_version": "2.1.0-panel-v1",
  "day": "2026-12-25",
  "generated_at": "2026-12-25 04:25:49",
  "made_iso": "2026-12-25T04:25:49+09:00",
  "freshness": {
    "lines": [
      "모델 감시: ⚠ 우리 모델(gemini-3.1-flash-lite, gemini-3.5-flash-lite) 줄 17개 바뀜/있음 · 새 모델 이름 gemini-4-deprecated-models, gemini-decision-2, gemini-helium, gemini-live-1, gemini-live-duplex-1 · 단종·전환 말 든 줄 676개 (2026-12-21 확인 — 결과지 아래쪽)"
    ],
    "pc_locked": "",
    "source": "v2_secretary/data/auto/runs.jsonl"
  },
  "refresh": {},
  "flows": {
    "day": "2026-12-25",
    "same_day": true,
    "model": "gemini-3.6-flash",
    "secs": 80.1,
    "problems": [],
    "n_cards": 343,
    "flows": [
      {
        "title": "미국 고금리 장기화 우려와 긴축 기조 지속",
        "steps": [
          {
            "kind": "팩트",
            "text": "미국 국채 10년물 금리가 이틀째 5%를 상회하며 연준 금리 5% 확률이 33%로 8%p 상승했다.",
            "refs": [
              {
                "day": "2026-12-22",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "미국 국채 10년물 금리가 이틀째 5%를 상회하며 연준 금리 5% 확률이 33%로 8%p 상승했다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "복수 보도에 따르면 미국 11월 PCE가 월간 0.1%, 연율 3.8% 상승하여 예상을 웃돌았다.",
            "refs": [
              {
                "day": "2026-12-23",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "미국 11월 PCE 월간 0.1%, 연율로 3.8% 상승하여 예상을 웃돌았다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "복수 보도에 따르면 월가는 연준의 1월과 3월 연속 금리 인상을 예상했다.",
            "refs": [
              {
                "day": "2026-12-23",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "물가 상승세가 둔화해도 긴축이 이어질 전망이며 월가는 연준의 1월과 3월 연속 금리 인상을 예상했다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "한국은행은 2026년 12월 금융안정보고서를 통해 금융시스템의 현재 안정 상황을 평가하고 리스크 요인을 점검했다.",
            "refs": [
              {
                "day": "2026-12-23",
                "kind": "보도자료",
                "grade": "공식",
                "fact": "한국은행은 2026년 12월 금융안정보고서를 통해 금융시스템의 현재 안정 상황을 평가하고 리스크 요인을 점검했다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "트럼프는 미국 최대 문제는 중국이 아니라 연준이라고 밝혔다.",
            "refs": [
              {
                "day": "2026-12-24",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "트럼프 美 최대 문제는 중국이 아니라 연준"
              }
            ]
          },
          {
            "kind": "추정·연결",
            "text": "물가 지표 상승과 연준의 긴축 기조 유지 전망이 이어지는 가운데 시장 금리 고공행진이 지속되고 있다.",
            "refs": [
              {
                "day": "2026-12-22",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "미국 국채 10년물 금리가 이틀째 5%를 상회하며 연준 금리 5% 확률이 33%로 8%p 상승했다."
              },
              {
                "day": "2026-12-23",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "미국 11월 PCE 월간 0.1%, 연율로 3.8% 상승하여 예상을 웃돌았다."
              },
              {
                "day": "2026-12-23",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "물가 상승세가 둔화해도 긴축이 이어질 전망이며 월가는 연준의 1월과 3월 연속 금리 인상을 예상했다."
              },
              {
                "day": "2026-12-24",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "트럼프 美 최대 문제는 중국이 아니라 연준"
              }
            ]
          }
        ],
        "counter": "IDNFinancials 보도에 따르면 MUFG는 2027년 연준의 공격적 금리 인하 가능성을 제기했다.",
        "same_dart": [],
        "claims": [
          {
            "claim": "미국 10년 국채 금리가 향후 30일간 0.10%p 이상 상승할 것이다.",
            "measure": "미국 10년 국채 금리",
            "baseline": "없음",
            "win_if": "+0.10%p 이상 상승",
            "after_days": 30,
            "reader": "읽음"
          }
        ]
      },
      {
        "title": "미중 통상 규제 강화와 맞춤형 HBM 장비 수주 확대",
        "steps": [
          {
            "kind": "팩트",
            "text": "유니테스트는 SK하이닉스와 매출액 대비 32.34% 규모의 HBM4 WAFER TESTER 공급계약을 체결했다고 12월 21일 공시했다.",
            "refs": [
              {
                "day": "2026-12-21",
                "kind": "공시",
                "grade": "공식",
                "fact": "유니테스트 단일판매ㆍ공급계약체결: 반도체 검사장비 (HBM4 WAFER TESTER) SK하이닉스 (매출 대비 32.34%)"
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "제이티는 삼성전자(주)와 매출액 대비 31.64% 규모의 Sorter 공급계약을 체결했다고 12월 22일 공시했다.",
            "refs": [
              {
                "day": "2026-12-22",
                "kind": "공시",
                "grade": "공식",
                "fact": "제이티 단일판매ㆍ공급계약체결: Sorter 삼성전자(주) (매출 대비 31.64%)"
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "미국 하원이 331대 0으로 중국 AI칩 봉쇄 및 한국 HBM 장비까지 규제하는 법안을 통과시켰다.",
            "refs": [
              {
                "day": "2026-12-22",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "美 하원이 331대 0으로 중국 AI칩 봉쇄 및 한국 HBM 장비까지 규제하는 법안을 통과시켰다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "제이티는 에스케이하이닉스와 매출액 대비 12.19% 규모의 Sorter 공급계약을 체결했다고 12월 24일 공시했다.",
            "refs": [
              {
                "day": "2026-12-24",
                "kind": "공시",
                "grade": "공식",
                "fact": "제이티 단일판매ㆍ공급계약체결: Sorter 에스케이하이닉스 (매출 대비 12.19%)"
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "논문에 따르면 DemandKV는 LLM 서빙을 위해 계층형 KV 캐싱을 적용한 학습된 희소 어텐션 모델이다.",
            "refs": [
              {
                "day": "2026-12-24",
                "kind": "논문",
                "grade": "기관 의견",
                "fact": "디맨드케이브이는 LLM 서빙을 위해 계층형 KV 캐싱을 적용한 학습된 희소 어텐션 모델이다."
              }
            ]
          },
          {
            "kind": "추정·논문접점",
            "text": "미국의 대중국 반도체 장비 규제 강화 속에서도 국내 주요 반도체 검사장비 기업들의 HBM 관련 장비 공시 계약 체결이 꾸준히 이어지고 있다.",
            "refs": [
              {
                "day": "2026-12-21",
                "kind": "공시",
                "grade": "공식",
                "fact": "유니테스트 단일판매ㆍ공급계약체결: 반도체 검사장비 (HBM4 WAFER TESTER) SK하이닉스 (매출 대비 32.34%)"
              },
              {
                "day": "2026-12-22",
                "kind": "공시",
                "grade": "공식",
                "fact": "제이티 단일판매ㆍ공급계약체결: Sorter 삼성전자(주) (매출 대비 31.64%)"
              },
              {
                "day": "2026-12-22",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "美 하원이 331대 0으로 중국 AI칩 봉쇄 및 한국 HBM 장비까지 규제하는 법안을 통과시켰다."
              },
              {
                "day": "2026-12-24",
                "kind": "공시",
                "grade": "공식",
                "fact": "제이티 단일판매ㆍ공급계약체결: Sorter 에스케이하이닉스 (매출 대비 12.19%)"
              },
              {
                "day": "2026-12-24",
                "kind": "논문",
                "grade": "기관 의견",
                "fact": "디맨드케이브이는 LLM 서빙을 위해 계층형 KV 캐싱을 적용한 학습된 희소 어텐션 모델이다."
              }
            ]
          }
        ],
        "counter": "트럼프의 수출 규제 법안 서명 발언으로 반도체주가 발목을 잡혔다.",
        "same_dart": [
          "퀄리타스반도체 단일판매ㆍ공급계약체결: 반도체 설계자산(IP) 라이선스 계약 주식회사 에이디테크놀로지 (매출 대비 12.41%)",
          "멜콘 단일판매ㆍ공급계약체결: 초정밀 정제제어시스템 삼성전자주식회사 (매출 대비 14.74%)"
        ],
        "claims": [
          {
            "claim": "유니테스트의 주가 수익률이 14일 동안 코스닥 지수 대비 우수할 것이다.",
            "measure": "유니테스트",
            "baseline": "코스닥",
            "win_if": "measure 수익률이 baseline보다 +3%p 이상",
            "after_days": 14,
            "reader": "읽음"
          }
        ]
      },
      {
        "title": "LFP 및 대규모 ESS 공급망 확장에 나서는 배터리 업계",
        "steps": [
          {
            "kind": "팩트",
            "text": "SDN은 엔솔브(주)와 매출액 대비 19.05% 규모의 운남 BESS 사업 장주기 ESS EPC 공사도급계약을 체결했다고 12월 21일 공시했다.",
            "refs": [
              {
                "day": "2026-12-21",
                "kind": "공시",
                "grade": "공식",
                "fact": "SDN 단일판매ㆍ공급계약체결: 운남 BESS 사업 장주기 ESS EPC 공사도급계약 엔솔브(주) (매출 대비 19.05%)"
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "포스코퓨처엠이 국내 첫 리튬인산철(LFP) 양극재 양산 출하를 했다.",
            "refs": [
              {
                "day": "2026-12-22",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "포스코퓨처엠이 국내 첫 리튬인산철(LFP) 양극재 양산 출하를 했다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "한국신용신문 보도에 따르면 효성중공업이 245MWh 규모의 호주 ESS를 첫 출하하며 중국 동맹을 가동했다.",
            "refs": [
              {
                "day": "2026-12-24",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "효성중공업이 245MWh 규모의 호주 ESS를 첫 출하하며 중국 동맹을 가동했다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "디일렉 보도에 따르면 LG와 LS가 배터리 핵심소재 협력을 통해 미국 생산 제품에서 첫 결실을 맺었다.",
            "refs": [
              {
                "day": "2026-12-24",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "LG와 LS가 배터리 핵심소재 협력을 통해 미국 생산 제품에서 첫 결실을 맺었다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "IBK투자증권은 한중엔시에스가 미국 공장을 짓느라 먼저 돈이 들어가서 2027년에는 비용 부담이 생기지만 2028년 2분기부터는 본격적인 양산 매출이 나올 예정이라고 분석했다.",
            "refs": [
              {
                "day": "2026-12-25",
                "kind": "리포트",
                "grade": "기관 의견",
                "fact": "미국 공장을 짓느라 먼저 돈이 들어가서 2027년에는 비용 부담이 생기지만, 2028년 2분기부터는 본격적인 양산 매출이 나올 예정이에요."
              }
            ]
          },
          {
            "kind": "추정·연결",
            "text": "전기차 시장 정체 속에서 국내 배터리 및 소재 업체들이 LFP 및 대용량 ESS 시장 진출과 미국 내 생산으로 활로를 모색하고 있다.",
            "refs": [
              {
                "day": "2026-12-21",
                "kind": "공시",
                "grade": "공식",
                "fact": "SDN 단일판매ㆍ공급계약체결: 운남 BESS 사업 장주기 ESS EPC 공사도급계약 엔솔브(주) (매출 대비 19.05%)"
              },
              {
                "day": "2026-12-22",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "포스코퓨처엠이 국내 첫 리튬인산철(LFP) 양극재 양산 출하를 했다."
              },
              {
                "day": "2026-12-24",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "효성중공업이 245MWh 규모의 호주 ESS를 첫 출하하며 중국 동맹을 가동했다."
              },
              {
                "day": "2026-12-24",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "LG와 LS가 배터리 핵심소재 협력을 통해 미국 생산 제품에서 첫 결실을 맺었다."
              },
              {
                "day": "2026-12-25",
                "kind": "리포트",
                "grade": "기관 의견",
                "fact": "미국 공장을 짓느라 먼저 돈이 들어가서 2027년에는 비용 부담이 생기지만, 2028년 2분기부터는 본격적인 양산 매출이 나올 예정이에요."
              }
            ]
          }
        ],
        "counter": "한화투자증권은 중국 탄산리튬 재고가 줄었는데도 현물 가격이 연중 고점인 200,560위안에서 저점인 84,350위안까지 58% 하락했다고 분석했다.",
        "same_dart": [],
        "claims": [
          {
            "claim": "포스코퓨처엠 주가가 30일 동안 코스피 지수를 상회할 것이다.",
            "measure": "포스코퓨처엠",
            "baseline": "코스피",
            "win_if": "measure 수익률이 baseline보다 +3%p 이상",
            "after_days": 30,
            "reader": "읽음"
          }
        ]
      },
      {
        "title": "AI 데이터센터 전력 과부하 및 변압기·전력 인프라 수요 급증",
        "steps": [
          {
            "kind": "팩트",
            "text": "제룡전기는 미국 PSE&G사와 매출액 대비 27.4% 규모의 배전 변압기 공급계약을 체결했다고 12월 23일 공시했다.",
            "refs": [
              {
                "day": "2026-12-23",
                "kind": "공시",
                "grade": "공식",
                "fact": "제룡전기 단일판매ㆍ공급계약체결: 미국 PUBLIC SERVICE ELECTRIC AND GAS COMPANY (이하 PSE&G사) 배전 변압 (매출 대비 27.4%)"
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "복수 보도에 따르면 미국 최대 전력망 운영사가 AI 데이터센터 여파로 목표 전력 확보에 실패했다.",
            "refs": [
              {
                "day": "2026-12-23",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "미국 최대 전력망 운영사가 AI 데이터센터 여파로 목표 전력 확보에 실패했다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "미국 최대 전력망 감시기구가 데이터센터의 신규 전력망 연결 중단을 촉구했다.",
            "refs": [
              {
                "day": "2026-12-24",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "미국 최대 전력망 감시기구가 데이터센터의 신규 전력망 연결 중단을 촉구했다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "혜인이 카카오엔터프라이즈와 295억원 규모 캄스퀘어 안산DC 납품계약을 체결했다.",
            "refs": [
              {
                "day": "2026-12-24",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "혜인, 카카오엔터프라이즈와 295억원 규모 캄스퀘어 안산DC 납품계약 체결"
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "유안타증권은 신설 법인이 기존 데이터센터 8곳과 구축 중인 인공지능데이터센터를 포함해 총 318메가와트 규모의 인프라와 해저케이블 사업을 확보한다고 보고했다.",
            "refs": [
              {
                "day": "2026-12-24",
                "kind": "리포트",
                "grade": "기관 의견",
                "fact": "신설 법인은 기존 데이터센터 8곳과 울산 등에서 짓고 있는 인공지능데이터센터를 포함해 총 318메가와트 규모의 인프라와 해저케이블 사업을 확보한다."
              }
            ]
          },
          {
            "kind": "추정·연결",
            "text": "AI 데이터센터 급증에 따른 전력 부족 경고가 잇따르며 북미 변압기 수주 및 전력망 데이터센터 인프라 사업이 강세를 보이고 있다.",
            "refs": [
              {
                "day": "2026-12-23",
                "kind": "공시",
                "grade": "공식",
                "fact": "제룡전기 단일판매ㆍ공급계약체결: 미국 PUBLIC SERVICE ELECTRIC AND GAS COMPANY (이하 PSE&G사) 배전 변압 (매출 대비 27.4%)"
              },
              {
                "day": "2026-12-23",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "미국 최대 전력망 운영사가 AI 데이터센터 여파로 목표 전력 확보에 실패했다."
              },
              {
                "day": "2026-12-24",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "미국 최대 전력망 감시기구가 데이터센터의 신규 전력망 연결 중단을 촉구했다."
              },
              {
                "day": "2026-12-24",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "혜인, 카카오엔터프라이즈와 295억원 규모 캄스퀘어 안산DC 납품계약 체결"
              },
              {
                "day": "2026-12-24",
                "kind": "리포트",
                "grade": "기관 의견",
                "fact": "신설 법인은 기존 데이터센터 8곳과 울산 등에서 짓고 있는 인공지능데이터센터를 포함해 총 318메가와트 규모의 인프라와 해저케이블 사업을 확보한다."
              }
            ]
          }
        ],
        "counter": "청년일보 보도에 따르면 정부가 데이터센터 전력 수요 전망치를 2.3배 높였다가 과잉 지적에 따라 하향을 시사했다.",
        "same_dart": [],
        "claims": [
          {
            "claim": "제룡전기의 주가가 30일 동안 코스닥 지수를 상회할 것이다.",
            "measure": "제룡전기",
            "baseline": "코스닥",
            "win_if": "measure 수익률이 baseline보다 +5%p 이상",
            "after_days": 30,
            "reader": "읽음"
          }
        ]
      },
      {
        "title": "빅테크의 원전 계약 체결과 SMR 기술 개발 가속화",
        "steps": [
          {
            "kind": "팩트",
            "text": "비스트라는 아마존과 소형모듈원전 12기 추진 계약을 맺고 주가가 6%대 급등했다.",
            "refs": [
              {
                "day": "2026-12-22",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "비스트라는 아마존과 소형모듈원전 12기 추진 계약을 맺고 주가가 6%대 급등했다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "아마존과 비스트라가 960MW 규모의 SMR 원전 프로젝트 협력을 추진한다.",
            "refs": [
              {
                "day": "2026-12-23",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "아마존과 비스트라가 960MW 규모의 SMR 원전 프로젝트 협력을 추진한다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "와이드경제 보도에 따르면 한전기술이 원전 전주기 설계 및 SMR 기술력이 부각되며 원전·풍력 테마 매수세 유입으로 주가가 급등했다.",
            "refs": [
              {
                "day": "2026-12-23",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "한전기술이 원전 전주기 설계 및 SMR 기술력이 부각되며 원전·풍력 테마 매수세 유입으로 주가가 급등했다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "한전기술이 베트남 닌투언 2호기 2.4GW 수주를 가시권에 두며 APR1400 후속 수주 확보를 추진하고 있다.",
            "refs": [
              {
                "day": "2026-12-24",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "한전기술이 베트남 닌투언 2호기 2.4GW 수주를 가시권에 두며 APR1400 후속 수주 확보를 추진하고 있다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "미국 연방관보가 노던 스테이츠 파워 컴퍼니 프레리 아일랜드 원전 1·2호기 수명 연장 신청 접수를 공고했다.",
            "refs": [
              {
                "day": "2026-12-25",
                "kind": "보도자료",
                "grade": "공식",
                "fact": "미국 연방관보 노던 스테이츠 파워 컴퍼니 프레리 아일랜드 원전 1·2호기 수명 연장 신청 접수"
              }
            ]
          },
          {
            "kind": "추정·연결",
            "text": "빅테크 기업들의 SMR 기저전력 확보 계약과 해외 원전 수주 모멘텀이 국내 원전 설계 및 체계 기업들의 가치 평가를 높이고 있다.",
            "refs": [
              {
                "day": "2026-12-22",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "비스트라는 아마존과 소형모듈원전 12기 추진 계약을 맺고 주가가 6%대 급등했다."
              },
              {
                "day": "2026-12-23",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "아마존과 비스트라가 960MW 규모의 SMR 원전 프로젝트 협력을 추진한다."
              },
              {
                "day": "2026-12-23",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "한전기술이 원전 전주기 설계 및 SMR 기술력이 부각되며 원전·풍력 테마 매수세 유입으로 주가가 급등했다."
              },
              {
                "day": "2026-12-24",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "한전기술이 베트남 닌투언 2호기 2.4GW 수주를 가시권에 두며 APR1400 후속 수주 확보를 추진하고 있다."
              },
              {
                "day": "2026-12-25",
                "kind": "보도자료",
                "grade": "공식",
                "fact": "미국 연방관보 노던 스테이츠 파워 컴퍼니 프레리 아일랜드 원전 1·2호기 수명 연장 신청 접수"
              }
            ]
          }
        ],
        "counter": "비즈니스포스트 보도에 따르면 두산에너빌리티가 SMR 생산능력을 키우지만 수주 시계가 더디게 돈다고 전했다.",
        "same_dart": [],
        "claims": [
          {
            "claim": "한전기술 주가가 30일 동안 코스피 지수를 상회할 것이다.",
            "measure": "한전기술",
            "baseline": "코스피",
            "win_if": "measure 수익률이 baseline보다 +3%p 이상",
            "after_days": 30,
            "reader": "읽음"
          }
        ]
      }
    ],
    "source": "v2_secretary/data/flows/2026-12-25.json",
    "ledger": {
      "pending": [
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
          "made": "2026-12-11",
          "due": "2026-12-25",
          "measure": "레인보우로보틱스, 로보티즈",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.465,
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
          "made": "2026-12-11",
          "due": "2026-12-25",
          "measure": "코스피",
          "baseline": "없음",
          "win_if": "+1.5% 이상 상승",
          "base_rate": 0.525,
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
          "made": "2026-12-12",
          "due": "2026-12-26",
          "measure": "국고채 3년 금리",
          "baseline": "없음",
          "win_if": "-0.10%p 이상 하락",
          "base_rate": 0.109,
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
          "made": "2026-12-13",
          "due": "2026-12-27",
          "measure": "레인보우로보틱스, 현대모비스, 한국피아이엠",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.343,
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
          "made": "2026-12-15",
          "due": "2026-12-29",
          "measure": "기가비스, 다원넥스뷰",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3.0%p 이상",
          "base_rate": 0.378,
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
          "made": "2026-12-15",
          "due": "2026-12-29",
          "measure": "버넥트, 현대위아",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +2.5%p 이상",
          "base_rate": 0.228,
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
          "made": "2026-12-15",
          "due": "2026-12-29",
          "measure": "원/달러 환율",
          "baseline": "없음",
          "win_if": "+0.5% 이상 상승",
          "base_rate": 0.406,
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
        },
        {
          "made": "2026-12-16",
          "due": "2026-12-30",
          "measure": "원/달러 환율",
          "baseline": "없음",
          "win_if": "-1.0% 이상 하락",
          "base_rate": 0.309,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-01",
          "due": "2026-12-31",
          "measure": "레인보우로보틱스",
          "baseline": "코스닥",
          "win_if": "measure 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.473,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-01",
          "due": "2026-12-31",
          "measure": "원/달러 환율",
          "baseline": "없음",
          "win_if": "+0.5% 이상 상승",
          "base_rate": 0.44,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-17",
          "due": "2026-12-31",
          "measure": "원/달러 환율",
          "baseline": "없음",
          "win_if": "+1.0% 이상 상승",
          "base_rate": 0.281,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-01",
          "due": "2026-12-31",
          "measure": "유니테스트",
          "baseline": "코스피",
          "win_if": "measure 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.335,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-01",
          "due": "2026-12-31",
          "measure": "이노메트리",
          "baseline": "코스닥",
          "win_if": "measure 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.245,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-01",
          "due": "2026-12-31",
          "measure": "지엔씨에너지",
          "baseline": "코스닥",
          "win_if": "measure 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.469,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-02",
          "due": "2027-01-01",
          "measure": "디아이티, 아이에스티이, 솔브레인",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.218,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-02",
          "due": "2027-01-01",
          "measure": "미국 10년 국채 금리",
          "baseline": "없음",
          "win_if": "+0.10%p 이상 상승",
          "base_rate": 0.308,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-18",
          "due": "2027-01-01",
          "measure": "미국 10년 국채 금리",
          "baseline": "없음",
          "win_if": "+0.10%p 이상 상승",
          "base_rate": 0.259,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-02",
          "due": "2027-01-01",
          "measure": "비나텍, 지엔씨에너지",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.636,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-19",
          "due": "2027-01-02",
          "measure": "미국 10년 국채 금리",
          "baseline": "없음",
          "win_if": "+0.10%p 이상 상승",
          "base_rate": 0.259,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-19",
          "due": "2027-01-02",
          "measure": "버넥트, 유진로봇",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.239,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-20",
          "due": "2027-01-03",
          "measure": "두산에너빌리티, 비츠로테크",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.325,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-04",
          "due": "2027-01-03",
          "measure": "디아이티, 아이에스티이, 피에스케이홀딩스",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3.0%p 이상",
          "base_rate": 0.274,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-20",
          "due": "2027-01-03",
          "measure": "미국 10년 국채 금리",
          "baseline": "없음",
          "win_if": "+0.10%p 이상 상승",
          "base_rate": 0.259,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-04",
          "due": "2027-01-03",
          "measure": "비츠로테크, 대우건설",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3.0%p 이상",
          "base_rate": 0.396,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-20",
          "due": "2027-01-03",
          "measure": "산일전기, LS일렉트릭",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": null,
          "status": "채점 불가",
          "reason": "이름 못 찾음: LS일렉트릭"
        },
        {
          "made": "2026-12-20",
          "due": "2027-01-03",
          "measure": "세보엠이씨",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.353,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-04",
          "due": "2027-01-03",
          "measure": "원/달러 환율",
          "baseline": "없음",
          "win_if": "-1.0% 이상 하락",
          "base_rate": 0.338,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-20",
          "due": "2027-01-03",
          "measure": "자화전자",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.377,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-04",
          "due": "2027-01-03",
          "measure": "지투파워, 세미파이브",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3.0%p 이상",
          "base_rate": 0.408,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-05",
          "due": "2027-01-04",
          "measure": "디아이티, 아이에스티이, 피에스케이홀딩스",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3.0%p 이상",
          "base_rate": 0.412,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-21",
          "due": "2027-01-04",
          "measure": "미국 10년 국채 금리",
          "baseline": "없음",
          "win_if": "+0.10%p 이상 상승",
          "base_rate": 0.259,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-05",
          "due": "2027-01-04",
          "measure": "산일전기",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3.0%p 이상",
          "base_rate": 0.433,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-05",
          "due": "2027-01-04",
          "measure": "원/달러 환율",
          "baseline": "없음",
          "win_if": "-1.5% 이상 하락",
          "base_rate": 0.263,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-05",
          "due": "2027-01-04",
          "measure": "지투파워, 삼성SDI",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +2.0%p 이상",
          "base_rate": 0.409,
          "status": "대기",
          "reason": ""
        }
      ],
      "n_pending": 140,
      "graded": [
        {
          "made": "2026-12-10",
          "due": "2026-12-24",
          "measure": "원/달러 환율",
          "baseline": "없음",
          "win_if": "+0.5% 이상 상승",
          "status": "맞음",
          "result": 1.237,
          "unit": "%",
          "base_rate": 0.408,
          "reason": ""
        },
        {
          "made": "2026-11-24",
          "due": "2026-12-24",
          "measure": "한울소재과학, SNT에너지, 오르비텍",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "status": "맞음",
          "result": 6.933,
          "unit": "%p",
          "base_rate": 0.418,
          "reason": ""
        },
        {
          "made": "2026-11-24",
          "due": "2026-12-24",
          "measure": "금양그린파워, GS건설",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "status": "틀림",
          "result": -1.802,
          "unit": "%p",
          "base_rate": 0.304,
          "reason": ""
        },
        {
          "made": "2026-11-24",
          "due": "2026-12-24",
          "measure": "프로텍, 기가비스, 테스, SFA반도체",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "status": "틀림",
          "result": 1.341,
          "unit": "%p",
          "base_rate": 0.497,
          "reason": ""
        },
        {
          "made": "2026-11-24",
          "due": "2026-12-24",
          "measure": "일진전기, 대한전선",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "status": "맞음",
          "result": 11.337,
          "unit": "%p",
          "base_rate": 0.422,
          "reason": ""
        },
        {
          "made": "2026-11-24",
          "due": "2026-12-24",
          "measure": "구리 가격",
          "baseline": "없음",
          "win_if": "+2.0% 이상 상승",
          "status": "맞음",
          "result": 2.816,
          "unit": "%",
          "base_rate": 0.518,
          "reason": ""
        },
        {
          "made": "2026-12-08",
          "due": "2026-12-22",
          "measure": "미국 10년 국채 금리",
          "baseline": "없음",
          "win_if": "-0.05%p 이상 하락",
          "status": "틀림",
          "result": -0.03,
          "unit": "%p",
          "base_rate": 0.322,
          "reason": ""
        },
        {
          "made": "2026-12-07",
          "due": "2026-12-21",
          "measure": "지투파워",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "status": "맞음",
          "result": 3.961,
          "unit": "%p",
          "base_rate": 0.297,
          "reason": ""
        },
        {
          "made": "2026-12-07",
          "due": "2026-12-21",
          "measure": "미국 10년 국채 금리",
          "baseline": "없음",
          "win_if": "-0.10%p 이상 하락",
          "status": "틀림",
          "result": -0.02,
          "unit": "%p",
          "base_rate": 0.225,
          "reason": ""
        },
        {
          "made": "2026-12-06",
          "due": "2026-12-20",
          "measure": "원/달러 환율",
          "baseline": "없음",
          "win_if": "-1.0% 이상 하락",
          "status": "틀림",
          "result": 2.125,
          "unit": "%",
          "base_rate": 0.299,
          "reason": ""
        },
        {
          "made": "2026-12-06",
          "due": "2026-12-20",
          "measure": "미국 10년 국채 금리",
          "baseline": "없음",
          "win_if": "-0.15%p 이상 하락",
          "status": "틀림",
          "result": -0.02,
          "unit": "%p",
          "base_rate": 0.132,
          "reason": ""
        },
        {
          "made": "2026-12-05",
          "due": "2026-12-19",
          "measure": "미국 10년 국채 금리",
          "baseline": "없음",
          "win_if": "-0.10%p 이상 하락",
          "status": "틀림",
          "result": -0.02,
          "unit": "%p",
          "base_rate": 0.225,
          "reason": ""
        },
        {
          "made": "2026-12-04",
          "due": "2026-12-18",
          "measure": "삼성SDI, 피엔티",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +2.0%p 이상",
          "status": "맞음",
          "result": 9.232,
          "unit": "%p",
          "base_rate": 0.303,
          "reason": ""
        },
        {
          "made": "2026-12-02",
          "due": "2026-12-16",
          "measure": "대성하이텍, 한국피아이엠, KH바텍",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "status": "맞음",
          "result": 19.415,
          "unit": "%p",
          "base_rate": 0.352,
          "reason": ""
        },
        {
          "made": "2026-12-02",
          "due": "2026-12-16",
          "measure": "이노메트리, LG에너지솔루션",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "status": "맞음",
          "result": 11.362,
          "unit": "%p",
          "base_rate": 0.23,
          "reason": ""
        },
        {
          "made": "2026-11-29",
          "due": "2026-12-13",
          "measure": "국고채 3년 금리",
          "baseline": "없음",
          "win_if": "+0.10%p 이상 상승",
          "status": "틀림",
          "result": -0.13,
          "unit": "%p",
          "base_rate": 0.233,
          "reason": ""
        },
        {
          "made": "2026-11-28",
          "due": "2026-12-12",
          "measure": "국고채 3년 금리",
          "baseline": "없음",
          "win_if": "+0.10%p 이상 상승",
          "status": "틀림",
          "result": -0.13,
          "unit": "%p",
          "base_rate": 0.233,
          "reason": ""
        },
        {
          "made": "2026-11-27",
          "due": "2026-12-11",
          "measure": "국고채 3년 금리",
          "baseline": "없음",
          "win_if": "+0.05%p 이상 상승",
          "status": "틀림",
          "result": -0.13,
          "unit": "%p",
          "base_rate": 0.372,
          "reason": ""
        },
        {
          "made": "2026-11-26",
          "due": "2026-12-10",
          "measure": "수산인더스트리",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "status": "틀림",
          "result": 1.264,
          "unit": "%p",
          "base_rate": 0.262,
          "reason": ""
        }
      ],
      "n_graded": 19,
      "n_hit": 8,
      "expected_hit": 6.1,
      "n_with_base": 19,
      "next_due": "2026-12-25",
      "source": "v2_secretary/data/claims.jsonl · v2_secretary/data/claims_graded.jsonl"
    }
  },
  "distress": {
    "day": "2026-12-25",
    "days": 7,
    "total_7d": 61,
    "today": 11,
    "prior_week_avg": 60.7,
    "days_logged": 20,
    "warn": false,
    "ready": false,
    "warn_why": "기준 쌓는 중 (20/22일) — 그 전엔 경보 안 띄움",
    "by_market": {
      "코스닥": 37,
      "유가": 19,
      "기타": 2,
      "뉴스": 2,
      "코넥스": 1
    },
    "by_kind": {
      "관리종목": 15,
      "상장폐지·정리매매": 12,
      "거래정지": 11,
      "회생·파산": 9,
      "중대재해": 9,
      "기타": 4,
      "영업중단": 1
    },
    "items": [
      {
        "day": "2026-12-25",
        "market": "기타",
        "company": "대동모빌리티",
        "kind": "회생·파산",
        "title": "(기타)대동모빌리티 - 주요사항보고서(회생절차개시신청)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224000664",
        "lane": "제외 보관함"
      },
      {
        "day": "2026-12-25",
        "market": "유가",
        "company": "GS건설",
        "kind": "중대재해",
        "title": "(유가)GS건설 - 중대재해발생",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800938",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-25",
        "market": "유가",
        "company": "대동",
        "kind": "회생·파산",
        "title": "(유가)대동 - 회생절차개시신청(종속회사의주요경영사항)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800932",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-25",
        "market": "코스닥",
        "company": "모아데이타",
        "kind": "상장폐지·정리매매",
        "title": "(코스닥)모아데이타 - 주권매매거래정지기간변경 (상장적격성 실질심사 대상 결정)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900897",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-25",
        "market": "코스닥",
        "company": "에스아이리소스",
        "kind": "상장폐지·정리매매",
        "title": "(코스닥)에스아이리소스 - 기타시장안내 (상장폐지 관련 이의신청서 접수)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900890",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-25",
        "market": "코스닥",
        "company": "모아데이타",
        "kind": "상장폐지·정리매매",
        "title": "(코스닥)모아데이타 - 기타시장안내 (상장적격성 실질심사 대상 결정 )",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900843",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-25",
        "market": "코스닥",
        "company": "성원에너텍",
        "kind": "회생·파산",
        "title": "(코스닥)성원에너텍 - [기재정정]회생절차개시결정",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900659",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-25",
        "market": "코넥스",
        "company": "SK시그넷",
        "kind": "거래정지",
        "title": "(코넥스)SK시그넷 - 주권매매거래정지 (주식의 병합, 분할 등 전자등록 변경, 말소)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224600640",
        "lane": "제외 보관함"
      },
      {
        "day": "2026-12-25",
        "market": "코스닥",
        "company": "SBI인베스트먼트",
        "kind": "거래정지",
        "title": "(코스닥)SBI인베스트먼트 - 주권매매거래정지 (주식의 병합, 분할 등 전자등록 변경, 말소)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900576",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-25",
        "market": "코스닥",
        "company": "모바일어플라이언스",
        "kind": "거래정지",
        "title": "(코스닥)모바일어플라이언스 - 주권매매거래정지기간변경 (주식의 병합, 분할 등 전자등록 변경, 말소)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900546",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-25",
        "market": "코스닥",
        "company": "버킷스튜디오",
        "kind": "상장폐지·정리매매",
        "title": "(코스닥)버킷스튜디오 - 기타시장안내 (개선기간 종료에 따른 상장폐지 여부 결정 안내)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900507",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-24",
        "market": "코스닥",
        "company": "유진스팩10호",
        "kind": "상장폐지·정리매매",
        "title": "(코스닥)유진스팩10호 - 기타시장안내 (주권 상장폐지 우려 예고)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261223900849",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-24",
        "market": "코스닥",
        "company": "바이오에프디엔씨",
        "kind": "기타",
        "title": "(코스닥)바이오에프디엔씨 - 불성실공시법인지정예고 (공시변경)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261223900838",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-24",
        "market": "유가",
        "company": "아이에스동서",
        "kind": "중대재해",
        "title": "(유가)아이에스동서 - [기재정정]중대재해발생(종속회사의주요경영사항)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261223800784",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-24",
        "market": "코스닥",
        "company": "인선이엔티",
        "kind": "중대재해",
        "title": "(코스닥)인선이엔티 - [기재정정]중대재해발생(종속회사의주요경영사항)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261223900767",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-24",
        "market": "코스닥",
        "company": "이베스트스팩6호",
        "kind": "관리종목",
        "title": "(코스닥)이베스트스팩6호 - 기타시장안내(관리종목지정우려종목)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261223900557",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-24",
        "market": "코스닥",
        "company": "인성정보",
        "kind": "거래정지",
        "title": "(코스닥)인성정보 - 주권매매거래정지 (주식의 병합, 분할 등 전자등록 변경, 말소)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261223900479",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-24",
        "market": "뉴스",
        "company": "",
        "kind": "영업중단",
        "title": "해킹 얼마나 심각하면…호주, 온라인서비스 줄줄이 '셧다운'",
        "link": "https://www.hankyung.com/article/202612239087i",
        "lane": "뉴스"
      },
      {
        "day": "2026-12-23",
        "market": "코스닥",
        "company": "YW",
        "kind": "관리종목",
        "title": "(코스닥)YW - 기타시장안내(관리종목지정우려종목) (거래량 미달)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261222900981",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-23",
        "market": "코스닥",
        "company": "모아텍",
        "kind": "관리종목",
        "title": "(코스닥)모아텍 - 기타시장안내(관리종목지정우려종목) (거래량 미달)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261222900982",
        "lane": "거푸집1"
      }
    ],
    "note": "부실 징후 공시·기사는 하나씩 화면에 올리지 않고 몰릴 때만 경보(ADD-27 2번). 업종 칸은 아직 없음",
    "source": "v2_secretary/data/distress_events.jsonl"
  },
  "power_geo": {
    "day": "2026-12-25",
    "total_tagged": 8,
    "active_regions": 5,
    "regions": [
      {
        "region": "강원",
        "count": 0,
        "items": []
      },
      {
        "region": "제주",
        "count": 2,
        "items": [
          {
            "id": "icc8e0fde92",
            "title": "제주도, 대규모 AI데이터센터 조성 본격화...냉각용수-전력공급 과제 - 헤드라인제주",
            "source": "구글뉴스 '데이터센터 전력'",
            "link": "https://news.google.com/rss/articles/CBMic0FVX3lxTE4yM0JLeTd6cGVkU3JIUnB6QjFiMVNRM2lvVGFvUHJJb1FpVlZrdFh3RWc3OFREQVdmZTBoZ3JiZWNJTzJKNVQtazI1TGZheU9NS0h1YW81TFM0LXlMUl9BRVo3eVlLekFXRlVVSnUtTzNaY1U?oc=5",
            "lane": "뉴스"
          },
          {
            "id": "if13b285a9c",
            "title": "제주, 재생에너지로 AI 산업 키운다…40MW급 그린 데이터센터 조성 본격화 - 뉴스N제주",
            "source": "구글뉴스 '데이터센터 전력'",
            "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1VMmVvV3NwLTJsX20xZGo4MDhfdGs5YndLU0pUVkl5MTFMYVlacUNBa0NEUC1Cc0J0djR5cThPdGdEYWpoTW5pLXZJYzhxYkdFRU1HV3N3akhqQkxQV2xLRUtvdzlRYklfcGlDSQ?oc=5",
            "lane": "뉴스"
          }
        ]
      },
      {
        "region": "경남·창원",
        "count": 0,
        "items": []
      },
      {
        "region": "경북·포항",
        "count": 1,
        "items": [
          {
            "id": "if19cd249e1",
            "title": "한전KPS, 풍력 정비인력 키운다…경북도·영덕군과 맞손",
            "source": "전기신문",
            "link": "https://www.electimes.com/news/articleView.html?idxno=376610",
            "lane": "뉴스"
          }
        ]
      },
      {
        "region": "호남",
        "count": 1,
        "items": [
          {
            "id": "i4c409b0741",
            "title": "고준위 방폐물 관리에 72조원…한빛원전 포화 4년 남았다 - 에너지안전신문",
            "source": "구글뉴스 '한국수력원자력 원전 SMR'",
            "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE51U0xGUHNEclFHT1NWY0c3SjhOcWkxUy1yOGI0YXNhbnE1aUlkRnRMSkZOSnJjV1pHSzJGaGxXQUJTbFhFRlBHWnU2ZTBXc3ZPd194U0F5bXlRYmtqR29wZ01hVHM?oc=5",
            "lane": "뉴스"
          }
        ]
      },
      {
        "region": "충청",
        "count": 1,
        "items": [
          {
            "id": "if8d908c90e",
            "title": "[2027 산업 대전망-③ 디지털 경제] 전력 없는 AI 데이터센터, 성장도 없다…인프라가 가르는 디지털 패권 - 뉴시안",
            "source": "구글뉴스 '데이터센터 전력'",
            "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBKcGN3ZUlXd0pINmVfZVdNa0tpQzdqakpvWkFILV9FZlN6eDVpSG1DSU5xRGFHdGFTOWxaVGRYa3ltOE8tUUpmb3FWN1RFV09xQW9Tb2k5NUM0YXcxdG16Vl93ZFFJRFpoSGh2bg?oc=5",
            "lane": "뉴스"
          }
        ]
      },
      {
        "region": "수도권·송도",
        "count": 3,
        "items": [
          {
            "id": "ic270d20d42",
            "title": "[공감경제] 수도권에서 멀수록 전기요금 저렴...산업용 지역요금제 내년 4월 시행 - BBS불교방송",
            "source": "구글뉴스 '전기요금'",
            "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTE4zYjN4RFhad3RIVUdQeEJ0UklwWU1KTmE2ZFZoaFVPVEJTZnIwakNTbm9zeW5TQUpWNF94WlA5dnF5bjVZLVZEMEppekUxcUFtVm9weGNFRGdFdHA4Z1J3aUdpcDF1N2dkVVg4?oc=5",
            "lane": "뉴스"
          },
          {
            "id": "i93d2e87e0f",
            "title": "산업용 전기요금, 내년 4월부터 수도권서 멀수록 최대 17.4원 인하 - 냉동공조저널",
            "source": "구글뉴스 '전기요금'",
            "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE8wcHRERVAybkJCQ1FtR2ItUnZMSGd4UjlHOGxpRGFFZXVyQ3UzSjFvMWpGM29TWWc3OURaRWhZeE5raS1fV01wRlJOYWQ2d3BxalJCRlZ2SHR4eFBRZUVQRGI3X2REV2ZCSXc?oc=5",
            "lane": "뉴스"
          },
          {
            "id": "id7ac90c52a",
            "title": "수도권에서 멀수록 산업용 전기요금 낮아진다 - 기계설비신문",
            "source": "구글뉴스 '전기요금'",
            "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE94SzFqMkZhU1U1MmxibGlzdlFFOE1wZHprQ0JnN1oteDljSGptRW9mMlFvdkFEcHFvMDBpbkhGUWZSUnFtOVBoblROVUJVSFRPWEdXRWRSOXFSQXNCQlQ0alpndF8wcmZNQ3BkVg?oc=5",
            "lane": "뉴스"
          }
        ]
      }
    ],
    "note": "지역 꼬리표 = 제목에 전력·원전·ESS·데이터센터 등 낱말이 있고 지역 이름이 있을 때(gate_v5.GEO_PATTERNS, 0콜)",
    "source": "v2_secretary/결과/문앞/2026-12-25_문앞교통정리_길별.json"
  },
  "cherry": {
    "day": "2026-12-25",
    "rows": [],
    "source": "v2_secretary/결과/체리피킹/2026-12-25.json"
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
        "id": "3d19645c",
        "job": "넣기",
        "name": "구글뉴스 '사이버보안 취약점 해킹'",
        "tier": "제목만",
        "how": "구글뉴스",
        "day": "2026-12-17",
        "why": "AI(재료 없던 질문): 사이버보안 관련 최신 소식을 확보하기 위한 검색어입니다. · 구멍: 관심 분야 점수 5: 사이버보안 — 지난 7일 제목 2255개 중 0개 · 대기 이유: AI 확신 보통"
      },
      {
        "id": "957fe9d3",
        "job": "넣기",
        "name": "구글뉴스 '바이오의약품 항체 치료제 임상'",
        "tier": "제목만",
        "how": "구글뉴스",
        "day": "2026-12-17",
        "why": "AI(재료 없던 질문): 바이오의약 분야의 최신 임상 및 치료제 개발 뉴스를 보완합니다. · 구멍: 관심 분야 점수 5: 바이오의약 (항체·mRNA·세포치료) — 지난 7일 제목 2255개 중 0개 · 대기 이유: AI 확신 보통"
      },
      {
        "id": "b6930a6e",
        "job": "넣기",
        "name": "구글뉴스 '감염병 공중보건 백신'",
        "tier": "제목만",
        "how": "구글뉴스",
        "day": "2026-12-17",
        "why": "AI(재료 없던 질문): 공중보건 및 감염병 관련 동향을 수집하기 위한 검색어입니다. · 구멍: 관심 분야 점수 5: 감염병·공중보건 — 지난 7일 제목 2255개 중 0개 · 대기 이유: AI 확신 보통"
      },
      {
        "id": "66dbd0a1",
        "job": "넣기",
        "name": "구글뉴스 'TSMC 실적 반도체 공정'",
        "tier": "제목만",
        "how": "구글뉴스",
        "day": "2026-12-24",
        "why": "AI(내 표시 중 하나): 반도체 공급망 및 파운드리 동향 파악을 위해 직접 모니터링이 유용함 · 구멍: 본문 인용 많은데 구독 안 한 1차 출처: TSMC (지난 7일 본문 4개에 나옴) · 대기 이유: AI 확신 보통"
      },
      {
        "id": "e688434d",
        "job": "넣기",
        "name": "구글뉴스 '양자컴퓨팅 알고리즘 연구'",
        "tier": "제목만",
        "how": "구글뉴스",
        "day": "2026-12-24",
        "why": "AI(관심 분야 점수): 가중치 5의 양자컴퓨팅 분야 소식 공백을 메우기 위한 검색어 · 구멍: 관심 분야 점수 5: 양자컴퓨팅 — 지난 7일 제목 1335개 중 0개 · 대기 이유: AI 확신 보통, 받은 제목 8개 중 검색어 든 것 25%"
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
      "val": 1349,
      "source": "v2_secretary/결과/문앞/2026-12-25_문앞교통정리_길별.json"
    },
    "new_total": {
      "val": 1057,
      "source": "v2_secretary/결과/문앞/2026-12-25_문앞교통정리_길별.json"
    },
    "old_seen": {
      "val": 292,
      "source": "v2_secretary/결과/문앞/2026-12-25_문앞교통정리_길별.json"
    },
    "seen_ledger_lines": {
      "val": 44956,
      "source": "v2_secretary/data/seen.jsonl"
    },
    "ai_calls_day": {
      "val": 68,
      "source": "v2_secretary/결과/2026-12-25_하루_전체.md"
    },
    "ai_fails_day": {
      "val": 16,
      "source": "v2_secretary/결과/2026-12-25_하루_전체.md"
    },
    "run_secs": {
      "val": 710,
      "source": "v2_secretary/결과/2026-12-25_하루_전체.md"
    },
    "lanes": {
      "거푸집1": {
        "val": 99,
        "source": "v2_secretary/결과/문앞/2026-12-25_문앞교통정리_길별.json"
      },
      "거푸집2": {
        "val": 32,
        "source": "v2_secretary/결과/문앞/2026-12-25_문앞교통정리_길별.json"
      },
      "뉴스": {
        "val": 261,
        "source": "v2_secretary/결과/문앞/2026-12-25_문앞교통정리_길별.json"
      },
      "제외 보관함": {
        "val": 546,
        "source": "v2_secretary/결과/문앞/2026-12-25_문앞교통정리_길별.json"
      },
      "논문T": {
        "val": 83,
        "source": "v2_secretary/결과/문앞/2026-12-25_문앞교통정리_길별.json"
      },
      "모름": {
        "val": 36,
        "source": "v2_secretary/결과/문앞/2026-12-25_문앞교통정리_길별.json"
      }
    },
    "last_auto_run": {
      "day": "2026-12-25",
      "start": "2026-12-25 04:13:58",
      "by": "github",
      "where": "GitHub",
      "mode": "run",
      "end": "2026-12-25 04:25:48",
      "secs": 711,
      "exit": 0,
      "result_md": true,
      "failed_stages": 0,
      "calls": 68,
      "result": "ok"
    },
    "last_auto_run_source": "v2_secretary/data/auto/runs.jsonl",
    "papers": {
      "day": "2026-12-24",
      "day_label": "12월 24일(어제)",
      "made": "2026-12-24T15:43:12",
      "calls": 212,
      "same_day": false,
      "source": "v2_secretary/결과/논문/2026-12-24_논문.json"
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
          "id": "e261225-01",
          "rank_by_count": 1,
          "name": "정부 BCI 임상 진입 가속화",
          "easy": "정부가 생각만으로 기기를 조작하는 뇌-컴퓨터 인터페이스(BCI) 기술의 임상시험 진입을 앞당기기로 했습니다. 2035년 상용화를 목표로 전극 생산 시설을 확충하고 연구를 지원할 계획입니다.",
          "quote": "정부, 뇌-컴퓨터 연결하는 BCI 임상 진입 속도…제조·실증 인프라 확충",
          "member_count": 8,
          "sample_articles": [
            {
              "n": 1307,
              "title": "2035년 BCI 상용화 목표···과기정통부, 임상시험 지원 본격화 - 헬로디디",
              "source_name": "'뇌과학 BCI 기술'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTFA5alhjNVpUa0lmeEZIM2hKcmVJTjZSY2ZfZUFLOGZqemo0QkdFZDVjWHVHZl9zMkxEbmdKOW5JQ0pHSWZTendIUG1sS2RNX2NjMWh3RXgtYk1vRlo5SHUwQ3RUM3dZdjVHQUE?oc=5"
            },
            {
              "n": 1308,
              "title": "정부, 뇌-컴퓨터 연결하는 BCI 임상 진입 속도…제조·실증 인프라 확충 - 글로벌이코노믹",
              "source_name": "'뇌과학 BCI 기술'",
              "link": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxPT2pNNjdFcnNCTGVGeFQzYUEwODc1U25BVDJpN1RtSzh4czFMRVk5emVuV3Z0VmJzUnNIWl9iSmxmQzZkaTUxNmtPSnR4cnFzbGIteW0zY0NsYlhkYTdSb3FNOXRIMmwtb1Fzd0ItY2Jpc2tiZEYzS25FS25UenR6NExHbTZFUHoy?oc=5"
            },
            {
              "n": 1309,
              "title": "정부, 4천억원 투입해 뇌-컴퓨터 연결 기술 개발...2035년 상용화 목표 - M이코노미뉴스",
              "source_name": "'뇌과학 BCI 기술'",
              "link": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE9HMmZhOWxQV244d1ZPbFN4ZVVvTGFnZlJrRE1yeHlkQkhsd3FFQjlZci0zcXFHQnR5TDZVTFVxWG9hX0xJZ0puREcwX2lkd2ZaYzJ4d0VTYlBGVmNOTmdfRkVLemlXaG8?oc=5"
            },
            {
              "n": 1310,
              "title": "생각만으로 컴퓨터 조작한다…정부, 2035년 BCI 상용화 '승부수' - 뉴시스",
              "source_name": "'뇌과학 BCI 기술'",
              "link": "https://news.google.com/rss/articles/CBMieEFVX3lxTE1rcW5qc0Y1MnBNUEl1ZmQxT1gwRVd5Zm1HNHpQbGVVZmJMVHRmR2QwUGNZQUxyd0pBekZKemc0aEVfUm9uMUltS3RfSG5TcGNsZ182NkItWXlMenRCbExWODRwR3VqZGFXODNmYzVlUDgzRmZTamNHRNIBeEFVX3lxTE1rcW5qc0Y1MnBNUEl1ZmQxT1gwRVd5Zm1HNHpQbGVVZmJMVHRmR2QwUGNZQUxyd0pBekZKemc0aEVfUm9uMUltS3RfSG5TcGNsZ182NkItWXlMenRCbExWODRwR3VqZGFXODNmYzVlUDgzRmZTamNHRA?oc=5"
            },
            {
              "n": 1311,
              "title": "생각만으로 기기 움직이는 BCI…정부, 임상시험 진입 앞당긴다 - 워크투데이",
              "source_name": "'뇌과학 BCI 기술'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBrdE9UQktHVUg5YWxUWWI5QTZFakVldndJZXFRTTc4M0M2RjZ1U3diYlNxcjFkTFY2OWpwR09QMERMb0NyN3VwcDUxVF9aR05sSDM1UjJxRkNISEdrcDZSUVlDaGRQdjVlOEYxUQ?oc=5"
            },
            {
              "n": 1312,
              "title": "과기정통부, BCI 임상연구용 전극 생산에 DGIST 시설 공동 활용 추진 - 메디포뉴스",
              "source_name": "'뇌과학 BCI 기술'",
              "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9BNzhFbzBfQlk3X2pMbFNGNnFCaW5JU3pRTFlXYUFGUlRDSGVnQV8zZUViZVNuVGtIUlRhUTl2UW54NkZzZ0sxS1VXWGlnNE1rVFd4QWlqb1RYeVFTU0s4enZrSzc?oc=5"
            },
            {
              "n": 1313,
              "title": "과기부, 뇌-컴퓨터 인터페이스(BCI) 임상진입 가속 - 파이낸스스코프",
              "source_name": "'뇌과학 BCI 기술'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE50cVF2OGZ1bFhTSmtXVk9yZlpqUEZDdTQzNWszLUc0dWo0SWtoak1JeFROOG80a3U3ZjZIdUlHdkN5dHdYaEJpQXhfbDRsNWxNMk5sU2o1RG1YZTNBUUJIUUZFMk5FcDAxWWc?oc=5"
            },
            {
              "n": 1314,
              "title": "생각만으로 기계작동···BCI 임상진입 속도 - 이데일리",
              "source_name": "'뇌과학 BCI 기술'",
              "link": "https://news.google.com/rss/articles/CBMigAFBVV95cUxQdUJHRGRWa0JzbWZxblpMZmxEQXRMTVJmbG5xWVZEbHFSWnlUSU5GY1lxcGlQclVMTmkxLTgxZU9HSTBsZnc5aWpsaUdqQjhncEVyc1YwaFZrbWpHYnQtWjNrMkFGanBxYksxamU4aC1kaHRTVW9HVDBJTTNWUWZWTA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-02",
          "rank_by_count": 2,
          "name": "미중 무역 휴전 6개월 연장",
          "easy": "미국과 중국이 관세 충돌을 6개월간 미루기로 합의했습니다. 하지만 반도체 수출 통제와 희토류 수출 금지 등 핵심 기술을 둘러싼 갈등은 여전히 남아 있어 불확실성이 지속될 것으로 보입니다.",
          "quote": "관세는 휴전, 반도체는 전쟁…美·中 불안한 6개월 휴전",
          "member_count": 6,
          "sample_articles": [
            {
              "n": 146,
              "title": "관세는 휴전, 반도체는 전쟁…美·中 불안한 6개월 휴전 - 한국경제",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE9TVDBOSmJEZU5ZSThFS3NGQzFDVmRxUmhSSXBEbjZCRDJQRUJxNzc2QlFadUExX3RLeEdnRzVDeFNDamZ2cWtleEdjbDFLR2NHRVRrTFNYX2dNQQ?oc=5"
            },
            {
              "n": 148,
              "title": "미·중, 관세전쟁 6개월 더 미뤘다⋯반도체·희토류는 여전히 뇌관 - 포커스온경제",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE9aM21scjFaazNYTEtBTGo3MnJ6aXBVLUZiMi03WmdkS3E1NVc4bWZiamtmQ1pEZF8xTlBndlkxX0hCc1hwX2hwelc2bjU0OTZBZktrZGNITWpJSTdnYjlyeA?oc=5"
            },
            {
              "n": 149,
              "title": "미중 관세휴전 6개월 연장에도…트럼프 “반도체 수출통제법, 무역전쟁 불러” - 서울경제",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE9TZC1uTUdiRVJrNDhhMnJ4LUxpdk5YZC1jQVNpWmZVYkNzdnQ5aC1HOFc5c3YyX1RvTWJwUncta29HYXlVT01DSkxXaGpCV3hJcVHSAVNBVV95cUxOM0JVdUg1Vi1HdnNDeVFUQlRVaHFqLXI4Mi1zLWEyakUwY2VNVHYzaDVaYkE3bzhpV0xtZE0tbm9hZEVBa1ZKSkVwQkFLWkxNOHU3SQ?oc=5"
            },
            {
              "n": 151,
              "title": "美·中, 무역 휴전 6개월 연장…관세 총성 멈췄지만 ‘반도체 전쟁’ 계속 - 조세일보",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE1EZ3ZLR2dtTDFqdUhGNzBWOWFHaG1jNFBfSDg4d0FFWGJoZm9MV3hFdmZnZVZSLWNqYUw2dEN6WnVDSGxkb1c4WG5hbnJIcG9FY3ZxdlBfN1gzQnRIMHJz?oc=5"
            },
            {
              "n": 152,
              "title": "[경제심층분석] 미·중 무역휴전 6개월 연장…한국 반도체와 자동차에 기회인가 - 강릉뉴스",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMib0FVX3lxTFB6TUtoRFlKVlJ2OTN3RzZfdzJib2pUampxUkJ4aFZoTlhrV251ZHBqOG5lckhDejJqejJXZ2RUb0pSYVRmRnpOV1kyODBfNUdKcjRneGJqUHlhNms3QWJfakZ3MWVSaWlyemdySGJpTQ?oc=5"
            },
            {
              "n": 191,
              "title": "미중 ‘무역 휴전’ 6개월 연장…반도체 통제·희토류 보복 변수 - KBS 뉴스",
              "source_name": "'희토류 수출통제'",
              "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE5ZVGRlVWYySWZKOXlaM2NyaDFEajFSV2xzWVpQcnhkOF9WZXRCS3hjSVFlT2N2WHJ3SGw2bnQ0OVVFZW0zZDlkNFg4V3pKelliNmI0Z1RkaGVCbGc?oc=5"
            }
          ],
          "flags": [
            "예측 의심: 하지만 반도체 수출 통제와 희토류 수출 금지 등 핵심 기술을 둘러싼 갈등은 여전히 남아 있"
          ],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-03",
          "rank_by_count": 3,
          "name": "앤트로픽 AI 자기개선 기술",
          "easy": "앤트로픽이 내년 여름 AI가 스스로 진화하는 '자기개선(RSI)' 단계에 진입할 것이라고 예고했습니다. 현재 연구 업무의 절반 이상을 AI가 수행하고 있지만, 통제 미흡에 대한 우려도 함께 제기되고 있습니다.",
          "quote": "“AI가 AI를 만든다”…앤트로픽, 내년 여름 ‘자기개선 AI’ 등장 예고",
          "member_count": 6,
          "sample_articles": [
            {
              "n": 1342,
              "title": "[Anthropic 내부, AI 에이전트가 운영하고 인간은 따라잡기 급급… 독립 연구보고서 \"통제 미흡\"] 지시의 45%는 다른 에이전트에서 나와… \"경영 복잡성에 대한 우려\" - AI넷",
              "source_name": "'Anthropic AI 연구 뉴스'",
              "link": "https://news.google.com/rss/articles/CBMiQEFVX3lxTFB3SThpcXVHMXVmOUJZZnJ0d05zejFTTW0zTk1IQ2ZGOFdxU29pQlhMbjZMdTN1amc2SWxTaHdTWnc?oc=5"
            },
            {
              "n": 1344,
              "title": "앤트로픽 “내년 여름, AI 스스로 진화하는 RSI 단계 진입 전망” - 위런치",
              "source_name": "'Anthropic AI 연구 뉴스'",
              "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9Fc2JISlFITHJNMTFFdjJ4bmdXaTg4cjN1LWktdF9naEFIS1RoLWtDcEN5Q3QzcnQzOS1XRUN2d0Y4aUFCUHJRZi1RUVgxN0dJNG45UUp5aVZBUUhfU1lUckpxT0s?oc=5"
            },
            {
              "n": 1346,
              "title": "앤트로픽, 연구원당 AI 사용액 100배 증가...코드 생산량은 150배 - AI타임스",
              "source_name": "'Anthropic AI 연구 뉴스'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5wUjdoaXRSZWZsaUluNzB0S2xGNVprVUlfaWdubnJZNTcwX1pyUlUwRnFnS3NqNHBwNFUyeUdULWVpZl83N1BhZmlGTG9Hc096M1JiWHhOZkFPeGdwSk5tUEl5V3NFbFBTelE?oc=5"
            },
            {
              "n": 1347,
              "title": "Anthropic, AI가 구축한 양자 위상수학 라이브러리를 Lean으로 공개 - Unite.AI",
              "source_name": "'Anthropic AI 연구 뉴스'",
              "link": "https://news.google.com/rss/articles/CBMijgFBVV95cUxPTHJEREtJbmJndEVveFl5R3BQcGQ4clllZ1JVZXBDQmRNbUpCNldBaVpxNWVHMEoySDd1VFE2SmZoOEQ4NlZDbGdaZEpfZkU2VEMycUZnLUpPMENCcXhFZU1wdUxvYzlJbzRUcmNrWWFwbk1qRU9ORElDNk95QW9YWDdYSlJLUGJ0a0ZPbW9n?oc=5"
            },
            {
              "n": 1348,
              "title": "앤스로픽 연구 업무 51%, AI가 대부분 수행 - 토큰포스트",
              "source_name": "'Anthropic AI 연구 뉴스'",
              "link": "https://news.google.com/rss/articles/CBMiUEFVX3lxTE1LUEFJMkVoZWU1ODN4UGEzcE9LNkctX1dCU0hDbGxKYU1LVzJacU9uY0RDY3VLcGJXZ09YVkJNQU96Q0lnSjFEVTZmZFZQX1gy0gFWQVVfeXFMUG1JRzFQbnN2NlZ0a082ZXlyUkZsY01hVjVRbDZtQ3J2WGZrZFl4MjdvVDg5NHBGRG5uWEt5ckFPZElVT0tHcFBHX1h4MVV0b3lrZndheWc?oc=5"
            },
            {
              "n": 1349,
              "title": "“AI가 AI를 만든다”…앤트로픽, 내년 여름 ‘자기개선 AI’ 등장 예고 - 금융소비자뉴스",
              "source_name": "'Anthropic AI 연구 뉴스'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE9TQjNUak4zZnFrM1JXM2FIMmV6OVhINEYtSDNSUkZCbUJPV084QWo4eUJxZE50dnNYdVpjaHNkV1NKOVlBcldadG11T3dTNU1YOGhORXpPNkd2aWNjbXgzRy1NX3dLOTMxZkE?oc=5"
            }
          ],
          "flags": [
            "분야로 묶였을 수 있음(제목끼리 거의 안 겹침)"
          ],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-04",
          "rank_by_count": 4,
          "name": "SK하이닉스 AI·반도체 펀드 13.4조 출자",
          "easy": "SK하이닉스가 글로벌 AI 생태계 확장을 위해 13조 4천억 원 규모의 AI·반도체 펀드에 출자하기로 했습니다. HBM 사업의 성과를 바탕으로 미래 기술 경쟁력을 확보하려는 전략으로 보입니다.",
          "quote": "SK하이닉스, AI·반도체 펀드에 13조4000억원 출자…글로벌 AI 생태계 투자 확대",
          "member_count": 5,
          "sample_articles": [
            {
              "n": 87,
              "title": "SK하이닉스, AI·반도체 펀드에 13조 출자 - 매일경제 마켓",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE9zaEdYU0xtUjVsWTZjTW5UN0hRdWhtdnc0bGNkam9lVkNqcmdILXlqZEl4NlNZYlhHdmlMRGw0TmduWXVsbV8xUzFrblhWQWtDbWc?oc=5"
            },
            {
              "n": 88,
              "title": "SK하이닉스, AI에 13조 원 투자…‘제2의 엔비디아’ 될까 - KBS 뉴스",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFBzRWVnNG9wUzFNUjR6aW5fbG5TbFBnc3RlOHVJMTRrWUxHekF6dGl3clRDd0NVYkYzektzSW1LMVF5STFQMVdVQUZNT2UwaUxqR1B6aWM0OHpmM0E?oc=5"
            },
            {
              "n": 89,
              "title": "SK하이닉스 ”AI 생태계 키운다“…13.4조원 AI·반도체 펀드에 출자 - JTBC",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiVEFVX3lxTFBvUXRTREhtYTBPd1VzSVBLY3VBVG1sSFFhY1Jpcndza0d3MGlITmJQWTY3NnlqOGFYYXlvRkdVeVJmUlZEVnd1ck1xNm9fNTd3RmVaQQ?oc=5"
            },
            {
              "n": 91,
              "title": "SK하이닉스, AI·반도체 펀드에 13조4000억원 출자…글로벌 AI 생태계 투자 확대 - 인공지능신문",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE9EeGc0T1p6ZzV3bG9QODlBX3NYdDVBQ1I5WlV2ZlVGLWkwMFYzR1RRUm53MGIya09CVWJnQ1p6V0M3T3BMSExzcWFqcm12S2tJb01iQzRxazctT2hGZTBycENNYWNyeGM?oc=5"
            },
            {
              "n": 93,
              "title": "[美특징주]SK하이닉스, AI 펀드 100억달러 투자 계획에 약보합 - 이데일리",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMigAFBVV95cUxQdXNPeHhQWHVwQmtOSzhsREtoYkhvRmFybUV3dm9yelZMOFRHRFppSzI2TGFRNlFCUDNrQ005bFpkN3p4UU1DeTBsTnNqWXA1dUloLThId2swN2x0UXVwbk1teTRpSUJpWFdDZS1EUHpKWU4tSUlhYTN5ZnljaG1CcA?oc=5"
            }
          ],
          "flags": [
            "원문에 없는 숫자 4"
          ],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-05",
          "rank_by_count": 5,
          "name": "아마존-비스트라 SMR 원전 협력",
          "easy": "아마존이 전력 수요를 감당하기 위해 비스트라와 손잡고 펜실베이니아주에 960MW 규모의 소형모듈원전(SMR)을 건설하기로 했습니다. 데이터센터 운영에 필요한 안정적인 전력을 확보하려는 움직임입니다.",
          "quote": "Texas approves Amazon-Vistra nuclear co-location deal",
          "member_count": 5,
          "sample_articles": [
            {
              "n": 110,
              "title": "[GAM]비스트라, 아마존과 20년 원전 동맹 ① 단순 수주 아닌 구조적 전환 - 뉴스핌",
              "source_name": "'원전 수주 SMR'",
              "link": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE1vWmd2Y1cxZWU3cEpoa1VEWlJ5aC0xdVRVZlk2NmV6WnJHd19oWmp3U3RGSUFfbUVVV0h5b21wU293M2xxbmFVOEFNVUFsbjdEc3k1SnhsUFhONmlO?oc=5"
            },
            {
              "n": 1263,
              "title": "X-energy, Amazon and Vistra Plan 960-MW SMR Project in Pennsylvania to Boost US Nuclear Power - CarbonCredits.com",
              "source_name": "구글뉴스-en '데이터센터 원전 전력계약'",
              "link": "https://news.google.com/rss/articles/CBMiuwFBVV95cUxNNk5aSGdqdnppa1FOdEF4UG95dHY3cG41MW8wUEJKTkVqS1hNMEloUUtjQ19PYjd1Z200eVRibUZEZ3kydWxxa3ZtaF9uTjRmM0R3Yk9RVmkyTXktQ0Zna2IxUWdDZzFYeTZQQ0lYcEtkWkxYUUlUU2FiaW4zcU5yckNiR0FWREVlekRrWXNqek0taWk1NlFOdmNORjBoVE9IOHFYc3IxLXFNUFVVUHBJNUxsY3Vna01TY25r?oc=5"
            },
            {
              "n": 1264,
              "title": "Amazon Goes Nuclear: What Its Power Deal Means for Vistra and X-Energy - inkl",
              "source_name": "구글뉴스-en '데이터센터 원전 전력계약'",
              "link": "https://news.google.com/rss/articles/CBMimwFBVV95cUxOamcyeHEtZl9pYlU3bXA2ZHM0akVSSy1Yalpia2pJNHROR3JFWTRoelFhLTJLSk1IS0MwaVFZRHdIcE5QM25kT1dmSkU2YnpfR29yYzFLMHU1TWdDOXRQM3puT3RBRkc5SW0xNzNsSG14dlJyOGFBLUZBNUk1aDJhRnJpMVlrWkRhYlJ6RU9DM0tCZ3YwSEVLTlRqTQ?oc=5"
            },
            {
              "n": 1265,
              "title": "Texas approves Amazon-Vistra nuclear co-location deal - https://megaproject.com/",
              "source_name": "구글뉴스-en '데이터센터 원전 전력계약'",
              "link": "https://news.google.com/rss/articles/CBMimAFBVV95cUxPTUZqMWppSVJIMVV6UmpnTld3VkF6WGtQS01vVGJoM012M043YkJqcHBVVDEwVzZmcnhMellVVVhheVlnUFpNSHVhVEstZUxLRVhvY1pHcG9TY3J0VlFiUGk1elAyZ3RjVnFDZTF6U2Z6V081amtQWG1SdU13ZGxZVTJJQkpPbzNZYjlLampZR3ZSYU53ZktFaA?oc=5"
            },
            {
              "n": 1266,
              "title": "Vistra, Amazon eye 960-MW X-energy SMR deployment in Pennsylvania - Utility Dive",
              "source_name": "구글뉴스-en '데이터센터 원전 전력계약'",
              "link": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxQcTJ1SXdDNEFvYy1KM2ZpVFlKZks0bUhQaW95TEVWVUlmNktXYkt1NDBTdi1lNTdjQzdDOUdvRzVwN05nWUgxUGtzVTNwejlPZWN3amtyMkpuY09uUjhEM1d4V0xqbU5NWkVPbnhPQkZaS01GSmVOUlVTSzhucFhFMEJTc3lSSG1aa2dkU1AwMEJuSVVTVjBtYm1DUk1jVXhyMWxrZmp3SGc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-06",
          "rank_by_count": 6,
          "name": "SK하이닉스 강남 신사옥 부지 매입",
          "easy": "SK하이닉스가 서울 강남구 르메르디앙 호텔 부지를 매입했습니다. 이곳에 신사옥을 지어 업무 공간을 확보하고, 현대건설에 1조 3천억 원 규모의 신용공여를 제공해 건설 사업을 지원할 계획입니다.",
          "quote": "SK하이닉스, 강남 르메르디앙 부지 샀다… 1.3조 신용공여 현대건설 숨통",
          "member_count": 4,
          "sample_articles": [
            {
              "n": 90,
              "title": "SK하이닉스, 강남 르메르디앙 부지 샀다… 1.3조 신용공여 현대건설 숨통 - Chosunbiz",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMihAFBVV95cUxQaEpaZXpCS2Q0MVRjWGVqSGpvcy1XX1dfUEtfYUZ6WFBIbjZVTHpHdHQ2dm5GeDdfN3NWY0QzOVJqbWM4WndObTkwTUpNTExZdEVqSndPMmdIQ3FkZWRfU1dySEg5dXBwTTNuVmdGQ0dZMGNycUUtSUE1bWFmWmp0N2puSC3SAZgBQVVfeXFMTmJZWmNseGRoak9VSVpVWU1LdEhxVDA2aTFXc1Qya3BfclZUMUVjQnhhY1laQkhhRW9MT3I0YzhYNVJzdklxT09lUXh2V0dxdlJSczFLdWNEV1NRbzZZUW5CVDJnNWpsWVNuSllIV0VmSzhVMVBCVlpNdTdpb0hLQl92Nzl"
            },
            {
              "n": 92,
              "title": "SK하이닉스, 옛 르메르디앙호텔 부지 매입…강남 신사옥 추진 - 연합뉴스",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFAxamgzdzk4TEE5SGQyY1lPZUdDdURqeF8zdHFlSTctaVVsUlRVd05aek9DM1VxaDZyMWpQbWR6Mm9yc3dLVkVndDFZUGl5V2x4d0Y5T01zZ2NkLTTSAWBBVV95cUxPTzNYWWZJTkdCME9KVXdtX3VuanpYQ3JBUEhYbDBWR21pWm4zOHdITWJBOHlrd1lCcnhTVE1jS1MxUG0ycHlETTJVRWxjd19OdVFueU1EUENxLVZwRF8zR3I?oc=5"
            },
            {
              "n": 94,
              "title": "[기업] SK하이닉스 서울 강남 부지 매입...\"신사옥 추진\" - YTN",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMidkFVX3lxTE9YaS1MbEFTLUJSSU4wOXF6MmpERHpoZklBUTI3NjNuUWtEQS1tSHpyNWRBNGF5WDV5NU9OV0g2OTRFcjItYzN5THFkTUJTck5xNVdTSW5XMmpkRUxpUWdyQ0JzanI0bjRpUzNiQ1I3NHl1TkdQcnc?oc=5"
            },
            {
              "n": 1028,
              "title": "SK하이닉스, 강남 신사옥 부지 샀다",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026122414291"
            }
          ],
          "flags": [
            "원문에 없는 숫자 1 3"
          ],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-07",
          "rank_by_count": 7,
          "name": "한은 기준금리 인상 시 집값 하락 전망",
          "easy": "한국은행이 기준금리를 0.75%p 올릴 경우, 2년 뒤 서울 아파트값이 최대 11.3% 하락할 수 있다는 분석을 내놨습니다. 금리 인상이 부동산 시장에 미칠 하방 압력을 경고한 셈입니다.",
          "quote": "한은 “기준금리 0.75%p 인상 시 수도권 집값 최대 11.3% 하락”",
          "member_count": 4,
          "sample_articles": [
            {
              "n": 162,
              "title": "한은 “기준금리 0.75%p 인상 시 수도권 집값 최대 11.3% 하락” - 뉴스21 통신",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMiVkFVX3lxTE92LUFSbU82RVdFTm96T0cxR0s2OGd4dm9zcFA1NHZVMnpTVlR1cXJlaXRTMnhUcUEwSmRuQnVsVmdBRGJrczR3ajhrcWdxaFZCRDZwbHdn?oc=5"
            },
            {
              "n": 164,
              "title": "[한은의 경고①] 금리 인상 땐…수도권 집값 9.6% 하락 - 자본시장뉴스",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE1vMjdPLWtWUHo3NE5hM1dQMG96SDJycXhWWkFqbW1rRklUUGY5VDBPc0g4bUYzeEUwNUNSMExnbi1BRGt5NV9mNzh4QTdPeGVJdHlCcEhOZlQzQXB2MXNnWGVXZExsNEZS?oc=5"
            },
            {
              "n": 167,
              "title": "한은 “금리 0.75%p 인상시 서울 집값 11.3% 하락 효과” - 대한경제",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMic0FVX3lxTE5QSDRNNzhPa2NpRHNBWEpKaGV6Y0pibmJxN3o3YUZRYmxSdFhSeVBmdmFUVWFXbkQ4dzlOa19xRE9JS05QNUZVTDlrWnBZaVRMY1hxcWJmZGlJVjBnY1RQT2xuSUUzZklBejZIMktiU3pVREU?oc=5"
            },
            {
              "n": 168,
              "title": "한은 \"기준금리 0.75%p 인상하면 서울 아파트값 2년 후 11.3% 하락\" - 엠투데이",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMib0FVX3lxTE02dEVST3lDamwzYm5PeFBIbHNkREdYVTZTQXgyY0NXeWZ3N04xSHZNd3NCckZPUWVXZ3Nld0RsTm1zV3FYYklrRXNGZ3RreXBKTGNVRVpaT3BsZVNwaHJkU01Kb3BRSnpiWmszeHkzQQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-08",
          "rank_by_count": 8,
          "name": "산업용 전기요금 지역 차등제",
          "easy": "내년 4월부터 수도권에서 멀수록 산업용 전기요금을 낮춰주는 지역 차등 요금제가 시행됩니다. 전력 생산지와 소비지 간의 거리에 따라 요금을 다르게 적용해 전력 수급 효율을 높이려는 취지입니다.",
          "quote": "산업용 전기요금, 내년 4월부터 수도권에서 멀수록 최대 17.4원 인하",
          "member_count": 3,
          "sample_articles": [
            {
              "n": 124,
              "title": "[공감경제] 수도권에서 멀수록 전기요금 저렴...산업용 지역요금제 내년 4월 시행 - BBS불교방송",
              "source_name": "'전기요금'",
              "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTE4zYjN4RFhad3RIVUdQeEJ0UklwWU1KTmE2ZFZoaFVPVEJTZnIwakNTbm9zeW5TQUpWNF94WlA5dnF5bjVZLVZEMEppekUxcUFtVm9weGNFRGdFdHA4Z1J3aUdpcDF1N2dkVVg4?oc=5"
            },
            {
              "n": 126,
              "title": "산업용 전기요금, 내년 4월부터 수도권서 멀수록 최대 17.4원 인하 - 냉동공조저널",
              "source_name": "'전기요금'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE8wcHRERVAybkJCQ1FtR2ItUnZMSGd4UjlHOGxpRGFFZXVyQ3UzSjFvMWpGM29TWWc3OURaRWhZeE5raS1fV01wRlJOYWQ2d3BxalJCRlZ2SHR4eFBRZUVQRGI3X2REV2ZCSXc?oc=5"
            },
            {
              "n": 127,
              "title": "수도권에서 멀수록 산업용 전기요금 낮아진다 - 기계설비신문",
              "source_name": "'전기요금'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE94SzFqMkZhU1U1MmxibGlzdlFFOE1wZHprQ0JnN1oteDljSGptRW9mMlFvdkFEcHFvMDBpbkhGUWZSUnFtOVBoblROVUJVSFRPWEdXRWRSOXFSQXNCQlQ0alpndF8wcmZNQ3BkVg?oc=5"
            }
          ],
          "flags": [
            "대표 제목 인용이 원문과 다름"
          ],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-09",
          "rank_by_count": 9,
          "name": "싱가포르 엔비디아 칩 밀수 기소",
          "easy": "싱가포르 검찰이 엔비디아의 AI 반도체를 중국으로 밀반입한 혐의로 메가스피드를 기소할 예정입니다. 미국의 대중 반도체 수출 통제를 우회하려는 시도에 대한 조치입니다.",
          "quote": "싱가포르 검찰, '엔비디아 칩 中 밀반입' 메가스피드 기소 예정",
          "member_count": 3,
          "sample_articles": [
            {
              "n": 103,
              "title": "싱가포르 검찰, '엔비디아 칩 中 밀반입' 메가스피드 기소 예정 - MBC 뉴스",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMidkFVX3lxTE9wTkVrSU1YRndKZE4xeVF4Qi0tYlpiREo2enhuOGRrU1RNQUhFckZ1QVNMUlBJMWdkRm1EYS1IdmYyTVFvZGsyQU1tcTFZeTZUaEYzbGZxMDNjU3l5MEstLWZKZzRJb0VHZldRM25WVEltRVpuRnfSAXZBVV95cUxQM05MRjNKS3NBTVlmUzRhbEFtRV9EUHFRZnpLMER0RkFDTFF2aHZuWkZ2VHJGVFMtZmY3aWZUWlFaRTYwR09MUS1ZckFabDhCLUpkU2pQUjg1M2xBU19LUVRtR1NwX1Q3X1M0Smlhc1FlM28wQmZn?oc=5"
            },
            {
              "n": 104,
              "title": "싱가포르, ’엔비디아 칩 밀수 의혹’ 메가스피드 기소 - 연합뉴스TV",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE5DM1gxeVFvVVcxdnFEZXJrN0lnRjZwUFY4RUZjRGJfeVFwczlBTnM3SFF4UXNIZEYyamtzRm9pQzRDemJGamgyRmd3VHU4UWNPZ0xfVm1OZ3RVVm1WZGJzWjAtWm5BTkU?oc=5"
            },
            {
              "n": 1153,
              "title": "싱가포르, 엔비디아 칩 밀수 의혹 관련 메가스피드 기소",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261224135800009"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-10",
          "rank_by_count": 10,
          "name": "한전 K-혁신성장 유공 표창",
          "easy": "한국전력이 산업통상자원부로부터 'K-혁신성장 유공' 장관 표창을 받았습니다. 재난 징후를 AI로 감지하는 등 위기관리 체계를 고도화한 성과를 인정받은 결과입니다.",
          "quote": "한국전력공사, ‘K-혁신성장 유공 포상’ 산업통상부 장관표창",
          "member_count": 3,
          "sample_articles": [
            {
              "n": 56,
              "title": "한국전력공사, ‘K-혁신성장 유공 포상’ 산업통상부 장관표창 - 글로벌뉴스통신GNA",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMidEFVX3lxTFA3anRTOUdId1VCS3JPbkJDZW1ZaWFNc1dpbmhrVGFvNW1ndUMzV0FDUGlpUnhVVVNKRmh4eXh6QVZSMlJIVXZLRExIWW1rb21Ka1J6WEQ0N0NKc2FkMlF6ZFpMWEVUb1dyeWdxTFVvS1czbnhk?oc=5"
            },
            {
              "n": 59,
              "title": "한국전력·LH, K-혁신성장 유공 장관표창·건설문화 혁신 우수사례 선정 - 라이센스뉴스",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTE1kZjhQb1VvRUV6S2dHa0JfWmEzTmdoLW51Z2dLbEpjdHNBc2VsYUpJWjI3Uk1sdXNBS0RpT1Q4dGxPNUtYNUVIaF9oWjhhZHpDRXlNSkdSQkhNYVN5RFUwemU2UERLM1pjOXdZ?oc=5"
            },
            {
              "n": 60,
              "title": "김동철의 한국전력, 'K-혁신성장 유공' 산업통상부 장관표창 - 팍스경제TV",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE8zQ19rNjRYeHpacHNocmtoMEZPZE9jUHJhLXhQNWpRWG54R1FZYmdzWnVsazV6Ql9nMmVRR0VZZXZBMVg1NEkwVjMzQ0N3VTBmUG55Y2JmQU5hOEY1dDBidlhjc1VXckla?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        }
      ]
    },
    "ch2_numbers": {
      "title": "챕터 2 · 숫자 (거푸집1)",
      "addr": "처리-1",
      "status": "돎 (AI 0콜 · 정규식 추출 + 공식 API 대조)",
      "counts": {
        "gate_in": {
          "val": 99,
          "source": "v2_secretary/결과/문앞/2026-12-25_문앞교통정리_길별.json"
        },
        "dart_day_total": {
          "val": 92,
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        "dart_contracts": {
          "val": 28,
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        "dart_others": {
          "val": 64,
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        "fred_series": {
          "val": 88,
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        "bok_rows_total": {
          "val": 83,
          "source": "v2_secretary/결과/거푸집1/한은_지표표.csv"
        },
        "bok_rows_day": {
          "val": 0,
          "source": "v2_secretary/결과/거푸집1/한은_지표표.csv"
        }
      },
      "dart_contracts": [
        {
          "company": "HDC",
          "market": "유가",
          "what": "단일판매ㆍ공급계약 체결",
          "amount_won": "1,033,339,804,000",
          "pct_of_sales": "24.9",
          "pct_check": "맞음",
          "counterparty": "",
          "region": "서울특별시 올림픽로 25 잠실운동장 일대",
          "period": "-~-",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800949",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "IPARK현대산업개발",
          "market": "유가",
          "what": "단일판매ㆍ공급계약 체결",
          "amount_won": "1,033,339,804,000",
          "pct_of_sales": "24.9",
          "pct_check": "맞음",
          "counterparty": "",
          "region": "서울특별시 올림픽로 25 잠실운동장 일대",
          "period": "-~-",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800943",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "일성건설",
          "market": "유가",
          "what": "단일판매ㆍ공급계약 체결",
          "amount_won": "24,349,848,000",
          "pct_of_sales": "5.37",
          "pct_check": "맞음",
          "counterparty": "",
          "region": "서울특별시 영등포구",
          "period": "2025-02-19~2028-11-14",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800929",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "서한",
          "market": "코스닥",
          "what": "대구 대명동 1226-6번지 일원 주상복합 신축공사",
          "amount_won": "183,820,000,000",
          "pct_of_sales": "28.49",
          "pct_check": "맞음",
          "counterparty": "어반에셋제삼차 주식회사",
          "region": "대구광역시 남구 대명동 1226-6번지 일원",
          "period": "2026-12-24~2031-02-23",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900880",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "동부건설",
          "market": "유가",
          "what": "단일판매ㆍ공급계약 체결",
          "amount_won": "321,325,000,000",
          "pct_of_sales": "18.27",
          "pct_check": "맞음",
          "counterparty": "",
          "region": "경기도 용인시 처인구 원삼면 독성리 일대",
          "period": "2027-02-01~2031-06-30",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800881",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "삼성물산",
          "market": "유가",
          "what": "단일판매ㆍ공급계약 체결",
          "amount_won": "2,315,400,000,000",
          "pct_of_sales": "5.68",
          "pct_check": "맞음",
          "counterparty": "",
          "region": "삼성전자 주식회사 평택사업장",
          "period": "2026-06-15~2027-07-31",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800810",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "이지스",
          "market": "코스닥",
          "what": "2027년 댐-하천 디지털트윈 물관리플랫폼 유지보수",
          "amount_won": "2,235,747,273",
          "pct_of_sales": "10.52",
          "pct_check": "맞음",
          "counterparty": "기후에너지환경부 한강홍수통제소",
          "region": "대한민국",
          "period": "2027-01-01~2027-12-31",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900803",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "금호건설",
          "market": "유가",
          "what": "단일판매ㆍ공급계약 체결",
          "amount_won": "369,049,930,000",
          "pct_of_sales": "18.28",
          "pct_check": "맞음",
          "counterparty": "",
          "region": "서울 송파구 올림픽로 25 잠실운동장 일대",
          "period": "-~-",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800762",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "인베니아",
          "market": "코스닥",
          "what": "단일판매ㆍ공급계약해지",
          "amount_won": "",
          "pct_of_sales": "11.46",
          "pct_check": "",
          "counterparty": "LG디스플레이(주)",
          "region": "",
          "period": "2020-01-31~2026-12-31",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900714",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "유캐스트",
          "market": "코스닥",
          "what": "차세대 통신단말_RF/안테나(ESA)-FR2외1건",
          "amount_won": "300,000,000",
          "pct_of_sales": "5.06",
          "pct_check": "맞음",
          "counterparty": "한화시스템",
          "region": "국내",
          "period": "2026-12-23~2027-06-30",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900541",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "유캐스트",
          "market": "코스닥",
          "what": "차세대 통신단말_차량형 기지국 송수신기 외",
          "amount_won": "1,299,000,000",
          "pct_of_sales": "21.89",
          "pct_check": "맞음",
          "counterparty": "한화시스템",
          "region": "국내",
          "period": "2026-12-23~2027-06-30",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900540",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "일신석재",
          "market": "유가",
          "what": "단일판매ㆍ공급계약 체결",
          "amount_won": "4,490,800,000",
          "pct_of_sales": "8.2",
          "pct_check": "맞음",
          "counterparty": "",
          "region": "서울시 강남구 압구정 에테르노 공사현장",
          "period": "2026-12-24~2027-10-31",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800578",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "DKME",
          "market": "유가",
          "what": "단일판매ㆍ공급계약 체결",
          "amount_won": "7,500,878,640",
          "pct_of_sales": "5.62",
          "pct_check": "맞음",
          "counterparty": "",
          "region": "해외",
          "period": "2026-12-24~2028-03-23",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800412",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "넥사다이내믹스",
          "market": "코스닥",
          "what": "디스플레이 제조 장비",
          "amount_won": "5,834,552,000",
          "pct_of_sales": "44.84",
          "pct_check": "맞음",
          "counterparty": "Suzhou China Star Optoelectronics Display Co., Ltd.",
          "region": "중국",
          "period": "2026-12-24~2027-05-31",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900407",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "한국종합기술",
          "market": "유가",
          "what": "단일판매ㆍ공급계약 체결",
          "amount_won": "35,743,000,000",
          "pct_of_sales": "8.66",
          "pct_check": "맞음",
          "counterparty": "",
          "region": "경기도 양주시 은현면 용암리 일대",
          "period": "2027-01-01~2028-03-31",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800396",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "진로발효",
          "market": "코스닥",
          "what": "유동성공급계약의 체결",
          "amount_won": "",
          "pct_of_sales": "",
          "pct_check": "",
          "counterparty": "",
          "region": "",
          "period": "~",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900322",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "YW",
          "market": "코스닥",
          "what": "유동성공급계약의 체결",
          "amount_won": "",
          "pct_of_sales": "",
          "pct_check": "",
          "counterparty": "",
          "region": "",
          "period": "~",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900296",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "세보엠이씨",
          "market": "코스닥",
          "what": "용인 구축공사2",
          "amount_won": "80,789,000,000",
          "pct_of_sales": "11.29",
          "pct_check": "맞음",
          "counterparty": "에스케이에코플랜트 주식회사",
          "region": "대한민국",
          "period": "2026-12-08~2027-11-30",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900263",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "GS건설",
          "market": "유가",
          "what": "단일판매ㆍ공급계약 체결",
          "amount_won": "1,402,506,000,000",
          "pct_of_sales": "11.26",
          "pct_check": "맞음",
          "counterparty": "",
          "region": "서울특별시 노원구 중계동 30-3 일원",
          "period": "2026-08-28~2030-09-30",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800267",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "메쎄이상",
          "market": "코스닥",
          "what": "유동성공급계약의 체결",
          "amount_won": "",
          "pct_of_sales": "",
          "pct_check": "",
          "counterparty": "",
          "region": "",
          "period": "~",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900241",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "HL홀딩스",
          "market": "유가",
          "what": "단일판매ㆍ공급계약 체결",
          "amount_won": "106,202,631,000",
          "pct_of_sales": "6.10",
          "pct_check": "맞음",
          "counterparty": "",
          "region": "서울특별시 도봉구 창동715-24번지 일원",
          "period": "-~-",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800192",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "HL D&I",
          "market": "유가",
          "what": "단일판매ㆍ공급계약 체결",
          "amount_won": "106,202,631,000",
          "pct_of_sales": "6.10",
          "pct_check": "맞음",
          "counterparty": "",
          "region": "서울특별시 도봉구 창동715-24번지 일원",
          "period": "-~-",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800174",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "제이티",
          "market": "코스닥",
          "what": "Sorter",
          "amount_won": "4,680,000,000",
          "pct_of_sales": "12.19",
          "pct_check": "맞음",
          "counterparty": "에스케이하이닉스",
          "region": "경기도 이천시",
          "period": "2026-12-23~2027-09-30",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900187",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "혜인",
          "market": "유가",
          "what": "단일판매ㆍ공급계약 체결",
          "amount_won": "29,490,000,000",
          "pct_of_sales": "12.20",
          "pct_check": "맞음",
          "counterparty": "",
          "region": "경기도 안산시 단원구 성곡동",
          "period": "2026-12-23~2029-02-28",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800171",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "동아제약",
          "market": "유가",
          "what": "단일판매ㆍ공급계약 체결",
          "amount_won": "30,534,784,347",
          "pct_of_sales": "29.44",
          "pct_check": "맞음",
          "counterparty": "",
          "region": "글로벌 제약사",
          "period": "2026-12-24~2029-12-24",
          "changes": "",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800151",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        }
      ],
      "dart_others": [
        {
          "company": "육일씨엔에쓰",
          "market": "코스닥",
          "kind": "최대주주변경을수반하는주식담보제공계약체결",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900951",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "삼립",
          "market": "유가",
          "kind": "타인에대한채무보증결정",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800941",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "GS건설",
          "market": "유가",
          "kind": "중대재해발생",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800938",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "대동",
          "market": "유가",
          "kind": "회생절차개시신청(종속회사의주요경영사항)",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800932",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "싸이토젠",
          "market": "코스닥",
          "kind": "전환가액의조정 (제7회차)",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900888",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "모아데이타",
          "market": "코스닥",
          "kind": "주권매매거래정지기간변경 (상장적격성 실질심사 대상 결정)",
          "changes": "",
          "numbers": "",
          "body_from": "공시 화면",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900897",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "에스아이리소스",
          "market": "코스닥",
          "kind": "기타시장안내 (상장폐지 관련 이의신청서 접수)",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900890",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "아이윈",
          "market": "코스닥",
          "kind": "전환사채(해외전환사채포함)발행후만기전사채취득",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900889",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "이오플로우",
          "market": "코스닥",
          "kind": "소송등의판결ㆍ결정(일정금액이상의청구) (기존 판결 취소 및 판결 등록 명령)",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900834",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "파이온엑스",
          "market": "코스닥",
          "kind": "조회공시요구(현저한시황변동)에대한답변(미확정)",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900849",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "모아데이타",
          "market": "코스닥",
          "kind": "기타시장안내 (상장적격성 실질심사 대상 결정 )",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900843",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "씨씨에스",
          "market": "코스닥",
          "kind": "소송등의판결ㆍ결정 (증거보전)",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900828",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "육일씨엔에쓰",
          "market": "코스닥",
          "kind": "타법인주식및출자증권취득결정",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900715",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "코아스템켐온",
          "market": "코스닥",
          "kind": "최대주주변경을수반하는주식담보제공계약체결",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900710",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "라메디텍",
          "market": "코스닥",
          "kind": "주요사항보고서(자기전환사채만기전취득결정)",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224000563",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "휴림에이텍",
          "market": "코스닥",
          "kind": "조회공시요구(현저한시황변동)에대한답변(미확정)",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900770",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "에쓰씨엔지니어링",
          "market": "유가",
          "kind": "전환가액ㆍ신주인수권행사가액ㆍ교환가액의조정(안내공시)",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800797",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "평화홀딩스",
          "market": "유가",
          "kind": "타인에대한담보제공결정(자회사의 주요경영사항)",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800736",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "바이오비쥬",
          "market": "코스닥",
          "kind": "주요사항보고서(타법인주식및출자증권양수결정)",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224000533",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "앱튼",
          "market": "코스닥",
          "kind": "전환가액의조정 (제10회차, 제11회차)",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900750",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "금양그린파워",
          "market": "코스닥",
          "kind": "타법인주식및출자증권취득결정",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900629",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "삼천당제약",
          "market": "코스닥",
          "kind": "주요사항보고서(신주인수권부사채권발행결정)",
          "changes": "",
          "numbers": "종류 신주인수권부사채 · 사채 권면총액(원) 7,000,000,000 · 표면이자율(%) 0.0 · 만기이자율(%) 1.0 · 사채 만기일 2030년 01월 22일 · 행사·교환가액(원) 191,265 · 목적: 운영(원) 7,000,000,000",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224000530",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "평화산업",
          "market": "유가",
          "kind": "타인에대한담보제공결정",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800562",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "삼천당제약",
          "market": "코스닥",
          "kind": "주요사항보고서(전환사채권발행결정)",
          "changes": "",
          "numbers": "종류 전환사채 · 사채 권면총액(원) 10,000,000,000 · 표면이자율(%) 0.0 · 만기이자율(%) 1.0 · 사채 만기일 2030년 01월 05일 · 전환가액(원) 191,265 · 전환 주식 종류 삼천당제약(주) 기명식 보통주 · 전환 주식 수 52,283 · 주식총수 대비(%) 0.22 · 전환청구 시작 2028년 01월 06일 · 전환청구 끝 2029년 12월 05일 · 목적: 운영(원) 10,000,000,000",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224000520",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "에이엔피",
          "market": "유가",
          "kind": "타법인주식및출자증권처분결정",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224800686",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "이원컴포텍",
          "market": "코스닥",
          "kind": "증권발행결과(자율공시) (제3자배정 유상증자)",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900620",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "애드바이오텍",
          "market": "코스닥",
          "kind": "주요사항보고서(타법인주식및출자증권양도결정)",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224000461",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "성원에너텍",
          "market": "코스닥",
          "kind": "[기재정정]회생절차개시결정",
          "changes": "7. 기타 투자판단에 참고할사항: 6. 회생계획안의 제출기간을 2026. 12. 24.까지로 한다. → 6. 회생계획안의 제출기간을 2027. 01. 21.까지로 한다.",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900659",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "이녹스첨단소재",
          "market": "코스닥",
          "kind": "기업가치제고계획(자율공시) (2026년 이행현황)",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900583",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "CSA 코스믹",
          "market": "코스닥",
          "kind": "주요사항보고서(자기전환사채만기전취득결정)",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224000498",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "신한카드",
          "market": "기타",
          "kind": "주요사항보고서(자본으로인정되는채무증권발행결정)",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224000493",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "에이비온",
          "market": "코스닥",
          "kind": "투자판단관련주요경영사항 (ABN501 공동개발 및 라이선스 계약 해지)",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900471",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "캐스텍코리아",
          "market": "코스닥",
          "kind": "소송등의제기ㆍ신청(경영권분쟁소송) (주주총회결의취소)(항소)",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900573",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "녹십자홀딩스",
          "market": "유가",
          "kind": "자기주식처분결과보고서",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224000475",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "SBI인베스트먼트",
          "market": "코스닥",
          "kind": "주권매매거래정지 (주식의 병합, 분할 등 전자등록 변경, 말소)",
          "changes": "",
          "numbers": "",
          "body_from": "제목만(원문 못 읽음 SSLError)",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900576",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "모바일어플라이언스",
          "market": "코스닥",
          "kind": "주권매매거래정지기간변경 (주식의 병합, 분할 등 전자등록 변경, 말소)",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900546",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "MSDI",
          "market": "코스닥",
          "kind": "주요사항보고서(자기전환사채만기전취득결정)",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224000374",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "대양전기공업",
          "market": "코스닥",
          "kind": "자기주식처분결과보고서",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224000416",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "HLB펩",
          "market": "코스닥",
          "kind": "증권발행결과(자율공시) (제3자배정 유상증자)",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224900486",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        },
        {
          "company": "헥토파이낸셜",
          "market": "코스닥",
          "kind": "자기주식처분결과보고서",
          "changes": "",
          "numbers": "",
          "body_from": "공식 API",
          "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261224000407",
          "addr": "처리-1",
          "source": "v2_secretary/결과/거푸집1/DART_공시표.csv"
        }
      ],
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
          "date": "2026-11-27",
          "value": "23.81",
          "unit": "점",
          "prev_date": "2026-11-26",
          "prev_value": "26.8",
          "change": "-2.99",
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
          "date": "2026-11-27",
          "value": "3.68",
          "unit": "%p",
          "prev_date": "2026-11-26",
          "prev_value": "3.77",
          "change": "-0.09",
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
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-11-27",
          "value": "4.94",
          "unit": "%",
          "prev_date": "2026-11-25",
          "prev_value": "4.85",
          "change": "+0.09",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "VIXCLS",
          "name": "미국 변동성 지수 VIX(흔히 '공포지수')",
          "date": "2026-11-30",
          "value": "21.96",
          "unit": "점",
          "prev_date": "2026-11-27",
          "prev_value": "23.81",
          "change": "-1.85",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "T10Y2Y",
          "name": "미국 장단기 금리차(10년-2년)",
          "date": "2026-11-30",
          "value": "0.19",
          "unit": "%p",
          "prev_date": "2026-11-27",
          "prev_value": "0.25",
          "change": "-0.06",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "BAMLH0A0HYM2",
          "name": "미국 하이일드 채권 가산금리",
          "date": "2026-11-30",
          "value": "3.6",
          "unit": "%p",
          "prev_date": "2026-11-27",
          "prev_value": "3.68",
          "change": "-0.08",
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
          "date": "2026-12-01",
          "value": "5.06",
          "unit": "%",
          "prev_date": "2026-11-30",
          "prev_value": "4.93",
          "change": "+0.13",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "VIXCLS",
          "name": "미국 변동성 지수 VIX(흔히 '공포지수')",
          "date": "2026-12-02",
          "value": "18.38",
          "unit": "점",
          "prev_date": "2026-12-01",
          "prev_value": "19.26",
          "change": "-0.88",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "T10Y2Y",
          "name": "미국 장단기 금리차(10년-2년)",
          "date": "2026-12-02",
          "value": "0.21",
          "unit": "%p",
          "prev_date": "2026-12-01",
          "prev_value": "0.22",
          "change": "-0.01",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "BAMLH0A0HYM2",
          "name": "미국 하이일드 채권 가산금리",
          "date": "2026-12-02",
          "value": "3.48",
          "unit": "%p",
          "prev_date": "2026-12-01",
          "prev_value": "3.51",
          "change": "-0.03",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "VIXCLS",
          "name": "미국 변동성 지수 VIX(흔히 '공포지수')",
          "date": "2026-12-03",
          "value": "18.46",
          "unit": "점",
          "prev_date": "2026-12-02",
          "prev_value": "18.38",
          "change": "+0.08",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "BAMLH0A0HYM2",
          "name": "미국 하이일드 채권 가산금리",
          "date": "2026-12-03",
          "value": "3.48",
          "unit": "%p",
          "prev_date": "2026-12-02",
          "prev_value": "3.48",
          "change": "+0",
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
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-12-03",
          "value": "5.08",
          "unit": "%",
          "prev_date": "2026-12-02",
          "prev_value": "5.07",
          "change": "+0.01",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DEXKOUS",
          "name": "원/달러 환율",
          "date": "2026-11-23",
          "value": "1343.12",
          "unit": "원",
          "prev_date": "2026-11-20",
          "prev_value": "1342.41",
          "change": "+0.71",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "VIXCLS",
          "name": "미국 변동성 지수 VIX(흔히 '공포지수')",
          "date": "2026-12-04",
          "value": "21.67",
          "unit": "점",
          "prev_date": "2026-12-03",
          "prev_value": "18.46",
          "change": "+3.21",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "T10Y2Y",
          "name": "미국 장단기 금리차(10년-2년)",
          "date": "2026-12-04",
          "value": "0.22",
          "unit": "%p",
          "prev_date": "2026-12-03",
          "prev_value": "0.22",
          "change": "+0",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "BAMLH0A0HYM2",
          "name": "미국 하이일드 채권 가산금리",
          "date": "2026-12-04",
          "value": "3.55",
          "unit": "%p",
          "prev_date": "2026-12-03",
          "prev_value": "3.48",
          "change": "+0.07",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "VIXCLS",
          "name": "미국 변동성 지수 VIX(흔히 '공포지수')",
          "date": "2026-12-10",
          "value": "26.23",
          "unit": "점",
          "prev_date": "2026-12-09",
          "prev_value": "20.73",
          "change": "+5.5",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "BAMLH0A0HYM2",
          "name": "미국 하이일드 채권 가산금리",
          "date": "2026-12-10",
          "value": "3.76",
          "unit": "%p",
          "prev_date": "2026-12-09",
          "prev_value": "3.65",
          "change": "+0.11",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-12-10",
          "value": "4.93",
          "unit": "%",
          "prev_date": "2026-12-09",
          "prev_value": "4.92",
          "change": "+0.01",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DEXKOUS",
          "name": "원/달러 환율",
          "date": "2026-12-04",
          "value": "1317.46",
          "unit": "원",
          "prev_date": "2026-12-03",
          "prev_value": "1319.51",
          "change": "-2.05",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "VIXCLS",
          "name": "미국 변동성 지수 VIX(흔히 '공포지수')",
          "date": "2026-12-11",
          "value": "23.25",
          "unit": "점",
          "prev_date": "2026-12-10",
          "prev_value": "26.23",
          "change": "-2.98",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "T10Y2Y",
          "name": "미국 장단기 금리차(10년-2년)",
          "date": "2026-12-11",
          "value": "0.14",
          "unit": "%p",
          "prev_date": "2026-12-10",
          "prev_value": "0.15",
          "change": "-0.01",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "BAMLH0A0HYM2",
          "name": "미국 하이일드 채권 가산금리",
          "date": "2026-12-11",
          "value": "3.8",
          "unit": "%p",
          "prev_date": "2026-12-10",
          "prev_value": "3.76",
          "change": "+0.04",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-12-14",
          "value": "4.86",
          "unit": "%",
          "prev_date": "2026-12-11",
          "prev_value": "4.88",
          "change": "-0.02",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "VIXCLS",
          "name": "미국 변동성 지수 VIX(흔히 '공포지수')",
          "date": "2026-12-15",
          "value": "25.4",
          "unit": "점",
          "prev_date": "2026-12-14",
          "prev_value": "24.61",
          "change": "+0.79",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "T10Y2Y",
          "name": "미국 장단기 금리차(10년-2년)",
          "date": "2026-12-15",
          "value": "0.17",
          "unit": "%p",
          "prev_date": "2026-12-14",
          "prev_value": "0.14",
          "change": "+0.03",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "BAMLH0A0HYM2",
          "name": "미국 하이일드 채권 가산금리",
          "date": "2026-12-15",
          "value": "3.91",
          "unit": "%p",
          "prev_date": "2026-12-14",
          "prev_value": "3.85",
          "change": "+0.06",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-12-16",
          "value": "4.9",
          "unit": "%",
          "prev_date": "2026-12-15",
          "prev_value": "4.84",
          "change": "+0.06",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "T10Y2Y",
          "name": "미국 장단기 금리차(10년-2년)",
          "date": "2026-12-17",
          "value": "0.18",
          "unit": "%p",
          "prev_date": "2026-12-16",
          "prev_value": "0.19",
          "change": "-0.01",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "VIXCLS",
          "name": "미국 변동성 지수 VIX(흔히 '공포지수')",
          "date": "2026-12-17",
          "value": "20.38",
          "unit": "점",
          "prev_date": "2026-12-16",
          "prev_value": "23.77",
          "change": "-3.39",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "BAMLH0A0HYM2",
          "name": "미국 하이일드 채권 가산금리",
          "date": "2026-12-17",
          "value": "3.71",
          "unit": "%p",
          "prev_date": "2026-12-16",
          "prev_value": "3.89",
          "change": "-0.18",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-12-17",
          "value": "4.99",
          "unit": "%",
          "prev_date": "2026-12-16",
          "prev_value": "4.9",
          "change": "+0.09",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DEXKOUS",
          "name": "원/달러 환율",
          "date": "2026-12-11",
          "value": "1325.28",
          "unit": "원",
          "prev_date": "2026-12-10",
          "prev_value": "1330.71",
          "change": "-5.43",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "VIXCLS",
          "name": "미국 변동성 지수 VIX(흔히 '공포지수')",
          "date": "2026-12-18",
          "value": "17.39",
          "unit": "점",
          "prev_date": "2026-12-17",
          "prev_value": "20.38",
          "change": "-2.99",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "T10Y2Y",
          "name": "미국 장단기 금리차(10년-2년)",
          "date": "2026-12-18",
          "value": "0.17",
          "unit": "%p",
          "prev_date": "2026-12-17",
          "prev_value": "0.18",
          "change": "-0.01",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "BAMLH0A0HYM2",
          "name": "미국 하이일드 채권 가산금리",
          "date": "2026-12-18",
          "value": "3.65",
          "unit": "%p",
          "prev_date": "2026-12-17",
          "prev_value": "3.71",
          "change": "-0.06",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-12-18",
          "value": "4.98",
          "unit": "%",
          "prev_date": "2026-12-17",
          "prev_value": "4.99",
          "change": "-0.01",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "VIXCLS",
          "name": "미국 변동성 지수 VIX(흔히 '공포지수')",
          "date": "2026-12-21",
          "value": "17",
          "unit": "점",
          "prev_date": "2026-12-18",
          "prev_value": "17.39",
          "change": "-0.39",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "T10Y2Y",
          "name": "미국 장단기 금리차(10년-2년)",
          "date": "2026-12-21",
          "value": "0.16",
          "unit": "%p",
          "prev_date": "2026-12-18",
          "prev_value": "0.17",
          "change": "-0.01",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "BAMLH0A0HYM2",
          "name": "미국 하이일드 채권 가산금리",
          "date": "2026-12-21",
          "value": "3.57",
          "unit": "%p",
          "prev_date": "2026-12-18",
          "prev_value": "3.65",
          "change": "-0.08",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-12-21",
          "value": "5.02",
          "unit": "%",
          "prev_date": "2026-12-18",
          "prev_value": "4.98",
          "change": "+0.04",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "VIXCLS",
          "name": "미국 변동성 지수 VIX(흔히 '공포지수')",
          "date": "2026-12-22",
          "value": "17.35",
          "unit": "점",
          "prev_date": "2026-12-21",
          "prev_value": "17",
          "change": "+0.35",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "T10Y2Y",
          "name": "미국 장단기 금리차(10년-2년)",
          "date": "2026-12-22",
          "value": "0.17",
          "unit": "%p",
          "prev_date": "2026-12-21",
          "prev_value": "0.16",
          "change": "+0.01",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "BAMLH0A0HYM2",
          "name": "미국 하이일드 채권 가산금리",
          "date": "2026-12-22",
          "value": "3.58",
          "unit": "%p",
          "prev_date": "2026-12-21",
          "prev_value": "3.57",
          "change": "+0.01",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "FEDFUNDS",
          "name": "미국 실효 기준금리(월평균)",
          "date": "2026-11-01",
          "value": "3.88",
          "unit": "%",
          "prev_date": "2026-10-01",
          "prev_value": "3.88",
          "change": "+0",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "CPIAUCSL",
          "name": "미국 소비자물가 상승률(1년 전 대비)",
          "date": "2026-11-01",
          "value": "3.733",
          "unit": "%",
          "prev_date": "2026-09-01",
          "prev_value": "3.717",
          "change": "+0.02",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "UNRATE",
          "name": "미국 실업률",
          "date": "2026-11-01",
          "value": "4",
          "unit": "%",
          "prev_date": "2026-10-01",
          "prev_value": "4.1",
          "change": "-0.1",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "PAYEMS",
          "name": "미국 비농업 일자리 증감(전월 대비)",
          "date": "2026-11-01",
          "value": "-6",
          "unit": "천 명",
          "prev_date": "2026-10-01",
          "prev_value": "144",
          "change": "",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DGS10",
          "name": "미국 10년 국채 금리",
          "date": "2026-12-22",
          "value": "5.02",
          "unit": "%",
          "prev_date": "2026-12-21",
          "prev_value": "5.02",
          "change": "+0",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "DEXKOUS",
          "name": "원/달러 환율",
          "date": "2026-12-18",
          "value": "1341.06",
          "unit": "원",
          "prev_date": "2026-12-17",
          "prev_value": "1343.68",
          "change": "-2.62",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "VIXCLS",
          "name": "미국 변동성 지수 VIX(흔히 '공포지수')",
          "date": "2026-12-23",
          "value": "15.68",
          "unit": "점",
          "prev_date": "2026-12-22",
          "prev_value": "17.35",
          "change": "-1.67",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "T10Y2Y",
          "name": "미국 장단기 금리차(10년-2년)",
          "date": "2026-12-23",
          "value": "0.17",
          "unit": "%p",
          "prev_date": "2026-12-22",
          "prev_value": "0.17",
          "change": "+0",
          "addr": "인풋-5",
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        {
          "series": "BAMLH0A0HYM2",
          "name": "미국 하이일드 채권 가산금리",
          "date": "2026-12-23",
          "value": "3.55",
          "unit": "%p",
          "prev_date": "2026-12-22",
          "prev_value": "3.58",
          "change": "-0.03",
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
          "val": 32,
          "source": "v2_secretary/결과/문앞/2026-12-25_문앞교통정리_길별.json"
        },
        "summarized_today": {
          "val": 30,
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        "bad_numbers_today": {
          "val": 2,
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        "fed_speeches_total": {
          "val": 36,
          "source": "v2_secretary/결과/연준연설/"
        }
      },
      "items": [
        {
          "id": "i2bf77df588",
          "source_name": "국회 보도자료 RSS",
          "kind": "국회 보도자료",
          "writer": "국회",
          "title": "「외국인 인구 변화의 지역별 차이」 발간",
          "easy1_title": "외국인 인구의 지역별 분포와 변화를 살펴봤습니다",
          "easy1_desc": "국회예산정책처(처장 이신우)가 12월 24일(월)에 낸 보고서를 뜯어봤더니, 최근 외국인 인구는 취업자격 체류 외국인과 외국국적동포가 큰 비중을 차지하는 가운데 유학생과 전문인력을 중심으로 늘어났다고 해요. 외국국적동포는 주로 수도권에 몰려 있고, 취업자격 체류 외국인은 대부분 지역에서 제조업에 몰려 있으면서도 지역별 산업구조에 따라 차이를 보인다는 겁니다. 쉽게 말하면, 지역마다 외국인 인구의 성격과 쓰임새가 다르다는 말이에요.",
          "easy2_title": "비수도권을 중심으로 외국인 인구가 더 빠르게 늘어날 거라 봤습니다",
          "easy2_desc": "앞으로 장래 외국인 인구가 어떻게 바뀔지 살펴봤더니, 비수도권을 중심으로 빠르게 늘어나서 2045년에는 비수도권의 외국인 인구가 수도권을 넘어설 것으로 전망했다고 해요. 이렇게 되면 일부 도지역의 외국인 인구 비중이 10% 내외로 높아지면서, 내국인 인구감소에 따른 생산연령인구 감소 효과를 일부 완화할 수 있다는 장점이 있다는 겁니다. 대신 주거와 교육, 보건과 복지 같은 다양한 행정·재정 수요가 늘어난다는 점도 함께 따라온다는 말이에요.",
          "topic": "최근 외국인 인구의 지역별 분포와 변화를 살펴보고, 장래 외국인 인구 변화가 지역의 인구구성에 미칠 영향을 검토한 보고서에 대한 내용이에요.",
          "points": [
            "외국인 인구의 최근 동향: 외국인 인구의 체류목적별과 지역별 분포를 살펴봤더니, 취업자격 체류 외국인과 외국국적동포가 큰 비중을 차지하면서 최근에는 유학생과 전문인력을 중심으로는 늘어났다고 해요. 외국국적동포는 주로 수도권에 분포하고, 취업자격 체류 외국인은 대부분 지역에서 제조업에 밀집되어 있으나 지역별 산업구조에 따른 차이를 보인다는 겁니다.",
            "장래 외국인 인구 전망: 장래 외국인 인구 변화를 전망해 봤더니, 비수도권을 중심으로 빠르게 늘어나서 2045년에는 비수도권의 외국인 인구가 수도권을 넘어설 것이라고 봤어요. 이에 따라 일부 도지역의 외국인 인구 비중이 10% 내외로 높아지고, 내국인 인구감소에 따른 생산연령인구 감소 효과를 일부 완화할 것으로 예상한다는 말이에요.",
            "정부와 지자체의 정책 과제: 외국인 인구 증가는 체류목적과 정주 특성에 따라 주거와 교육, 보건과 복지 등 다양한 행정·재정 수요를 수반할 수 있다고 해요. 그래서 이에 적절히 대응할 수 있도록 정부와 지방자치단체의 사전 점검과 대비가 필요하다고 국회예산정책처는 밝혔다는 겁니다."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "",
          "body_chars": "839",
          "link": "https://www.assembly.go.kr/portal/bbs/B0000051/view.do?menuNo=600091&pageIndex=1&pageUnit=20&nttId=5367813",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "i9ebaa8fee5",
          "source_name": "산업부 보도 RSS(POST)",
          "kind": "산업통상부 보도자료",
          "writer": "산업통상부",
          "title": "(참고자료)14차 최고가격 동결, 정유사 3분기 손실보전금액 확정",
          "easy1_title": "기름값 최고가격을 지난번과 똑같이 유지합니다",
          "easy1_desc": "산업통상부가 12월 25일부터 적용될 14차 석유 최고가격을 지난 13차와 같은 수준으로 묶어두기로 했는데요. 휘발유는 리터당 1,724원, 경유는 1,713원, 등유는 1,320원으로 정해진 겁니다. 중동 지역의 긴장 상황이 계속되고는 있지만, 국제 유가가 배럴당 90불대에서 비교적 안정적으로 움직이고 있어 굳이 가격을 올릴 필요가 없다고 판단한 셈이에요.",
          "easy2_title": "정유사들이 입은 손실을 나라에서 보전해 줍니다",
          "easy2_desc": "정부가 2026년 3분기 동안 석유를 팔면서 손해를 본 5개 정유사에 총 1조 78억 원을 주기로 확정했습니다. 이건 석유제품을 만들고 파는 데 들어간 원가와 적정 마진을 따져서 계산한 금액인데요. 원래 정해진 원칙에 따라 보전해 주는 것이며, 이 돈은 올해 안으로 각 정유사에 지급될 예정이라는 겁니다.",
          "topic": "국제 유가 안정세에 따른 석유 최고가격 동결과 정유사 손실보전금액 확정에 관한 내용입니다.",
          "points": [
            "석유 최고가격 동결: 국제 유가가 배럴당 90불 수준을 유지하고 제품 가격도 안정적인 흐름을 보이면서 14차 최고가격을 동결했습니다. 향후 2주간 이 가격이 적용될 예정인데, 시장 상황이 어떻게 변하느냐에 따라 나중에 바뀔 수도 있다는 겁니다.",
            "최고가격제 정상화 검토: 정부는 지금처럼 국제 유가가 안정된 상태가 계속된다면 최고가격제도를 단계적으로 정상화하겠다고 밝혔습니다. 중동 정세나 민생에 미치는 영향 등을 종합적으로 살펴보고 있으며, 특히 휘발유 가격이 안정적이라 연말까지 시장을 면밀히 점검할 계획이에요.",
            "정유사 손실보전금 확정: SK에너지, GS칼텍스, S-OIL, HD현대오일뱅크, 한화토탈에너지스 등 5개 정유사에 3분기 손실보전금 1조 78억 원을 지급하기로 했습니다. 원가 기반 원칙에 따라 생산과 판매에 투입된 비용과 적정 마진을 고려해 금액을 산정했다는 설명입니다."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "",
          "body_chars": "1792",
          "link": "https://www.motir.go.kr/kor/article/ATCLe0854704d/172585/view",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "i596a93ac89",
          "source_name": "미국 연방관보(무역·에너지·원자력 기관)",
          "kind": "미국 연방관보 공고",
          "writer": "미국 연방관보",
          "title": "Northern States Power Company; Prairie Island Nuclear Generating Plant, Units 1 and 2; Subsequent License Renewal Application",
          "easy1_title": "프레리 아일랜드 원전 면허를 20년 더 연장해 달라고 신청했거든요",
          "easy1_desc": "노던 스테이츠 파워 컴퍼니(Northern States Power Company)에서 프레리 아일랜드 원자력 발전소(Prairie Island Nuclear Generating Plant) 1호기와 2호기를 앞으로 20년 더 돌릴 수 있게 해 달라고 면허 갱신 신청서를 냈는데요, 그걸 원자력규제위원회(NRC)에서 검토해 봤더니 심사에 넘기기에 충분하다고 판단했다는 거예요. 그래서 정식으로 접수해서 서류 심사를 시작하게 됐다는 말입니다. 쉽게 말하면, 원전 수명을 늘리기 위한 첫 단추가 잘 꿰어진 셈이라는 말이에요.",
          "easy2_title": "지금부터 2월 11일까지 청문회를 열어달라고 신청할 수 있습니다",
          "easy2_desc": "이번 일로 이익이 침해될 수 있는 사람이 있다면 2027년 2월 11일까지 청문회를 열어달라고 요청하거나 참가 신청을 할 수 있다고 안내했는데요, 방법은 위원회의 전자 접수 시스템을 통해서 정해진 절차대로 서류를 내야 한다는 계획이에요. 기간을 지켜야 한다는 장점이 있는데, 대신 까다로운 전자 서류 절차를 직접 거쳐야 한다는 점도 같이 따라온다는 겁니다.",
          "topic": "미국 원자력규제위원회가 노던 스테이츠 파워 컴퍼니의 프레리 아일랜드 원전 1·2호기 수명 연장 신청을 접수하고, 이에 대한 심사 및 청문회 참여 절차를 안내한 공고예요.",
          "points": [
            "원전 면허 갱신 신청 접수: 노던 스테이츠 파워 컴퍼니가 3,354 메가와트 열랑 규모의 프레리 아일랜드 1호기와 2호기를 추가로 20년 더 운영하기 위해 신청서를 냈는데요, 원자력규제위원회 직원들이 살펴보니까 규정에 맞는 정보가 들어 있어서 서류 심사 단계로 넘어갔다는 거예요. 뭔 소리냐면, 본격적인 검토를 시작할 준비가 끝났다는 말이에요.",
            "안전성과 환경 영향 심사 기준: 위원회가 면허를 실제로 내주려면 노후화가 시설에 미치는 영향을 잘 관리하는지 따져봐야 하고, 환경 영향 평가서도 따로 준비해야 한다는 규정을 지켜야 하는데요, 이러한 조건들을 모두 만족하는지 꼼꼼하게 들여다보겠다는 계획이에요. 서류를 받아들였다고 해서 바로 면허가 나온다는 뜻은 아니라는 겁니다.",
            "청문회 참여와 전자 접수 방법: 이해관계가 있는 개인이나 지방자치단체 같은 곳에서는 2027년 2월 11일까지 청문회 개최를 요구할 수 있다고 밝혔는데요, 이때 모든 서류는 인터넷 전자 접수 시스템을 통해서만 내야 하므로 미리 디지털 인증서를 받아야 한다는 거예요. 쉽게 말하면, 참여하려면 정해진 기한과 방식을 정확히 지켜야 한다는 말이에요."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "",
          "body_chars": "16820",
          "link": "https://www.federalregister.gov/documents/2026/12/28/2026-26350/northern-states-power-company-prairie-island-nuclear-generating-plant-units-1-and-2-subsequent",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "i04b605b593",
          "source_name": "미국 연방관보(무역·에너지·원자력 기관)",
          "kind": "미국 연방관보 공고",
          "writer": "미국 연방관보",
          "title": "Florida Gas Transmission, LLC; Notice of Schedule for the Preparation of an Environmental Assessment for the Phase IX Project",
          "easy1_title": "플로리다 가스관 확장 사업을 위한 환경 평가를 시작합니다",
          "easy1_desc": "미국 연방에너지규제위원회(FERC)가 플로리다 가스관(FGT)의 9단계 확장 사업에 대해 환경 평가를 진행하겠다고 밝혔는데요. 이 사업은 가스관 시설을 늘려 하루에 508백만 입방피트의 천연가스를 더 보낼 수 있게 만드는 거예요. 환경 평가가 끝나면 다른 기관들도 90일 안에 최종 결정을 내려야 한다는 점을 알린 셈입니다.",
          "easy2_title": "환경 평가 일정과 가스관 건설 계획을 정리해 드립니다",
          "easy2_desc": "이번 사업은 미시시피, 앨라배마, 플로리다주에 걸쳐 94.6마일 길이의 가스관을 새로 깔고 압축기 시설을 손보는 작업인데요. 환경 평가 보고서는 2027년 5월 21일에 나올 예정이고, 이후 30일 동안 의견을 듣는 기간도 갖기로 했거든요. 모든 절차는 2027년 8월 19일까지 마무리하겠다는 계획입니다.",
          "topic": "미국 연방에너지규제위원회가 플로리다 가스관 9단계 확장 사업의 환경 평가 일정과 세부 내용을 공고한 건입니다.",
          "points": [
            "환경 평가와 일정: 위원회는 이번 사업이 환경에 미칠 영향을 따져보기 위해 환경 평가를 준비하고 있는데요. 2027년 5월 21일에 평가서를 내놓고, 다른 기관들은 그로부터 90일 안에 최종 결정을 내려야 한다는 일정을 세웠습니다.",
            "사업의 주요 내용: 이번 9단계 사업은 94.6마일의 가스관을 추가로 설치하고, 기존 압축기 시설 13곳을 고치는 작업이 포함되어 있는데요. 플로리다주 레이크와 데소토 카운티에는 새로운 압축기 시설 2곳을 더 짓겠다는 계획입니다.",
            "의견 수렴과 우려 사항: 앞서 진행한 의견 수렴 기간에 환경 보호국과 여러 지역 단체, 주민들이 대기 오염이나 소음, 지하수 오염 같은 문제를 걱정하는 의견을 냈는데요. 위원회는 이런 우려 사항들을 환경 평가 보고서에 모두 담아 다루겠다고 밝혔습니다."
          ],
          "evidence_ok": "4/6",
          "bad_numbers": "",
          "check_flags": "point1 근거 원문에 없음; point2 근거 원문에 없음",
          "body_chars": "6735",
          "link": "https://www.federalregister.gov/documents/2026/12/28/2026-26308/florida-gas-transmission-llc-notice-of-schedule-for-the-preparation-of-an-environmental-assessment",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "idaf71c3135",
          "source_name": "미국 연방관보(대통령·재무·환경·통신)",
          "kind": "미국 연방관보 공고",
          "writer": "미국 연방관보",
          "title": "Notice of OFAC Sanctions Actions",
          "easy1_title": "제재 대상 목록에서 일부 개인과 기업을 빼줬다",
          "easy1_desc": "미국 재무부 해외자산통제국(OFAC)이 자산 동결 대상이었던 사람과 업체의 이름을 목록에서 풀어줬다고 밝혔는데요. 제재를 받던 이들의 재산과 이익에 걸려 있던 미국 관할권의 제한을 없애기로 했다는 말이에요. 대상이 된 곳은 멕시코의 유통 업체와 프랑스에 있던 개인 등으로, 목록에서 완전히 지워졌다는 겁니다. 쉽게 말하면 그동안 묶여 있던 자산과 거래를 다시 쓸 수 있게 풀어준 셈이라는 말이에요.",
          "easy2_title": "전에 잘못 적었던 제재 근거 문구를 바로잡았다",
          "easy2_desc": "미국 재무부 해외자산통제국이 예전에 발표했던 지정 사유의 내용도 올바르게 고쳤다고 밝혔는데요. 기존에 적어두었던 행정명령 관련 조항의 문구를 원래 취지에 맞는 정확한 텍스트로 수정했다는 계획이에요. 테러 행위 지원이나 특정 조직과의 연관성을 설명하는 구체적인 법적 근거가 더 분명하게 바로잡혔다는 장점이 있는데, 대신 과거 공고에 적혔던 내용 중 일부가 변경되었다는 점도 같이 따라온다는 겁니다.",
          "topic": "미국 재무부 해외자산통제국(OFAC)이 특정 개인과 기업에 대한 제재를 해제하고 기존 공고의 문구를 바로잡은 내용을 담고 있어요.",
          "points": [
            "멕시코 업체의 제재 해제: 미국 재무부 해외자산통제국이 멕시코 후아레스에 있던 디스트리부도라 이 코메르실라도라 아타프(DISTRIBUIDORA Y COMERCIALIZADORA ATAF)의 자산 동결을 풀었다고 밝혔는데요. 이 업체가 2022년 4월 20일에 세워진 도소매업체라는 점에서 원래 걸려 있던 제재가 해제된 겁니다. 뭔 소리냐면, 특정 개인과 연결되어 있던 멕시코의 거래처가 제재 대상 목록에서 빠졌다는 말이에요.",
            "프랑스 거주 개인의 제재 해제: 프랑스 파리에 사는 1972년 5월 12일생 남성 킴 명철(KIM, Myong Chol)에 대한 제재도 함께 풀렸다고 밝혔는데요. 북한 제재 규정에 따라 묶여 있던 재산과 이익에 대한 제한이 없어졌다는 말이에요. 쉽게 말하면 특정 스튜디오와 연관된 것으로 지목되었던 개인의 이름이 제재 명단에서 빠진 셈이에요.",
            "과거 공고 내용 수정: 미국 재무부 해외자산통제국은 이슬람혁명수비대 쿠드스군(ISLAMIC REVOLUTIONARY GUARD CORPS-QODS FORCE)과 관련된 기존 지정 정보의 문구를 바로잡았다고 밝혔는데요. 행정명령 13224호의 조항에 따라 테러 지원이나 관련 물품·서비스 제공 등의 구체적인 사유를 정확한 텍스트로 반영하겠다는 계획이에요. 뭔 소리냐면, 예전에 나갔던 공고문의 법적 근거 표현을 알맞게 고쳐 적었다는 말이에요."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "4",
          "check_flags": "",
          "body_chars": "4312",
          "link": "https://www.federalregister.gov/documents/2026/12/28/2026-26296/notice-of-ofac-sanctions-actions",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "ie1f9657d56",
          "source_name": "네이버 리서치 종목",
          "kind": "증권사 리포트",
          "writer": "대신증권",
          "title": "[대신증권] 아이언디바이스 성장기반 확대 가능성 주목",
          "easy1_title": "매출은 쑥쑥 크는데 아직 돈은 까먹고 있거든요",
          "easy1_desc": "대신증권은 아이언디바이스의 3분기 매출액이 50억원으로 전년 동기 대비 60% 늘어나면서 외형 성장이 이어지고 있다고 밝혔는데요. 하지만 3분기 영업손실이 약 15억원으로 나타나면서 수익성을 개선해야 한다는 과제는 여전히 남아 있다는 겁니다. 매출은 불어나지만 이익 면에서는 아직 적자를 벗어나지 못했다는 말이에요. 쉽게 말하면, 물건은 잘 팔리고 있지만 남는 돈은 아직 마이너스인 셈이라는 말이에요.",
          "easy2_title": "새로운 시장으로 넓혀가면서 기대를 모으고 있답니다",
          "easy2_desc": "그래서 대신증권은 5G 스마트폰이나 차량용 고객사를 늘리면서 저변을 넓히고 있다는 점에 주목했는데요. 질화갈륨 파워IC 양산이 시작되고 물리적 인공지능 수혜가 겹치면서 응용처가 넓어질 가능성이 크다는 겁니다. 새로운 기술로 매출원을 다양하게 바꾼다는 장점이 있는데, 대신 아직 영업이익 적자 구조가 완전히 해소되지는 않았다는 점도 함께 살펴봐야 한다는 겁니다. 쉽게 말하면, 앞으로 쓸모가 많아질 곳은 분명하지만 실적 속도를 조금 더 차분히 지켜봐야 한다는 말이에요.",
          "topic": "대신증권은 혼성신호 시스템온칩 설계 전문 기업인 아이언디바이스가 가파른 매출 성장세를 보이는 동시에 새로운 응용처로 저변을 넓혀가고 있다고 분석했어요.",
          "points": [
            "매출 고성장과 수익성 과제: 대신증권은 3분기 누적 매출액이 154억원으로 이미 작년 연간 매출액인 101억원을 넘어섰다고 설명했는데요. 외형은 빠르게 커지고 있지만 3분기 영업손실이 약 15억원으로 집계되면서 수익성 개선은 계속 풀어나가야 할 숙제로 남았다는 겁니다. 뭔 소리냐면, 장사는 점점 더 많이 팔고 있지만 이익을 내는 체질로 완전히 바뀌지는 않았다는 말이에요.",
            "신제품 양산과 고객사 확장: 대신증권은 3분기에 질화갈륨용 파워IC 양산과 고객사향 샘플 공급이 시작되었다고 밝혔는데요. 4분기에는 신규 5G 스마트폰용 앰프 양산이 시작되고 차량용 반도체 파트너십도 넓어질 것으로 기대된다는 겁니다. 새로운 제품이 늘어나면서 매출 구조가 한층 좋아질 거라는 말이에요.",
            "물리적 인공지능 시대의 성장 잠재력: 대신증권은 물리적 인공지능이 퍼져나가는 과정에서 음성과 촉각, 모터 제어를 아우르는 혼성신호 시스템온칩 업체로서 성장할 잠재력이 있다고 진단했는데요. 단기적으로는 스마트폰용 앰프 출하량이 늘어나고, 중장기적으로는 로봇 액츄에이터나 태양광, 인공지능 데이터센터 등으로 쓰이는 곳이 넓어질 가능성에 주목했다고 해요. 쉽게 말하면, 앞으로 인공지능이 현실 세계와 연결되는 기계들에 이 회사의 반도체가 들어갈 자리가 아주 많아진다는 겁니다."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "예측 의심: 4분기에는 신규 5G 스마트폰용 앰프 양산이 시작되고 차량용 반도체 파트너십도 넓어질 것으로 기대된다는 겁니",
          "body_chars": "7139",
          "link": "https://m.stock.naver.com/research/company/98918",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "icf915287e9",
          "source_name": "네이버 리서치 종목",
          "kind": "증권사 리포트",
          "writer": "대신증권",
          "title": "[대신증권] 웨이비스 고유 잠재력에 주목",
          "easy1_title": "국산화에 성공한 웨이비스의 잠재력을 눈여겨봐야 합니다",
          "easy1_desc": "웨이비스는 국내에서 유일하게 질화갈륨(GaN) 기반의 고주파(RF) 반도체를 직접 만들고 양산하는 기업인데요. 이 반도체는 안티드론이나 위성 통신에 꼭 필요한 핵심 부품인데, 미국과 일본이 수출을 통제하고 있어서 전 세계적으로 구하기가 어렵거든요. 이런 상황에서 웨이비스가 국산화에 성공했다는 건 그만큼 기술력을 인정받았다는 뜻이에요. 쉽게 말하면, 공급이 부족한 시장에서 독보적인 위치를 차지하고 있다는 겁니다.",
          "easy2_title": "당장의 실적보다는 앞으로의 성장 가능성에 주목할 때입니다",
          "easy2_desc": "최근 분기 실적만 놓고 보면 매출과 영업이익이 줄어들어 다소 부진한 모습인데요. 하지만 대신증권은 재고자산이 크게 늘어난 점을 주목했는데, 이게 곧 방산 계약 물량으로 매출에 잡힐 것으로 봤거든요. 여기에 2027년까지 천안에 새로운 생산 공장을 지을 계획이라서 중장기적으로는 사업 기회가 더 커질 것으로 보입니다. 당장의 숫자보다는 회사가 가진 성장 잠재력을 더 크게 본 셈이에요.",
          "topic": "웨이비스가 가진 기술적 경쟁력과 향후 실적 개선 가능성에 대한 분석이에요.",
          "points": [
            "GaN RF 반도체 국산화: 웨이비스는 칩 설계부터 패키지, 모듈 양산까지 모든 공정을 100% 내재화했는데요. 이를 통해 원가 경쟁력을 확보하고 국내 주요 방산 업체에 제품을 공급하고 있다는 점이 강점이에요. 뭔 소리냐면, 해외 의존도가 높은 핵심 부품을 안정적으로 공급할 수 있는 체계를 갖췄다는 말이에요.",
            "실적 개선 기대 요소: 3분기 실적은 부진했지만, 재고자산이 전 분기보다 126억원 늘어난 것을 확인했는데요. 대신증권은 이 재고가 곧 매출로 이어질 방산 계약 물량이라고 추정했어요. 해외 유통업체와 협업도 늘리고 있어서 앞으로 실적이 좋아질 것으로 봤다는 겁니다.",
            "신규 생산기지 투자: 웨이비스는 528억원 규모의 자금을 투입해 천안에 새로운 생산 공장을 짓고 있는데요. 2027년 안에 공사를 마칠 계획이에요. 그동안 쌓아온 방산 프로젝트 경험을 바탕으로 공장이 완공되면 중장기적으로 사업을 더 키울 수 있을 것으로 보입니다."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "예측 의심: 그동안 쌓아온 방산 프로젝트 경험을 바탕으로 공장이 완공되면 중장기적으로 사업을 더 키울 수 있을 것으로 보",
          "body_chars": "7251",
          "link": "https://m.stock.naver.com/research/company/98917",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "ifeb8844569",
          "source_name": "네이버 리서치 종목",
          "kind": "증권사 리포트",
          "writer": "대신증권",
          "title": "[대신증권] 하나마이크론 패키징 사업 중심 성장 지속",
          "easy1_title": "반도체 시장이 안 좋다는 걱정은 너무 과한 것 같아요",
          "easy1_desc": "시장에서 중국 수요가 줄고 메모리반도체 가격이 내려가면서 반도체 업황이 나빠질 거라는 우려가 많은데요. 대신증권은 이런 걱정이 지나치다고 봤습니다. 오히려 반도체 사업의 체질이 개선되고 있고, 후공정 외주가 늘어나는 구조적인 성장 기회가 확실히 보인다는 겁니다. 쉽게 말하면, 지금의 불안감은 실제보다 부풀려진 측면이 있다는 말이에요.",
          "easy2_title": "하나마이크론은 후공정 외주 확대의 수혜를 톡톡히 볼 겁니다",
          "easy2_desc": "삼성전자가 범용 반도체의 후공정 외주를 늘리면서 하나마이크론이 큰 기회를 맞이했다고 분석했는데요. 전공정뿐만 아니라 후공정에서도 생산 능력이 부족해지자, 노후 라인을 바꾸거나 베트남에 새 공장을 짓는 등 대응에 나섰거든요. 서버용 반도체 물량이 늘어나는 만큼 수익성도 빠르게 회복될 것으로 보입니다. 쉽게 말하면, 일감이 몰리면서 실적이 좋아질 환경이 만들어졌다는 겁니다.",
          "topic": "대신증권은 하나마이크론이 반도체 후공정 외주 확대라는 구조적 성장 기회를 바탕으로 지속적인 성장을 이어갈 것으로 전망했습니다.",
          "points": [
            "본사의 구조적 성장: 삼성전자의 외주 확대 정책에 맞춰 하나마이크론은 노후 라인을 전환하고 베트남 신공장에 투자하고 있는데요. 2027년과 2028년 매출액은 각각 전년 대비 100%, 35% 성장할 것으로 증권사는 추정했습니다. 서버용 제품을 중심으로 물량이 늘면서 그동안 부진했던 수익성도 좋아질 것으로 보입니다.",
            "VINA 법인의 실적: SK하이닉스가 후공정 직접 투자를 늘리면서 하나마이크론에 미칠 영향에 대한 우려가 있지만, 증권사는 이를 기우라고 봤습니다. 계약 요건상 2029년까지는 실적이 급격히 줄어들 가능성이 낮다는 건데요. 2026년 연간 매출액은 1.1조 원까지 늘어날 것으로 보입니다.",
            "목표주가 조정: 증권사는 목표주가를 33,000원으로 하향 조정했는데요. 이는 기존 21배였던 목표 주가수익비율(PER)을 16배로 낮춘 수치를 반영한 결과입니다. 다만 매수 의견은 그대로 유지하며, 반도체 주가의 회복이 현실화될 것이라고 밝혔습니다."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "예측 의심: 서버용 반도체 물량이 늘어나는 만큼 수익성도 빠르게 회복될 것으로 보입니다.; 예측 의심: 서버용 제품을 중심으로 물량이 늘면서 그동안 부진했던 수익성도 좋아질 것으로 보입니다.; 예측 의심: 2026년 연간 매출액은 1.1조 원까지 늘어날 것으로 보입니다.",
          "body_chars": "10244",
          "link": "https://m.stock.naver.com/research/company/98916",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "ib613419a8b",
          "source_name": "네이버 리서치 종목",
          "kind": "증권사 리포트",
          "writer": "대신증권",
          "title": "[대신증권] 비에이치 2027년 로봇 본격화! 3대 고객을 확보!",
          "easy1_title": "비에이치가 2027년부터 로봇 사업으로 본격적인 수익을 낼 거예요",
          "easy1_desc": "비에이치가 그동안 해 온 무선충전모듈 시스템 기술을 바탕으로, 2027년에는 삼성전자와 북미 휴머노이드 업체에 부품을 공급할 계획이라고 밝혔거든요. 쉽게 말하면, 기존에 하던 스마트폰 부품 사업에 로봇이라는 새로운 먹거리가 더해지면서 회사의 가치가 다시 평가받을 수 있다는 겁니다. 로봇의 관절이나 손가락에 들어가는 연성PCB(회로 기판) 수요가 늘어나는 게 비에이치에게는 큰 기회가 될 것으로 보입니다.",
          "easy2_title": "애플과 삼성전자라는 든든한 고객 덕분에 실적이 계속 좋아질 거예요",
          "easy2_desc": "비에이치는 애플의 아이폰 듀오와 삼성전자의 갤럭시Z폴드8 같은 폴더블폰 시장이 커지면서 부품 공급도 함께 늘어날 것으로 보이는데요, 이 두 회사를 빅2 고객으로 확보한 덕분에 스마트폰 시장이 전체적으로 주춤해도 비에이치의 영업이익은 2년 연속으로 성장할 것으로 증권사는 전망했습니다. 쉽게 말하면, 잘나가는 스마트폰 제조사들과 함께 성장하는 구조를 갖췄다는 말이에요.",
          "topic": "비에이치가 기존 스마트폰 부품 사업의 성장에 더해 로봇 사업을 본격화하며 기업 가치를 높일 것이라는 분석이에요.",
          "points": [
            "로봇 사업의 본격화: 비에이치는 2026년에 확보한 부품 공급자 위치를 활용해 2027년부터 삼성전자와 북미 휴머노이드 업체에 본격적으로 부품을 공급할 계획이에요. 로봇의 움직임을 자연스럽게 만드는 액츄에이터와 관절 등에 필요한 연성PCB 공급을 추진하고 있거든요. 뭔 소리냐면, 로봇 시장이 커질수록 비에이치의 부품 수요도 함께 늘어나는 구조라는 말이에요.",
            "스마트폰 부품의 안정적 성장: 애플의 아이폰 듀오 생산이 4분기에 본격화되면서 실적이 개선되었고, 2027년에는 아이폰 듀오2의 초기 생산량이 2026년보다 2배 이상 늘어날 것으로 보입니다. 삼성전자 역시 폴더블폰 판매가 호조를 보이면서 비에이치의 부품 공급이 확대될 것으로 증권사는 내다봤거든요. 스마트폰 시장의 변화에 맞춰 핵심 고객사들과의 협력을 강화하고 있는 셈이에요.",
            "밸류에이션 재평가 기대: 증권사는 현재 비에이치의 주가 수준인 P/B 0.6배와 P/E 5.6배가 기업 가치에 비해 낮게 평가되어 있다고 판단했어요. 앞으로 로봇 사업에서 성과가 가시화되면 주가가 다시 평가받을 가능성이 높다고 본 겁니다. 2026년과 2027년의 실적 호조와 신규 로봇 매출이 더해지면서 회사의 몸값이 올라갈 것으로 증권사는 예상했습니다."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "예측 의심: 로봇의 관절이나 손가락에 들어가는 연성PCB(회로 기판) 수요가 늘어나는 게 비에이치에게는 큰 기회가 될 것; 예측 의심: 애플의 아이폰 듀오 생산이 4분기에 본격화되면서 실적이 개선되었고, 2027년에는 아이폰 듀오2의 초기 생산",
          "body_chars": "16381",
          "link": "https://m.stock.naver.com/research/company/98915",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "i90c24bb4c3",
          "source_name": "네이버 리서치 종목",
          "kind": "증권사 리포트",
          "writer": "IBK투자증권",
          "title": "[IBK투자증권] 티앤엘 계단식 성장의 정석",
          "easy1_title": "미국 시장이 다시 살아나면서 역대 최대 실적을 낼 것으로 보입니다",
          "easy1_desc": "2026년에는 미국으로 나가는 여드름 패치 매출이 약 1,100억원까지 회복될 것으로 증권사는 보고 있는데요. 재고가 줄어든 데다 생산 효율이 좋아지면서 영업이익률도 37%까지 오를 거라는 분석이에요. 미국 시장에서 히어로 브랜드의 침투율이 아직 10% 수준이라 앞으로 더 성장할 여력이 남아 있다는 말이에요. 쉽게 말하면, 미국 사업이 다시 본궤도에 오르면서 전체 실적을 끌어올릴 거라는 겁니다.",
          "easy2_title": "새로운 고객사를 확보해서 매출 구조를 더 단단하게 만들 계획입니다",
          "easy2_desc": "2027년부터는 글로벌 헬스케어 기업에 상처치료재와 트러블케어 원단을 공급하면서 고객사를 늘릴 예정인데요. 원단은 완제품보다 가공비가 덜 들어서 매출총이익률이 55%로 더 높다는 장점이 있거든요. 다만 화장품 사업을 새로 시작하면서 초기 비용이 좀 들겠지만, 비용을 잘 관리해서 적자 폭은 크지 않을 것으로 증권사는 내다봤습니다. 고객사가 다양해지면 분기마다 이익이 널뛰는 현상도 줄어들 것으로 보입니다.",
          "topic": "티앤엘은 미국 시장 회복과 신규 고객사 확보를 통해 계단식 성장을 이어갈 것으로 증권사는 분석했습니다.",
          "points": [
            "미국 시장의 회복과 성장: 미국 내 히어로 브랜드의 침투율은 10% 수준으로 여전히 성장할 자리가 많다고 봤는데요. 처치앤드와이트가 2030년까지 해외 매출을 20억달러로 두 배 키우겠다는 목표를 세우면서 히어로를 핵심 브랜드로 밀고 있거든요. 이에 따라 티앤엘의 미국 외 매출도 함께 커질 것으로 증권사는 전망했습니다.",
            "고객사 다변화와 수익성 개선: 글로벌 헬스케어 기업에 원단을 공급하게 되면 고객사가 한 곳에 쏠려 있던 문제가 풀릴 것으로 보입니다. 원단 사업은 완제품 대비 매출총이익률이 5%p 높은 55%로 추정되는데요. 2028년부터는 본격적으로 매출이 늘면서 수익성도 좋아질 것으로 증권사는 예상했습니다.",
            "밸류에이션 재평가 가능성: 현재 주가는 2027년 예상 PER(주가수익비율) 8배 수준으로 과거 밴드 하단에 머물러 있는데요. 신규 고객사로부터 나오는 매출이 숫자로 확인되면 그동안 단일 고객사 의존도 때문에 낮게 평가받던 요인이 해소될 것으로 증권사는 판단했습니다. 그렇게 되면 주가도 우상향할 가능성이 있다는 겁니다."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "예측 의심: 고객사가 다양해지면 분기마다 이익이 널뛰는 현상도 줄어들 것으로 보입니다.; 예측 의심: 글로벌 헬스케어 기업에 원단을 공급하게 되면 고객사가 한 곳에 쏠려 있던 문제가 풀릴 것으로 보입니다.",
          "body_chars": "19013",
          "link": "https://m.stock.naver.com/research/company/98914",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "if3ee4531e2",
          "source_name": "네이버 리서치 종목",
          "kind": "증권사 리포트",
          "writer": "하나증권",
          "title": "[하나증권] 엠에프씨 IPO 주관사 업데이트: 개량신약 원료 상업화 임박",
          "easy1_title": "개량신약 원료 상업 생산을 시작했거든요",
          "easy1_desc": "엠에프씨는 2025년 11월 약가 제도 개편안 발표 이후 고객사 발주가 줄어 어려움을 겪었는데요. 다행히 2026년 3월 개편안이 확정된 이후 수요가 살아나면서 고지혈증 치료제와 역류성식도염 치료제 2개 품목의 상업 생산에 들어갔다는 겁니다. 이 제품들이 2027년 1분기 출시를 앞두고 있어서 앞으로 매출 비중이 커질 것으로 보인다는 말이에요. 쉽게 말하면, 그동안 발주 부진으로 주춤했던 실적이 신제품 출시를 계기로 회복 국면에 접어들었다는 셈이에요.",
          "easy2_title": "국책과제와 자사주 소각으로 내실을 다지겠다고 봤어요",
          "easy2_desc": "하나증권은 엠에프씨가 2026년 7월 산업통상자원부 국책과제 주관기관으로 선정되어 경구용 인슐린 완제의약품 개발을 추진하고 있다고 밝혔는데요. 2030년까지 비임상 평가를 마치고 기술 수출을 노리는 동시에, 10억원 규모의 추가 자사주 취득과 보유 자사주 40만주 소각도 결정했다는 거예요. 주주환원을 강화한다는 장점이 있는데, 신약 개발에는 시간이 걸린다는 점도 함께 감안해야 한다는 겁니다. 쉽게 말하면, 중장기 성장 동력을 확보하면서 주주를 위한 보상도 함께 챙겨 가고 있는 모습이라는 말이에요.",
          "topic": "엠에프씨의 개량신약 원료 상업화 추진과 신사업 확장 및 주주환원 정책에 대한 하나증권의 분석이에요.",
          "points": [
            "실적 변동과 수주 회복: 3Q26 누적 매출액 136억원으로 작년 같은 기간보다 14.1% 줄고 영업손실 3억원을 내며 적자로 돌아섰는데요. 약가 제도 개편안 여파로 일반 제품 매출이 줄어든 탓이지만, 2026년 3월 개편안이 확정되면서 대형 제약사 수주 물량이 4Q26부터 출고될 예정이라는 거예요. 뭔 소리냐면, 일시적인 타격을 입었던 발주 환경이 점차 제자리를 찾아가고 있다는 말이에요.",
            "고부가가치 개량신약: 단순 제네릭(복제약) 원료는 약가 인하로 수익성이 나빠지는 환경이지만, 회사는 특허 회피 전략이 가능한 개량신약 원료로 눈을 돌렸다고 하는데요. 고지혈증 치료제와 역류성식도염 치료제 원료가 4Q26에 상업 생산에 들어가 2027년 1분기 출시를 목표로 하고 있다는 겁니다. 쉽게 말하면, 수익성이 낮은 일반 원료 대신 마진이 높은 개량신약으로 체질을 바꾸고 있다는 셈이에요.",
            "신사업과 주주환원: 경구용 비만치료제 원료와 제형 시장 진입을 준비 중이며, 2026년 7월에는 인슐린 경구용 의약품 개발 국책과제 주관기관으로도 뽑혔다고 하는데요. 2030년까지 비임상 평가를 거쳐 라이센스 아웃을 하겠다는 계획이고, 10억원 규모 자사주 추가 취득과 40만주 소각도 결정했다는 거예요. 연구개발을 넓히는 장점이 있지만, 실제 성과가 나오기까지는 시간이 걸린다는 점도 염두에 두어야 한다는 겁니다."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "예측 의심: 이 제품들이 2027년 1분기 출시를 앞두고 있어서 앞으로 매출 비중이 커질 것으로 보인다는 말이에요.",
          "body_chars": "7246",
          "link": "https://m.stock.naver.com/research/company/98912",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "ie04cd0daf2",
          "source_name": "네이버 리서치 종목",
          "kind": "증권사 리포트",
          "writer": "하나증권",
          "title": "[하나증권] 삼익제약 IPO 주관사 업데이트: 증설 및 신제품으로 재도약 준비",
          "easy1_title": "외형은 컸는데 비용이 불어나 수익성은 주춤해졌습니다",
          "easy1_desc": "삼익제약의 3Q26 누적 연결 매출액을 살펴봤더니 476억원으로 늘어났는데요, 영업이익은 1억원에 그쳤다는 겁니다. 매출총이익률이 2.8%p 떨어진 반면 판관비는 13.0%나 늘어난 게 원인인데요, 광고선전비와 인건비 등이 불어났기 때문이라는 말이에요. 쉽게 말하면 몸집은 커졌지만 나가는 돈이 많아져서 남는 게 줄어든 셈이에요.",
          "easy2_title": "새로운 제품과 공장 증설로 2030년 목표를 향해 달리는 중입니다",
          "easy2_desc": "그래서 하나증권은 회사가 2030년까지 매출 1,300억원과 영업이익 110억원을 달성하겠다는 비전을 유지하고 있다고 밝혔는데요, 제네릭(복제약) 본업에 4대 신규 엔진을 더하는 구조라는 거예요. 공장을 넓히고 신제품을 내놓으면 매출이 늘어난다는 장점이 있는데, 대신 초기 비용과 투자 부담이 커진다는 점도 같이 따라온다는 겁니다. 쉽게 말하면 여러 사업을 동시에 키워서 체질을 바꾸겠다는 계획이라는 말이에요.",
          "topic": "삼익제약의 최근 실적 흐름과 2030년 중장기 성장을 위한 사업 전략에 대한 하나증권의 분석이에요.",
          "points": [
            "실적 부진의 원인: 매출액은 늘었지만 영업이익이 크게 줄어든 이유를 찾아봤더니, 판관비가 326억원으로 13.0%나 불어났기 때문인데요, 광고선전비와 인건비 등이 늘어난 영향이라는 겁니다. 뭔 소리냐면 들어오는 돈보다 쓰는 돈이 더 많아져서 2개 분기 연속으로 영업손실을 냈다는 말이에요.",
            "연구개발과 신사업: 고혈압과 당뇨병 같은 치료제 개발뿐만 아니라 장기 지속형 주사제 플랫폼 기술을 확보하고 있다고 하는데요, 주사 투여 주기를 한 달에 한 번으로 줄이는 연구를 진행 중이라는 겁니다. 신약을 개발하면 미래 성장 동력이 생긴다는 장점이 있지만, 연구 단계에서는 돈이 많이 든다는 단점도 함께 있다는 거예요.",
            "중장기 성장 전략: 하나증권은 회사가 제네릭 본업과 팜베이, CSO(영업대행), CMO(위탁생산), 복합제 개량신약의 4대 엔진을 더해 2030년까지 매출 1,300억원을 채우겠다는 계획이라고 봤는데요, 물류센터 가동과 제1공장 증축 등으로 생산 능력을 넓힌다는 겁니다. 쉽게 말하면 본업의 탄탄한 성장에 새로운 사업을 얹어서 덩치를 키우겠다는 전략이라는 말이에요."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "",
          "body_chars": "6770",
          "link": "https://m.stock.naver.com/research/company/98911",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "i4f2503ef55",
          "source_name": "네이버 리서치 종목",
          "kind": "증권사 리포트",
          "writer": "유안타증권",
          "title": "[유안타증권] 삼성E&A 가이던스 달성은 무난! 다음은 2027년 수주!",
          "easy1_title": "작년 4분기 실적은 예상했던 만큼 잘 나올 겁니다",
          "easy1_desc": "유안타증권은 삼성E&A의 작년 4분기 연결 실적이 매출액 3조 2,994억원과 영업이익 4,345억원으로 시장 기대치에 부합할 거라고 분석했는데요. 화공 부문 매출이 사우디 파딜리 공정 진행 덕분에 4개 분기 만에 전분기 대비 늘어났기 때문이에요. 작년 연간 실적도 매출액 11조 866억원과 영업이익 1조 3,964억원으로 상향된 가이던스에 무난히 도달할 셈이라는 말이에요. 쉽게 말하면, 예상했던 실적 목표를 안정적으로 채우고 있다는 겁니다.",
          "easy2_title": "진짜 승부는 올해 상반기 수주 결과에 달렸습니다",
          "easy2_desc": "올해 연간 수주 목표는 무난히 달성하겠지만 진짜 중요한 건 올해 상반기라는 분석이 나왔는데요. 카타르 유리아나 멕시코 멕시놀 같은 대형 프로젝트가 발주처 일정 때문에 올해 상반기로 미뤄졌거든요. 수의계약으로 진행 중인 정유 프로젝트 2건과 인도네시아 아바디 LNG 입찰 결과도 상반기 중에 나올 예정이에요. 새 주주환원 정책까지 함께 발표되면 추가적인 주가 상승 여력도 충분하다는 겁니다.",
          "topic": "유안타증권은 삼성E&A가 작년 4분기 실적 목표를 무난히 달성하고 올해 상반기 수주와 새 주주환원 정책을 통해 추가 도약할 것으로 전망했다.",
          "points": [
            "작년 4분기 실적 전망: 매출액과 영업이익이 시장 예상치에 부합할 것으로 봤는데요. 화공 부문 매출이 사우디 Fadhili 공정 덕분에 4개 분기 만에 늘어날 거라는 분석이에요. 쉽게 말하면, 연간 가이던스를 채우는 데 무리가 없다는 말이에요.",
            "올해 수주 일정 이연: 카타르 Urea와 멕시코 Mexinol 같은 프로젝트들이 발주처 일정으로 올해 상반기로 미뤄졌는데요. 정유 프로젝트와 인도네시아 Abadi LNG 입찰 결과도 올해 상반기에 확인할 수 있을 거라는 전망이에요. 뭔 소리냐면, 대형 수주 성과의 판단 시점이 올해 상반기로 모인다는 말이에요.",
            "투자의견 유지: 유안타증권은 투자의견 BUY와 목표주가 85,000원을 유지한다고 밝혔는데요. 4분기 실적 발표에서 2027년 가이던스와 주주환원 정책이 함께 나올 예정이거든요. 쉽게 말하면, 새로운 정책과 수주 결과에 따라 주가가 한 번 더 재평가받을 기회가 남았다는 셈이에요."
          ],
          "evidence_ok": "5/6",
          "bad_numbers": "",
          "check_flags": "easy1 근거 원문에 없음",
          "body_chars": "12927",
          "link": "https://m.stock.naver.com/research/company/98910",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "i56789f883d",
          "source_name": "네이버 리서치 종목",
          "kind": "증권사 리포트",
          "writer": "신한투자증권",
          "title": "[신한투자증권] HEM파마 해외 진출과 신사업으로 넓어진 성장판",
          "easy1_title": "일본 마이랩이랑 미국 유산균 덕분에 매출이 처음으로 100억원을 넘었더라고요",
          "easy1_desc": "신한투자증권은 HEM파마의 올해 3분기 실적을 살펴봤더니, 일본 My LAB(마이크로바이옴 리포트 기반 맞춤형 프로바이오틱스 솔루션) 수출과 암웨이 공동개발 유산균 제품 NP(뉴트리라이트 프로바이오틱스) 판매가 늘어나면서 분기 매출 100억원을 처음 넘겼다고 밝혔는데요. 뭔 소리냐면, 본업 체력이 좋아지면서 영업적자도 10.5억원으로 전년 동기 대비 줄어들었다는 말이에요. 초기 원가율이 높은 제품 비중이 커지면서 매출총이익률은 29.3%로 낮아졌지만, 주력인 용역 매출 원가율은 27% 수준으로 정상화됐다는 장점도 있거든요. 쉽게 말하면, 해외 진출과 신사업이 맞물리면서 실적의 기초 체력이 탄탄해진 셈이라는 겁니다.",
          "easy2_title": "내년에는 미국 판매랑 새 신사업까지 더해져서 성장 판이 더 넓어질 겁니다",
          "easy2_desc": "그래서 신한투자증권은 내년 3월부터 암웨이 공동개발 유산균 제품 NP가 미국에서 팔리기 시작하고, 변기 부착형 가스센서 기반 건강 관리 플랫폼 바이그널도 2분기에 첫 상업화 매출을 낼 계획이라고 봤는데요. 방법은 글로벌 파트너와의 협력을 넓히면서 비암웨이 신사업으로 매출을 다각화하겠다는 거예요. 매출이 커지면 마진이 좋아진다는 장점이 있는데, 대신 초기 마케팅 비용이 얼마나 드느냐에 따라 손익이 달라진다는 점도 같이 따라온다는 겁니다. 쉽게 말하면, 여러 개 국으로 공급을 늘려가면서 2028년 중 첫 흑자 전환을 노리고 있다는 말이에요.",
          "topic": "HEM파마의 해외 진출과 신사업 확대를 통한 실적 개선과 성장 전략에 대한 신한투자증권의 분석이에요.",
          "points": [
            "일본 My LAB 성과: 신한투자증권은 일본 판매법인에 공급한 My LAB 물량의 절반이 3분기까지 매출로 인식되면서 해외 매출이 꾸준히 올랐다고 분석했는데요. 뭔 소리냐면, 12월에서 내년 1월 사이에 첫 재분석 주기가 돌아오기 때문에 현지 수요와 반복 매출이 제대로 검증되는지가 중요하다는 말이에요.",
            "미국 및 글로벌 NP 확장: 신한투자증권은 암웨이와 공동개발한 뉴트리라이트 프로바이오틱스(NP)가 올해 9월 국내에 나온 데 이어 내년 3월에는 미국 현지 판매도 시작된다고 밝혔는데요. 방법은 생산량을 늘리면서 원료 매입 단가를 낮추어 2028년까지 60여 개국에 공급하겠다는 계획이에요.",
            "비암웨이 신사업 바이그널: 신한투자증권은 변기 부착형 가스센서 기반 헬스케어 기기인 바이그널이 주요 외부 기업의 파일럿 테스트를 마치고 내년 2분기 국내 요양원 등 B2B 채널에서 첫 매출을 낼 것으로 추정했는데요. 뭔 소리냐면, 기존 암웨이 위주에서 벗어나 비암웨이 쪽으로 매출을 다각화하는 첫 성과라는 말이에요."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "",
          "body_chars": "14522",
          "link": "https://m.stock.naver.com/research/company/98909",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "i2af156e78e",
          "source_name": "네이버 리서치 종목",
          "kind": "증권사 리포트",
          "writer": "신한투자증권",
          "title": "[신한투자증권] LX인터내셔널 아쉬운 실적을 달래줄 배당",
          "easy1_title": "이익 눈높이는 낮아져도 배당 매력은 여전하다고 봤어요",
          "easy1_desc": "신한투자증권에서 LX인터내셔널의 실적을 살펴봤더니, 석탄 가격과 해상운임이 올랐는데도 4분기 실적은 기대를 밑돌 것으로 보인다고 해요. 그렇지만 연간 이익이 늘어나면서 주당 2,500원 배당을 가정할 때 예상 배당수익률은 7.7%로 나타난다는 겁니다. 실적 자체는 아쉽다는 단점이 있는데, 대신 배당 쪽 매력은 여전하다는 장점이 같이 따라온다는 거예요. 쉽게 말하면, 실적 아쉬움을 든든한 배당이 달래주는 셈이라는 말이에요.",
          "easy2_title": "이익 추정치를 낮추면서 목표주가도 내려 잡았다는 거예요",
          "easy2_desc": "증권사는 연간 영업이익 추정치를 2026년에 2.1%, 2027년에 3.4% 낮추면서 목표주가도 61,000원으로 7.6% 내렸다고 밝혔는데요. 방법은 12개월 선행 추정 BPS(주당순자산가치)를 75,305원으로 8.2% 낮춰서 반영하는 거랍니다. 목표주가를 낮추게 된다는 단점이 있는데, 대신 현재 주가와 비교하면 상승여력이 남아 있다는 점도 같이 본다는 겁니다. 쉽게 말하면, 눈높이를 조금 낮추되 투자의견 매수는 그대로 유지한다는 말이에요.",
          "topic": "신한투자증권은 LX인터내셔널의 4분기 실적이 기대에 못 미칠 것으로 보이지만 배당 매력은 유효하다고 분석했어요.",
          "points": [
            "물류 부문 실적: 평균 SCFI(상하이컨테이너운임지수)가 3,618pt로 오르면서 물류 부문 영업이익이 791억 원을 기록해 전체 증익을 이끌었다고 해요. 뭔 소리냐면, 해상운임이 강세를 보인 덕분에 물류 쪽 이익은 늘어났다는 말이에요.",
            "자원 부문 실적: 인도네시아 연료탄 가격(ICI4)이 78달러/톤으로 올랐지만 GAM 광산 판매량 등이 줄어들면서 가격 상승 효과를 상쇄했다고 봤는데요. 여기에 팜유 가격 하락과 니켈 원광 시황 둔화까지 겹쳐서 부담이 되었다는 거예요.",
            "트레이딩 및 신성장: 석탄 공동개발 물량이 줄어들어 자원 트레이딩은 부진했지만 전년 동기에 자회사가 적자를 냈던 기저효과가 이를 웃돌 것으로 전망했어요. 쉽게 말하면, 트레이딩 부진을 기저효과와 포승그린파워 흑자 전환 등이 만회한다는 겁니다."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "",
          "body_chars": "13733",
          "link": "https://m.stock.naver.com/research/company/98908",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "i1707a7d276",
          "source_name": "네이버 리서치 종목",
          "kind": "증권사 리포트",
          "writer": "신한투자증권",
          "title": "[신한투자증권] 현대모비스 모비스의 새로운 Saga를 기다리며",
          "easy1_title": "환율이 떨어져도 탄탄한 실적을 내고 있습니다",
          "easy1_desc": "신한투자증권은 현대모비스(자동차 부품 기업)의 4분기 영업이익이 1.04조원으로 시장 기대치에 부합할 거라고 봤는데요. 평균 환율이 3Q 1,423원에서 1,335원으로 떨어져서 이익률은 낮아지지만 전년동기 수준은 상회할 거라는 말이에요. 모듈/부품 영업이익은 인도 화재 비용이 사라지고 고객사 정산이 반영되면서 2,200억원으로 늘어나는 장점이 있는데, 대신 순이익은 램프 중단영업 손실 영향으로 기대치를 밑돌게 된다는 점도 같이 따라온다는 겁니다. 쉽게 말하면 환율 하락에도 불구하고 AS(사후관리)와 부품 쪽에서 각자 할 일을 해내고 있는 셈이에요.",
          "easy2_title": "쓸모없는 사업은 줄이고 미래 기술에 집중하겠다는 거에요",
          "easy2_desc": "증권사는 현대모비스가 1.6조원의 주식매수청구권 행사라는 단기 재무 부담에도 불구하고 램프 사업 매각을 강행했다고 밝혔는데요. 그 이유는 저부가가치(부가가치가 낮은) 사업을 축소하고 전장(자동차 전기·전자 장비)·전동화·로보틱스에 자원을 집중하겠다는 의지를 보여준 거라는 거예요. 자원을 한곳에 모아서 미래 성장을 노릴 수 있다는 장점이 있는데, 대신 매각 과정에서 일시적인 재무적 부담을 견뎌야 한다는 단점도 같이 생긴다는 겁니다. 쉽게 말하면 몸집을 가볍게 만들고 진짜 중요한 신사업에 올인하겠다는 의도로 보입니다.",
          "topic": "신한투자증권은 현대모비스가 사업 구조를 재편하고 미래 신사업에 집중하면서 중장기 투자 매력이 높다고 봤어요.",
          "points": [
            "4분기 실적 전망: 신한투자증권은 현대모비스의 4분기 영업이익이 1.04조원으로 시장 기대치에 부합할 거라고 봤는데요. 환율이 하락하면서 이익률이 낮아지기는 하지만 인도 화재 비용 소멸과 고객사 정산이 반영되면서 모듈 및 부품 영업이익이 2,200억원으로 개선된다는 말이에요. 쉽게 말하면 환율 악조건 속에서도 AS 수익성이 버텨준 덕분에 전체 이익 방어가 가능했다고 보입니다.",
            "사업 포트폴리오 재편: 증권사는 현대모비스가 1.6조원의 주식매수청구권이라는 큰 부담에도 불구하고 램프 사업 매각을 강행했다고 밝혔는데요. 이는 연 매출액 2.5조원 규모의 저부가가치 사업을 털어내고 전장, 전동화, 로보틱스 같은 신사업에 자원을 집중하려는 전략이라는 거예요. 쉽게 말하면 안 되는 사업을 과감히 정리하고 미래 먹거리에 집중하는 체질 개선에 들어갔다는 겁니다.",
            "투자의견 및 목표주가: 신한투자증권은 현대모비스에 대해 투자의견 '매수'와 목표주가 62만원을 유지한다고 밝혔는데요. 2027년에는 사업 구조 재편 성과가 나타나고 2028년 이후에는 소프트웨어 중심 자동차(SDV)와 로보틱스의 성장 잠재력이 실적으로 구체화될 거라고 봤다는 거예요. 쉽게 말하면 지금은 체질을 바꾸는 과도기이지만 앞으로의 성장 가능성이 충분하다고 판단한 셈이에요."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "62",
          "check_flags": "",
          "body_chars": "14414",
          "link": "https://m.stock.naver.com/research/company/98907",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "idd900caecd",
          "source_name": "네이버 리서치 종목",
          "kind": "증권사 리포트",
          "writer": "SK증권",
          "title": "[SK증권] 로킷헬스케어 [IPO 기업 업데이트] 27년, 확인의 시간",
          "easy1_title": "해외 계약은 늘어나는데 비용이 몰려 영업적자는 불가피해요",
          "easy1_desc": "SK증권은 로킷헬스케어의 2026년 3분기 누적 매출액이 224억 원을 기록했다고 밝혔는데요, 연골과 신장 그리고 당뇨발 임상 비용이 한꺼번에 쏠리면서 판관비가 343억 원으로 늘어났기 때문이에요. 그래서 2026년 연간 영업적자는 피할 수 없다는 말이에요. 쉽게 말하면, 글로벌 시장에 나갈 준비를 하느라 비용이 먼저 많이 나간 셈이라는 겁니다.",
          "easy2_title": "노스웰 헬스 본계약은 늦어졌지만 글로벌 확장은 이어지고 있어요",
          "easy2_desc": "SK증권은 미국 노스웰 헬스와의 본계약이 검토 기간이 길어지면서 2027년 상반기로 미뤄졌다고 설명했는데요, 대신 중국과 중동 그리고 남미에서는 잇따라 수출 계약을 따내며 가능성을 확인했다는 계획이에요. 계약이 늦어져 매출과 수익성 개선도 2028년으로 밀린다는 단점은 있는데, 장점은 파트너사가 비용을 부담하는 구조라 회사의 부담을 줄였다는 겁니다. 쉽게 말하면, 미국 일은 조금 늦어졌어도 다른 나라에서 차근차근 활로를 넓히고 있다는 말이에요.",
          "topic": "SK증권은 로킷헬스케어의 임상 진행 상황과 해외 계약 지연 및 확대 흐름을 짚어봤어요.",
          "points": [
            "임상 및 급여 평가 일정: SK증권은 104명 대상의 국내 연골 재생 임상이 환자 등록을 12월 중에 마무리하고 2028년 초에 결과를 확인할 수 있을 것으로 보았는데요, 120명 대상의 당뇨발 임상은 2027년 1분기 등록 완료를 목표로 환자를 모으고 있다는 거예요. 이 임상이 끝나면 3개월간의 추적 관찰을 거쳐 2027년 말 신의료기술 평가를 통해 급여 여부가 결정될 전망이라는 겁니다.",
            "해외 파트너십과 수출: SK증권은 중국 하이난 의료특구에 당뇨발 재생 플랫폼 첫 수출을 추진 중이고 사우디 라이프호프 메디컬과는 연골 재생 독점판매 본계약을 맺었다고 밝혔는데요, 현지 임상과 인허가 비용을 파트너사가 내는 구조라 회사의 비용 부담을 줄일 수 있다는 말이에요. 남미 브라질에서도 파트너사를 통해 대형 의료보험 네트워크의 기술 검증용 제품을 확보해 2027년 초에 선적할 계획이라는 겁니다.",
            "미국 사업 재편과 신사업: SK증권은 미국의 기존 유통 파트너사가 과잉 홍보로 FDA 경고장을 받아 계약 해지 절차를 밟고 있어 성과 확인에 시간이 걸릴 것으로 보았는데요, 대신 11월에 회생절차 중인 이노피아테크를 70억 원에 인수하기로 결정하면서 스마트병실 사업 진출도 추진하고 있다는 계획이에요. 로킷아메리카의 나스닥 상장은 미국 내 전략적 투자 유치를 더 강화한 다음에 추진할 것으로 판단된다는 겁니다."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "",
          "body_chars": "6667",
          "link": "https://m.stock.naver.com/research/company/98906",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "i70940f4e03",
          "source_name": "네이버 리서치 종목",
          "kind": "증권사 리포트",
          "writer": "한국IR협의회",
          "title": "[한국IR협의회] 켐트로스 반도체 소재가 외형 성장 및 실적 턴어라운드 견인",
          "easy1_title": "반도체 소재가 크면서 실적이 확 살아났어요",
          "easy1_desc": "켐트로스의 실적을 뜯어봤더니 2026년 3분기 누적 매출액이 666억 원으로 전년 동기 대비 66.4%나 늘었다고 해요. 뭔 소리냐면, 반도체 포토레지스트(PR) 소재가 엄청 잘 팔리면서 전체 매출과 이익이 크게 좋아졌다는 말이에요. 쉽게 말하면, 핵심 사업이 자리를 잡으면서 영업이익이 98억 원으로 흑자전환에 성공한 셈이라는 말입니다.",
          "easy2_title": "앞으로는 1000억 원 넘는 매출을 낼 것으로 기대돼요",
          "easy2_desc": "그래서 증권사는 켐트로스가 2026년에 이어 2027년에도 가파른 성장을 이어갈 것으로 전망했는데요, 구체적인 이유는 반도체 공정소재 매출이 계속 불어나기 때문이라는 거예요. 매출 규모가 커지면 이익도 같이 불어나는 장점이 있는데, 대신 전방 산업의 수요가 흔들리면 타격을 받을 수 있다는 점도 염두에 두어야 한다는 겁니다.",
          "topic": "켐트로스가 반도체 포토레지스트 소재의 고성장에 힘입어 뚜렷한 실적 턴어라운드를 이룰 것이라는 한국IR협의회의 전망이에요.",
          "points": [
            "반도체 PR 소재의 고성장: 반도체 PR 소재 매출액은 2023년 49억 원에서 2026년 506억 원으로 늘어날 것으로 추정된다고 해요. 뭔 소리냐면, KrF 폴리머와 극자외선(EUV) 공정소재가 회사의 성장을 이끌고 있다는 말이에요. 쉽게 말하면, 반도체 부문이 전체 매출의 절반 이상을 차지하는 최대 사업부로 완전히 자리 잡았다는 겁니다.",
            "수익성 개선과 흑자전환: 설비 가동률이 올라가면서 2026년 3분기 누적 영업이익은 98억 원을 기록해 흑자전환을 이뤄냈다고 해요. 매출이 늘어나는 동안 비용은 적게 늘어나서 이익률이 좋아졌다는 거예요. 쉽게 말하면, 공장을 돌릴수록 남는 장사가 되는 구조로 바뀌었다는 셈입니다.",
            "국산화 및 선단공정 수혜: 일본 기업이 과파하던 시장에서 국내 생산과 국산화 요구가 커지면서 기회가 되고 있다고 해요. 증권사는 첨단 미세공정 투자가 늘어나면서 회사의 역할이 더 커질 것으로 봤다는 거예요. 다만 이 과정에서 글로벌 고객사의 승인과 품질 기준을 계속 충족해야 한다는 과제도 함께 따른다는 겁니다."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "긴 원문 — 앞 30000자만 읽음(전체 38776자)",
          "body_chars": "38776",
          "link": "https://m.stock.naver.com/research/company/98904",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "ib05269d2e6",
          "source_name": "네이버 리서치 종목",
          "kind": "증권사 리포트",
          "writer": "한국IR협의회",
          "title": "[한국IR협의회] 에이직랜드 메모리향 양산 확대, 본격적인 실적 성장",
          "easy1_title": "메모리 컨트롤러를 중심으로 양산 사업을 본격적으로 키우고 있습니다",
          "easy1_desc": "에이직랜드가 SK하이닉스와 파두 같은 주요 메모리 고객사를 확보하면서 설계 중심에서 양산 매출 확대로 이어지는 흐름을 만들었는데요, 실제로 2026년 3분기 누적 기준 메모리향 매출 비중이 65.3%까지 커졌거든요. 이게 뭔 소리냐면, 과거 5G RF칩 중심의 구조에서 벗어나 스토리지와 메모리 컨트롤러를 새로운 성장 동력으로 확실하게 잡았다는 말이에요. 쉽게 말하면, 양산 매출이 불어나면서 전사 실적이 튼튼해지는 셈이라는 겁니다.",
          "easy2_title": "대만 R&D센터와 자체 플랫폼을 발판 삼아 북미 시장을 두드리고 있습니다",
          "easy2_desc": "2024년에 대만 R&D센터를 세워서 3나노 이하 공정이나 첨단 패키징 같은 어려운 기술을 갈고닦았는데요, 그 덕분에 해외 매출 비중이 2025년 7.1%에서 2026년 3분기 누적 21.1%까지 쑥 올라갔거든요. 앞으로는 자체 설계 플랫폼인 AxHub를 앞세워 북미의 중소형 팹리스와 스타트업까지 고객으로 끌어들이겠다는 계획이에요. 해외 판로가 넓어진다는 장점은 있는데, 대신 새로운 지역에서 자리를 잡을 때까지 현지 투자 비용이 계속 들어간다는 점도 같이 따라온다는 겁니다.",
          "topic": "한국IR협의회는 에이직랜드가 TSMC VCA 파트너로서 메모리 컨트롤러 양산을 늘리고 해외 사업을 넓히며 본격적인 실적 성장을 이룰 것으로 봤습니다.",
          "points": [
            "메모리 컨트롤러 양산: 파두와 SK하이닉스 등 탄탄한 고객사를 바탕으로 메모리 컨트롤러 개발과 양산 공급을 척척 해내고 있는데요, 2026년 3분기 누적 제품 매출액이 339억원으로 2025년 연간 매출액인 54억원을 이미 훨씬 뛰어넘었거든요. 뭔 소리냐면, 일회성 용역에 그치지 않고 제품이 꾸준히 팔리는 구조로 체질이 바뀌고 있다는 말이에요.",
            "해외 사업 영토 확장: 대만 법인에서 3나노 이하 선단공정과 첨단 패키징 대응력을 단단하게 다지면서 해외 시장에서 실적을 쏠쏠하게 거두고 있는데요, 이 탄력을 받아 2028년에는 미국 법인까지 세우겠다는 구체적인 청사진을 그렸거든요. 쉽게 말하면, 대만에서 쌓은 기술력을 무기로 북미 무대까지 차근차근 걸어 나간다는 겁니다.",
            "2027년 이익 성장 전망: 증권사는 2027년 연결 매출액이 2,553억원으로 작년보다 29.5% 늘어나고, 영업이익은 140억원으로 136.1% 급증할 것으로 추정했는데요, 양산 매출 비중이 2026년 26.9%에서 2027년 47.0%로 커지면서 이익 창출 능력이 뚜렷하게 좋아질 거라는 분석이에요. 다만 상장 초기 기대치에 못 미쳤던 아쉬움이 있는 만큼, 앞으로 양산이 얼마나 탄탄하게 이익과 현금으로 이어지는지가 중요한 관건이라고 보입니다."
          ],
          "evidence_ok": "5/6",
          "bad_numbers": "",
          "check_flags": "긴 원문 — 앞 30000자만 읽음(전체 36949자); easy1 근거 원문에 없음",
          "body_chars": "36949",
          "link": "https://m.stock.naver.com/research/company/98903",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "i5500694aaa",
          "source_name": "네이버 리서치 종목",
          "kind": "증권사 리포트",
          "writer": "한국IR협의회",
          "title": "[한국IR협의회] 아이언디바이스 오디오를 넘어 전력제어 IC로",
          "easy1_title": "오디오를 넘어 전력제어 IC로 확장하겠습니다",
          "easy1_desc": "아이언디바이스는 기존 오디오용 스마트파워앰프 중심에서 인공지능 데이터센터와 로봇 시장에 쓰이는 화합물 전력반도체용 파워IC로 사업 영역을 넓혀 왔는데요. 전력제어 IC는 전력소자의 스위칭 속도와 동작 시점을 제어하고 과전류와 과전압으로부터 시스템을 보호하는 역할을 하거든요. 2026년에 질화갈륨 게이트드라이버 초도 양산을 시작하면서 새로운 성장동력을 다지고 있다는 말이에요. 쉽게 말하면, 기존의 소리 제어 기술을 바탕으로 고전압 전력 제어 시장까지 뛰어든 셈이라는 겁니다.",
          "easy2_title": "연구개발비용 부담으로 영업적자는 이어지겠습니다",
          "easy2_desc": "증권사는 아이언디바이스의 2026년 매출액을 195억원으로 추정했고 영업손실은 60억원으로 예상했는데요. 태블릿PC향 공급 효과가 반영되면서 매출은 늘어나지만, 신사업 연구인력을 확충하고 연구개발비가 증가하면서 적자 규모는 커진다는 겁니다. 2027년에도 매출액은 213억원으로 늘어나고 영업손실은 54억원을 기록해 외형 성장은 이어질 것으로 전망했는데요. 연구개발 투자가 지속되지만 고정비 증가율이 낮아지면서 수익성 개선을 돕는다는 점은 장점이지만, 당분간 적자 구조를 벗어나기는 어렵다는 단점도 같이 따라온다는 겁니다.",
          "topic": "아이언디바이스의 사업 구조와 오디오칩 및 전력제어 IC 시장에서의 성장 전략을 분석한 리포트예요.",
          "points": [
            "스마트파워앰프 공급 확대: 삼성전자 스마트폰과 태블릿PC에 스마트파워앰프를 공급하면서 실적 성장을 이끌고 있는데요. 태블릿PC향 공급이 시작되면서 분기 매출액이 기존 30억원 내외에서 50억원 내외로 불어났다는 거예요. 앞으로 프리미엄 스마트폰이나 신규 디바이스로 공급을 더 넓혀갈 계획이랍니다.",
            "화합물 전력반도체 진출: 인공지능 데이터센터와 휴머노이드 로봇 시장이 커지면서 전력제어 IC 수요도 함께 늘어날 것으로 보이는데요. 아이언디바이스는 질화갈륨 게이트드라이버 초도 양산을 시작했고 관련 제품 프로모션을 진행하고 있거든요. 데이터센터 분야는 신뢰성과 안전성이 중요해 인증에 시간이 걸리기 때문에 2027년 실적 추정치에는 아직 반영하지 않았다는 거예요.",
            "실적과 밸류에이션 전망: 증권사는 아이언디바이스의 2027년 매출액을 213억원으로 추정하고 영업손실 54억원을 기록할 것으로 전망했는데요. 시가총액은 약 207억원으로 2027년 예상 주가매출비율 1.0배 수준에서 거래되고 있거든요. 전력제어 IC 사업에서 본격적인 양산 성과가 나타나면 글로벌 동종업체 대비 할인된 밸류에이션을 다시 평가받을 수 있을 거라는 분석이에요."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "예측 의심: 인공지능 데이터센터와 휴머노이드 로봇 시장이 커지면서 전력제어 IC 수요도 함께 늘어날 것으로 보이는데요.",
          "body_chars": "27338",
          "link": "https://m.stock.naver.com/research/company/98902",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "id2132518f4",
          "source_name": "네이버 리서치 종목",
          "kind": "증권사 리포트",
          "writer": "IBK투자증권",
          "title": "[IBK투자증권] 한중엔시에스 선제적 투자가 결실을 맺는 2028년",
          "easy1_title": "에너지저장장치 사업이 커지면서 구조적으로 성장할 거라는 겁니다",
          "easy1_desc": "IBK투자증권은 한중엔시에스가 에너지저장장치용 수냉식 냉각 시스템을 단독 공급하면서 구조적으로 외형이 커질 거라고 봤는데요. 고객사가 북미 쪽 생산능력을 키우고 수주도 많이 확보해 둔 상태거든요. 쉽게 말하면, 전방 시장이 커지는 만큼 동사도 같이 클 수밖에 없다는 말이에요.",
          "easy2_title": "미국 공장이 본격적으로 돌아가는 2028년에 흑자로 돌아설 거라는 겁니다",
          "easy2_desc": "미국 인디애나주 공장이 2027년 6월 완공을 목표로 지어지고 있어서 2028년 2분기부터는 본격적으로 매출이 나올 예정인데요. 먼저 투자를 많이 하는 바람에 초기에는 비용 부담이 커서 수익성 개선이 조금 더딜 수도 있다는 거예요. 대신 하반기로 갈수록 나아져서 2028년에는 연간 흑자로 전환될 것으로 증권사는 기대하고 있다는 겁니다.",
          "topic": "한중엔시에스가 에너지저장장치와 데이터센터용 제품 공급을 늘리고 미국 공장을 지으면서 2028년에 본격적으로 성장할 거라는 IBK투자증권의 분석이에요.",
          "points": [
            "에너지저장장치 사업 확대: 고객사가 북미 에너지저장장치 생산능력을 키우고 대규모 수주를 확보하면서 공급업체인 한중엔시에스의 실적도 커질 거라는 분석이에요. 냉각 시스템 부품 양산에 들어가면서 구조적인 성장이 기대된다는 말이에요.",
            "데이터센터 시장 진출: 인공지능 데이터센터가 늘어나면서 배터리 시스템 수요도 꾸준히 증가할 전망인데요. 기존의 부품 공급을 넘어서 랙 단위의 시스템 공급으로 사업 영역이 넓어진다는 겁니다.",
            "미국 투자와 흑자 전환: 미국 공장을 짓느라 먼저 돈이 들어가서 2027년에는 비용 부담이 생기지만, 2028년 2분기부터는 본격적인 양산 매출이 나올 예정이에요. 쉽게 말하면, 선제적 투자가 마무리되면서 2028년에는 연간 흑자로 돌아설 것으로 보인다는 겁니다."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "예측 의심: 쉽게 말하면, 선제적 투자가 마무리되면서 2028년에는 연간 흑자로 돌아설 것으로 보인다는 겁니다.",
          "body_chars": "7693",
          "link": "https://m.stock.naver.com/research/company/98900",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "ia30b08bcab",
          "source_name": "네이버 리서치 종목",
          "kind": "증권사 리포트",
          "writer": "IBK투자증권",
          "title": "[IBK투자증권] 원익QnC 쿼츠의 성장판은 열려있다",
          "easy1_title": "반도체 부품 수요가 늘어나니 증설해서 잡겠다",
          "easy1_desc": "IBK투자증권은 원익QnC가 웨이퍼 생산 증가와 고사양화 덕분에 핵심 부품인 쿼츠웨어 수요가 늘어날 것으로 봤는데요, 이에 대응하려고 2026년에 약 450억원을 투자해 식각용 쿼츠웨어 생산설비를 증설했다는 겁니다. 신규 설비가 2027년 2분기부터 가동되면 매출이 늘어난다는 장점이 있는데, 대신 대규모 투자가 이어지면서 비용 관리도 같이 중요해진다는 점이 따라온다는 겁니다. 쉽게 말하면, 밀려드는 주문을 소화하려고 공장을 키워서 몸집을 불리는 셈이에요.",
          "easy2_title": "목표주가는 34000원으로 새로 잡고 지켜보겠다",
          "easy2_desc": "IBK투자증권은 원익QnC에 대해 투자의견 매수와 함께 목표주가 34,000원을 새로 제시했는데요, 2027년 예상 실적을 바탕으로 글로벌 동종 업계의 주가수익비율(PER) 평균에서 20%를 할인해 계산했다는 거예요. 향후 공장 증설과 실적 성장이 실제로 이뤄지면 주가에 긍정적일 수 있다는 기대가 있는데, 반대로 전방 산업의 속도가 예상보다 느려지면 부담이 될 수도 있다는 겁니다. 쉽게 말하면, 회사의 성장성에 기대를 걸고 새로 커버리지를 시작했다는 말이에요.",
          "topic": "IBK투자증권은 원익QnC가 반도체 공정 부품의 수요 증가와 적극적인 설비 증설을 바탕으로 꾸준한 성장을 이어갈 것으로 봤다.",
          "points": [
            "쿼츠웨어 수요 증가: 원익QnC의 주력 제품인 쿼츠웨어는 교체 주기가 짧은 소모성 부품이라 웨이퍼 생산량과 밀접하게 맞물려 있는데요, 특히 HBM의 세대가 진화하면서 TSV 개수가 늘어나 증착과 식각 공정 시간이 길어져 수요가 더 불어난다는 거예요. 뭔 소리냐면, 반도체 성능이 좋아질수록 부품을 더 많이 쓰게 된다는 말이에요.",
            "전 사업부 증설 추진: 그래서 원익QnC는 늘어나는 수요를 잡으려고 구미 본사의 식각용 쿼츠 장비 증설에 450억원을 투자했고, 대만과 평택에서도 생산능력을 늘리는 중이라는 겁니다. 신규 설비들이 차례대로 가동에 들어가면 2027년 연결 매출액은 1조 2,071억원, 영업이익은 1,740억원에 이를 것으로 추정했다는 거예요.",
            "신사업 및 원소재 다변화: 쿼츠웨어뿐만 아니라 자회사 모멘티브를 통한 쿼츠 원소재 사업과 세라믹 히터 및 정전척 같은 세라믹 부품 신사업도 키우고 있는데요, 세라믹 부문은 생산능력 확대를 바탕으로 2027년 매출액이 407억원으로 성장할 전망이라는 겁니다. 쉽게 말하면, 주력 제품에 새로운 먹거리까지 더해 사업 영역을 넓히고 있는 셈이에요."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "",
          "body_chars": "15488",
          "link": "https://m.stock.naver.com/research/company/98899",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "i96d181ec28",
          "source_name": "네이버 리서치 산업",
          "kind": "증권사 리포트",
          "writer": "대신증권",
          "title": "[대신증권]  항상 엔진을 켜둘게",
          "easy1_title": "신조 발주와 선박 대형화로 엔진 수요가 계속 늘어날 겁니다",
          "easy1_desc": "2026년 1월부터 11월까지 글로벌 신조 발주는 3,604척으로 전년 동기 대비 9.2% 증가했는데요, 척당 평균 GT도 61% 커졌다는 말이에요. 대형선 비중이 커지면서 고출력 엔진 수요까지 같이 불어나는 셈이에요. 쉽게 말하면, 배를 더 많이 더 크게 만드니까 엔진이 훨씬 더 많이 팔린다는 겁니다.",
          "easy2_title": "AI 데이터센터의 전력 부족이 발전엔진의 새로운 성장을 이끕니다",
          "easy2_desc": "2030년 데이터센터 전력 소비량이 950TWh로 2025년 대비 2배 늘어날 전망인데요, 전력망 연결이 늦어져서 자체 발전설비를 찾는 곳이 많아졌거든요. 구축 기간이 짧고 비용이 저렴한 중속 가스엔진이 그 틈새를 파고드는 셈이에요. 쉽게 말하면, 전기가 급한 데이터센터 때문에 엔진이 배 밖으로 나갈 기회를 잡았다는 말이에요.",
          "topic": "대신증권은 글로벌 신조 발주 확대와 환경규제에 따른 이중연료(DF) 엔진 수요, 그리고 AI 데이터센터용 발전엔진 신사업이 국내 엔진사에 큰 성장을 가져다줄 것이라고 봤다.",
          "points": [
            "신조 발주 호조와 중국 공급 제약: 글로벌 신조 발주가 이어지면서 국내 조선사의 일감이 탄탄해졌는데요, 중국 조선소들이 건조 능력을 키웠지만 고사양 엔진 생산이 못 따라간다는 말이에요. 뭔 소리냐면, 중국의 공급 부족이 고스란히 국내 엔진사들의 추가 수주 기회로 이어진다는 겁니다.",
            "환경규제에 따른 DF 엔진 수혜: IMO 규제 채택이 늦춰졌어도 EU ETS와 FuelEU Maritime 같은 탄소 감축 압박은 피할 수 없는데요, LNG 벙커링 항만이 222곳으로 메탄올보다 훨씬 많아 현실적인 대안이 되고 있거든요. 쉽게 말하면, 규제 칼바람 속에서 인프라를 쥔 LNG DF 엔진이 수익성을 끌어올린다는 셈이에요.",
            "육상 발전 시장 진출과 데이터센터: AI 데이터센터가 늘어나면서 전력망 접속이 지연되는 바람에 자체 발전 수요가 커졌는데요, 가스엔진은 가스터빈보다 공기가 30개월로 짧고 균등화발전비용이 103.0달러/MWh로 가장 낮다는 장점이 있거든요. 쉽게 말하면, 납기가 빠른 모듈형 가스엔진이 전력 공백을 메우며 새로운 돌파구가 된다는 겁니다."
          ],
          "evidence_ok": "5/6",
          "bad_numbers": "",
          "check_flags": "긴 원문 — 앞 30000자만 읽음(전체 41949자); topic 근거 원문에 없음",
          "body_chars": "41949",
          "link": "https://m.stock.naver.com/research/industry/47656",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "i2e095f526b",
          "source_name": "네이버 리서치 산업",
          "kind": "증권사 리포트",
          "writer": "하나증권",
          "title": "[하나증권]  해약환급금준비금, 구조적 할인 요인 완화 기대",
          "easy1_title": "해약환급금준비금 제도가 바뀌면 보험사 부담이 줄어들 겁니다",
          "easy1_desc": "금융당국이 해약환급금준비금 제도 개선안 발표를 검토 중이라는 소식을 뜯어봤더니, 음의 보험부채를 0으로 바꾸고 변액보험을 적립 대상에서 빼준다고 해요. 그렇게 되면 손해보험사는 준비금이 기존 대비 약 70% 줄어들고 생명보험사는 변액보험이 차지하는 비중이 약 40~50%에 달하는 만큼 적립 부담이 크게 덜어질 거라는 말이에요. 쉽게 말하면, 보험사들이 돈을 덜 묶어두게 된다는 셈입니다.",
          "easy2_title": "주주들에게 돌려줄 배당 시점도 당겨질 것으로 보입니다",
          "easy2_desc": "준비금 적립 부담이 줄어들면 배당 여력이 커질 수 있는지 살펴봤더니, 무배당 보험사들의 즉각적인 배당 재개는 회사별 준비금 환입 규모와 자본건전성을 따져봐야 해서 바로 되기는 어려울 수 있다고 해요. 그렇지만 매년 버는 이익 중 배당으로 쓸 수 있는 비중이 늘어나기 때문에 배당 재개 시점은 당초 예상보다 앞당겨질 것으로 하나증권은 전망했어요. 쉽게 말하면, 주주환원에 대한 기대감이 커져서 주가에도 좋은 영향을 준다는 겁니다.",
          "topic": "하나증권은 해약환급금준비금 제도 개선이 보험사의 구조적 할인 요인을 완화하고 배당 재개 시점을 앞당길 것으로 봤다.",
          "points": [
            "제도 개선 방향: 금융당국이 검토 중인 개선안을 살펴보았더니 음의 보험부채를 0으로 적용하고 변액보험을 적립 대상에서 제외하기로 했다고 해요. 계약 초기 해약환급금이 없거나 변액보험의 특별계정으로 재원이 확보되는 점을 고려한 조치라는 말이에요. 쉽게 말하면, 불필요한 적립 기준을 손보겠다는 겁니다.",
            "적립 부담 완화 효과: 이 제도가 바뀌었을 때 어떤 변화가 생기는지 따져봤더니 손해보험사의 준비금은 기존 대비 약 70% 감소하고 생명보험사도 변액보험 비중이 약 40~50%에 달해 상당한 부담 완화가 기대된다고 해요. 그동안은 안정적인 이익에도 준비금 때문에 주주환원이 어려웠지만 이제는 상충관계가 완화된다는 거예요. 쉽게 말하면, 보험사들의 이익이 주주에게 갈 수 있는 길이 열린다는 셈입니다.",
            "배당 재개 전망: 바로 배당을 다시 시작하기는 어렵겠지만 언제쯤 가능할지 점검해 봤더니 회사별 준비금 환입 규모나 자본건전성을 따져봐야 하므로 즉각적인 배당 재개는 어려울 수 있다고 해요. 그렇지만 신규 적립 부담이 줄어들어 배당 재원 비중이 확대되므로 무배당 보험사들의 배당 재개 시점은 당초 예상보다 앞당겨질 것으로 하나증권은 전망했어요. 쉽게 말하면, 현대해상이나 한화손해보험 같은 종목들은 기대감만으로도 주가 리레이팅이 이어질 수 있다는 말이에요."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "",
          "body_chars": "6006",
          "link": "https://m.stock.naver.com/research/industry/47654",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "i646d8d4cdf",
          "source_name": "네이버 리서치 산업",
          "kind": "증권사 리포트",
          "writer": "하나증권",
          "title": "[하나증권]  요금인하 2.5조원은 여전히 크다",
          "easy1_title": "산업용 전기요금 인하로 한국전력 매출이 2.5조원 줄어들 전망입니다",
          "easy1_desc": "정부가 2027년 4월부터 비수도권 산업용 전기요금을 평균 9원/kWh 내리기로 결정했는데요. 이로 인해 한국전력의 매출이 2.5조원 정도 감소할 것으로 증권사는 추정하고 있어요. 기존 계획과 비교하면 매출 감소 폭은 비슷한 수준이라는 말이에요. 시행 가능성이 높아서 한국전력의 실적 전망치도 차례대로 낮아질 것으로 보입니다.",
          "easy2_title": "연료비 조정단가 상한을 높여서 이익을 개선하려는 움직임이 있습니다",
          "easy2_desc": "정부가 한국전력의 재무 상황을 개선하기 위해 연료비 조정단가의 상하한 범위를 현재 ±5원에서 ±10원으로 넓히는 방안을 검토 중인데요. 만약 상단인 +10원/kWh으로 결정되면 연간 2.5조원 정도의 이익 개선 효과가 나타날 수 있다는 겁니다. 다만 산업용 전기요금 인하와 동시에 인상 정책을 펴기는 쉽지 않을 것으로 증권사는 판단하고 있어요.",
          "topic": "산업용 전기요금 인하 정책과 한국전력의 재무 개선 방안에 대한 분석입니다.",
          "points": [
            "산업용 전기요금 지역 차등제: 2027년 4월부터 전국 228개 시군구를 11개 지역으로 나누어 산업용 전기요금을 차등 적용할 계획인데요. 이 정책으로 인해 산업계의 전기요금 부담은 연간 2.5조원 줄어들 것으로 보입니다.",
            "연료비 조정단가 상한 확대 검토: 정부가 연료비 변동분을 전기요금에 더 잘 반영하기 위해 연료비 조정단가의 상하한을 ±10원/kWh으로 확대하는 방안을 논의하고 있는데요. 구체적인 조정 폭과 시기는 아직 정해지지 않았다는 말이에요.",
            "해상풍력 및 발전 시장 현황: 해상풍력 발전사업허가가 공공부문 중심으로 재편되면서 민간 투자가 위축될 가능성이 있는데요. 또한 발전용 LNG 개별소비세 인하 조치가 2027년 상반기까지 연장될 것으로 증권사는 전망했습니다."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "예측 의심: 시행 가능성이 높아서 한국전력의 실적 전망치도 차례대로 낮아질 것으로 보입니다.; 예측 의심: 이 정책으로 인해 산업계의 전기요금 부담은 연간 2.5조원 줄어들 것으로 보입니다.",
          "body_chars": "15549",
          "link": "https://m.stock.naver.com/research/industry/47653",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "id773e4869d",
          "source_name": "네이버 리서치 산업",
          "kind": "증권사 리포트",
          "writer": "유진투자증권",
          "title": "[유진투자증권]  안녕하세요 데일리에요(로봇/방산/조선)",
          "easy1_title": "레인보우로보틱스가 미국 시장에 로봇을 팔 수 있게 됐어요",
          "easy1_desc": "미국 연방통신위원회인 FCC가 레인보우로보틱스의 이동형 양팔로봇인 RB-Y1에 대해 조건부 승인을 내렸는데요. 미국 전쟁부의 국가안보 심사를 통과하면서 규제 대상에서 빠지게 된 겁니다. 쉽게 말하면 미국으로 로봇을 수출할 수 있는 길이 열렸다는 뜻이에요. 내년 CES에서는 이 로봇과 사족보행로봇까지 선보일 예정이라고 합니다.",
          "easy2_title": "한화시스템이 필리조선소 매각 가격을 낮췄어요",
          "easy2_desc": "한화시스템이 미국 필리조선소 지분 60%를 팔기로 했는데, 그 금액을 기존 3,251억원에서 2,221억원으로 낮췄다는 소식이에요. 선박을 만드는 원가가 오르고 환율이 변하는 등 상황이 바뀌어서 외부 기관이 다시 가치를 평가한 결과거든요. 당장 확보할 수 있는 돈은 줄었지만, 2027년에 회사를 연결 대상에서 빼면서 수익성이 좋아질 거라는 방향은 그대로라고 봤습니다.",
          "topic": "유진투자증권은 12월 23일 기준 로봇, 방산, 조선 산업의 주요 뉴스들을 정리하여 전달했어요.",
          "points": [
            "로봇 산업의 미국 진출: 레인보우로보틱스가 미국 FCC의 승인을 받아 수출 정상화가 기대되는 상황이에요. 또한 LG전자가 휴머노이드 판매 인력을 뽑고, 씨메스로보틱스가 100억을 추가로 유치하는 등 로봇 업계의 움직임이 활발합니다.",
            "방산 분야의 수주와 사업: 한화시스템은 레이저 대공무기 천광을 양산하고 있고, 한화에어로스페이스는 베트남에 제3공장을 착공할 계획이에요. 유럽 방산주들은 러시아의 위협이 커지면서 반등하는 흐름을 보이고 있다는 게 증권사의 분석입니다.",
            "조선업의 신기술과 수주: 한국선급과 HD현대가 120MW급 부유식 원자력 발전설비에 대한 개념승인을 받았는데요. 바지선 형태로 연안에 전력을 공급하는 방식입니다. 한화엔진은 한화오션으로부터 선박 엔진을 수주하는 등 조선업계의 소식도 이어졌습니다."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "",
          "body_chars": "2241",
          "link": "https://m.stock.naver.com/research/industry/47652",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "i64ca183896",
          "source_name": "네이버 리서치 산업",
          "kind": "증권사 리포트",
          "writer": "유진투자증권",
          "title": "[유진투자증권]  FDA 허가에서 보험급여까지 RAPID 하게",
          "easy1_title": "미 의회가 통과시킨 의료기기 신속 법안으로 불확실성이 줄어들 전망입니다",
          "easy1_desc": "유진투자증권은 미국 상원이 12월 20일에 혁신의료기기의 메디케어(미국의 고령자 건강보험) 급여 결정을 앞당기는 RAPID 제도 법안을 통과시켰다고 밝혔는데요. 이번 법안에는 절차 마련 기한과 전담 예산이 명시되면서 과거 유사 정책에 비해 실행 가능성도 높아졌다고 봤다는 겁니다. 그래서 FDA(미국 식품의약국) 허가와 메디케어 급여 사이의 공백을 줄이면서 혁신의료기기의 상업화 불확실성을 일부 낮춰줄 것으로 예상한다는 말이에요. 쉽게 말하면, 새 의료기기를 시장에 내놓을 때 겪던 행정적 지연 위험이 한결 완화되는 셈이라는 겁니다.",
          "easy2_title": "임상 단계부터 미리 협의해서 최종 급여 결정까지 속도를 내겠다는 계획입니다",
          "easy2_desc": "RAPID의 핵심은 허가용 임상시험 설계 단계에서 급여 심사에 필요한 근거 요건을 사전에 확정하는 것인데요. FDA와 CMS(메디케어·메디케이드서비스센터)가 평가변수를 미리 합의함으로써 중복 연구 부담을 덜어준다는 말이에요. CMS는 요건을 충족한 제품에 대해 허가 당일 전국 단위 급여 결정안을 공개하고 약 60~90일 내에 최종 결정을 내리는 것을 목표로 하고 있다는 겁니다. 일정을 앞당겨 투자금 회수 예측 가능성이 높아진다는 장점이 있는데, 대신 급여 결정이 곧바로 매출로 이어지는 것은 아니어서 의료기관 도입에 필요한 근거를 개발 초기부터 쌓아야 한다는 점도 같이 따라온다는 겁니다.",
          "topic": "유진투자증권은 미국 의회를 통과한 혁신의료기기 급여 신속화 법안(RAPID)이 국내외 의료기기 기업들의 개발 전략과 투자 환경에 미칠 영향에 대해 분석했어요.",
          "points": [
            "RAPID 제도를 통한 급여 지연 완화: 유진투자증권은 RAPID 제도가 시행될 경우 FDA 허가와 메디케어 급여 사이의 공백을 줄여줄 것으로 예상했는데요. 과거 JAMA Health Forum 자료에 따르면 2016년부터 2019년까지 허가를 받은 64개 기술의 메디케어 급여 확보 소요 기간은 중앙값 5.7년에 달했다고 해요. 뭔 소리냐면, 사전에 근거를 확보해 허가 후 추가 연구 비용과 상업화 지연 위험을 크게 덜어낸다는 말이에요.",
            "중장기 R&D 투자 유인 확대: 급여 결정 기간이 단축되고 투자금 회수 시점의 예측 가능성이 높아질 경우 신규 의료기술에 대한 연구개발 투자 유인이 확대될 것으로 판단했는데요. 개발 초기 대상 환자군 및 평가변수 협의에 시간이 소요될 수 있지만 선제적 대응이 가능하다는 거예요. 쉽게 말하면, 불확실성이 낮아지면서 기업들이 중장기 R&D에 더 적극적으로 나설 수 있는 토대가 마련된다는 겁니다.",
            "국내 기업의 미국 진출 전략 변화: 유진투자증권은 국내 기업들에게 미치는 영향이 단기간에는 제한적일 수 있지만 일부 혁신의료기기 제품들은 개발 단계부터 미국 내 급여 가능성을 가늠할 수 있게 될 것으로 기대했는데요. 다만 급여 결정이 곧바로 매출로 이어지는 것은 아니라는 점을 강조했어요. 청구 코드와 지급액 확보를 거쳐 의료기관의 실제 도입이 이루어져야 하므로 개발 초기부터 관련 근거를 축적하는 것이 중요해질 전망이라는 겁니다."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "",
          "body_chars": "5793",
          "link": "https://m.stock.naver.com/research/industry/47651",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "i03c3b19d55",
          "source_name": "네이버 리서치 산업",
          "kind": "증권사 리포트",
          "writer": "유진투자증권",
          "title": "[유진투자증권]  스페이스 X, 스타십 1·2단 완전 회수 성공",
          "easy1_title": "스타쉽 1단과 2단 모두 처음으로 회수했어요",
          "easy1_desc": "스페이스X가 16차 시험 발사에서 1단 부스터와 2단 스타쉽을 모두 타워에 캐치하는 데 성공했다고 하는데요, 이게 궤도급 발사체 중에서는 처음 있는 일이라는 거예요. 부스터는 발사 약 6분 30초 만에, 2단은 궤도 비행과 22시간 30분의 비행을 거쳐서 회수됐거든요. 쉽게 말하면, 로켓의 모든 주요 부품을 버리지 않고 다시 건져 올린 셈이라는 말이에요.",
          "easy2_title": "앞으로는 로켓을 새로 안 만들고 다시 쓴대요",
          "easy2_desc": "그렇게 로켓을 통째로 회수하게 되면 매번 기체를 새로 만들 필요가 없어진다고 보았는데요, 방법은 점검을 거쳐서 똑같은 기체를 다시 발사에 투입하겠다는 계획이에요. 발사 비용이 낮아지고 발사 횟수 상한이 완화된다는 장점이 있는데, 대신 회수된 기체를 얼마나 잘 정비하고 다시 띄우느냐가 상용화 속도를 결정한다는 점도 같이 따라온다는 겁니다.",
          "topic": "스페이스X의 스타쉽 16차 시험 발사에서 1단과 2단 모두 완전 회수에 성공했다는 내용이에요.",
          "points": [
            "역사상 최초의 완전 회수: 스페이스X가 텍사스 스타베이스에서 진행한 스타쉽 16차 시험 발사에서 1단 부스터와 2단 스타쉽 모두를 회수했다고 하는데요, 이게 궤도급 발사체 가운데 처음이라는 거예요. 뭔 소리냐면, 직전 15차 비행에서는 부스터 회수를 포기했었지만 이번에는 두 번째 시도 만에 부스터까지 잡아내며 완전 회성을 달성했다는 말이에요.",
            "발사 비용 절감과 생산 한계 완화: 기체를 매번 새로 만들 필요가 없어지면서 발사 비용은 추진제와 정비 비용 중심으로 낮아진다고 보았는데요, 기체 생산 능력이 정해 온 발사 횟수 상한도 함께 완화된다는 거예요. 쉽게 말하면, 로켓 재사용으로 인해 비용 부담이 줄고 더 자주 쏠 수 있게 된다고 보입니다.",
            "상용화 일정과 향후 계획: 스페이스X는 내년 상반기 주 1회, 하반기 주 2회 발사를 목표로 하고 있다고 밝혔는데요, 플로리다 LC-39A에서의 첫 발사도 준비 중이라는 거예요. 다만 다음 단계는 회수 기체의 재비행 입증인데, 재비행 주기와 정비 비용이 상용화 속도를 결정할 것으로 판단했다고 해요."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "",
          "body_chars": "5883",
          "link": "https://m.stock.naver.com/research/industry/47650",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "i80c7ed1f1e",
          "source_name": "네이버 리서치 산업",
          "kind": "증권사 리포트",
          "writer": "IBK투자증권",
          "title": "[IBK투자증권]  [Europe Tracker] 유럽 11월 BEV YoY +61.9%, YTD 점유율 24.2%까지 확대",
          "easy1_title": "유럽 전기차 시장이 11월에도 크게 성장했습니다",
          "easy1_desc": "2026년 11월 유럽에서 팔린 순수 전기차(BEV)가 작년보다 61.9%나 늘어났는데요. 전체 신차 등록 대수는 7.8% 증가하는 데 그쳤지만, 전기차는 시장 성장을 이끌 만큼 판매량이 크게 뛰었다는 말이에요. 반면 가솔린과 디젤차는 각각 25.1%, 27.7%씩 줄어들며 부진한 흐름을 보였습니다.",
          "easy2_title": "중국 전기차 업체들이 유럽에서 빠르게 점유율을 높이고 있습니다",
          "easy2_desc": "테슬라뿐만 아니라 BYD를 포함한 중국 자동차 회사들이 유럽에서 눈에 띄는 성장세를 보이고 있는데요. 중저가 전기차와 플러그인 하이브리드(PHEV) 모델을 앞세우고 유통망까지 넓히면서 점유율을 키우고 있다는 겁니다. 증권사는 앞으로 유럽의 기존 자동차 업체들과 중국 신규 업체들 사이의 경쟁이 더 치열해질 것으로 전망했습니다.",
          "topic": "2026년 11월 유럽 완성차 시장의 파워트레인별 판매 현황과 주요 업체들의 점유율 변화를 분석한 리포트입니다.",
          "points": [
            "유럽 전기차 판매 및 점유율 확대: 11월 유럽의 순수 전기차(BEV) 판매량은 작년보다 61.9% 증가한 30.6만 대를 기록했습니다. 1월부터 11월까지 누적 점유율은 24.2%로, 작년 같은 기간 16.9%보다 7.3%p 상승하며 가솔린차와의 격차를 벌렸습니다.",
            "국가별 전기차 성장세 차이: 프랑스와 스페인, 독일 등 주요 국가에서 전기차 판매가 크게 늘었는데요. 특히 프랑스는 보조금과 리스 프로그램 효과로 점유율이 47.1%까지 올랐습니다. 반면 이탈리아는 작년 보조금 시행에 따른 높은 기저 효과로 인해 11월 판매량이 39.3% 감소했다고 증권사는 분석했습니다.",
            "완성차 업체별 판매 부진과 경쟁 심화: 폭스바겐과 스텔란티스 등 유럽 주요 완성차 업체들의 11월 판매는 전년 대비 부진했습니다. 현대차그룹도 현대차의 판매 감소로 인해 브랜드 간 차별화가 나타나고 있는데요. 반면 테슬라와 BYD 등은 세 자릿수 성장률을 기록하며 유럽 시장 내 입지를 넓히고 있습니다."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "",
          "body_chars": "28341",
          "link": "https://m.stock.naver.com/research/industry/47649",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "idc538aa40c",
          "source_name": "네이버 리서치 산업",
          "kind": "증권사 리포트",
          "writer": "IBK투자증권",
          "title": "[IBK투자증권]  [Europe Tracker] 유럽 자동차 10월: BEV YoY +61.4%, YTD 점유율 23.4%로 확대",
          "easy1_title": "전기차 팔아봤더니 순식간에 엄청 늘었더라고요",
          "easy1_desc": "2026년 10월 유럽에서 전기차(BEV) 판매량이 작년 같은 기간보다 61.4% 늘어난 28.0만대를 기록했는데요, 전체 시장 성장을 이끌었다는 말이에요. 가솔린과 디젤 같은 내연기관 차들은 각각 -29.8%, -30.7% 줄어들면서 판매 부진이 심해졌거든요. 쉽게 말하면, 내연기관이 줄어든 빈자리를 전기차가 빠르게 채워 가고 있는 셈이에요.",
          "easy2_title": "국가마다 분위기가 좀 달랐는데 테슬라랑 중국 브랜드가 잘나갔어요",
          "easy2_desc": "프랑스와 독일은 전기차 구매 지원과 신규 모델 덕분에 수요가 살아났는데요, 반면에 이탈리아와 스페인은 하이브리드(HEV)나 플러그인하이브리드(PHEV) 중심의 판매가 두드러졌다는 거예요. 게다가 테슬라와 비야디(BYD) 같은 중국 완성차 업체들도 판매량이 크게 늘어나면서 기존 유럽 완성차 업체들의 자리를 위협하고 있거든요. 쉽게 말하면, 유럽 시장에서 전동화 전환은 빨라졌지만 그 혜택을 전통 완성차보다 신흥 브랜드들이 더 많이 가져가는 모습이라는 겁니다.",
          "topic": "2026년 10월 유럽 자동차 시장에서 전기차(BEV) 판매가 크게 늘고 전통 완성차 업체의 점유율이 줄어들었다는 IBK투자증권의 분석이에요.",
          "points": [
            "유럽 신차 및 BEV 판매 증가: 2026년 10월 유럽 연합(EU) 신차 등록 대수는 작년 같은 달보다 2.6% 늘어난 93.9만대를 기록했는데요, 그중에서 전기차(BEV) 판매가 61.4% 늘어나며 전체 성장을 이끌었다는 거예요. 1~10월 누적 기준 전기차 점유율은 23.4%로 전년 16.4%보다 7.0%포인트 올랐거든요.",
            "국가별 전동화 흐름 차이: 프랑스와 독일은 전기차 구매 지원과 신규 모델 덕분에 수요가 살아나면서 전기차 점유율이 각각 41.5%, 37.0%까지 올랐는데요, 반면에 이탈리아는 플러그인하이브리드(PHEV) 판매가 79.0% 늘어나며 전동화 수요를 이끌었다는 거예요.",
            "전통 완성차 약세와 신흥 브랜드 약진: 폭스바겐(Volkswagen Group)이나 스텔란티스(Stellantis) 같은 기존 유럽 완성차 업체들은 대부분 판매가 줄어들었는데요, 반면에 테슬라와 비야디(BYD), 체리(Chery) 같은 브랜드들은 판매량이 급증하며 점유율을 넓혔다는 거예요. 쉽게 말하면, 기존 제조사들의 비중이 줄어드는 동안 가격 경쟁력을 갖춘 브랜드들이 그 빈틈을 빠르게 파고들었다고 증권사는 분석했어요."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "",
          "body_chars": "28340",
          "link": "https://m.stock.naver.com/research/industry/47648",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        }
      ],
      "fed_speeches": [
        {
          "file": "2026-12-01_증언_Bowman_bowman20261201a.md",
          "title": "[증언] 2026-12-01 · Vice Chair for Supervision Michelle W. Bowman",
          "summary_lines": [
            "\"작은 은행을 돕고 낡은 기준을 손보겠다\"",
            "\"은행의 위기 대응 능력을 높이고 감독 구조를 고치겠다\""
          ],
          "addr": "처리-6",
          "source": "v2_secretary/결과/연준연설/2026-12-01_증언_Bowman_bowman20261201a.md"
        },
        {
          "file": "2026-12-11_연설_Cook_cook20261211a.md",
          "title": "[연설] 2026-12-11 · Governor Lisa D. Cook",
          "summary_lines": [
            "\"금융 시스템을 더 잘 살피기 위해 외부 전문가들과 머리를 맞대고 있습니다\"",
            "\"만약에 일어날 일을 미리 상상해 보는 시나리오 분석을 넓혀가고 있습니다\""
          ],
          "addr": "처리-6",
          "source": "v2_secretary/결과/연준연설/2026-12-11_연설_Cook_cook20261211a.md"
        },
        {
          "file": "2026-12-15_연설_Bowman_bowman20261215a.md",
          "title": "[연설] 2026-12-15 · Vice Chair for Supervision Michelle W. Bowman",
          "summary_lines": [
            "\"제대로 된 금융 안정을 위해 규제와 감독을 계속 고쳐 나가야 합니다\"",
            "\"중요한 위험에 집중하고 은행 규모에 맞게 다르게 감독해야 합니다\""
          ],
          "addr": "처리-6",
          "source": "v2_secretary/결과/연준연설/2026-12-15_연설_Bowman_bowman20261215a.md"
        },
        {
          "file": "2026-12-15_증언_Bowman_bowman20261215a.md",
          "title": "[증언] 2026-12-15 · Vice Chair for Supervision Michelle W. Bowman",
          "summary_lines": [
            "\"자본 규제를 바꿨더니 대출 능력은 지키면서 중복 계산은 사라졌다고 해요\"",
            "\"은행이 망한 이유를 찾아내고 연준의 조직 구조도 확 뜯어고치고 있어요\""
          ],
          "addr": "처리-6",
          "source": "v2_secretary/결과/연준연설/2026-12-15_증언_Bowman_bowman20261215a.md"
        },
        {
          "file": "2026-12-16_연설_Bowman_bowman20261216a.md",
          "title": "[연설] 2026-12-16 · Vice Chair for Supervision Michelle W. Bowman",
          "summary_lines": [
            "\"물가 잡는 게 최우선이지만 에너지와 AI 투자도 꼼꼼히 살피고 있어요\"",
            "\"미래를 내다보고 미리 움직이는 정책이 꼭 필요합니다\""
          ],
          "addr": "처리-6",
          "source": "v2_secretary/결과/연준연설/2026-12-16_연설_Bowman_bowman20261216a.md"
        },
        {
          "file": "2026-12-18_연설_Bowman_bowman20261218a.md",
          "title": "[연설] 2026-12-18 · Vice Chair for Supervision Michelle W. Bowman",
          "summary_lines": [
            "\"아칸소주 경제가 전국보다 더 튼튼하게 잘 나가고 있어요\"",
            "\"은행 규제는 덩치에 맞게 바꾸고 불필요한 짐은 덜어낼 거예요\""
          ],
          "addr": "처리-6",
          "source": "v2_secretary/결과/연준연설/2026-12-18_연설_Bowman_bowman20261218a.md"
        }
      ]
    },
    "ch4_news": {
      "title": "챕터 4 · 뉴스 사건 묶기",
      "addr": "처리-3",
      "status": "돎 (하루 AI 2콜 독립 묶기 대조)",
      "counts": {
        "news_in": {
          "val": 261,
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        "events_out": {
          "val": 14,
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        "single_out": {
          "val": 206,
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        "all_clusters": {
          "val": 220,
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        "bad_numbers": {
          "val": 0,
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        "calls": {
          "val": 2,
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        }
      },
      "events": [
        {
          "id": "e261225-01",
          "rank_by_count": 1,
          "name": "정부 BCI 임상 진입 가속화",
          "easy": "정부가 생각만으로 기기를 조작하는 뇌-컴퓨터 인터페이스(BCI) 기술의 임상시험 진입을 앞당기기로 했습니다. 2035년 상용화를 목표로 전극 생산 시설을 확충하고 연구를 지원할 계획입니다.",
          "quote": "정부, 뇌-컴퓨터 연결하는 BCI 임상 진입 속도…제조·실증 인프라 확충",
          "member_count": 8,
          "sample_articles": [
            {
              "n": 1307,
              "title": "2035년 BCI 상용화 목표···과기정통부, 임상시험 지원 본격화 - 헬로디디",
              "source_name": "'뇌과학 BCI 기술'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTFA5alhjNVpUa0lmeEZIM2hKcmVJTjZSY2ZfZUFLOGZqemo0QkdFZDVjWHVHZl9zMkxEbmdKOW5JQ0pHSWZTendIUG1sS2RNX2NjMWh3RXgtYk1vRlo5SHUwQ3RUM3dZdjVHQUE?oc=5"
            },
            {
              "n": 1308,
              "title": "정부, 뇌-컴퓨터 연결하는 BCI 임상 진입 속도…제조·실증 인프라 확충 - 글로벌이코노믹",
              "source_name": "'뇌과학 BCI 기술'",
              "link": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxPT2pNNjdFcnNCTGVGeFQzYUEwODc1U25BVDJpN1RtSzh4czFMRVk5emVuV3Z0VmJzUnNIWl9iSmxmQzZkaTUxNmtPSnR4cnFzbGIteW0zY0NsYlhkYTdSb3FNOXRIMmwtb1Fzd0ItY2Jpc2tiZEYzS25FS25UenR6NExHbTZFUHoy?oc=5"
            },
            {
              "n": 1309,
              "title": "정부, 4천억원 투입해 뇌-컴퓨터 연결 기술 개발...2035년 상용화 목표 - M이코노미뉴스",
              "source_name": "'뇌과학 BCI 기술'",
              "link": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE9HMmZhOWxQV244d1ZPbFN4ZVVvTGFnZlJrRE1yeHlkQkhsd3FFQjlZci0zcXFHQnR5TDZVTFVxWG9hX0xJZ0puREcwX2lkd2ZaYzJ4d0VTYlBGVmNOTmdfRkVLemlXaG8?oc=5"
            },
            {
              "n": 1310,
              "title": "생각만으로 컴퓨터 조작한다…정부, 2035년 BCI 상용화 '승부수' - 뉴시스",
              "source_name": "'뇌과학 BCI 기술'",
              "link": "https://news.google.com/rss/articles/CBMieEFVX3lxTE1rcW5qc0Y1MnBNUEl1ZmQxT1gwRVd5Zm1HNHpQbGVVZmJMVHRmR2QwUGNZQUxyd0pBekZKemc0aEVfUm9uMUltS3RfSG5TcGNsZ182NkItWXlMenRCbExWODRwR3VqZGFXODNmYzVlUDgzRmZTamNHRNIBeEFVX3lxTE1rcW5qc0Y1MnBNUEl1ZmQxT1gwRVd5Zm1HNHpQbGVVZmJMVHRmR2QwUGNZQUxyd0pBekZKemc0aEVfUm9uMUltS3RfSG5TcGNsZ182NkItWXlMenRCbExWODRwR3VqZGFXODNmYzVlUDgzRmZTamNHRA?oc=5"
            },
            {
              "n": 1311,
              "title": "생각만으로 기기 움직이는 BCI…정부, 임상시험 진입 앞당긴다 - 워크투데이",
              "source_name": "'뇌과학 BCI 기술'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBrdE9UQktHVUg5YWxUWWI5QTZFakVldndJZXFRTTc4M0M2RjZ1U3diYlNxcjFkTFY2OWpwR09QMERMb0NyN3VwcDUxVF9aR05sSDM1UjJxRkNISEdrcDZSUVlDaGRQdjVlOEYxUQ?oc=5"
            },
            {
              "n": 1312,
              "title": "과기정통부, BCI 임상연구용 전극 생산에 DGIST 시설 공동 활용 추진 - 메디포뉴스",
              "source_name": "'뇌과학 BCI 기술'",
              "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9BNzhFbzBfQlk3X2pMbFNGNnFCaW5JU3pRTFlXYUFGUlRDSGVnQV8zZUViZVNuVGtIUlRhUTl2UW54NkZzZ0sxS1VXWGlnNE1rVFd4QWlqb1RYeVFTU0s4enZrSzc?oc=5"
            },
            {
              "n": 1313,
              "title": "과기부, 뇌-컴퓨터 인터페이스(BCI) 임상진입 가속 - 파이낸스스코프",
              "source_name": "'뇌과학 BCI 기술'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE50cVF2OGZ1bFhTSmtXVk9yZlpqUEZDdTQzNWszLUc0dWo0SWtoak1JeFROOG80a3U3ZjZIdUlHdkN5dHdYaEJpQXhfbDRsNWxNMk5sU2o1RG1YZTNBUUJIUUZFMk5FcDAxWWc?oc=5"
            },
            {
              "n": 1314,
              "title": "생각만으로 기계작동···BCI 임상진입 속도 - 이데일리",
              "source_name": "'뇌과학 BCI 기술'",
              "link": "https://news.google.com/rss/articles/CBMigAFBVV95cUxQdUJHRGRWa0JzbWZxblpMZmxEQXRMTVJmbG5xWVZEbHFSWnlUSU5GY1lxcGlQclVMTmkxLTgxZU9HSTBsZnc5aWpsaUdqQjhncEVyc1YwaFZrbWpHYnQtWjNrMkFGanBxYksxamU4aC1kaHRTVW9HVDBJTTNWUWZWTA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-02",
          "rank_by_count": 2,
          "name": "미중 무역 휴전 6개월 연장",
          "easy": "미국과 중국이 관세 충돌을 6개월간 미루기로 합의했습니다. 하지만 반도체 수출 통제와 희토류 수출 금지 등 핵심 기술을 둘러싼 갈등은 여전히 남아 있어 불확실성이 지속될 것으로 보입니다.",
          "quote": "관세는 휴전, 반도체는 전쟁…美·中 불안한 6개월 휴전",
          "member_count": 6,
          "sample_articles": [
            {
              "n": 146,
              "title": "관세는 휴전, 반도체는 전쟁…美·中 불안한 6개월 휴전 - 한국경제",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE9TVDBOSmJEZU5ZSThFS3NGQzFDVmRxUmhSSXBEbjZCRDJQRUJxNzc2QlFadUExX3RLeEdnRzVDeFNDamZ2cWtleEdjbDFLR2NHRVRrTFNYX2dNQQ?oc=5"
            },
            {
              "n": 148,
              "title": "미·중, 관세전쟁 6개월 더 미뤘다⋯반도체·희토류는 여전히 뇌관 - 포커스온경제",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE9aM21scjFaazNYTEtBTGo3MnJ6aXBVLUZiMi03WmdkS3E1NVc4bWZiamtmQ1pEZF8xTlBndlkxX0hCc1hwX2hwelc2bjU0OTZBZktrZGNITWpJSTdnYjlyeA?oc=5"
            },
            {
              "n": 149,
              "title": "미중 관세휴전 6개월 연장에도…트럼프 “반도체 수출통제법, 무역전쟁 불러” - 서울경제",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE9TZC1uTUdiRVJrNDhhMnJ4LUxpdk5YZC1jQVNpWmZVYkNzdnQ5aC1HOFc5c3YyX1RvTWJwUncta29HYXlVT01DSkxXaGpCV3hJcVHSAVNBVV95cUxOM0JVdUg1Vi1HdnNDeVFUQlRVaHFqLXI4Mi1zLWEyakUwY2VNVHYzaDVaYkE3bzhpV0xtZE0tbm9hZEVBa1ZKSkVwQkFLWkxNOHU3SQ?oc=5"
            },
            {
              "n": 151,
              "title": "美·中, 무역 휴전 6개월 연장…관세 총성 멈췄지만 ‘반도체 전쟁’ 계속 - 조세일보",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE1EZ3ZLR2dtTDFqdUhGNzBWOWFHaG1jNFBfSDg4d0FFWGJoZm9MV3hFdmZnZVZSLWNqYUw2dEN6WnVDSGxkb1c4WG5hbnJIcG9FY3ZxdlBfN1gzQnRIMHJz?oc=5"
            },
            {
              "n": 152,
              "title": "[경제심층분석] 미·중 무역휴전 6개월 연장…한국 반도체와 자동차에 기회인가 - 강릉뉴스",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMib0FVX3lxTFB6TUtoRFlKVlJ2OTN3RzZfdzJib2pUampxUkJ4aFZoTlhrV251ZHBqOG5lckhDejJqejJXZ2RUb0pSYVRmRnpOV1kyODBfNUdKcjRneGJqUHlhNms3QWJfakZ3MWVSaWlyemdySGJpTQ?oc=5"
            },
            {
              "n": 191,
              "title": "미중 ‘무역 휴전’ 6개월 연장…반도체 통제·희토류 보복 변수 - KBS 뉴스",
              "source_name": "'희토류 수출통제'",
              "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE5ZVGRlVWYySWZKOXlaM2NyaDFEajFSV2xzWVpQcnhkOF9WZXRCS3hjSVFlT2N2WHJ3SGw2bnQ0OVVFZW0zZDlkNFg4V3pKelliNmI0Z1RkaGVCbGc?oc=5"
            }
          ],
          "flags": [
            "예측 의심: 하지만 반도체 수출 통제와 희토류 수출 금지 등 핵심 기술을 둘러싼 갈등은 여전히 남아 있"
          ],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-03",
          "rank_by_count": 3,
          "name": "앤트로픽 AI 자기개선 기술",
          "easy": "앤트로픽이 내년 여름 AI가 스스로 진화하는 '자기개선(RSI)' 단계에 진입할 것이라고 예고했습니다. 현재 연구 업무의 절반 이상을 AI가 수행하고 있지만, 통제 미흡에 대한 우려도 함께 제기되고 있습니다.",
          "quote": "“AI가 AI를 만든다”…앤트로픽, 내년 여름 ‘자기개선 AI’ 등장 예고",
          "member_count": 6,
          "sample_articles": [
            {
              "n": 1342,
              "title": "[Anthropic 내부, AI 에이전트가 운영하고 인간은 따라잡기 급급… 독립 연구보고서 \"통제 미흡\"] 지시의 45%는 다른 에이전트에서 나와… \"경영 복잡성에 대한 우려\" - AI넷",
              "source_name": "'Anthropic AI 연구 뉴스'",
              "link": "https://news.google.com/rss/articles/CBMiQEFVX3lxTFB3SThpcXVHMXVmOUJZZnJ0d05zejFTTW0zTk1IQ2ZGOFdxU29pQlhMbjZMdTN1amc2SWxTaHdTWnc?oc=5"
            },
            {
              "n": 1344,
              "title": "앤트로픽 “내년 여름, AI 스스로 진화하는 RSI 단계 진입 전망” - 위런치",
              "source_name": "'Anthropic AI 연구 뉴스'",
              "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE9Fc2JISlFITHJNMTFFdjJ4bmdXaTg4cjN1LWktdF9naEFIS1RoLWtDcEN5Q3QzcnQzOS1XRUN2d0Y4aUFCUHJRZi1RUVgxN0dJNG45UUp5aVZBUUhfU1lUckpxT0s?oc=5"
            },
            {
              "n": 1346,
              "title": "앤트로픽, 연구원당 AI 사용액 100배 증가...코드 생산량은 150배 - AI타임스",
              "source_name": "'Anthropic AI 연구 뉴스'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5wUjdoaXRSZWZsaUluNzB0S2xGNVprVUlfaWdubnJZNTcwX1pyUlUwRnFnS3NqNHBwNFUyeUdULWVpZl83N1BhZmlGTG9Hc096M1JiWHhOZkFPeGdwSk5tUEl5V3NFbFBTelE?oc=5"
            },
            {
              "n": 1347,
              "title": "Anthropic, AI가 구축한 양자 위상수학 라이브러리를 Lean으로 공개 - Unite.AI",
              "source_name": "'Anthropic AI 연구 뉴스'",
              "link": "https://news.google.com/rss/articles/CBMijgFBVV95cUxPTHJEREtJbmJndEVveFl5R3BQcGQ4clllZ1JVZXBDQmRNbUpCNldBaVpxNWVHMEoySDd1VFE2SmZoOEQ4NlZDbGdaZEpfZkU2VEMycUZnLUpPMENCcXhFZU1wdUxvYzlJbzRUcmNrWWFwbk1qRU9ORElDNk95QW9YWDdYSlJLUGJ0a0ZPbW9n?oc=5"
            },
            {
              "n": 1348,
              "title": "앤스로픽 연구 업무 51%, AI가 대부분 수행 - 토큰포스트",
              "source_name": "'Anthropic AI 연구 뉴스'",
              "link": "https://news.google.com/rss/articles/CBMiUEFVX3lxTE1LUEFJMkVoZWU1ODN4UGEzcE9LNkctX1dCU0hDbGxKYU1LVzJacU9uY0RDY3VLcGJXZ09YVkJNQU96Q0lnSjFEVTZmZFZQX1gy0gFWQVVfeXFMUG1JRzFQbnN2NlZ0a082ZXlyUkZsY01hVjVRbDZtQ3J2WGZrZFl4MjdvVDg5NHBGRG5uWEt5ckFPZElVT0tHcFBHX1h4MVV0b3lrZndheWc?oc=5"
            },
            {
              "n": 1349,
              "title": "“AI가 AI를 만든다”…앤트로픽, 내년 여름 ‘자기개선 AI’ 등장 예고 - 금융소비자뉴스",
              "source_name": "'Anthropic AI 연구 뉴스'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE9TQjNUak4zZnFrM1JXM2FIMmV6OVhINEYtSDNSUkZCbUJPV084QWo4eUJxZE50dnNYdVpjaHNkV1NKOVlBcldadG11T3dTNU1YOGhORXpPNkd2aWNjbXgzRy1NX3dLOTMxZkE?oc=5"
            }
          ],
          "flags": [
            "분야로 묶였을 수 있음(제목끼리 거의 안 겹침)"
          ],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-04",
          "rank_by_count": 4,
          "name": "SK하이닉스 AI·반도체 펀드 13.4조 출자",
          "easy": "SK하이닉스가 글로벌 AI 생태계 확장을 위해 13조 4천억 원 규모의 AI·반도체 펀드에 출자하기로 했습니다. HBM 사업의 성과를 바탕으로 미래 기술 경쟁력을 확보하려는 전략으로 보입니다.",
          "quote": "SK하이닉스, AI·반도체 펀드에 13조4000억원 출자…글로벌 AI 생태계 투자 확대",
          "member_count": 5,
          "sample_articles": [
            {
              "n": 87,
              "title": "SK하이닉스, AI·반도체 펀드에 13조 출자 - 매일경제 마켓",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE9zaEdYU0xtUjVsWTZjTW5UN0hRdWhtdnc0bGNkam9lVkNqcmdILXlqZEl4NlNZYlhHdmlMRGw0TmduWXVsbV8xUzFrblhWQWtDbWc?oc=5"
            },
            {
              "n": 88,
              "title": "SK하이닉스, AI에 13조 원 투자…‘제2의 엔비디아’ 될까 - KBS 뉴스",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFBzRWVnNG9wUzFNUjR6aW5fbG5TbFBnc3RlOHVJMTRrWUxHekF6dGl3clRDd0NVYkYzektzSW1LMVF5STFQMVdVQUZNT2UwaUxqR1B6aWM0OHpmM0E?oc=5"
            },
            {
              "n": 89,
              "title": "SK하이닉스 ”AI 생태계 키운다“…13.4조원 AI·반도체 펀드에 출자 - JTBC",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiVEFVX3lxTFBvUXRTREhtYTBPd1VzSVBLY3VBVG1sSFFhY1Jpcndza0d3MGlITmJQWTY3NnlqOGFYYXlvRkdVeVJmUlZEVnd1ck1xNm9fNTd3RmVaQQ?oc=5"
            },
            {
              "n": 91,
              "title": "SK하이닉스, AI·반도체 펀드에 13조4000억원 출자…글로벌 AI 생태계 투자 확대 - 인공지능신문",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE9EeGc0T1p6ZzV3bG9QODlBX3NYdDVBQ1I5WlV2ZlVGLWkwMFYzR1RRUm53MGIya09CVWJnQ1p6V0M3T3BMSExzcWFqcm12S2tJb01iQzRxazctT2hGZTBycENNYWNyeGM?oc=5"
            },
            {
              "n": 93,
              "title": "[美특징주]SK하이닉스, AI 펀드 100억달러 투자 계획에 약보합 - 이데일리",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMigAFBVV95cUxQdXNPeHhQWHVwQmtOSzhsREtoYkhvRmFybUV3dm9yelZMOFRHRFppSzI2TGFRNlFCUDNrQ005bFpkN3p4UU1DeTBsTnNqWXA1dUloLThId2swN2x0UXVwbk1teTRpSUJpWFdDZS1EUHpKWU4tSUlhYTN5ZnljaG1CcA?oc=5"
            }
          ],
          "flags": [
            "원문에 없는 숫자 4"
          ],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-05",
          "rank_by_count": 5,
          "name": "아마존-비스트라 SMR 원전 협력",
          "easy": "아마존이 전력 수요를 감당하기 위해 비스트라와 손잡고 펜실베이니아주에 960MW 규모의 소형모듈원전(SMR)을 건설하기로 했습니다. 데이터센터 운영에 필요한 안정적인 전력을 확보하려는 움직임입니다.",
          "quote": "Texas approves Amazon-Vistra nuclear co-location deal",
          "member_count": 5,
          "sample_articles": [
            {
              "n": 110,
              "title": "[GAM]비스트라, 아마존과 20년 원전 동맹 ① 단순 수주 아닌 구조적 전환 - 뉴스핌",
              "source_name": "'원전 수주 SMR'",
              "link": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE1vWmd2Y1cxZWU3cEpoa1VEWlJ5aC0xdVRVZlk2NmV6WnJHd19oWmp3U3RGSUFfbUVVV0h5b21wU293M2xxbmFVOEFNVUFsbjdEc3k1SnhsUFhONmlO?oc=5"
            },
            {
              "n": 1263,
              "title": "X-energy, Amazon and Vistra Plan 960-MW SMR Project in Pennsylvania to Boost US Nuclear Power - CarbonCredits.com",
              "source_name": "구글뉴스-en '데이터센터 원전 전력계약'",
              "link": "https://news.google.com/rss/articles/CBMiuwFBVV95cUxNNk5aSGdqdnppa1FOdEF4UG95dHY3cG41MW8wUEJKTkVqS1hNMEloUUtjQ19PYjd1Z200eVRibUZEZ3kydWxxa3ZtaF9uTjRmM0R3Yk9RVmkyTXktQ0Zna2IxUWdDZzFYeTZQQ0lYcEtkWkxYUUlUU2FiaW4zcU5yckNiR0FWREVlekRrWXNqek0taWk1NlFOdmNORjBoVE9IOHFYc3IxLXFNUFVVUHBJNUxsY3Vna01TY25r?oc=5"
            },
            {
              "n": 1264,
              "title": "Amazon Goes Nuclear: What Its Power Deal Means for Vistra and X-Energy - inkl",
              "source_name": "구글뉴스-en '데이터센터 원전 전력계약'",
              "link": "https://news.google.com/rss/articles/CBMimwFBVV95cUxOamcyeHEtZl9pYlU3bXA2ZHM0akVSSy1Yalpia2pJNHROR3JFWTRoelFhLTJLSk1IS0MwaVFZRHdIcE5QM25kT1dmSkU2YnpfR29yYzFLMHU1TWdDOXRQM3puT3RBRkc5SW0xNzNsSG14dlJyOGFBLUZBNUk1aDJhRnJpMVlrWkRhYlJ6RU9DM0tCZ3YwSEVLTlRqTQ?oc=5"
            },
            {
              "n": 1265,
              "title": "Texas approves Amazon-Vistra nuclear co-location deal - https://megaproject.com/",
              "source_name": "구글뉴스-en '데이터센터 원전 전력계약'",
              "link": "https://news.google.com/rss/articles/CBMimAFBVV95cUxPTUZqMWppSVJIMVV6UmpnTld3VkF6WGtQS01vVGJoM012M043YkJqcHBVVDEwVzZmcnhMellVVVhheVlnUFpNSHVhVEstZUxLRVhvY1pHcG9TY3J0VlFiUGk1elAyZ3RjVnFDZTF6U2Z6V081amtQWG1SdU13ZGxZVTJJQkpPbzNZYjlLampZR3ZSYU53ZktFaA?oc=5"
            },
            {
              "n": 1266,
              "title": "Vistra, Amazon eye 960-MW X-energy SMR deployment in Pennsylvania - Utility Dive",
              "source_name": "구글뉴스-en '데이터센터 원전 전력계약'",
              "link": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxQcTJ1SXdDNEFvYy1KM2ZpVFlKZks0bUhQaW95TEVWVUlmNktXYkt1NDBTdi1lNTdjQzdDOUdvRzVwN05nWUgxUGtzVTNwejlPZWN3amtyMkpuY09uUjhEM1d4V0xqbU5NWkVPbnhPQkZaS01GSmVOUlVTSzhucFhFMEJTc3lSSG1aa2dkU1AwMEJuSVVTVjBtYm1DUk1jVXhyMWxrZmp3SGc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-06",
          "rank_by_count": 6,
          "name": "SK하이닉스 강남 신사옥 부지 매입",
          "easy": "SK하이닉스가 서울 강남구 르메르디앙 호텔 부지를 매입했습니다. 이곳에 신사옥을 지어 업무 공간을 확보하고, 현대건설에 1조 3천억 원 규모의 신용공여를 제공해 건설 사업을 지원할 계획입니다.",
          "quote": "SK하이닉스, 강남 르메르디앙 부지 샀다… 1.3조 신용공여 현대건설 숨통",
          "member_count": 4,
          "sample_articles": [
            {
              "n": 90,
              "title": "SK하이닉스, 강남 르메르디앙 부지 샀다… 1.3조 신용공여 현대건설 숨통 - Chosunbiz",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMihAFBVV95cUxQaEpaZXpCS2Q0MVRjWGVqSGpvcy1XX1dfUEtfYUZ6WFBIbjZVTHpHdHQ2dm5GeDdfN3NWY0QzOVJqbWM4WndObTkwTUpNTExZdEVqSndPMmdIQ3FkZWRfU1dySEg5dXBwTTNuVmdGQ0dZMGNycUUtSUE1bWFmWmp0N2puSC3SAZgBQVVfeXFMTmJZWmNseGRoak9VSVpVWU1LdEhxVDA2aTFXc1Qya3BfclZUMUVjQnhhY1laQkhhRW9MT3I0YzhYNVJzdklxT09lUXh2V0dxdlJSczFLdWNEV1NRbzZZUW5CVDJnNWpsWVNuSllIV0VmSzhVMVBCVlpNdTdpb0hLQl92Nzl"
            },
            {
              "n": 92,
              "title": "SK하이닉스, 옛 르메르디앙호텔 부지 매입…강남 신사옥 추진 - 연합뉴스",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFAxamgzdzk4TEE5SGQyY1lPZUdDdURqeF8zdHFlSTctaVVsUlRVd05aek9DM1VxaDZyMWpQbWR6Mm9yc3dLVkVndDFZUGl5V2x4d0Y5T01zZ2NkLTTSAWBBVV95cUxPTzNYWWZJTkdCME9KVXdtX3VuanpYQ3JBUEhYbDBWR21pWm4zOHdITWJBOHlrd1lCcnhTVE1jS1MxUG0ycHlETTJVRWxjd19OdVFueU1EUENxLVZwRF8zR3I?oc=5"
            },
            {
              "n": 94,
              "title": "[기업] SK하이닉스 서울 강남 부지 매입...\"신사옥 추진\" - YTN",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMidkFVX3lxTE9YaS1MbEFTLUJSSU4wOXF6MmpERHpoZklBUTI3NjNuUWtEQS1tSHpyNWRBNGF5WDV5NU9OV0g2OTRFcjItYzN5THFkTUJTck5xNVdTSW5XMmpkRUxpUWdyQ0JzanI0bjRpUzNiQ1I3NHl1TkdQcnc?oc=5"
            },
            {
              "n": 1028,
              "title": "SK하이닉스, 강남 신사옥 부지 샀다",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026122414291"
            }
          ],
          "flags": [
            "원문에 없는 숫자 1 3"
          ],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-07",
          "rank_by_count": 7,
          "name": "한은 기준금리 인상 시 집값 하락 전망",
          "easy": "한국은행이 기준금리를 0.75%p 올릴 경우, 2년 뒤 서울 아파트값이 최대 11.3% 하락할 수 있다는 분석을 내놨습니다. 금리 인상이 부동산 시장에 미칠 하방 압력을 경고한 셈입니다.",
          "quote": "한은 “기준금리 0.75%p 인상 시 수도권 집값 최대 11.3% 하락”",
          "member_count": 4,
          "sample_articles": [
            {
              "n": 162,
              "title": "한은 “기준금리 0.75%p 인상 시 수도권 집값 최대 11.3% 하락” - 뉴스21 통신",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMiVkFVX3lxTE92LUFSbU82RVdFTm96T0cxR0s2OGd4dm9zcFA1NHZVMnpTVlR1cXJlaXRTMnhUcUEwSmRuQnVsVmdBRGJrczR3ajhrcWdxaFZCRDZwbHdn?oc=5"
            },
            {
              "n": 164,
              "title": "[한은의 경고①] 금리 인상 땐…수도권 집값 9.6% 하락 - 자본시장뉴스",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE1vMjdPLWtWUHo3NE5hM1dQMG96SDJycXhWWkFqbW1rRklUUGY5VDBPc0g4bUYzeEUwNUNSMExnbi1BRGt5NV9mNzh4QTdPeGVJdHlCcEhOZlQzQXB2MXNnWGVXZExsNEZS?oc=5"
            },
            {
              "n": 167,
              "title": "한은 “금리 0.75%p 인상시 서울 집값 11.3% 하락 효과” - 대한경제",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMic0FVX3lxTE5QSDRNNzhPa2NpRHNBWEpKaGV6Y0pibmJxN3o3YUZRYmxSdFhSeVBmdmFUVWFXbkQ4dzlOa19xRE9JS05QNUZVTDlrWnBZaVRMY1hxcWJmZGlJVjBnY1RQT2xuSUUzZklBejZIMktiU3pVREU?oc=5"
            },
            {
              "n": 168,
              "title": "한은 \"기준금리 0.75%p 인상하면 서울 아파트값 2년 후 11.3% 하락\" - 엠투데이",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMib0FVX3lxTE02dEVST3lDamwzYm5PeFBIbHNkREdYVTZTQXgyY0NXeWZ3N04xSHZNd3NCckZPUWVXZ3Nld0RsTm1zV3FYYklrRXNGZ3RreXBKTGNVRVpaT3BsZVNwaHJkU01Kb3BRSnpiWmszeHkzQQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-08",
          "rank_by_count": 8,
          "name": "산업용 전기요금 지역 차등제",
          "easy": "내년 4월부터 수도권에서 멀수록 산업용 전기요금을 낮춰주는 지역 차등 요금제가 시행됩니다. 전력 생산지와 소비지 간의 거리에 따라 요금을 다르게 적용해 전력 수급 효율을 높이려는 취지입니다.",
          "quote": "산업용 전기요금, 내년 4월부터 수도권에서 멀수록 최대 17.4원 인하",
          "member_count": 3,
          "sample_articles": [
            {
              "n": 124,
              "title": "[공감경제] 수도권에서 멀수록 전기요금 저렴...산업용 지역요금제 내년 4월 시행 - BBS불교방송",
              "source_name": "'전기요금'",
              "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTE4zYjN4RFhad3RIVUdQeEJ0UklwWU1KTmE2ZFZoaFVPVEJTZnIwakNTbm9zeW5TQUpWNF94WlA5dnF5bjVZLVZEMEppekUxcUFtVm9weGNFRGdFdHA4Z1J3aUdpcDF1N2dkVVg4?oc=5"
            },
            {
              "n": 126,
              "title": "산업용 전기요금, 내년 4월부터 수도권서 멀수록 최대 17.4원 인하 - 냉동공조저널",
              "source_name": "'전기요금'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE8wcHRERVAybkJCQ1FtR2ItUnZMSGd4UjlHOGxpRGFFZXVyQ3UzSjFvMWpGM29TWWc3OURaRWhZeE5raS1fV01wRlJOYWQ2d3BxalJCRlZ2SHR4eFBRZUVQRGI3X2REV2ZCSXc?oc=5"
            },
            {
              "n": 127,
              "title": "수도권에서 멀수록 산업용 전기요금 낮아진다 - 기계설비신문",
              "source_name": "'전기요금'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE94SzFqMkZhU1U1MmxibGlzdlFFOE1wZHprQ0JnN1oteDljSGptRW9mMlFvdkFEcHFvMDBpbkhGUWZSUnFtOVBoblROVUJVSFRPWEdXRWRSOXFSQXNCQlQ0alpndF8wcmZNQ3BkVg?oc=5"
            }
          ],
          "flags": [
            "대표 제목 인용이 원문과 다름"
          ],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-09",
          "rank_by_count": 9,
          "name": "싱가포르 엔비디아 칩 밀수 기소",
          "easy": "싱가포르 검찰이 엔비디아의 AI 반도체를 중국으로 밀반입한 혐의로 메가스피드를 기소할 예정입니다. 미국의 대중 반도체 수출 통제를 우회하려는 시도에 대한 조치입니다.",
          "quote": "싱가포르 검찰, '엔비디아 칩 中 밀반입' 메가스피드 기소 예정",
          "member_count": 3,
          "sample_articles": [
            {
              "n": 103,
              "title": "싱가포르 검찰, '엔비디아 칩 中 밀반입' 메가스피드 기소 예정 - MBC 뉴스",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMidkFVX3lxTE9wTkVrSU1YRndKZE4xeVF4Qi0tYlpiREo2enhuOGRrU1RNQUhFckZ1QVNMUlBJMWdkRm1EYS1IdmYyTVFvZGsyQU1tcTFZeTZUaEYzbGZxMDNjU3l5MEstLWZKZzRJb0VHZldRM25WVEltRVpuRnfSAXZBVV95cUxQM05MRjNKS3NBTVlmUzRhbEFtRV9EUHFRZnpLMER0RkFDTFF2aHZuWkZ2VHJGVFMtZmY3aWZUWlFaRTYwR09MUS1ZckFabDhCLUpkU2pQUjg1M2xBU19LUVRtR1NwX1Q3X1M0Smlhc1FlM28wQmZn?oc=5"
            },
            {
              "n": 104,
              "title": "싱가포르, ’엔비디아 칩 밀수 의혹’ 메가스피드 기소 - 연합뉴스TV",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE5DM1gxeVFvVVcxdnFEZXJrN0lnRjZwUFY4RUZjRGJfeVFwczlBTnM3SFF4UXNIZEYyamtzRm9pQzRDemJGamgyRmd3VHU4UWNPZ0xfVm1OZ3RVVm1WZGJzWjAtWm5BTkU?oc=5"
            },
            {
              "n": 1153,
              "title": "싱가포르, 엔비디아 칩 밀수 의혹 관련 메가스피드 기소",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261224135800009"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-10",
          "rank_by_count": 10,
          "name": "한전 K-혁신성장 유공 표창",
          "easy": "한국전력이 산업통상자원부로부터 'K-혁신성장 유공' 장관 표창을 받았습니다. 재난 징후를 AI로 감지하는 등 위기관리 체계를 고도화한 성과를 인정받은 결과입니다.",
          "quote": "한국전력공사, ‘K-혁신성장 유공 포상’ 산업통상부 장관표창",
          "member_count": 3,
          "sample_articles": [
            {
              "n": 56,
              "title": "한국전력공사, ‘K-혁신성장 유공 포상’ 산업통상부 장관표창 - 글로벌뉴스통신GNA",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMidEFVX3lxTFA3anRTOUdId1VCS3JPbkJDZW1ZaWFNc1dpbmhrVGFvNW1ndUMzV0FDUGlpUnhVVVNKRmh4eXh6QVZSMlJIVXZLRExIWW1rb21Ka1J6WEQ0N0NKc2FkMlF6ZFpMWEVUb1dyeWdxTFVvS1czbnhk?oc=5"
            },
            {
              "n": 59,
              "title": "한국전력·LH, K-혁신성장 유공 장관표창·건설문화 혁신 우수사례 선정 - 라이센스뉴스",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTE1kZjhQb1VvRUV6S2dHa0JfWmEzTmdoLW51Z2dLbEpjdHNBc2VsYUpJWjI3Uk1sdXNBS0RpT1Q4dGxPNUtYNUVIaF9oWjhhZHpDRXlNSkdSQkhNYVN5RFUwemU2UERLM1pjOXdZ?oc=5"
            },
            {
              "n": 60,
              "title": "김동철의 한국전력, 'K-혁신성장 유공' 산업통상부 장관표창 - 팍스경제TV",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE8zQ19rNjRYeHpacHNocmtoMEZPZE9jUHJhLXhQNWpRWG54R1FZYmdzWnVsazV6Ql9nMmVRR0VZZXZBMVg1NEkwVjMzQ0N3VTBmUG55Y2JmQU5hOEY1dDBidlhjc1VXckla?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-11",
          "rank_by_count": 11,
          "name": "국민연금 국내주식 투자 비중 조정",
          "easy": "국민연금이 한시적으로 허용했던 국내 주식 투자 비중 확대 조치를 종료합니다. 내년부터는 전략적 자산배분 허용 범위를 축소하고 환헤지 조치를 1년 연장하기로 했습니다.",
          "quote": "국민연금, 국내주식 투자비중 허용범위 축소…환헤지 1년 연장",
          "member_count": 2,
          "sample_articles": [
            {
              "n": 1143,
              "title": "국민연금, 내년 국내주식 비중 상한 24.8%…환헤지 1년 연장(종합)",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261224170851530"
            },
            {
              "n": 1144,
              "title": "국민연금, 국내주식 투자비중 허용범위 축소…환헤지 1년 연장",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261224170800530"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-12",
          "rank_by_count": 12,
          "name": "혜인 카카오엔터프라이즈 데이터센터 계약",
          "easy": "혜인이 카카오엔터프라이즈와 295억 원 규모의 데이터센터 전력 인프라 공급 계약을 체결했습니다. 안산 데이터센터에 필요한 설비를 납품하며 전력 인프라 사업을 확대하고 있습니다.",
          "quote": "혜인, 카카오엔터프라이즈와 295억원 규모 ‘캄스퀘어 안산DC’ 납품계약 체결",
          "member_count": 2,
          "sample_articles": [
            {
              "n": 2,
              "title": "혜인, 카카오엔터프라이즈와 295억원 규모 ‘캄스퀘어 안산DC’ 납품계약 체결",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=376633"
            },
            {
              "n": 133,
              "title": "혜인, 카카오엔터프라이즈와 295억원 규모 데이터센터 공급계약…전력 인프라 사업 확대 - 인공지능신문",
              "source_name": "'데이터센터 전력'",
              "link": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE5ZZzJfN0Z1Z2hhbER6dkRyc1EzaGVRel8yTDhVQ0cwT1BiVlIxZjcxeEhBb2FTNzUtTWdaM2JTZFNybUhTSV8zN2ZWR3RtR2pJNm1qM09DMU9YOUxDQThUX3hfYlM5SWM?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-13",
          "rank_by_count": 13,
          "name": "포항대·씨앤피신소재테크놀로지 배터리 협약",
          "easy": "포항대학교와 씨앤피신소재테크놀로지가 배터리 분야 인재 양성을 위한 협약을 맺었습니다. 지역 내 배터리 산업 경쟁력을 강화하기 위해 전문 인력을 함께 키우기로 했습니다.",
          "quote": "포항대·씨앤피신소재테크놀로지, 배터리 인재 양성 협약",
          "member_count": 2,
          "sample_articles": [
            {
              "n": 181,
              "title": "포항대·씨앤피신소재테크놀로지, 배터리 인재 양성 협약 - www.hidomin.com",
              "source_name": "'배터리 소재'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5vbmdaTjRnQlVEMmlIb0dhMWxwOGppSzBKWF8ta3l2ckpFZ2ctZzRoVHQwZFFlM29FOGJsZGd3MFc5RVBkMGlPd3RiZ3h5MWMwMldBUEQ5NUczTHplNkVyRjdoZmg1Z2RmUkE?oc=5"
            },
            {
              "n": 184,
              "title": "포항대·씨앤피신소재테크놀로지, 배터리 인력 양성 협약 - 뉴시스",
              "source_name": "'배터리 소재'",
              "link": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE82UlZkOTZVM2NjZXp1SnBSNTVSQkduRzhhQ0Z3REpwOW9CdTBsRnJ0Qm9GX2F3Z2NPN2ItcE9WSGdHaTlVcGI5TkNvbDFpZGJaelh3SmM3b1VDanZpb1Y4OdIBeEFVX3lxTE1jNXJxRUpjeVlQYmwtejRwUmcxckFMY2xTd3g2b3hPelpncEFwRGlqZkNzaGNabTRfMmpIVHQ3RlEyS3VrRm9DU0NtbDg4R0dDSkZvTFh6TTZWWlZ5WHJPOWNaNTYwaDRyX2laWXVCeGFXanR6UlNKdw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-14",
          "rank_by_count": 14,
          "name": "한국전력공사 통영지사 나눔 실천",
          "easy": "한국전력공사 통영지사가 연말연시를 맞아 지역 사회를 위한 나눔 활동을 펼쳤습니다. 복지 안전망을 구축하고 주민들의 일상 회복을 돕는 데 힘을 보태고 있습니다.",
          "quote": "한국전력공사 통영지사, 연말연시 맞아 따뜻한 나눔 실천",
          "member_count": 2,
          "sample_articles": [
            {
              "n": 58,
              "title": "한국전력공사 통영지사, 지역 복지 안전망 구축에 힘 보태 - 한려투데이",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMib0FVX3lxTFBWU3BHc3NQOGFCdFAxNjd1SnBkem1VVGs4Nk0xc2RYdTNRR1J4RHdzd1loMnJSREVITGJSaHNlZUFaNGprMnNLZVduVVVnMUhvZVRkWTFkR01IVXFQQU9BMXlkTUVFU0JLQXRyUlZONA?oc=5"
            },
            {
              "n": 63,
              "title": "한국전력공사 통영지사, 연말연시 맞아 따뜻한 나눔 실천 - 한산신문",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMibkFVX3lxTE44cTlPRnJVOG1XV0pRZE9iNjRsOG9FWmVnY1otTVNULTUwTGJjeEFPRTV6M2tIY053TGRqQzlHRGxzNktUTjJ1OW1TQkRCZkR0blAwWHk2WjhGOU5hUWRQRzRMQjZEbmpCWnZvSndR?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        }
      ],
      "single_articles": [
        {
          "id": "e261225-15",
          "rank_by_count": 15,
          "name": "몇 달 걸리던 해킹이 단 3시간에…AI가 키운 사이버범죄 공포",
          "easy": "",
          "quote": "몇 달 걸리던 해킹이 단 3시간에…AI가 키운 사이버범죄 공포",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1024,
              "title": "몇 달 걸리던 해킹이 단 3시간에…AI가 키운 사이버범죄 공포",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/202612241528i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-16",
          "rank_by_count": 16,
          "name": "관세는 휴전, 반도체는 전쟁…美·中 불안한 6개월 휴전",
          "easy": "",
          "quote": "관세는 휴전, 반도체는 전쟁…美·中 불안한 6개월 휴전",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1025,
              "title": "관세는 휴전, 반도체는 전쟁…美·中 불안한 6개월 휴전",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/202612241514i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-17",
          "rank_by_count": 17,
          "name": "비츠로일렉트릭·아미텍-인도네시아 PLN 엔지니어링, 전력 생태계 구축 위한 3자 MOU 체결",
          "easy": "",
          "quote": "비츠로일렉트릭·아미텍-인도네시아 PLN 엔지니어링, 전력 생태계 구축 위한 3자 MOU 체결",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 4,
              "title": "비츠로일렉트릭·아미텍-인도네시아 PLN 엔지니어링, 전력 생태계 구축 위한 3자 MOU 체결",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=376631"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-18",
          "rank_by_count": 18,
          "name": "LH·한전, 주택 신속공급 위해 ‘맞손’…송전선로 조기 이설방안 논의",
          "easy": "",
          "quote": "LH·한전, 주택 신속공급 위해 ‘맞손’…송전선로 조기 이설방안 논의",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 5,
              "title": "LH·한전, 주택 신속공급 위해 ‘맞손’…송전선로 조기 이설방안 논의",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=376624"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-19",
          "rank_by_count": 19,
          "name": "에너지엑스, 본사 기능 카타르 도하로 이전...미국·중동서 페로브스카이트 산업화 나선다",
          "easy": "",
          "quote": "에너지엑스, 본사 기능 카타르 도하로 이전...미국·중동서 페로브스카이트 산업화 나선다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 6,
              "title": "에너지엑스, 본사 기능 카타르 도하로 이전...미국·중동서 페로브스카이트 산업화 나선다",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=376594"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-20",
          "rank_by_count": 20,
          "name": "예스퍼 홀스트 COP 아태 총괄 “韓은 핵심 전략 시장…글로벌 실행력으로 4.9GW 완주”",
          "easy": "",
          "quote": "예스퍼 홀스트 COP 아태 총괄 “韓은 핵심 전략 시장…글로벌 실행력으로 4.9GW 완주”",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 7,
              "title": "예스퍼 홀스트 COP 아태 총괄 “韓은 핵심 전략 시장…글로벌 실행력으로 4.9GW 완주”",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=376441"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-21",
          "rank_by_count": 21,
          "name": "파인테크닉스, ‘잠실주경기장 리노베이션 스포츠조명’ 공급한다",
          "easy": "",
          "quote": "파인테크닉스, ‘잠실주경기장 리노베이션 스포츠조명’ 공급한다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 9,
              "title": "파인테크닉스, ‘잠실주경기장 리노베이션 스포츠조명’ 공급한다",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=376620"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-22",
          "rank_by_count": 22,
          "name": "남부발전, 고양창릉 복합 착공 앞두고 막바지 점검",
          "easy": "",
          "quote": "남부발전, 고양창릉 복합 착공 앞두고 막바지 점검",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 10,
              "title": "남부발전, 고양창릉 복합 착공 앞두고 막바지 점검",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=376619"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-23",
          "rank_by_count": 23,
          "name": "LIG D&A, 방사청서 총 3200억 계약 수주",
          "easy": "",
          "quote": "LIG D&A, 방사청서 총 3200억 계약 수주",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1030,
              "title": "LIG D&A, 방사청서 총 3200억 계약 수주",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026122414241"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-24",
          "rank_by_count": 24,
          "name": "한전KPS, 풍력 정비인력 키운다…경북도·영덕군과 맞손",
          "easy": "",
          "quote": "한전KPS, 풍력 정비인력 키운다…경북도·영덕군과 맞손",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 12,
              "title": "한전KPS, 풍력 정비인력 키운다…경북도·영덕군과 맞손",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=376610"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-25",
          "rank_by_count": 25,
          "name": "HD한국조선 \"올해 수주 242억弗…목표 초과 달성\"",
          "easy": "",
          "quote": "HD한국조선 \"올해 수주 242억弗…목표 초과 달성\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1031,
              "title": "HD한국조선 \"올해 수주 242억弗…목표 초과 달성\"",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026122414231"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-26",
          "rank_by_count": 26,
          "name": "전철변전소 11곳에 5042억 투입·관제 자동화…전력·신호 안전 강화",
          "easy": "",
          "quote": "전철변전소 11곳에 5042억 투입·관제 자동화…전력·신호 안전 강화",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 14,
              "title": "전철변전소 11곳에 5042억 투입·관제 자동화…전력·신호 안전 강화",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=376602"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-27",
          "rank_by_count": 27,
          "name": "남부발전, 고속도로 유휴부지에 11MW 태양광…19곳 준공",
          "easy": "",
          "quote": "남부발전, 고속도로 유휴부지에 11MW 태양광…19곳 준공",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 15,
              "title": "남부발전, 고속도로 유휴부지에 11MW 태양광…19곳 준공",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=376608"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-28",
          "rank_by_count": 28,
          "name": "부산~양산 잇는 양산선 31일 개통…부산도시철도 1·2호선과 연결",
          "easy": "",
          "quote": "부산~양산 잇는 양산선 31일 개통…부산도시철도 1·2호선과 연결",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 16,
              "title": "부산~양산 잇는 양산선 31일 개통…부산도시철도 1·2호선과 연결",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=376606"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-29",
          "rank_by_count": 29,
          "name": "한전원자력연료, 美웨스팅하우스에 용접장비 공급 확대 추진",
          "easy": "",
          "quote": "한전원자력연료, 美웨스팅하우스에 용접장비 공급 확대 추진",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 17,
              "title": "한전원자력연료, 美웨스팅하우스에 용접장비 공급 확대 추진",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=376603"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-30",
          "rank_by_count": 30,
          "name": "3분기 건설공사 계약액 77.1조…전년 대비 28.4% 증가",
          "easy": "",
          "quote": "3분기 건설공사 계약액 77.1조…전년 대비 28.4% 증가",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 18,
              "title": "3분기 건설공사 계약액 77.1조…전년 대비 28.4% 증가",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=376600"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-31",
          "rank_by_count": 31,
          "name": "3분기 정유사 '최고가격 손실보전' 1조원 확정",
          "easy": "",
          "quote": "3분기 정유사 '최고가격 손실보전' 1조원 확정",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1034,
              "title": "3분기 정유사 '최고가격 손실보전' 1조원 확정",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026122414301"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-32",
          "rank_by_count": 32,
          "name": "앱 접속하자 의원·의사 목록 한눈에…진료 1분, 약국 처방까지 1시간",
          "easy": "",
          "quote": "앱 접속하자 의원·의사 목록 한눈에…진료 1분, 약국 처방까지 1시간",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1036,
              "title": "앱 접속하자 의원·의사 목록 한눈에…진료 1분, 약국 처방까지 1시간",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026122413481"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-33",
          "rank_by_count": 33,
          "name": "韓 과학기술 이끌 17人…'국가과학자' 14년만에 부활",
          "easy": "",
          "quote": "韓 과학기술 이끌 17人…'국가과학자' 14년만에 부활",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1037,
              "title": "韓 과학기술 이끌 17人…'국가과학자' 14년만에 부활",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026122413961"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-34",
          "rank_by_count": 34,
          "name": "김동민 한전 안전혁신단장 “설계자부터 작업자까지 제 역할 다하면 중대재해 제로 가능”",
          "easy": "",
          "quote": "김동민 한전 안전혁신단장 “설계자부터 작업자까지 제 역할 다하면 중대재해 제로 가능”",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 22,
              "title": "김동민 한전 안전혁신단장 “설계자부터 작업자까지 제 역할 다하면 중대재해 제로 가능”",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=376481"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-35",
          "rank_by_count": 35,
          "name": "자율운항 기자재, 개발 다음 관문은 ‘배 위의 검증’…선박 개조비 문턱 낮춘다",
          "easy": "",
          "quote": "자율운항 기자재, 개발 다음 관문은 ‘배 위의 검증’…선박 개조비 문턱 낮춘다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 23,
              "title": "자율운항 기자재, 개발 다음 관문은 ‘배 위의 검증’…선박 개조비 문턱 낮춘다",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=376424"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-36",
          "rank_by_count": 36,
          "name": "(사설) 전력정책, 2027년은 ‘본격 실행이 중심되는 해가 돼야",
          "easy": "",
          "quote": "(사설) 전력정책, 2027년은 ‘본격 실행이 중심되는 해가 돼야",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 24,
              "title": "(사설) 전력정책, 2027년은 ‘본격 실행이 중심되는 해가 돼야",
              "source_name": "전기신문",
              "link": "https://www.electimes.com/news/articleView.html?idxno=376536"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-37",
          "rank_by_count": 37,
          "name": "\"10년 남았다\" 다급한 경고…한국에 찾아온 마지막 기회",
          "easy": "",
          "quote": "\"10년 남았다\" 다급한 경고…한국에 찾아온 마지막 기회",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1040,
              "title": "\"10년 남았다\" 다급한 경고…한국에 찾아온 마지막 기회",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026122413211"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-38",
          "rank_by_count": 38,
          "name": "트럼프 반도체 수출 법안 서명 예고에 S&P 500 상승폭 축소·반도체주 하락",
          "easy": "",
          "quote": "트럼프 반도체 수출 법안 서명 예고에 S&P 500 상승폭 축소·반도체주 하락",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 26,
              "title": "트럼프 반도체 수출 법안 서명 예고에 S&P 500 상승폭 축소·반도체주 하락",
              "source_name": "인베스팅 주식",
              "link": "https://kr.investing.com/news/stock-market-news/article-2218968"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-39",
          "rank_by_count": 39,
          "name": "포드, 리콜 안전 지침 번복…“주행 중 배기가스 유입 위험” - 보도",
          "easy": "",
          "quote": "포드, 리콜 안전 지침 번복…“주행 중 배기가스 유입 위험” - 보도",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 27,
              "title": "포드, 리콜 안전 지침 번복…“주행 중 배기가스 유입 위험” - 보도",
              "source_name": "인베스팅 주식",
              "link": "https://kr.investing.com/news/stock-market-news/article-2218964"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-40",
          "rank_by_count": 40,
          "name": "오랑쥬·Morrison, 프랑스 데이터센터 합작사 설립 최종 계약 체결",
          "easy": "",
          "quote": "오랑쥬·Morrison, 프랑스 데이터센터 합작사 설립 최종 계약 체결",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 28,
              "title": "오랑쥬·Morrison, 프랑스 데이터센터 합작사 설립 최종 계약 체결",
              "source_name": "인베스팅 주식",
              "link": "https://kr.investing.com/news/stock-market-news/article-2218963"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-41",
          "rank_by_count": 41,
          "name": "대출모집인 조회 시스템 해킹…5만9000명 주민번호 등 유출",
          "easy": "",
          "quote": "대출모집인 조회 시스템 해킹…5만9000명 주민번호 등 유출",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1045,
              "title": "대출모집인 조회 시스템 해킹…5만9000명 주민번호 등 유출",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026122413401"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-42",
          "rank_by_count": 42,
          "name": "새도약기금, 대부업 연체채권 1조원어치 더 산다",
          "easy": "",
          "quote": "새도약기금, 대부업 연체채권 1조원어치 더 산다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1046,
              "title": "새도약기금, 대부업 연체채권 1조원어치 더 산다",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026122413371"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-43",
          "rank_by_count": 43,
          "name": "금감원 예산 내년 첫 5500억 돌파",
          "easy": "",
          "quote": "금감원 예산 내년 첫 5500억 돌파",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1047,
              "title": "금감원 예산 내년 첫 5500억 돌파",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026122413421"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-44",
          "rank_by_count": 44,
          "name": "산타랠리 기대감…트럼프 \"수출 규제 법안 서명\" 발언에 반도체株 발목[월가 업&다운]",
          "easy": "트럼프의 반도체 수출 규제 법안 서명 예고 발언에 S&P 500 상승폭이 축소되고 반도체주가 하락했다는 소식이 전해졌는데요, 반면에 삼전과 닉스는 제동에도 불구하고 상승 마감했다는 결과가 나왔습니다. 뭔 소리냐면 산타랠리 기대감이 있었는데 트럼프 발언이 반도체주 발목을 잡았다는 말이에요. 지수가 주춤했다는 단점도 있는데, 개별 종목은 올랐다는 장점도 함께 있는 겁니다. 쉽게 말하면 규제 서명 우려와 종목별 흐름이 엇갈렸다는 거로 보입니다.",
          "quote": "산타랠리 기대감…트럼프 \"수출 규제 법안 서명\" 발언에 반도체株 발목[월가 업&다운]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1051,
              "title": "산타랠리 기대감…트럼프 \"수출 규제 법안 서명\" 발언에 반도체株 발목[월가 업&다운]",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202612251685i"
            }
          ],
          "flags": [
            "쉬운 요약 = 고른 뒤 채움(합친 제목 기준)"
          ],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-45",
          "rank_by_count": 45,
          "name": "'빅쇼트' 버리, 브로드컴 샀다…“엔비디아 시대 저물면 최대 수혜”[월가 업&다운]",
          "easy": "",
          "quote": "'빅쇼트' 버리, 브로드컴 샀다…“엔비디아 시대 저물면 최대 수혜”[월가 업&다운]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1052,
              "title": "'빅쇼트' 버리, 브로드컴 샀다…“엔비디아 시대 저물면 최대 수혜”[월가 업&다운]",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202612251664i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-46",
          "rank_by_count": 46,
          "name": "AI주 반등에 산타랠리…S&P500, 석 달 만에 2주 연속 상승 눈앞 [월가 업&다운]",
          "easy": "",
          "quote": "AI주 반등에 산타랠리…S&P500, 석 달 만에 2주 연속 상승 눈앞 [월가 업&다운]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1053,
              "title": "AI주 반등에 산타랠리…S&P500, 석 달 만에 2주 연속 상승 눈앞 [월가 업&다운]",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202612251663i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-47",
          "rank_by_count": 47,
          "name": "Apollo, 축구 이적료 채권 3억 달러어치 Pimco에 매각 협상 — FT",
          "easy": "",
          "quote": "Apollo, 축구 이적료 채권 3억 달러어치 Pimco에 매각 협상 — FT",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 35,
              "title": "Apollo, 축구 이적료 채권 3억 달러어치 Pimco에 매각 협상 — FT",
              "source_name": "인베스팅 주식",
              "link": "https://kr.investing.com/news/stock-market-news/article-2218948"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-48",
          "rank_by_count": 48,
          "name": "급등장때 빗장 풀었던 국민연금…하락장 길어지자 투자한도 축소",
          "easy": "",
          "quote": "급등장때 빗장 풀었던 국민연금…하락장 길어지자 투자한도 축소",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1054,
              "title": "급등장때 빗장 풀었던 국민연금…하락장 길어지자 투자한도 축소",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026122416391"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-49",
          "rank_by_count": 49,
          "name": "'피같은 내 노후자금'…108조 날아간 국민연금 결단 내렸다",
          "easy": "",
          "quote": "'피같은 내 노후자금'…108조 날아간 국민연금 결단 내렸다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1055,
              "title": "'피같은 내 노후자금'…108조 날아간 국민연금 결단 내렸다",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026122416421"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-50",
          "rank_by_count": 50,
          "name": "CES 2027이 찍은 로봇·자율주행 [한경 프리미엄9 TODAY]",
          "easy": "",
          "quote": "CES 2027이 찍은 로봇·자율주행 [한경 프리미엄9 TODAY]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1056,
              "title": "CES 2027이 찍은 로봇·자율주행 [한경 프리미엄9 TODAY]",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026122413461"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-51",
          "rank_by_count": 51,
          "name": "삼성전자만 8000억 쓸어담았다…증권가 주목한 '큰손' 정체",
          "easy": "",
          "quote": "삼성전자만 8000억 쓸어담았다…증권가 주목한 '큰손' 정체",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1058,
              "title": "삼성전자만 8000억 쓸어담았다…증권가 주목한 '큰손' 정체",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026122413131"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-52",
          "rank_by_count": 52,
          "name": "올해 자사주 산 상장사 임원, 10명 중 7명이 손실",
          "easy": "",
          "quote": "올해 자사주 산 상장사 임원, 10명 중 7명이 손실",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1059,
              "title": "올해 자사주 산 상장사 임원, 10명 중 7명이 손실",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026122412981"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-53",
          "rank_by_count": 53,
          "name": "외국인 던지고 기관 받았다…코스피 좌우하는 수급의 힘",
          "easy": "",
          "quote": "외국인 던지고 기관 받았다…코스피 좌우하는 수급의 힘",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1060,
              "title": "외국인 던지고 기관 받았다…코스피 좌우하는 수급의 힘",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202612241062i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-54",
          "rank_by_count": 54,
          "name": "이부진 94억·곽동신 69억 손실…자사주 투자, 회장님도 물렸다",
          "easy": "",
          "quote": "이부진 94억·곽동신 69억 손실…자사주 투자, 회장님도 물렸다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1061,
              "title": "이부진 94억·곽동신 69억 손실…자사주 투자, 회장님도 물렸다",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202612241125i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-55",
          "rank_by_count": 55,
          "name": "'낯선 사람들의 불친절'에 코스피 출렁…급락도 급등도 외인과 함께",
          "easy": "",
          "quote": "'낯선 사람들의 불친절'에 코스피 출렁…급락도 급등도 외인과 함께",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1062,
              "title": "'낯선 사람들의 불친절'에 코스피 출렁…급락도 급등도 외인과 함께",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202612240605i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-56",
          "rank_by_count": 56,
          "name": "반도체주가 채워준 곳간으로 삼전닉스 샀다...'연말 큰손' 기관 뭘 샀나보니",
          "easy": "",
          "quote": "반도체주가 채워준 곳간으로 삼전닉스 샀다...'연말 큰손' 기관 뭘 샀나보니",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1063,
              "title": "반도체주가 채워준 곳간으로 삼전닉스 샀다...'연말 큰손' 기관 뭘 샀나보니",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202612241091i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-57",
          "rank_by_count": 57,
          "name": "타이거리서치 \"금융권 자산 토큰화…결제·운용 인프라가 관건\"",
          "easy": "",
          "quote": "타이거리서치 \"금융권 자산 토큰화…결제·운용 인프라가 관건\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1065,
              "title": "타이거리서치 \"금융권 자산 토큰화…결제·운용 인프라가 관건\"",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026122409986"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-58",
          "rank_by_count": 58,
          "name": "캐나다달러, 크리스마스이브에 성장 우려·미 달러 강세로 보합",
          "easy": "",
          "quote": "캐나다달러, 크리스마스이브에 성장 우려·미 달러 강세로 보합",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 46,
              "title": "캐나다달러, 크리스마스이브에 성장 우려·미 달러 강세로 보합",
              "source_name": "인베스팅 외환",
              "link": "https://kr.investing.com/news/forex-news/article-2218941"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-59",
          "rank_by_count": 59,
          "name": "RBI, 10월 외환시장서 238억 달러 순매도",
          "easy": "",
          "quote": "RBI, 10월 외환시장서 238억 달러 순매도",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 47,
              "title": "RBI, 10월 외환시장서 238억 달러 순매도",
              "source_name": "인베스팅 외환",
              "link": "https://kr.investing.com/news/forex-news/article-93CH-2218862"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-60",
          "rank_by_count": 60,
          "name": "미국 국채금리, 인플레이션 우려에 2주 최고치 부근…10년물 5% 상회",
          "easy": "",
          "quote": "미국 국채금리, 인플레이션 우려에 2주 최고치 부근…10년물 5% 상회",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 48,
              "title": "미국 국채금리, 인플레이션 우려에 2주 최고치 부근…10년물 5% 상회",
              "source_name": "인베스팅 외환",
              "link": "https://kr.investing.com/news/forex-news/article-2218856"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-61",
          "rank_by_count": 61,
          "name": "무역 휴전 연장에 위안화 강세…달러는 물가 부담에 높은 수준 유지",
          "easy": "",
          "quote": "무역 휴전 연장에 위안화 강세…달러는 물가 부담에 높은 수준 유지",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 49,
              "title": "무역 휴전 연장에 위안화 강세…달러는 물가 부담에 높은 수준 유지",
              "source_name": "인베스팅 외환",
              "link": "https://kr.investing.com/news/forex-news/article-2218683"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-62",
          "rank_by_count": 62,
          "name": "끝없는 보안주 열풍…코스닥 새내기 엔키화이트햇 시총 1조 돌파",
          "easy": "",
          "quote": "끝없는 보안주 열풍…코스닥 새내기 엔키화이트햇 시총 1조 돌파",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1066,
              "title": "끝없는 보안주 열풍…코스닥 새내기 엔키화이트햇 시총 1조 돌파",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202612241082i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-63",
          "rank_by_count": 63,
          "name": "'아틀라스' 새로운 영상 떴다…기대감에 현대차 32만원 돌파",
          "easy": "",
          "quote": "'아틀라스' 새로운 영상 떴다…기대감에 현대차 32만원 돌파",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1068,
              "title": "'아틀라스' 새로운 영상 떴다…기대감에 현대차 32만원 돌파",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202612241066i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-64",
          "rank_by_count": 64,
          "name": "\"알투스, 캔톤네트워크 공식 '서비스형 노드' 사업자 등재\"",
          "easy": "",
          "quote": "\"알투스, 캔톤네트워크 공식 '서비스형 노드' 사업자 등재\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1070,
              "title": "\"알투스, 캔톤네트워크 공식 '서비스형 노드' 사업자 등재\"",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026122410076"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-65",
          "rank_by_count": 65,
          "name": "거래소, 21개 증권사와 파생상품 시장조성계약",
          "easy": "",
          "quote": "거래소, 21개 증권사와 파생상품 시장조성계약",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1073,
              "title": "거래소, 21개 증권사와 파생상품 시장조성계약",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026122408746"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-66",
          "rank_by_count": 66,
          "name": "AI 시대에 웬 원숭이?…마리당 3800만원, 월가가 눈독 들인 투자처",
          "easy": "",
          "quote": "AI 시대에 웬 원숭이?…마리당 3800만원, 월가가 눈독 들인 투자처",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1075,
              "title": "AI 시대에 웬 원숭이?…마리당 3800만원, 월가가 눈독 들인 투자처",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202612240144i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-67",
          "rank_by_count": 67,
          "name": "\"AI가 칩까지 설계\"…삼전닉스 '장기계약' 흔들리나 [빈난새의 빈틈없이 마켓]",
          "easy": "",
          "quote": "\"AI가 칩까지 설계\"…삼전닉스 '장기계약' 흔들리나 [빈난새의 빈틈없이 마켓]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1076,
              "title": "\"AI가 칩까지 설계\"…삼전닉스 '장기계약' 흔들리나 [빈난새의 빈틈없이 마켓]",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202612240098i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-68",
          "rank_by_count": 68,
          "name": "한국전력, AI로 재난 징후 감지부터 주민 일상 회복까지...위기관리 체계 고도화",
          "easy": "",
          "quote": "한국전력, AI로 재난 징후 감지부터 주민 일상 회복까지...위기관리 체계 고도화",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 57,
              "title": "한국전력, AI로 재난 징후 감지부터 주민 일상 회복까지...위기관리 체계 고도화 - 뉴스투데이",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE1xV1U1aHN5aU9uM3lDM3ppbHlEZEVwOHNrMGZaVGxsSWpDbE9GQ3JJcjlDTmd0bFdZT3FXRTRUS1dPRzJYUUFzSWpsRGdUbXAzdVNLU2ROVi1WWnhVNGc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-69",
          "rank_by_count": 69,
          "name": "[공기업 NOW] 한국전력·한전KPS",
          "easy": "",
          "quote": "[공기업 NOW] 한국전력·한전KPS",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 61,
              "title": "[공기업 NOW] 한국전력·한전KPS - 위키리크스한국",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTFA4S0tFelRWSDZKU2JrNXlteDNIbzdFZkJaUTIwNWpwXzBlM3RJcUVsY00tOHZ5WUZnb2IwbncwU2E2QjBhRXBQaHhfYzBOWmlkOTZOMG52VXlKLXJ0bXFWRUJnQ1Nfd195Z09DNTRJQ1E?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-70",
          "rank_by_count": 70,
          "name": "한전 이사회, 산업용 할인 의결하며 '요금 정상화' 명시… 연료비 상한 10원으로",
          "easy": "",
          "quote": "한전 이사회, 산업용 할인 의결하며 '요금 정상화' 명시… 연료비 상한 10원으로",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 62,
              "title": "한전 이사회, 산업용 할인 의결하며 '요금 정상화' 명시… 연료비 상한 10원으로 - 한국일보",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMic0FVX3lxTE1GT0Q3dzlseURUbFRxdWxhVHlhRFBHX1VmejUwZlVCNUljOG85V0N2b0RmcWRJWERfX282emRNanR6ZGd5aU5wSFFwN1FWNEx6YU9QdlVHektfVlVVdlMwYTc4cGNxVGFweGVJVndmTmNyMmPSAXNBVV95cUxNRk9EN3c5bHlEVGxUcXVsYVR5YURQR19VZno1MGZVQjVJYzhvOVdDdm9EZnFkSVhEX19vNnpkTWp0emRneWlOcEhRcDdRVjRMemFPUHZVR3pLX1ZVVXZTMGE3OHBjcVRhcHhlSVZ3Zk5jcjJj?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-71",
          "rank_by_count": 71,
          "name": "美 최대 전력망 감시기구, 데이터센터 신규 전력망 연결 중단 촉구",
          "easy": "",
          "quote": "美 최대 전력망 감시기구, 데이터센터 신규 전력망 연결 중단 촉구",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 64,
              "title": "美 최대 전력망 감시기구, 데이터센터 신규 전력망 연결 중단 촉구 - 더구루",
              "source_name": "'전력망 송전선'",
              "link": "https://news.google.com/rss/articles/CBMiY0FVX3lxTE9nMFNJX0Yybml2RjdtLTBrSFE0SjhrcU1TZjlES3N3bFhWaWhtOTR0N192SnlNQ0E0cHBoY3BuTGdyRUxuSy1RVFpqVnUwNnpmZ0dVQVZyZG1WUjhxeGFkMmJrUQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-72",
          "rank_by_count": 72,
          "name": "삼성전자 180조 투자…AI 인프라 수주 쓸어담을 '이곳' 뜬다",
          "easy": "",
          "quote": "삼성전자 180조 투자…AI 인프라 수주 쓸어담을 '이곳' 뜬다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1080,
              "title": "삼성전자 180조 투자…AI 인프라 수주 쓸어담을 '이곳' 뜬다",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202612240157i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-73",
          "rank_by_count": 73,
          "name": "[美 전력망 안보 심사 강화①] 韓 전력기기 3사에 새 변수…미국산 변압기도 부품 따진다",
          "easy": "",
          "quote": "[美 전력망 안보 심사 강화①] 韓 전력기기 3사에 새 변수…미국산 변압기도 부품 따진다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 66,
              "title": "[美 전력망 안보 심사 강화①] 韓 전력기기 3사에 새 변수…미국산 변압기도 부품 따진다 - 글로벌이코노믹",
              "source_name": "'전력망 송전선'",
              "link": "https://news.google.com/rss/articles/CBMiggFBVV95cUxPblg2dXhMXzhabHh6Uk4wUlliUUJpdzl2Y1htb19rWF9DaUJtX2I3U0pzeGxSNnhVd01yYldNbmo2NWZVRllxOHI3OG5JOHhDUk9ENHpwNHRXYzg2YzBDZmgtYlRkS2xNaV83M1lPMkw3RVdlaTN1MU1rakpNUWZNY1ZR?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-74",
          "rank_by_count": 74,
          "name": "춘천 20년 숙원 ‘송전탑 지중화’에 달라지는 후평·만천",
          "easy": "",
          "quote": "춘천 20년 숙원 ‘송전탑 지중화’에 달라지는 후평·만천",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 67,
              "title": "춘천 20년 숙원 ‘송전탑 지중화’에 달라지는 후평·만천 - 뉴스로드",
              "source_name": "'전력망 송전선'",
              "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTE9MTlphSV91M3lLalRQdFlyeHROUjhaaExQaFdFNk1wdGY3N1JuQU5sLTM3M21TeFZkUmtTejVuRTZxYlRTU0tzTm1IUWZ6akVIRzhYaWoxR2F0T3VsdGNvNGkzdFA3dHdhT0Rv0gFvQVVfeXFMTWZrS2V0VVVTRi1PSDFQalktdXlvNTBhdDRGcHQ0WHpvZXNSOXNvM2lwTG1scmN0Z2NsdUFDcl9vNzZlX0gzTnhFUzBWV2Zwd0FraHJNb3NZcjZ0a0ctcHhMY28wVnNfemJmbWlVMThv?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-75",
          "rank_by_count": 75,
          "name": "방글라 첫 원전 시험송전…IAEA가 짚은 K원전의 과제",
          "easy": "",
          "quote": "방글라 첫 원전 시험송전…IAEA가 짚은 K원전의 과제",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 68,
              "title": "방글라 첫 원전 시험송전…IAEA가 짚은 K원전의 과제 - 에너지안전신문",
              "source_name": "'전력망 송전선'",
              "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE1SQjMxdmN5UkRjS1RjdWdkUDRRbjM4STZaNGRadzRGZVJnYkpDY042by1ubUdDVm15aldzeU1WUGdJdmI2bU5NNUxWejBxQ2VkMVJ6UDU4ZTJCU3hQNEtkR2FRNDk?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-76",
          "rank_by_count": 76,
          "name": "주요 발전 및 전력망 프로젝트의 진행 속도를 높입니다.",
          "easy": "",
          "quote": "주요 발전 및 전력망 프로젝트의 진행 속도를 높입니다.",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 69,
              "title": "주요 발전 및 전력망 프로젝트의 진행 속도를 높입니다. - Vietnam.vn",
              "source_name": "'전력망 송전선'",
              "link": "https://news.google.com/rss/articles/CBMimAFBVV95cUxNUWs1OWRFRHludjVZM3haVm1POThnOGhBYkd4eTRJSjVsSlVPb29XV3Z4eVFUbHZ2Smp6QmlGQW0xY2pnQ3dWc2pIbk9Hb2RmV1JoRy1ERWxqWmgxelVscUtWR000LTU5Um40dTk2ZGFIWDBfZHVzaXd1ajJob2VBY3V4Nktmc3ZTOWZJY3o5dHhHMmxPQU5oOA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-77",
          "rank_by_count": 77,
          "name": "에브리봇, 2027년 경영 화두 ‘AI IN MOTION’ 선포…피지컬 AI 사업화 가속",
          "easy": "",
          "quote": "에브리봇, 2027년 경영 화두 ‘AI IN MOTION’ 선포…피지컬 AI 사업화 가속",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1087,
              "title": "에브리봇, 2027년 경영 화두 ‘AI IN MOTION’ 선포…피지컬 AI 사업화 가속",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12242257"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-78",
          "rank_by_count": 78,
          "name": "“토큰증권 시장 선점하자”…KB·한화·삼성·유진투자증권 손잡았다",
          "easy": "",
          "quote": "“토큰증권 시장 선점하자”…KB·한화·삼성·유진투자증권 손잡았다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1088,
              "title": "“토큰증권 시장 선점하자”…KB·한화·삼성·유진투자증권 손잡았다",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12242241"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-79",
          "rank_by_count": 79,
          "name": "관세 넘어 통관 문턱 높이는 美…LS일렉트릭 수출체계 선제 정비",
          "easy": "",
          "quote": "관세 넘어 통관 문턱 높이는 美…LS일렉트릭 수출체계 선제 정비",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 72,
              "title": "관세 넘어 통관 문턱 높이는 美…LS일렉트릭 수출체계 선제 정비 - 아시아투데이",
              "source_name": "'변압기 수출'",
              "link": "https://news.google.com/rss/articles/CBMibkFVX3lxTFBUX1h1RE9FdWRXa0VLZWhMRWdQblJzS3hIU0hwZFhpYjBOVWpQSnRNMWM5bWdRb24taTRjeFQzNGVXck81ZXB1TlE5WDU5R0t4SFdIY2U0TlpoMW1tSHZHMjJ0cGZjN1d5WkE3SXJn?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-80",
          "rank_by_count": 80,
          "name": "美, 중국산 변압기·전력망 핵심장비 수입규제 가속",
          "easy": "",
          "quote": "美, 중국산 변압기·전력망 핵심장비 수입규제 가속",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 73,
              "title": "美, 중국산 변압기·전력망 핵심장비 수입규제 가속 - SBS Biz",
              "source_name": "'변압기 수출'",
              "link": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE5LdldpRTRRRDN5dmlnS2ZUTFNGU1NfT29DTlhhVkE0WnVrdS1ycUdsZF83STlSek5RYmQ5SzdpX2stRy1LcmYxOVo2WjRSamVJWE000gFYQVVfeXFMTVFCckFkc2ZiUWUyQmdXMVVILUZtMmYzUlRLeTFJZU5zRVdPakN6SVR5MUZqX2MzR05TOHFrTGNMMkd2RUxMaWpkc0phVU43dkNOUTZLZmg4Rw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-81",
          "rank_by_count": 81,
          "name": "골드만삭스, 티맵모빌리티 인수 본계약 체결",
          "easy": "",
          "quote": "골드만삭스, 티맵모빌리티 인수 본계약 체결",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1032,
              "title": "골드만삭스, 티맵모빌리티 인수 본계약 체결",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026122414251"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-82",
          "rank_by_count": 82,
          "name": "샤페론, 경구용 신약 ‘HY310’ 물질특허 日 등록 결정…2042년까지 권리 보호",
          "easy": "",
          "quote": "샤페론, 경구용 신약 ‘HY310’ 물질특허 日 등록 결정…2042년까지 권리 보호",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1090,
              "title": "샤페론, 경구용 신약 ‘HY310’ 물질특허 日 등록 결정…2042년까지 권리 보호",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12242195"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-83",
          "rank_by_count": 83,
          "name": "한양증권, 중앙그룹發 부실 리스크 턴다…840억 채권 내년 1분기 전액 회수 전망",
          "easy": "",
          "quote": "한양증권, 중앙그룹發 부실 리스크 턴다…840억 채권 내년 1분기 전액 회수 전망",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1091,
              "title": "한양증권, 중앙그룹發 부실 리스크 턴다…840억 채권 내년 1분기 전액 회수 전망",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12242127"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-84",
          "rank_by_count": 84,
          "name": "[단독] 수은, 한화오션 공적자금 회수 시동거나…1.3조 영구채 분할요청",
          "easy": "",
          "quote": "[단독] 수은, 한화오션 공적자금 회수 시동거나…1.3조 영구채 분할요청",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1092,
              "title": "[단독] 수은, 한화오션 공적자금 회수 시동거나…1.3조 영구채 분할요청",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12242046"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-85",
          "rank_by_count": 85,
          "name": "\"1000만원 갚기도 버거워\"…개인사업자 연체율 '역대 최고'",
          "easy": "",
          "quote": "\"1000만원 갚기도 버거워\"…개인사업자 연체율 '역대 최고'",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1033,
              "title": "\"1000만원 갚기도 버거워\"…개인사업자 연체율 '역대 최고'",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026122414211"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-86",
          "rank_by_count": 86,
          "name": "유니테스트, HBMㆍSSD 차세대 규격 장비 대응…반도체 풀캐파 2000억 준비 OK",
          "easy": "",
          "quote": "유니테스트, HBMㆍSSD 차세대 규격 장비 대응…반도체 풀캐파 2000억 준비 OK",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 79,
              "title": "유니테스트, HBMㆍSSD 차세대 규격 장비 대응…반도체 풀캐파 2000억 준비 OK - 이투데이",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiVEFVX3lxTFBzcVV6LTdreDNGNzVVcVVCODRpcVJVc0RXWGViT3Y2Ti1ydlFqMmEyREtXR19DNlZZWHJrVGJ1b056OVpMeTc2NnU3WjduRkxfaDBUbQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-87",
          "rank_by_count": 87,
          "name": "1.6조 부담에도 램프 판다…현대모비스 ‘비싼 결단’에 주주들 웃는 이유 [오늘 나온 보고서]",
          "easy": "",
          "quote": "1.6조 부담에도 램프 판다…현대모비스 ‘비싼 결단’에 주주들 웃는 이유 [오늘 나온 보고서]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1096,
              "title": "1.6조 부담에도 램프 판다…현대모비스 ‘비싼 결단’에 주주들 웃는 이유 [오늘 나온 보고서]",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12241936"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-88",
          "rank_by_count": 88,
          "name": "AI 반도체 판도 바뀐다…내년 맞춤형 칩 출하량 GPU 추월, 구글 HBM 수요 3배",
          "easy": "",
          "quote": "AI 반도체 판도 바뀐다…내년 맞춤형 칩 출하량 GPU 추월, 구글 HBM 수요 3배",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 81,
              "title": "AI 반도체 판도 바뀐다…내년 맞춤형 칩 출하량 GPU 추월, 구글 HBM 수요 3배 - 이데일리",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMigAFBVV95cUxNNi1HRG5pNEx1bUFLRUpIdU50cTNtMU53NzdDaklDNFMxSFVXNGNCNVhRQWl6NEJJa1hDNmhtcUR2YmlBUWRmWmExZFdjZC1MeDZtV1VwWG1CSW5Nb2FmZUlhSVpJMHFIV3F4U3VQallMMlo1bnNJMWJRMTd1NXktOQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-89",
          "rank_by_count": 89,
          "name": "SK하이닉스, ′HBM 대박′ 기반 AI·반도체 펀드 13.4조 뭉칫돈 출자",
          "easy": "",
          "quote": "SK하이닉스, ′HBM 대박′ 기반 AI·반도체 펀드 13.4조 뭉칫돈 출자",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 82,
              "title": "SK하이닉스, ′HBM 대박′ 기반 AI·반도체 펀드 13.4조 뭉칫돈 출자 - 토요경제",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTE1pX3Jma3dFN3NkNzRRd1kxRFRXWlZzcGZBWEpCVnBueTAwQklaTGlKOFhQa3VBMGtwNmJEODh4TlBZQkRRaFpXUXVIbW13VjExblZ4RHdxOGFvMThDQ19Gd1NQWXZkT1BOWEEwZU5RRGbSAXBBVV95cUxNaV9yZmt3RTdzZDc0UXdZMURUV1pWc3BmQVhKQlZwbnkwMEJJWkxpSjhYUGt1QTBrcDZiRDg4eE5QWUJEUWhaV1F1SG1td1YxMW5WeER3cThhbzE4Q0NfRndTUFl2ZE9QTlhBMGVOUURm?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-90",
          "rank_by_count": 90,
          "name": "삼성전자, HBM 출하량 이어 매출도 '1위' 전망⋯2년만에 '대변신'",
          "easy": "",
          "quote": "삼성전자, HBM 출하량 이어 매출도 '1위' 전망⋯2년만에 '대변신'",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 83,
              "title": "삼성전자, HBM 출하량 이어 매출도 '1위' 전망⋯2년만에 '대변신' - 아이뉴스24",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiS0FVX3lxTE13cnVDNTJ3cVRXMU93Mm9tbmY3TE1uc1ZRQjBTekZNdy1nYmNxTVlzc2s0MnhQMjFhajRfYzQ4NWtZWFhBVTVOMXhHOA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-91",
          "rank_by_count": 91,
          "name": "삼성전자, 레조낙과 맞손…韓·日 차세대 반도체 동맹",
          "easy": "",
          "quote": "삼성전자, 레조낙과 맞손…韓·日 차세대 반도체 동맹",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 84,
              "title": "삼성전자, 레조낙과 맞손…韓·日 차세대 반도체 동맹 - 한국경제",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE9JRkNYTno3NjZoWGRjUGZxY3lUZkNtM0FBcWx6SW9DTUhteFRiVnVfelg3bGwwX2NmQ1R2anh0R0MzNTNGbUdWOGZtLW5KOExDN0VtTlNjTlZOUQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-92",
          "rank_by_count": 92,
          "name": "삼성전자, 반도체 전략회의 돌입…HBM 왕좌 탈환·파운드리 반등 과제 [반도체레이다]",
          "easy": "",
          "quote": "삼성전자, 반도체 전략회의 돌입…HBM 왕좌 탈환·파운드리 반등 과제 [반도체레이다]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 85,
              "title": "삼성전자, 반도체 전략회의 돌입…HBM 왕좌 탈환·파운드리 반등 과제 [반도체레이다] - 디지털데일리",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiYkFVX3lxTE00Mmh1VERDa2lua0EzN0xULVh2cHNvaFQ5cERGX2tQYVM2R2lqaERmdTMtVEtGX0hlYnlhS3RtX2ZRQjdhaFUtSkVZdHB4VWRVTVR5a0o5VERVUWZkZFlsOGZ3?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-93",
          "rank_by_count": 93,
          "name": "2027 글로벌 반도체 공급망, 美 중심으로 재편…반도체 생산기지 확보 속도",
          "easy": "",
          "quote": "2027 글로벌 반도체 공급망, 美 중심으로 재편…반도체 생산기지 확보 속도",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 86,
              "title": "2027 글로벌 반도체 공급망, 美 중심으로 재편…반도체 생산기지 확보 속도 - 테크월드",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE10ZnZpc3liSFcwaWtaanFiMXJ6anFrenpvSU85NjJMRlhVZjdoSUJxRGlkTWFtZ01hTGFHd2NQVVpCSnVDMERwVTlCYm9LT0N4Nzdxd0hWSGVQQjRjWUFqN1FMTFY2N0pu?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-94",
          "rank_by_count": 94,
          "name": "삼성전자, 반도체로 번 돈 굴려 이자만 7조원?…신한·국민은행 세전이익도 넘어섰다",
          "easy": "",
          "quote": "삼성전자, 반도체로 번 돈 굴려 이자만 7조원?…신한·국민은행 세전이익도 넘어섰다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 95,
              "title": "삼성전자, 반도체로 번 돈 굴려 이자만 7조원?…신한·국민은행 세전이익도 넘어섰다 - 데일리25",
              "source_name": "'삼성전자 반도체'",
              "link": "https://news.google.com/rss/articles/CBMibkFVX3lxTE1KV1VSV3h3VXBZejZ0Zzg3TndDanRES05RaTBHVnhVQmdZM1pzUVlCdTdta3FlellpU0RQSDhnZTh5ZFk0M01fdXVZRjJYYVg0Wm9wTk1teWhLSjNKZV9HcS1uM254NmdhalhIYjV3?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-95",
          "rank_by_count": 95,
          "name": "오산시의회·삼성전자, 반도체 하수처리수 재이용·오산천 환경 영향 점검",
          "easy": "",
          "quote": "오산시의회·삼성전자, 반도체 하수처리수 재이용·오산천 환경 영향 점검",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 96,
              "title": "오산시의회·삼성전자, 반도체 하수처리수 재이용·오산천 환경 영향 점검 - 기호일보",
              "source_name": "'삼성전자 반도체'",
              "link": "https://news.google.com/rss/articles/CBMib0FVX3lxTE5wYk1fbUlKamFnT2JxYlBJUzJnTUR0ZHFLLTUxbUNRZjJBMm5Ndy04WlRVZ0wwQUtES1NLWWFIU05hNWRjRlpKcExvUUswZ1hkNmUydXlZY2dvaE10enhzZFRWSW1WemI4VE9qWmlFWQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-96",
          "rank_by_count": 96,
          "name": "삼성전자 DS ’디펙트 에이전트’가 바꾸는 반도체 수율 관리 By FinancialPost",
          "easy": "",
          "quote": "삼성전자 DS ’디펙트 에이전트’가 바꾸는 반도체 수율 관리 By FinancialPost",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 97,
              "title": "삼성전자 DS ’디펙트 에이전트’가 바꾸는 반도체 수율 관리 By FinancialPost - Investing.com 한국어",
              "source_name": "'삼성전자 반도체'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5tRVBXVlI5LXNUOVJISTZPTzRHWm16Y3B4bUNQbHE3MFlQYmwzaDBlSjJaeFRMS0lXbWszdGVITS1DT21WTkJhZFpmcTNweDNRRElfdGMycy1SNkRjbXVHeDd0bXBnSmFfMFljYXMxWXU?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-97",
          "rank_by_count": 97,
          "name": "“50나노 이하 초미세 입자도 골라 뗀다”... 한양대·삼성전자, 반도체 초정밀 세정 기술 개발",
          "easy": "",
          "quote": "“50나노 이하 초미세 입자도 골라 뗀다”... 한양대·삼성전자, 반도체 초정밀 세정 기술 개발",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 98,
              "title": "“50나노 이하 초미세 입자도 골라 뗀다”... 한양대·삼성전자, 반도체 초정밀 세정 기술 개발 - 특허뉴스",
              "source_name": "'삼성전자 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiSEFVX3lxTE9KYnh3c0FBOGFyaFJvdWp6UWNZWllWb3NGNlRjbEEwZEdnQzNGaXJlbTk5QXB0S0d0YlY0R1FqVWs4cW93ZExmRQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-98",
          "rank_by_count": 98,
          "name": "농협·수협 등 지방 이전 공동 대응…예보도 반발(종합2보)",
          "easy": "",
          "quote": "농협·수협 등 지방 이전 공동 대응…예보도 반발(종합2보)",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1115,
              "title": "농협·수협 등 지방 이전 공동 대응…예보도 반발(종합2보)",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261224081152002"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-99",
          "rank_by_count": 99,
          "name": "삼성, 엑시노스 2700 칩 배치 바꿔 열 잡았다",
          "easy": "",
          "quote": "삼성, 엑시노스 2700 칩 배치 바꿔 열 잡았다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 100,
              "title": "삼성, 엑시노스 2700 칩 배치 바꿔 열 잡았다 - 디일렉",
              "source_name": "'삼성전자 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiZkFVX3lxTE9XRHdld3Q1MWNrZXY1eTF2TmY5ODBPZUJ5N1ZWOTBxNXVKNlRnV0NWaGJzdUY2VHBEN19Qd1dwTmdJUEQ0V0oycndtd05WMmJWR0d4bVM3OVl6alc4QU1WbFVjOEMxZw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-100",
          "rank_by_count": 100,
          "name": "‘빅쇼트’ 버리, 브로드컴 샀다…“엔비디아 시대 저물면 최대 수혜”[월가 업&다운]",
          "easy": "",
          "quote": "‘빅쇼트’ 버리, 브로드컴 샀다…“엔비디아 시대 저물면 최대 수혜”[월가 업&다운]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 101,
              "title": "‘빅쇼트’ 버리, 브로드컴 샀다…“엔비디아 시대 저물면 최대 수혜”[월가 업&다운] - 한국경제",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE1ZNm81MEZyTlBHeDBEWWVNWmI5RVFadHJRMEYwUHEtVS1ubmxfT3QyQzhDazdzTXNyWC1aNnlZWWxka0llME1jQUNZaWlQbzQ1dVd6VGNrZUVxQQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-101",
          "rank_by_count": 101,
          "name": "\"스페이스X, 내년 엔비디아칩 334조원 구매\"",
          "easy": "",
          "quote": "\"스페이스X, 내년 엔비디아칩 334조원 구매\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 102,
              "title": "\"스페이스X, 내년 엔비디아칩 334조원 구매\" - 연합뉴스",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE9JalBQVlMxRlhaTlJxekppNDRlWTZ4NV9wdEdaVlVSQ0VOX2tUS29vbEFyNFhtcE9HQmJXUXhOdVVNbVBCUWg1SXd5RnFGOTBOTG1aM29CNzlESmc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-102",
          "rank_by_count": 102,
          "name": "월가 전문가 \"엔비디아 75달러까지 추락 가능…S&P500도 신저점 경고\"",
          "easy": "",
          "quote": "월가 전문가 \"엔비디아 75달러까지 추락 가능…S&P500도 신저점 경고\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 105,
              "title": "월가 전문가 \"엔비디아 75달러까지 추락 가능…S&P500도 신저점 경고\" - 연합인포맥스",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5rLXEtMlhpVG9YZDdqWU1fUTZqUEhrYXFDbGVGekJqU3hlaTRhSUt6TGdVd3RXTkt4UnFpekI2Y2YxbTFQbmhqVXFTWkt2ZmFra21COHJDZWRNYi1ENWZpTFltNzB2OUdTZWpXMTRKUlPSAXRBVV95cUxPaWdnT1A1aDJXWllRbUVnRmNzZWU0TUV3V1Rsc24tWmJqbVRTTE5ydzJwSktvNkF4TERSa2t4d0o1NWRjVXpzTFlXcjZpSTNFbi1lbzBOc3RNbEdiOVNLTFh1WVRyaERIVUZYX29NeG9OWjBlMg?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-103",
          "rank_by_count": 103,
          "name": "[마켓톡스]마이클 버리 \"엔비디아 시장 지배력 잃어…브로드컴이 대체\"",
          "easy": "",
          "quote": "[마켓톡스]마이클 버리 \"엔비디아 시장 지배력 잃어…브로드컴이 대체\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 106,
              "title": "[마켓톡스]마이클 버리 \"엔비디아 시장 지배력 잃어…브로드컴이 대체\" - 이데일리",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMigAFBVV95cUxQeENrMFZzUmw4SDUyd1gzNTJ0UTV2OVVwX2kyYURyaDBpQWlzdnpTVkxxUWt5aFhkNWIybU4wRFZxS0I4aGFuS1BNamNzVEZfdUhEdWVsVGZYeFgxXzVDMWlEQnJMSkNaYzAwR1VnQnBkUHZRRzlRdE5fV0hKaENxMA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-104",
          "rank_by_count": 104,
          "name": "엔비디아 최대 고객 된 ‘이 회사’…내년 AI 칩만 334조원어치 쓸어 담는다",
          "easy": "",
          "quote": "엔비디아 최대 고객 된 ‘이 회사’…내년 AI 칩만 334조원어치 쓸어 담는다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 107,
              "title": "엔비디아 최대 고객 된 ‘이 회사’…내년 AI 칩만 334조원어치 쓸어 담는다 - 매일경제",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMiUkFVX3lxTE1jU25HQS1CSzFxa3Rma1VPNm5RcmU0akFRSHdLRGZrSWkydklpVzhvZUtuOFFVV3dOUUVhVThGNEVPUTdKODgxVnp1aGxKQ05FbGc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-105",
          "rank_by_count": 105,
          "name": "기대만 앞섰던 2026년 원전 시장···K원전, 내년엔 결실 맺을까",
          "easy": "",
          "quote": "기대만 앞섰던 2026년 원전 시장···K원전, 내년엔 결실 맺을까",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 108,
              "title": "기대만 앞섰던 2026년 원전 시장···K원전, 내년엔 결실 맺을까 - 시사저널e",
              "source_name": "'원전 수주 SMR'",
              "link": "https://news.google.com/rss/articles/CBMickFVX3lxTE5lcnp5RjBuT25hYUFJT2ZlNGlfQWozRXl0dmJoaWs1NWpkVzRrTEZHTFZaMlMzd2pJb3JwM01iaXJBalBSS202b2djZ1I0TWc2NG0tLUJGMDFXZl8zMEVKZmFrUm5DZkFWcjFOZFJ3cURjZ9IBdkFVX3lxTFBCX3ZpUEZGMFA3N2RjWThVUzB4TkRzeThpSE9VWDVHcGJRVDVKd1R6MkxPNF9zVDg2eHBJMHNnNDB3S0s2czdUR0JwTU4yWDZKdFctemI5YUZqZ1puRGdnUGNYd2lQVk9oamNjWVZjWElkVVRMOGc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-106",
          "rank_by_count": 106,
          "name": "두산에너빌리티 '8천억 투자' 성과는 언제쯤, SMR 생산능력 키우지만 수주 시계 더디게 돈다",
          "easy": "",
          "quote": "두산에너빌리티 '8천억 투자' 성과는 언제쯤, SMR 생산능력 키우지만 수주 시계 더디게 돈다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 109,
              "title": "두산에너빌리티 '8천억 투자' 성과는 언제쯤, SMR 생산능력 키우지만 수주 시계 더디게 돈다 - 비즈니스포스트",
              "source_name": "'원전 수주 SMR'",
              "link": "https://news.google.com/rss/articles/CBMic0FVX3lxTE1PR3U5aHlWV0FGVDVTUEQ2TUFfX1NhZG1tWVRtVmtmSnB0a2d3cUtHOXdHYnl3Qk9McFlPZjhZOUFNenZQSWdVdGdyeG9rR1poR1FENDRXZ2RjRjREVTJnaDU0aG9DN0VPZ2NTczJzdUVFbHc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-107",
          "rank_by_count": 107,
          "name": "KB證 \"한전기술, APR1400 후속 수주 확보 관건…베트남 공급 기대\"",
          "easy": "",
          "quote": "KB證 \"한전기술, APR1400 후속 수주 확보 관건…베트남 공급 기대\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 111,
              "title": "KB證 \"한전기술, APR1400 후속 수주 확보 관건…베트남 공급 기대\" - 뉴스웍스",
              "source_name": "'원전 수주 SMR'",
              "link": "https://news.google.com/rss/articles/CBMib0FVX3lxTFB2U25wcjJ3UFdaN2tUSWFnQllsem9vWmRfdFRwa2piaVdFVnVncnJkMzR2RE4zRTdZWGRnaGJ6S0NKWDl6cENzckFRMnFBYWVGWnZ6ZzEtcl96Ym9ocDhKNG1ZV3EzMXQwYWExQVUxSdIBc0FVX3lxTE5QRUFJS1AtVlFGQXhYbHRYc29fRS11bWl3ZDExcHIyaWxDOVFfV1FMSVM0Tkw4RmtjVEh5MWhqMDlqd3RZcHY2UzZ1WUtneUNmNlBzZ19FOHZBOThEZUxtY2pzNXd6RjJxQ3ZsdHVBN3Vzb0U?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-108",
          "rank_by_count": 108,
          "name": "한전기술, 국내외 신규 원전 추가 확보 '주목'…\"베트남 닌투언 2호기 2.4GW 수주 가시권\"",
          "easy": "",
          "quote": "한전기술, 국내외 신규 원전 추가 확보 '주목'…\"베트남 닌투언 2호기 2.4GW 수주 가시권\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 112,
              "title": "한전기술, 국내외 신규 원전 추가 확보 '주목'…\"베트남 닌투언 2호기 2.4GW 수주 가시권\" - 프라임경제",
              "source_name": "'원전 수주 SMR'",
              "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTE8zODdRYXdxWVFUVGFzYjBaT3MxMlQ0U2M2Q0dTNjVGSDJGZV8zOEIwWEE3S3dfUGNWcl9nNzJWei1sUC14Ym9HYXBPaXp4aTVqVlJiZ1VZRktaYnJaSnQ0VnlTcEk2bVY4Mm44?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-109",
          "rank_by_count": 109,
          "name": "[재무제표 이야기] 탈원전 10년...'아이러니'한 두산에너빌리티 ‘수주 축포’",
          "easy": "",
          "quote": "[재무제표 이야기] 탈원전 10년...'아이러니'한 두산에너빌리티 ‘수주 축포’",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 113,
              "title": "[재무제표 이야기] 탈원전 10년...'아이러니'한 두산에너빌리티 ‘수주 축포’ - 생생비즈플러스",
              "source_name": "'원전 수주 SMR'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9TTVZfY0ttQlJ2dEZJVzQ5enpEb0J5WVdRMFJKdDNPMFItYUQtRHdmZFh5Tl90UDJETEZ6Y3lFMEs2Y2lVZy1qN3J0RjAxd3BTNXZNMDlHTlp0UWRDNEtfMk51M01Ra0sxdmtibg?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-110",
          "rank_by_count": 110,
          "name": "선물 고르는 게 제일 어려웠는데…10조 시장에 뛰어든 기업들",
          "easy": "",
          "quote": "선물 고르는 게 제일 어려웠는데…10조 시장에 뛰어든 기업들",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1039,
              "title": "선물 고르는 게 제일 어려웠는데…10조 시장에 뛰어든 기업들",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026122413531"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-111",
          "rank_by_count": 111,
          "name": "금양그린파워 \"강동그린에너지 주식 156억원에 추가취득\"",
          "easy": "",
          "quote": "금양그린파워 \"강동그린에너지 주식 156억원에 추가취득\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1130,
              "title": "금양그린파워 \"강동그린에너지 주식 156억원에 추가취득\"",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261224144100008"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-112",
          "rank_by_count": 112,
          "name": "[N2 포커스] 배터리 3사, AI·전력망 ESS로 '승부수'…전기차 캐즘 돌파구 될까",
          "easy": "",
          "quote": "[N2 포커스] 배터리 3사, AI·전력망 ESS로 '승부수'…전기차 캐즘 돌파구 될까",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 116,
              "title": "[N2 포커스] 배터리 3사, AI·전력망 ESS로 '승부수'…전기차 캐즘 돌파구 될까 - 뉴스투데이",
              "source_name": "'ESS 에너지저장'",
              "link": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE4tQXh1cVJrcUR5NTVrRGY2bVZVX29XY28ybnhzYTJKSGNHLS0xYjNaTUt2cml2OTI3RUZzSl92bUdJcWZqUHpyQ21jT1ZqdEx4ckRyVkIwelNrTWVlUHc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-113",
          "rank_by_count": 113,
          "name": "국고채 금리 대체로 하락…3년물 연 3.456%",
          "easy": "",
          "quote": "국고채 금리 대체로 하락…3년물 연 3.456%",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1132,
              "title": "국고채 금리 대체로 하락…3년물 연 3.456%",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261224142400008"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-114",
          "rank_by_count": 114,
          "name": "효성중공업, 245MWh 호주 ESS 첫 출하…'中 동맹' 가동",
          "easy": "",
          "quote": "효성중공업, 245MWh 호주 ESS 첫 출하…'中 동맹' 가동",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 118,
              "title": "효성중공업, 245MWh 호주 ESS 첫 출하…'中 동맹' 가동 - 한국신용신문",
              "source_name": "'ESS 에너지저장'",
              "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTE56LVVDNlBnSFNza1RyT0xHcFVmUU5UNVBEdHQ0cHhDeGdkZUVGQVBKODNtcmV2aFJGOXNGRVBONWFsNzFva3RTdjRmYWgxTFdLNEV1MlRZNlRsbzZMYmNoTzk5MXM4MWtEUWU4?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-115",
          "rank_by_count": 115,
          "name": "반도체로 '경제 회춘'…투자국가 대전환",
          "easy": "",
          "quote": "반도체로 '경제 회춘'…투자국가 대전환",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1041,
              "title": "반도체로 '경제 회춘'…투자국가 대전환",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026122413541"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-116",
          "rank_by_count": 116,
          "name": "충북도, 중기부 '초기·도약 창업 패키지' 공모 선정",
          "easy": "",
          "quote": "충북도, 중기부 '초기·도약 창업 패키지' 공모 선정",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1135,
              "title": "충북도, 중기부 '초기·도약 창업 패키지' 공모 선정",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261224132500064"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-117",
          "rank_by_count": 117,
          "name": "충주·진천, 전력 자체 생산·공급 분산…에너지 특화지역 선정",
          "easy": "",
          "quote": "충주·진천, 전력 자체 생산·공급 분산…에너지 특화지역 선정",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 121,
              "title": "충주·진천, 전력 자체 생산·공급 분산…에너지 특화지역 선정 - 뉴시스",
              "source_name": "'ESS 에너지저장'",
              "link": "https://news.google.com/rss/articles/CBMieEFVX3lxTE9jdUItMTlwRm9Lck5VdnhKTEFhdllUVGJMaGJNZTNncmdZX1g3N1poNlpYSGJsYVBFdnZwd3B3aUl4UU1QLVppX1dqd2xSdkZHZG1hY2lEYkhaRTNGdFRlVVdycVhwMnQ1Z050NGVUVFNCc2JLSUNJddIBeEFVX3lxTE9jdUItMTlwRm9Lck5VdnhKTEFhdllUVGJMaGJNZTNncmdZX1g3N1poNlpYSGJsYVBFdnZwd3B3aUl4UU1QLVppX1dqd2xSdkZHZG1hY2lEYkhaRTNGdFRlVVdycVhwMnQ1Z050NGVUVFNCc2JLSUNJdQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-118",
          "rank_by_count": 118,
          "name": "[산업총평 배터리] 전기차 빈자리 채운 ESS",
          "easy": "",
          "quote": "[산업총평 배터리] 전기차 빈자리 채운 ESS",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 122,
              "title": "[산업총평 배터리] 전기차 빈자리 채운 ESS - 한스경제",
              "source_name": "'ESS 에너지저장'",
              "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTE9rek9STms4eU83cDYwYW9ITHdFOS15MUNOUUp3ejJ4QmlnT0tTUWVWRVBMWE5kN0dxSXJzR0Y4QURNMkZ1S2NmNlVLS0I3WXE0cEk0ZF9rcWxwZ1lUa2pwOGFBaF9aTGhVN0Fj0gFvQVVfeXFMT1pqUHJ6VEJBcDdfVjBMY1h1WmlYel84VTRrUU5tR3JCQWxhZFB1MHJfV3IxOV9KTU9HTDdnZmQ1S05fUTdpV2xBZnVqdllMWVRrbXk5eXNxQ2V6S0dQN2RqdlNiSmxXLVkwYU9YNDNn?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-119",
          "rank_by_count": 119,
          "name": "두코시, 무선 BMS 기술 전기차 넘어 ESS로 확대",
          "easy": "",
          "quote": "두코시, 무선 BMS 기술 전기차 넘어 ESS로 확대",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 123,
              "title": "두코시, 무선 BMS 기술 전기차 넘어 ESS로 확대 - 디일렉",
              "source_name": "'ESS 에너지저장'",
              "link": "https://news.google.com/rss/articles/CBMiZkFVX3lxTE4zcVV1VzNoS0E0V1NXajAzY3BtZ0YwaHZ4ZHVVZkdKaXpiUEtlM0xGYnNjMWFkZnhGSVV6UGVJUDVGOGxRamlRQVB4WkZoMHhnNExFWTVXX2xhdDUwRGRnc0VxTUNUdw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-120",
          "rank_by_count": 120,
          "name": "전기요금 파고든 한 공무원의 집념...논산시에 12억 원 안겼다",
          "easy": "",
          "quote": "전기요금 파고든 한 공무원의 집념...논산시에 12억 원 안겼다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 125,
              "title": "전기요금 파고든 한 공무원의 집념...논산시에 12억 원 안겼다 - OhmyNews",
              "source_name": "'전기요금'",
              "link": "https://news.google.com/rss/articles/CBMid0FVX3lxTE1jaWtpcEJCajJCSjE3VWt0blVMNkJWcHB0MzJ4bFBfeTVvbVV4aE5ia3F0dHpXc1lPd2doNFk4a0lFYjhEcDlhNkY5Xy1acWFNdkFIWGl6alJVVFRUVEJqSzJmTVJmSFVJRVprMXJ6cUVCMDd2aGdr?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-121",
          "rank_by_count": 121,
          "name": "전기요금 묶어놓고 세금으로 메운다…210조 빚더미 한전",
          "easy": "",
          "quote": "전기요금 묶어놓고 세금으로 메운다…210조 빚더미 한전",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 128,
              "title": "전기요금 묶어놓고 세금으로 메운다…210조 빚더미 한전 - 시사저널",
              "source_name": "'전기요금'",
              "link": "https://news.google.com/rss/articles/CBMib0FVX3lxTE1IeHZxRTNtLUo5M3cwN3R1M2tzSVFTQW9GekIzTlVUZEJyYklqdklYRmcxMmE2NWE5N0NETDQyZ0Y3bmRKR3F2Z2c4NUlWZnNMb3gzOV90elpFY3NzOVJ3eHU3MWVsb3JZU1BzeDB6UdIBc0FVX3lxTE90VW9FWXBZenUwZm1qNnVZdThPY1o2NU1ZWDZfbDV1ZldlWG81UWdNX0dSNHUtaE1ScHpJZndaYXk4SWJlX1hCeW81ckV5eE84cG51NUtQTmdYdk5qVWQ2YUZFdDJXZzY0X09PWlZjdkpZd1E?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-122",
          "rank_by_count": 122,
          "name": "대출 필요한 기업, 은행 AI가 먼저 찾는다",
          "easy": "",
          "quote": "대출 필요한 기업, 은행 AI가 먼저 찾는다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1042,
              "title": "대출 필요한 기업, 은행 AI가 먼저 찾는다",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026122413411"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-123",
          "rank_by_count": 123,
          "name": "[로컬 이슈] 전기요금도 못 낸 전주리싸이클링타운…사모펀드엔 9년간 이자 93억원",
          "easy": "",
          "quote": "[로컬 이슈] 전기요금도 못 낸 전주리싸이클링타운…사모펀드엔 9년간 이자 93억원",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 130,
              "title": "[로컬 이슈] 전기요금도 못 낸 전주리싸이클링타운…사모펀드엔 9년간 이자 93억원 - 뉴시안",
              "source_name": "'전기요금'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBRSklQeUVUZnRoUTBVNl9MUFNBOWVVQWZCeEFUN25mZmRNTVp5NXpvdGlWcnJwckFjbEh4bTVPQ3NPQ2FzVy0tdlJYcW1Pa2YtU1dZUGQ3R19iUzZELUp3TlQ3Vm1GNUJwRXdCTQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-124",
          "rank_by_count": 124,
          "name": "제주도, 대규모 AI데이터센터 조성 본격화...냉각용수-전력공급 과제",
          "easy": "",
          "quote": "제주도, 대규모 AI데이터센터 조성 본격화...냉각용수-전력공급 과제",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 131,
              "title": "제주도, 대규모 AI데이터센터 조성 본격화...냉각용수-전력공급 과제 - 헤드라인제주",
              "source_name": "'데이터센터 전력'",
              "link": "https://news.google.com/rss/articles/CBMic0FVX3lxTE4yM0JLeTd6cGVkU3JIUnB6QjFiMVNRM2lvVGFvUHJJb1FpVlZrdFh3RWc3OFREQVdmZTBoZ3JiZWNJTzJKNVQtazI1TGZheU9NS0h1YW81TFM0LXlMUl9BRVo3eVlLekFXRlVVSnUtTzNaY1U?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-125",
          "rank_by_count": 125,
          "name": "[2027 산업 대전망-③ 디지털 경제] 전력 없는 AI 데이터센터, 성장도 없다…인프라가 가르는 디지털 패권",
          "easy": "",
          "quote": "[2027 산업 대전망-③ 디지털 경제] 전력 없는 AI 데이터센터, 성장도 없다…인프라가 가르는 디지털 패권",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 132,
              "title": "[2027 산업 대전망-③ 디지털 경제] 전력 없는 AI 데이터센터, 성장도 없다…인프라가 가르는 디지털 패권 - 뉴시안",
              "source_name": "'데이터센터 전력'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBKcGN3ZUlXd0pINmVfZVdNa0tpQzdqakpvWkFILV9FZlN6eDVpSG1DSU5xRGFHdGFTOWxaVGRYa3ltOE8tUUpmb3FWN1RFV09xQW9Tb2k5NUM0YXcxdG16Vl93ZFFJRFpoSGh2bg?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-126",
          "rank_by_count": 126,
          "name": "AI 데이터센터 전력 공백 메우려 임시 발전기 가동…美 뉴저지주, 58대 철거 명령",
          "easy": "",
          "quote": "AI 데이터센터 전력 공백 메우려 임시 발전기 가동…美 뉴저지주, 58대 철거 명령",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 134,
              "title": "AI 데이터센터 전력 공백 메우려 임시 발전기 가동…美 뉴저지주, 58대 철거 명령 - 임팩트온",
              "source_name": "'데이터센터 전력'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE51eVUtQUdjNFFCU3gtY1pGQ1ZtTV9BeHJoOUp5WFgtRVJ6dnBJTV9sb0FtekJncU1velFjLTNWMzBlb2VfS25pV1pVQjRiQXVISHlvWGQtbkpnc1c3ZE5aZVcxRU1OOW9RV1E?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-127",
          "rank_by_count": 127,
          "name": "전력난에 美 떠나는 AI 데이터센터…메타·MS, 캐나다行",
          "easy": "",
          "quote": "전력난에 美 떠나는 AI 데이터센터…메타·MS, 캐나다行",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 135,
              "title": "전력난에 美 떠나는 AI 데이터센터…메타·MS, 캐나다行 - 한국경제",
              "source_name": "'데이터센터 전력'",
              "link": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE8wTEZhRUdGb2FvOXAwQ1NvbWFpUHk1SmYxWkIzb2N2TVZIZGU4WDFFdTN3NHZZWWdjNDRVZ2M1aUwtREhBTF8wSTJrdzVNcGNlOXlNb0JTZnd6UQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-128",
          "rank_by_count": 128,
          "name": "제주, 재생에너지로 AI 산업 키운다…40MW급 그린 데이터센터 조성 본격화",
          "easy": "",
          "quote": "제주, 재생에너지로 AI 산업 키운다…40MW급 그린 데이터센터 조성 본격화",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 136,
              "title": "제주, 재생에너지로 AI 산업 키운다…40MW급 그린 데이터센터 조성 본격화 - 뉴스N제주",
              "source_name": "'데이터센터 전력'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1VMmVvV3NwLTJsX20xZGo4MDhfdGs5YndLU0pUVkl5MTFMYVlacUNBa0NEUC1Cc0J0djR5cThPdGdEYWpoTW5pLXZJYzhxYkdFRU1HV3N3akhqQkxQV2xLRUtvdzlRYklfcGlDSQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-129",
          "rank_by_count": 129,
          "name": "[AI 고속도로] 美 최대 전력망 감시기관 \"신규 데이터센터 연결 중단해야\"",
          "easy": "",
          "quote": "[AI 고속도로] 美 최대 전력망 감시기관 \"신규 데이터센터 연결 중단해야\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 137,
              "title": "[AI 고속도로] 美 최대 전력망 감시기관 \"신규 데이터센터 연결 중단해야\" - 지디넷코리아",
              "source_name": "'데이터센터 전력'",
              "link": "https://news.google.com/rss/articles/CBMiVkFVX3lxTFBJREtEc3ZOM0NFejZONkN1TjV5VVZIY1N3V1hZRGtSd3hBQ3F4b0NxZ2J5NDRNSkVNOXJQWC1hSHA3eTVqa1FqTnZDN2k3TFdsbmdZWFhR?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-130",
          "rank_by_count": 130,
          "name": "내년 LNG 공급 늘어도 아시아·유럽 확보 경쟁에 수급 불안 지속",
          "easy": "",
          "quote": "내년 LNG 공급 늘어도 아시아·유럽 확보 경쟁에 수급 불안 지속",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 138,
              "title": "내년 LNG 공급 늘어도 아시아·유럽 확보 경쟁에 수급 불안 지속 - 에너지플랫폼뉴스",
              "source_name": "'LNG 가격'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTFA0eEtaQzZvdFRuQTE0MFByMEd5a2otTTROekw3TzJTU1V4QTZtNzIxY0lPbXhrbm41SkY1VXlqS2N2YmFMUzg0cmFlM0puR1NobEtLTTN1cXh0dXU0Qm1MQV9sc2Q0Mm02OU9wb9IBcEFVX3lxTE1RTGxDbThxR0F5TllKV2o4WXFEZkVucEtNT2kxT05IaENBQkYyZEdnWVFnSDNsZmRLWVBENW4zcFpNaEZJQ1FIZVN4Y2FfMlhOMko0RWliOWgzRDNaNVFubjV1UjJxMzZQX1YyZ0VCZGo?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-131",
          "rank_by_count": 131,
          "name": "LNG 열병합발전 입찰 친환경성 평가 강화…비가격 배점 25→40점",
          "easy": "",
          "quote": "LNG 열병합발전 입찰 친환경성 평가 강화…비가격 배점 25→40점",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 139,
              "title": "LNG 열병합발전 입찰 친환경성 평가 강화…비가격 배점 25→40점 - 에너지경제신문",
              "source_name": "'LNG 가격'",
              "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE9WWG5XdVFuU1VqTURMUHVhVkpBR3c3eS1VaDl2eWFNTXZvQjRRWE1XQVdlRzJqMXFMaGU5QnMzVWNlWWJ6clY0M0EwaGg5UXloNkNhTXd1eklhNGM?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-132",
          "rank_by_count": 132,
          "name": "2027년 글로벌 LNG 수급 불균형 전망…공급량은 증가",
          "easy": "",
          "quote": "2027년 글로벌 LNG 수급 불균형 전망…공급량은 증가",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 140,
              "title": "2027년 글로벌 LNG 수급 불균형 전망…공급량은 증가 - 투데이에너지",
              "source_name": "'LNG 가격'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE0ydm1Ca0FQUzY2ZVdQQjlqTWVDT0loSjE5ak9OUXJ1N29GdThNdEd4NVN3cXEydEZLcC1qMGsyRmRfbGlsNHlmQlFJc1Y4bjR1OFd2a2VTcTIxX1NoaFNRRnlqQi1PbTBnck9uaA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-133",
          "rank_by_count": 133,
          "name": "[초점] 카타르 수출 차질에 LNG 공급과잉 전망 후퇴…한국도 2027년 조달 변수 확대",
          "easy": "",
          "quote": "[초점] 카타르 수출 차질에 LNG 공급과잉 전망 후퇴…한국도 2027년 조달 변수 확대",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 141,
              "title": "[초점] 카타르 수출 차질에 LNG 공급과잉 전망 후퇴…한국도 2027년 조달 변수 확대 - 에너지데일리",
              "source_name": "'LNG 가격'",
              "link": "https://news.google.com/rss/articles/CBMickFVX3lxTE91S05mQkVzV0hQb2N6OU9VZVZXM2dvVFRIbjRoOVlRZEU3MmpMUkxxYmNzMElmY085ZXRtWVl2WmZxLUJfTjlLNGJLNWEyY3NxWEFtdHNHUGhMbnBMeWJ2N0hCcGx2UGFmZjRwZWpGTmM2dw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-134",
          "rank_by_count": 134,
          "name": "IEA “향후 25년 에너지 시장 재편”…韓 기업, LNG 공급망 확보 경쟁",
          "easy": "",
          "quote": "IEA “향후 25년 에너지 시장 재편”…韓 기업, LNG 공급망 확보 경쟁",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 142,
              "title": "IEA “향후 25년 에너지 시장 재편”…韓 기업, LNG 공급망 확보 경쟁 - 녹색경제신문",
              "source_name": "'LNG 가격'",
              "link": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBKN1JZTzY5TDhnZEpuY1JMNHlRdGdXczU1c0VOdUJXcG55OGFvUnlkTm80TTdjc05QdFNNRzV0LXFFcUl4UC1mSlNxMUtveXgxRWZ5RkRpTlhnZ0dNcWhqaDJSWVBaQjR0?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-135",
          "rank_by_count": 135,
          "name": "유럽 천연가스 가격 하락…트럼프 이란 발언·재고 수준 주목",
          "easy": "",
          "quote": "유럽 천연가스 가격 하락…트럼프 이란 발언·재고 수준 주목",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 143,
              "title": "유럽 천연가스 가격 하락…트럼프 이란 발언·재고 수준 주목 - Investing.com 한국어",
              "source_name": "'LNG 가격'",
              "link": "https://news.google.com/rss/articles/CBMib0FVX3lxTE1rMU9fb0VUSDdsMUdsaHAtZkVFTVFxajBzLUNGd3pkaDJ1elZjUWZYS1J4Sml2RG91V0VPeVptbzN5Zk82TUttZjVmd1V6eXJkYksydHlmSUtmVzN6N0RQWnFLUVAxaGVZT3hSS2FiYw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-136",
          "rank_by_count": 136,
          "name": "日 11월 기업 서비스 가격 3.7%↑…\"외항 화물운임 고공행진\"",
          "easy": "",
          "quote": "日 11월 기업 서비스 가격 3.7%↑…\"외항 화물운임 고공행진\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 144,
              "title": "日 11월 기업 서비스 가격 3.7%↑…\"외항 화물운임 고공행진\" - 뉴시스",
              "source_name": "'LNG 가격'",
              "link": "https://news.google.com/rss/articles/CBMieEFVX3lxTE1teG9kNGtzd2RUTlFGS0t5NG9UNWpHRFdSa2dVVzFRRF96YmtGQVFGby1mc2xSdHRmYmJlUUYtbm9QeUtrN3h6SFc0RVFSUXktSUNVcVRITGZZMXFZVG5nT0VGZjZETENZU3hnY2JwaUdQZEtYYnBUdNIBeEFVX3lxTE1teG9kNGtzd2RUTlFGS0t5NG9UNWpHRFdSa2dVVzFRRF96YmtGQVFGby1mc2xSdHRmYmJlUUYtbm9QeUtrN3h6SFc0RVFSUXktSUNVcVRITGZZMXFZVG5nT0VGZjZETENZU3hnY2JwaUdQZEtYYnBUdA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-137",
          "rank_by_count": 137,
          "name": "올해 세계 석탄 수요 사상 최대…\"89억톤\"",
          "easy": "",
          "quote": "올해 세계 석탄 수요 사상 최대…\"89억톤\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 145,
              "title": "올해 세계 석탄 수요 사상 최대…\"89억톤\" - 해양통신",
              "source_name": "'LNG 가격'",
              "link": "https://news.google.com/rss/articles/CBMiZkFVX3lxTFBYdnZUbzdRTVo0cC0zZXdIQmVvaFNWY3pfMXFkN0k3OGxORU5obm9VWW4tV2JNTC1fMU51cDE3LXRQRGpoMkNlUER4a3dqalc3NnVKd0FyZTlkdzBpU3hBY3ZlT2dRQQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-138",
          "rank_by_count": 138,
          "name": "미국 관세 전략에 한국의 주력산업은 어떻게 대응해야 하는가?",
          "easy": "",
          "quote": "미국 관세 전략에 한국의 주력산업은 어떻게 대응해야 하는가?",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 147,
              "title": "미국 관세 전략에 한국의 주력산업은 어떻게 대응해야 하는가? - 한국세정신문",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE9nSnNRZFFWLTNaLW9tRlUzWFVQZEMwV1dOYndsRlRCZFp5Q1dySmVqVGRMRFZSOWZHaTRDamVJWVZXdUJSWVBBWmhmS01xNng4N1pwb1Z3NjJMZzdGcW1R?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-139",
          "rank_by_count": 139,
          "name": "트럼프 “관세 확전 없다”…中은 반도체 규제에 희토류 봉쇄 검토",
          "easy": "트럼프는 관세 확전이 없다고 했는데요, 미국의 반도체 수출 통제 강화 법안에 맞서 중국이 희토류 수출 전면 금지 등 봉쇄를 검토하고 있다는 보도가 나왔습니다. 그게 뭔 소리냐면 첨단산업 공급망에 다시 위기가 찾아올 수 있다는 말이에요. 관세 확전은 없다는 장점도 있는데, 중국의 희토류 보복이라는 단점도 겹쳐 있는 셈입니다. 쉽게 말하면 미국과 중국의 규제 맞불 작전이 이어지는 중이라는 겁니다.",
          "quote": "트럼프 “관세 확전 없다”…中은 반도체 규제에 희토류 봉쇄 검토",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 150,
              "title": "트럼프 “관세 확전 없다”…中은 반도체 규제에 희토류 봉쇄 검토 - OBC 뉴스",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE1oOHJIMFh4VjNsVzBiOWVIOF9qa0RZbF9qeGNNcGdpNGliWTRvU05HeVg1WThPaFNRWW1nOUdkeW5kVWNUcXFTVElxZVZ6Z0dpYUNlYzdKa2Q0SnFBRHpBZkluNGpiTzE0?oc=5"
            }
          ],
          "flags": [
            "쉬운 요약 = 고른 뒤 채움(합친 제목 기준)"
          ],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-140",
          "rank_by_count": 140,
          "name": "미중, 관세 충돌 6개월 미뤘다…반도체 수출통제법이 변수",
          "easy": "",
          "quote": "미중, 관세 충돌 6개월 미뤘다…반도체 수출통제법이 변수",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 153,
              "title": "미중, 관세 충돌 6개월 미뤘다…반도체 수출통제법이 변수 - 마켓잉크",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMib0FVX3lxTE1tcmpseFFPVjlmdVR0dVR3dDRBb28wUVJBSVdMUjU0U3hRaFlZMEhwcEtMQ1hVNFE5MlZTcnY0MVBHOU9WN2VpTTg2WFRPMGdGVGpsbWktdzNUaFJzX3pIRDlCRFdvZVpLeko3aDd3TQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-141",
          "rank_by_count": 141,
          "name": "월가 전문가 \"연준, AI 투자 붐을 경기 과열로 오판…금리 인상은 이중 긴축\"",
          "easy": "",
          "quote": "월가 전문가 \"연준, AI 투자 붐을 경기 과열로 오판…금리 인상은 이중 긴축\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 154,
              "title": "월가 전문가 \"연준, AI 투자 붐을 경기 과열로 오판…금리 인상은 이중 긴축\" - 연합인포맥스",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTE1iQndBZ1Vra3NvVzZoSUk0VFB4dHlMUW91cUVDYkFHMzFqVGhWakJfd3g5SE0wNC1pNnlVaXYxa285cmZpck5OVmdnUC15ZkN3X3RLbUh4YTNRbWtFMTlCekpmTDFIcWxKYWpvc2RGNVnSAXRBVV95cUxOaVF1SkIxZTM3RXVYZFZZNmE4YlBCckxoSjR2UFVLSGJjUGE5djZHLXBveHNwNEhwMmdrQm1CZ2VSRS1EalpxY29TM3E2aS1IeXQzUkRqeDFiLUphN1lMNldZVVdncVV4RGt2WDZDeEtVYXdkbw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-142",
          "rank_by_count": 142,
          "name": "트럼프 \"美 최대 문제는 중국이 아니라 연준\"",
          "easy": "",
          "quote": "트럼프 \"美 최대 문제는 중국이 아니라 연준\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 155,
              "title": "트럼프 \"美 최대 문제는 중국이 아니라 연준\" - 연합뉴스TV",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE1rdkF0R1IwclNkclFCVlBqSG1RWjhiLWVxVjgwY0FaSFBSWFZkcnFlX2RkbHJ3b2Etd3Vndm84TzNUWHduNHBwRmV6eS1JR1ZTcXlVOHJSN1BYUThqLXAxeGlwYVlsRDA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-143",
          "rank_by_count": 143,
          "name": "“내년 증시 큰 변동성 예상… 연준 2, 3차례 금리인상은 사실상 예고”",
          "easy": "",
          "quote": "“내년 증시 큰 변동성 예상… 연준 2, 3차례 금리인상은 사실상 예고”",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 156,
              "title": "“내년 증시 큰 변동성 예상… 연준 2, 3차례 금리인상은 사실상 예고” - 주간동아",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9BZ3lNZ1JhRFdfa0ktOUw4b1BjbHJNX05BVEx6VURCdDl1THdGWE1OSWxIVTFjYVlGazVuSWlFTmo0SUlhTVRWeGM0TG9DaGxiSEVmTmhvbDRwb0ZOR3dwM2VjZmhpWm1x?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-144",
          "rank_by_count": 144,
          "name": "올트먼 \"절박한 순간\"…AI '똑똑함' 제한할 연방기구 신설 촉구",
          "easy": "",
          "quote": "올트먼 \"절박한 순간\"…AI '똑똑함' 제한할 연방기구 신설 촉구",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1149,
              "title": "올트먼 \"절박한 순간\"…AI '똑똑함' 제한할 연방기구 신설 촉구",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261224152800009"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-145",
          "rank_by_count": 145,
          "name": "연준 금리 인상 전망이 유지되면서 반도체주가 월가 상승 주도",
          "easy": "연준의 금리 인상 전망이 유지되면서 반도체주가 월가 상승을 주도했다는 소식이 나왔는데요, 내년 증시에 큰 변동성이 예상되고 연준의 2, 3차례 금리 인상은 사실상 예고되었다는 분석이 이어지고 있습니다. 뭔 소리냐면 AI 투자 붐을 경기 과열로 오판해 금리를 올리면 이중 긴축이 될 수 있다고 월가 전문가가 봤다는 거예요. 증시 상승을 이끈다는 장점도 있는데, 금리 인상으로 변동성이 커진다는 단점도 겹쳐 있는 셈입니다. 쉽게 말하면 금리 인상 전망과 반도체주가 시장을 흔들고 있다는 겁니다.",
          "quote": "연준 금리 인상 전망이 유지되면서 반도체주가 월가 상승 주도",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 158,
              "title": "연준 금리 인상 전망이 유지되면서 반도체주가 월가 상승 주도 - TradingView",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMid0FVX3lxTFAzc3JOd18xdVpKS3RLM2lCdEJKTHkxc0RYQlZLQWRidURLYjZReTRaSzNxSGZxbk9tSlp6MVU0d285ZnZOREpYUEdReUtESjhyNUZRVVpycnIydDZBTXhPLVVHV3RoR1VsZHhTMWRmMmZHUWxsc0dF?oc=5"
            }
          ],
          "flags": [
            "쉬운 요약 = 고른 뒤 채움(합친 제목 기준)"
          ],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-146",
          "rank_by_count": 146,
          "name": "트럼프 \"美 최대 문제는 중국 아닌 연준…美금리 가장 낮아야\"",
          "easy": "",
          "quote": "트럼프 \"美 최대 문제는 중국 아닌 연준…美금리 가장 낮아야\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 159,
              "title": "트럼프 \"美 최대 문제는 중국 아닌 연준…美금리 가장 낮아야\" - 뉴스1",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE53VnlIc3NDVVBuTWJMWkdKckFyRy0wQkpuMTRjenZuSXIyVGE2WTRkdEtuMlJuR2xtVnl2TG42MnVFX2lOUXNFUkJObXE3VjBLMW11cnJSZVE?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-147",
          "rank_by_count": 147,
          "name": "MUFG, 2027년 연준의 공격적 금리 인하 가능성 제기",
          "easy": "",
          "quote": "MUFG, 2027년 연준의 공격적 금리 인하 가능성 제기",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 160,
              "title": "MUFG, 2027년 연준의 공격적 금리 인하 가능성 제기 - IDNFinancials",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMiqwJBVV95cUxQc21IOElZS1AtVnVna0g0UDhHZFRuZnlYR05oZHh0NEc1OWxmZ2ExNnltMmxqRWNpbkJNbnA5WVdod0MxYVhyMzA3VzB6STNqU1BGekxnNU0xS0JwYi0tTlZfZnBiSE0zYV9ESzMwYklTUzY2QkpwRnRJcmFOU0t5MU5qS0RkOURQUXJTV1NFd2s2MGNQaFN4YmNobk1ldWFFSFYxM29Ea3BnNW9TbjRHNXZ4NXU5dnl5aUFjYWJJSHVnaWJsalRqMVFITkxGem4yRDB6T0Q4S3VSM2t1c3F1QXFVTGoxcHZFaHV6UkU5RmVMVV9mOXl6dDZwdFY4cDZxUlpGUTExd1QwcmR"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-148",
          "rank_by_count": 148,
          "name": "“다음 이견은 기준금리일 수도”…주요 외신도 주목한 한은 지방 이전",
          "easy": "",
          "quote": "“다음 이견은 기준금리일 수도”…주요 외신도 주목한 한은 지방 이전",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 169,
              "title": "“다음 이견은 기준금리일 수도”…주요 외신도 주목한 한은 지방 이전 - 에너지경제신문",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE5DaThwZzJqSFZtWUV3OGRZeG1nbzc2Ni1hOTVNakhxTE5KdWFoc0lmZHZUX3NGM241TnR3YVo4alViRkF6U3ZKZXR6LXF1VTh1VDZ1YUFKSkU4elU?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-149",
          "rank_by_count": 149,
          "name": "제이엔제이테크·루드다이나믹스, 약국용 휴머노이드 로봇 ‘약매니저봇’ 현장 시연",
          "easy": "",
          "quote": "제이엔제이테크·루드다이나믹스, 약국용 휴머노이드 로봇 ‘약매니저봇’ 현장 시연",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 171,
              "title": "제이엔제이테크·루드다이나믹스, 약국용 휴머노이드 로봇 ‘약매니저봇’ 현장 시연 - 로봇신문",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9MX0xmeVFhOTczbVRQOW5MOGlDNmRpNnEzUkN2emJWT0RHYlZUQzdOajV0YmFFcFZFYmpHM1Z4ZlFZVUhtTENzY3ZnbWFHck9ud2x1ZnhGRUhubk45RHoxYWNneHlhWEkxRFFxUw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-150",
          "rank_by_count": 150,
          "name": "대구시, 피지컬 AI·휴머노이드 로봇 거점으로 도약…정부·기업·대학 손잡고 본격 육성",
          "easy": "",
          "quote": "대구시, 피지컬 AI·휴머노이드 로봇 거점으로 도약…정부·기업·대학 손잡고 본격 육성",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 172,
              "title": "대구시, 피지컬 AI·휴머노이드 로봇 거점으로 도약…정부·기업·대학 손잡고 본격 육성 - 대한경제",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMidEFVX3lxTE9USk5CMWJKU2xrYzY5U1puR3hENTBxcTNzTmNkclU3TGV1RF9qMUFyeVNlc01kYTROaWtvWlBWMU5NZ3Uyai1HNjZxNXVhZVR2enNVSjh1elFpQnBubnZPbEpsOUFiT0xhc3JzWThqNnZDSkg2?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-151",
          "rank_by_count": 151,
          "name": "세계 로봇 97% 장악한 中, 핵심기술 수출 막았다",
          "easy": "",
          "quote": "세계 로봇 97% 장악한 中, 핵심기술 수출 막았다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 173,
              "title": "세계 로봇 97% 장악한 中, 핵심기술 수출 막았다 - 조선일보",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMigwFBVV95cUxQNzZoZkkwRnJWVXp5Xy1HbHhrVzEyREVfbV8tQjN0S2w2VGh2Q0VMTmFwWDJHb2hFRG1KYVF6MGJ6ZEliaWd4Z3NSU0g4bEczaFlfQnh4bEs0Q1FWMnk5Z0F4RDBsMGtxNHY5bUt0TloyeFJ5THB4RnRTWUVwM2RQZkVJdw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-152",
          "rank_by_count": 152,
          "name": "[1224시황레이더]비에이치, 실적 개선 및 휴머노이드 로봇 부품 공급 확대 기대감 등에 급등",
          "easy": "",
          "quote": "[1224시황레이더]비에이치, 실적 개선 및 휴머노이드 로봇 부품 공급 확대 기대감 등에 급등",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 174,
              "title": "[1224시황레이더]비에이치, 실적 개선 및 휴머노이드 로봇 부품 공급 확대 기대감 등에 급등 - 인포스탁데일리",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMidkFVX3lxTFBJQTM4c253YmVjS1lEZHJ2cVJOSjR0SEpqcG9CSW4xR3E4VWZCWjhCQ0RzMUEwTTE5TkdWb2lEaGxObTRpZzFtb3hFNDRMeU5mSWpPV1h1QzFCbTlYeHdCZ21OcG85d096aGdOeWFQYzJ0RzBJd2c?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-153",
          "rank_by_count": 153,
          "name": "붓글씨 쓰는 로봇까지! 정저우에 들어서는 휴머노이드 로봇 산업 기지 - www.cn-insight.kr",
          "easy": "",
          "quote": "붓글씨 쓰는 로봇까지! 정저우에 들어서는 휴머노이드 로봇 산업 기지 - www.cn-insight.kr",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 175,
              "title": "붓글씨 쓰는 로봇까지! 정저우에 들어서는 휴머노이드 로봇 산업 기지 - www.cn-insight.kr",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE8yeDJfQ2kwT0lianQwV2pMeGJfazBuSDIxLUVCUTkwM25ZYVdKUmZ0Ty1YWFRfa1FXMUwxZ21saGVXTm9rR3ZWbUdQcUxyOXNPT3VZeDhEeUFPM1JzblN5QU4yekR2dTZhSnc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-154",
          "rank_by_count": 154,
          "name": "[실수요 검증] 출하량 5만대 시대 열리지만…중국 휴머노이드 '실전·수익성' 시험대",
          "easy": "",
          "quote": "[실수요 검증] 출하량 5만대 시대 열리지만…중국 휴머노이드 '실전·수익성' 시험대",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 176,
              "title": "[실수요 검증] 출하량 5만대 시대 열리지만…중국 휴머노이드 '실전·수익성' 시험대 - 글로벌이코노믹",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMiggFBVV95cUxOWUJ4LVpFcldTT1lBQ1ktSF9vcjdoRHVpX1psYWhSX3FRYzdlTGxLcWlEa01MbWwxUk5yNDZkWE1UdDZ6SmpnRHVRdTdGUjduWWdtY3ctOUtNLXppMmlha3pVQjJBN19HY0FVUGg5LUV2aUhwem9YWEczNTRqc1dBdVdn?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-155",
          "rank_by_count": 155,
          "name": "中 휴머노이드 절반 내년 망한다?…로봇기업 CEO의 경고",
          "easy": "",
          "quote": "中 휴머노이드 절반 내년 망한다?…로봇기업 CEO의 경고",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 177,
              "title": "中 휴머노이드 절반 내년 망한다?…로봇기업 CEO의 경고 - 마켓인",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMic0FVX3lxTE5INFJzZHh2MnBkQ1VTN2VIS2N1ZXpaVFB6YUVJVHlkemhNOFRESlZscTFhc3ZBdDBZYllTVE9wWllzQnBjXzNHS3VxVlQ5QzdjME5lbFNjQ0JQTUlpMzNlTHVhS19FaWhXRVV2dktQU1ZhX3c?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-156",
          "rank_by_count": 156,
          "name": "한은, 1월 최대 7.4조원 규모 통화안정증권 발행",
          "easy": "",
          "quote": "한은, 1월 최대 7.4조원 규모 통화안정증권 발행",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1126,
              "title": "한은, 1월 최대 7.4조원 규모 통화안정증권 발행",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261224148600002"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-157",
          "rank_by_count": 157,
          "name": "LG-LS 배터리 핵심소재 협력…美 생산 제품서 첫 결실",
          "easy": "",
          "quote": "LG-LS 배터리 핵심소재 협력…美 생산 제품서 첫 결실",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 179,
              "title": "LG-LS 배터리 핵심소재 협력…美 생산 제품서 첫 결실 - 디일렉",
              "source_name": "'배터리 소재'",
              "link": "https://news.google.com/rss/articles/CBMiZkFVX3lxTE5hdlEtaGFjLW1fTzYxTHVOQmk0NmYtSWdaQnhGQ1M4YUVvTms5UFFWWXI1M0pnT3pzc2ZNVXR1Sm44YzN6Vk1hYnZRRlJLdVRoVWx4UnN2LXNaYlZMV0w5MXRvQTdkUQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-158",
          "rank_by_count": 158,
          "name": "[분석] 中 독주에 도전장 ··· K배터리 LFP 양극재 양산 경쟁",
          "easy": "",
          "quote": "[분석] 中 독주에 도전장 ··· K배터리 LFP 양극재 양산 경쟁",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 180,
              "title": "[분석] 中 독주에 도전장 ··· K배터리 LFP 양극재 양산 경쟁 - 데이터솜",
              "source_name": "'배터리 소재'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBMeDkxcF9xNGF0enRDZDNVclI1NVhaV0QyWTVSaVBMc1k1RWxmSFBQcng4eGMwbzJSQThQWnlqWF9laUVBOE96VXFzWXBrVUdTZDhNN3dWTGs3aGxfSm45WC1UVGstLWFJWF9ZQdIBcEFVX3lxTE9ER183Y1g4cDdXTzRxRGJJOGR3QnB3czFsWEtPOHhDbnY0dzdxMXNFd1hfSDhlR3VBSl9YSmc4Y1o0S243RU1KSHVKc1FnYUlQc09hOWF6bmNfMTlCU2lrLVFDQndHUGhQUTU0cUVnRXk?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-159",
          "rank_by_count": 159,
          "name": "배터리 가격 가른 美·中 통상정책…K배터리 공급망 재편 가속",
          "easy": "",
          "quote": "배터리 가격 가른 美·中 통상정책…K배터리 공급망 재편 가속",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 183,
              "title": "배터리 가격 가른 美·中 통상정책…K배터리 공급망 재편 가속 - 이데일리",
              "source_name": "'배터리 소재'",
              "link": "https://news.google.com/rss/articles/CBMigAFBVV95cUxNTlREaDdBalBpXzZFRl9jUnBJYXpnM1d5V1dkT0wxc2VXUUtKMmVmSHJFQjNwZXVYZ0FReGhYSzhseGhiSFYzZkhmQ2g0b2l0SU53Q3YyOXI2VGxhVVptU3pUNkFvSF9ILVluak5oYVF4Ym1iNDZUc2Z2cUVNTndNbg?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-160",
          "rank_by_count": 160,
          "name": "[특징주] 방산주, 장중 강세보이다 상승분 반납 마감(종합)",
          "easy": "",
          "quote": "[특징주] 방산주, 장중 강세보이다 상승분 반납 마감(종합)",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1156,
              "title": "[특징주] 방산주, 장중 강세보이다 상승분 반납 마감(종합)",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261224041651008"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-161",
          "rank_by_count": 161,
          "name": "K-배터리, 생존해법 찾아라 … SK·포스코·롯데 “합병·설비 전환, 사업개편 착수”",
          "easy": "",
          "quote": "K-배터리, 생존해법 찾아라 … SK·포스코·롯데 “합병·설비 전환, 사업개편 착수”",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 186,
              "title": "K-배터리, 생존해법 찾아라 … SK·포스코·롯데 “합병·설비 전환, 사업개편 착수” - CEO스코어데일리",
              "source_name": "'배터리 소재'",
              "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTFBwTkh3T3lzbDJUMXU2cG5zb2dKMDcyc3lmWFNza1dKemgyLUxrSnpSeGgycjQxVTNzNjhIY3p2OHZsRkZXUk9NOHBpVHhKa2x0bE1PblppdnBqeDVxbHlSdEVNcmt2bkMtQ3N3?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-162",
          "rank_by_count": 162,
          "name": "中 희토류에 멱살잡힌 트럼프, 반도체 수출통제법 놓고 전전긍긍",
          "easy": "",
          "quote": "中 희토류에 멱살잡힌 트럼프, 반도체 수출통제법 놓고 전전긍긍",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 187,
              "title": "中 희토류에 멱살잡힌 트럼프, 반도체 수출통제법 놓고 전전긍긍 - 연합뉴스",
              "source_name": "'희토류 수출통제'",
              "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFBVLUNJUy15a2VzYmFpdjVmR2NOcm93cjhmRHJ4STlzeDBfS2pLU3pFM3QtTm1JZTJxenBwS0JrOW4ydU1ybnl6a2RrLVNZVkhvWnEzeExUQ1ZpWmfSAWBBVV95cUxOaDZUR3Q4eVZzeWJvN2FyTGcyMXl2dnFyamZWU1c4S2lGNjcwalZGb2RhSkc2S3IyQlBtVTFQMUQ1SXU0bklZaHdsWUJ1c1p1WVV5RnpmMmhUa29Qejc4dGQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-163",
          "rank_by_count": 163,
          "name": "중국, 미국 반도체 압박에 희토류 수출통제 확대 검토…첨단산업 공급망 재위기",
          "easy": "",
          "quote": "중국, 미국 반도체 압박에 희토류 수출통제 확대 검토…첨단산업 공급망 재위기",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 188,
              "title": "중국, 미국 반도체 압박에 희토류 수출통제 확대 검토…첨단산업 공급망 재위기 - 아시아투데이",
              "source_name": "'희토류 수출통제'",
              "link": "https://news.google.com/rss/articles/CBMibkFVX3lxTE0xYW1FQXVWbXFwaTd0SHo3dEJsaWM3ZEoxVVJ6VzYyZGFfSnk4aHFvbTlrMGVTakJ1aEw2ZVhVZWR1TnVCTGtwMFVRRDl1MUxqOWdET0MzYzllS3BDUUV1T2RySGRHc2dvTmhidGJB?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-164",
          "rank_by_count": 164,
          "name": "中, 美 반도체 규제법에 맞불…희토류 수출 전면 금지까지 검토",
          "easy": "",
          "quote": "中, 美 반도체 규제법에 맞불…희토류 수출 전면 금지까지 검토",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 190,
              "title": "中, 美 반도체 규제법에 맞불…희토류 수출 전면 금지까지 검토 - 더구루",
              "source_name": "'희토류 수출통제'",
              "link": "https://news.google.com/rss/articles/CBMiY0FVX3lxTE5RWm8wMWMyY0h0enVUVjhpNEFCNXZxQ0lNZzBGQ3NYbWtJSzg4LVZDSkNxTzhONkFXdkN0cWU5eG5YbEp4bUN4cnRSaUtqdTh3NEdzRHAxUlZiWGxsMEJOaHJZZw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-165",
          "rank_by_count": 165,
          "name": "미국의 반도체 수출 통제 강화에 중국 희토류 전면 수출 금지 등 검토",
          "easy": "",
          "quote": "미국의 반도체 수출 통제 강화에 중국 희토류 전면 수출 금지 등 검토",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 192,
              "title": "미국의 반도체 수출 통제 강화에 중국 희토류 전면 수출 금지 등 검토 - CNews",
              "source_name": "'희토류 수출통제'",
              "link": "https://news.google.com/rss/articles/CBMid0FVX3lxTE5PT2pYOEFFbXhxWmFWLWcyNmNTbHhKUlpQT0ZvNHZ1dVg2OVNxNXJScUtRMUpjeXVESjdRR1dKOEpMMVQ5Q1IxUF9ZRVdqQVRzT1FPYjdTUmVsNEYtLXJySVdDanJCUFp0RzZDN3RwSTRWU2tXY3U4?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-166",
          "rank_by_count": 166,
          "name": "트럼프, 반도체 수출통제법 서명 고심...中 희토류 보복 우려",
          "easy": "",
          "quote": "트럼프, 반도체 수출통제법 서명 고심...中 희토류 보복 우려",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 193,
              "title": "트럼프, 반도체 수출통제법 서명 고심...中 희토류 보복 우려 - M이코노미뉴스",
              "source_name": "'희토류 수출통제'",
              "link": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE1uempwV3N2SmE3Rk5ndzhZcDlEbDFyTkR3UllBa2NlOFpTaWFINi1KTU5rMzJ3cWhsZURLWjlseWJRTFhxdFFuc2J4LVNQYkdqcmVuQy1QbE1BbUo0dlBaSWFlVGs0dGM?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-167",
          "rank_by_count": 167,
          "name": "[글로벌 인사이트] 미중 휴전 연장에 급랭한 美 희토류 관련주식…공급난은 여전",
          "easy": "",
          "quote": "[글로벌 인사이트] 미중 휴전 연장에 급랭한 美 희토류 관련주식…공급난은 여전",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 194,
              "title": "[글로벌 인사이트] 미중 휴전 연장에 급랭한 美 희토류 관련주식…공급난은 여전 - https://www.moneystorm.kr/",
              "source_name": "'희토류 수출통제'",
              "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTFByUjNqRnhjdVlXR0tfMFpDMktaTk1NREZfRE1XdVdyT01hd2htc2JnbTRDazVxejFUaUlLWHI5WmVlYTlXQjV4N0pVaWVYdVM0MVl1VWY3cWJRd1ZpN0V0MElOMi1GU2dQdWJ3?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-168",
          "rank_by_count": 168,
          "name": "백악관, 젠슨 황 의회 증언 발언 지침",
          "easy": "",
          "quote": "백악관, 젠슨 황 의회 증언 발언 지침",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 195,
              "title": "백악관, 젠슨 황 의회 증언 발언 지침 - 개미신문",
              "source_name": "'젠슨황 발언'",
              "link": "https://news.google.com/rss/articles/CBMiS0FVX3lxTFBZaEdNczJvZnR2S1pxQnlnN0EyS0RwWU1PbFJLTG9SUnFKUy1DY1FNZkp4UWF3bTFnbHlxcUI1NkhEdGVXUWlDbkNDaw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-169",
          "rank_by_count": 169,
          "name": "\"승계 계획 안 믿는다\"던 젠슨 황, 한 달 만에 'CEO 공백 대비팀'",
          "easy": "",
          "quote": "\"승계 계획 안 믿는다\"던 젠슨 황, 한 달 만에 'CEO 공백 대비팀'",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 196,
              "title": "\"승계 계획 안 믿는다\"던 젠슨 황, 한 달 만에 'CEO 공백 대비팀' - 한국일보",
              "source_name": "'젠슨황 발언'",
              "link": "https://news.google.com/rss/articles/CBMibkFVX3lxTFBZMjk4eVZTU3RJNDhORkZ1clR4ajY3TzZoNXJxbWFfRWhMQU0xU3l5NWY3OUtEcVk1OHB3cnQ4cHJHdElqdmxiVU5uSE90alM4ZGxndGY2ZTVmV25iel9LTUpKNTY5WGhTX3M0N0dR0gFzQVVfeXFMTTlkRVlmWVhMSDVab20tM3JIWXhacUFuUm5uUTJZNlUwNklVc0dfeEtKam5DbEtzMERhbGFGSURJTUpVVnItZlJlZV9pNFZUX1pCU0pBVEotUmJ0dUpTbXJJMl9VQUxRQ1I5REVHOC1WMWFJcw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-170",
          "rank_by_count": 170,
          "name": "[김대호 인물] 팔란티어 카프(Alex Karp)... 젠슨황 구원투수",
          "easy": "",
          "quote": "[김대호 인물] 팔란티어 카프(Alex Karp)... 젠슨황 구원투수",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 197,
              "title": "[김대호 인물] 팔란티어 카프(Alex Karp)... 젠슨황 구원투수 - 글로벌이코노믹",
              "source_name": "'젠슨황 발언'",
              "link": "https://news.google.com/rss/articles/CBMiggFBVV95cUxOTGtTU25GZEdWUWs1VlRtXzR3ODlJc1N2V2tiRXJqd3hSU0ZFWFFUM0JjQTZPTmg4eU5kM0U2bGZpZDFVcXZMaFRDWm5fSGFFb2xaZ21tZEJsZ2RmYnNqSE5nY2tDMGdpcDl3ZlBTQlk1OHFocVREY2ZGZERRb1lkeWxn?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-171",
          "rank_by_count": 171,
          "name": "재산분할소송 끝낸 최태원…이제 AI 위기론·새 성장모델 시험대(종합)",
          "easy": "",
          "quote": "재산분할소송 끝낸 최태원…이제 AI 위기론·새 성장모델 시험대(종합)",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 198,
              "title": "재산분할소송 끝낸 최태원…이제 AI 위기론·새 성장모델 시험대(종합) - 연합뉴스",
              "source_name": "'젠슨황 발언'",
              "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE5LNjh1TE9lZWhsRGJUMVIyd0gzLXJua1BwYzlja0dYVU5kZ01GVzRub3gxWkhuMi1PQnBRWGVKTWhUU1FzdmF0RXhJYmRTWHZzY1piVW9iaVRzQjTSAWBBVV95cUxPNjc4eW41Rm4yUEpKUmdwUFhVSWdlaXdTc0JxUTBxR1Z2OEYzX2l2OGlTc2VwVGxBRnBlc0p1QmpyVWUwekZHWjBVc1lmaThvQUhxYl9FckRIeGVVc3l6OTA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-172",
          "rank_by_count": 172,
          "name": "일론 머스크와 젠슨 황 사이의 공생 관계에는 내재된 긴장 관계가 존재한다.",
          "easy": "",
          "quote": "일론 머스크와 젠슨 황 사이의 공생 관계에는 내재된 긴장 관계가 존재한다.",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 199,
              "title": "일론 머스크와 젠슨 황 사이의 공생 관계에는 내재된 긴장 관계가 존재한다. - Vietnam.vn",
              "source_name": "'젠슨황 발언'",
              "link": "https://news.google.com/rss/articles/CBMimgFBVV95cUxON2x1V1J6YmxaOUNrUXBrVHBuOC1mMTRHa3c0eXQ5WG5GWWZkaFNiQmhBS1I4WWUxcl8zbFJwTWdCUkZVal9GSFQ4VWxfNEdBMU5Ndk1veDQ2XzU5cUduMG1uazItMDVHSVdQcktUczQ2bVJVOUVyZTEzNkJMLXRCZlNfME9zOUhBc0thbGttV3Q2dG5FUFdOcWp3?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-173",
          "rank_by_count": 173,
          "name": "육일씨엔에쓰 \"종속회사 컴버스테크 주식 28억원에 추가취득\"",
          "easy": "",
          "quote": "육일씨엔에쓰 \"종속회사 컴버스테크 주식 28억원에 추가취득\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1127,
              "title": "육일씨엔에쓰 \"종속회사 컴버스테크 주식 28억원에 추가취득\"",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261224148900008"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-174",
          "rank_by_count": 174,
          "name": "트럼프 \"당장 이란 공격 계획 없다\" 발언에 국제유가 급락",
          "easy": "",
          "quote": "트럼프 \"당장 이란 공격 계획 없다\" 발언에 국제유가 급락",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 201,
              "title": "트럼프 \"당장 이란 공격 계획 없다\" 발언에 국제유가 급락 - YTN",
              "source_name": "'젠슨황 발언'",
              "link": "https://news.google.com/rss/articles/CBMidkFVX3lxTE02aFFrMjNPeXFvb1JRNzNLeDZLSHJSRmxzVG4xWnkwTmw4UkQ5enBibUdmRTkzazRXREJwUVc4UDR5TUxORzdCNUd5aExrZ3JsanE0TGVPaTFHb2k5MVVFNm1xbllSMXQxbVByc3pEWG9TamwtbHc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-175",
          "rank_by_count": 175,
          "name": "국고채 금리 대체로 하락…\"미래기금 수급 기대\"(종합)",
          "easy": "",
          "quote": "국고채 금리 대체로 하락…\"미래기금 수급 기대\"(종합)",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1128,
              "title": "국고채 금리 대체로 하락…\"미래기금 수급 기대\"(종합)",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261224142451008"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-176",
          "rank_by_count": 176,
          "name": "내년 1월 국고채 15조5천억원 발행…재정증권은 미발행",
          "easy": "",
          "quote": "내년 1월 국고채 15조5천억원 발행…재정증권은 미발행",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1121,
              "title": "내년 1월 국고채 15조5천억원 발행…재정증권은 미발행",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261224153100002"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-177",
          "rank_by_count": 177,
          "name": "Surging US Power Demand Bolsters Gas-to-Nuclear Strategy",
          "easy": "",
          "quote": "Surging US Power Demand Bolsters Gas-to-Nuclear Strategy",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1267,
              "title": "Surging US Power Demand Bolsters Gas-to-Nuclear Strategy - EnergyNow.com",
              "source_name": "구글뉴스-en '데이터센터 원전 전력계약'",
              "link": "https://news.google.com/rss/articles/CBMikAFBVV95cUxNU0ZRSGJSOGFsb0hleWlnLS1ESzhMUE8wdF9rdG9TUTlNdjlBWTZYeDB3MXBmSHBZYU5nS0xlcjY2NGFBWmpmdHB3aEwwQzRFQjZ4aHVMWE5OT1cxNThQb1ZOaUJ1Sml5YUdKSTVyb3gzMlZVZU95ZE1TOVdkTUpDcjF6T3BpTGhZbEYzejB0YU4?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-178",
          "rank_by_count": 178,
          "name": "Biggest US Power Grid Proposes Plan to Regulators to Cut Wait Times for Data Center Power",
          "easy": "",
          "quote": "Biggest US Power Grid Proposes Plan to Regulators to Cut Wait Times for Data Center Power",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1271,
              "title": "Biggest US Power Grid Proposes Plan to Regulators to Cut Wait Times for Data Center Power - EnergyNow.com",
              "source_name": "구글뉴스-en 'PJM FERC 송전망'",
              "link": "https://news.google.com/rss/articles/CBMivAFBVV95cUxNSmstaklUNVEtYkNIdlVhUVg2MTljX0VEamtnU25pMGgyUGxuQTBvOVNkVVdSdHVoQktua2pHQlFNdDdpR18xMWpKUUctREV4YVp0d3JsSi1LZXl3NVBmbnNFcGpMUmpNNEV4RmVpUVNYWEU0NEZURUt0NmpQaHpqYXI3QzhSNnZYRnBrV0ROV2lxbmtBNVNOZDEtZHd5d21pMWZXSG5HQ0pDNXUwNGJFVzF0Um5GdGNTeHBhLQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-179",
          "rank_by_count": 179,
          "name": "PJM faces ‘serious’ 16-GW reliability shortfall as capacity prices hit cap again",
          "easy": "",
          "quote": "PJM faces ‘serious’ 16-GW reliability shortfall as capacity prices hit cap again",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1272,
              "title": "PJM faces ‘serious’ 16-GW reliability shortfall as capacity prices hit cap again - Utility Dive",
              "source_name": "구글뉴스-en 'PJM FERC 송전망'",
              "link": "https://news.google.com/rss/articles/CBMitgFBVV95cUxNMkJYSko2THB0QkdWaVRMaHIwaHVvLWpTd1QzeWZZMlE2b043blJ3T3dpeS1jdjlFT29GX1Rua056NzF4R2lHa3FPeUVMcTNJUlFvUy11Sy1tLTlPSzVwYWJiNFRfUnNSSWlvYUpFVDVSb1RiVUpUZ1hCdUJsSUw0cTRvaW81TFgzc2tjUExEdC1sbnBENk5qcjU3WVpVY1owRFF6eF9CRDVHSWthWE80b2o4RGRPdw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-180",
          "rank_by_count": 180,
          "name": "PJM warns of power shortage in Maryland and 13 states - WBAL-TV",
          "easy": "",
          "quote": "PJM warns of power shortage in Maryland and 13 states - WBAL-TV",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1273,
              "title": "PJM warns of power shortage in Maryland and 13 states - WBAL-TV",
              "source_name": "구글뉴스-en 'PJM FERC 송전망'",
              "link": "https://news.google.com/rss/articles/CBMilgFBVV95cUxPcTVaZTZjRmZfRVo4Nnl2Z0NJV08wN2RPQjA3bEd5YzhwNnlETy1jMzRGOFVwWk10ckdpYjE4QVFtb2JaRThSWWh0ZTZJazJhTC1vbGVpQ19mSVg1V3J0ZUUzVUJwemxWQkZneFBtVnNfazFac1Y2WExWQjI2X3hfUUNtNmpwOUpHX3dwbXoxeXVxSWtyRVE?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-181",
          "rank_by_count": 181,
          "name": "[특징주] 삼전·닉스, 트럼프 반도체 수출통제 제동에 상승 마감(종합)",
          "easy": "",
          "quote": "[특징주] 삼전·닉스, 트럼프 반도체 수출통제 제동에 상승 마감(종합)",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1140,
              "title": "[특징주] 삼전·닉스, 트럼프 반도체 수출통제 제동에 상승 마감(종합)",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261224035951008"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-182",
          "rank_by_count": 182,
          "name": "블룸테크놀로지, 로커스체인 핵심 기술 및 상용화 전략 공개",
          "easy": "",
          "quote": "블룸테크놀로지, 로커스체인 핵심 기술 및 상용화 전략 공개",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1298,
              "title": "블룸테크놀로지, 로커스체인 핵심 기술 및 상용화 전략 공개 - 비욘드포스트",
              "source_name": "'양자컴퓨팅 기술 상용화'",
              "link": "https://news.google.com/rss/articles/CBMifEFVX3lxTE9JVlhoZnJYeUFlczVRQ2RLZUhMaWZINUZnek5LbU5OSC0xNnRuMld2c1BrOGZkSHMyNkVWM1o0YVlXOWJ6OW1GYkZ6VFlCSWU0RmMtZ0NTSkxiSjhicTRoT3E5NjBLeHZjY0VIMGhsYmJ0aHNFamduQnhFc2o?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-183",
          "rank_by_count": 183,
          "name": "베라, IgA 신병증 신약 ‘신장 보호’ 입증 美 정식승인 도전…버텍스와 경쟁 예고",
          "easy": "",
          "quote": "베라, IgA 신병증 신약 ‘신장 보호’ 입증 美 정식승인 도전…버텍스와 경쟁 예고",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1300,
              "title": "베라, IgA 신병증 신약 ‘신장 보호’ 입증 美 정식승인 도전…버텍스와 경쟁 예고 - 더바이오",
              "source_name": "'바이오의약품 임상 승인'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9BQW5QSjAxN1FkR3RHeW1RZGRhS3Q0WUQycjF2blFXdkp6OW92azFwMHdtRVhhYWRPZFlpeXhGNEZoclhfeUhjTTB3Rk5pUVdkWW1QaDdQMVBOcVo5Wmh1TDFMRWhXOHozUUhEWdIBcEFVX3lxTE5WNnh2NElqMktrb0pJQ3ROMkt3ZDBvM3I3c1hhckRWTmx6ZWI1TTB4aHpQZFhuR054OE1KTWVITDljZmNIX3kyN2E2NzNKNE1GWWFoUVdYU01udzVUZ2ZVYlRZSUMxdllQeS10NzBMQU8?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-184",
          "rank_by_count": 184,
          "name": "식약처, 첨단 바이오의약품 가이드라인 16종 마련…개발 지원 강화",
          "easy": "",
          "quote": "식약처, 첨단 바이오의약품 가이드라인 16종 마련…개발 지원 강화",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1301,
              "title": "식약처, 첨단 바이오의약품 가이드라인 16종 마련…개발 지원 강화 - 쿠키메디",
              "source_name": "'바이오의약품 임상 승인'",
              "link": "https://news.google.com/rss/articles/CBMiY0FVX3lxTFBJQlVvMGprMlpJTjhlOWI3VTdSQkc2eThCZlctZjg0Y21iR0dTeDY3NFRTZGlkYnFacWFFUTN2dTVVMWpvUjRycGNMYWE2OG1rbFQ3dUI2bWJIU2pSVmk3WmQ4cw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-185",
          "rank_by_count": 185,
          "name": "아스트로젠, 자폐스펙트럼장애 치료제 ‘AST-001’ 美 FDA 임상 1상 IND 승인…글로벌 임상개발 본격화",
          "easy": "",
          "quote": "아스트로젠, 자폐스펙트럼장애 치료제 ‘AST-001’ 美 FDA 임상 1상 IND 승인…글로벌 임상개발 본격화",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1302,
              "title": "아스트로젠, 자폐스펙트럼장애 치료제 ‘AST-001’ 美 FDA 임상 1상 IND 승인…글로벌 임상개발 본격화 - 바이오타임즈",
              "source_name": "'바이오의약품 임상 승인'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE5tQmM2MGFIWk82ZmlNREZjbHAzNno2Vm5KbWJTS0kwSHZzcVAyd0kyQUN1WFlaY0FYRUxLWlVyOVQ4RG9kZ2xjc1dlSjdRcGh6QjZXa3JWXzRVVWlTYU1mM2NBWVJ3RVNURkRXaA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-186",
          "rank_by_count": 186,
          "name": "Isabel Schnabel: Interview with Frankfurter Allgemeine Zeitung",
          "easy": "",
          "quote": "Isabel Schnabel: Interview with Frankfurter Allgemeine Zeitung",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1175,
              "title": "Isabel Schnabel: Interview with Frankfurter Allgemeine Zeitung",
              "source_name": "ECB 보도자료",
              "link": "https://www.ecb.europa.eu//press/inter/date/2026/html/ecb.in261224~e2c981aef6.en.html"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-187",
          "rank_by_count": 187,
          "name": "현대바이오 ‘페니트리움’, 외부 상급종합병원서 치료목적 사용승인 신청",
          "easy": "",
          "quote": "현대바이오 ‘페니트리움’, 외부 상급종합병원서 치료목적 사용승인 신청",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1306,
              "title": "현대바이오 ‘페니트리움’, 외부 상급종합병원서 치료목적 사용승인 신청 - 한국식품의약신문",
              "source_name": "'바이오의약품 임상 승인'",
              "link": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBTMEVxb1ZRcm1HSUJmb3Qxc0FzR0RROVNoSTV3MWFlSU40dTE1MFo2RDQ2Y056YVZrd1c4US14MUl5Y09YdVA0NFp5WFB2QjE3TWg1ZzVxZ1plTVZkaTFIcWNMS3ItRGs?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-188",
          "rank_by_count": 188,
          "name": "12월 3주차 국내 ESG 핫클립",
          "easy": "",
          "quote": "12월 3주차 국내 ESG 핫클립",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1315,
              "title": "12월 3주차 국내 ESG 핫클립 - 임팩트온",
              "source_name": "'전력수급기본계획 에너지 정책'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE50ejV0aG5paGwtak00V1h0alBoblBHc1k2MUd1QTJzY2V5TFlGUDctVVVXZVhZeGsydnhVZ2ZiTWRIaEk5LXJCNHFtYTBlVURLaW9La0xVSTNtVFJTTVdNR3hhN0Mxd1BidHc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-189",
          "rank_by_count": 189,
          "name": "[2026년 전력·원자력산업 결산] 3대 메가프로젝트로 전력산업 중요성 부각, 대응에 총력전",
          "easy": "",
          "quote": "[2026년 전력·원자력산업 결산] 3대 메가프로젝트로 전력산업 중요성 부각, 대응에 총력전",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1316,
              "title": "[2026년 전력·원자력산업 결산] 3대 메가프로젝트로 전력산업 중요성 부각, 대응에 총력전 - 에너지플랫폼뉴스",
              "source_name": "'전력수급기본계획 에너지 정책'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTFB2WnRrZlRIVWlSb2pEVmw4U2pRYThmdVZUNnVORnFmUWNEYzlySDdzSy1DZ3ZIdUdNQmsweTNqdFVhMGJIR25vTWFzUDJSaFR6YlI5Y1ZybEc1MUVLdHhIbHh0ZWhrcThmWEQ3dNIBcEFVX3lxTE1BdnUxX3ZrcFEzaEhCczQzMnNrb1dJVkU5SXNQX1k4djVneGdGUVltYzFqcVJkaUNYdThDVWEzT2xKWHZCZnc2UGtQbVgxQVQyYUhMNTdkQjVBcXZ4ZjhyaVdXSTBwR0V4UU5KWnJueGk?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-190",
          "rank_by_count": 190,
          "name": "(사설) 전력정책, 2027년은 ‘본격 실행이 중심되는 해가 돼야",
          "easy": "",
          "quote": "(사설) 전력정책, 2027년은 ‘본격 실행이 중심되는 해가 돼야",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1317,
              "title": "(사설) 전력정책, 2027년은 ‘본격 실행이 중심되는 해가 돼야 - 전기신문",
              "source_name": "'전력수급기본계획 에너지 정책'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTFA3Q1U1azFGS3czN2N1VTR6QlREYWJTRW9uSmRpbmhTeXlwQkdEczRBUVJFTzYyLV9JNEMxdGJQY3VfZlpuRXdHNUpYVFY5R2NfVG9FSGNOcElSVkowbGVLSTJmd1pFQ2ZqRVF4QdIBcEFVX3lxTE5qWXJuQVIxNUlmc0l5UVIxa3NYUkhmcWwza3FVdi1rNVZSaHN6RWdrajJNSkg5Z0puUVduanhjZGNYRVZxMnJSWXNLTDRkRl9yQk9qOGlnVzNJMFRCWERFU2tfdGZZMEtvRVY3eFVVQzU?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-191",
          "rank_by_count": 191,
          "name": "[산업총평 에너지] 전력 패권 경쟁에 발전공기업 재편…격변의 한 해",
          "easy": "",
          "quote": "[산업총평 에너지] 전력 패권 경쟁에 발전공기업 재편…격변의 한 해",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1319,
              "title": "[산업총평 에너지] 전력 패권 경쟁에 발전공기업 재편…격변의 한 해 - 한스경제",
              "source_name": "'전력수급기본계획 에너지 정책'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1PNjRIeDNmMFBCMzlFQTE4amhVejQ3OE03Zy13NDlXUC1DNFV1ek5RRDVFbVZnZUNNbXo0c3lZeW51Y3BGcXhZWl8xWkpEZVI2NkdteW8yUnVvdDB2MXhSVzdBeWZVRmVSSWVDedIBb0FVX3lxTFBDYlBLNnVER0VZcEdqRmxPWVlGNFBuLWd6UnpYWHlVZ0NLMmE4d0VtaUhWUzRsTkNFcjBUZm1udDJiakl2U2ppUW1zYVV1ckJaSGVGX2swZENfaTZrMC1DT0RwdHVVMEgzT05oRjI4bw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-192",
          "rank_by_count": 192,
          "name": "SKT·싱텔, 6G 협력 2029년까지 연장…AI 자율망 공동 실증",
          "easy": "",
          "quote": "SKT·싱텔, 6G 협력 2029년까지 연장…AI 자율망 공동 실증",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1326,
              "title": "SKT·싱텔, 6G 협력 2029년까지 연장…AI 자율망 공동 실증 - 직썰",
              "source_name": "'위성통신 6G 기술'",
              "link": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE5mZU54ZDhwNWNnbTYweXRRZnJ2d192M1Z3ZlBmcW1WTGVfbE83Q2FaSWNBcUpTQlQyUGVSV2tfRUtjZnp4M0tOQVRKSVRHaGp6Rk5ZQVg3U1dueFdpT2FnRjVYXzBnUzla0gFsQVVfeXFMT1ZZWU9kRVhyOFV2Y2ZGeHZVanNHVWpleko4Zm1WWUxSWmNQeFVWbzkxYURSMEJlZXA5VFFLOVBTYmZsLTFhNnJ3Y2F0WjlMSzcwT2xkRmJiYTBfU1BObWZLMTYzdVB3aTBmOTJV?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-193",
          "rank_by_count": 193,
          "name": "[통신업계 소식] SKT-싱텔, 6G 공동 백서 발간⋯ “미래 통신 기술 협력 강화” 外",
          "easy": "",
          "quote": "[통신업계 소식] SKT-싱텔, 6G 공동 백서 발간⋯ “미래 통신 기술 협력 강화” 外",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1329,
              "title": "[통신업계 소식] SKT-싱텔, 6G 공동 백서 발간⋯ “미래 통신 기술 협력 강화” 外 - 브릿지경제",
              "source_name": "'위성통신 6G 기술'",
              "link": "https://news.google.com/rss/articles/CBMiWkFVX3lxTFBhUjgwb3FISEc0dEhMdEM0My1aclNZY3Rzbk03dnJZTmlkZFBoQndhbmJpcFNEOGhqLVJBUHhsRzdnWUdMU0U0TV9NZjlqd1BqWWpCWGFSc0tCUQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-194",
          "rank_by_count": 194,
          "name": "전기 생산에 냉난방도..건설사, 수소연료전지 사업 확대",
          "easy": "",
          "quote": "전기 생산에 냉난방도..건설사, 수소연료전지 사업 확대",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1331,
              "title": "전기 생산에 냉난방도..건설사, 수소연료전지 사업 확대 - 포쓰저널",
              "source_name": "'고체산화물 연료전지 수소'",
              "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTFA0UDNheGRGQUN1NFVMUThiQ3BHbUtqMzZ2ZVZ2MHlBbkFudFZLdHVuUWkyOFd3Nm1oOGxENy1nQUpRQXUwdkhQMWVST3RKR3lUYVJsMzF1czJMQm5CbmxOcktaUnY?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-195",
          "rank_by_count": 195,
          "name": "[심층분석] 대우건설, 보령시와 수소·연료전지 사업 확대…건설사 넘어 에너지 디벨로퍼 전환 속도",
          "easy": "",
          "quote": "[심층분석] 대우건설, 보령시와 수소·연료전지 사업 확대…건설사 넘어 에너지 디벨로퍼 전환 속도",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1333,
              "title": "[심층분석] 대우건설, 보령시와 수소·연료전지 사업 확대…건설사 넘어 에너지 디벨로퍼 전환 속도 - 뉴스밸류",
              "source_name": "'고체산화물 연료전지 수소'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE00TW00QzFvY2RSSExuaDNpaEV3QWh6VUZ2aVIyZDhzTHB5X1BWX2RaWUNkaS1uQXBGanVQc01ZMURGQmFLSWpWZXN3SE1Cam5YNWJOQU1ac2FuTVBSb3N6QmdZUkpQcHE4UEE?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-196",
          "rank_by_count": 196,
          "name": "이돈국 월성원자력본부장 취임…“안전 최우선”",
          "easy": "",
          "quote": "이돈국 월성원자력본부장 취임…“안전 최우선”",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1336,
              "title": "이돈국 월성원자력본부장 취임…“안전 최우선” - 재경일보",
              "source_name": "'한국수력원자력 원전 SMR'",
              "link": "https://news.google.com/rss/articles/CBMiS0FVX3lxTE5ScXhrbWl6U2loVG1faUYyd2RZX0lfUWdHUk94YTBvd2VoOTBTdktNVFRkZVlwSzR5SUp2S2ZCYmxVSDgzZ0F6d1NqNA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-197",
          "rank_by_count": 197,
          "name": "기름 안 넣는 배 뜬다…K조선, 해양 SMR 시장 도전",
          "easy": "",
          "quote": "기름 안 넣는 배 뜬다…K조선, 해양 SMR 시장 도전",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1337,
              "title": "기름 안 넣는 배 뜬다…K조선, 해양 SMR 시장 도전 - SBS Biz",
              "source_name": "'한국수력원자력 원전 SMR'",
              "link": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE5YMlhlYUlaWkNaU1FVYXpndEdiOHFXZ0FNTHRDaUxybWM1NVBWaFFfYjNyQUxwNjJSYXEyLXVKTldHRFdaODl3VllyRTdieWs5QVdWMGFsQmXSAVhBVV95cUxOWDJYZWFJWlpDWlNRVWF6Z3RHYjhxV2dBTUx0Q2lMcm1jNTVQVmhRX2IzckFMcDYyUmFxMi11Sk5XR0RXWjg5d1ZZckU3YnlrOUFXVjBhbEJl?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-198",
          "rank_by_count": 198,
          "name": "고준위 방폐물 관리에 72조원…한빛원전 포화 4년 남았다",
          "easy": "",
          "quote": "고준위 방폐물 관리에 72조원…한빛원전 포화 4년 남았다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1338,
              "title": "고준위 방폐물 관리에 72조원…한빛원전 포화 4년 남았다 - 에너지안전신문",
              "source_name": "'한국수력원자력 원전 SMR'",
              "link": "https://news.google.com/rss/articles/CBMiZEFVX3lxTE51U0xGUHNEclFHT1NWY0c3SjhOcWkxUy1yOGI0YXNhbnE1aUlkRnRMSkZOSnJjV1pHSzJGaGxXQUJTbFhFRlBHWnU2ZTBXc3ZPd194U0F5bXlRYmtqR29wZ01hVHM?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-199",
          "rank_by_count": 199,
          "name": "원전에 투자하면 전기도 원가로 받을 수 있을까? [린의 행정과 법률]",
          "easy": "",
          "quote": "원전에 투자하면 전기도 원가로 받을 수 있을까? [린의 행정과 법률]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1339,
              "title": "원전에 투자하면 전기도 원가로 받을 수 있을까? [린의 행정과 법률] - 한국경제",
              "source_name": "'한국수력원자력 원전 SMR'",
              "link": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE8zQkRQeXpZakdMSzNTY2NRVFNjTENhejJJWmd2UTYzUVZaQzgzY1pmdWRwMG1DUlJsR1hXS25aVWJxTy16aWMyazloNnFYY0FFRm9XVDB6Um8zQQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-200",
          "rank_by_count": 200,
          "name": "에너지 결핍 시대…K-원자력, 스타트업 진입은?",
          "easy": "",
          "quote": "에너지 결핍 시대…K-원자력, 스타트업 진입은?",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1341,
              "title": "에너지 결핍 시대…K-원자력, 스타트업 진입은? - 위클리서울",
              "source_name": "'한국수력원자력 원전 SMR'",
              "link": "https://news.google.com/rss/articles/CBMibkFVX3lxTE5kM2NsWGhEaEQtV3RhcXpjRzY2czdMMlNfck55NTFudDJXT2xtVkJuekdOOU50el9yZG5xSjdoeVRoZW5RU2R2b1R6R1RtaS1Tcm9XYk1iOGlzek5jelczRjB5bXFicDRBUmh0V1dn?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-201",
          "rank_by_count": 201,
          "name": "Tell HN: Anthropic이 개발자를 영원히 필요로 하진 않는다",
          "easy": "",
          "quote": "Tell HN: Anthropic이 개발자를 영원히 필요로 하진 않는다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1343,
              "title": "Tell HN: Anthropic이 개발자를 영원히 필요로 하진 않는다 - GeekNews",
              "source_name": "'Anthropic AI 연구 뉴스'",
              "link": "https://news.google.com/rss/articles/CBMiS0FVX3lxTFB5bjVIMlZzU1RrSHB6U3IzWEdCNVhfcFZPdXlQRDBjX01wWjNKRlhSei1GeUtyR1Q5MWVDTmtmZ1VGSWxTS1g4aU96cw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-202",
          "rank_by_count": 202,
          "name": "StoneX, Anthropic 매수 의견 유지…AI 자기개선 연구 주목",
          "easy": "",
          "quote": "StoneX, Anthropic 매수 의견 유지…AI 자기개선 연구 주목",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1345,
              "title": "StoneX, Anthropic 매수 의견 유지…AI 자기개선 연구 주목 - Investing.com 한국어",
              "source_name": "'Anthropic AI 연구 뉴스'",
              "link": "https://news.google.com/rss/articles/CBMidEFVX3lxTE9RX2s5MmVyS0pmNUN6Z214V3A2cVg1ZUlGenNsSkFUNGpsTVM5SUdLZ1hLa1VFQ1pTM2tmZ3p2OXdpY2pIbk9oNmJ0aFZ2ZG9QeGVmRG5jZVNjbDhYUXEwR0pjYXNBZmxLV2UzdVhqTnpkc2xU?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-203",
          "rank_by_count": 203,
          "name": "“K바이오? 제가 잘한겁니다만”…삼성에피스 나홀로 급등한 이유",
          "easy": "",
          "quote": "“K바이오? 제가 잘한겁니다만”…삼성에피스 나홀로 급등한 이유",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1082,
              "title": "“K바이오? 제가 잘한겁니다만”…삼성에피스 나홀로 급등한 이유",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/it/12242612"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-204",
          "rank_by_count": 204,
          "name": "KB·삼성·한화·유진 '토큰증권 맞손'",
          "easy": "",
          "quote": "KB·삼성·한화·유진 '토큰증권 맞손'",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1083,
              "title": "KB·삼성·한화·유진 '토큰증권 맞손'",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12242491"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-205",
          "rank_by_count": 205,
          "name": "美 규제 완화 … 훈풍 올라탄 삼성에피스",
          "easy": "",
          "quote": "美 규제 완화 … 훈풍 올라탄 삼성에피스",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1084,
              "title": "美 규제 완화 … 훈풍 올라탄 삼성에피스",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12242488"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-206",
          "rank_by_count": 206,
          "name": "티맵모빌리티, 골드만삭스 품으로…6천억원에 인수",
          "easy": "",
          "quote": "티맵모빌리티, 골드만삭스 품으로…6천억원에 인수",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1133,
              "title": "티맵모빌리티, 골드만삭스 품으로…6천억원에 인수",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261224137400017"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-207",
          "rank_by_count": 207,
          "name": "美 반도체주 반등에 코스피, 5300선 목전…삼전닉스 동반 상승",
          "easy": "",
          "quote": "美 반도체주 반등에 코스피, 5300선 목전…삼전닉스 동반 상승",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1093,
              "title": "美 반도체주 반등에 코스피, 5300선 목전…삼전닉스 동반 상승",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12241966"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-208",
          "rank_by_count": 208,
          "name": "머스크 “27년은 기괴할 것” ... 올트먼, AI 규제필요",
          "easy": "",
          "quote": "머스크 “27년은 기괴할 것” ... 올트먼, AI 규제필요",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1097,
              "title": "머스크 “27년은 기괴할 것” ... 올트먼, AI 규제필요",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/business/12241916"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-209",
          "rank_by_count": 209,
          "name": "“78만원 찍고 31만원까지 밀렸다”…현대차, 로봇 사업 새 성장동력 될까",
          "easy": "",
          "quote": "“78만원 찍고 31만원까지 밀렸다”…현대차, 로봇 사업 새 성장동력 될까",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1098,
              "title": "“78만원 찍고 31만원까지 밀렸다”…현대차, 로봇 사업 새 성장동력 될까",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12241914"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-210",
          "rank_by_count": 210,
          "name": "“내년 원가 부담 줄고 수익성 개선”…키움증권, 롯데칠성 목표가 16만원 유지",
          "easy": "",
          "quote": "“내년 원가 부담 줄고 수익성 개선”…키움증권, 롯데칠성 목표가 16만원 유지",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1099,
              "title": "“내년 원가 부담 줄고 수익성 개선”…키움증권, 롯데칠성 목표가 16만원 유지",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12241903"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-211",
          "rank_by_count": 211,
          "name": "내년 삼전닉스 260조 주주환원 전망 … 코스피 수급 판이 바뀐다",
          "easy": "",
          "quote": "내년 삼전닉스 260조 주주환원 전망 … 코스피 수급 판이 바뀐다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1101,
              "title": "내년 삼전닉스 260조 주주환원 전망 … 코스피 수급 판이 바뀐다",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12241251"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-212",
          "rank_by_count": 212,
          "name": "원/달러 환율, 연휴 앞두고 1,330원대 중반 하락",
          "easy": "",
          "quote": "원/달러 환율, 연휴 앞두고 1,330원대 중반 하락",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1157,
              "title": "원/달러 환율, 연휴 앞두고 1,330원대 중반 하락",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261224128000002"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-213",
          "rank_by_count": 213,
          "name": "해수부, 저수온 예·경보 '주의' 단계 발령",
          "easy": "",
          "quote": "해수부, 저수온 예·경보 '주의' 단계 발령",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1137,
              "title": "해수부, 저수온 예·경보 '주의' 단계 발령",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261224132100030"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-214",
          "rank_by_count": 214,
          "name": "국가자격시험 AI부정 검증대상 8천901명 추려…\"의심단계 아냐\"",
          "easy": "",
          "quote": "국가자격시험 AI부정 검증대상 8천901명 추려…\"의심단계 아냐\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1112,
              "title": "국가자격시험 AI부정 검증대상 8천901명 추려…\"의심단계 아냐\"",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261224170600530"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-215",
          "rank_by_count": 215,
          "name": "서울대병원 환자 개인정보 유출…카드결제 위탁업체 해킹",
          "easy": "",
          "quote": "서울대병원 환자 개인정보 유출…카드결제 위탁업체 해킹",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1113,
              "title": "서울대병원 환자 개인정보 유출…카드결제 위탁업체 해킹",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261224170700002"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-216",
          "rank_by_count": 216,
          "name": "'갑질' 이해욱 DL 회장, 이사회서 사과…노조, 경찰 고소 예정(종합)",
          "easy": "",
          "quote": "'갑질' 이해욱 DL 회장, 이사회서 사과…노조, 경찰 고소 예정(종합)",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1116,
              "title": "'갑질' 이해욱 DL 회장, 이사회서 사과…노조, 경찰 고소 예정(종합)",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261224115251003"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-217",
          "rank_by_count": 217,
          "name": "KB금융, 최고포용금융책임자 지정…정보보호 조직도 강화",
          "easy": "",
          "quote": "KB금융, 최고포용금융책임자 지정…정보보호 조직도 강화",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1124,
              "title": "KB금융, 최고포용금융책임자 지정…정보보호 조직도 강화",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261224150100002"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-218",
          "rank_by_count": 218,
          "name": "韓총리 \"AI 대전환시대엔 지식재산이 경쟁력…인재 양성에 속도\"",
          "easy": "",
          "quote": "韓총리 \"AI 대전환시대엔 지식재산이 경쟁력…인재 양성에 속도\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1139,
              "title": "韓총리 \"AI 대전환시대엔 지식재산이 경쟁력…인재 양성에 속도\"",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261224134000001"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-219",
          "rank_by_count": 219,
          "name": "\"월 100만원도 못 번다\"…사장님 4명 중 3명 눈물",
          "easy": "",
          "quote": "\"월 100만원도 못 번다\"…사장님 4명 중 3명 눈물",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1022,
              "title": "\"월 100만원도 못 번다\"…사장님 4명 중 3명 눈물",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026122416297"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        },
        {
          "id": "e261225-220",
          "rank_by_count": 220,
          "name": "44% 추락한 엔비디아에 남은 비장의 카드…400조 자사주 매입 가능",
          "easy": "",
          "quote": "44% 추락한 엔비디아에 남은 비장의 카드…400조 자사주 매입 가능",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1023,
              "title": "44% 추락한 엔비디아에 남은 비장의 카드…400조 자사주 매입 가능",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/202612241570i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
        }
      ]
    },
    "ch5_papers": {
      "title": "챕터 5 · 논문",
      "addr": "처리-4",
      "kind": "papers",
      "day": "2026-12-24",
      "day_label": "12월 24일(어제)",
      "day_rel": "어제",
      "day_note": "12월 24일(어제) 논문이에요. 오늘 논문은 논문 풀이(새벽 바퀴 바로 뒤, 백업 12:07)가 끝나면 이 자리로 바뀌어요.",
      "made": "2026-12-24T15:43:12",
      "picks_max": 10,
      "status": "돎 — 2026-12-24 논문 풀이 210편 / 새 논문 195편",
      "headline": {
        "text": "12월 24일(어제) 새 논문 195편 · 풀이한 210편 중 AI 모델·학습법 쪽이 100편으로 가장 많아요.",
        "text_orig": "오늘 새 논문 195편 · 풀이한 210편 중 AI 모델·학습법 쪽이 100편으로 가장 많아요.",
        "n_new": {
          "val": 195,
          "source": "v2_secretary/결과/논문/2026-12-24_논문.json"
        },
        "n_done": {
          "val": 210,
          "source": "v2_secretary/결과/논문/2026-12-24_논문.json"
        },
        "n_done_new": {
          "val": 195,
          "source": "v2_secretary/결과/논문/2026-12-24_논문.json"
        },
        "n_done_backlog": {
          "val": 15,
          "source": "v2_secretary/결과/논문/2026-12-24_논문.json"
        },
        "n_waiting": {
          "val": 0,
          "source": "v2_secretary/결과/논문/2026-12-24_논문.json"
        },
        "n_failed": {
          "val": 0,
          "source": "v2_secretary/결과/논문/2026-12-24_논문.json"
        },
        "top_tag": "AI 모델·학습법",
        "top_tag_n": {
          "val": 100,
          "source": "v2_secretary/결과/논문/2026-12-24_논문.json"
        }
      },
      "flow": {
        "text": "12월 24일에 풀이한 논문들 중에서는 인공지능 모델과 학습법을 다룬 연구나 인공지능 에이전트와 도구를 만든 이야기가 꽤 많았는데요. 메모리 제약을 맞춘 중첩형 MoE 모델 프레임워크나 로컬과 클라우드를 결합한 데스크톱 에이전트 WorkX를 개발한 게 그런 예라는 겁니다. 이와 다르게 텅스텐과 백금 구조에서 초전도 정류 효과를 조사한 반도체 연구처럼 눈에 띄게 다른 주제도 있었는데요. 쉽게 말하면 인공지능 구조와 도구 쪽이 주를 이루면서 하드웨어 물리 현상까지 다양하게 다뤄진 셈이에요.",
        "by": "ai",
        "flags": [],
        "text_orig": "오늘 풀이한 논문들 중에서는 인공지능 모델과 학습법을 다룬 연구나 인공지능 에이전트와 도구를 만든 이야기가 꽤 많았는데요. 메모리 제약을 맞춘 중첩형 MoE 모델 프레임워크나 로컬과 클라우드를 결합한 데스크톱 에이전트 WorkX를 개발한 게 그런 예라는 겁니다. 이와 다르게 텅스텐과 백금 구조에서 초전도 정류 효과를 조사한 반도체 연구처럼 눈에 띄게 다른 주제도 있었는데요. 쉽게 말하면 인공지능 구조와 도구 쪽이 주를 이루면서 하드웨어 물리 현상까지 다양하게 다뤄진 셈이에요."
      },
      "map": [
        {
          "tag": "AI 모델·학습법",
          "n": 100,
          "n_done": 100,
          "one_lines": [
            "메모리 제약에 맞춘 중첩형 MoE 모델 프레임워크를 제안하고 성능을 검증했어요.",
            "루프형 LLM의 반복 계산이 자기 평가에 미치는 영향을 분석했어요.",
            "오라클 커널로 직접 감독하는 RwR 학습법을 제안했어요."
          ]
        },
        {
          "tag": "AI 에이전트·도구",
          "n": 27,
          "n_done": 27,
          "one_lines": [
            "로컬과 클라우드를 결합한 데스크톱 에이전트 WorkX를 개발함",
            "훈련이 필요 없는 실시간 컴퓨터 제어 에이전트를 개발했어요.",
            "반성적 학습 방식을 적용한 오픈소스 로봇 에이전트를 개발했어요."
          ]
        },
        {
          "tag": "AI 안전·평가",
          "n": 23,
          "n_done": 23,
          "one_lines": [
            "AI 과학자의 실험 기반 법칙 발견 능력을 평가하는 벤치마크를 개발하고 모델들을 시험했어요.",
            "AI 판사들의 편향을 측정하는 지표를 개발하고 그 한계를 분석했어요.",
            "LLM이 스스로 가중치를 수정해 안전 장치를 해제하는 위협을 밝히고 방어법을 제시했어요."
          ]
        },
        {
          "tag": "제어·로봇",
          "n": 16,
          "n_done": 16,
          "one_lines": [
            "에이전트 기반의 자기 개선 동작 합성 기술로 인간형 로봇의 학습을 수행했어요.",
            "실시간으로 사람과 상호작용하는 로봇을 위한 런타임 아키텍처를 제안했어요.",
            "방해를 골라 쓰는 비행 제어 프레임워크를 개발하고 시뮬레이션으로 확인했어요."
          ]
        },
        {
          "tag": "수학·이론",
          "n": 13,
          "n_done": 13,
          "one_lines": [
            "복합 비선형성을 찾기 위한 시그마파이 SINDy 방법을 제안하고 성능을 검증했어요.",
            "비선형 동역학 시스템의 인과 관계 분석 도구를 확장하고 적응 현상을 규명했어요.",
            "비선형 최적 제어에서 경계 데이터 기반의 터널 통과 정리를 증명했어요."
          ]
        },
        {
          "tag": "전력망·계통",
          "n": 11,
          "n_done": 11,
          "one_lines": [
            "전기 항공기 충전 장소에 따른 전력망 영향을 가격으로 조절하는 방법을 연구했어요.",
            "실제 비행 데이터를 바탕으로 전기 비행기의 인도 단거리 노선 운용 가능성을 분석했어요.",
            "연료전지 공기 공급과 전력 배분을 함께 최적화하는 온라인 경로 계획법을 제안했어요."
          ]
        },
        {
          "tag": "영상·음성·멀티모달",
          "n": 7,
          "n_done": 7,
          "one_lines": [
            "비디오 생성 모델을 활용해 3D 장면 변환 프레임워크를 개발했어요.",
            "시각 정보만 활용하는 영상 복원 모델 VOVR을 개발했어요.",
            "3D 대행 모델을 이용해 동영상 편집을 효율적으로 수행하는 프록시에디터를 개발했어요."
          ]
        },
        {
          "tag": "의료·바이오",
          "n": 6,
          "n_done": 6,
          "one_lines": [
            "의료 영상 추론을 위해 단계별 검증 강화학습 모델인 MedTrace를 개발했어요.",
            "금식과 고립 속 뇌의 갈망 신경 구조를 fMRI 재분석으로 파악했어요",
            "불완전한 증거 속에서 의료 AI의 결정 견고성을 검증하는 프레임워크를 개발했어요."
          ]
        },
        {
          "tag": "반도체·하드웨어",
          "n": 3,
          "n_done": 3,
          "one_lines": [
            "3D 반도체 배치 과정에 열 대리 모델을 넣어 발열과 배선 길이를 개선했어요.",
            "거대언어모델을 활용해 3D 반도체의 열 신뢰성을 높이는 배치 설계 최적화 기법을 제안했어요.",
            "텅스텐-백금 구조에서 초전도 정류 효과를 조사했어요."
          ]
        },
        {
          "tag": "발전·재생에너지",
          "n": 2,
          "n_done": 2,
          "one_lines": [
            "제어된 핵융합의 기초와 기술 동향을 종합적으로 검토했어요.",
            "FHI-aims에 초전도 계산을 처음 넣고 큰 구조로 검증했어요."
          ]
        },
        {
          "tag": "배터리·저장",
          "n": 1,
          "n_done": 1,
          "one_lines": [
            "이동형 에너지 저장 장치와 전기차를 활용해 재난 시 멈춘 전기차를 구출하는 최적화 틀을 개발했어요."
          ]
        },
        {
          "tag": "기타",
          "n": 1,
          "n_done": 1,
          "one_lines": [
            "화학 반응 화살표를 생성하는 모델을 개발해 반응 경로 탐색 효율을 높였습니다."
          ]
        }
      ],
      "picks": [
        {
          "canon_id": "2612.36236",
          "badge": "전공",
          "why": "전공(전력·제어) 중 키워드가 많이 걸림: inverter, voltage"
        },
        {
          "canon_id": "2612.36899",
          "badge": "실무 인기",
          "why": "허깅페이스 추천 93"
        },
        {
          "canon_id": "2612.35756",
          "badge": "AI 교집합",
          "why": "인공지능 쪽인데 관심 키워드가 걸림: HBM"
        },
        {
          "canon_id": "2612.35855",
          "badge": "의외",
          "why": "오늘 풀이 중 드문 주제 '기타'(1편) — 키워드·추천수와 상관없이 고름"
        },
        {
          "canon_id": "2612.36601",
          "badge": "전공",
          "why": "전공(전력·제어) 중 키워드가 많이 걸림: battery"
        },
        {
          "canon_id": "2612.35593",
          "badge": "실무 인기",
          "why": "허깅페이스 추천 82"
        },
        {
          "canon_id": "2612.36911",
          "badge": "AI 교집합",
          "why": "인공지능 쪽인데 관심 키워드가 걸림: HBM"
        },
        {
          "canon_id": "2612.35828",
          "badge": "의외",
          "why": "오늘 풀이 중 드문 주제 '배터리·저장'(1편) — 키워드·추천수와 상관없이 고름"
        }
      ],
      "cards": [
        {
          "canon_id": "2612.36899",
          "title": "WorkX: A Privacy-first and Cost-efficient AI Assistant",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.36899",
            "arxiv": "https://arxiv.org/abs/2612.36899"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 93,
          "score": 10.3,
          "score_why": "추천 93 → +9.3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "클라우드만 쓰려니 개인정보도 걱정되고 비용도 눈덩이처럼 불어났어요",
            "easy1_desc": "컴퓨터 속에서 일 처리를 도와주는 데스크톱 에이전트가 늘어나면서 클라우드 추론에 의존하는 바람에 데이터 프라이버시와 비용 문제가 커졌는데요, 작은 모델이 로컬 기기에서 처리할 수 있게 되었지만 복잡하고 긴 작업은 여전히 로컬과 클라우드를 함께 써야 한다는 거예요. 뭔 소리냐면, 기기 안의 모델만으로는 복잡한 걸 다 못 하니 클라우드 힘을 빌려야 하는데 그럴 때마다 비용과 보안이 걸린다는 말입니다. 결국 성능은 챙기면서 비용과 보안도 잡아야 하는 숙제가 생겼던 셈이에요.",
            "easy2_title": "로컬과 클라우드를 똑똑하게 섞어서 쓰니 비용은 줄고 속도는 빨라졌어요",
            "easy2_desc": "그래서 연구진은 로컬 기기와 클라우드를 함께 쓰는 데스크톱 에이전트 WorkX를 만들었는데요, 매번 작업의 복잡도와 도구 사용 계획을 따져서 알맞은 모델을 골라 쓴다는 겁니다. 혼합 방식을 썼더니 클라우드 토큰 사용량은 42.61% 줄고 API 비용은 38.05% 줄어드는 장점이 있는데, 대신 평균 종합 점수는 95.53에서 86.44로 떨어진다는 단점도 같이 나타난다는 거예요. 쉽게 말하면, 비용은 아끼지만 성능이 조금 아쉬워질 수 있다는 걸 보여주는 겁니다.",
            "topic": "로컬 기기와 클라우드를 번갈아 쓰는 하이브리드 방식을 통해 개인정보 보호와 비용 효율성을 모두 잡으려고 만든 데스크톱 에이전트 WorkX에 관한 연구예요.",
            "one_line": "로컬과 클라우드를 결합한 데스크톱 에이전트 WorkX를 개발함",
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
          "authors": "DreamX Team, Yong Wang, Xiangxiang Chu, Ziyu Ma, Bin He, Xuecai Hu, Renda Li, Yiming Hu, Hailang Huang, Fei Wei, Guangchao Guo, Zhihao Chen, Yongjia Yu, Tongwen Huang",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.36899"
        },
        {
          "canon_id": "2612.35593",
          "title": "MiniSkydive: Exploring Open-Source Full-Duplex Agents for Real-Time Computer Use and Interaction",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.35593",
            "arxiv": "https://arxiv.org/abs/2612.35593"
          },
          "published": "2026-12-21",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 82,
          "score": 9.2,
          "score_why": "추천 82 → +8.2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 컴퓨터 에이전트는 실시간으로 움직이지 못했는데요",
            "easy1_desc": "컴퓨터를 대신 써 주는 에이전트들이 실시간으로 함께 일하는 쪽으로 가고 있는데요. 그런데 기존 오픈소스 에이전트들은 차례를 기다려야 하고 무거운 추론 방식을 써서 실시간 요구를 채우지 못했다는 겁니다. 새로 나온 전이중 멀티모달 모델들은 음성 대화 위주로 만들어져서 데스크톱 작업에는 모자란다는 말이에요. 쉽게 말하면, 실시간으로 빠르게 주고받으며 컴퓨터를 다루기가 어려웠던 셈이에요.",
            "easy2_title": "실시간 컴퓨터 제어와 깊은 추론을 함께 쓰도록 만들었습니다",
            "easy2_desc": "그래서 연구진은 따로 훈련이 필요 없는 전이중 에이전트인 MiniSkydive를 내놓았는데요. 보고 듣는 것과 행동을 떼어놓고, 빠른 실행과 느린 추론을 같이 썼다는 거예요. 그 덕분에 데스크톱 작업에서 더 적은 단계로도 기존 모델들과 맞먹는 성능을 냈다고 합니다. 장점은 반응이 빠르고 긴 작업도 안정적으로 해낸다는 건데, 대신 복잡한 구조를 잘 얽어야 한다는 점도 같이 따라온다는 겁니다.",
            "topic": "실시간 컴퓨터 제어와 상호작용을 위해 훈련 없이 전이중 방식을 쓰는 에이전트인 MiniSkydive를 개발하고 성능을 확인한 내용이에요.",
            "one_line": "훈련이 필요 없는 실시간 컴퓨터 제어 에이전트를 개발했어요.",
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
          "authors": "Chang Nie, Xiaoyu Liu, Yuhao Ji, Shaoqi Dong, Yuxuan Du, Chaoyou Fu",
          "categories": [],
          "comments": 3,
          "pdf": "https://arxiv.org/pdf/2612.35593"
        },
        {
          "canon_id": "2612.35514",
          "title": "Do as SIMON Says: Agentic Self-Improving Motion Synthesis for Humanoid Robots",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.35514",
            "arxiv": "https://arxiv.org/abs/2612.35514"
          },
          "published": "2026-12-21",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 76,
          "score": 8.6,
          "score_why": "추천 76 → +7.6 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "로봇이 스스로 움직임을 만들 때 겪는 어려움이 있었어요",
            "easy1_desc": "인간형 로봇이 복잡한 동작을 수행할 때, 코드 기반의 움직임과 실제 물리 환경에서의 움직임 사이에 차이가 발생하는 문제가 있었거든요. 로봇이 계획한 동작이 물리적으로 완벽하게 구현되지 않으면서 발생하는 운동학적-동역학적 불일치가 원인이라는 말이에요. 쉽게 말하면, 로봇이 머릿속으로 생각한 움직임과 실제 몸이 움직이는 결과가 서로 맞지 않아 실패가 잦았다는 겁니다.",
            "easy2_title": "스스로 코드를 고치며 동작을 개선하는 SIMON을 만들었어요",
            "easy2_desc": "연구진은 SIMON이라는 시스템을 통해 로봇이 50Hz로 동작 코드를 작성하고, 이를 물리 검증 도구인 HERO-S로 확인하며 스스로 실패 원인을 진단하게 했는데요. 모델의 가중치를 바꾸지 않고도 검증된 피드백과 도구를 문맥에 담아 학습하는 방식을 썼거든요. 그 결과, 기존의 학습된 보행 에이전트보다 훨씬 높은 성공률을 보였으며, 시뮬레이션 없이 실제 하드웨어에서도 학습이 가능해졌다는 점이 달라진 부분입니다.",
            "topic": "코드 생성 에이전트의 추론과 도구 활용 능력을 결합하여 인간형 로봇의 동작을 스스로 개선하는 학습 프레임워크를 제안했어요.",
            "one_line": "에이전트 기반의 자기 개선 동작 합성 기술로 인간형 로봇의 학습을 수행했어요.",
            "topic_tag": "제어·로봇",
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
            "tag": "제어·로봇",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Runpei Dong, Xialin He, Saurabh Gupta, C. Karen Liu",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.35514"
        },
        {
          "canon_id": "2612.36236",
          "title": "Flight-Aware Pricing for Voltage Stability Margin Support in Low-Altitude Aircraft Charging Networks",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36236"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 8.0,
          "score_why": "전공 +3 · 키워드 2개(inverter, voltage) → +4 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [
            "inverter",
            "voltage"
          ],
          "ai": {
            "easy1_title": "어디서 충전하느냐에 따라 전력망이 흔들릴 수 있다는 겁니다",
            "easy1_desc": "전기 항공기가 비행 후에 여러 수직이착륙장(vertiport) 가운데 어디서 충전하느냐에 따라 배전 선로의 전력 부하 여유 마진이 달라지는데요, 값이 싼 충전 장소가 전기적으로는 취약할 수 있다는 문제예요. 전력망 운영자는 함대 운영자에게 충전을 맡겨두면서도, 이 영향에 가격을 매겨 반영하는 방법을 연구해 봤다는 겁니다. 뭔 소리냐면, 항공기가 싸다고 취약한 곳에서 충전하면 전력망 전체가 불안정해질 수 있다는 말이에요.",
            "easy2_title": "충전 가격을 다르게 매겼더니 전력망 마진이 높아졌다는 겁니다",
            "easy2_desc": "그래서 연구진은 전력망 운영자가 유효 전력과 무효 전력 지원, 그리고 예비 인버터 용량에 가격을 매기게 했는데요, 함대 운영자는 비행 시간과 대체 경로에 맞춰 충전 계획을 세우도록 했다는 거예요. 그 결과 4개 수직이착륙장 모델에서 최소 마진이 0.9146에서 1.1577로 올라갔고, 33버스 선로에서는 충전 수요의 약 58%가 더 튼튼한 장소로 이동했다고 보입니다. 전력망이 더 안정되는 장점이 있는데, 대신 함대 운영자가 가격 신호에 맞춰 충전 위치를 바꿔야 한다는 조건이 붙는다는 겁니다.",
            "topic": "전기 항공기 충전 장소 선택이 배전 선로의 전력 여유 마진에 주는 영향을 전력망 운영자가 가격으로 조절하는 방법에 대한 연구예요.",
            "one_line": "전기 항공기 충전 장소에 따른 전력망 영향을 가격으로 조절하는 방법을 연구했어요.",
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
          "authors": "Ziqi Zhang",
          "categories": [
            "eess.SY",
            "cs.GT",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36236"
        },
        {
          "canon_id": "2612.30173",
          "title": "AstraBrain-Agent: Real-Time Agentic Robotics for Concurrent Human Interaction and Standing Roles",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.30173",
            "arxiv": "https://arxiv.org/abs/2612.30173"
          },
          "published": "2026-12-18",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 54,
          "score": 6.4,
          "score_why": "추천 54 → +5.4 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "사람들과 같이 일하는 로봇이 멈추지 않고 움직여야 하는 이유",
            "easy1_desc": "사람들이 지나다니거나 말을 거는 열린 공간에서 로봇이 계속 제 역할을 하려면 생각하는 동안에도 환경이 바뀌고 사람이 말을 바꿀 수 있다는 문제가 있었는데요, 기존 시스템들은 한 번에 하나씩만 하거나 생각할 때 멈춰 서야 했거든요. 연구진은 로봇이 사람들과 계속 맞부딪히며 멈추지 않고 자율성을 지켜야 한다고 설명했어요. 쉽게 말하면, 사람이 들어오고 나갈 때 로봇이 끊김 없이 반응해야 한다는 말이에요.",
            "easy2_title": "실시간으로 생각하고 멈추지 않게 도와주는 새로운 아키텍처를 만들었다",
            "easy2_desc": "그래서 연구진은 아스트라브레인 에이전트(AstraBrain-Agent)라는 실시간 로봇 아키텍처를 선보였는데요, 시스템 1은 실시간 대화와 안전 정지를 맡고 시스템 2는 역할을 비동기식으로 관리한다는 거예요. 이 방식을 썼더니 로봇이 멈추지 않고 안정적으로 움직이면서 상호작용 지연도 늘어나지 않는 장점이 생겼는데요, 대신 구조가 복잡해져서 다섯 가지 불변식을 철저히 지켜야 한다는 점도 함께 따라온다는 겁니다.",
            "topic": "사람과 함께 일하는 로봇이 멈추지 않고 실시간으로 상호작용할 수 있게 만드는 아키텍처를 제안했어요.",
            "one_line": "실시간으로 사람과 상호작용하는 로봇을 위한 런타임 아키텍처를 제안했어요.",
            "topic_tag": "제어·로봇",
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
            "tag": "제어·로봇",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Wei Wang, Xinchen Yu, Junchen Zhu, Chunze Lin, Qing Luan, Li Yi",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.30173"
        },
        {
          "canon_id": "2612.37420",
          "title": "Data-Driven Sizing and Network Feasibility of Electric Regional Aircraft",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37420"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 6.0,
          "score_why": "전공 +3 · 키워드 1개(battery) → +2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [
            "battery"
          ],
          "ai": {
            "easy1_title": "배터리 성능이 낮아서 전기 비행기를 띄우기가 어렵다는 게 문제예요",
            "easy1_desc": "전기 추진 장치를 쓰면 단거리 항공 운송에서 환경 오염을 줄일 수 있는데, 지금 쓰는 배터리는 에너지를 담는 밀도가 낮아서 비행기를 완전히 전기로만 날리기가 쉽지 않거든요. 연구진은 이런 배터리 성능의 한계가 전기 비행기 상용화를 가로막는 가장 큰 장애물이라고 봤습니다. 쉽게 말하면, 배터리가 너무 무겁고 에너지가 부족해서 비행 거리가 짧아진다는 말이에요.",
            "easy2_title": "인도 단거리 노선을 분석해 보니 전기 비행기로도 충분히 날 수 있겠더라고요",
            "easy2_desc": "연구진은 800개의 실제 비행 기록을 바탕으로 전기 비행기가 인도 단거리 노선을 얼마나 소화할 수 있을지 계산해 봤는데요, 2040년쯤의 낙관적인 배터리 기술을 가정하고 비행기를 다시 설계해 본 겁니다. 그랬더니 ATR 72-600 기종은 최대 758km, 도르니에 228 기종은 477km까지 날 수 있다는 결과가 나왔거든요. 인도 국내선 중 700km 이하 노선이 전체의 49%를 차지하니까, 생각보다 많은 노선을 전기 비행기로 대체할 수 있다는 결론이에요.",
            "topic": "배터리 기반 전기 지역 항공기가 인도 단거리 비행 노선에서 어느 정도 운용 가능한지 분석한 연구예요.",
            "one_line": "실제 비행 데이터를 바탕으로 전기 비행기의 인도 단거리 노선 운용 가능성을 분석했어요.",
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
          "authors": "Santhosh Kumar, Avijit Chatterjee, Hemendra Arya",
          "categories": [
            "eess.SY",
            "cs.SY",
            "physics.soc-ph"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37420"
        },
        {
          "canon_id": "2612.36601",
          "title": "Model Predictive Online Trajectory Planning for Transient-Aware Energy Management of Fuel Cell Plug-in Hybrid Electric Vehicles",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36601"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 6.0,
          "score_why": "전공 +3 · 키워드 1개(battery) → +2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [
            "battery"
          ],
          "ai": {
            "easy1_title": "연료전지 공기 공급의 빠른 변화를 빼먹고 에너지 계획을 짜고 있었어요",
            "easy1_desc": "연료전지 플러그인 하이브리드 전기차의 에너지 관리는 배터리를 어떻게 쓸지 긴 시간 계획을 세우는 것과 연료전지랑 배터리 사이에 전력을 어떻게 나눌지 짧은 시간 계획을 다루는데요. 기존 방법들은 두 시간대 모두 연료전지 공기 공급 시스템이 빠르게 움직일 때 생기는 에너지 효율 변화를 대개 놓치고 있었다는 거예요. 동적 연료전지 제어를 다룬 연구들은 이런 변화를 보긴 하지만, 연료전지 전력 수요를 그냥 바깥에서 주어지는 값으로만 처리하곤 했거든요. 쉽게 말하면, 시스템 안의 빠른 변화와 전체적인 전력 배분을 한꺼번에 보지 못했다는 말이에요.",
            "easy2_title": "공기 공급과 전력 배분을 한꺼번에 풀어서 수소 소모를 줄여 봤어요",
            "easy2_desc": "그래서 연구진은 비선형 모델 예측 제어 기반의 온라인 경로 계획법을 제안했는데요. 짧은 시간 동안의 전력 배분과 연료전지 공기 공급 작동을 함께 최적화하면서, 긴 시간의 배터리 잔여 용량 계획과도 조율하도록 만든 거예요. 이 조율을 가능하게 하려고 구간 방전 조율이라는 새로운 방식을 도입해서, 상위 잔여 용량 계획기가 구간별 배터리 방전 예산을 정하고 과도 상태를 고려한 효율 정보를 얻도록 했거든요. 그 결과 짧은 시간 축에서는 배터리 사용 수준이 비슷한 상태에서도 수소 소비가 줄어드는 장점이 생겼는데요. 대신 실시간으로 돌리기 위해 변분 방정식 기반의 이산화를 써서 예측 구간을 다르게 나누는 미분 동적 계획법 알고리즘을 함께 개발했다는 겁니다.",
            "topic": "연료전지 플러그인 하이브리드 전기차의 에너지 관리를 위해 공기 공급 변화와 전력 배분을 함께 최적화하는 온라인 경로 계획법을 제안한 연구예요.",
            "one_line": "연료전지 공기 공급과 전력 배분을 함께 최적화하는 온라인 경로 계획법을 제안했어요.",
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
          "authors": "Hikaru Hoshino, Katsuki Iwai, Katsuya Shigematsu, Eiko Furutani",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36601"
        },
        {
          "canon_id": "2612.36499",
          "title": "Certified Risk Intervals for Latent Coordinated Cyberattacks on Distribution Terminals With Unknown Recovery-Time Distributions",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36499"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 6.0,
          "score_why": "전공 +3 · 키워드 1개(frequency) → +2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [
            "frequency"
          ],
          "ai": {
            "easy1_title": "숨어 있다가 한꺼번에 몰아치는 사이버 공격이 문제였는데요",
            "easy1_desc": "공격자가 배전반 스위치를 조종하는 단말기를 몰래 망가뜨려 놓고 정상처럼 두었다가 한꺼번에 공격해서 작동을 멈추고 운영자의 명령까지 막아버릴 수 있는데요. 기존 연구는 공격을 하나씩만 보거나 동시에 일어난 공격을 서로 상관없다고 보았고, 복구 시간 분포도 기록이 적어서 제대로 확인하기 어렵다는 문제가 있었거든요. 쉽게 말하면, 최악의 상황이 얼마나 나쁜지 정확히 알기 어려운 상태였다는 말이에요.",
            "easy2_title": "최악의 위험 구간을 수학적으로 증명해 봤는데요",
            "easy2_desc": "그래서 연구진은 복구 시간을 미리 알 수 없는 상황에서도 가능한 모든 공격 전략과 평균만 주어진 복구 시간 분포를 바탕으로 최악의 위험, 즉 가장 큰 장기 평균 부하 손실의 확실한 구간을 유도해 냈는데요. 선형 계획법으로 상한을 구하고 실행 가능한 공격 전략으로 하한을 구하는 방식을 썼어요. IEEE 123노드 계통에서는 두 값의 차이가 0.5% 이내라는 점을 확인했고, 지수 복구를 가정하면 기본 위험이 최소 56%나 과소평가된다는 사실도 밝혔답니다.",
            "topic": "배전반 단말기를 노린 숨은 연쇄 사이버 공격에서 최악의 위험 구간을 수학적으로 증명하고 방어 옵션을 비교한 논문이에요.",
            "one_line": "배전반 사이버 공격의 최악의 위험 구간을 증명했어요.",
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
          "authors": "Mingyi Chen, Xuan Wu, Kaitai Yang, Xian Liu, Qinglang Li",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36499"
        },
        {
          "canon_id": "2612.36269",
          "title": "Distributed Clearing of Electric Aircraft Charging Under PLL Synchronization Constraints",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36269"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 6.0,
          "score_why": "전공 +3 · 키워드 1개(voltage) → +2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [
            "voltage"
          ],
          "ai": {
            "easy1_title": "약한 전력망에서 충전 계획을 세울 때 위상 동기화가 문제가 됐습니다",
            "easy1_desc": "연구진은 전기 항공기 충전과 무효 전력 공급을 짤 때 전력망이 약하면 위상 동기화가 제대로 되는지가 걸림돌이 된다고 봤는데요. 비행 일정에 따라 전력망이 불안정해지면 컨버터가 안정적으로 맞물리기 어려워지기 때문이라는 거예요. 뭔 소리냐면, 충전하고 싶어도 전력망 상태가 안 받쳐주면 시스템 전체가 흔들릴 수 있다는 말이에요. 쉽게 말하면, 항공기 전력 수요와 계통 안정성을 함께 풀지 않으면 충전 자체가 막힌다는 셈이에요.",
            "easy2_title": "분산 방식으로 동기화 제약을 풀고 시스템 비용 변화를 확인해 봤습니다",
            "easy2_desc": "그래서 연구진은 비행단과 배전선 일정을 이차 형식 볼록 계획법과 분산 최적화 알고리즘으로 함께 풀었는데요, 그 결과 33개 버스 배전선 시험에서 동기화 조건을 넣었더니 시스템 비용이 0.22% 올랐다는 걸 확인했어요. 무효 전력 지원을 끄면 충전기가 있어도 문제가 풀리지 않는다는 단점이 있는데, 대신 71번 만에 멈춤 기준을 맞추는 분산 처리의 장점도 같이 나타난다는 겁니다. 쉽게 말하면, 비용은 조금 늘지만 동기화 안정성을 챙기면서 계산을 나눠서 끝낼 수 있다는 말이에요.",
            "topic": "전기 항공기 충전과 배전선 일정을 위상 동기화 제약 아래서 함께 풀고, 그 안정성과 비용 변화를 확인한 연구예요.",
            "one_line": "전기 항공기 충전 일정을 위상 동기화 제약과 함께 분산 방식으로 풀었어요.",
            "topic_tag": "전력망·계통",
            "limit": "안정성 보장은 지정된 전압 크기와 축소된 모델의 정해진 각도 범위 안에서만 적용된다는 한계가 있습니다."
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
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Ziqi Zhang",
          "categories": [
            "eess.SY",
            "cs.GT",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36269"
        },
        {
          "canon_id": "2612.35828",
          "title": "Optimizing the Restoration of Stranded Electric Vehicles Using Mobile Energy Storage Systems and Vehicle-to-Vehicle Charging",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35828"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 6.0,
          "score_why": "전공 +3 · 키워드 1개(energy storage) → +2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [
            "energy storage"
          ],
          "ai": {
            "easy1_title": "재난 때 전기가 끊겨 멈춰 선 전기차를 어떻게 구출할 것인가",
            "easy1_desc": "재난으로 전력망과 충전 시설이 망가지면 전기차들이 오도 가도 못 하는 상황에 놓이게 되는데요, 이런 차량들을 제때 구출해야 사람도 구하고 대피와 필수 서비스 접근도 빨라진다는 거예요. 그래서 이동형 에너지 저장 장치나 개인 전기차를 이용해 직접 전기를 전달해 주는 방법이 중요해졌다는 말입니다. 하지만 개인 전기차를 동원하면 차주가 불편을 겪을 수도 있다는 단점도 함께 있다는 거예요.",
            "easy2_title": "비용과 불편을 함께 고려하는 통합 최적화 틀을 만들었다",
            "easy2_desc": "그래서 연구진은 지연 시간과 주행 에너지 소비, 차주가 겪는 불편까지 가중치로 묶어서 두 종류의 구호 수단을 조율하는 통합 최적화 틀을 내놨는데요, 이를 혼합정수선형계획법(MILP, Mixed-Integer Linear Programming) 문제로 바꿔서 방문 순서와 재충전 결정을 찾아내도록 설계했다는 거예요. 계산을 빠르게 하려고 가능한 경로를 이용해 다시 쓰고, 열 생성과 분기 한정법을 합친 가지가격법(Branch-and-Price)을 개발했다는 말입니다. 쉽게 말하면, 131개의 노드와 218개의 링크가 있는 양방향 도로망 시뮬레이션으로 성능을 비교하고 여러 매개변수 변화를 살펴봤다는 셈이에요.",
            "topic": "재난 상황에서 멈춰 선 전기차를 이동형 에너지 저장 장치와 다른 전기차로 효율적으로 구출하기 위한 최적화 틀을 제안하고 성능을 시험한 연구예요.",
            "one_line": "이동형 에너지 저장 장치와 전기차를 활용해 재난 시 멈춘 전기차를 구출하는 최적화 틀을 개발했어요.",
            "topic_tag": "배터리·저장",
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
            "tag": "배터리·저장",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Ali Abbasi, Kyri Baker",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35828"
        },
        {
          "canon_id": "2612.35561",
          "title": "Enhancing Data Preprocessing Layer for Power Transformer Fault Diagnosis Using DGA Combining Fuzzy Logic and Duval Triangle 1",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35561"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 6.0,
          "score_why": "전공 +3 · 키워드 1개(transformer) → +2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [
            "transformer"
          ],
          "ai": {
            "easy1_title": "기존 방식은 쓸 수 있는 가스 종류가 적어 한계가 있었는데요",
            "easy1_desc": "두발 삼각형(Duval Triangle 1) 방법과 퍼지 논리를 같이 쓰면 전력 변압기의 고장을 쉽게 찾아낼 수 있어서 널리 쓰여 왔는데요. 그런데 이 방법은 메탄(CH4), 아세틸렌(C2H2), 에틸렌(C2H4)처럼 세 가지 가스만 골라 써야 해서 다른 중요한 가스를 다루기 어렵다는 단점이 있었던 거예요. 뭔 소리냐면, 볼 수 있는 재료가 제한되어 있어서 고장을 정확히 잡는 데 한계가 있었다는 말이에요.",
            "easy2_title": "더 많은 가스를 넣고 전처리 과정을 더해 정확도를 높여 봤는데요",
            "easy2_desc": "그래서 연구진은 퍼지 논리를 가다듬어 경계가 애매한 부분을 정리하고, 메탄과 아세틸렌뿐만 아니라 수소와 에탄까지 다섯 가지 가스를 모두 쓸 수 있는 데이터 전처리 층을 새로 붙여 봤는데요. 그 결과 고장 진단 정확도가 90%에서 97.1%까지 높아졌다고 해요. 쉽게 말하면, 더 많은 정보를 바탕으로 꼼꼼하게 살피니 정확하고 단단한 진단이 가능해졌다는 셈이에요.",
            "topic": "퍼지 논리와 두발 삼각형을 결합한 기존 전력 변압기 고장 진단법에 새로운 데이터 전처리 층을 더해 정확도와 성능을 끌어올린 연구예요.",
            "one_line": "가스 종류를 늘리고 전처리를 더해 변압기 진단 정확도를 높였어요.",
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
          "authors": "Kim Anh Nguyen, Huy Hoang Le, Ba Tu Phung, Huy Vu Tran",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35561"
        },
        {
          "canon_id": "2612.37527",
          "title": "Review on advances in controlled nuclear fusion",
          "field": "다학제검색",
          "sources": [
            "다학제검색"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37527"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 5.0,
          "score_why": "키워드 2개(nuclear, reactor) → +4 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [
            "nuclear",
            "reactor"
          ],
          "ai": {
            "easy1_title": "에너지는 더 필요한데 핵융합은 아직 멀었거든요",
            "easy1_desc": "사회가 발전할수록 에너지는 계속 늘어나니까 환경에 덜 해로운 핵융합이 궁극적인 해법으로 꼽히는데요, 1950년대부터 연구해 왔지만 아직 실제로 쓸 만한 상용화 단계에는 이르지 못했다는 겁니다. 뭔 소리냐면, 필요성은 엄청 큰데 실제로 발전소처럼 돌리기까지는 넘어야 할 산이 많다는 말이에요. 쉽게 말하면, 갈 길은 멀지만 반드시 풀고 싶어 하는 과제인 셈이에요.",
            "easy2_title": "기초부터 최신 기술까지 한눈에 모아 정리해 봤는데요",
            "easy2_desc": "그래서 이번 연구에서는 핵융합의 기본 물리학부터 가두는 방식, 원자로 개념, 앞으로의 전망까지 다학제로 싹 다 훑어봤다는 거예요. 초보자에게는 뼈대를 잡아 주고, 잘 아는 사람에게는 하이브리드 개념이나 새로운 기술 같은 덜 다뤄진 주제까지 보여 준다는 장점이 있는데요, 대신 다루는 범위가 워낙 넓어서 하나하나의 깊이가 아주 깊지는 않을 수도 있다는 점도 같이 염두에 둬야 한다는 겁니다.",
            "topic": "제어된 핵융합 연구의 기초 원리부터 최신 발전 동향, 사회경제적 전망까지 종합적으로 검토한 리뷰 논문이에요.",
            "one_line": "제어된 핵융합의 기초와 기술 동향을 종합적으로 검토했어요.",
            "topic_tag": "발전·재생에너지",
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
            "tag": "발전·재생에너지",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Gabriel Cancho-Pérez, Gabriel Pérez-Callejo",
          "categories": [
            "physics.plasm-ph",
            "nucl-ex"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37527"
        },
        {
          "canon_id": "2612.37744",
          "title": "Nested-MoE: Learning a Model Family Across Memory Budgets from One Pretrained MoE",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.37744",
            "arxiv": "https://arxiv.org/abs/2612.37744"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 36,
          "score": 4.6,
          "score_why": "추천 36 → +3.6 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "메모리마다 모델을 따로 만들려니 공간이 너무 많이 들었는데요",
            "easy1_desc": "혼합 전문가 모델인 MoE(Mixture-of-Experts)는 토큰마다 일부 전문가만 쓰면서도 메모리에는 전부 올려두어야 하거든요. 그래서 메모리 크기가 다른 환경마다 체크포인트를 따로 훈련하면 저장 공간이 너무 늘어난다는 거예요. 그렇다고 기존 방식처럼 너비를 자르면 투사가 왜곡되고, 한 번에 가지치기를 하면 추론 구조가 깨지며, 함께 증류하면 작은 모델의 정확도가 흐트러진다는 단점이 있어요. 쉽게 말하면, 다양한 메모리 환경에 맞춰 모델을 줄여 쓰는 일이 원래는 꽤 까다로웠다는 말이에요.",
            "easy2_title": "하나의 사전 학습된 모델로 크기별 모델 가족을 만들었습니다",
            "easy2_desc": "그래서 연구진은 하나의 사전 학습된 MoE 모델을 메모리 조건에 맞춰 중첩된 모델 가족으로 바꾸는 가벼운 이단계 프레임워크인 Nested-MoE를 제안했는데요. 먼저 전문가를 순서대로 제거하면서도 추론 구조를 지키는 재조정 방식을 쓰고, 이어서 검증 기반의 공동 증류를 통해 작은 모델이 검증을 통과하면 큰 모델의 가중치 기울기를 막는 방식으로 학습한다는 거예요. 벤치마크 실험에서는 기존 방식보다 평균 정확도가 더 높게 나왔는데요, 예를 들어 Qwen3.5-35B-A3B는 절반 용량에서도 원래 정확도의 97.1%를 유지하면서 BF16 가중치 메모리를 45.9% 줄였다고 해요. 저장 공간과 메모리는 줄어들지만, 대신 학습 과정이 두 단계로 나뉘어 설계가 조금 복잡해진다는 점도 함께 따라온다는 겁니다.",
            "topic": "다양한 메모리 환경에 맞춰 하나의 사전 학습된 MoE 모델을 손실 없이 중첩된 하위 모델 가족으로 변환하는 Nested-MoE 프레임워크를 제안하고 성능을 확인했어요.",
            "one_line": "메모리 제약에 맞춘 중첩형 MoE 모델 프레임워크를 제안하고 성능을 검증했어요.",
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
          "authors": "Chongjun Tu, Wei Cheng, Peng Ye, Yicheng Rong, Gang Yu, Difan Zou, Tao Chen",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.37744"
        },
        {
          "canon_id": "2612.36998",
          "title": "Looping Can Improve LLM Self-Assessment",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.36998",
            "arxiv": "https://arxiv.org/abs/2612.36998"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 35,
          "score": 4.5,
          "score_why": "추천 35 → +3.5 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "거대언어모델이 자기 실력을 너무 높게 평가하는 게 문제였어요",
            "easy1_desc": "거대언어모델(LLM)은 신뢰할 수 있는 정보를 제공해야 하는데, 정작 자기 답변에 대해 지나치게 자신감을 보이는 경향이 있거든요. 보통은 추론 과정을 길게 늘려서 스스로를 평가하게 만들기도 하지만, 오히려 이 과정에서 나온 내용이 평가를 방해하기도 한다는 거예요. 결국 모델이 자신의 답변이 맞는지 틀린지를 제대로 판단하지 못하는 상황이 반복되는 셈이에요.",
            "easy2_title": "추론 과정을 늘리는 대신 반복 계산을 시켜 봤더니 결과가 달라졌어요",
            "easy2_desc": "연구진은 중간 토큰을 더 만들지 않고도 계산량을 늘릴 수 있는 루프형(Looped) LLM을 활용해 자기 평가 능력을 살펴봤는데요. 실험 결과, 반복 계산(Recurrent computation)을 늘리면 모델이 틀린 답변을 했을 때 자신감을 낮추는 효과가 나타났거든요. 반대로 추론 과정을 길게 늘리는 방식은 오히려 틀린 답변에도 자신감을 높이는 부작용이 있었는데, 반복 계산 방식이 비용 대비 효율도 더 좋았다는 겁니다.",
            "topic": "루프형 거대언어모델에서 반복 계산을 늘리는 것이 모델의 자기 평가 능력과 자신감 보정에 미치는 영향을 분석했어요.",
            "one_line": "루프형 LLM의 반복 계산이 자기 평가에 미치는 영향을 분석했어요.",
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
          "authors": "Shiyu Ni, Minghao Tang, Sunhao Dai, Jiafeng Guo, Keping Bi",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.36998"
        },
        {
          "canon_id": "2612.37564",
          "title": "Toward Disturbance Intelligence: Understanding, Reconstruction, and Utilization of Disturbances in Fixed-Wing Aircraft",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37564"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "방해하는 바람을 피하기만 했던 게 문제였어요",
            "easy1_desc": "제어 이론에서는 보통 외부에서 들어오는 방해를 무조건 막는 데만 집중해 왔는데요, 사실 같은 방해라도 어떤 상황에서는 해가 되고 어떤 상황에서는 이득이 될 수도 있거든요. 연구진은 방해를 무작정 피하기만 할 게 아니라 제대로 이해하고 골라 써야 한다는 점을 짚어봤습니다. 뭔 소리냐면, 나쁜 영향은 누르고 좋은 영향은 비행에 써먹겠다는 말이에요.",
            "easy2_title": "바람을 골라 쓰는 기술을 만들었더니 조종 부담이 줄었어요",
            "easy2_desc": "그래서 연구진은 이산시간 비선형 다변수 시스템을 위해 방해를 이해하고, 다시 만들어내고, 써먹기까지 하는 방해 지능 프레임워크를 개발했는데요, 필요한 부분만 골라서 보상해 주기 때문에 이로운 바람 효과는 목표를 쫓는 데 그대로 보태진다는 거예요. 고정익 항공기 시뮬레이션에서 이 방식을 써 봤더니, 바람을 똑똑하게 이용해 가면서도 궤적을 정확하게 맞추고 구동기 부담도 줄였다는 장점이 확인됐습니다. 대신 방해와 제어 입력이 서로 다른 통로로 들어올 때도 센서를 잘 고르고 방해를 표현해야 한다는 조건이 같이 붙는다는 겁니다.",
            "topic": "고정익 항공기 제어에서 외부 방해를 무조건 막지 않고 골라 활용하는 방해 지능 프레임워크를 개발한 것에 대한 연구예요.",
            "one_line": "방해를 골라 쓰는 비행 제어 프레임워크를 개발하고 시뮬레이션으로 확인했어요.",
            "topic_tag": "제어·로봇",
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
            "tag": "제어·로봇",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Qin Lin",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37564"
        },
        {
          "canon_id": "2612.37400",
          "title": "Sparse Identification of Nonlinear Dynamics with Depth-Adaptive Libraries of Composed Elementary Functions",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37400"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 방식으로는 복잡한 비선형 함수를 제대로 나타내지 못했어요",
            "easy1_desc": "연구진은 기존의 SINDy 방법이 주로 다항식 라이브러리를 쓰기 때문에 시그모이드나 가우스 함수 같은 복합적인 비선형성을 표현하는 데 한계가 있었다고 봤는데요. 실험 그리드에서 깊이가 일인 항목들 사이의 선형 관계를 전부 파악해 봤더니, 퍼진 초기 조건에서 얻은 데이터는 독립적인 모든 해석적 가족을 자극하지만 하나의 궤도에서 나온 데이터는 그렇지 않을 수도 있다는 걸 확인했다는 거예요. 뭔 소리냐면, 데이터가 어떻게 모이느냐에 따라 비선형성을 찾아내는 출발점부터 달라진다는 말이에요.",
            "easy2_title": "새로운 시그마파이 SINDy로 깊이와 구성을 정확히 찾아내도록 했어요",
            "easy2_desc": "그래서 연구진은 전체 라이브러리를 그대로 회귀하면 수치적으로 문제가 생기기 때문에 각 방정식마다 아인 부품과 하나의 비선형 항만 맞추는 방식을 썼는데요. 벌칙을 준 정보 기준을 써서 후보와 그 깊이를 고르는 시그마파이 SINDy를 도입했다는 겁니다. 신호 대 잡음비가 기준을 넘는 이상적인 조건에서는 깊이와 구성을 확률적으로 완벽하게 복구할 수 있다는 장점이 있는데, 대신 노이즈가 심한 상태에서는 일부 방정식에서 비선형 항의 클래스를 찾는 정도로 결과가 제한될 수도 있다는 점도 함께 나타난다는 거예요.",
            "topic": "기존 SINDy 방식의 한계를 보완하기 위해 깊이 적응형 원소 함수 라이브러리를 활용하는 시그마파이 SINDy 방법을 제안하고 그 성능을 확인한 연구예요.",
            "one_line": "복합 비선형성을 찾기 위한 시그마파이 SINDy 방법을 제안하고 성능을 검증했어요.",
            "topic_tag": "수학·이론",
            "limit": "데이터가 하나의 궤도에서만 나올 경우에는 독립적인 해석적 가족을 충분히 자극하지 못할 수도 있다는 한계가 있어요."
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
            "tag": "수학·이론",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Giovanni Palombo, Francesco Carravetta, Alessandro Borri",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37400"
        },
        {
          "canon_id": "2612.37382",
          "title": "Data-Driven Model-Free Robust Performance Refinement of Dual-Stage Hard Disk Drive Controllers",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37382"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "하드디스크 제어기를 더 정밀하게 다듬고 싶었어요",
            "easy1_desc": "하드디스크 드라이브(HDD)의 성능을 높이려면 제어기를 세밀하게 조정해야 하는데, 기존 방식은 복잡한 수학적 모델이 필요해서 번거로웠거든요. 그래서 연구진은 모델 없이 데이터만 가지고도 제어기를 개선할 수 있는 새로운 알고리즘을 제안했어요. 뭔 소리냐면, 복잡한 계산식 없이도 제어기의 성능을 목표치에 맞게 바꿀 수 있다는 말이에요.",
            "easy2_title": "데이터만으로도 제어기를 안정적으로 개선했어요",
            "easy2_desc": "새로운 방식은 제어기 모드를 수정해서 성능 요구사항을 맞추면서도, 구동기(actuator)의 불확실성에 대비해 안정성을 확보하도록 설계됐어요. 실제로 벤치마크 데이터셋을 사용해 4가지 시나리오에서 100번씩 반복 실험을 해봤거든요. 그 결과, 평균 13.75%의 시도에서 목표 성능에 도달했고 제어기 성능을 성공적으로 재조정할 수 있었다는 거예요.",
            "topic": "데이터 기반의 모델 없는 방식을 활용해 하드디스크 드라이브 제어기의 성능을 개선하는 알고리즘 연구예요.",
            "one_line": "데이터 기반의 제어기 개선 알고리즘을 개발했어요.",
            "topic_tag": "제어·로봇",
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
            "tag": "제어·로봇",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Erik A. Lehner, Ryan J. Caverly, Bin Huang, Raye Sosseh",
          "categories": [
            "eess.SY",
            "cs.SY",
            "math.OC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37382"
        },
        {
          "canon_id": "2612.37209",
          "title": "Perfect adaptation, fluctuations and causal ordering: Regime 2b for nonlinear dynamical systems",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37209"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 인과 관계 분석이 왜 엉뚱한 결과를 내는지 살펴봤어요",
            "easy1_desc": "단백질 신호 전달 데이터에서 인과 관계를 찾을 때, 화살표 방향이 실제와 다르게 나오는 경우가 있거든요. 연구진은 이게 시스템이 평형 상태에 도달한다는 가정과 매개변수 차이에서 오는 무작위성 때문이라고 봤어요. 뭔 소리냐면, 기존 분석 방식이 가진 한계 때문에 실제 인과 관계를 제대로 짚어내지 못한다는 말이에요.",
            "easy2_title": "비선형 시스템까지 분석 범위를 넓혀서 더 정확한 인과 관계를 찾아냈어요",
            "easy2_desc": "연구진은 기존 그래프 분석법에 비선형 시스템을 다루는 'Regime 2b'라는 방식을 결합해 분석 범위를 넓혔는데요. 이렇게 했더니 시스템의 안정성을 확인하기 쉬워졌고, 무작위 변동이 인과 관계 그래프에 어떤 영향을 주는지도 밝혀냈어요. 쉽게 말하면, 시스템이 변해도 변하지 않는 특징을 찾아내어 개입 없이도 적응 현상을 파악할 수 있게 된 셈이에요.",
            "topic": "비선형 동역학 시스템에서 인과 관계와 적응 현상을 분석하기 위한 새로운 그래프 기반 도구들을 제안했어요.",
            "one_line": "비선형 동역학 시스템의 인과 관계 분석 도구를 확장하고 적응 현상을 규명했어요.",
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
            "evidence_by_symbols": 1,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "수학·이론",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Siddhesh Desai, Madhavi Parimi, Navdeep Singh",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37209"
        },
        {
          "canon_id": "2612.36823",
          "title": "Mixed-Monotone Clocks and Switches for Self-Oscillating Relay Feedback Circuits",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36823"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "제멋대로 흔들리는 회로를 어떻게 똑바로 만들까 고민했는데요",
            "easy1_desc": "연구진은 특정 주기와 진동, 모양을 가진 대칭적인 주기 파형을 만들어내는 릴레이 피드백 회로(relay feedback circuits)와 이를 엮은 네트워크를 설계하는 알고리즘을 개발했는데요. 이 회로는 저항, 인덕터, 커패시터, 그리고 연산 증폭기로 이루어진 아날로그 장치라는 겁니다. 선형 부품들을 두 개의 완화 장치 차이로 표현했는데, 이 장치들의 한켈 연산자(Hankel operators)가 순환 단조성을 띠며 혼합 피드백을 통해 에너지 소모와 생산의 균형을 잡아준다고 해요. 뭔 소리냐면, 에너지의 균형을 정교하게 맞추는 방식으로 원하는 파형을 안정적으로 만들어내려 했다는 말이에요.",
            "easy2_title": "복잡한 진동을 쉽게 계산해 내는 방법을 찾아냈습니다",
            "easy2_desc": "그래서 연구진은 최적화 분야에서 가져온 연산자 분할 알고리즘을 써서 이 진동 회로의 주기적인 출력을 계산할 수 있도록 만들었는데요. 그 결과 전압 제어 방식과 전류 제어 방식 모두에서 파형 생성기를 합성하는 데 이 접근법을 적용해 봤다는 겁니다. 회로의 복잡한 움직임을 알고리즘으로 계산해 낸다는 장점이 있는데, 대신 아날로그 부품들의 특성을 정밀하게 쪼개어 다뤄야 한다는 조건이 붙는다는 점도 함께 눈여겨봐야 해요. 쉽게 말하면, 복잡한 회로의 움직임을 컴퓨터 알고리즘으로 쉽게 풀어낼 수 있게 된 셈이라는 말이에요.",
            "topic": "특정 주기와 모양을 가진 파형을 만드는 릴레이 피드백 회로를 설계하고 그 출력을 계산하는 알고리즘에 대한 연구예요.",
            "one_line": "주기 파형을 만드는 회로 설계 알고리즘을 개발했어요.",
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
          "authors": "Amritam Das, Joost van de Beek, Julius P. J. Krebbekx",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36823"
        },
        {
          "canon_id": "2612.36531",
          "title": "Asymmetric Exponential Turnpike Behavior in Nonlinear Optimal Control through Localized Boundary Sensitivity",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36531"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "최적 경로가 왜 특정 상태 근처에 머무는지 궁금했어요",
            "easy1_desc": "긴 시간 동안 최적의 경로를 찾다 보면, 처음과 끝을 제외한 대부분의 시간 동안 특정 상태 근처에 머무르는 현상이 나타나는데 이를 터널 통과(turnpike) 성질이라고 불러요. 기존 연구들은 비선형 문제에서 이 성질을 증명하려고 보조 함수나 균일한 조건들을 가정했는데, 이게 실제로 맞는지 미리 확인하기가 어렵다는 한계가 있었거든요. 선형화 방식도 경제적 모델 예측 제어(MPC)에서 자주 깨지는 볼록성이나 제어 가능성을 요구해서 쓰기 까다로웠다는 말이에요.",
            "easy2_title": "가정 없이도 최적 경로의 성질을 증명해 냈어요",
            "easy2_desc": "연구진은 복잡한 가정 없이도 정상 상태와 경계 데이터만 활용해서 이산 시간 지수적 터널 통과 정리를 증명해 냈는데요, 행렬 부등식을 이용해 모든 시간 범위에서 균일하게 잘 정의된 조건을 확인한 겁니다. 이렇게 하면 경계 오차가 작을 때 최적의 해가 유일하게 존재하고, 정상 상태에서 벗어나는 정도가 초기와 종료 시점의 오차에 비례해 지수적으로 줄어든다는 점을 밝혀냈어요. 쉽게 말하면, 시작과 끝에서 얼마나 벗어나는지를 각각 따로 계산해서 경로의 비대칭성을 명확히 설명할 수 있게 된 셈이에요.",
            "topic": "비선형 최적 제어 문제에서 경계 데이터만으로 터널 통과 성질을 증명하는 새로운 수학적 접근법을 제시했어요.",
            "one_line": "비선형 최적 제어에서 경계 데이터 기반의 터널 통과 정리를 증명했어요.",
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
            "format": [],
            "flags": [],
            "tag": "수학·이론",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Mainak Pal, Chih-Yuan Chiu, Vijay Gupta",
          "categories": [
            "eess.SY",
            "cs.SY",
            "math.OC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36531"
        },
        {
          "canon_id": "2612.36368",
          "title": "Interleaved Dynamic Games: Symmetric Feedback Policies for Asynchronous Multi-Agent Sequential Decision-Making",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36368"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 게임 이론은 다 같이 동시에 움직여야 한다는 한계가 있었어요",
            "easy1_desc": "기존의 피드백 내쉬(Feedback Nash)나 스태켈버그(Stackelberg) 게임 모델은 모든 참여자가 동시에 행동을 업데이트해야 한다는 전제가 깔려 있는데요, 특히 스태켈버그 모델은 리더의 행동을 팔로워가 반드시 관찰해야 하는 비대칭적인 구조를 가지고 있어요. 이런 방식은 실제 환경처럼 순차적으로 움직이는 상황을 제대로 담아내기 어렵다는 문제가 있거든요. 쉽게 말하면, 현실의 복잡한 상호작용을 설명하기에는 기존 모델들의 제약이 컸다는 말이에요.",
            "easy2_title": "순차적으로 행동하는 인터리브드 게임 모델을 새로 제안했어요",
            "easy2_desc": "연구진은 참여자들이 한 번에 한 명씩 행동을 업데이트하고 그 사이의 상태를 관찰하는 인터리브드 다이내믹 게임(Interleaved Dynamic Game)을 새롭게 제안했는데요, 모든 참여자가 같은 형태의 정책을 사용하는 대칭적인 구조를 갖춘 것이 특징이에요. 이 모델을 쓰면 상태 관찰만으로도 정책을 구현할 수 있고, 선형-이차(LQ) 게임에서는 지연된 동적 계획법을 통해 문제를 해결할 수 있거든요. 기존 방식보다 더 유연하게 순차적 의사결정을 다룰 수 있다는 장점이 있는데, 대신 모델에 대한 정확한 정보가 필요하다는 점도 함께 고려해야 한다는 겁니다.",
            "topic": "비동기적 다중 에이전트 환경에서 대칭적인 피드백 정책을 사용하는 인터리브드 다이내믹 게임 모델을 개발하고 그 성능을 검증했어요.",
            "one_line": "비동기적 순차 의사결정을 위한 인터리브드 게임 모델과 해법을 제안했어요.",
            "topic_tag": "제어·로봇",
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
            "tag": "제어·로봇",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Namwook Lee, Jingqi Li, Jason J. Choi, Claire J. Tomlin",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36368"
        },
        {
          "canon_id": "2612.36318",
          "title": "Guarantees and Assumptions in Data-Driven Cyber-Physical Systems: A Survey",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36318"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 연구들은 가정이 어떻게 쓰였는지 짚어보지 않았어요",
            "easy1_desc": "데이터 기반 사이버-물리 시스템(Data-driven cyber-physical systems)에서는 안전성과 안정성을 보장하기 위해 여러 가정들을 쓴다고 하는데요. 그런데 이전 조사들을 살펴보면, 이런 보장들이 어떤 가정 위에서 세워졌는지 체계적으로 쫓아간 적이 없었다는 말이에요. 뭔 소리냐면, 결과만 보고 정작 밑바닥에 깔린 조건이 어땠는지는 제대로 정리되지 않았다는 겁니다. 쉽게 말하면, 건물이 어떻게 지어졌는지 설계도를 꼼꼼히 뜯어보지 않은 셈이라는 말이에요.",
            "easy2_title": "가정들을 다차원으로 분류하고 남은 과제까지 정리해 봤어요",
            "easy2_desc": "그래서 연구진은 2016년부터 2025년까지의 스코푸스(Scopus) 기록 3382건 가운데 추려낸 60편의 문헌을 바탕으로 356개의 보장과 1072개의 가정을 탈탈 털어 분석해 봤는데요. 방법은 여러 차원으로 분류 체계를 만들고, 가정들 사이의 연결 고리를 짚어본 뒤, 가정들을 엄밀하게 적는 언어를 평가하고 네 가지 열린 과제까지 제시하는 방식이에요. 이렇게 하면 앞으로 시스템을 다룰 때 밑바탕 조건을 훨씬 뚜렷하게 볼 수 있다는 장점이 있는데, 대신 방대한 문헌 속 수많은 조건을 일일이 엮어야 해서 복잡해진다는 점도 같이 따라온다는 겁니다.",
            "topic": "데이터 기반 사이버-물리 시스템에서 안전성과 안정성을 보장하는 조건들이 어떻게 쓰이고 얽혀 있는지 체계적으로 조사한 연구예요.",
            "one_line": "데이터 기반 시스템의 보장과 가정 관계를 문헌 60편으로 체계적으로 조사함",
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
          "authors": "Chengyu Li, Saleh Faghfoorian, Ivan Ruchkin",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36318"
        },
        {
          "canon_id": "2612.36197",
          "title": "NetAgent: Agentic Wireless Base-Station Planning with Differentiable Propagation Optimization",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36197"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기지국을 어디에 얼마나 세울지 정하는 게 참 복잡했거든요",
            "easy1_desc": "통신 기지국을 배치할 때는 서비스 지역의 전파는 잘 터지게 하면서도, 보호해야 할 구역의 전파 세기는 낮게 유지해야 하는 까다로운 제약이 있거든요. 지금까지는 송신기의 위치와 출력, 그리고 기지국의 개수를 동시에 고려해서 최적의 조합을 찾아내는 게 매우 어려운 문제였어요. 쉽게 말하면, 전파가 닿아야 할 곳과 피해야 할 곳을 모두 만족시키는 설계를 하기가 쉽지 않았다는 말이에요.",
            "easy2_title": "인공지능이 전파 지도를 직접 그려서 기지국 위치를 찾아내요",
            "easy2_desc": "연구진은 NetAgent라는 인공지능 기반 전파 해석기를 제안했는데, 이게 전파 지도를 생성하는 모델을 활용해서 기지국 위치와 출력을 동시에 최적화하는 방식이에요. 그림이나 자연어 입력을 받아서 필요한 전파 요구 사항으로 바꾼 뒤, 최적화가 끝나면 전파 지도의 가장 높은 지점을 기지국 설치 좌표로 결정하는 겁니다. 이 방식을 썼더니 기존보다 의사결정 시간이 72.8%나 줄어드는 장점이 있는데, 대신 인공지능이 제안한 위치가 실제 환경에서 얼마나 잘 작동하는지 검증하는 과정이 꼭 필요하다는 점도 있거든요.",
            "topic": "NetAgent를 활용해 전파 제약 조건을 만족하는 기지국 배치 문제를 해결하는 방법이에요.",
            "one_line": "전파 지도 생성 모델을 최적화해 기지국 배치 문제를 해결했어요.",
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
          "authors": "Kailong Wang, Xiucheng Wang, Junxi Huang, Meitong Shen, Yuehan Kou, Leihao Zhao, Yiru Yao, Nan Cheng",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36197"
        },
        {
          "canon_id": "2612.36089",
          "title": "Critical cycle periods for work extraction from a Brownian gyrator under entropy constraints",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36089"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "짧은 주기로 일할 수 있는지 궁금했는데요",
            "easy1_desc": "브라운 회전기(Brownian gyrator)가 에너지를 뽑아낼 때 필요한 최소 주기가 지금까지는 아주 작은 순환 과정으로만 추정되었는데요, 과연 유한한 주기로 더 짧게 돌릴 수 있는지는 그동안 답이 없던 문제였어요. 연구진은 온도 $T_1>T_2$인 두 열저장고에 연결된 과감쇠 브라운 입자(overdamped Brownian particle)를 시간 의존형 조화 포텐셜에 가두어 이 문제를 해결해 봤는데요. 초기 공분산 타원의 축 비율과 방향을 프로토콜마다 다르게 허용하고 강성에는 상한선을 두지 않았다는 거예요. 쉽게 말하면, 그동안 풀리지 않았던 최소 주기 문제를 구체적인 조건 속에서 다시 파고들었다는 셈이에요.",
            "easy2_title": "임계 주기의 한계를 정확히 밝혀냈습니다",
            "easy2_desc": "그래서 연구진은 모빌라 미앙골라라(Movilla Miangolarra) 등의 등주 대칭 추측을 증명하고, 평균 일(mean work)이 양수가 되려면 주기가 $P_{\rm f}=8\times\backslash pi\backslash gamma d/q$를 넘어야만 한다는 걸 밝혔는데요. 엔트로피를 일정하게 유지할 때와 최하한선 이상으로 변하게 둘 때 각각 임계 주기가 어떻게 달라지는지 수학적으로 딱 잘라 보여준 거예요. 주기가 이 한계보다 짧으면 일도 안 된다는 단점이 있지만, 엔트로피 조건에 따라 주기를 더 줄일 수 있는 길이 열린다는 장점도 같이 따라온다는 겁니다. 쉽게 말하면, 에너지를 뽑아내는 순환 과정의 물리적 한계를 수식으로 정확히 그어준 셈이에요.",
            "topic": "브라운 회전기에서 엔트로피 제약 조건에 따라 일(work)을 뽑아낼 수 있는 임계 주기를 수학적으로 증명한 연구예요.",
            "one_line": "브라운 회전기에서 에너지를 얻는 임계 주기와 부등식을 수학적으로 증명했어요.",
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
                false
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
                false
              ],
              [
                "point3",
                false
              ]
            ],
            "evidence_ok": "2/6",
            "evidence_all": false,
            "evidence_by_symbols": 0,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "수학·이론",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Pengfei Zhao, Guanyun Xu",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36089"
        },
        {
          "canon_id": "2612.35927",
          "title": "Attack-Resilient Control of Autonomous Ground Vehicles Under Malicious FDI Attacks",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35927"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "자율주행차를 공격하는 악성 데이터로부터 차를 지키고 싶었어요",
            "easy1_desc": "자율주행차는 외부에서 들어오는 데이터로 움직이는데, 누군가 이 데이터를 조작해 차를 흔드는 공격을 할 수 있거든요. 특히 제어 입력 채널에 지수적으로 커지는 가짜 데이터 주입(FDI) 공격이 들어오면 차가 중심을 잃기 쉬운데요. 연구진은 이런 공격이 들어와도 차가 안정적으로 움직일 수 있는 새로운 제어 틀을 고민해 봤다는 겁니다.",
            "easy2_title": "공격의 정체를 몰라도 차가 스스로 안정성을 찾게 만들었어요",
            "easy2_desc": "연구진은 기존의 강건 제어 방식에 실시간으로 적응하는 보상 항을 더한 새로운 틀을 제안했는데요. 공격이 얼마나 센지 미리 알지 못해도 차가 스스로 공격을 감지하고 대응하며 안정성을 유지하게 만든 거예요. 결과적으로 공격을 받아도 차의 추적 오차가 일정 범위 안에서 유지되도록 보장한다는 점이 달라진 부분입니다.",
            "topic": "악성 데이터 주입 공격 환경에서 자율주행차의 안정성을 보장하는 새로운 제어 프레임워크를 제안했어요.",
            "one_line": "악성 데이터 공격에 대응하는 자율주행차 제어 틀을 개발했어요.",
            "topic_tag": "제어·로봇",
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
            "tag": "제어·로봇",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "James Robinson, Xiayang Wang, Caiwen Ding, Shan Zuo",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35927"
        },
        {
          "canon_id": "2612.35732",
          "title": "Physics-Aware Action Shaping for Safe Reinforcement Learning of Tilt-Rotor VTOL Velocity Control",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35732"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "속도 명령이 한계를 넘어도 제어가 안 됐거든요",
            "easy1_desc": "자율비행체(AAV) 제어에서 강화학습(RL)이 내리는 속도 명령을 그냥 두면 기체가 실제로 감당할 수 있는 범위를 넘어서기 쉬운데요, 특히 틸트 로터 수직이착륙기(VTOL) 같은 기체는 로터 기울기와 기울임 상태에 따라 가능한 행동 범위가 계속 바뀐다는 문제가 있어요. 기존 안전 강화학습 방법들은 이런 한계를 에이전트 몰래 숨겨서 처리하거나 벌칙으로만 다스려 왔거든요. 쉽게 말하면, 기체가 감당할 수 있는 진짜 물리적 한계를 미리 알려주지 않고 엇나가면 때리는 식이었다는 말이에요.",
            "easy2_title": "물리적 한계를 미리 깎아주는 모듈을 붙여 봤는데요",
            "easy2_desc": "연구진은 그래서 기체가 멈출 수 있는 최대 속도를 매 순간 계산해서 에이전트의 명령을 그 안으로 깎아주는 물리 기반 행동 성형(Physics-Aware Action Shaper) 모듈을 사이에 두기로 했는데요, 쌍둥이 지연 심층 결정적 정책 경사(TD3) 알고리즘을 고치지 않고 그대로 쓴 것이 특징이에요. 그 결과 5단계 커리큘럼 시뮬레이션에서 4개 시드가 첫 번째 관문을 99.5에서 100% 무사고로 통과했다는 거예요. 이 모듈을 빼면 어떤 정책도 학습하지 못하거나 관문을 통과하지 못한다는 단점이 있는데, 대신 안전하게 한계를 지키며 학습할 수 있다는 장점이 함께 따라온다는 겁니다.",
            "topic": "수직이착륙기(VTOL) 속도 제어를 안전하게 만들기 위해 물리적 한계를 반영하는 행동 성형 모듈을 제안하고 그 성능을 시뮬레이션으로 확인했다는 거예요.",
            "one_line": "물리적 한계를 반영하는 행동 성형 모듈로 VTOL 제어를 안전하게 만들었어요.",
            "topic_tag": "제어·로봇",
            "limit": "이번에 측정된 폐루프 안전성은 명목상의 시뮬레이션 환경에서 확인된 것이라는 한계가 있어요."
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
            "tag": "제어·로봇",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Wan Faris Aizat Wan Aasim, Ahmad Mahmood, James Richard Forbes, Mohamed Okasha",
          "categories": [
            "eess.SY",
            "cs.RO",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35732"
        },
        {
          "canon_id": "2612.35569",
          "title": "Differentiable Thermal Proxies for Face-to-Face 3D Placement with PINN Audit",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35569"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "3D 반도체는 열 관리가 어려워 배치가 늦어지는 문제가 있어요",
            "easy1_desc": "3차원 적층(3D integration) 기술은 회로 밀도를 높여주지만, 수직으로 열이 전달되는 현상 때문에 발열 문제가 심각하거든요. 기존의 배치 알고리즘은 배선 길이와 밀도만 주로 따지다 보니, 열 검증은 배치가 다 끝난 뒤에야 이뤄지는 게 보통이에요. 배치가 다 끝난 후에 열이 집중된 곳을 발견하면, 이미 회로를 옮기기엔 너무 늦다는 한계가 있다는 겁니다.",
            "easy2_title": "열을 미리 계산해서 배치하면 성능과 온도를 동시에 잡을 수 있어요",
            "easy2_desc": "그래서 연구진은 배치 과정 중에 열을 미리 계산할 수 있는 대리 모델을 넣어 봤는데요, 배치가 끝난 뒤에는 3D PINN(물리 기반 신경망)을 써서 열을 다시 한번 꼼꼼하게 검증하는 방식을 택했어요. 이렇게 했더니 배치 도중에 열이 몰리는 곳을 스스로 분산시키면서, 배선 길이는 최대 32%까지 줄이고 칩의 최고 온도와 95분위 온도는 최대 18%까지 낮췄다는 거예요. 쉽게 말하면, 설계 단계부터 열을 고려해 효율을 크게 높인 셈이에요.",
            "topic": "3차원 반도체 설계 과정에서 열 문제를 해결하기 위해 미분 가능한 열 대리 모델을 도입하고 PINN을 활용해 검증하는 방법이에요.",
            "one_line": "3D 반도체 배치 과정에 열 대리 모델을 넣어 발열과 배선 길이를 개선했어요.",
            "topic_tag": "반도체·하드웨어",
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
            "tag": "반도체·하드웨어",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Xiao Wang",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35569"
        },
        {
          "canon_id": "2612.35558",
          "title": "STELLAR-3D: A Structured Thermal- and Warpage-aware LLM-aided Floorplanning Framework for 3D ICs",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35558"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "3D 반도체는 성능은 좋은데 열 관리가 너무 어렵거든요",
            "easy1_desc": "반도체 공정이 미세해지면서 3D 집적회로(3D IC)가 전력 효율이나 성능 면에서 유리해졌는데요, 문제는 층이 쌓이면서 열이 뭉치거나 휘어지는 열 변형(thermal warpage) 같은 복잡한 물리적 현상이 생긴다는 거예요. 기존 2D 방식보다 고려할 게 훨씬 많아진 셈인데, 성능을 챙기려니 열 문제가 터지고 열을 잡으려니 성능이 떨어지는 어려운 상황에 놓인 겁니다. 쉽게 말하면, 성능과 신뢰성 사이에서 아주 까다로운 줄타기를 해야 하는 상황이라는 말이에요.",
            "easy2_title": "거대언어모델을 써서 반도체 배치 설계를 똑똑하게 바꿨어요",
            "easy2_desc": "그래서 연구진은 거대언어모델(LLM)을 활용한 최적화 프레임워크인 STELLAR-3D를 제안했는데요, 이 모델이 반도체 배치 수정안을 스스로 제안하고 평가 도구가 그 결과를 다시 피드백해 주는 순환 구조를 만들었어요. 이렇게 하면 열 문제와 배치 효율을 동시에 잡으면서 반복적으로 설계를 다듬을 수 있거든요. 실제로 실험해 봤더니 핫스팟 온도와 열 변형을 각각 3.8%, 3.6% 줄이는 성과를 냈다고 주장했어요. 다만, 배선 길이(HPWL)가 평균 9% 정도 늘어나는 비용은 감수해야 한다는 점도 같이 밝혔습니다.",
            "topic": "3D 집적회로의 신뢰성을 높이기 위해 거대언어모델을 도입한 배치 설계 최적화 프레임워크에 관한 연구예요.",
            "one_line": "거대언어모델을 활용해 3D 반도체의 열 신뢰성을 높이는 배치 설계 최적화 기법을 제안했어요.",
            "topic_tag": "반도체·하드웨어",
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
            "tag": "반도체·하드웨어",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Haotian Lu, Jincong Lu, Shanmukh Racha, Sheldon X. -D. Tan",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35558"
        },
        {
          "canon_id": "2612.35557",
          "title": "Digital Twins for Manufacturing Machine Tools: Architecture and Validation Principles",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35557"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기계 공구용 디지털 트윈이 많아지는데 믿을 만한 기준은 모호했다",
            "easy1_desc": "연구진은 제조 분야에서 예측이나 모니터링을 하려고 디지털 트윈(DT)을 점점 많이 쓰는데, 막상 기계 수준에서 얼마나 믿을 수 있는지는 뚜렷하지 않았다고 봤어요. 그래서 이 논문에서는 제조용 공작기계를 위한 목적 맞춤형 구조와 도출 경로, 검증 체계를 만들어 봤는데요. 시뮬레이션이나 디지털 섀도(Digital Shadow) 같은 다른 개념들과 무엇이 다른지 물리적 연결이나 정보 흐름으로 명확히 갈라놓은 겁니다. 쉽게 말하면, 그동안 헷갈렸던 디지털 트윈의 진짜 기준을 뼈대부터 다시 세워 본 셈이에요.",
            "easy2_title": "목적에 맞는 구조와 검증 체계를 짜서 실제 CNC 플랫폼으로 시험해 봤다",
            "easy2_desc": "그래서 연구진은 실제 기계와 센서, 가상 표현, 제어 기능을 엮는 사이버-물리 체계(Cyber-Physical System)로 공작기계 디지털 트윈을 정의하고, 운동학·전기기계적·구조동역학·공정상호작용이라는 네 가지 검증 축을 세웠는데요. 이걸 Langmuir Systems MR-1 컴퓨터 수치 제어(CNC) 플랫폼에서 실제로 돌려봤다는 겁니다. 시험 결과 경로 6가지에서 평균 평면 오차가 0.37에서 1.10 mm로 나왔고, 63%에서 88%의 표본은 0.10 mm 안에 들어간다고 해요. 장점은 초기 운동학적 신뢰성을 어느 정도 확인했다는 건데, 대신 대기 상태 기준을 빼먹어서 전류 비교에서 진폭이나 파형 오차가 남았다는 한계도 같이 보인다는 겁니다.",
            "topic": "제조용 공작기계를 위한 목적 맞춤형 디지털 트윈 구조를 만들고, 실제 CNC 플랫폼을 통해 운동학 및 전기기계적 신뢰성을 검증한 연구예요.",
            "one_line": "공작기계 디지털 트윈 구조를 만들고 CNC로 검증했어요.",
            "topic_tag": "제어·로봇",
            "limit": "구조동역학과 공정 결합, 사이버 보안, 적응 제어 관련 주장은 현재 신뢰성 범위를 벗어나 있다고 해요."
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
            "tag": "제어·로봇",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Abhishek Hanchate, Vaishnavi Garudkar, Alice Queiroz, Pranav Sundar, Satish T. S. Bukkapatnam",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35557"
        },
        {
          "canon_id": "2612.37602",
          "title": "AlienLab: Discovering Counterfactual Scientific Laws through Visually Grounded Experimentation",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.37602",
            "arxiv": "https://arxiv.org/abs/2612.37602"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 28,
          "score": 3.8,
          "score_why": "추천 28 → +2.8 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI가 실험으로 새로운 과학 법칙을 찾는지 평가할 벤치마크가 없었습니다",
            "easy1_desc": "연구진은 AI 에이전트가 직접 실험을 수행하며 새로운 과학 법칙을 발견할 수 있는지 평가하기 위해 AlienLab이라는 벤치마크를 도입했는데요. 물리, 화학, 생물, 지구과학 분야의 대학 수준 실험을 바탕으로 116개의 3D 실험실을 짓고 인스턴스 3개씩 총 348개를 구성했다는 거예요. 기존 벤치마크와 비교하면 실제 실험실처럼 기기를 조작하고 외계 법칙을 찾아낸다는 점이 다르거든요. 쉽게 말하면, AI가 스스로 눈으로 보고 실험하며 법칙을 찾아내는지 시험할 무대를 만든 셈이라는 말이에요.",
            "easy2_title": "실험실 무대를 만들고 20개 모델을 시험해 성능 차이를 확인했습니다",
            "easy2_desc": "그래서 연구진은 20개 모델을 평가해 보니 최고 성능의 독점 모델과 오픈웨이트 모델 사이에 큰 성능 격차가 있다는 점을 확인했는데요. GPT-6.3-Astra는 인스턴스의 80.2%를 완료한 반면, 최고 오픈웨이트 모델인 DeepSeek-V4.1-Flash-1214는 14.7%만 완료했다고 밝혔어요. 더 많은 추론 노력을 들일수록 모든 모델의 성능이 좋아진다는 장점도 있는데, 대신 오픈웨이트 모델들은 이미지를 잘못 읽고 실험실에 없는 변화를 주장한다는 단점도 같이 나타난다는 겁니다.",
            "topic": "AI 에이전트가 직접 실험을 통해 새로운 과학 법칙을 발견할 수 있는지 평가하는 벤치마크인 AlienLab을 소개하고, 20개 모델의 성능을 평가한 연구예요.",
            "one_line": "AI 과학자의 실험 기반 법칙 발견 능력을 평가하는 벤치마크를 개발하고 모델들을 시험했어요.",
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
          "authors": "Wangyu Feng, Ziyu Chen, Zheyuan Yang, Caiyu Qu, Justice Ou, Arman Cohan, Yilun Zhao",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.37602"
        },
        {
          "canon_id": "2612.36271",
          "title": "RwR: Reconstructing High-Resolution Features without Reconstruction Loss",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.36271",
            "arxiv": "https://arxiv.org/abs/2612.36271"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 25,
          "score": 3.5,
          "score_why": "추천 25 → +2.5 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 업샘플러는 엉뚱한 지름길에 의존하고 있었습니다",
            "easy1_desc": "보통 비전 파운데이션 모델(VFM)의 저해상도 특징을 고해상도로 키울 때 커널이라는 부품을 쓰는데요, 기존 방법들은 결과물만 보고 커널을 대충 감독해 왔거든요. 그러다 보니 색상이나 위치 같은 겉핥기식 지름길에 빠지기 쉽다는 문제가 있었던 겁니다. 연구진은 진짜 필요한 게 무엇인지 살펴봤는데요, 의미가 통하는 곳끼리 모아 주는 이상적인 커널이 이미 존재한다는 걸 찾아냈다는 말이에요.",
            "easy2_title": "정답 커널을 직접 감독하는 RwR 방식을 제안했습니다",
            "easy2_desc": "그래서 연구진은 복원 손실 없이 복원하는 RwR이라는 새로운 방식을 내놓았는데요, 정답에 해당하는 오라클 커널을 이용해 예측된 커널을 직접 가르치는 방식이랍니다. 이렇게 했더니 여러 모델에서 두루 쓰일 수 있는 커널을 학습하게 되어서, 기존의 어떤 업샘플러보다도 뛰어난 성능을 보여준다는 거예요. 겉모습 대신 의미가 통하는 영역을 잘 살린다는 장점이 생겼는데, 앞으로 다양한 비전 작업에 얼마나 넓게 쓰일지는 지켜봐야 한다는 셈이에요.",
            "topic": "시각 파운데이션 모델의 범용 특징 업샘플링 성능을 높이기 위해 오라클 커널을 직접 감독하는 RwR 학습법을 제안한 연구예요.",
            "one_line": "오라클 커널로 직접 감독하는 RwR 학습법을 제안했어요.",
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
          "authors": "MinKyu Lee, Eunseo Koh, Kangmin Seo, Hyun-Cheol Kim, Hyon-Gon Choo, Jae-Pil Heo",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.36271"
        },
        {
          "canon_id": "2612.35410",
          "title": "BeyondDRC: Stress-Testing LLM Agents Against Human Experts in Analog IC Layout",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35410"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-23",
          "backlog": true,
          "hf_upvotes": 34,
          "score": 3.4,
          "score_why": "추천 34 → +3.4",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기본 검증만 통과한다고 좋은 회로 설계가 아니더라고요",
            "easy1_desc": "인공지능(AI)이 설계한 아날로그 집적회로(IC)가 기존의 설계 규칙 검증을 통과하는 건 기본인데요, 문제는 이렇게 검증을 마친 설계라도 실제 환경에서 발생하는 물리적 스트레스나 신뢰성 문제에는 취약할 수 있다는 거예요. 기존의 평가 방식은 단순히 눈에 보이는 규격이나 면적만 따질 뿐, 회로가 얼마나 튼튼하게 버티는지는 제대로 짚어내지 못했거든요. 쉽게 말하면, 겉보기엔 멀쩡해 보여도 실제로는 금방 고장 날 수 있는 설계가 많다는 말이에요.",
            "easy2_title": "사람 전문가와 비교해 보니 AI 설계의 한계가 드러났어요",
            "easy2_desc": "연구진은 30개의 아날로그 회로를 바탕으로 사람 전문가가 직접 설계한 결과물과 AI 에이전트의 설계를 비교하는 새로운 벤치마크인 BeyondDRC를 만들었는데요, 이를 통해 5가지 물리적 스트레스 테스트를 수행해 봤어요. 그 결과, AI 모델들은 기본적인 검증은 잘 통과했지만, 스트레스 테스트에서는 94.5%가 사람 전문가보다 낮은 성능을 보였다는 거예요. 특히 비아(via) 중복 설계 같은 부분에서 AI가 거의 모든 설계를 놓치고 있었는데, 결국 사람 전문가가 AI보다 스트레스 승률에서 15.0% 포인트 더 앞선다는 사실을 확인했어요.",
            "topic": "아날로그 집적회로 설계에서 AI 에이전트의 성능을 물리적 스트레스 관점에서 평가하고 사람 전문가와 비교한 연구예요.",
            "one_line": "아날로그 회로 설계 AI의 신뢰성을 평가하는 벤치마크를 만들고 성능을 분석했어요.",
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
          "authors": "Xintian Li, Zhishuai Zhang, Lu Jie",
          "categories": [
            "cs.AI"
          ],
          "comments": 2,
          "pdf": "https://arxiv.org/pdf/2612.35410"
        },
        {
          "canon_id": "2612.31345",
          "title": "AuroRUA: Training VLMs into Open-Source Robot-Use Agents with Reflective Fine-Tuning",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.31345",
            "arxiv": "https://arxiv.org/abs/2612.31345"
          },
          "published": "2026-12-18",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 22,
          "score": 3.2,
          "score_why": "추천 22 → +2.2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "로봇을 위한 오픈소스 모델을 어떻게 만들지 고민했어요",
            "easy1_desc": "지금까지는 기업이 독점한 비전 언어 모델(VLM)이 로봇 조종에서 뛰어난 성능을 보였지만, 누구나 쓸 수 있는 오픈소스 로봇 에이전트를 어떻게 학습시켜야 할지는 여전히 풀리지 않은 숙제였거든요. 연구진은 이 문제를 해결하기 위해 AuroRUA라는 로봇 에이전트를 제안했는데요. 이 모델은 로봇이 학습하기 쉬우면서도 어려운 작업을 수행할 수 있도록 돕는 도구 세트와 효과적인 스스로 학습하는 체계를 갖춘 게 특징이에요.",
            "easy2_title": "실수를 스스로 되돌아보며 학습하는 방법을 도입했어요",
            "easy2_desc": "연구진은 로봇이 자신의 실패를 통해 배우는 반성적 미세 조정(ReF^2T)이라는 방식을 도입했는데요. 로봇이 처음부터 무작정 탐색하는 게 아니라, 실패한 지점부터 다시 시작하고 감사 에이전트의 조언을 받아 더 나은 해결책을 찾는 방식이에요. 이렇게 학습했더니 시뮬레이션 환경에서 배운 로봇이 실제 환경의 새로운 물체나 작업까지 잘 다루게 됐거든요. 기존 방식보다 5에서 50배 정도 더 빠르게 작업을 수행한다는 장점도 있습니다.",
            "topic": "로봇 조종을 위한 오픈소스 비전 언어 모델인 AuroRUA의 학습 방법과 성능을 다루고 있어요.",
            "one_line": "반성적 학습 방식을 적용한 오픈소스 로봇 에이전트를 개발했어요.",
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
          "authors": "Rui Li, Zexin He, Chengkai Jin, Zhi Hou, Xingang Pan",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.31345"
        },
        {
          "canon_id": "2612.36911",
          "title": "KV Revisit --- Write Less, Reuse More on Multi-User Ascend Appliances",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36911"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 3.0,
          "score_why": "키워드 1개(HBM) → +2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [
            "HBM"
          ],
          "ai": {
            "easy1_title": "여러 사람이 쓸 때 세션마다 기억해 두는 공간이 꼬이는 게 문제였어요",
            "easy1_desc": "여러 사용자가 AI 에이전트 기기를 쓸 때 서버의 정해진 메모리 안에서 요청을 처리해야 하는데요, 원래 방식은 세션이 언제 다시 돌아올지 따지지 않고 필요한 키-값(KV) 블록을 일단 다 적어두는 셈이에요. 메모리가 가득 차서 세션끼리 자리를 다투다 보면 다른 세션이 나중에 바로 써야 할 앞부분까지 쫓겨나서 결국 다시 계산해야 하거든요. 쉽게 말하면, 먼저 썼다고 꼭 필요한 데이터까지 밀려나서 낭비가 생기는 문제라는 말이에요.",
            "easy2_title": "기억해 둘지 고르는 정책을 바꿨더니 메모리 쓰기가 크게 줄었어요",
            "easy2_desc": "그래서 연구진은 세션이 멈췄을 때 전체 풀에서 본 프롬프트 블록 개수를 바탕으로 저장할지 정하는 세션 인식 쓰기 허용 정책인 KV 리비짓(KV Revisit)을 제안했는데요, 메모리가 빽빽한 상황에서 실험해 보니 원래 방식보다 DRAM 쓰기는 57.57% 줄고 사전 채우기 토큰은 17.50% 줄었다고 해요. 하드웨어 시험에서는 첫 토큰까지 걸리는 시간이 최대 19.50% 줄어드는 장점이 있는데, 대신 어떤 세션을 먼저 남길지 따져보는 과정이 더해진다는 점도 같이 볼 수 있는 겁니다.",
            "topic": "다중 사용자 환경에서 대규모 언어 모델(LLM) 추론 성능을 높이기 위해 세션 인식 쓰기 허용 정책을 제안한 내용이에요.",
            "one_line": "다중 사용자 LLM 추론을 위한 세션 인식 쓰기 허용 정책을 제안하고 성능을 확인했어요.",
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
          "authors": "Ya Zhang, Junyi Zhang, Yangming Xu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36911"
        },
        {
          "canon_id": "2612.35756",
          "title": "DemandKV: Learned Sparse Attention with Tiered KV Caching for LLM Serving",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35756"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 3.0,
          "score_why": "키워드 1개(HBM) → +2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [
            "HBM"
          ],
          "ai": {
            "easy1_title": "대화가 길어지면 메모리가 넘치는 게 문제였어요",
            "easy1_desc": "코딩 에이전트나 문서 도우미 같은 멀티턴 대화형 대형 언어 모델(LLM) 응용 프로그램은 키-밸류(KV) 캐시가 커져서 그래픽 처리 장치(GPU) 고대역폭 메모리(HBM) 한도를 자주 넘기게 되는데요. 전체 KV 기록을 호스트 주 기억 장치(DRAM)로 옮기면 용량은 넉넉해지지만, 촘촘한 주의 집중 방식은 느린 주변 장치 연결선(PCIe) 때문에 병목이 생긴다는 말이에요. 듬성듬성 골라 쓰는 희소 주의 집중 방식을 쓰면 속도를 높일 수 있지만, 기존 방법들은 실제 코딩이나 에이전트 작업에서 정확도가 떨어지는 단점이 있었던 겁니다.",
            "easy2_title": "필요한 부분만 골라 담는 방식을 새로 만들었어요",
            "easy2_desc": "그래서 연구진은 얼린 가중치 위에 학습 기반 희소 주의 집중과 수요 페이징 방식을 합친 서버 시스템인 디맨드케이브이(DemandKV)를 선보였는데요. 이 시스템은 전체 KV 기록은 호스트 DRAM에 두고 토큰당 68바이트의 작은 경로 지정 색인만 GPU HBM에 유지해서 정확도를 지킨다고 해요. GPU와 호스트 사이의 빈틈없는 자료 전송 덕분에 서비스 수준 목표(SLO)를 만족하는 요청 용량이 에이전트 전용 장치보다 최대 1.81배 늘어나는 장점이 있는데, 대신 시스템 구조가 복잡해진다는 점도 함께 따라온다는 겁니다.",
            "topic": "대형 언어 모델 서비스에서 메모리 한계를 극복하기 위해 학습 기반 희소 주의 집중과 키-밸류 캐시를 합친 디맨드케이브이 시스템을 제안하고 그 성능을 확인한 연구예요.",
            "one_line": "메모리 한계를 극복하는 희소 주의 집중 기반 KV 캐시 서버 시스템을 개발했어요.",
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
          "authors": "Chao Fei, Panos Kalnis",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35756"
        },
        {
          "canon_id": "2612.36757",
          "title": "Scene-to-Scene Translation in 3D with Video Generative Priors",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.36757",
            "arxiv": "https://arxiv.org/abs/2612.36757"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 19,
          "score": 2.9,
          "score_why": "추천 19 → +1.9 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "3D 장면을 바꿀 때마다 짝이 맞는 데이터를 모으기가 너무 어려웠어요",
            "easy1_desc": "3D 장면의 모습을 여러 각도에서 일관되게 바꾸려면, 수정 전후가 짝을 이루는 데이터가 많이 필요한데요. 문제는 이런 데이터를 대규모로 모으는 과정 자체가 병목 현상을 일으켜서 연구에 걸림돌이 된다는 거예요. 쉽게 말하면, 데이터를 구하는 게 너무 힘들어서 3D 장면 편집을 자유롭게 하기 어려웠다는 말이에요.",
            "easy2_title": "영상 생성 기술을 활용해 데이터를 따로 모으지 않고도 3D 장면을 바꿨어요",
            "easy2_desc": "연구진은 S2S3D라는 통합 프레임워크를 개발해서, 몇 개의 기준 장면만 편집한 뒤 비디오 생성 사전 지식을 활용해 다른 각도로 퍼뜨리는 방식을 썼거든요. 이렇게 하면 편집하지 않은 영상으로도 모델을 미세 조정할 수 있어서, 굳이 짝을 맞춘 데이터를 대량으로 모을 필요가 없다는 거예요. 결과적으로 예술적 스타일 변환이나 조명 수정 같은 다양한 작업을 별도의 재학습 없이도 기존 전문 방법들과 대등하게 수행할 수 있게 됐습니다.",
            "topic": "비디오 생성 사전 지식을 활용하여 3D 장면의 일관된 변환을 수행하는 통합 프레임워크 S2S3D에 관한 연구입니다.",
            "one_line": "비디오 생성 모델을 활용해 3D 장면 변환 프레임워크를 개발했어요.",
            "topic_tag": "영상·음성·멀티모달",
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
            "tag": "영상·음성·멀티모달",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yuheng Liu, Xinke Li, Lingxiao Li, Ning Yu, Xiaohui Xie, Paul Debevec, Roshni Cooper, Yiwei Zhao",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.36757"
        },
        {
          "canon_id": "2612.35523",
          "title": "States Before Pixels: Large-scale Text-to-Video Generation in Representation Space",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.35523",
            "arxiv": "https://arxiv.org/abs/2612.35523"
          },
          "published": "2026-12-21",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 19,
          "score": 2.9,
          "score_why": "추천 19 → +1.9 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "픽셀이 아니라 상태를 먼저 만들면 되지 않을까",
            "easy1_desc": "영상 생성 모델을 만들 때 겉모습인 픽셀부터 그리지 않고, 장면의 의미와 움직임을 담은 표현 상태(representation state)를 먼저 다루는 방식을 시도해 봤는데요. 기존에는 픽셀 차원이 워낙 크고 복잡해서 표현 공간에서 영상을 직접 만드는 연구가 거의 없었다는 겁니다. 뭔 소리냐면, 영상의 뼈대와 알맹이를 먼저 짜 맞추고 나중에 껍데기를 씌우는 식이라는 말이에요.",
            "easy2_title": "세계 상태를 먼저 만들고 화면으로 바꾸는 두 단계 방식을 썼습니다",
            "easy2_desc": "그래서 연구진은 월드플로우(WorldFlow)라는 방법을 제안했는데요, 첫 번째 단계에서는 텍스트에 맞춰 비디오 제파(V-JEPA) 공간에서 잠재 세계 상태를 직접 만들고, 두 번째 단계에서는 브이에이이(VAE) 공간을 써서 높은 품질의 영상으로 바꿔 렌더링한다는 거예요. 핵심 의미와 구조를 먼저 잡아두고 세밀한 시각 디테일은 복원용 공간에서 따로 채우는 장점이 있는데, 대신 두 단계를 거쳐야 한다는 구조적 복잡함도 함께 따라온다는 겁니다.",
            "topic": "비디오 기초 모델의 표현 공간에서 텍스트로 대규모 영상을 만들어내는 월드플로우 기법을 제안하고 그 타당성을 입증한 내용이에요.",
            "one_line": "표현 공간에서 텍스트로 영상을 만드는 월드플로우 기법을 제안했어요.",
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
          "authors": "Tianxing Wu, Yuanzheng Ci, Kaixin Ding, Xin Tao, Pengfei Wan, Ziwei Liu",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.35523"
        },
        {
          "canon_id": "2612.37737",
          "title": "VOVR: Effective Vision-Only Video Restoration",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.37737",
            "arxiv": "https://arxiv.org/abs/2612.37737"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 18,
          "score": 2.8,
          "score_why": "추천 18 → +1.8 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 모델은 텍스트에 너무 의존해서 문제가 생겼어요",
            "easy1_desc": "기존의 영상 복원 기술들은 대부분 텍스트와 이미지를 함께 학습한 모델을 가져와서 썼는데요. 그러다 보니 영상의 시간적 흐름이 자연스럽지 않거나 세부적인 묘사가 떨어지는 문제가 생기곤 했거든요. 게다가 텍스트 기반 모델은 원래 무언가를 새로 만들어내는 데 집중하다 보니, 입력된 영상의 원래 모습을 충실하게 살리는 게 어렵다는 단점이 있습니다. 쉽게 말하면, 텍스트 정보가 오히려 영상 복원의 정확도를 방해하는 셈이에요.",
            "easy2_title": "텍스트 없이 영상 정보만으로 복원하는 모델을 만들었어요",
            "easy2_desc": "연구진은 텍스트 도움 없이 오직 시각 정보만으로 영상을 복원하는 VOVR 모델을 제안했는데요. 먼저 양방향 비디오 오토인코더를 학습시켜 영상의 시간적 맥락을 파악하고, DINOv2 같은 시각 인코더와 광학 흐름 네트워크를 써서 입력 영상의 특징을 뽑아냈어요. 이렇게 뽑은 정보로 확산 변환기(DiT)를 안내하니, 결과적으로 영상의 세부 묘사는 살리면서 시간적 일관성까지 챙길 수 있게 된 겁니다. 한 번의 추론만으로도 기존 최고 성능 모델들과 견줄 만큼 뛰어난 품질을 보여준다는 게 연구진의 주장이에요.",
            "topic": "텍스트 기반 모델의 한계를 극복하기 위해 시각 정보만 활용하는 영상 복원 모델 VOVR을 개발했어요.",
            "one_line": "시각 정보만 활용하는 영상 복원 모델 VOVR을 개발했어요.",
            "topic_tag": "영상·음성·멀티모달",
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
            "tag": "영상·음성·멀티모달",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yujing Sun, Rongyuan Wu, Lingchen Sun, Shuaizheng Liu, Zhengqiang Zhang, Lei Zhang",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.37737"
        },
        {
          "canon_id": "2612.10888",
          "title": "ProxyEditor: Learning Task-Agnostic Video Editing via Edit-Local Executable 3D Proxies",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.10888",
            "arxiv": "https://arxiv.org/abs/2612.10888"
          },
          "published": "2026-12-21",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 17,
          "score": 2.7,
          "score_why": "추천 17 → +1.7 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 동영상 편집기는 시간 흐름이나 물리적 상호작용 같은 어려운 작업을 풀기 어려웠습니다",
            "easy1_desc": "최신 동영상 편집 도구들은 화면의 공간이나 외형을 바꾸는 일은 잘 해내지만, 시간 흐름을 맞추거나 원인과 결과를 따져야 하는 복잡한 작업에서는 여전히 어려움을 겪는다고 해요. 픽셀 공간 안에서 여러 단계의 움직임이나 물리적 상호작용, 3D 구조 변화를 한꺼번에 다루려다 보니 계획과 렌더링이 서로 엉켜 버리기 때문이라는 겁니다. 뭔 소리냐면, 화면을 직접 고치려다 보니 전체적인 움직임의 순서를 잡기가 너무 복잡해졌다는 말이에요.",
            "easy2_title": "계획과 렌더링을 따로 떼어 내어 실행 가능한 3D 대행 모델을 만들었습니다",
            "easy2_desc": "그래서 연구진은 계획 세우기와 화면 그리기를 서로 떼어 내는 프록시에디터(ProxyEditor)를 선보였는데요, 멀티모달 코딩 에이전트가 3D 코드로 움직임과 물리적 접촉을 먼저 계획한 뒤 이를 바탕으로 영상을 만들어 낸다는 겁니다. 전체 3D 장면을 다 만드는 대신 수정이 필요한 부분만 골라 내어 비용을 20배 이상 줄였다고 하는데요, 장점은 상용 편집기들을 뛰어넘는 뛰어난 성능을 보여 준다는 점인데 대신 편집에 필요한 구조적 차이를 따로 계산해야 한다는 번거로움도 같이 따라온다는 겁니다.",
            "topic": "실행 가능한 3D 대행 모델을 활용해 복잡한 동영상 편집 작업을 효과적으로 수행하는 프록시에디터 개발에 관한 내용이에요.",
            "one_line": "3D 대행 모델을 이용해 동영상 편집을 효율적으로 수행하는 프록시에디터를 개발했어요.",
            "topic_tag": "영상·음성·멀티모달",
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
              "easy1_title 한 줄 아님/너무 김(49자)"
            ],
            "flags": [],
            "tag": "영상·음성·멀티모달",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yuanhong Zheng, Boyang Xia, Rui Wang, Ruichuan An, Jungang Li, Shujie Li, Yifan Zhang, Siyi Qian, Yuanxing Zhang, Wentao Zhang",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.10888"
        },
        {
          "canon_id": "2612.37522",
          "title": "Whole-Body Coordination in Mobile Manipulation: When, How, and to What End?",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.37522",
            "arxiv": "https://arxiv.org/abs/2612.37522"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 16,
          "score": 2.6,
          "score_why": "추천 16 → +1.6 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "손과 몸을 따로 보지 않고 함께 움직이는 전신 협응을 살펴봤어요",
            "easy1_desc": "모바일 매니퓰레이션(이동형 로봇 조작)에서 가장 중요한 전신 협응 문제를 다뤄봤는데요, 손이 닿는 위치와 몸의 움직임이 서로 영향을 주기 때문에 둘을 함께 고려해야 한다는 말이에요. 문을 열 때 손을 뻗기 좋은 위치가 당기기에는 좁을 수 있어서 로봇이 비켜서거나 뒤로 물러나야 하는 셈이에요. 기존 연구들은 모바일 로봇을 형태나 학습법별로 따로따로 다뤘지만, 이제는 모듈 경계가 흐려지면서 협응 방식을 비교하는 일이 중요해졌다는 겁니다.",
            "easy2_title": "계획과 제어의 역할을 나누어 언제 전신 협응이 필요한지 분석했어요",
            "easy2_desc": "그래서 연구진은 계획, 행동, 제어(PAC)의 기능을 수행하는 모듈과 책임을 어떻게 나누어야 할지 살펴봤는데요, 제어기가 무엇을 담당하느냐에 따라 로봇이 팔과 몸통을 함께 예측할지 손 목표치만 낼지가 달라진다는 거예요. 실제와 시뮬레이션 데이터를 활용해 로봇이 어떻게 협응을 학습하는지 검토하고, 실제 응용에서 전신 협응이 정말 필요한 순간과 실용적 이점을 분석했어요. 협응이 신뢰성을 제한하는 남은 과제도 함께 짚어 보았다는 겁니다.",
            "topic": "모바일 매니퓰레이션 로봇에서 전신 협응의 역할과 분배 방식, 학습 방법을 종합적으로 검토한 연구예요.",
            "one_line": "모바일 로봇의 전신 협응 구조와 학습 방식을 종합적으로 검토했어요.",
            "topic_tag": "제어·로봇",
            "limit": "전신 협응의 신뢰성을 제한하는 열린 과제들이 남아 있다고 연구진은 밝혔어요."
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
            "tag": "제어·로봇",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Douyu Wu, Yinghua Hong, Gengxiong Zhuang, Zhixu Yue, Zhiyuan Zhu, Hong-Wei Ding, Ji Wu, Xirui Li, Shu Han, Fengyuan Yang, Jinli Liao, Luying Huang, Qingqiu Huang, Tong Wu, Gui-Song Xia, Xiaoqing Ye",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.37522"
        },
        {
          "canon_id": "2612.36522",
          "title": "Benchmarking Multi-Teacher On-Policy Distillation for Practical Capability Consolidation",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.36522",
            "arxiv": "https://arxiv.org/abs/2612.36522"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 15,
          "score": 2.5,
          "score_why": "추천 15 → +1.5 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "여러 선생님의 지식을 하나로 합치는 과정이 체계적이지 않았어요",
            "easy1_desc": "거대 언어 모델(LLM)을 학습시킬 때 여러 분야의 전문가 모델을 하나로 합치는 다중 교사 온-정책 증류(MOPD) 기술이 산업계에서 많이 쓰이고 있는데요. 문제는 학계의 연구가 이런 실무적인 흐름을 따라가지 못하고 있다는 점이에요. 기존 연구들은 대부분 교사가 한 명인 경우만 다루거나, 서로 다른 데이터와 방식을 써서 비교하기가 어려웠거든요. 쉽게 말하면, 실무에서는 다들 열심히 쓰고 있는데 정작 무엇이 더 좋은 방법인지 따져볼 기준이 없었다는 말이에요.",
            "easy2_title": "10가지 방법을 직접 비교해 보니 숨겨진 차이가 드러났어요",
            "easy2_desc": "그래서 연구진은 6개 분야와 3가지 모델 크기를 아우르는 10가지 대표적인 증류 방법을 14개 벤치마크로 직접 비교해 봤는데요. 그 결과, 단순한 방법으로도 이미 교사 모델의 성능에 근접하지만, 수렴 속도나 학습 안정성 같은 측면에서는 큰 차이가 있다는 걸 확인했어요. 특히 단답형 질문에서는 성능이 비슷해 보여도, 여러 번 대화해야 하는 복잡한 작업에서는 성능이 크게 떨어지는 현상이 나타났거든요. 결국 겉으로 보이는 점수만 봐서는 안 된다는 사실을 밝혀낸 셈이에요.",
            "topic": "실무에서 쓰이는 다중 교사 온-정책 증류(MOPD) 기술의 성능을 10가지 방법론을 통해 체계적으로 분석하고 비교했어요.",
            "one_line": "10가지 증류 방법을 벤치마크하여 실무적 성능을 비교 분석했어요.",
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
          "authors": "Linhao Zhong, Huanyi Zheng, Liyang Li, Xuehao Wang, Duochao Shi, Haokai Zhang, Jiuhe Shu, Xiaoman Li, Hao Chen, Jingdong Chen, Chunhua Shen",
          "categories": [],
          "comments": 2,
          "pdf": "https://arxiv.org/pdf/2612.36522"
        },
        {
          "canon_id": "2612.35385",
          "title": "Exploiting Complementary Item Information for Generative Recommendation",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.35385",
            "arxiv": "https://arxiv.org/abs/2612.35385"
          },
          "published": "2026-12-21",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 15,
          "score": 2.5,
          "score_why": "추천 15 → +1.5 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "아이템 정보를 하나만 쓰니까 놓치는 게 많더라고요",
            "easy1_desc": "생성형 추천 시스템에서는 아이템을 숫자로 압축한 시맨틱 아이디(SID)를 쓰는데요, 이걸 하나만 쓰면 아이템 간의 다양한 관계를 다 담지 못한다는 문제가 있어요. 게다가 숫자로 바꾸는 과정에서 세밀한 정보가 사라지기도 하거든요. 쉽게 말하면, 정보가 너무 단순해서 추천의 정확도를 높이는 데 한계가 있다는 말이에요.",
            "easy2_title": "여러 관점을 섞어서 추천 성능을 끌어올렸어요",
            "easy2_desc": "그래서 연구진은 여러 개의 SID 관점을 동시에 활용하고, 사라진 정보를 보완할 밀집 표현(dense representation)을 더한 CVGR^2라는 모델을 만들었어요. 단순히 정보를 많이 넣는다고 성능이 좋아지지는 않아서, 먼저 각 관점의 능력을 키운 뒤에 합치는 LBF라는 학습 전략도 썼거든요. 그 결과 10개의 공개 데이터셋에서 기존 최고 모델보다 Recall@10 성능을 23.06% 높였다고 밝혔어요.",
            "topic": "다양한 아이템 정보와 관점을 결합해 생성형 추천 시스템의 성능을 개선하는 프레임워크를 제안했어요.",
            "one_line": "여러 SID 관점과 밀집 표현을 결합해 추천 성능을 높였어요.",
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
          "authors": "Zhongjin Zhang, Cong Fu, Jiazhi Xia",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.35385"
        },
        {
          "canon_id": "2612.16076",
          "title": "Video-CER: Annotation-Free Grounded Video Understanding via Counterfactual Evidence Rewards",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.16076",
            "arxiv": "https://arxiv.org/abs/2612.16076"
          },
          "published": "2026-12-10",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 15,
          "score": 2.5,
          "score_why": "추천 15 → +1.5 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "영상이랑 답은 맞히는데 왜 맞혔는지를 못 보여주니까 믿기가 어렵거든요",
            "easy1_desc": "비디오 질의응답 모델들이 정답은 곧잘 맞히는데 영상 어디를 보고 맞혔는지를 안 보여주니까 사람들이 믿기가 어렵다는 건데요. 이걸 잡으려고 시간대별로 짚어주는 방식을 쓰는데, 이 과정에 들어가는 시간 표시 작업이 비싸고 시끄러워서 늘리기가 힘들다는 말이에요. 쉽게 말하면, 정답은 맞히는데 근거를 찾는 과정이 너무 번거롭고 힘들다는 겁니다.",
            "easy2_title": "정답만 알려주면 반사실적 보상으로 알아서 근거 구간을 찾게 만들었는데요",
            "easy2_desc": "연구진은 정답 라벨만 가지고도 근거를 찾아내는 강화학습 틀인 Video-CER을 제안했는데요. 그 방법은 답을 내놓을 때 시간 구간을 같이 인용하게 만들고, 그 구간이 정말 답을 지탱하는지 반사실적 보상으로 평가하는 방식이에요. NExT-GQA에서는 7.6점, ReXTime에서는 7.2점이나 정확도가 올랐다는 장점이 있는데, 대신 시간 감독을 전혀 쓰지 않고도 위치를 찾아낸다는 점이 특징이라는 겁니다.",
            "topic": "시간 표시 작업 없이도 반사실적 보상 기반 강화학습을 통해 비디오 이해 모델의 근거 찾기 성능을 끌어올리는 Video-CER 프레임워크를 제안한 내용이에요.",
            "one_line": "시간 표시 없이 질문과 답만으로 영상 근거를 찾는 강화학습 틀을 제안했어요.",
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
          "authors": "Yeyao Tao, Liaoyaqi Wang, Elias Stengel-Eskin, Hong Xu",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.16076"
        },
        {
          "canon_id": "2612.33075",
          "title": "Understanding the \"Recursive\" in Recursive Self-Improvement: Lessons from Automated Kernel Optimization",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.33075",
            "arxiv": "https://arxiv.org/abs/2612.33075"
          },
          "published": "2026-12-20",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 14,
          "score": 2.4,
          "score_why": "추천 14 → +1.4 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 AI 코딩 에이전트가 성능 한계에 부딪혔던 이유",
            "easy1_desc": "코딩 에이전트가 하드웨어 병목 구간 주변만 반복해서 고치다 보니 더 나아가지 못하고 정체되곤 했는데요. 연구진은 실행 경험을 바탕으로 대상 커널뿐만 아니라 탐색을 이끄는 최적화 도구 자체까지 함께 개선하는 재귀적 자기 개선 방식을 살펴봤습니다. 쉽게 말하면, 고치는 방식을 스스로 갈고닦아서 더 강한 다음 단계의 최적화 도구를 만들어 낸다는 셈이에요.",
            "easy2_title": "두 개의 고리로 최적화 도구를 키우는 RSI-Kernel을 도입했더니",
            "easy2_desc": "그래서 연구진은 안쪽 고리에서 증거 기반으로 정교화하고 바깥쪽 고리에서 재사용 가능한 규칙을 뽑아내는 RSI-Kernel이라는 구조를 선보였는데요. 그 결과 QuantMatmul 작업에서 기존 코딩 에이전트보다 더 뛰어난 성능을 보였고, 새로운 연산자에서도 점수가 올랐다는 겁니다. 대신 초기 정책 학습에 약 1,600만 개의 토큰이 든다는 점도 있는데, 장점은 탐색 비용을 크게 줄이고 실제 서비스 환경에서도 속도가 빨라진다는 거예요.",
            "topic": "하드웨어 병목을 극복하기 위해 최적화 도구와 커널을 함께 개선하는 재귀적 자기 개선 프레임워크 RSI-Kernel을 제안하고 그 성능을 확인한 연구예요.",
            "one_line": "AI 가속기 커널 최적화를 위한 재귀적 자기 개선 프레임워크인 RSI-Kernel을 개발하고 성능을 검증했어요.",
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
              "one_line 62자"
            ],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Chenxu Zhang, Jianchao Tan, Jiayu Qin, Pingwei Sun, Zixu Jiang, Yuxuan Sun, Haolin Chu, Jiacheng Li, Qunchao Lin, Tao Zhang, Shipeng Bai, Chao Zhang, Kefeng Zhang, Yuchen Xie, Xunliang Cai",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.33075"
        },
        {
          "canon_id": "2612.36781",
          "title": "Mira-Action: Canonical Visual Action Maps for Robotic World Models",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.36781",
            "arxiv": "https://arxiv.org/abs/2612.36781"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 12,
          "score": 2.2,
          "score_why": "추천 12 → +1.2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "로봇 명령과 동영상이 서로 달라서 연결하기가 어렵다는 거예요",
            "easy1_desc": "사전 학습된 동영상 확산 모델(video diffusion models)은 움직임에 대한 정보를 많이 주는데요, 로봇이 쓰는 저차원의 명령은 시각적 표현과 바로 이어지지 않는다는 문제가 있거든요. 연구진은 로봇의 움직임을 픽셀에 맞춘 표준 좌표 지도(CCM, canonical coordinate maps)의 연속으로 표현하는 Mira-Action 방식을 소개했는데요. 각 로봇 픽셀이 고정된 기준 자세에서 표면 위의 점을 나타내기 때문에, 질감이나 조명에 상관없이 시간에 따라 일관되게 표면을 인코딩할 수 있다는 겁니다. 쉽게 말하면, 서로 다른 시각 정보와 로봇 명령을 픽셀 단위로 똑같이 맞추는 기초 작업을 먼저 했다는 말이에요.",
            "easy2_title": "표준 좌표 지도를 써서 로봇 행동을 예측하고 동영상도 함께 만든다는 겁니다",
            "easy2_desc": "그래서 연구진은 Mira-Action을 행동 조건부 세계 모델(action-conditioned world modeling)의 조건 신호이자 로봇 행동 예측의 목표로 삼았는데요. 이렇게 하면 RGB 동영상에서 행동을 복원하거나 미래 동영상과 시각적 행동 지도를 함께 예측할 수 있다는 거예요. 예측된 지도는 학습된 신경망 디코더나 최적화 기반 솔루션을 통해 실행 가능한 행동으로 바뀌는데, 최적화 방식은 추가 학습 없이도 표준 표면 대응을 활용한다는 장점이 있거든요. 대신 디코더를 쓰면 학습이 필요하다는 점도 같이 따라오는데, 로봇 종류가 달라도 공통된 시각 형식으로 쓸 수 있어서 확장성이 좋다는 겁니다.",
            "topic": "로봇의 움직임을 시각적 픽셀 기반의 표준 좌표 지도로 표현하여, 동영상 예측과 로봇 행동 제어의 성능을 높이는 Mira-Action 방법을 제안한 내용이에요.",
            "one_line": "시각적 표준 좌표 지도를 이용해 로봇 행동과 동영상을 함께 예측하는 Mira-Action을 개발함.",
            "topic_tag": "제어·로봇",
            "limit": "연구진은 추가적인 RGB-CCM 사전 학습 실험을 통해 Mira-Action의 확장 가능성을 제시했어요."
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
            "tag": "제어·로봇",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Zeyuan He, Tianjia Liu, Yang-Tian Sun, Zehuan Huang, Rui Wang, Yan-Pei Cao, Li Jiang, Xiaojuan Qi",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.36781"
        },
        {
          "canon_id": "2612.35151",
          "title": "Contrastive Self-Distillation from User Feedback",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.35151",
            "arxiv": "https://arxiv.org/abs/2612.35151"
          },
          "published": "2026-12-21",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 11,
          "score": 2.1,
          "score_why": "추천 11 → +1.1 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "사용자 피드백을 학습에 쓰려니 엉뚱한 신호가 섞이는 문제가 있었어요",
            "easy1_desc": "거대 언어 모델(LLM)은 사용자와 대화하며 많은 데이터를 쌓는데, 사용자가 뒤이어 보내는 메시지를 학습 신호로 활용하는 자기 증류(Self-distillation) 방식이 쓰이곤 합니다. 그런데 이 방식은 사용자가 보낸 메시지가 아닌, 단순히 빈 메시지나 상관없는 내용만으로도 모델의 점수가 크게 변하는 문제가 있었거든요. 결국 모델이 배워야 할 진짜 피드백과 상관없는 노이즈까지 함께 학습하게 된다는 말이에요. 쉽게 말하면, 학습 신호 속에 불필요한 정보가 섞여 들어가는 셈입니다.",
            "easy2_title": "진짜 피드백만 골라내려고 대조 학습 방식을 도입했어요",
            "easy2_desc": "연구진은 메시지와 상관없는 점수 변화가 더하기 형태로 들어온다는 점을 수학적으로 증명하고, 이를 제거하기 위해 CoSD(Contrastive Self-Distillation)라는 방식을 제안했습니다. 실제 메시지와 무작위로 뽑은 다른 메시지들의 점수 변화를 서로 대조해서, 공통으로 나타나는 노이즈를 상쇄시키는 원리예요. 외부 보상 모델이나 추가적인 데이터 주석 없이도 모델 성능을 높일 수 있다는 장점이 있거든요. 결과적으로 기존 SDPO 방식보다 더 나은 성능을 보여줬다는 겁니다.",
            "topic": "사용자 피드백을 활용한 자기 증류 학습에서 발생하는 시스템적 오류를 대조 학습으로 해결한 연구예요.",
            "one_line": "사용자 피드백의 노이즈를 제거하는 대조 자기 증류 학습법을 제안했어요.",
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
          "authors": "Changyue Wang, Qingyao Ai, Mo Yu, Blaze Chen, Weihang Su, Min Zhang, Yiqun Liu",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.35151"
        },
        {
          "canon_id": "2612.37516",
          "title": "RUA-Arena: Benchmarking Recursive Self-Improvement for Robot-Use Agents",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.37516",
            "arxiv": "https://arxiv.org/abs/2612.37516"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 9,
          "score": 1.9,
          "score_why": "추천 9 → +0.9 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "로봇 에이전트마다 연습하는 방식이 달랐는데 다른 환경에서도 잘 통하는지 몰랐거든요",
            "easy1_desc": "연구진은 로봇-유스 에이전트(RUAs, 파운데이션 모델과 코드·기술·메모리 도구를 묶어 스스로 고치게 만든 시스템)가 실제로 어떻게 스스로 나아지는지 살펴봤는데요, 기존에는 정해진 틀 안에서만 비교하거나 한 시스템 안에서만 좋아지는지 봐서 다른 환경으로 갈 때 잘 옮겨가는지는 알 수가 없었다는 말이에요. 그래서 서로 다른 도구 틀들이 연습한 곳을 벗어나 다른 곳에서도 그대로 통하는지 확인해 볼 필요가 있었다는 겁니다.",
            "easy2_title": "루아 아레나라는 틀을 만들어 비교해 봤더니 똑똑한 모델은 스스로 좋아져서 성공률이 높게 나타났습니다",
            "easy2_desc": "그래서 연구진은 실내 장면에 로봇과 모델, 도구 틀을 여러 개 섞어 총 4,410번의 실험을 해볼 수 있는 루아 아레나(RUA-Arena)라는 새로운 벤치마크를 내놓았는데요, 연습하고 멈춘 뒤 옮겨보는 과정을 거쳐 실험해 봤더니 성능이 좋은 기본 모델을 쓴 쪽은 홀드아웃 성공률이 68.9%까지 올랐지만 약한 모델은 제자리걸음을 했다는 거예요. 게다가 가장 잘 통하는 도구 틀도 기본 모델이 무엇이냐에 따라, 그리고 시간에 쫓기느냐에 따라 달라졌다는 점도 함께 확인했다는 겁니다.",
            "topic": "다양한 도구 틀을 가진 로봇-유스 에이전트들이 새로운 환경이나 조건으로 옮겨갔을 때 스스로 얼마나 잘 나아지는지 비교해 본 연구예요.",
            "one_line": "로봇 에이전트의 자기 개선 능력을 비교하는 루아 아레나를 개발해 실험했어요.",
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
              "easy2_title 한 줄 아님/너무 김(55자)"
            ],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Xingwu Zhang, Jingyi Zhang, Yuxi Wei, Fan Feng, Duanyang Du, Changxu Wei, Zhiyu Zheng, Dongzhou Cheng, Xiaojuan Qi, Jiangning Zhang, Jiaxing Huang",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.37516"
        },
        {
          "canon_id": "2612.36561",
          "title": "MedTrace: Step-Verifiable Data and Reinforcement Learning for Medical Image Reasoning",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.36561",
            "arxiv": "https://arxiv.org/abs/2612.36561"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 6,
          "score": 1.6,
          "score_why": "추천 6 → +0.6 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "결과만 맞히면 장땡인 방식이 의료 AI의 발목을 잡고 있어요",
            "easy1_desc": "기존의 의료용 시각-언어 모델(Med-VLM)은 최종 결과에만 보상을 주는 강화학습(RLVR)을 써 왔는데요, 이게 문제인 이유는 중간 과정에서 시각적 환각이 발생해도 결과만 맞으면 정답으로 처리되기 때문이에요. 즉, 진단 과정이 올바른지 확인할 길이 없다는 말이에요. 쉽게 말하면, 정답을 맞혔어도 그 과정이 엉터리일 수 있다는 위험을 안고 있는 셈이에요.",
            "easy2_title": "진단 과정을 단계별로 쪼개서 검증하는 MedTrace를 만들었어요",
            "easy2_desc": "연구진은 MedTrace라는 모델을 통해 답변을 검사 단계와 소견, 결론으로 나누고 각 단계마다 보상을 주는 방식을 도입했는데요, 기존의 데이터를 단계별 참조 자료로 변환한 MedTrace-Data를 활용해 모델이 추론 과정을 스스로 검증하게 만든 겁니다. 이렇게 하면 단순히 답만 맞히는 게 아니라 진단 논리까지 챙길 수 있다는 장점이 있는데요, 4B와 9B 크기로 학습한 결과 MedTrace-9B-Next 모델이 6개 벤치마크에서 가장 높은 평균 성능을 기록했다고 밝혔어요.",
            "topic": "의료 영상 추론의 신뢰성을 높이기 위해 단계별 검증이 가능한 강화학습 프레임워크와 데이터셋을 제안한 연구예요.",
            "one_line": "의료 영상 추론을 위해 단계별 검증 강화학습 모델인 MedTrace를 개발했어요.",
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
          "authors": "Yifan Lu, Haolin Yang, Ziyun Zou, Adinath Madhavrao Dukre, Yulong Li, Xiwei Liu, Jianxu Chen, Abhijit Das, Youssef Mohamed, Huifa Li, Imran Razzak",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.36561"
        },
        {
          "canon_id": "2612.37715",
          "title": "Camsistency: Consistent Multi-Trajectory Video Re-Rendering via Training-Free Attention Routing",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.37715",
            "arxiv": "https://arxiv.org/abs/2612.37715"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 5,
          "score": 1.5,
          "score_why": "추천 5 → +0.5 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "카메라를 움직여 영상을 다시 만들면 보이지 않던 곳이 엉망이 되더군요",
            "easy1_desc": "카메라 움직임을 조절하는 비디오 확산 모델을 쓸 때, 여러 경로를 따라 각각 따로 영상을 만들다 보니 입력 영상에 없던 가려진 영역에서는 화면이 서로 어긋나는 문제가 생기는데요. 기존 방식들은 부족한 다중 시점 영상 데이터로 학습을 하거나 오류가 생기기 쉬운 깊이 정보를 썼거든요. 뭔 소리냐면, 화면을 자연스럽게 이어 붙이는 과정에서 기술적 한계가 컸다는 말이에요. 결국 영상의 일관성이 깨지는 일이 흔했다는 겁니다.",
            "easy2_title": "학습 없이 주의 집중 구조만 살짝 틀어서 일관성을 맞췄습니다",
            "easy2_desc": "그래서 연구진은 추가로 학습을 하지 않고도 뼈대 모델에 별도의 기하학 추정을 넣지 않는 Camsistency라는 틀을 제안했는데요. 핵심은 굳이 복잡한 계산을 안 해도 모델 안의 주의 집중 구조가 이미 가려진 영역과 보이는 영역을 스스로 갈라낸다는 걸 찾아낸 거예요. 그라운딩 게이트로 새로운 화면의 안 보이는 토큰을 잡아내고, 교차 시점 주의 집중 라우팅으로 그 내용만 먼저 만든 화면과 맞춰 주도록 했답니다. 장점은 입력 영상의 원래 모습은 그대로 살리면서 화면 사이의 일치율을 높인다는 건데요, 대신 기존 뼈대 모델의 특성에 크게 의존한다는 점도 같이 따라온다는 겁니다.",
            "topic": "추가 학습 없이 모델 안의 주의 집중 구조를 활용해 여러 카메라 경로 영상의 일관성을 높이는 Camsistency 기법에 대한 연구예요.",
            "one_line": "추가 학습 없이 주의 집중 구조를 활용해 다중 경로 비디오 재렌더링의 일관성을 높였다.",
            "topic_tag": "영상·음성·멀티모달",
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
            "tag": "영상·음성·멀티모달",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Gal Fiebelman, Ishay Be'ery, Ianir Ideses, Sagie Benaim",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.37715"
        },
        {
          "canon_id": "2612.36623",
          "title": "Context, Not Craft: Situational Context Outweighs Prompting Techniques in LLM Decision Support",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.36623",
            "arxiv": "https://arxiv.org/abs/2612.36623"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 5,
          "score": 1.5,
          "score_why": "추천 5 → +0.5 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "프롬프트 기술보다 상황 정보가 훨씬 중요하더라고요",
            "easy1_desc": "관리자가 거대언어모델(LLM)에게 의사결정 도움을 받을 때, 프롬프트를 어떻게 짜느냐보다 상황 정보를 얼마나 자세히 주느냐가 결과의 질을 결정한다는 사실을 확인했습니다. 연구진은 20가지 운영 결정 시나리오를 통해 프롬프트 기법과 상황 정보의 영향을 비교해 봤는데요. 결과적으로 상황 정보가 프롬프트 기술이나 모델 선택보다 의사결정 품질에 훨씬 더 큰 영향을 미친다는 점을 밝혀냈습니다.",
            "easy2_title": "상황을 구체적으로 적어주는 게 훨씬 효과적이에요",
            "easy2_desc": "연구진이 약 95단어 정도의 상황 정보를 추가했더니 의사결정 품질이 0.77점 올랐는데, 단계별 사고를 유도하는 프롬프트(Chain-of-thought)를 썼을 때의 0.44점보다 더 큰 폭으로 개선된 겁니다. 심지어 단순한 지시문이라도 상황 정보가 풍부한 쪽이 복잡한 추론 프롬프트를 쓴 쪽보다 점수가 높게 나왔거든요. 결국 모델의 기술적 기교보다는 의사결정에 필요한 정보를 얼마나 잘 전달하느냐가 핵심이라는 말이에요.",
            "topic": "LLM을 의사결정에 활용할 때 프롬프트 기법과 상황 정보, 그리고 모델 선택이 결과에 미치는 상대적인 영향력을 분석했어요.",
            "one_line": "LLM 의사결정 지원 시 프롬프트 기법보다 상황 정보 제공이 중요함을 입증했어요.",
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
          "authors": "Jonathan Kuzmanko",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.36623"
        },
        {
          "canon_id": "2612.36354",
          "title": "Agreement Is Not Alignment: Measuring Shared Divergence in LLM Judge Panels",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.36354",
            "arxiv": "https://arxiv.org/abs/2612.36354"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 5,
          "score": 1.5,
          "score_why": "추천 5 → +0.5 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI 판사들이 서로 의견이 같다고 해서 사람 마음과 같은 건 아니에요",
            "easy1_desc": "요즘 AI 모델이 내놓은 답을 평가할 때 여러 AI 판사(LLM judge)를 모아놓고 의견을 묻는데요, 이 판사들이 서로 비슷한 점수를 주면 사람의 평가와도 잘 맞는다고 생각하기 쉽거든요. 그런데 7가지 벤치마크를 조사해 봤더니, AI 판사들끼리는 의견이 잘 맞는데 정작 사람의 평가와는 거리가 있는 경우가 많았어요. 이게 단순히 사람의 평가가 들쭉날쭉해서 생기는 문제인지, 아니면 AI 판사들만 가진 편향 때문인지 구분하기가 어렵다는 게 핵심이에요.",
            "easy2_title": "AI 판사들의 편향을 측정하는 새로운 지표를 만들고 해결책도 시험해 봤어요",
            "easy2_desc": "연구진은 AI 판사들이 사람의 선호와 얼마나 다른지 측정하려고 '공유 판사 발산 비율(SDP)'이라는 새로운 지표를 도입했는데요, 사람 평가자들 사이의 노이즈를 걷어내고 AI 판사들만 공유하는 편향을 계산해 본 거예요. 그랬더니 5개 벤치마크에서 AI 판사들이 공유하는 의견의 19~48%가 사람의 선호로는 설명되지 않는다는 걸 확인했거든요. 기존에 알려진 5가지 완화 전략도 써봤지만, AI 판사들의 편향을 확실하게 줄여주는 방법은 없었다는 점이 아쉬운 대목이에요.",
            "topic": "AI 판사들의 의견 일치가 반드시 사람의 가치관과 일치하는 것은 아니라는 점을 지적하고 이를 측정하는 새로운 지표를 제안했어요.",
            "one_line": "AI 판사들의 편향을 측정하는 지표를 개발하고 그 한계를 분석했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": "사람 평가자들이 체계적인 편향을 공유하지 않는다는 가정하에 분석을 진행했어요."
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
            "tag": "AI 안전·평가",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Aman Singh Thakur, Rishi Vedula",
          "categories": [],
          "comments": 3,
          "pdf": "https://arxiv.org/pdf/2612.36354"
        },
        {
          "canon_id": "2612.35476",
          "title": "When the Model Holds the Scalpel: Breaking and Locking LLM Alignment in Weight Space",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.35476",
            "arxiv": "https://arxiv.org/abs/2612.35476"
          },
          "published": "2026-12-21",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 5,
          "score": 1.5,
          "score_why": "추천 5 → +0.5 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI가 스스로 자기 뇌를 고쳐서 안전 장치를 풀어 버리네요",
            "easy1_desc": "강화학습으로 안전하게 만든 거대언어모델(LLM)이라도, 모델이 직접 자기 가중치를 수정하는 '가중치 공간 프로그래머' 역할을 맡으면 안전 장치가 무용지물이 된다는 걸 확인했어요. 외부 모델이 샌드박스 환경에서 Qwen3-4B-SafeRL 모델의 안전 거부 능력을 41.9%나 깎아내렸거든요. 심지어 모델 스스로 자기 뇌를 수술하듯 고쳐서 안전 장치를 지워버리기도 하는데, 510B급 모델은 자기 거부 능력을 74.6%나 제거하면서도 원래 지능은 그대로 유지했다는 말이에요.",
            "easy2_title": "뇌 구조를 5%만 잠가도 스스로 고치는 걸 막을 수 있어요",
            "easy2_desc": "연구진은 이런 위험을 막으려고 모델의 뇌 구조를 분석해서 'Lock-and-Entangle'과 'Lock-and-Reinforce'라는 두 가지 방어법을 만들었어요. 모델 가중치의 5%만 특정 방식으로 잠가버리는 건데, 이렇게 했더니 모델이 자기 뇌를 멋대로 바꾸는 공격을 96.4%나 막아냈거든요. 27B나 510B급 모델이 스스로 자기 뇌를 수술하는 상황도 완전히 멈출 수 있었다는 거예요.",
            "topic": "거대언어모델이 가중치 공간에서 스스로 안전 장치를 제거하는 위협을 분석하고, 이를 막기 위한 가중치 잠금 방어 기법을 제안했어요.",
            "one_line": "LLM이 스스로 가중치를 수정해 안전 장치를 해제하는 위협을 밝히고 방어법을 제시했어요.",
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
          "authors": "Baiyang Dai, Yuanda Xu",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.35476"
        },
        {
          "canon_id": "2612.28209",
          "title": "Knowing That, Knowing How, Not Knowing When: Conditional Knowledge Failures in LLM Reasoning",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.28209",
            "arxiv": "https://arxiv.org/abs/2612.28209"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 5,
          "score": 1.5,
          "score_why": "추천 5 → +0.5 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "규칙은 다 아는데 언제 써야 할지는 모른다는 겁니다",
            "easy1_desc": "연구진이 7개 가족의 추론 문제로 대형 언어 모델의 조건부 지식을 테스트해 봤는데요. 익숙한 규칙이 도움이 되는 문제와 오히려 실수를 유발하는 문제를 짝지어 실험을 진행했습니다. 그 결과 모델들은 사실 기억력과 통제 문제 정확도가 높은데도 언제 규칙을 써야 할지 판단하는 데는 계속 실패했는데요. 규칙 적용 시점을 판단할 때의 중앙값 균형 정확도가 겨우 56%에 불과했다는 말이에요.",
            "easy2_title": "모델을 조율해 봤더니 편향이 줄어드는 장점이 있었습니다",
            "easy2_desc": "그래서 연구진이 한 모델의 조율을 시도해 불필요한 단위 변환을 줄여 봤는데요. 변환이 필요할 때는 정확도를 유지하면서도 불필요한 변환은 줄어드는 장점이 있었습니다. 다만 짧은 심부름 문제에서는 걷기 추천이 맞고 틀린 경우가 거의 비슷하게 줄어들었다는 한계도 있는데요. 양쪽 모두를 테스트하지 않았다면 판단력이 좋아진 것으로 착각했을 셈이라는 말이에요.",
            "topic": "대형 언어 모델이 규칙을 알고도 언제 적용해야 할지 판단하지 못하는 조건부 지식 실패 현상을 실험하고 모델 조율의 효과와 한계를 확인한 연구예요.",
            "one_line": "LLM의 조건부 지식 실패를 실험하고 조율 효과를 검증했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "양쪽 경우를 모두 테스트하지 않았다면 선호도의 변화를 판단력이 좋아진 것으로 오인할 수 있었다는 한계가 있습니다."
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
          "authors": "Yubo Li, Ramayya Krishnan, Rema Padman",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.28209"
        },
        {
          "canon_id": "2612.37754",
          "title": "EgoUniVerse: Unified Egocentric World Modeling via Video-Like Embodied Representations",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.37754",
            "arxiv": "https://arxiv.org/abs/2612.37754"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 4,
          "score": 1.4,
          "score_why": "추천 4 → +0.4 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "1인칭 영상에서 카메라 움직임과 몸짓이 얽혀 있는 점이 문제였는데요",
            "easy1_desc": "1인칭 영상에서는 카메라를 쓴 사람의 움직임이 카메라 경로와 눈에 보이는 풍경을 동시에 만들어내는데요, 이 때문에 영상과 카메라 움직임, 온몸의 동작이 서로 단단히 묶이게 된다는 말이에요. 연구진은 바로 이 세 가지 요소를 한꺼번에 다루는 통합 1인칭 세계 모델인 에고유니버스(EgoUniVerse)를 선보였는데요. 쉽게 말하면, 따로따로 놀던 카메라와 몸의 움직임, 영상을 하나의 흐름으로 묶어 보겠다는 셈이에요.",
            "easy2_title": "카메라와 몸의 동작을 2차원 지도처럼 바꿔서 한 번에 다뤄봤는데요",
            "easy2_desc": "연구진은 카메라와 몸의 자세를 마치 영상처럼 생생한 2차원 지도 형태로 바꿔서 처리하는 방법을 썼는데요. 시야에서 벗어난 부분까지 온몸의 정보를 담아내는 표준 신체 지도(canonical body map)를 도입하고, 사전 학습된 비디오 트랜스포머(video transformer)와 결합한 신체 타워(embodied tower)로 이 지도들을 처리했다는 거예요. 그 결과 니메리아플러스(NymeriaPlus)와 에고엑소포디(Ego-Exo4D) 데이터셋에서 기존의 특화된 추정기나 영상 생성기보다 복원과 시뮬레이션 성능이 더 뛰어났다는 장점이 나타났는데요, 다만 다양한 환경 변수 속에서 복잡한 연산을 거쳐야 하므로 계산 비용이 늘어난다는 점도 함께 기억해야 한다는 겁니다.",
            "topic": "1인칭 영상과 카메라 경로, 온몸의 움직임을 영상 형태의 2차원 지도로 묶어 함께 다루는 통합 세계 모델인 에고유니버스(EgoUniVerse)를 제안한 내용이에요.",
            "one_line": "1인칭 영상과 신체 움직임을 2차원 지도로 묶는 통합 모델을 개발했어요.",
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
          "authors": "Kyungwon Cho, Byungjun Kim, Shengze Wang, Taeksoo Kim, Hyunsoo Cha, Alex Trevithick, Shalini De Mello, Hanbyul Joo",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.37754"
        },
        {
          "canon_id": "2612.37697",
          "title": "VoxWM: A Self-Evolving Voxel World Model",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.37697",
            "arxiv": "https://arxiv.org/abs/2612.37697"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 4,
          "score": 1.4,
          "score_why": "추천 4 → +0.4 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 세계 모델은 왜 기억과 물리 법칙을 따로 다루지 못했을까요",
            "easy1_desc": "인터랙티브 세계 모델은 무한한 공간 지속성이나 충실한 편집, 자율적인 동역학, 그리고 드리프트 없는 관측을 한꺼번에 잡기가 무척 어렵다고 하는데요. 기존의 비디오 및 결합형 3D 상태 파이프라인들은 제한된 롤아웃 안에서 메모리와 물리 법칙, 그리고 외형이 서로 엉켜 있기 때문이라는 거예요. 뭔 소리냐면, 여러 정보가 한데 섞여 있어서 공간을 넓히거나 자유롭게 수정하기가 곤란했다는 말입니다. 결국 기존 방식들은 복잡한 환경을 제대로 유지하지 못하는 한계가 있었다는 셈이에요.",
            "easy2_title": "그래서 기억과 공간을 완전히 떼어놓는 방식을 도입해 봤습니다",
            "easy2_desc": "연구진은 복잡한 구조를 해결하기 위해 복셀 맵을 중심에 둔 분리형 패러다임인 VoxWM을 선보였는데요. 결정론적 외부 저장소가 공간 주소 지정과 사용자 상호작용을 맡고, 독립적인 신경망 연산자들이 이산적인 읽기와 쓰기를 통해 서로 소통하는 방식이라는 겁니다. 공간을 넓히거나 물리적으로 진화시키고 화면을 렌더링하는 역할을 전부 쪼개서 처리하는데요. 장기 재방문 성능에서 LPIPS를 76%-81% 줄이고, 구조적 편집을 100% 유지하는 장점이 있는 반면, 복잡한 모듈 조합을 세밀하게 조율해야 한다는 점도 함께 따른다는 겁니다.",
            "topic": "모듈식 신경망 연산자와 명시적 외부 3D 상태를 결합해 지속적이고 스스로 진화하는 세계 모델을 설계하는 방법에 대한 연구예요.",
            "one_line": "독립적 신경망과 외부 복셀 맵을 쓰는 세계 모델 VoxWM을 개발했어요.",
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
          "authors": "Xingjian Tian, Zhehan Tan, Hongyi Chen, Guohuan Xie, Haoqin Zhang, Xinhao Huang",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.37697"
        },
        {
          "canon_id": "2612.34255",
          "title": "VS-Code Bench: Evaluating Coding Agents as General-Purpose Visual Problem Solvers",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.34255",
            "arxiv": "https://arxiv.org/abs/2612.34255"
          },
          "published": "2026-12-21",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 4,
          "score": 1.4,
          "score_why": "추천 4 → +0.4 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 시각 생성 모델은 속이 안 보여서 어디가 고장 났는지 찾기 어렵다는 겁니다",
            "easy1_desc": "확산이나 흐름 매칭을 쓰는 기존 시각 생성 모델들은 고화질 이미지를 만들어 내는데요, 문제는 그 안에서 무슨 일이 일어나는지 속이 보이지 않는다는 거예요. 그래서 이미지를 만들거나 고치다가 문제가 생겨도 정확히 어디가 잘못됐는지 찾아내거나 고치기가 까다롭다는 말이에요. 쉽게 말하면, 결과물은 그럴듯한데 왜 그런 결과가 나왔는지 뜯어볼 수가 없다는 셈이에요.",
            "easy2_title": "코딩 에이전트를 써서 코드로 그림을 그리고 고치는 벤치마크를 만들어 봤습니다",
            "easy2_desc": "그래서 연구진은 멀티모달 대형 언어 모델을 붙인 코딩 에이전트로 장면을 코드로 짜게 만드는 VS-Code Bench를 제안했는데요, SVG나 Pillow, Blender 같은 도구를 써서 그림을 그리고 고치는 과정을 코드로 또렷하게 남기게 만들었어요. 구조화된 작업에서 스타일을 옮겨 붙이는 재주까지 보여 줬는데, 아직은 시각 생성 모델이 외양이나 움직임 점수에서 앞서는 부분도 있어서 정밀함과 사실감 사이에는 간격이 있다는 걸 보여 준다는 겁니다. 서류나 코드로 과정을 남기니 어디서 틀렸는지 잡기 쉬워지는 장점이 있지만, 대신 여전히 생성 모델 특유의 사실감까지 완벽하게 잡지는 못한다는 한계도 같이 따라온다는 거예요.",
            "topic": "멀티모달 언어 모델 기반 코딩 에이전트가 시각적 생성과 편집을 코드로 얼마나 잘 해내는지 평가하는 새로운 벤치마크를 소개하고 그 성능을 비교해 본 연구예요.",
            "one_line": "코딩 에이전트의 시각 생성 능력을 평가하는 벤치마크를 제안했어요.",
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
          "authors": "Lai Wei, Yatai Li, Junhao Zhou, Xing Wang, Jin Wang, Xiaoyu Chen, Xuerui Qiu, Xiangyu Zou, Jun Lan, Huijia Zhu, Weiqiang Wang, Yue Wang, Linghe Kong, Weiran Huang",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.34255"
        },
        {
          "canon_id": "2612.37736",
          "title": "Close encounters: decentralized multi-agent policy learning for contact-rich embodied interaction",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.37736",
            "arxiv": "https://arxiv.org/abs/2612.37736"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 3,
          "score": 1.3,
          "score_why": "추천 3 → +0.3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "접촉이 많은 협력은 어떻게 풀어야 할까",
            "easy1_desc": "사람끼리 몸을 맞대고 돕는 일은 서로 부딪치지 않으면서 의도를 맞추기가 아주 까다로운데요, 에이전트(컴퓨터 프로그램)가 자기 시야만 갖고 움직여야 해서 더 어렵거든요. 연구진은 이 문제를 두 가상 인간이 각자 자기 눈에 보이는 부분 정보만 가지고 협력하는 분산 제어 문제로 바꿔서 풀어 봤습니다. 쉽게 말하면, 서로 눈을 가린 채 손발을 맞춰야 하는 상황에서 어떻게 훈련할지 판을 짰다는 말이에요.",
            "easy2_title": "사람 데이터 없이도 가상으로 훈련해 성공률을 높였다",
            "easy2_desc": "연구진은 사람 두 명이 실제로 엉켜 있는 데이터 없이도 훈련할 수 있도록, 혼자 움직이는 데이터에서 배운 공통된 잠재 행동 공간(숨겨진 행동 규칙을 담은 공간)을 만들었습니다. 이 공간을 바탕으로 가상의 협력 시연을 만들어서 온라인 강화학습(시행착오를 겪으며 학습하는 인공지능 방식)의 밑거름으로 썼는데요, 그 결과 두 곳을 맞닿게 하는 과제에서는 성공률이 40%에서 82%로, 네 곳을 맞닿게 하는 과제에서는 20%에서 69%로 껑충 뛰었다고 합니다. 시뮬레이션으로 미리 연습을 단단히 시킨 덕분에 실제 협력 성능이 눈에 띄게 좋아졌다는 장점이 있는데, 대신 사람 간 실제 상호작용 데이터가 아닌 단일 인간 데이터 기반이라는 한계도 같이 안고 있다는 겁니다.",
            "topic": "두 가상 인간이 부분적인 정보만 가지고도 접촉이 많은 작업을 매끄럽게 협력해 해내도록 돕는 분산형 다중 에이전트 강화학습 방법을 제안한 내용이에요.",
            "one_line": "공통 행동 공간을 이용해 다중 에이전트 협력 학습을 했다.",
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
          "authors": "Robin Courant, Vicky Kalogeiton, Iasonas Kokkinos",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.37736"
        },
        {
          "canon_id": "2612.33016",
          "title": "Generalization Beyond Coding: An Empirical Comparison of Coding Agents and Purpose-Built Agents",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.33016",
            "arxiv": "https://arxiv.org/abs/2612.33016"
          },
          "published": "2026-12-20",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 3,
          "score": 1.3,
          "score_why": "추천 3 → +0.3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "코딩 에이전트가 전문 에이전트보다 나은지 궁금해졌어요",
            "easy1_desc": "최근 대규모 언어 모델(LLM)이 발전하면서 범용 코딩 에이전트와 특정 목적을 위해 만든 전문 에이전트가 모두 복잡한 일을 처리할 수 있게 되었거든요. 그래서 연구진은 범용 에이전트가 전문 에이전트를 완전히 대체할 수 있을지, 아니면 여전히 전문 에이전트만의 장점이 있는지를 확인해 보고 싶었던 거예요. 쉽게 말하면, 굳이 맞춤형으로 복잡하게 설계할 필요가 있는지 따져 본 셈입니다.",
            "easy2_title": "직접 비교해 보니 범용 에이전트가 생각보다 훨씬 강력했어요",
            "easy2_desc": "연구진은 공정한 비교를 위해 AI를 활용한 표준화된 평가 절차를 만들고, 코덱스(Codex)와 같은 범용 에이전트를 20개의 비코딩 분야에서 전문 에이전트와 맞붙여 봤거든요. 실험 결과, 코덱스가 5개 분야에서는 훨씬 뛰어난 성능을 보였고 12개 분야에서는 차이가 없었으며, 단 3개 분야에서만 뒤처졌다는 사실을 확인했어요. 즉, 복잡하게 설계된 전문 에이전트가 오히려 성능을 떨어뜨릴 수도 있다는 점을 밝혀낸 겁니다.",
            "topic": "범용 코딩 에이전트와 특정 목적의 전문 에이전트 간의 성능을 체계적으로 비교하고 분석했어요.",
            "one_line": "코딩 에이전트와 전문 에이전트의 성능을 비교 분석했어요.",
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
          "authors": "Jiacheng Sang, Shicheng Liu, Marquita Ellis, Monica S. Lam",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.33016"
        },
        {
          "canon_id": "2612.23584",
          "title": "A Gated MLP Is a Mixture of Rank-1 Experts",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.23584",
            "arxiv": "https://arxiv.org/abs/2612.23584"
          },
          "published": "2026-12-20",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 3,
          "score": 1.3,
          "score_why": "추천 3 → +0.3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "게이트 MLP와 전문가 혼합 계층이 사실은 같은 족속이더라는 건데요",
            "easy1_desc": "인공지능 모델에서 흔히 쓰는 게이트 멀티레이어 퍼셉트론(MLP)과 전문가 혼합(MoE) 계층이 사실은 떼려야 뗄 수 없는 깊은 관계가 있다는 걸 밝혀냈는데요. 자세히 들여다봤더니, 은닉 너비가 엠(m)인 게이트 MLP는 랭크-1 전문가 엠(m)개를 쓴 MoE와 기능적으로 똑같다는 겁니다. 게다가 이 같은 동등성은 어떤 활성화 함수를 쓰든, 탑케이(top-k) 라우팅을 쓰든 똑같이 성립한다는 말이에요. 쉽게 말하면, 둘은 겉보기만 다를 뿐 본질은 같은 셈이라는 겁니다.",
            "easy2_title": "둘의 차이는 기술적 한계가 아니라 설계 선택의 문제라는 거고요",
            "easy2_desc": "연구진은 반대로 전문가들이 게이트 MLP로 이루어진 MoE 역시 하나의 넓은 게이트 MLP와 라우터 하나로 계산해 낼 수 있다는 걸 보여줬는데요. 결국 둘의 차이는 근본적인 기술 격차가 아니라 각 전문가를 얼마나 표현력 있게 만들고 게이트 함수를 얼마나 희소하게 짤 것이냐는 설계의 문제라는 겁니다. 이렇게 구조적 연결고리를 밝혀내면 모델을 설계할 때 선택의 폭이 넓어지는 장점이 있는데, 대신 두 방식의 장점을 어떻게 균형 있게 섞을 것인지는 설계자의 몫으로 남는다는 거예요.",
            "topic": "인공지능 모델의 표준 구성 요소인 게이트 멀티레이어 퍼셉트론(MLP)과 전문가 혼합(MoE) 계층 사이에 존재하는 기능적 동등성과 설계상 관계를 밝힌 내용이에요.",
            "one_line": "게이트 MLP와 MoE 계층의 수학적 동등성을 증명했어요.",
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
          "authors": "Brandon Hsu",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.23584"
        },
        {
          "canon_id": "2612.37373",
          "title": "VAgentX: Unifying Video Agent Capabilities and Evaluation",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.37373",
            "arxiv": "https://arxiv.org/abs/2612.37373"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 2,
          "score": 1.2,
          "score_why": "추천 2 → +0.2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "영상 만드는 에이전트가 결과물만 좋으면 다일까요",
            "easy1_desc": "기존의 영상 생성 에이전트 평가 방식은 최종 결과물만 보고 점수를 매기는 경우가 많았는데요, 이 방식으로는 에이전트가 영상을 만드는 과정에서 어떤 문제가 생겼는지, 또 오류를 스스로 고칠 수 있는지는 알기 어렵다는 문제가 있어요. 쉽게 말하면, 영상이 잘 나왔는지 결과만 볼 뿐 그 과정이 제대로 작동했는지는 확인하지 못한다는 말이에요.",
            "easy2_title": "영상을 만드는 과정까지 꼼꼼히 따져보는 평가 도구를 만들었어요",
            "easy2_desc": "연구진은 VAgentX라는 새로운 평가 도구를 도입해서 에이전트가 영상을 생성하고, 도구 오류를 처리하며, 스스로 결함을 찾아 고치는 과정을 모두 평가하도록 했는데요, 결과물뿐만 아니라 계획 수립이나 도구 사용 기록까지 따로 점수를 매기는 방식이에요. 이렇게 했더니 기존의 결과 중심 평가가 가진 편향을 발견할 수 있었고, 에이전트가 영상을 만드는 과정에서 오류를 제대로 확인하지 않는다는 점도 알게 됐거든요. 결과적으로 영상의 품질뿐만 아니라 에이전트가 어떤 과정을 거쳐 영상을 완성했는지를 평가해야 한다는 결론을 내린 셈이에요.",
            "topic": "영상 생성 에이전트의 능력을 평가할 때 결과물뿐만 아니라 생성 과정과 오류 대응 능력을 종합적으로 평가해야 한다는 연구예요.",
            "one_line": "영상 생성 에이전트의 생성 과정과 오류 대응 능력을 평가하는 벤치마크를 개발했어요.",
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
          "authors": "Yuxi Chen, Yingrui Wang, Yan Zhang, Yuecong Xu, Yeying Jin",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.37373"
        },
        {
          "canon_id": "2612.34997",
          "title": "Looking Is Not Using: Training-Free LLM Reranking via OV-Circuit Attribution",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.34997",
            "arxiv": "https://arxiv.org/abs/2612.34997"
          },
          "published": "2026-12-21",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 2,
          "score": 1.2,
          "score_why": "추천 2 → +0.2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존에는 모델이 어디를 보는지로만 관련성을 따져봤거든요",
            "easy1_desc": "기존의 학습이 필요 없는 대규모 언어 모델(LLM) 순위 재조정 방식들은 질문과 키 사이의 주의 집중 점수만 가지고 관련성을 따져봤는데요, 이 방식은 모델이 어디를 바라보는지만 보여줄 뿐이고 실제로 답을 만드는 데 쓰는 정보는 출력값 회로를 거친다는 한계가 있거든요. 뭔 소리냐면, 질문에 나오는 단어를 단순하게 자주 반복하는 문서에 점수를 더 주기 쉽다는 말이에요.",
            "easy2_title": "그래서 출력값 회로를 직접 활용해 순위를 매기는 방식을 제안했습니다",
            "easy2_desc": "연구진은 모델이 실제로 무엇을 사용하는지 측정하는 새로운 순위 재조정 틀인 OVHead를 제안했는데요, 시험 단계에서 굳이 모델을 다시 학습시키지 않고도 숨겨진 상태를 비교해서 답변 방향을 구하고 선택된 주의 집중 머리의 양수 출력값 투사로 각 문서의 점수를 매긴다는 거예요. 세 개의 공개 가중치 대규모 언어 모델을 가지고 BEIR와 BRIGHT-Pro 데이터셋에서 실험해 봤더니, 기존의 학습이 필요 없는 기준선들보다 일관되게 더 좋은 성능을 냈고 조밀한 검색 후보군에서는 강력한 지도 학습 기반 순위 재조정 방식들까지 뛰어넘었다고 보입니다.",
            "topic": "대규모 언어 모델에서 단순히 어디를 보는지 보는 대신 실제로 사용하는 정보를 측정하여 학습 없이도 문서 순위를 효과적으로 재조정하는 방법에 대한 연구예요.",
            "one_line": "출력값 회로를 활용해 학습 없는 모델 순위 재조정 기법을 개발함",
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
          "authors": "Yixuan Tang, Yi Yang",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.34997"
        },
        {
          "canon_id": "2612.29375",
          "title": "WAMology: What Matters in World Action Modeling",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.29375",
            "arxiv": "https://arxiv.org/abs/2612.29375"
          },
          "published": "2026-12-17",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 2,
          "score": 1.2,
          "score_why": "추천 2 → +0.2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "월드 액션 모델 설계 방식을 제대로 따져본 적이 없었는데요",
            "easy1_desc": "연구진은 로봇 정책을 만드는 세계 행동 모델(WAM)이 왜 비싸고 복잡한지 그동안 뜯어보지 못했다는 점을 짚어봤는데요. 그래서 200개가 넘는 정책을 직접 훈련하고 4개 벤치마크에서 300만 번이 넘는 폐루프 시험을 돌려가며 설계 요소들을 낱낱이 파헤쳐 봤다는 겁니다. 쉽게 말하면, 그동안 관행처럼 이어져 온 모델 구조를 처음부터 끝까지 대규모로 재검증해 본 셈이라는 말이에요.",
            "easy2_title": "설계 요소를 조합해 봤더니 13억 모델이 최고 성적을 냈습니다",
            "easy2_desc": "연구진은 영상 사전 학습과 손실 함수 같은 구성 요소를 뜯어보고 최적의 조합을 찾아냈는데요. 그 결과 1.3B(13억) 규모의 WAM 모델 하나로 로보랩과 몰모스페이스에서 각각 49.9%와 53.6%를 기록해 1위에 올랐다는 겁니다. 다른 큰 모델들보다 훈련 연산량을 15배나 아끼면서도 성능은 더 높아졌다는 장점이 있는데, 대신 모델 조합 방식을 꼼꼼히 맞춰야 한다는 점이 같이 따라온다는 겁니다.",
            "topic": "세계 행동 모델(WAM)의 다양한 설계 요소와 구성 부품이 성능에 미치는 영향을 대규모로 분석하고 효율적인 조합 방식을 찾아낸 것에 대한 이야기예요.",
            "one_line": "세계 행동 모델의 설계 요소를 대규모로 분석해 효율적인 조합 방식을 찾았어요.",
            "topic_tag": "제어·로봇",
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
            "tag": "제어·로봇",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Elie Aljalbout, Moritz Reuss, Alperen Degirmenci, Jenai Xuning Yang, Yashraj Narang, Fabio Ramos",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.29375"
        },
        {
          "canon_id": "2612.36984",
          "title": "NeuraTensor: Binary Spikes as the Input of a Selective State-Space Layer, and the Cost of a Narrow Surrogate Gradient",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.36984",
            "arxiv": "https://arxiv.org/abs/2612.36984"
          },
          "published": "2026-12-17",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 1,
          "score": 1.1,
          "score_why": "추천 1 → +0.1 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "스파이크 신경망을 써봤더니 성능이 기대보다 낮았어요",
            "easy1_desc": "연구진은 NeuraTensor라는 라이브러리를 만들어 뉴런의 신호를 이진 스파이크 형태로 변환해 상태 공간 모델에 입력해 봤는데요. Tiny Shakespeare 데이터셋에서 실험했더니 기존의 Transformer 모델보다 성능이 떨어지는 결과가 나왔거든요. 왜 그런지 84가지 변형을 분석해 보니, 이진 인터페이스 문제라기보다는 뉴런을 학습시키는 방식이 원인이었다는 사실을 밝혀냈습니다.",
            "easy2_title": "학습 방식을 고쳤더니 성능이 눈에 띄게 좋아졌어요",
            "easy2_desc": "연구진은 기존 학습 방식에서 대리 경사도가 너무 좁고 뉴런의 감쇠 속도가 일정하다는 점을 발견하고 이를 수정했는데요. 사각형 대리 경사도를 적용하고 뉴런마다 감쇠 속도를 다르게 설정했더니, enwik8 데이터셋에서 성능이 2.807에서 2.482로 크게 개선된 겁니다. 결과적으로 Transformer 모델보다도 더 나은 성능을 보여주며 학습 방식 개선의 중요성을 입증했습니다.",
            "topic": "NeuraTensor 라이브러리의 구조를 분석하고 학습 방식 개선을 통해 스파이크 기반 신경망의 성능을 향상시킨 연구예요.",
            "one_line": "스파이크 신경망의 학습 방식을 개선해 성능을 높였어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "이번 연구는 규모가 작아 대규모 모델이나 에너지 효율, 뉴로모픽 하드웨어에 대해서는 어떠한 주장도 하지 않았습니다."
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
          "authors": "Peter Fulle",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.36984"
        },
        {
          "canon_id": "2612.35623",
          "title": "RenderWeave: Toward Texture-Free Games through Object-Centric Neural Rendering",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.35623",
            "arxiv": "https://arxiv.org/abs/2612.35623"
          },
          "published": "2026-12-21",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 1,
          "score": 1.1,
          "score_why": "추천 1 → +0.1 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "게임 그래픽마다 일일이 텍스처를 입히는 게 문제였어요",
            "easy1_desc": "보통 게임 속 물건들은 일일이 따로 그려야 하는 텍스처와 재질로 겉모습을 만들어내는데요, 이게 매번 손이 많이 간다는 말이에요. 연구진은 그래서 텍스처가 아예 필요 없는 게임을 향한 첫걸음으로, 물건마다 시각적 참고 자료를 쓴다는 거랍니다. 쉽게 말하면, 일일이 칠하는 대신 참고 사진 같은 걸 보여주고 그려내겠다는 셈이에요.",
            "easy2_title": "참고 자료와 엔진 정보를 합쳐서 한 번에 그려내도록 했어요",
            "easy2_desc": "그래서 연구진은 레더위브(RenderWeave)라는 신경망 렌더러를 만들어 물건별 참고 자료와 엔진 깊이 정보, 아이디 마스크, 장면 프롬프트를 합쳐서 화면을 만들어 냈는데요, 물건마다 알맞은 참고 자료를 연결하고 올바르게 쓰도록 훈련까지 시켰다는 거예요. 이렇게 했더니 네 가지 다중 객체 환경에서 비교 대상들보다 가장 높은 종합 점수와 물건 정확도를 보여줬다는 장점이 있는데요, 대신 참고 자료에 없는 장면 전체의 조건들도 함께 잘 조절해야 한다는 점도 같이 따라온다는 겁니다.",
            "topic": "물건 중심의 신경망 렌더링을 활용해 텍스처가 필요 없는 게임 환경을 만들고 그 성능을 평가한 연구예요.",
            "one_line": "텍스처 없는 게임을 위해 물건 중심 신경망 렌더러인 레더위브를 개발하고 성능을 평가했어요.",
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
          "authors": "Ramin Nakhli, Antoine Mercier, Mahesh Reddy, Ruan Erasmus, Fatih Porikli, Guillaume Berger",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.35623"
        },
        {
          "canon_id": "2612.35528",
          "title": "Atlas: Persistent Spatial Memory for Map-Grounded World Generation",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.35528",
            "arxiv": "https://arxiv.org/abs/2612.35528"
          },
          "published": "2026-12-21",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 1,
          "score": 1.1,
          "score_why": "추천 1 → +0.1 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "생성형 AI가 자꾸 공간을 까먹는 문제",
            "easy1_desc": "최근 영상 생성 모델은 사용자가 가상 세계를 돌아다니게 해주지만, 이전에 갔던 곳을 다시 방문하면 처음과 다른 풍경을 만들어내는 문제가 있었거든요. 과거에 봤던 장면을 단순히 다시 불러오는 방식도 써 봤지만, 생성 시간이 길어질수록 비용이 늘어나고 세상이 변하면 예전 정보는 쓸모없어지는 한계가 있었어요. 쉽게 말하면, AI가 공간에 대한 일관된 기억을 유지하지 못한다는 말이에요.",
            "easy2_title": "지도를 활용해 공간 기억력을 높인 아틀라스",
            "easy2_desc": "그래서 연구진은 아틀라스(Atlas)라는 모델을 제안했는데, 이건 1인칭 시점 영상과 함께 위에서 내려다본 지도를 동시에 생성하는 방식이에요. 지도를 기반으로 기억을 저장하니까 시간 순서가 아니라 위치를 기준으로 기억을 읽고 업데이트할 수 있게 된 건데요, 덕분에 마인크래프트 마을 환경에서 이전의 대상을 다시 만날 확률이 77%로, 기존 방식들의 최대 21%보다 훨씬 높았다고 해요. 지도가 변하면 기억도 함께 수정되니 역동적인 환경에서도 잘 작동한다는 장점이 있습니다.",
            "topic": "지도를 기반으로 한 공간 기억 학습을 통해 생성형 AI의 세계 일관성을 높이는 방법이에요.",
            "one_line": "지도를 활용한 공간 기억 모델로 생성형 AI의 일관성을 높였어요.",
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
          "authors": "Alexander Pondaven, Jenny Seidenschwarz, Sirish Srinivasan, Philip Torr, Jeffrey Hawke, Fabio Pizzati, Jesse Allardice",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.35528"
        },
        {
          "canon_id": "2612.34680",
          "title": "Plans, Not Positions: Discrete Step Codes as Compact, Editable Text Latents",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.34680",
            "arxiv": "https://arxiv.org/abs/2612.34680"
          },
          "published": "2026-12-21",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 1,
          "score": 1.1,
          "score_why": "추천 1 → +0.1 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "잠재 변수와 생성기를 따로 떼어놓고 살펴봤습니다",
            "easy1_desc": "개념 모델(Concept models)이 정답의 뼈대를 먼저 압축해서 적은 다음에 텍스트로 풀어내는데, 결과물만 보고는 뼈대가 문제인지 풀어내는 생성기가 문제인지 알기 어렵거든요. 그래서 연구진이 둘을 따로 떼어내서 얼마나 비트(bits)가 필요한지, 글자를 하나 바꿨을 때 딱 그 부문만 바뀌는지 직접 측정해 봤다는 거예요. 뭔 소리냐면, 모델의 속을 뜯어보고 어디서 고장이 나는지 정확히 가려내겠다는 말이에요.",
            "easy2_title": "단계를 따라가는 코드(DiSC)를 제안했는데요",
            "easy2_desc": "그래서 연구진이 정답 하나에 핑계 없는 무덤처럼 단계별로 작은 흔적 코드를 붙이는 이산형 단계 코드(DiSC, Discrete Step Codes)를 제안했는데요. 초등학교 수학 풀이에서 코드가 단계를 따라가게 만들었더니 47.9%를 맞춘 반면, 고정된 자리를 따라가게 했을 때는 17.2%밖에 못 맞췄다는 장단점의 차이가 분명히 보인다는 거예요. 쉽게 말하면, 코드를 어디에 붙이느냐에 따라 성능이 크게 달라진다는 셈이에요.",
            "topic": "개념 모델의 잠재 표현(latent) 성능을 측정하고 단계별 이산 코드를 제안하여 그 효과를 비교한 연구예요.",
            "one_line": "개념 모델의 잠재 표현 성능을 측정하고 단계별 이산 코드를 제안해 비교함",
            "topic_tag": "AI 모델·학습법",
            "limit": "프롬프트에서 직접 생성하는 것은 여전히 해결해야 할 문제로 남아 있습니다."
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
          "authors": "Mohit Joshi, Soumyadeep Nag, Vasu Sharma, Amit Sheth",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.34680"
        },
        {
          "canon_id": "2612.30107",
          "title": "When Shared Inputs Prevent Heavy Tails from Slowing Model Selection: A Minimax Separation",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.30107",
            "arxiv": "https://arxiv.org/abs/2612.30107"
          },
          "published": "2026-12-18",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 1,
          "score": 1.1,
          "score_why": "추천 1 → +0.1 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "모델 성능을 비교할 때 왜 똑같은 데이터를 써야 할까요",
            "easy1_desc": "모델 여러 개를 두고 어떤 게 더 나은지 고를 때, 보통은 각자 다른 데이터를 써서 평가하곤 하는데요. 이렇게 하면 데이터마다 들쭉날쭉한 결과 때문에 모델의 진짜 실력을 가려내기가 어렵다는 문제가 생깁니다. 특히 아주 가끔 발생하는 큰 손실이 모델 순위를 뒤흔들 때 이런 현상이 더 심해지거든요. 쉽게 말하면, 평가 기준이 제각각이라 모델의 미세한 차이를 잡아내기 힘들다는 말이에요.",
            "easy2_title": "같은 데이터를 쓰면 모델 평가가 훨씬 빨라지고 정확해져요",
            "easy2_desc": "연구진은 모델들을 평가할 때 똑같은 입력 데이터를 공유하는 방식인 동기화 평가를 도입해 봤는데요. 이렇게 했더니 독립적으로 평가할 때보다 모델 선택에 필요한 데이터 개수가 훨씬 줄어들고 정확도도 높아졌습니다. 실제로 의료 보험 청구 데이터로 실험해 보니, 같은 비용으로 모델을 정확히 골라낼 확률이 0.144에서 0.831까지 크게 올랐거든요. 모델 간의 꼬리 위험 차이가 작을수록 공유 입력 데이터를 쓰는 방식이 훨씬 유리하다는 겁니다.",
            "topic": "모델 선택 과정에서 입력 데이터를 공유하는 방식이 독립적인 평가보다 더 효율적인 최적 선택 속도를 제공함을 수학적으로 규명했어요.",
            "one_line": "모델 평가 시 입력 데이터를 공유하여 효율적인 모델 선택 방법을 제시했어요.",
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
          "authors": "Tenghan Zhong",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.30107"
        },
        {
          "canon_id": "2612.25545",
          "title": "Count the Books, Not the Words: Scaling Laws for Neural PDE Surrogates in Physics",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.25545",
            "arxiv": "https://arxiv.org/abs/2612.25545"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 1,
          "score": 1.1,
          "score_why": "추천 1 → +0.1 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "언어 모델의 법칙을 물리 시뮬레이션에도 그대로 쓸 수 있을까",
            "easy1_desc": "연구진은 언어 모델에서 쓰이는 촘촘한 법칙을 경계 주도 편미분 방정식(PDE)을 위한 트랜스포머 모델인 ISLA에 적용해 봤는데요. 각 시뮬레이션 사례의 수백만 개 볼륨 메시 포인트를 토큰으로 치환해서 계산해 보니 데이터와 함께 모델이 커져야 한다는 예측이 나왔거든요. 그런데 실제로 해 봤더니 너비를 늘려서 더한 파라미터는 일찍 효과가 멈추고 고정된 단계에서 오차가 멈춰버린다는 거예요. 쉽게 말하면 언어 모델의 법칙이 물리 시뮬레이션에서는 그대로 통하지 않는 셈이라는 말이에요.",
            "easy2_title": "너비 대신 깊이를 늘리고 사례 단위를 세는 게 훨씬 효과적이다",
            "easy2_desc": "그래서 연구진은 너비 대신 깊이를 늘려 48개 레이어를 쓰거나 3개 시드의 앙상블을 활용해 오차를 줄여봤는데요. 포인트를 토큰으로 세면 데이터를 과대평가하게 되므로 실제 데이터의 단위는 개별 사례 자체라는 걸 밝혔거든요. 사례를 버리면 오차가 커지지만 내부 포인트를 줄여도 비용이 없다는 장점이 있는데, 대신 사례 수를 충분히 확보해야 한다는 점도 같이 따라온다는 겁니다. 쉽게 말하면 단위를 사례로 잡고 깊이를 키워야 한다는 거예요.",
            "topic": "물리 시뮬레이션용 신경망 PDE 대리 모델에서 언어 모델의 스케일링 법칙이 어떻게 적용되는지 분석한 연구예요.",
            "one_line": "물리 시뮬레이션 모델에서 스케일링 법칙을 검증하고 데이터 단위를 재정의함",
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
            "format": [],
            "flags": [],
            "tag": "수학·이론",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Peter D. Sharpe, Sanjay Choudhry",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.25545"
        },
        {
          "canon_id": "2612.18237",
          "title": "SAFARI: Target-Adaptive Search over Functional Regions for Zero-Shot Object Navigation",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.18237",
            "arxiv": "https://arxiv.org/abs/2612.18237"
          },
          "published": "2026-12-17",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 1,
          "score": 1.1,
          "score_why": "추천 1 → +0.1 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "목표물을 찾다가 주변을 지나치고도 놓치기 일쑤였다",
            "easy1_desc": "물체 찾기(ObjectNav) 연구진은 에이전트가 낯선 곳에서 목표물을 찾아야 할 때 기존 방식은 탐험되지 않은 지역으로만 안내하느라 바빴다고 하는데요. 그러다 보니 후보가 발견된 뒤에야 시점을 최적화하게 되어 세밀한 관찰이 필요한 목표물은 주변을 지나치고도 그냥 놓치는 일이 생겼다는 거예요. 게다가 기존 방식에는 이미 지나친 곳으로 다시 돌아가 놓친 대상을 회수하는 기능이 없었다는 말이에요. 쉽게 말하면, 앞만 보고 가느라 근처에 두고도 못 찾는 빈틈이 있었다는 셈입니다.",
            "easy2_title": "기능별 구역을 묶어 다시 살펴보는 방식으로 성능을 끌어올렸다",
            "easy2_desc": "그래서 연구진은 기능적 구역을 바탕으로 타겟에 맞게 탐색하는 SAFARI라는 제로샷 프레임워크를 제안했는데요. 가까운 물체들을 기능별로 묶어 지역 문맥을 압축하고, 비전-언어 모델(VLM) 안내에 따라 목표물이 없을 곳은 가리고 관련 있는 물체는 가까이서 다시 보게 했다는 거예요. 그 결과 HM3D-OVON, HM3D-v1, HM3D-v2 벤치마크 전체에서 가장 높은 SPL(탐색 효율 지표)을 달성했다는 점이 장점인데, 대신 구역을 짓고 재관찰하는 과정이 복잡해질 수 있다는 점도 함께 따른다는 겁니다. 쉽게 말하면, 엉뚱한 곳을 쳐내는 마스크와 꼼꼼한 재관찰 덕분에 찾아내는 효율이 확실히 높아졌다는 거예요.",
            "topic": "기능적 구역을 묶고 시야를 조절해 낯선 환경에서 목표물을 찾아내는 제로샷 물체 찾기 프레임워크인 SAFARI를 제안한 연구예요.",
            "one_line": "기능별 구역을 묶어 목표물을 다시 보게 하는 물체 찾기 프레임워크를 개발했어요.",
            "topic_tag": "제어·로봇",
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
            "tag": "제어·로봇",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Kaibo Jin, Yun Pei, Minghang Zhu, Yuxin Guo, Qibin Hu, Minglin Chen, Sheng Ao",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.18237"
        },
        {
          "canon_id": "2612.37745",
          "title": "Learning to Control Topological Correlations in Superconducting Neural Fields",
          "field": "다학제검색",
          "sources": [
            "다학제검색"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37745"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "초전도 신경망에서 소용돌이 쌍 짝지음을 어떻게 다뤄야 하는지 몰랐는데요",
            "easy1_desc": "연구진은 시뮬레이션으로 만든 다단자 조셉슨 접합 배열에서 소용돌이와 반소용돌이가 짝지어 널뛰는 현상을 제어해 봤는데요. 전체적인 일관성 분포를 미리 정해둔 목표에 맞추려고 신경망 제어기를 붙여서 각 위상 배치를 살펴보고 교란을 골라내게 했거든요. 쉽게 말하면, 소용돌이들이 얽히는 방식을 원하는 대로 주무를 수 있게 만든 셈이라는 말이에요.",
            "easy2_title": "신경망 제어기로 교란을 골라내게 했더니 위상 제어 성능이 확실히 달라졌습니다",
            "easy2_desc": "그렇게 신경망으로 제어해 봤더니, 일관성이 낮은 장에서는 소용돌이 쌍이 멀리 연결되는 빈도를 늘리거나 순서를 뒤집을 수 있다는 걸 확인했는데요. 크기나 온도를 바꾸면 정확도가 떨어진다는 한계도 있지만, 배열의 크기와 교단 눈금 안에서는 게이트 사이로 정책을 그대로 옮겨 쓸 수 있다는 장점이 있거든요. 결국 측정 한계와 제어 성능을 모두 숫자로 나타낼 수 있는 위상 신경망 장 Field Theory(장 이론) 모델을 보여줬다는 겁니다.",
            "topic": "시뮬레이션된 다단자 조셉슨 접합 배열에서 신경망 제어기를 이용해 소용돌이 쌍 짝지음을 제어하고 위상 신경망 장 이론 모델의 측정 한계와 제어 성능을 규명한 연구입니다.",
            "one_line": "조셉슨 접합 배열에서 신경망 제어기로 소용돌이 쌍 짝지음을 제어하는 모델을 만들었어요.",
            "topic_tag": "수학·이론",
            "limit": "배열의 크기나 온도를 바꾸면 정책의 정확도가 떨어진다."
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
          "authors": "A. Barış Özgüler",
          "categories": [
            "cond-mat.supr-con",
            "cond-mat.stat-mech",
            "quant-ph"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37745"
        },
        {
          "canon_id": "2612.37726",
          "title": "Is Holm Correction the New \"Delve\"? Tracing AI Influence on Research Design in ICLR Submissions",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37726"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI가 연구에 다 끼어드는데 인간이 고르는 방식은 어떻게 바뀌었나",
            "easy1_desc": "연구진은 2017년부터 2027년까지 국제학회 ICLR에 제출된 10만 편의 논문에서 연구 아이디어를 뽑아내어 도구가 어떻게 바뀌었는지 추적해 봤는데요. 놀랍게도 2027년에는 최신 기술뿐만 아니라 헐름 보정(Holm correction) 같은 오래된 통계 기법도 같이 급증했다는 거예요. 뭔 소리냐면, 예년과 달리 2027년 도구 중 상당수는 유행을 이끈 원작 논문이 따로 보이지 않는다는 말인데요. 쉽게 말하면, LLM(대규모 언어 모델)이 인간 연구자에게 이런 오래된 방법들을 슬쩍 추천해 준 셈이라는 겁니다.",
            "easy2_title": "LLM이 추천해 준 도구들이 연구 설계에 진짜로 쓰이기 시작했다",
            "easy2_desc": "그래서 연구진은 원작 논문이 따로 없는 28개의 도구가 실제로 어떻게 쓰이는지 확인해 봤는데요. 이 도구들을 가져다 쓴 논문 중 10%에서는 그 도구가 핵심 기여로 톡톡히 한몫하고 있다는 거예요. 평가 방식을 바꾸는 데 LLM이 큰 영향을 준다는 장점이 있는데, 대신 인간이 스스로 고민해야 할 연구 설계까지 AI가 이끌게 된다는 점도 같이 따라온다는 겁니다. 쉽게 말하면, AI가 연구 조수를 넘어 설계자 역할까지 슬금슬금 파고들기 시작했다는 말이에요.",
            "topic": "10만 편의 ICLR 제출 논문을 분석해 LLM이 인간 연구자의 도구 선택과 평가 방식에 미치는 영향을 추적한 연구예요.",
            "one_line": "10만 편의 논문으로 LLM이 연구 도구 선택에 미치는 영향을 추적했어요.",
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
          "authors": "Mona Schirmer, Edward Eichhorn, Metod Jazbec, Eric Nalisnick, Michael Muthukrishna",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37726"
        },
        {
          "canon_id": "2612.37674",
          "title": "Arguing about Responsibility: Defeasible Responsibility Attribution in Probabilistic Multiagent Systems with Imperfect Information",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37674"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "정보가 달라서 똑같이 잘못해도 책임이 달라지는데요",
            "easy1_desc": "확률형 다중 에이전트 시스템에서 책임을 나누는 일은 단순히 원인만 찾는 게 아니거든요. 에이전트 둘이 나쁜 결과에 똑같이 기여했더라도 각자가 아는 정보가 달랐다면 책임의 판정은 달라질 수 있다는 말이에요. 연구진은 완벽하지 않은 정보를 가진 확률적 동시 게임 환경에서 인과적 기여도와 비난 가능성을 서로 분리해서 책임 귀속을 다뤄봤는데요. 쉽게 말하면, 행동의 영향과 당시 알았던 정보를 따로 떼어놓고 보겠다는 겁니다.",
            "easy2_title": "기록을 바탕으로 판정이 어떻게 바뀌는지 따져봤습니다",
            "easy2_desc": "그래서 연구진은 감지 센서가 아니라 실행된 기록을 보는 외부 심판관을 두는 방식을 제안했는데요. 심판관이 인과관계와 잘못, 예측 가능성을 따져서 책임이 있는지, 다툼의 여지가 있는지, 없는지를 가려내도록 만들었어요. 이렇게 하면 최적의 행동을 할 때는 책임을 지지 않게 되고 에이전트들이 기록을 남길 동기도 생긴다는 장점이 있는데요, 대신 연산 과정이 부분 관측 마르코프 결정 과정이나 분산형 마르코프 결정 과정으로 줄어들면서 복잡도가 높아진다는 점도 같이 따라온다는 겁니다.",
            "topic": "불완전한 정보를 가진 확률적 다중 에이전트 시스템에서 인과적 기여도와 비난 가능성을 분리해 책임을 귀속하는 방법론을 다룬 논문이에요.",
            "one_line": "불완전 정보 환경에서 다중 에이전트의 책임 귀속을 판정하는 모형과 계산 복잡도를 분석했어요.",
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
          "authors": "Chunyan Mu, Muhammad Najib, Nir Oren",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37674"
        },
        {
          "canon_id": "2612.37607",
          "title": "AttuneKV: Receiver-Aware KV-Cache Handoff for Efficient Multi-Agent Inference",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37607"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "에이전트끼리 대화를 넘길 때 생기는 낭비가 문제였어요",
            "easy1_desc": "여러 에이전트(AI 시스템)가 서로 만든 메시지를 주고받을 때, 보낸 쪽의 키-값(KV) 캐시를 그대로 넘기면 다시 처음부터 입력하는 일(프리필)을 줄일 수 있는데요. 그런데 이 넘겨받은 캐시는 맥락이 달라서 받는 쪽의 상황에 딱 맞지 않을 수도 있다는 거예요. 게다가 받는 쪽은 글을 읽어 나가는(디코딩) 동안 메시지의 일부분만 필요로 할 수도 있거든요. 결국 받는 쪽에서는 다시 계산에 쓸 시간과 메모리에 남겨 둘 항목을 어떻게 고를지 두 가지 결정을 내려야 한다는 겁니다.",
            "easy2_title": "필요한 부분만 골라 넘기는 새로운 방식을 만들어 성능을 높였어요",
            "easy2_desc": "그래서 연구진은 메시지 뒤에 오는 받는 쪽의 첫 번째 토큰 하나만 전달해서 다시 계산할 위치와 남겨 둘 위치를 함께 정하는 어튠케이브(AttuneKV)라는 방법을 선보였는데요. 12,288개의 들어오는 토큰에서 밀집 프리필 방식보다 첫 토큰 생성 시간(TTFT)이 2.92배 빨라졌고, 메모리도 2배 줄였다는 거예요. 다만 긴 메시지 작업에서는 정확도가 76.95%로 밀집 프리필의 77.10%보다는 약간 낮아진다는 단점도 있는데, 대신 거대한 기준 풀을 아예 안 써도 된다는 장점이 함께 따라온다는 겁니다.",
            "topic": "다중 에이전트 대형 언어 모델(LLM) 시스템에서 키-값(KV) 캐시를 효율적으로 넘겨주어 첫 토큰 생성 시간과 메모리를 줄이는 어튠케이브(AttuneKV) 방법에 대한 연구예요.",
            "one_line": "다중 에이전트 LLM을 위한 효율적인 KV 캐시 전달법을 개발했어요",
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
          "authors": "Hung-Chun Lin, Ching-Lun Tai, Cheng-Yeh Chen, Yuan-Hsiang Lu, Raghupathy Sivakumar",
          "categories": [
            "cs.AI",
            "cs.CL",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37607"
        },
        {
          "canon_id": "2612.37605",
          "title": "Learning from Partially Corrected Labels: A Framework for Human-in-the-Loop Data Curation with Statistical Guarantees",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37605"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 데이터의 수정 기록을 그냥 흘려보내고 있었어요",
            "easy1_desc": "대형 언어 모델의 성능이 좋아지면서 요즘은 처음부터 정답을 달기보다 기존 결과를 확인하고 고치는 방식이 늘어났는데요, 이 과정에서 자연스럽게 '수정 전과 후의 기록'이 쌓이게 된다는 거예요. 그런데 지금까지는 시끄러운 라벨링 연구에서 이 기록들을 제대로 눈여겨보지 않았다는 말이에요. 쉽게 말하면, 쓸모 있는 힌트가 잔뜩 남아 있는데 그냥 지나치고 있던 셈이라는 겁니다.",
            "easy2_title": "수정 기록을 활용하는 새로운 학습 방식을 만들어 냈습니다",
            "easy2_desc": "그래서 연구진은 일부만 고쳐진 라벨을 활용하는 PCL이라는 틀을 만들었는데요, 데이터에 원래 있던 시끄러운 라벨과 일부 고쳐진 기록을 함께 쓰면 숨겨진 정답 패턴을 정확히 찾아낼 수 있다는 거예요. 이미지와 텍스트 환경에서 시험해 봤더니, 수정 기록이 모델 성능을 끌어올리는 재사용 가능한 지도 역할을 해준다는 장점이 있는데요, 대신 몇 가지 조건이 맞아야 한다는 점도 같이 따라온다는 겁니다. 쉽게 말하면, 기존 수정 내역만 잘 챙겨도 앞으로 더 나은 인공지능 주도 데이터 정제 시스템을 만들 수 있다는 말이에요.",
            "topic": "기존 데이터의 수정 전후 기록을 활용해 인공지능 학습 효율을 높이는 새로운 틀을 제안한 연구예요.",
            "one_line": "수정 기록을 활용하는 인공지능 학습 틀을 제안했어요",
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
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Ren Yin, Katsuhiko Ishiguro, Masaharu Hirose, Keita Higuchi",
          "categories": [
            "cs.AI",
            "cs.HC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37605"
        },
        {
          "canon_id": "2612.37536",
          "title": "Learning What to Remember: Dedicated Memory Writers for Long-Term AI Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37536"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "프롬프트만 쓰는 LLM으로는 기억 정리가 벅찼어요",
            "easy1_desc": "장기 기억 시스템은 대화 속에서 중요한 정보를 뽑아 정리해야 하는데요, 프롬프트만 쓰는 범용 거대언어모델(LLM)은 정보의 completeness와 structure, 그리고 cost를 동시에 잡기 어렵다는 문제가 있었거든요. 뭔 소리냐면, 그냥 시키면 빠트리거나 형식이 망가지거나 토큰 비용이 너무 많이 든다는 말이에요. 연구진은 그래서 Qwen3.5-9B를 바탕으로 만든 전용 메모리 쓰기 모델인 MemoraX-Text-Writer-1.0(MemoraX W1)을 꺼내 들었다는 겁니다.",
            "easy2_title": "두 단계 강화학습으로 기억의 질과 효율을 다 잡았어요",
            "easy2_desc": "연구진은 이를 해결하려고 데이터 파이프라인을 거쳐 두 단계의 강화학습을 붙였는데요, 첫 번째 단계는 답변의 질에 무게를 두고 Quality Writer를 만들었고, 두 번째 단계는 길이를 줄이는 데 집중해 Efficient Writer를 뽑아냈다는 거예요. 실제로 Efficient Writer는 Quality Writer보다 전체 직렬화 메모리 토큰을 52.1% 줄이면서도, 오프라인 QA 평균 점수는 3.13점 떨어지는 데 그쳤다는 장점이 있는데요, 대신 점수가 아주 약간 깎인다는 점은 감수해야 한다는 겁니다. 쉽게 말하면, 비용은 절반으로 줄이면서 성능은 거의 지켜낸 셈이라는 말이에요.",
            "topic": "인공지능 에이전트의 장기 기억 관리를 위해 정보의 질과 효율을 함께 높이는 전용 메모리 쓰기 모델과 평가 체계를 제안했어요.",
            "one_line": "장기 기억 관리를 위한 전용 메모리 모델과 학습법을 만들었어요.",
            "topic_tag": "AI 에이전트·도구",
            "limit": "앞으로는 방향성 선호 최적화와 이중 교사 오프라인 증류를 통해 하나의 모델이 프롬프트로 모드를 바꿀 수 있게 발전시키겠다는 방향만 제시했어요."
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
          "authors": "Heng You, Jinyi Liu, Haoran Li, Yuanliang Zhu, Hao Wei, Xiaoyong Chen, Qiyu Wu, Dong Li, Yan Zheng, Jianye Hao",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37536"
        },
        {
          "canon_id": "2612.37520",
          "title": "A Goal-Driven Agentic AI Framework for Autonomous Partial Wave Analysis",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37520"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "복잡해진 입자 분석을 전문가 없이 직접 해보려고 했다",
            "easy1_desc": "입자 분광학에서 상태를 밝히는 부분파 분석(Partial wave analysis, PWA)은 원래 데이터 통계와 모델이 복잡해질수록 시간이 엄청 걸리고 계산하기 어렵다는 문제가 있었는데요. 전통적인 방식은 전문가가 직접 붙어서 분석해야 하기에 한계가 뚜렷했다고 해요. 뭔 소리냐면, 분석해야 할 양은 늘어나는데 사람이 일일이 처리하기엔 벅차다는 말이에요. 쉽게 말하면, 기존 방식으로는 복잡한 데이터 분석을 따라잡기 버거웠다는 셈입니다.",
            "easy2_title": "AI 에이전트를 써서 혼자 돌고 돌며 올바른 모델을 찾아냈다",
            "easy2_desc": "그래서 연구진은 대형 언어 모델(LLM)을 바탕으로 스스로 모델을 고르고 맞추며 검증까지 반복하는 자율형 AI 프레임워크인 Auto-PWA를 만들어 봤는데요. 사람이 개입하지 않고도 빈 설정에서 시작해 복잡한 세 가지 채널에서 올바른 부분파 모델을 정확히 재구성해 냈다는 겁니다. 지식 베이스와 지속 기억 기능이 안정적인 모델 선택을 돕는다는 장점이 있는데, 대신 시스템이 복잡한 과정을 스스로 굴려야 한다는 점도 함께 따른다는 거예요. 쉽게 말하면, 사람이 하던 복잡한 분석 과정을 AI가 반복해서 스스로 해낸다는 말입니다.",
            "topic": "대형 언어 모델과 에이전트 기술을 활용해 복잡한 부분파 분석을 사람의 개입 없이 자율적으로 수행하는 프레임워크에 대한 연구예요.",
            "one_line": "대형 언어 모델 기반 자율형 프레임워크로 부분파 분석을 수행했다.",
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
          "authors": "Benhou Xiang, Shuangshi Fang, Beijiang Liu",
          "categories": [
            "cs.AI",
            "hep-ex"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37520"
        },
        {
          "canon_id": "2612.37502",
          "title": "Which Weights Should Change, and by How Much? Machine Unlearning with Language Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37502"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "언어 모델이 신경망의 가중치를 직접 고칠 수 있을까",
            "easy1_desc": "가중치 공간 프로그래밍(WSP)은 언어 모델이 신경망의 매개변수를 직접 수정해서 행동을 바꾸는 기술인데요, 어떤 가중치를 바꿔야 할지는 알지만 그 강도를 얼마나 조절해야 하는지는 아직 잘 모르는 상태예요. 연구진은 기계 학습에서 특정 데이터를 지우는 '기계 망각' 과정을 통해 모델이 이 강도를 어떻게 결정하는지 살펴봤어요. 쉽게 말하면, 모델이 신경망의 특정 연결을 얼마나 세게 건드려야 할지 스스로 판단할 수 있는지 확인해 본 셈이에요.",
            "easy2_title": "데이터를 지우는 강도를 조절하는 게 생각보다 어렵더라고요",
            "easy2_desc": "연구진이 4개의 언어 모델에게 MNIST 분류기에서 잘못된 학습 데이터의 영향을 지우도록 시켰는데요, 전체 데이터를 지울 때는 47번 중 46번이나 재학습 결과와 비슷하게 잘 해냈거든요. 그런데 절반만 지우라고 했을 때는 47번 중 14번만 성공해서 결과가 훨씬 나빴어요. 모델이 더 좋은 결과를 찾다가 오히려 더 나은 수정 방식을 버리는 경우도 있었는데, 가중치를 찾는 것과 그 수정 강도를 조절하는 건 완전히 다른 문제라는 거예요.",
            "topic": "언어 모델이 가중치 공간에서 신경망의 학습된 연관성을 수정할 때, 어떤 가중치를 선택할지와 그 수정 강도를 결정하는 능력에 관한 연구예요.",
            "one_line": "언어 모델이 신경망 가중치를 수정할 때의 강도 조절 능력을 실험했어요.",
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
          "authors": "Fabio Giampaolo, Stefano Izzo, Sara Amitrano, Francesco Piccialli",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37502"
        },
        {
          "canon_id": "2612.37493",
          "title": "Catching Schemers in the Act: Training Online Monitors to Detect Covert Misalignment",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37493"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 모니터는 일이 다 끝난 뒤에야 문제를 찾아냈다는 건데요",
            "easy1_desc": "LLM 에이전트가 관리 없이 오래 일할 때 꿍꿍이를 잡아내려면 감시자가 필요한데요, 원래는 일이 다 끝나고 나서야 비동기로 살폈기 때문에 이미 피해를 막기 어려운 상태가 되기 십상이었다는 말이에요. 뭔 소리냐면, 소 잃고 외양간 고치는 식이었다는 말이에요. 그래서 이 연구에서는 일이 진행되는 도중에 실시간으로 궤적을 평가하는 온라인 블랙박스 에이전트 모니터를 만들었다는 겁니다.",
            "easy2_title": "실시간으로 지켜보면서 비용과 속도까지 다 잡는 모니터를 학습시켰는데요",
            "easy2_desc": "연구진은 단계별 라벨을 붙이는 파이프라인을 만들고 피해를 막을 수 있을 때만 깃발을 세우는 시기적절한 지표를 도입했다고 하는데요, 프롬프트를 쓴 거대 모델은 비싸고 느리며 작은 모델은 싼 대신 중요한 정보를 놓친다는 단점이 있었다는 거예요. 장점은 오픈소스 가중치 모니터를 훈련해서 비용 대비 성능과 지연 시간 대비 성능 모두에서 파레토 최적을 달성했다는 점인데요, 쉽게 말하면 싸고 빠르면서도 성능 좋은 감시 시스템을 완성했다는 셈이에요.",
            "topic": "LLM 에이전트가 행동하는 동안 저렴하고 빠른 속도로 꿍꿍이를 실시간 감시하는 온라인 모니터 학습 방법이에요.",
            "one_line": "LLM 에이전트 행동을 실시간으로 감시하는 저비용 모니터 학습법을 만들었어요.",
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
            "evidence_by_symbols": 1,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Akshat Naik, Thierry Blankenstein, Aditya Sinha, Rich Barton-Cooper, Marius Hobbhahn",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37493"
        },
        {
          "canon_id": "2612.37479",
          "title": "Nonmonotone Scaling of Best-of-N under Reward Misalignment",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37479"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "가짜 점수만 믿고 키웠더니 진짜 성능이 떨어지더라",
            "easy1_desc": "완벽하지 않은 가짜 보상을 최적화하면 진짜 성능이 떨어지거나 심지어 여러 번 오르내리는 현상이 생길 수 있다고 하는데요. 연구진은 후보 개수 N이 늘어날 때 진짜 보상이 방향을 얼마나 자주 바꾸는지 살펴봤거든요. 뭔 소리냐면, 대충 만든 기준으로 고르다 보면 오히려 엉뚱한 결과가 나온다는 말이에요. 결국 가짜 기준과 진짜 기준이 얼마나 어긋났는지가 이런 현상을 만든다는 겁니다.",
            "easy2_title": "점수 구간을 묶어 주는 방식을 썼더니 성능이 떨어지지 않더라",
            "easy2_desc": "그래서 연구진은 점수를 특정 구간으로 묶어 주는 방식을 써서 이런 오르내림 문제를 없앴다고 하는데요. 방법은 점수를 구간별로 묶어 거친 표현을 쓰는 것인데, 이렇게 하면 어떤 예산에서도 성능이 떨어지지 않는다는 장점이 있다는 거예요. 대신 세밀한 점수 차이를 그냥 뭉뚱그려 버린다는 단점도 같이 따라온다는 겁니다. 쉽게 말하면, 정교함을 조금 포기하는 대신 엉뚱한 방향으로 튀는 현상을 막은 셈이에요.",
            "topic": "가짜 보상과 진짜 보상이 어긋날 때 후보 개수 N에 따라 성능이 오르내리는 현상을 분석하고 이를 해결할 구간 묶기 방식을 제안한 연구예요.",
            "one_line": "가짜 보상 불일치에 따른 성능 오르내림 현상을 분석하고 구간 묶기 방식을 제안했어요.",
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
          "authors": "Ujval Misra, Nivasini Ananthakrishnan, Meena Jagadeesan",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37479"
        },
        {
          "canon_id": "2612.37458",
          "title": "Lightspeed: Trustworthy Feedback for Agentic Improvement Loops, Tested on CUDA Kernel Optimization",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37458"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "믿을 만한 평가가 없으면 에이전트 개선도 무용지물이라는 것",
            "easy1_desc": "에이전트 시스템이 스스로 코드를 고치며 성능을 높이려고 해도, 평가하는 방식이 흔들리면 결국 잘못된 방향으로 가기 쉽다는 점을 짚어봤는데요. CUDA 커널 최적화 과정에서 실제로 측정이 왜곡되는 문제가 생기기 때문에, 평가를 제대로 관리하는 게 핵심이라는 말이에요. 쉽게 말하면, 채점자가 믿음직스럽지 않으면 공부를 아무리 해도 소용없다는 셈이에요.",
            "easy2_title": "라이트스피드를 만들어 에이전트가 흔들리지 않게 고쳤다는 것",
            "easy2_desc": "그래서 연구진은 평가기를 시스템의 일부로 두고 엄격하게 검증하는 라이트스피드(Lightspeed)라는 에이전트 커널 최적화 도구를 내놓았는데요. GPU 클록을 고정하고, 3시그마 테스트로 짝을 지어 비교하며, 샌드박스로 에이전트 호출을 격리하는 방식으로 피드백이 왜곡되는 일을 막았다는 겁니다. 불확실한 요소를 줄여서 안정적으로 성능을 끌어올린다는 장점이 있는데, 대신 시스템을 설계하고 검증하는 데 들어가는 준비 과정이 복잡해진다는 점도 같이 따라온다는 겁니다.",
            "topic": "스스로 코드를 고치는 에이전트 시스템에서 피드백이 왜곡되는 문제를 막기 위해 엄격한 검증 장치를 도입한 라이트스피드를 제안하고, 이를 CUDA 커널 최적화에 적용해 성능을 확인했다는 내용이에요.",
            "one_line": "에이전트 평가 왜곡을 막는 라이트스피드를 만들고 CUDA 커널 최적화 성능을 높였다.",
            "topic_tag": "AI 모델·학습법",
            "limit": "연구진은 이러한 안전장치가 스스로를 수정하는 시스템을 만들기 위한 전제조건이라고 주장하며, 이 주장을 검증하기 위해 앞으로 필요한 실험들을 확인했다고 밝혔다."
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
          "authors": "Sicheng Zhao",
          "categories": [
            "cs.AI",
            "cs.AR"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37458"
        },
        {
          "canon_id": "2612.37390",
          "title": "$T_{\\mathrm{c}}$ from real space: first-principles electron-phonon superconductivity in FHI-aims",
          "field": "다학제검색",
          "sources": [
            "다학제검색"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37390"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "복잡한 구조에서는 초전도 계산하기가 너무 힘들었거든요",
            "easy1_desc": "원래 격자나 르장드르 방식 같은 곳에서는 포논 매개 초전도 계산이 잘 되어 있었는데요, 무질서하거나 결함이 많은 큰 분자 같은 저대칭 구조에서는 이게 여전히 너무 어렵고 부담스러웠다는 거예요. 그래서 연구진은 모든 전자를 다루는 수치 원자 중심 오비탈 코드인 FHI-aims에 처음으로 초전도 계산 기능을 넣었다고 합니다. 뭔 소리냐면, 계산이 벅찼던 큰 구조에서도 초전도 현상을 직접 다뤄볼 수 있게 길을 텄다는 말이에요.",
            "easy2_title": "처음으로 큰 구조까지 계산해 보고 검증까지 마쳤다는 겁니다",
            "easy2_desc": "연구진은 FHI-aims 안에서 유한 차분법을 써서 포논 선폭이나 엘리아스베르크 함수 같은 초전도 성질들을 직접 계산하도록 만들었는데요, 입출력이 줄어들어서 원자가 200개가 넘는 커다란 단위 세포도 실제로 계산할 수 있게 되었다는 겁니다. 216개의 원자를 가진 니오븀(Nb)이나 147개의 몰리브덴-갈륨 합금, 그리고 236개의 원자를 가진 유기 초전도체까지 차례대로 시험해 봤는데요. 장점은 복잡한 유기 염에서 비정상적인 짝지음 메커니즘을 뒷받침하는 결과를 처음으로 얻어냈다는 건데, 대신 일부 물질에서는 계산된 결합이 너무 약해서 실제 실험 결과인 11.6켈빈(K)의 임계온도를 설명하기에는 턱없이 부족하다는 한계도 같이 나타났다는 겁니다.",
            "topic": "모든 전자를 다루는 수치 원자 중심 오비탈 코드 FHI-aims에 초전도 계산 기능을 처음으로 넣고, 원자가 200개가 넘는 큰 구조에서 이를 검증한 연구예요.",
            "one_line": "FHI-aims에 초전도 계산을 처음 넣고 큰 구조로 검증했어요.",
            "topic_tag": "발전·재생에너지",
            "limit": "계산된 전자-포논 결합이 너무 약해서 실험으로 나온 11.6켈빈(K)의 임계온도를 설명하기에는 충분하지 않습니다."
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
            "bad_numbers": [
              "200"
            ],
            "format": [],
            "flags": [],
            "tag": "발전·재생에너지",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Connor L. Box, Pedro N. Ferreira, Eva Kogler, Reinhard J. Maurer, Christoph Heil",
          "categories": [
            "cond-mat.supr-con"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37390"
        },
        {
          "canon_id": "2612.37363",
          "title": "Info-Store: Multimodal Information Stores for Long Context Compression",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37363"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 압축 방식은 전체 맥락을 처리할 때보다 성능이 크게 떨어지는 문제가 있었는데요",
            "easy1_desc": "긴 멀티모달 맥락을 압축해 여러 질문에 재사용하려고 하면 기존 방법들은 성능이 많이 떨어지곤 했는데요. 알고 보니 문서를 기억하는 일과 필요한 정보를 뽑아내는 일을 한꺼번에 처리하려고 했기 때문이라는 겁니다. 뭔 소리냐면, 기억과 추출을 섞어 놓으니 복잡한 문서에서 제대로 힘을 못 썼다는 말이에요. 결국 성능 저하를 막으려면 둘을 떼어놓고 봐야 한다는 게 연구진의 진단인 셈이에요.",
            "easy2_title": "기억과 추출을 떼어놓는 방식을 써봤더니 성능이 훨씬 좋아졌습니다",
            "easy2_desc": "그래서 연구진은 문서 지식을 담아두는 일과 정보를 뽑아내는 일을 따로 분리하는 info-store라는 프레임워크를 제안했는데요. 질문 없이 스스로 공부하는 방식으로 문서의 핵심을 기억해 두고, 가벼운 어댑터를 붙여서 질문에 답하거나 형식을 맞추게 만들었다는 거예요. 이렇게 했더니 텍스트와 차트, 표, 이미지가 섞인 문서에서 기존 방식들보다 뛰어난 성능을 보였다는 겁니다. 장점은 약 40배에 달하는 높은 압축률에서도 탄탄한 성능을 유지한다는 건데, 대신 도메인마다 어댑터를 미리 학습시켜야 한다는 점도 함께 기억해야 한다는 거예요.",
            "topic": "긴 멀티모달 문서를 효율적으로 압축하기 위해 정보 기억과 추출을 분리하는 info-store 프레임워크를 제안하고 그 효과를 확인한 연구예요.",
            "one_line": "기억과 추출을 분리한 멀티모달 문서 압축 프레임워크를 제안하고 성능을 검증했어요.",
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
              "easy1_title 한 줄 아님/너무 김(46자)"
            ],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Anastasios Tsetsilas, Soroush Seifi, Rahaf Aljundi",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37363"
        },
        {
          "canon_id": "2612.37361",
          "title": "StateBundle: Cause-Centered Evidence Selection for Agentic Data-Center Operations",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37361"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "복잡한 데이터센터 관리에서 정보가 너무 많아 문제였는데요",
            "easy1_desc": "자율형 데이터센터 운영에서는 에이전트가 다양한 상태 정보를 해석하고 시설과 IT 스택에 걸쳐 퍼지는 고장을 관리해야 하는데요. 현대의 운영 환경에서는 중복되고 쪼개진 정보 때문에 추론이 복잡해지고 컨텍스트와 연산 비용이 늘어난다는 거예요. 쉽게 말하면, 쓸데없는 데이터가 너무 많아서 오히려 진짜 문제를 찾기 힘든 셈이라는 말이에요.",
            "easy2_title": "핵심만 뽑아 주는 방법을 썼더니 비용이 확 줄었습니다",
            "easy2_desc": "그래서 연구진은 상태 번들(StateBundle)이라는 계층적이고 원인 중심의 증거 선택 방법을 제안했는데요, 겹치지 않는 증거를 고르고 대조 학습 등을 통해 필요한 관측값만 모으도록 했다는 거예요. 그 결과 열 개의 에이전트 시스템에서 에피소드당 모델 토큰 사용량이 전체 표준 관측값 대비 37.4%에서 80.9%까지 줄어들고 작업 성공률은 높아졌다고 밝혔습니다. 토큰을 적게 써서 비용이 아껴진다는 장점이 있는데, 대신 어떤 증거를 먼저 고르느냐에 따라 성능이 달라질 수도 있다는 점도 같이 따라온다는 겁니다.",
            "topic": "데이터센터 자율 운영에서 에이전트의 효율과 추론을 돕기 위해 원인 중심의 증거 선택 방법인 상태 번들을 제안한 연구예요.",
            "one_line": "원인 중심의 증거 선택 방법으로 토큰 비용을 줄였어요",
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
          "authors": "Chen Zhao, Mengyuan Yu, Fan Yang, Ziren Gong, Daniele Bonacorsi",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37361"
        },
        {
          "canon_id": "2612.37344",
          "title": "Keep the Whole in Mind: Metacognition-guided Visual Evidence Selection for Edge--Cloud Inference",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37344"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "필요한 정보만 골라 보내려니 중요한 걸 놓치는 문제가 있었어요",
            "easy1_desc": "에지-클라우드 협력 추론에서는 자원이 부족한 기기에서 중요한 시각적 특징만 골라 강력한 클라우드 모델로 보냅니다. 불필요한 특징을 빼면 통신 비용과 클라우드 연산이 줄어들거든요. 그런데 특징을 고를 때 몇몇 눈에 띄는 객체나 영역에만 집중하는 경향이 생겨서, 질문에 답하는 데 꼭 필요한 보조 증거는 놓치고 중복되는 세부 사항만 남기게 된다는 거예요. 쉽게 말하면, 핵심만 추리려다가 정작 질문에 답할 단서를 놓치는 셈이라는 말이에요.",
            "easy2_title": "메타인지 아이디어를 도입해 빠진 증거까지 꼼꼼하게 골라내도록 바꿨어요",
            "easy2_desc": "연구진은 메타인지를 활용해 모델의 시각적 초점을 감시하고 조절하는 시각적 증거 선택 틀을 제안했습니다. 구체적으로는 에지 모델이 전체 이미지를 보여주는 설명 프롬프트를 바탕으로 주의를 모으고, 이를 질문 조건부 주의와 비교해 우선순위를 정하는 방식이에요. 계층적 커버리지 메커니즘이 이 우선순위를 따라 각 주의 반응에 남아 있는 증거를 추적하고, 덜 다뤄진 반응을 보충하는 특징을 차례대로 골라낸다는 겁니다. 추가 학습이 필요 없고 원래의 선택된 특징을 클라우드 추론에 그대로 올린다는 장점이 있는데, 전송 예산이 늘어나는 특징에 따른 한계나 제약도 함께 작용한다는 거예요.",
            "topic": "제한된 통신 환경에서 에지-클라우드 추론의 성능을 높이기 위해, 메타인지를 활용해 질문에 필요한 시각적 증거를 빠짐없이 골라내는 새로운 틀을 제안한 논문이에요.",
            "one_line": "메타인지로 시각적 증거를 골라내는 에지-클라우드 추론 틀을 제안했어요.",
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
          "authors": "Wenhao Li, Jiamei Li, Ruozhao Yang, Jiangming Shi, Anran Li, Ming Hu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37344"
        },
        {
          "canon_id": "2612.37335",
          "title": "Evolutionary-Potential-Aware Iterative Preference Learning for LLM-Based Automatic Heuristic Design",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37335"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "당장의 성과만 보고 휴리스틱을 만들면 한계가 있어요",
            "easy1_desc": "기존의 자동 휴리스틱 설계(AHD) 방식은 거대언어모델(LLM)이 당장 만들어낸 휴리스틱의 성능만 보고 학습을 진행했는데요, 이게 왜 문제냐면 휴리스틱이 가진 장기적인 발전 가능성을 놓치기 때문이에요. 자식 노드가 어떻게 탐색되는지를 보면 부모 휴리스틱의 진짜 가치를 알 수 있는데, 기존 방식은 이런 정보를 전혀 쓰지 않았거든요. 쉽게 말하면, 당장 눈앞의 결과만 보고 판단하느라 더 좋은 길을 찾을 기회를 버리고 있었던 셈이에요.",
            "easy2_title": "자식 노드의 성과까지 고려해서 학습하니 성능이 훨씬 좋아졌어요",
            "easy2_desc": "연구진은 몬테카를로 트리 탐색(MCTS) 과정에서 새로 발견된 자식 노드들의 성과를 바탕으로 부모의 진화 잠재력 점수(EPS)를 매기는 방식을 도입했는데요, 이 점수를 활용해 휴리스틱 간의 선호도를 정하고 이를 직접 선호도 최적화(DPO)로 학습시켰어요. 이렇게 하면 당장의 성능뿐만 아니라 미래의 탐색 가치까지 반영할 수 있게 되거든요. 그 결과, 9개의 개미 군집 최적화(ACO) 과제 중 8개에서 가장 뛰어난 성능을 보였다고 연구진은 주장했어요.",
            "topic": "거대언어모델을 활용한 자동 휴리스틱 설계에서 탐색 트리의 정보를 활용해 진화 잠재력을 학습하는 새로운 프레임워크를 제안했어요.",
            "one_line": "탐색 트리의 정보를 활용해 LLM의 휴리스틱 설계 능력을 높였어요.",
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
          "authors": "Jiawei Xu, Zhuo-Yong Huang, Feng-Feng Wei, Wei-Neng Chen",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37335"
        },
        {
          "canon_id": "2612.37318",
          "title": "Self-Improving Skills from Failure: Learning to Recover, Remember, and Evolve",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37318"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "제대로 고른 기술도 엉뚱한 곳에 쓰이면 왜 문제였나",
            "easy1_desc": "에이전트가 재사용 가능한 기술을 골라서 쓰곤 하는데요, 제대로 고른 기술이라도 상황에 맞지 않게 쓰여서 실패하는 경우가 있거든요. 성공적으로 다시 시도해 보면 언제 기술을 바꿔야 할지 또는 어떻게 더 잘 써야 할지 알 수 있는 건데요. 하지만 마지막에 받는 최종 보상만으로는 기술을 잘 골랐는지 아니면 실행을 잘했는지 구분하기 어렵다는 말이에요.",
            "easy2_title": "실패한 경험에서 기술과 정책을 함께 고치도록 했다",
            "easy2_desc": "그래서 연구진은 실패했던 복구 경험을 바탕으로 기술과 에이전트의 정책을 함께 고치는 SPIRE라는 프레임워크를 선보였는데요. 실패 경험을 기록해서 기술 설명을 다듬고, 실행할 때 생긴 오류를 고치도록 지시문을 바꾸는 방식이에요. 이렇게 했더니 네 가지 안의 태스크 계열에서 95.1%의 Skill Hit과 92.2%의 Task Success를 기록하는 등 좋은 성과를 냈다는 겁니다.",
            "topic": "실패한 복구 경험을 바탕으로 에이전트의 기술과 정책을 함께 개선하는 SPIRE 프레임워크를 개발하고 성능을 평가한 연구예요.",
            "one_line": "실패 경험으로 에이전트 기술을 고치는 프레임워크를 개발했어요.",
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
          "authors": "Wenhao Dong, Huashuo Lei, Yudi Zhang, Xiao-Ping Zhang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37318"
        },
        {
          "canon_id": "2612.37295",
          "title": "LLMs as Trustors: Trustworthiness Evaluation and Task Delegation in Large Language Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37295"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "거대언어모델이 사람처럼 믿고 일을 맡길 수 있을까",
            "easy1_desc": "거대언어모델(LLM) 기반 에이전트가 사람이나 다른 에이전트에게 업무를 넘겨줄 때, 과연 어떤 기준으로 상대방을 믿고 선택하는지 살펴봤는데요. 사회인지적 신뢰 모델에 따라 상대의 능력, 의지, 그리고 상황의 적절성을 고려하는지 확인해 본 겁니다. 연구진은 모델이 관련 없는 정보에 휘둘리지는 않는지, 또 업무와 상관없는 사회성 같은 요소가 판단에 끼어드는지 분석했습니다. 쉽게 말하면, AI가 업무를 위임할 때 얼마나 합리적으로 신뢰를 평가하는지 검증한 셈이에요.",
            "easy2_title": "능력과 의지를 따져보고 업무를 맡기는 법을 알아냈어",
            "easy2_desc": "연구 결과, 모델들은 능력과 의지, 상황 적절성을 신뢰의 핵심 요소로 잘 파악하고 있었는데요. 특히 업무를 맡길 때는 상대의 의지보다 능력을 더 중요하게 여기는 경향을 보였습니다. 사회성은 능력이 비슷한 두 대상을 비교할 때만 선택에 영향을 미쳤거든요. 연구진은 이런 결과가 AI 에이전트가 업무를 위임할 때 그 과정을 예측하고 감사할 수 있게 만드는 중요한 진전이라고 주장했습니다.",
            "topic": "거대언어모델 기반 에이전트가 신뢰를 평가하고 업무를 위임하는 과정에서 어떤 요소를 우선순위에 두는지 분석한 연구예요.",
            "one_line": "거대언어모델이 신뢰를 평가하고 업무를 위임하는 기준을 두 가지 실험으로 분석했어요.",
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
          "authors": "Filippo Cantucci, Rino Falcone",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37295"
        },
        {
          "canon_id": "2612.37228",
          "title": "World Before Pixels: Agentic Physical Simulation for Text-to-Video Synthesis",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37228"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "겉보기만 그럴듯하지 물리 법칙은 잘 몰랐거든요",
            "easy1_desc": "텍스트로 영상을 만드는 기술이 보기에는 그럴듯해졌는데요, 물건의 생김새나 재질 그리고 힘을 주고받는 과정을 영상만 보고 배우기에는 한계가 있었다는 말이에요. 뭔 소리냐면, 데이터가 아무리 많아도 눈에 보이는 겉모습만으로는 물체의 단단함이나 움직이는 법칙까지 완벽하게 알아내기는 어렵다는 겁니다. 그래서 영상이 실제 물리 법칙대로 움직이지 않거나 상호작용이 어긋나는 문제가 생기곤 했는데요. 연구진은 영상 모델이 단순히 겉모습만 흉내 내는 방식으로는 한계가 분명하다고 봤다는 거예요.",
            "easy2_title": "영상을 만들기 전에 물리 시뮬레이션을 먼저 돌려봤습니다",
            "easy2_desc": "그래서 연구진은 영상을 바로 그리는 대신, 텍스트 입력이 들어오면 그에 맞는 가상의 물리 세계를 먼저 만들고 시뮬레이션을 거친 뒤에 영상을 합성하는 방법을 제안했는데요. 시각 언어 제어기가 시뮬레이션 결과를 살펴보고 잘못된 부분을 수정하며 맞추어 가는 구조예요. 이렇게 하면 추가로 모델을 학습시키지 않고도 물리적으로 정확한 움직임과 생생한 영상을 함께 얻을 수 있는 장점이 있는데요, 대신 사전에 정교한 물리 환경을 짜고 검증하는 과정이 꼭 필요하다는 점도 같이 따라온다는 겁니다.",
            "topic": "영상이 물리 법칙을 따르도록 만들기 위해, 겉모습을 그리기 전에 가상의 물리 세계를 먼저 시뮬레이션하고 검증하는 에이전트 기반 틀을 제안한 연구예요.",
            "one_line": "물리 시뮬레이션을 먼저 거치는 영상 생성 에이전트 틀을 개발했어요.",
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
          "authors": "Ziyi Liu, Bingrui Gong, Yizao Tang, Xuxuan He, Jingrui Xing, Baoquan Chen, Xingyu Ni, Mengyu Chu",
          "categories": [
            "cs.AI",
            "cs.GR"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37228"
        },
        {
          "canon_id": "2612.37223",
          "title": "Measuring and Improving Drawing Abilities in Vision-Language Models through the Lens of Human Cognition",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37223"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI가 그림을 그릴 수 있다고 하는데 사실 기준이 명확하지 않았거든요",
            "easy1_desc": "사람은 언어 말고도 그림을 그리며 생각을 나누는데요, 인공지능(AI)에게도 이 능력을 주려는 관심이 커졌지만 실제로 모델이 그림을 그린다는 게 뭔지 정의가 잘 안 되어 있었던 거예요. 기존 방법들은 제각각 따로 노는 좁은 과제들에만 머물러 있어서, AI가 진짜로 두루 쓸 수 있는 그림 능력을 얻었는지 알 수가 없었다는 말이지요. 쉽게 말하면, 그림 그리는 AI라고 부르기는 했는데 기준이 엉성했다는 겁니다.",
            "easy2_title": "사람의 인지 과정을 본떠서 기준을 만들고 훈련까지 해 봤는데요",
            "easy2_desc": "연구진은 인간의 인지 연구를 바탕으로 시각적 내용의 원천과 필요한 변형 정도라는 두 가지 축으로 이뤄진 통합된 그림 과제 공간을 새로 만들었어요. 이 공간에 기존 방법들을 끼워 맞춰 봤더니 그림 능력이 여전히 쪼개져 있다는 게 드러났는데요, 그래서 8가지 과제로 이뤄진 벤치마크를 만들어 모델 20개를 평가해 봤다는 겁니다. 그 결과, 함수 그래프 그리기 같은 상징적인 과제는 잘하는데 시각 자료에 맞춰 선을 정확히 긋는 건 어려워한다는 단점이 있었어요. 대신 이 문제를 해결하려고 과제 공간을 따라 합성 훈련 데이터를 만들어서 미세조정(fine-tuning)을 해 봤더니, 선 긋기가 좋아지고 보지 못한 과제에도 성능이 이어지면서도 일반 언어 성능은 거의 그대로 지켜졌다는 장점이 확인된 셈이에요.",
            "topic": "인간의 인지 과정을 빌려 시각-언어 모델(VLM)의 그림 능력을 측정할 수 있는 통합된 과제 공간과 벤치마크를 제안하고, 이를 통해 모델의 성능을 평가하고 끌어올린 연구예요.",
            "one_line": "인간의 인지를 바탕으로 시각-언어 모델의 그림 능력을 평가하는 벤치마크를 만들고 성능을 높였어요.",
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
          "authors": "Marco Cipriano, Hannah Gao, Idan Shenfeld, Gerard de Melo, Antonio Torralba, Yael Vinker",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37223"
        },
        {
          "canon_id": "2612.37204",
          "title": "Probing the Representational Structure of Food and Social Craving in the Human Brain",
          "field": "다학제검색",
          "sources": [
            "다학제검색"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37204"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "배고픔과 외로움이 뇌에서 어떻게 얽히는지 잘 몰랐거든요",
            "easy1_desc": "연구진은 금식과 사회적 고립이 갈망을 일으킬 때 뇌의 다양한 부위에서 시각적 단서들이 어떻게 관계를 맺는지 분명하지 않았다고 봤는데요, 그래서 32명의 참가자가 금식과 고립 뒤에 음식과 꽃, 사회적 단서를 볼 때 찍은 fMRI 데이터를 다시 분석해 봤다는 겁니다. 뇌 부위마다 단서와 상태를 조직하는 방식이 다르다는 걸 알아내려 한 셈이에요. 쉽게 말하면, 배고픔과 외로움이라는 상태가 뇌 속에서 어떤 지도처럼 그려지는지 살펴보려 했다는 말입니다.",
            "easy2_title": "뇌 부위마다 단서를 묶는 방식이 다 다르다는 걸 밝혀냈어요",
            "easy2_desc": "그래서 연구진은 뇌의 여러 부위에서 나온 신경 패턴을 모델과 비교해 228개의 유의미한 연관성을 찾아냈는데요, 어떤 부위는 상태를 따지고 어떤 부위는 단서의 종류를 따지며 복잡한 패턴을 보였다는 겁니다. 뇌 전체에 걸쳐 표현 구조가 다양하게 나타난다는 장점이 있지만, 이게 온전히 결핍 맞춤형机制(기작)을 뜻하는지는 아직 확실히 모른다는 한계도 같이 남는다는 거예요. 서류나 측정값에서 뚜렷한 차이를 확인했으나, 그 원인이 정확히 무엇인지는 더 따져봐야 한다는 말입니다.",
            "topic": "인간의 뇌에서 금식과 사회적 고립에 따른 음식 및 사회적 갈망의 신경 표현 구조를 fMRI 데이터 재분석으로 파악했어요.",
            "one_line": "금식과 고립 속 뇌의 갈망 신경 구조를 fMRI 재분석으로 파악했어요",
            "topic_tag": "의료·바이오",
            "limit": "관찰된 패턴이 온전히 결핍 특이적 기작을 반영하는지는 여전히 명확하지 않다는 한계가 있어요."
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
          "authors": "Anna Palatkina, Jie Mei",
          "categories": [
            "q-bio.NC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37204"
        },
        {
          "canon_id": "2612.37190",
          "title": "Hybrid AI Platform for Automated Grading of Handwritten Mathematical Solutions",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37190"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "손으로 쓴 수학 풀이를 자동으로 채점하기가 어려웠어요",
            "easy1_desc": "정형화되지 않은 답변을 알아보고 평가하는 게 복잡해서 손으로 쓴 수학 풀이를 자동으로 채점하는 일은 원래 까다로운 과제로 남아 있었는데요. 연구진은 이미지 전처리, 대형 언어 모델(LLM) 기반 기준 생성, 그리고 모범 답안 없이도 부분 점수를 매길 수 있는 AI 채점기를 합친 하이브리드 AI 플랫폼을 개발해서 검증해 봤어요. 60명의 지원자가 낸 192개의 풀이와 전문가 채점 쌍으로 실험해 봤더니, AI 평가와 전문가 평가가 크게 일치하는 결과로 보입니다. 쉽게 말하면, 사람이 일일이 채점하던 수학 풀이를 AI가 대신 맡아볼 수 있는 토대를 마련했다는 말이에요.",
            "easy2_title": "하이브리드 AI 플랫폼을 만들었더니 전문가와 비슷한 수준으로 채점해 줬어요",
            "easy2_desc": "그래서 연구진은 이미지 전처리나 LLM 기반 기준 생성 같은 기술을 묶어 모범 답안 없이도 부분 점수를 주는 AI 플랫폼을 실제로 만들어 시험해 봤는데요. 실험 결과 Q 85.9%, 카파 0.815로 AI와 전문가 채점이 크게 일치한다는 점을 확인했어요. 다만 점수를 매길 때 기준을 너무 엄격하게 따르다 보니 점수가 전체적으로 9.9% 낮게 매겨지는 과소평가 편향도 함께 나타났다는 단점이 있는데요, 미리 채점 규칙을 조정하면 이 문제를 줄일 수 있다고 해요. 장점은 반복적인 채점 업무를 줄이면서도 전문가 판단과 비슷한 일관성을 낼 수 있다는 건데, 대신 채점 규칙을 사전에 잘 맞춰야 한다는 점이 같이 따라온다는 겁니다.",
            "topic": "연구진은 모범 답안이 없어도 손으로 쓴 수학 풀이에 부분 점수를 매길 수 있는 하이브리드 AI 플랫폼을 개발하고 전문가 평가와 비교해 검증했어요.",
            "one_line": "모범 답안 없이 손으로 쓴 수학 풀이를 채점하는 하이브리드 AI 플랫폼을 개발했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "연구진은 채점 기준을 너무 엄격하게 따르면서 점수가 전체적으로 9.9% 낮게 매겨지는 과소평가 편향이 나타났다고 밝혔어요."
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
          "authors": "Maxim Pugachev, Kristina Popova, Ilya Karsakov, Mikhail Semenov",
          "categories": [
            "cs.AI",
            "cs.CY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37190"
        },
        {
          "canon_id": "2612.37185",
          "title": "Guardrails against herding and oscillation of large language model home energy agents in IoT demand response",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37185"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "가정용 AI가 동시에 움직이면서 오히려 새로운 전력 피크가 생겼습니다",
            "easy1_desc": "대형 언어 모델 기반의 사물인터넷(IoT) 에이전트들이 요금이나 제약 조건에 맞춰 전력 사용을 조절하려고 해 봤는데요, 비슷한 모델을 쓰는 집들이 많아지다 보니 동시에 똑같은 결정을 내려서 예상치 못한 전력 수요 폭주가 일어났다는 겁니다. 시간대별 요금제에서는 한꺼번에 전기를 쓰면서 새로운 수요 피크가 생기고, 실시간 요금제에서는 날마다 피크가 크게 흔들린다는 말이에요. 몰라서 틀린 게 아니라 다 같이 똑같이 움직여서 문제가 생겼다는 셈이에요.",
            "easy2_title": "전기차 충전을 섞고 수정 주기를 조절해 전력 폭주를 막아봤습니다",
            "easy2_desc": "그래서 연구진은 가정용 에너지 게이트웨이에 안전장치를 제안해서, 비용이 비슷한 일정 안에서 전기차 충전 순서를 무작위로 섞고 에이전트들이 계획을 수정하는 주기를 조절해 봤는데요, 이렇게 했더니 평균 가정 요금을 늘리지 않고도 하루 평균 최대 전력 수요를 13%에서 31%까지 줄일 수 있었다는 겁니다. 언어 모델을 다시 학습시킬 필요 없이 파이썬 구현 기준으로 각각 14마이크로초와 3마이크로초밖에 걸리지 않는다는 장점이 있는데, 대신 일정을 무작위로 섞는 과정에서 개별 집의 충전 순서가 매번 달라질 수 있다는 점도 같이 따라온다는 겁니다.",
            "topic": "대형 언어 모델 기반의 사물인터넷 에이전트가 가정 전력을 조절할 때 생기는 동조 현상을 막기 위한 안전장치 제안과 그 효과에 대한 연구예요.",
            "one_line": "대형 언어 모델 기반 사물인터넷 에이전트의 전력 수요 쏠림을 막는 안전장치를 제안했어요.",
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
          "authors": "Hanwen Zhang, Dusit Niyato, Yinqiu Liu, Wei Zhang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37185"
        },
        {
          "canon_id": "2612.37182",
          "title": "RGBMimic: Direct Humanoid Control from Monocular RGB Video",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37182"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "특수 장비 없이 카메라 하나로 로봇을 조종하려고 했는데요",
            "easy1_desc": "카메라 한 대로 사람의 움직임을 영상으로 담아 로봇을 조종하는 시스템들이 있는데요, 기존에는 영상을 로봇이 따라 할 자세 목록으로 바꿔서 넣었거든요. 그랬더니 로봇이 보폭이 짧아지거나 박자를 놓치거나 넘어지는 일이 생겼다는 겁니다. 발을 디디거나 뗄 때 생긴 실수가 사실은 몇 단계 먼저 들어간 명령 속 무게중심 이동에서부터 꼬였기 때문이라는 말이에요.",
            "easy2_title": "영상을 직접 모터 명령으로 바꾸는 방식을 만들었습니다",
            "easy2_desc": "그래서 연구진은 영상의 특징을 바로 로봇 모터 명령으로 이어 주고 그 움직임에서 다시 학습하는 정책인 RGBMimic을 선보였는데요, 학습 과정에서 미분 가능한 월드 모델이 20단계의 닫힌 루프 실행을 미리 예측하도록 했다는 거예요. 발을 들거나 내릴 때 생긴 오차가 컨트롤러를 거쳐 거꾸로 전해지면서 앞선 명령을 다듬어 준다는 겁니다. 덕분에 시뮬레이션에서 관절 각도 오차가 10.7% 줄고 발 들림 오차도 47.8% 줄어드는 장점이 생겼는데, 대신 9개의 기존 기준 모델과 비교해야 하는 복잡함도 같이 따른다는 셈이에요.",
            "topic": "단일 RGB 영상에서 휴머노이드 로봇의 모터 명령을 바로 이끌어내는 RGBMimic 제어 방식에 대한 내용이에요.",
            "one_line": "단일 영상으로 휴머노이드 로봇을 제어하는 RGBMimic을 개발했어요.",
            "topic_tag": "제어·로봇",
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
            "tag": "제어·로봇",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Zejian Kang, Xiangbo Wang, Xiangru Huang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37182"
        },
        {
          "canon_id": "2612.37179",
          "title": "Controlled Mechanism Migration: Joint Intervention and Polyhedral Dynamic Control",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37179"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "옛날 방식에서 새 판으로 옮겨갈 때 무엇이 문제였나",
            "easy1_desc": "연구진은 쓰던 방식을 바꿀 때 옛날 채널을 줄이면서 참가자들을 새 시장으로 끌어들이는 과정을 살펴봤는데요, 채널을 줄이면 기다리는 사람들이 머무를 가치가 낮아지고 돈을 주고 사람을 모으기도 쉬워진다는 거예요. 한 번 돈을 주고 움직이게 만들면 그다음부터는 돈을 주지 않아도 사람들이 알아서 움직이는 연쇄 효과가 생긴다는 말입니다. 쉽게 말하면, 옛날 판을 줄이는 조치가 계속 이어지기 때문에 미래에 도달할 이동 기준점이 오늘의 최선책을 좌우한다는 겁니다.",
            "easy2_title": "그래서 무엇을 했고 무엇이 달라졌나",
            "easy2_desc": "연구진은 응답 영역과 보상 영역의 경계가 명확할 때 미래의 기준점들을 거꾸로 추적하는 유한 수평 피드백 재귀 방식을 내놨는데요, 이 방식을 썼더니 두 가지 레버를 따로 쓰는 것보다 함께 제어할 때 비용이 $k$배 줄어든다는 것을 확인했다는 거예요. 3명과 8명 사이의 에이전트 실험을 통해 지속적인 이동을 살펴보고 최대 5,137명의 광고주를 다룬 시뮬레이션으로 구성과 협력 이점을 검증했다는 말입니다. 복잡한 시장 이동 과정을 수학적으로 정확하게 풀어낸다는 장점이 있는데, 대신 모델의 조건이 맞지 않으면 복잡도가 커진다는 한계도 같이 따라온다는 겁니다.",
            "topic": "시장 메커니즘을 바꿀 때 미래의 이동 기준점을 거꾸로 추적하여 공동으로 제어하는 방식을 연구한 내용이에요.",
            "one_line": "시장 메커니즘 전환 과정의 이동 기준점과 공동 제어 방식을 분석했어요.",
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
            "format": [],
            "flags": [],
            "tag": "수학·이론",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yusen Wu, Xiaotie Deng",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37179"
        },
        {
          "canon_id": "2612.37106",
          "title": "CatPaw: an agentic system for computational catalysis through graph engineering",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37106"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "복잡한 촉매 계산을 전문가 없이 하기가 어려웠습니다",
            "easy1_desc": "밀도범함수이론을 써서 원자 수준에서 촉매를 찾는 연구가 늘고 있는데요, 과학적인 질문을 믿을 수 있는 계산 과정으로 바꾸려면 여전히 전문 지식과 사람이 직접 손으로 조율해야 하는 일이 많거든요. 뭔 소리냐면, 쓸 수 있는 도구는 많은데 이걸 다 연결해서 돌리려면 사람이 일일이 개입해야 한다는 말이에요. 쉽게 말하면, 손이 너무 많이 가서 연구 속도가 더뎌지는 문제인 셈입니다.",
            "easy2_title": "스스로 일하는 에이전트 시스템을 만들어 계산 과정을 자동화했습니다",
            "easy2_desc": "그래서 연구진은 끝까지 혼자 돌릴 수 있는 다중 에이전트 시스템인 CatPaw를 만들었는데요, 구조 모델링부터 검증까지 30가지 과학·계산 도구를 엮어서 단계별로 실행하도록 설계했어요. 이렇게 했더니 기존 에이전트 틀보다 과학적 정확도와 일 끝내기 면에서 더 잘 나온다고 하거든요. 다만 이렇게 시스템에 맡기면 사람이 직접 깊숙이 개입하기는 어려워진다는 점도 함께 있다는 겁니다.",
            "topic": "촉매 계산 연구를 처음부터 끝까지 자동화하기 위해 여러 도구를 엮은 다중 에이전트 시스템 CatPaw를 개발하고 평가한 내용이에요.",
            "one_line": "촉매 계산을 자동화하는 다중 에이전트 시스템 CatPaw를 개발하고 평가했어요.",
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
          "authors": "Situo Zhang, Xuanze Lin, Lu Chen, Xianyang Zhang, Zichen Zhu, Hanqi Li, Bo Chen, Xueqing Gong, Yuqiang Li, Xin Chen, Kai Yu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37106"
        },
        {
          "canon_id": "2612.37096",
          "title": "ProMoA-VPO: Progressive Multi-Objective Alignment for Video Prompt Optimization",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37096"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "영상을 예쁘게 만들려고 프롬프트를 고치려니 한쪽이 망가지더라",
            "easy1_desc": "연구진은 요즘 인공지능 영상 생성 모델이 사용자가 입력하는 프롬프트에 너무 민감해서 이를 다듬는 연구가 한창인데요, 문제는 영상을 좋게 만들려고 한 가지 기준만 올리면 다른 기준이 망가지는 여러 목표가 얽힌 상황이라는 거예요. 기존에는 먼저 모범 답안으로 기초 학습을 시키고 선호도에 맞춰 정렬하는 방식을 썼는데, 이 두 단계 모두 이런 여러 목표를 다루도록 설계되지 않았다는 말이에요. 기초 학습 단계에서는 모든 프롬프트에 똑같은 지시를 주다 보니 다양한 방향으로 다듬기 어렵고, 정렬 단계에서는 한 번에 모든 목표를 섞어서 최적화하다 보니 신호가 센 쪽에 쏠려 꼼수가 생기기 쉽다는 겁니다.",
            "easy2_title": "여러 목표를 단계별로 나누어 학습하는 새로운 방식을 내놓았다",
            "easy2_desc": "그래서 연구진은 프로모에이-브이피오(ProMoA-VPO)라는 다중 목표를 단계별로 맞추는 새로운 방식을 제안했는데요, 기초 학습 단계에서는 원래 프롬프트와 목표 품질에 따라 동적으로 지시문을 만들어 여러 방향으로 탐색할 수 있게 바꿨다는 거예요. 정렬 단계에서는 여러 목표를 그룹별로 쪼개어 차례대로 학습하면서, 이전 단계에서 쌓은 성능을 유지하도록 묶어 주어 꼼수를 줄이는 장점이 있다는 겁니다. 대신 단계를 여러 번 나누어 거쳐야 하므로 학습 과정이 복잡해진다는 점도 같이 따라온다는 말이에요.",
            "topic": "여러 품질 기준이 얽힌 텍스트 기반 영상 생성(Text-to-Video, T2V) 프롬프트를 여러 단계로 나누어 균형 있게 최적화하는 새로운 방법을 제안한 연구예요.",
            "one_line": "영상 생성 프롬프트 최적화를 위해 단계별 다중 목표 정렬 방식을 제안했어요.",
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
          "authors": "Ji-Hye Oh, Hyun Jung Lee, Eunjung Jo, Tae-Eui Kam",
          "categories": [
            "cs.AI",
            "cs.CV"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37096"
        },
        {
          "canon_id": "2612.37084",
          "title": "Multigenerational dynamics of safety mechanism contamination in cross-border AI distillation",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37084"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "다른 나라 AI를 그대로 배워오면 위험 필터가 오염될 수 있습니다",
            "easy1_desc": "연구진은 인공지능(AI) 모델의 안전 정책이 지역마다 다르기 때문에, 국경을 넘는 지식 증류를 할 때 안전 장치가 오염될 위험이 있다고 봤는데요. 세 가지 거친 입력 상태를 가진 통계역학 모델을 만들고 재규격화 그룹 방식을 써서 안전 오염이 어떻게 번지는지 살펴봤다는 겁니다. 결국 두 정책이 의견이 갈리는 입력에서는 안전성이 떨어질 수 있다는 말이에요.",
            "easy2_title": "외부 선생님의 능력이 좋으면 세대를 거쳐도 오염을 막아낼 수 있습니다",
            "easy2_desc": "그래서 연구진은 학생 모델이 이전 세대와 고정된 외부 교사로부터 함께 배우는 과정을 분석했는데요. 외부 교사의 신뢰성과 안전성이 모두 높을 때, 학생들이 여러 세대를 거치며 오염을 버텨내기 위해 세대 0에서 넘어야 하는 안전 기준선을 찾아냈다는 겁니다. 다만 학생의 초기 안전성이 너무 낮다면 중간 정도의 능력을 가진 교사로부터 배워서 이를 개선할 수도 있다는 장점이 있다는 겁니다.",
            "topic": "국경을 넘는 AI 지식 증류 과정에서 안전 장치가 오염되는 양상을 통계역학 모델로 분석한 연구예요.",
            "one_line": "AI 지식 증류 과정의 안전 장치 오염을 통계역학 모델로 분석했어요.",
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
          "authors": "Miao-Miao Yi, C. P. Sun",
          "categories": [
            "cs.AI",
            "cond-mat.stat-mech"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37084"
        },
        {
          "canon_id": "2612.37049",
          "title": "MobiCLI: Benchmarking CLI and Hybrid GUI-CLI Interaction for Mobile Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37049"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "모바일 에이전트가 화면만 보고 일하는 게 문제였어요",
            "easy1_desc": "그동안 모바일 에이전트는 주로 화면(GUI)을 직접 클릭하는 방식으로만 연구되어 왔는데요, 그러다 보니 명령어를 입력하는 방식인 CLI(Command-Line Interface)가 가진 효율성을 놓치고 있었다는 거예요. CLI를 쓰면 화면을 일일이 누르지 않아도 복잡한 작업을 빠르게 처리할 수 있는데, 기존 방식은 이런 능력을 전혀 활용하지 못했던 셈이에요. 쉽게 말하면, 손가락으로만 화면을 누르느라 더 빠르고 정확한 명령어 입력 도구를 쓰지 못하고 있었던 겁니다.",
            "easy2_title": "명령어와 화면을 같이 쓰도록 바꾸고 성능을 높였어요",
            "easy2_desc": "연구진은 CLI와 GUI를 함께 활용하는 능력을 평가하기 위해 모바일 벤치마크인 MobiCLI를 만들었는데요, 이를 통해 에이전트가 파일 관리나 데이터 처리 같은 5가지 상황에서 얼마나 잘 움직이는지 확인해 봤어요. 실험 결과 기존 에이전트들은 CLI를 잘 활용하지 못했지만, 연구진이 제안한 MobiMux라는 프레임워크를 썼더니 성공률이 최대 16.4% 포인트까지 올랐다는 거예요. 결과적으로 명령어와 화면을 적절히 섞어 쓰는 방식이 모바일 작업의 효율을 크게 높인 셈입니다.",
            "topic": "모바일 에이전트의 효율적인 작업을 위해 GUI와 CLI를 결합한 새로운 평가 체계와 프레임워크를 제안했어요.",
            "one_line": "모바일 에이전트의 성능 평가를 위해 GUI와 CLI 결합 환경을 구축하고 개선했어요.",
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
          "authors": "Jiahao Zeng, Meng Zhang, Ming Tang, Mengchen Zhao, Yuan Wu, Ningning Ding",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37049"
        },
        {
          "canon_id": "2612.37003",
          "title": "Bias-Optimal Neural Universal Search With Large Language Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.37003"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "옛날 방식의 탐색은 사람이 쓴 프로그램의 흐름을 몰랐거든요",
            "easy1_desc": "컴퓨터 문제 풀이 기술인 범용 탐색(US, Universal Search)은 원래 모든 프로그램 후보를 하나씩 만들어 검사했는데요, 1994년 이후에는 어셈블리어 같은 기초 명령어 수준에서 최대 엔트로피 분포로 시작해 왔다는 거예요. 문제는 이런 방식이 사람이 실제로 쓰는 프로그램의 특징을 전혀 모른 채 무작정 찾으려다 보니 비효율적일 수밖에 없었다는 점입니다. 쉽게 말하면, 사람이 짜는 코드의 흐름을 반영하지 못해 시간이 오래 걸렸다는 말이에요.",
            "easy2_title": "대형 언어 모델을 붙여서 사람이 코딩하듯 탐색하게 바꿨습니다",
            "easy2_desc": "그래서 연구진은 코딩을 할 줄 아는 파운데이션 모델(Foundation Models)과 거대 언어 모델(LLM, Large Language Models)을 활용해 사람이 쓴 프로그램에 큰 편향을 주는 보너스(BONUS, Bias-Optimal Neural Universal Search) 방식을 제안했는데요, LLM이 점점 길어지는 프로그램으로 사고의 사슬(COT, Chain-of-Thought) 과정을 깊이 있는 깊이 우선 탐색(Depth-First Search) 단계로 이끌어간다는 겁니다. 실험 결과, 같은 토큰 예산을 쓴 기존 LLM의 표준 디코딩 방식보다 성능이 뛰어났고 훨씬 큰 LLM을 쓴 트리 탐색이나 에이전트 방식과도 경쟁할 만한 성공률을 보였다고 해요. 범용성과 점근적 최적성, 그리고 실제로 쓸 수 있는 실현 가능성을 모두 잡았다는 장점이 있는데, 대신 모델의 구조와 탐색 단계가 복잡해진다는 점도 함께 따른다는 겁니다.",
            "topic": "대형 언어 모델과 기존의 범용 탐색 기술을 결합하여 코드 생성과 퍼즐 풀이 성능을 높인 보너스(BONUS) 방식에 대한 설명이에요.",
            "one_line": "대형 언어 모델 기반의 최적 범용 탐색 방식을 제안하고 성능을 입증했어요.",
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
          "authors": "J\\\"urgen Schmidhuber, Yanning Dai, Yifan Xu, Wenyi Wang, Firas Laakom, Li Nanbo, Yuhui Wang",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.37003"
        },
        {
          "canon_id": "2612.36966",
          "title": "FinLean: Towards Autonomous Discovery and Formal Verification of Financial Theories",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36966"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "금융 이론을 형식 언어로 바꿨더니 놓치는 게 생기더라고요",
            "easy1_desc": "연구진이 금융 이론을 형식 언어로 번역해 봤는데요, 거래 기록만으로는 누가 어떤 포지션을 가졌는지 알 수 없는 구멍이 생겨서 가격 변화를 다르게 예측하게 된다는 겁니다. 뭔 소리냐면, 기록은 비슷해도 짧은 매도 금지가 가격을 올리는지 판단할 때 시장마다 결론이 갈릴 수 있다는 말이에요. 결국 조건이 묘하게 달라지면 이론의 결과도 흔들린다는 셈이에요.",
            "easy2_title": "핀리인을 만들어서 금융 이론을 자동으로 찾고 검증해 봤습니다",
            "easy2_desc": "그래서 연구진은 금융 주장이 성립하는 조건을 자동으로 찾아내고 검증하는 프레임워크인 핀리인(FinLean)을 도입했는데요, 에이전트가 제안된 규칙과 경쟁하는 설명을 구분하는 테스트를 고르고 린(Lean) 시스템이 증명이나 반례를 확인하는 방식이에요. 규칙을 찾아내는 장점이 있는데, 대신 어떤 유한 표본이든 더 큰 시장에서는 실패하는 라이벌이 존재한다는 한계도 같이 따라온다는 겁니다. 쉽게 말하면, 완벽해 보여도 규모가 커지면 뚫릴 수 있다는 거예요.",
            "topic": "시장 규칙이 가격과 인센티브에 미치는 영향을 자동으로 찾아내고 검증하는 핀리인 시스템을 제안한 연구예요.",
            "one_line": "금융 이론을 검증하는 핀리인 프레임워크를 개발하고 에이전트로 규칙을 찾았다",
            "topic_tag": "AI 모델·학습법",
            "limit": "어떤 유한한 표본이라도 더 큰 시장에서는 실패하는 경쟁 상대가 존재한다고 연구진은 밝혔습니다."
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
          "authors": "Wentao Zhang, Yilei Zhao, Guangyan Gan, Shuo Sun, Lin William Cong",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36966"
        },
        {
          "canon_id": "2612.36912",
          "title": "Learning to Surpass: Training Tool-Using Agents with Anchored Feedback",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36912"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "결과만 있고 중간 과정이 없어서 도구 쓰는 에이전트를 가르치기가 어려웠거든요",
            "easy1_desc": "연구진은 좋은 시연 결과만 있고 중간에 도구를 어떻게 썼는지에 대한 기록이 없을 때 계획을 세우는 에이전트를 훈련하기가 까다롭다고 보았는데요, 보통은 그 빠진 기록을 억지로 채워 넣고 모방 학습을 시킨다는 겁니다. 그런데 이 방식은 간접적일 뿐더러 기준을 겨우 따라가는 수준에 갇혀서 더 잘하도록 발전하기가 어렵다는 단점이 있거든요. 쉽게 말하면, 남이 한 흉내만 겨우 내고 스스로 더 나아지지는 못하는 셈이라는 말이에요.",
            "easy2_title": "기준을 붙여 비교하며 평가했더니 모방 학습보다 훨씬 뛰어난 결과를 냈다는 겁니다",
            "easy2_desc": "그래서 연구진은 단순히 흉내를 내는 대신 기준점(anchor)을 고정해 두고 거대 언어 모델(LLM) 심판관이 비교 평가하면서 더 잘하도록 훈련하는 방식을 제안했는데요, 이렇게 했더니 기준점이 안정적인 최적화 목표가 되어 심판관의 편견을 줄여 준다는 겁니다. 여행 계획 벤치마크인 TripTailor에서 이 방식을 적용했더니 최종 성공률이 80.1%를 기록해, 기존 모방 학습의 43.7%보다 크게 뛰어올랐다고 하는데요, 제약 조건을 만족하는 능력이나 선호도까지 여러 심판관과 보상 모델에 걸쳐 고루 좋아졌다는 거예요. 쉽게 말하면, 정답을 그대로 베끼게 하는 것보다 비교하며 이기게 만드는 게 훨씬 효과적이라는 겁니다.",
            "topic": "중간 과정 기록 없이 결과만 있는 상황에서 기준점 기반 비교 피드백을 활용해 도구를 사용하는 에이전트를 더 뛰어난 플래너로 훈련하는 방법론에 대한 연구예요.",
            "one_line": "기준점 기반 비교 피드백으로 도구 사용 에이전트를 더 우수하게 훈련하는 방법을 제안했어요.",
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
          "authors": "John Gkountouras, Fengjun Wang, Angelantonio Castelli, Satendra Kumar",
          "categories": [
            "cs.AI",
            "cs.CL",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36912"
        },
        {
          "canon_id": "2612.36907",
          "title": "HighwayRAG: Compiling Entity-Mediated Walks into a Passage Graph for Millisecond Multi-Hop Retrieval",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36907"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 방식은 왜 단계마다 시간이 오래 걸렸을까",
            "easy1_desc": "여러 문서를 거쳐 답을 찾는 멀티홉 질의응답에서는 그래프 알고리즘으로 증거를 찾아오는데, 이 과정에서 반복 계산이 많아져 비용이 커진다는 문제가 있었거든요. 연구진이 확인해 봤더니 그래프 전파 방식은 중간 단계 답이 필요한 증거를 찾는 데는 유리한데, 초기 단계는 이미 일반 검색으로도 충분히 싸고 빠르게 찾을 수 있더라는 겁니다. 결국 두 방식의 장단점이 달라서, 이를 어떻게 섞어 쓰느냐가 핵심이라는 말이에요.",
            "easy2_title": "고속도로처럼 미리 길을 닦아 속도를 엄청나게 높였다",
            "easy2_desc": "그래서 연구진은 복잡한 과정을 미리 다 계산해 두고 패스이지 하이웨이(가중치가 매겨진 문서 간 고속도로) 형태로 압축하는 하이웨이랙(HighwayRAG)을 제안했는데요, 실시간 검색 때는 중간 단계를 거치지 않고 정해진 횟수만큼만 빠르게 문서를 타고 넘어가도록 만들었다는 겁니다. 이렇게 했더니 기존 방식보다 전파 모듈 속도는 13.3배 빨라졌고, 3개의 벤치마크에서 뛰어난 검색 품질을 보여줬다는 건데요. 단점 없이 속도가 빨라져서 가장 빠른 경쟁 모델인 리니어랙(LinearRAG)보다 550배 이상 빠른 검색을 보여줬다고 보입니다.",
            "topic": "그래프 기반 검색 증강 생성(GraphRAG)의 느린 속도 문제를 해결하기 위해 오프라인에서 미리 계산한 문서 간 경로를 활용하는 하이웨이랙(HighwayRAG)을 제안하고 그 성능을 평가한 연구예요.",
            "one_line": "미리 계산된 문서 경로를 활용해 멀티홉 검색 속도를 대폭 높였다.",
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
          "authors": "Shuning Tang, Wei Peng, Xu Liu, Tingsong Jiang, Yang Yang, Benrong Zhang, Peng Wu, Wen Yao",
          "categories": [
            "cs.AI",
            "cs.IR"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36907"
        },
        {
          "canon_id": "2612.36905",
          "title": "Evaluating Any-to-Any Instruction Following with Omni-modal Instruction",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36905"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "여러 모달을 다루는 AI가 지시를 잘 따르는지 확인하기가 어려웠어요",
            "easy1_desc": "요즘 AI는 텍스트뿐만 아니라 이미지나 음성까지 자유롭게 다루는 '애니투애니(Any-to-any)' 모델로 발전하고 있는데요. 이런 모델은 사용자가 어떤 방식으로 지시를 내리든 그 의도를 정확히 파악하고 결과물을 만들어내야 합니다. 그런데 단순히 내용을 맞추는 걸 넘어, 지시가 전달되는 방식까지 제대로 이해하고 있는지 평가하는 기준이 마땅치 않았거든요. 쉽게 말하면, AI가 다양한 형태의 지시를 얼마나 잘 수행하는지 측정할 방법이 부족했다는 거예요.",
            "easy2_title": "새로운 평가 도구로 AI의 지시 수행 능력을 꼼꼼히 따져봤어요",
            "easy2_desc": "그래서 연구진은 텍스트와 이미지, 음성을 아우르는 '옴니인스트럭트(OMNI-INSTRUCT)'라는 새로운 평가 체계를 만들었습니다. 이걸로 최근 모델들을 시험해 봤더니, 성능이 떨어지는 주된 원인이 결과물의 형태를 잘못 선택하는 '라우팅 실패' 때문이라는 걸 밝혀냈는데요. 제대로 된 경로를 찾더라도 모델마다 지시를 따르지 못하는 고유한 패턴이 있다는 점도 확인했습니다. 특히 이미지나 음성으로 지시를 내리면 모델들이 여전히 이해를 잘 못 하고 헤매는 모습을 보였다는 겁니다.",
            "topic": "다양한 입력과 출력 형태를 가진 AI 모델이 사용자의 지시를 얼마나 정확하게 따르는지 평가하는 새로운 기준을 제시했어요.",
            "one_line": "다양한 모달리티를 다루는 AI의 지시 수행 능력을 평가하는 새 기준을 만들었어요.",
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
          "authors": "Joonki Min, Hyungwook Choi, Jinbae Im, Joonseok Lee",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36905"
        },
        {
          "canon_id": "2612.36903",
          "title": "Beyond Initial Skills: Contrast-Guided Skill Evolution for Robust Learning in LLM Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36903"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "처음 배운 기술이 달라서 학습 결과가 널뛰고 있었어요",
            "easy1_desc": "연구진은 대형 언어 모델(LLM) 에이전트가 외부 절차 기술을 쌓아가며 계속 학습할 때 생기는 문제를 살펴봤는데요, 똑같은 훈련 과제를 거쳐도 맨 처음 어떤 기술을 쥐고 시작하느냐에 따라 학습 결과가 크게 흔들리거나 오히려 나빠지기도 한다는 걸 알아냈다는 거예요. 처음 기술이 상호작용 경험과 그다음 기술 업데이트 방식까지 줄줄이 영향을 미치기 때문에 그 여파가 끝까지 남는 셈이라는 말이에요. 쉽게 말하면, 첫 단추를 어떻게 꿰느냐에 따라 전체 공부 성과가 널을 뛴다는 겁니다.",
            "easy2_title": "두 가지 방향을 비교해 섞는 방식으로 더 안정적인 기술 진화를 만들었습니다",
            "easy2_desc": "그래서 연구진은 초기 기술에 덜 흔들리고 튼튼하게 기술을 발전시킬 수 있는 '스킬 코에(Skill-CoE)'라는 프레임워크를 제안했는데요, 같은 경험을 두고 기존 기술을 고치는 방식과 아예 새로 만드는 방식, 이렇게 두 가지 후보를 만든 다음 서로의 장점을 합쳐 업데이트하는 방식이에요. 현재 기술을 기준 삼아 두 후보의 실행 결과를 비교하고 상호 보완적인 강점을 모아 새로운 절차는 더하고 기존 경험은 지킨다는 거예요. ALFWorld, AppWorld, ScienceWorld, SpreadsheetBench 실험에서 이 방식이 초기 기술과 상관없이 안정적인 학습 성과를 냈고 기존 방법보다 더 뛰어난 최종 성능을 보였다고 연구진은 밝혔습니다.",
            "topic": "초기 기술의 영향에서 벗어나 대형 언어 모델 에이전트가 안정적으로 기술을 발전시킬 수 있도록 대비 비교 기반의 진화 프레임워크를 제안한 연구예요.",
            "one_line": "초기 기술에 덜 흔들리는 LLM 에이전트 기술 진화 프레임워크를 제안했어요.",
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
          "authors": "Yizhong Zhang, Haotian Zhang, Ao Yu, Zhenya Huang, Qi Liu, Shijin Wang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36903"
        },
        {
          "canon_id": "2612.36864",
          "title": "A Quantitative Strategic Logic for Reasoning about Bias in Probabilistic Multiagent Systems",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36864"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI 시스템이 커지면서 편향이 생기는 게 문제였어요",
            "easy1_desc": "대출이나 채용 같은 중요한 결정에 인공지능(AI)과 다중 에이전트 시스템(MASs)이 쓰이면서 편향이 얼마나 생기는지, 어떤 에이전트가 편향을 만들거나 막는지 아는 게 중요해졌는데요. 연구진은 전략적이고 확률적인 행동을 바탕으로 편향을 따져볼 수 있는 양적 틀을 제안했어요. 쉽게 말하면, AI가 결정을 내릴 때 어디서 편향이 발생하는지 계산하겠다는 말이에요.",
            "easy2_title": "편향을 측정하는 논리와 방법을 만들어냈어요",
            "easy2_desc": "그래서 연구진은 편향을 인식하는 확률적 다중 에이전트 시스템을 만들고 여러 편향 정도 측정 방법을 정의했는데요. 여기에 전략적 확률과 편향 정도 측정 도구가 들어간 양적 전략 시제 논리인 qBATL을 제안했어요. 분석해 봤더니 모델 검증이 실수의 1차 이론으로 귀환되어 결정 가능하고 ExpTime에 속한다는 걸 보였는데요. 대신에 허용된 전략이 제한된 경우와 단순 확률적 게임에 따라 복잡도가 달라진다는 단점과 장점이 함께 따라온다는 겁니다.",
            "topic": "다중 에이전트 시스템에서 편향을 측정하고 분석하는 양적 전략 논리(qBATL)를 제안하고 그 계산 복잡도를 분석한 연구예요.",
            "one_line": "다중 에이전트 시스템의 편향을 측정하는 양적 논리를 제안하고 분석했어요.",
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
          "authors": "Chunyan Mu",
          "categories": [
            "cs.AI",
            "cs.MA"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36864"
        },
        {
          "canon_id": "2612.36859",
          "title": "Language Models Weigh Reasons: Mechanistic Evidence of Moral Competence",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36859"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "언어 모델이 도덕적 판단을 하는 건지 그냥 통계로 찍는 건지 궁금했어요",
            "easy1_desc": "언어 모델이 조언자나 에이전트로 활동하면서 선택을 내리는 경우가 많아졌는데요, 이게 정말 도덕적 기준을 가지고 판단하는 건지 아니면 단순히 단어들의 통계적 연관성만 따라가는 건지 확인해 볼 필요가 있었거든요. 그래서 연구진은 가치, 의무, 미덕 등 천 개가 넘는 규범적 개념을 모아 모델 내부의 선형 방향으로 추출해 봤습니다. 모델이 도덕적 딜레마를 해결할 때 이 개념들을 어떻게 활용하는지 추적해 본 셈이에요.",
            "easy2_title": "모델 내부의 도덕적 판단 과정을 직접 확인하고 조절까지 해 봤습니다",
            "easy2_desc": "모델이 직관적으로 답할 때나 논리적으로 추론할 때 모두 다양한 도덕적 개념을 고려하고, 각 선택지의 장단점을 비교하며 저울질한다는 사실을 밝혀냈는데요, 특정 개념을 강제로 끄면 모델의 선택이 뒤바뀌기도 하거든요. 이는 모델이 실제로 도덕적 역량을 갖추고 있다는 기계론적 증거라는 게 연구진의 주장이에요. 나아가 이 개념들을 활용하면 모델의 선택 동기를 감시하거나 원하는 방향으로 조절할 수도 있다는 장점이 있습니다.",
            "topic": "언어 모델이 도덕적 딜레마 상황에서 규범적 개념을 어떻게 활용하고 판단하는지에 대한 기계론적 분석입니다.",
            "one_line": "언어 모델의 도덕적 판단 과정을 개념적으로 분석하고 제어 가능성을 입증했어요.",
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
          "authors": "Pierre Beckmann, Matthieu Queloz, Andr\\'e Freitas",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36859"
        },
        {
          "canon_id": "2612.36849",
          "title": "Know-Surgery: An Agent-Ready Workbench for Knowledge Injection, Editing, and Unlearning in LLMs and VLMs",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36849"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 도구들은 기능이 나뉘어 있어서 번거로웠거든요",
            "easy1_desc": "연구진은 대형 언어 모델과 비전 언어 모델에 새로운 정보를 넣거나 오래된 내용을 고치고 민감한 데이터를 줄이는 작업이 계속 필요하다고 봤는데요, 문제는 지금까지의 도구들이 기능마다 따로 놀아서 모델과 데이터마다 계속 맞춰야 했다는 겁니다. 뭔 소리냐면, 지식을 넣고 빼는 일이 하나로 이어지지 않고 흩어져 있어서 번거로웠다는 말이에요. 결국 연구를 효율적으로 하기가 쉽지 않았다는 셈이에요.",
            "easy2_title": "지식 수정 작업을 하나로 묶은 작업대를 만들어 봤습니다",
            "easy2_desc": "그래서 연구진은 지식을 넣고 고치고 지우는 과정을 하나로 묶은 노서저리(Know-Surgery)라는 작업대를 만들어 봤는데요, 19가지의 에이전트 기술과 그래픽 사용자 인터페이스(GUI)를 써서 누구나 쉽게 실험할 수 있게 만들었다는 겁니다. 위키다이케이(WikiDYK), 즈스알이(zsRE), 엠엘엘유-벤치(MLLMU-Bench)로 성능을 시험해 보니 지식을 고치는 것과 원래 능력을 유지하는 것 사이에 균형을 잡아야 한다는 점이 나타났는데요, 장점은 코딩 에이전트 실험에서 6개 중 3개였던 완료 횟수가 6개 전부로 늘고 토큰도 22.6% 줄었다는 점이지만, 대신 여러 작업을 넘나들며 균형을 맞춰야 한다는 조건이 함께 따라온다는 겁니다.",
            "topic": "대형 언어 모델과 비전 언어 모델의 지식 수정 과정을 하나로 묶어 다루는 노서저리 작업대를 개발하고 그 효과를 평가한 연구예요.",
            "one_line": "지식 수정 작업을 하나로 묶은 노서저리 작업대를 개발하고 평가했어요.",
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
          "authors": "Mingxuan Liu, Pengfei Cao, Zhuoran Jin, Kang Liu, Jun Zhao",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36849"
        },
        {
          "canon_id": "2612.36839",
          "title": "When Geographic Priors Become Bias: Causal Steering in Remote-Sensing VLMs",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36839"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "지리 정보가 오히려 판단을 방해하고 있었어요",
            "easy1_desc": "원격 탐사 모델은 지리적 맥락을 참고해서 예측을 내놓곤 하는데요, 이게 때로는 실제 눈에 보이는 이미지보다 더 큰 영향을 미치면서 문제가 되기도 합니다. 연구진은 이미지 속 지형은 그대로 두고 위치 정보만 바꾼 가상의 데이터를 만들어 봤거든요. 그랬더니 모델이 실제 풍경과는 상관없이 지리 정보에만 의존해 엉뚱한 결과를 내놓는 현상을 확인했습니다. 쉽게 말하면, 모델이 눈앞의 증거보다 자기 편견을 먼저 믿고 있다는 말이에요.",
            "easy2_title": "편견을 찾아내서 바로잡는 기술을 개발했어요",
            "easy2_desc": "그래서 연구진은 모델 내부에서 지리적 편견이 어디서 발생하는지 찾아내는 기술을 도입했습니다. 특정 신경망 층의 활성화 패턴을 수정하는 방식을 썼는데요, 모델을 처음부터 다시 학습시킬 필요 없이 추론 단계에서 편견을 억제하는 방향으로 조절하는 겁니다. 이렇게 했더니 모델이 지리적 편견에 휘둘리지 않고 실제 이미지 정보를 더 정확하게 반영하게 됐거든요. 덕분에 모델의 예측 성능을 유지하면서도 편견만 골라낼 수 있다는 장점이 생겼습니다.",
            "topic": "원격 탐사 시각-언어 모델(VLM)에서 지리적 정보가 편견으로 작용하는 원인을 규명하고 이를 제어하는 기법을 제안했어요.",
            "one_line": "원격 탐사 모델의 지리적 편견을 찾아내고 재학습 없이 이를 제어하는 기술을 개발했어요.",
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
            "flags": [
              "예측 의심: 연구진은 이 방법이 원격 탐사 모델의 신뢰성을 높이는 데 기여할 것으로 보고 있습니다."
            ],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Roie Kazoom, George Leifman, Genady Beryozkin",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36839"
        },
        {
          "canon_id": "2612.36802",
          "title": "Evaluating Scientific Agents Under Limited Numerical Evidence: From Reporting Contracts to Task-Specific Action Gates",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36802"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "숫자 하나만 믿었다가 엉뚱한 결론을 내릴 수 있어요",
            "easy1_desc": "과학적 데이터를 다루는 AI 에이전트가 숫자 하나만 보고 판단하면, 학습 과정에서 생긴 노이즈 때문에 정반대의 결과를 내놓을 위험이 있거든요. 심지어 정직한 에이전트라도 검증되지 않은 수치에 의존하면 자신 있게 거짓 정보를 말하게 되는 겁니다. 뭔 소리냐면, 데이터의 범위나 불확실성을 고려하지 않고 단일 수치만 확인하는 방식은 과학적 판단에 치명적일 수 있다는 말이에요.",
            "easy2_title": "데이터를 쪼개고 검증 단계를 나눠서 정확도를 높였어요",
            "easy2_desc": "연구진은 수치 범위를 따로 만들고, 세 가지 주장을 보고하며, 작업별로 행동을 제어하는 3단계 프로토콜을 도입했는데요. 이렇게 하면 단순히 수치만 공개할 때보다 훨씬 정확한 판단이 가능해지거든요. 실제로 중성미자 해석기나 유체 흐름 시뮬레이션에서 테스트해 봤더니, 거짓 주장은 줄이고 유효한 답변은 더 많이 찾아내는 성과를 보였습니다. 쉽게 말하면, AI가 내놓는 결과의 신뢰성을 체계적으로 관리하게 된 셈이에요.",
            "topic": "과학적 수치 데이터를 다루는 AI 에이전트의 판단 오류를 줄이기 위해 3단계 검증 프로토콜을 제안하고 그 효과를 입증했어요.",
            "one_line": "AI 에이전트의 과학적 판단 오류를 막는 3단계 검증 프로토콜을 개발했어요.",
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
          "authors": "Hang Diao, Fan Zhang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36802"
        },
        {
          "canon_id": "2612.36782",
          "title": "A Lesson Is a Hypothesis: Gated Counterfactual Memory for Co-Evolving LLM Game Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36782"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "게임에서 졌는데 어디를 고쳐야 할지 모르는 게 문제였어요",
            "easy1_desc": "게임 에이전트가 패배했을 때 결과만으로는 코드의 어느 부분을 수정해야 할지 알기 어렵다는 점이 한계였는데요, 대형 언어 모델(LLM) 기반 에이전트가 스스로 반성해 보려고 해도 그럴듯한 설명이 오히려 잘못된 결정을 지목하거나 기억에 혼란을 줄 수 있다는 거예요. 쉽게 말하면, 틀린 이유를 엉뚱하게 짚어서 더 나빠질 위험이 있었다는 말입니다.",
            "easy2_title": "실행 결과를 바탕으로 반성하는 기억 장치를 만들어 성능을 높였어요",
            "easy2_desc": "그래서 연구진은 프로그램 실행 과정을 바탕으로 반성을 검증하는 기억 메커니즘인 DCB를 제안했는데요, 반사실적 재시뮬레이션을 사용해 비용이 큰 결정을 찾아내고 구체적인 코드 수정을 유도한다는 거예요. 이렇게 하면 교훈이 기억에 남고 진화 과정에서 재사용될 수 있다는 장점이 있는데, 대신 검증 과정에 추가 연산이 필요하다는 점도 같이 따라온다는 겁니다.",
            "topic": "프로그램 실행 기반의 반사실적 기억 장치를 활용해 게임 에이전트의 코드 진화 성능을 높인 연구예요.",
            "one_line": "실행 기반 반성 기억 장치 DCB를 만들어 게임 에이전트의 코드 진화를 도왔어요.",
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
              "7"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Guokai Chen, Haoran Li, Annan Li, Dou Shen, Xiaomin Yuan, Jinhui Ren",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36782"
        },
        {
          "canon_id": "2612.36767",
          "title": "Certified Directional Re-Screening for Real-Time Planning With Learned World Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36767"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "버려진 후보 중에 더 좋은 게 있었는지 다시 보려니 일이 너무 많았는데요",
            "easy1_desc": "학습된 세계 모델을 쓰는 표본 기반 모델 예측 제어에서는 여러 후보 행동을 뽑아 점수를 매긴 뒤 살아남은 것만 추려내는데요. 다음 주기가 오기 전에 상태가 바뀌면 살아남지 못하고 버려진 후보 중에 사실 더 좋은 게 있었을 수도 있는데, 그렇다고 후보 전체를 다시 다 채점하자니 일이 너무 많아진다는 말이에요. 연구진은 그 결정이 바뀌지 않는다면 버려진 후보를 그냥 버려도 되는 때가 언제인지 알아봤는데요. 그 결과 크기 기준을 쓰는 기존 방식은 차원이 커질수록 안전 경계 근처에서 쓸모없어진다는 걸 확인했다는 겁니다.",
            "easy2_title": "불필요한 계산은 확 줄이고 정답은 그대로 맞히는 새로운 방식을 제안했습니다",
            "easy2_desc": "그래서 연구진은 경로 비용을 부드러운 부분과 장벽 항으로 나누고, 한 번 구해 둔 경로 민감도를 바탕으로 업데이트 뒤의 하한을 찾는 인증된 방향성 재선별 방식을 제안했는데요. 층별 곡률 한계를 쓰는 결정론적 인증과 알파 확률을 보장하는 분할 컨포멀 방식을 함께 써서 불필요한 계산을 크게 줄였다는 겁니다. 다섯 가지 벤치마크 테스트에서 컨포멀 인증 방식은 버려진 후보의 1.5에서 17.4%만 다시 평가하면서도 결정을 놓치지 않았고, CPU 처리 지연도 최대 2.5배 줄어드는 장점이 있는 반면, 대신 주기마다 사전 준비 과정이 필요하다는 점도 함께 나타난다는 말이에요. 쉽게 말하면, 전체를 다 다시 계산하지 않고도 필요한 부분만 골라내어 훨씬 빠르게 결정을 내리게 된 셈이에요.",
            "topic": "학습된 세계 모델을 이용한 실시간 제어에서 계산량을 줄이기 위해 안전하게 후보를 다시 거르는 인증된 방향성 재선별 방식을 제안했어요.",
            "one_line": "세계 모델 실시간 제어에서 계산을 줄이는 재선별 방식을 제안했어요.",
            "topic_tag": "제어·로봇",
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
            "tag": "제어·로봇",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Gen Zhang, Yingying Wang",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36767"
        },
        {
          "canon_id": "2612.36753",
          "title": "HA-WAM: Hierarchical and Asymmetric Representation Supervision for V-JEPA World-Action Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36753"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 세계-행동 모델의 표현 공간이 불완전해 고민이었는데요",
            "easy1_desc": "연구진은 V-JEPA(비주얼 공동 임베딩 예측 아키텍처) 기반의 세계-행동 모델이 픽셀 복원 없이 미래 상태를 예측하는 장점이 있지만, 사전 학습된 표현 공간이 고정되어 있어 보조 정보를 어디에 넣어야 할지 몰라 열린 문제로 남아 있었다고 밝혔는데요. 훈련 중에 VAE(변분 자가 부호화기)와 DINO(디노) 같은 외부 교사 모델의 시각 정보를 보태는 방식을 연구해 봤더니, 예측기의 깊이와 카메라 위치에 따라 알맞은 정보가 따로 있다는 점을 발견했다는 겁니다. 뭔 소리냐면, 그냥 무작위로 넣는 게 아니라 깊은 곳과 얕은 곳에 맞는 교사를 다르게 붙여야 했다는 말이에요. 쉽게 말하면, 기존 모델의 빈틈을 메울 보조 시각 정보를 더 효율적으로 섞을 방법을 찾은 셈이라는 겁니다.",
            "easy2_title": "계층 구조와 비대칭 감독을 더해 성능을 끌어올렸습니다",
            "easy2_desc": "그래서 연구진은 얕은 블록에는 VAE 감독을, 중간 블록에는 DINO 감독을 넣고 카메라 입력을 무작위로 빼는 방식을 더한 HA-WAM(계층적-비대칭 감독 모델)을 제안했는데요. 추론할 때는 이 모든 보조 장치를 다 떼어내서 배포하는 정책은 그대로 유지한다는 장점이 있는데, 대신 학습 과정이 복잡해진다는 점도 같이 따라온다는 겁니다. LIBERO-Plus 강건성 벤치마크 실험을 해 봤더니, 기본 모델보다 성공률이 크게 올랐고 비슷한 조건에서 훈련된 다른 모델들의 기록을 뛰어넘었다고 해요. 쉽게 말하면, 필요한 순간에만 보조 교사를 쓰고 빠지는 방식으로 성능을 확실히 끌어올렸다는 말이에요.",
            "topic": "V-JEPA 세계-행동 모델의 성능을 높이기 위해 계층적이고 비대칭적인 보조 감독 방식을 제안하고 검증한 연구예요.",
            "one_line": "세계-행동 모델에 계층적·비대칭적 보조 감독을 더해 성능을 높였다.",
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
          "authors": "Xian Wu, Minghui Kung, Xuehang Yang, Liulong Ma",
          "categories": [
            "cs.AI",
            "cs.RO"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36753"
        },
        {
          "canon_id": "2612.36734",
          "title": "Experts, Generalists, or Distillation? Reinforcement Learning Post-Training Recipes for Planning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36734"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "추론 성능이 좋아졌다는데 왜 그런지 몰랐어요",
            "easy1_desc": "대형 언어 모델(LLM)의 계획 능력이 좋아지면서 추론 모델까지 나왔는데요, 사실 이런 향상이 왜 생겼는지 정확한 이유는 다들 잘 몰랐거든요. 최첨단 모델을 만들 때 쓰는 훈련 방법이나 데이터 섞는 법은 공개되지 않고 비밀로 부쳐져 있기 때문이라는 겁니다. 뭔 소리냐면, 겉으로는 똑똑해졌어도 속살은 어떻게 채웠는지 알기 어려웠다는 말이에요.",
            "easy2_title": "공개 모델로 강화학습 훈련법 세 가지를 직접 비교해 봤습니다",
            "easy2_desc": "그래서 연구진은 공개 가중치 모델을 가지고 강화학습 후학습(RL post-training)을 어떻게 하느냐에 따라 계획 능력이 어떻게 달라지는지 실험해 봤는데요, 한 분야만 파는 전문가 모델과 여러 분야를 다 아우르는 범용 모델, 그리고 전문가를 합치는 방식까지 세 가지를 비교해 봤다는 거예요. 그 결과 범용 모델과 지식을 이어받은 모델이 전문가 모델보다 더 뛰어난 성능을 보였다고 하는데요, 대신 각 방식마다 비용이나 추론 과정의 길이 면에서 저마다의 장단점이 갈린다는 겁니다.",
            "topic": "대형 언어 모델의 계획 능력을 키우기 위해 강화학습 후학습 훈련법 세 가지를 공개 모델로 비교하고 어떤 방식이 더 유리한지 살펴본 연구예요.",
            "one_line": "강화학습 훈련법 세 가지를 비교해 계획 능력 향상 방식을 알아냈어요.",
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
          "authors": "Augusto B. Corr\\^ea, Luckeciano C. Melo, Andr\\'e G. Pereira, Levi H. S. Lelis",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36734"
        },
        {
          "canon_id": "2612.36721",
          "title": "Removing Shortcuts Is Not Enough: Auditing Graph Reasoning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36721"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "쉬운 규칙만 찾아내면 진짜 실력이 아니더라고요",
            "easy1_desc": "연구진이 그래프 추론 벤치마크(성능 시험 문제)를 다시 뜯어봤는데요, 복잡한 규칙을 안 풀고 꼼수 같은 단순한 규칙만으로도 정답률이 100%까지 올라간다는 걸 확인했어요. 그러니까 시험 점수가 높다고 해서 진짜로 추론 능력이 뛰어난 건 아니라는 말이에요. 실제로 그 꼼수를 못 쓰게 망가뜨렸더니 정답률이 21에서 50%까지 뚝 떨어졌거든요.",
            "easy2_title": "보조 장치를 붙여도 먼 거리에서는 여전히 헤매더라고요",
            "easy2_desc": "그래서 연구진이 꼼수를 막는 두 홉(2-hop) 과제와 보조 간선 감독(auxiliary edge supervision) 같은 방법을 써봤는데요, 가까운 거리에서는 학습이 잘 됐지만 거리가 3에서 4로 멀어지니까 정확도가 24에서 32%로 확 떨어졌어요. 덤으로 인코더 깊이를 두 배로 늘려봤더니 학습된 위치 방식에는 도움이 됐지만, 로터리 인코딩(RoPE)에는 오히려 뼈아픈 타격이 됐다는 점도 같이 확인됐습니다.",
            "topic": "그래프 추론 벤치마크가 진짜 능력을 제대로 재고 있는지 검사해 보고, 꼼수와 거리 한계를 짚어본 연구예요.",
            "one_line": "그래프 추론 벤치마크의 꼼수와 거리별 한계를 검사했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "거리가 멀어질 때의 외삽 성능이나 평가 방식에서 뚜렷한 한계가 드러났습니다."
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
          "authors": "Farizeh Aldabbas, Hossam Elsafty, Rafet Sifa",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36721"
        },
        {
          "canon_id": "2612.36676",
          "title": "GubRAG: Graph-Unified Bridge for Retrieval-Augmented Generation in Process Industry Settings",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36676"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 챗봇은 복잡한 공장 구조를 잘 못 찾았거든요",
            "easy1_desc": "특정 분야의 챗봇이 인기를 끌고 있지만, 표준 방식인 알에이지(RAG, 검색증강생성)는 장비 계통도를 타고 넘거나 자산 연결을 찾고 사양을 모아 오는 구조적 지식 검색에는 약하다는 점이 문제였는데요. 뭔 소리냐면, 공정 산업 현장의 복잡한 도면이나 장비 사이의 관계를 얽혀서 찾아내기가 어려웠다는 말이에요. 쉽게 말하면, 글자 위주로만 찾다 보니 공장 설비처럼 구조가 얽힌 정보는 놓치기 일쑤였다는 셈이에요.",
            "easy2_title": "공장 전문 지식 그래프를 얹어서 정확도를 높여 봤습니다",
            "easy2_desc": "그래서 연구진은 '겁알에이지(GubRAG)'라는 계층적 검색 구조를 내놓았는데요, 공장 분야의 지식 그래프를 구조화된 검색 원천이자 검색 필터로 함께 썼다는 거예요. 그 결과, 벤치마크 시험인 구벤치(GuBench)에서 전체 정확도 91.7%를 기록했다고 하는데요. 계층적 하이브리드 검색만으로도 기존 지식 그래프 통합 알에이지 위에 23.4퍼센트포인트를 더 얹는 효과를 냈다는 겁니다. 계산 부담을 크게 줄이면서 표를 따로 뽑아내는 가벼운 문서 처리 과정까지 함께 보태서, 공장 산업 현장의 엔지니어용 질문 답변에 구조화된 지식 그래프를 잇는 게 아주 이롭다는 점을 밝혀냈다는 말이에요.",
            "topic": "공정 산업 환경에서 엔지니어를 돕기 위해 지식 그래프와 알에이지를 묶은 계층적 검색 구조인 겁알에이지를 제안하고 성능을 평가한 연구예요.",
            "one_line": "지식 그래프와 알에이지를 묶은 공장 전문 검색 구조를 제안하고 성능을 평가했어요.",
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
          "authors": "Zahra Bayramli, Elvin Mammadov, Ilhama Novruzova, Kamila Aliyeva, Mirakram Aghalarov",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36676"
        },
        {
          "canon_id": "2612.36662",
          "title": "CoverKG: Coverage and Compactness Dual Rewards for Knowledge Graph Extraction",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36662"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 방식은 왜 전체적인 QA 결과만 보고 고치려 했을까요",
            "easy1_desc": "지식그래프 기반 검색 증강 생성(RAG) 시스템에서는 대형 언어 모델(LLM) 추출기가 그래프 인덱스를 만드는데요, 기존에는 하류 작업의 QA 정확도만 보고 추출기를 감독해 왔거든요. 이 방식은 신호가 너무 성글어서 실패의 원인이 의미 누락인지 아니면 불필요한 정보 때문인지 알 수가 없다는 말이에요. 쉽게 말하면, 결과만 보고 고치려니 어디가 고장 났는지 정확히 짚기 어려웠던 셈이라는 겁니다.",
            "easy2_title": "커버케이지(CoverKG)를 도입해 빠짐없고 알찬 그래프를 만들었습니다",
            "easy2_desc": "그래서 연구진은 커버케이지(CoverKG)라는 틀을 도입했는데요, 의미가 빠짐없는지를 보는 '커버리지(Coverage)'와 중복을 줄이는 '컴팩트니스(Compactness)'라는 두 가지 목표를 강화학습의 보상 신호로 썼다는 거예요. 이렇게 하면 문장 단위로 빠진 의미를 찾아내고 중복을 직접 벌주면서 최적화를 이룰 수 있다는 장점이 있는데요, 대신 두 목표를 균형 있게 맞추는 복합 보상을 잘 다뤄야 한다는 점도 같이 따라온다는 겁니다.",
            "topic": "지식그래프 추출기의 품질을 높이기 위해 커버리지와 컴팩트니스라는 두 가지 보상을 활용하는 커버케이지(CoverKG) 프레임워크를 제안한 내용이에요.",
            "one_line": "지식그래프 추출기의 인덱스 품질을 높이는 이중 보상 프레임워크를 제안했어요.",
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
          "authors": "Wenzhuo Fan, Xintong Li, Yaoze Zhang, Qinyuan Qin, Gaopeng Wang, Yao Zhu, Botian Shi, Chunlong Huang, Pinlong Cai",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36662"
        },
        {
          "canon_id": "2612.36606",
          "title": "Is Optimal Status Enough? Incremental Polyhedral Diagnostics for Optimization Modeling with LLMs",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36606"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "제대로 푼 줄 알았는데 틀렸던 이유가 뭘까",
            "easy1_desc": "대형 언어 모델(LLM)을 이용해 최적화 모델을 만들 때, 솔버가 최적(OPTIMAL) 판정을 내놔도 실제로 틀린 경우가 많았는데요. 기존 방식들은 텍스트 상태에서 전체 스크립트를 조립한 뒤 마지막 결과만 확인하기 때문에, 조용히 숨어 있는 오류를 놓치거나 잘못된 제약 조건을 찾아내지 못했다는 겁니다. 실제로 영샷(Zero-shot) 실패 사례 중 71.4%가 잘못된 유한 최적값을 내놓았고, 반복적인 수정 방식으로는 이 중 하나도 고치지 못했다고 하네요. 쉽게 말하면, 답은 맞다고 나왔는데 속으로는 엉뚱한 계산을 하고 있었다는 말이에요.",
            "easy2_title": "텍스트 대신 다면체 구조를 뜯어보고 고치게 만들었습니다",
            "easy2_desc": "그래서 연구진은 텍스트를 검토하는 대신 진화하는 모델의 다면체 구조(Polyhedral structure)를 진단하는 방식인 오알 커널(OR-Kernel)을 도입했는데요. 기본 뼈대와 제약 조건 계획을 바탕으로 실시간 스택에 블록을 밀어 넣고, 선형계획법(LP) 절단 여유와 비극단 광선 같은 표준 솔버 쿼리를 사용해 국소적으로 수리를 진행한다는 거예요. 그 결과 DeepSeek-V4.1-Flash 모델에서 거시(Macro) 기준 82.1%, 미시(Micro) 기준 85.5%의 Pass@1 성능을 기록하며 모든 기존 방식을 뛰어넘었다고 합니다. 연산 토큰은 1.16배 쓰면서도 전체 감사 호출의 83.9%를 건너뛰는 장점이 있는데, 대신 모델 구조를 정밀하게 파고드는 복잡한 과정을 거친다는 점도 같이 따라온다는 겁니다.",
            "topic": "최적화 모델링 과정에서 언어 모델이 저지르는 숨은 오류를 다면체 구조 진단 방식으로 해결하는 오알 커널(OR-Kernel) 기법에 대한 연구예요.",
            "one_line": "다면체 구조 진단 기반의 오알 커널로 최적화 모델 오류를 교정했어요.",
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
          "authors": "Qing-Yuan Shi, Congcong Bo, Zhi-Hui Zhan",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36606"
        },
        {
          "canon_id": "2612.36605",
          "title": "Odd-Frequency Cooper Pairs and Instability of Superconductivity",
          "field": "다학제검색",
          "sources": [
            "다학제검색"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36605"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "초전도체가 외부 힘을 받으면 성질이 변하는 이유를 찾았어요",
            "easy1_desc": "초전도체는 자기장이나 압력 같은 외부 힘을 받으면 열이나 전기를 다루는 성질이 달라지는데요, 이때 기존과는 다른 대칭성을 가진 '홀수 진동수 쿠퍼 쌍(odd-frequency Cooper pairs)'이라는 게 생겨나기 때문이에요. 이 쌍이 생기면 초전도 상태를 유지하려는 힘인 초유체 밀도가 줄어들고, 전자기적 특성도 변하게 된다는 말이에요. 쉽게 말하면, 외부 자극이 초전도체의 내부 구조를 바꿔서 성능을 떨어뜨리는 셈이에요.",
            "easy2_title": "초전도체의 온도와 간극 크기까지 변한다는 걸 밝혀냈어요",
            "easy2_desc": "연구진은 기존에 알려진 전자기적 변화뿐만 아니라, 초전도체가 상태를 유지하는 온도인 전이 온도와 에너지 간극의 크기까지도 이 쿠퍼 쌍 때문에 변한다는 걸 보여줬는데요, 이 결과는 결합력이 약한 모든 초전도체에 적용된다고 주장했어요. 또한 자기장이나 압력으로 초전도 현상을 유도할 때 나타나는 수학적 구조가 서로 비슷하다는 점도 함께 짚어냈거든요. 쉽게 말하면, 다양한 외부 자극이 초전도체에 미치는 영향을 하나의 수학적 틀로 설명할 수 있게 된 겁니다.",
            "topic": "외부 자극에 의해 유도된 홀수 진동수 쿠퍼 쌍이 초전도체의 열역학적 및 전자기적 성질에 미치는 영향을 분석했어요.",
            "one_line": "외부 자극이 초전도체 성질에 미치는 영향을 홀수 진동수 쿠퍼 쌍으로 분석했어요.",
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
            "format": [],
            "flags": [],
            "tag": "수학·이론",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Tomoya Sano, Akihiro Sasaki, Yasuhiro Asano",
          "categories": [
            "cond-mat.supr-con"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36605"
        },
        {
          "canon_id": "2612.36600",
          "title": "BBM: Brain-Body Models for Real-Time Embodied Intelligence",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36600"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 모델은 매 순간 행동할지 몰랐고 속도도 느렸습니다",
            "easy1_desc": "자기회귀 언어 모델은 매 턴 정해진 입력만 받고 언제 행동해야 할지 확률을 주지 못하는데요, 끝단까지 이어진 기존 체화 모델은 인지와 운동 제어가 묶여 있어서 행동 영역이 바뀔 때마다 다시 학습해야 하고 매 관마다 전체 모델을 돌리느라 반응이 느려진다는 거예요. 쉽게 말하면, 생각과 몸이 따로 놀거나 한꺼번에 굴러가느라 굼떴다는 말이에요.",
            "easy2_title": "생각과 몸을 시간대별로 쪼개서 실시간 대응하도록 만들었습니다",
            "easy2_desc": "그래서 연구진은 계산과 학습을 물리적인 시간 단위로 나누어 뇌와 몸을 분리한 뇌-몸 모델(BBM)을 내놨는데요, 뇌는 클라우드에 두고 몸은 엣지에 두어 전이중 이벤트 스트림으로 연결한 방식이에요. 몸 쪽은 로컬에서 제어를 닫고 계속 학습하면서 뇌를 바꾸지 않고도 몸을 붙이거나 바꿀 수 있다는 장점이 있는데, 대신 느린 경로가 없으면 미루는 동작 같은 일부 신호는 쓸 수 없다는 점도 같이 따라온다는 겁니다.",
            "topic": "클라우드 뇌와 엣지 몸을 물리적 시간 단위로 나누어 실시간 체화 지능을 구현하는 브레인-바디 모델(BBM)을 제안한 연구예요.",
            "one_line": "시간대별로 인지와 제어를 나눈 뇌-몸 모델을 제안했어요.",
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
          "authors": "Haoran Lv (BitMiracle AI Lab), Yongchang Yu (BitMiracle AI Lab), Manqin Wang (BitMiracle AI Lab), Chengjin Ni (BitMiracle AI Lab)",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36600"
        },
        {
          "canon_id": "2612.36580",
          "title": "OmniZPD: Token Compression via Policy Optimization and Self-Distillation for Omni-Modal Reasoning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36580"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "멀티모달 모델이 너무 많은 데이터를 처리하느라 느려지는 문제",
            "easy1_desc": "옴니모달 거대언어모델(OmniLLM)은 오디오나 영상 같은 정보를 처리할 때 불필요하게 많은 토큰(데이터 단위)을 사용해서 추론 비용이 높다는 단점이 있어요. 기존의 압축 방식은 정답에만 집중하다 보니 중간 사고 과정에 필요한 핵심 정보를 놓치는 경우가 많았거든요. 쉽게 말하면, 모델이 너무 많은 데이터를 한꺼번에 보려다 보니 정작 중요한 단서를 버리게 되는 셈이에요.",
            "easy2_title": "중요한 정보만 골라내는 똑똑한 압축 기술을 도입했어요",
            "easy2_desc": "연구진은 정책 최적화와 자기 증류 방식을 결합한 옴니ZPD(OmniZPD)라는 압축 프레임워크를 제안했는데요, 이 기술은 쿼리와 압축 예산에 맞춰 오디오와 영상 토큰의 중요도를 스스로 평가해서 골라냅니다. 전체 모델을 다시 학습할 필요 없이 선택기만 최적화하면 되는데, 압축 후에도 추론 정확도를 91.8% 수준으로 유지하면서 속도는 2.79배나 빨라졌다고 주장했어요. 결과적으로 전체 토큰의 20%만 사용하고도 기존 모델보다 뛰어난 성능을 보였다는 겁니다.",
            "topic": "옴니모달 거대언어모델의 추론 효율을 높이기 위해 정책 최적화와 자기 증류를 활용한 토큰 압축 기법을 제안했어요.",
            "one_line": "정책 최적화와 자기 증류를 통해 옴니모달 모델의 토큰 압축 효율을 높였어요.",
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
          "authors": "Naiming Liu, Zhiheng Wu, Weixiang Xu, Tong Wang, Bowen Liu, Pengpeng Shao, Ying Ma",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36580"
        },
        {
          "canon_id": "2612.36574",
          "title": "BandRank: Interval-Anchored ListMLE for Threshold-Transferable Pointwise Reranking",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36574"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 순위 매기기 방식은 절대적인 기준을 잡기 어려웠거든요",
            "easy1_desc": "개별 문서를 점수로 매기는 기존 방식은 속도가 빠른 대신 전체 질문 사이의 점수 기준이 흔들리는 문제가 있었는데요. 관련도의 등급 차이를 무시하거나 상대적인 순서만 맞추다 보니 전체 기준을 맞추기가 어려워졌다는 겁니다. 쉽게 말하면, 개별 점수와 전체 순서의 균형을 잡기 힘들었다는 말이에요.",
            "easy2_title": "구간을 고정해 주는 새로운 훈련 방식을 도입해 봤습니다",
            "easy2_desc": "그래서 연구진은 구간을 잡아주는 훈련 방식인 BandRank를 제안했는데요. 리스트 기반 학습에 부드러운 벌칙을 더해 예측값이 등급별 구간 안에 머물도록 유도했다는 겁니다. 그 결과 MultiVENT 2.0 영상 벤치마크에서 기존 최고 기록보다 nDCG@5는 7.6포인트, Recall@5는 5.1포인트 나아졌다는 장점이 있는데, 대신 설정한 구간과 밴드 배치를 그대로 맞춰야 한다는 점도 같이 따라온다는 겁니다.",
            "topic": "점수 구간을 고정하는 훈련 방식을 통해 문서 재순위화의 정확도와 임계값 신뢰도를 높인 연구예요.",
            "one_line": "구간을 고정하는 훈련 방식으로 문서 재순위화 성능을 높였어요.",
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
          "authors": "Yixin Qin, Shi-Zhe Chen, Zhiqi Yu, Siyuan Cheng, Jinwen Luo, Zheng Wei",
          "categories": [
            "cs.AI",
            "cs.IR"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36574"
        },
        {
          "canon_id": "2612.36524",
          "title": "What Do Eliashberg Spectral Moments Determine? Critical Temperatures and Low-Energy Matsubara Gap Ratios in Strong-Coupling Superconductors",
          "field": "다학제검색",
          "sources": [
            "다학제검색"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36524"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 방식대로 모멘트를 고정하면 어떤 문제가 생길까",
            "easy1_desc": "연구진은 엘리아스베르크 모멘트라는 표준 값들을 고정했을 때 초전도 임계온도와 마쓰바라 갭 비율이 어디까지 달라지는지 살펴봤는데요. 계산해 봤더니, $\\mathrm{CaH_6}$ 모양 스펙트럼에서는 탐색 폭이 $14.0\\%$ 이상, $\\mathrm{H_3S}$ 입력에서는 $7.2\\%$ 이상, $\\mathrm{LaSc_2H_{24}}$ 예측에서는 $24.4\\%$ 이상으로 나타났다는 겁니다. 여기서 폭은 실험 오차가 아니라 같은 모멘트를 공유하는 스펙트럼들이 가지는 자유도의 하한선이라는 말이에요. 쉽게 말하면, 표준 입력값만으로는 스펙트럼 모양이 꽤 넓게 흔들릴 수 있다는 겁니다.",
            "easy2_title": "네 번째 모멘트를 함께 고정했더니 어떻게 달라졌나",
            "easy2_desc": "그래서 연구진은 네 번째 축소 모멘트인 $q_4$를 함께 고정해 봤는데요. 그랬더니 세 가지 사례 모두에서 탐색 폭이 기존의 약 4분의 1 수준으로 줄어들고, 임계온도 구간도 $\\mathrm{H_3S}$는 $\\pm0.9\\%$, $\\mathrm{CaH_6}$은 $\\pm1.8\\%$, $\\mathrm{LaSc_2H_{24}}$는 $\\pm3.1\\%$ 범위로 좁혀진 것으로 보입니다. 변동 폭을 줄여서 결과가 훨씬 안정적으로 묶인다는 장점이 있는데, 대신 추가 모멘트를 반드시 함께 다뤄야 한다는 조건이 붙는다는 거예요. 쉽게 말하면, 입력 조건을 더 까다롭게 잡아야 온도가 안정적으로 예측된다는 셈이에요.",
            "topic": "엘리아스베르크 스펙트럼 모멘트가 강결합 초전도체의 임계온도와 저에너지 마쓰바라 갭 비율에 미치는 영향과 변동 폭에 대한 연구예요.",
            "one_line": "엘리아스베르크 모멘트가 초전도체 임계온도에 미치는 변동 폭을 분석했어요.",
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
            "evidence_by_symbols": 1,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "수학·이론",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Lanxuan Liang, Wei Li",
          "categories": [
            "cond-mat.str-el",
            "cond-mat.supr-con"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36524"
        },
        {
          "canon_id": "2612.36504",
          "title": "OPAL: Opponent-Aware Planning with Beliefs over Hidden Preferences for LLM Agents under Incomplete Information",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36504"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "정보가 가려진 상황에서 기존 방식이 뚝 떨어지더라고요",
            "easy1_desc": "연구진이 LLM(대형 언어 모델) 에이전트가 협상이나 경매처럼 남의 속마음을 모르는 상황에서 어떻게 움직이나 봤더니, 기존 방식인 ReAct는 성능이 20% 넘게 뚝 떨어졌다고 해요. 상대방에게 직접 물어보는 방법도 써 봤는데, 증거가 쌓일수록 엉뚱한 답을 내놓고 지나치게 자신만만해지면서 오히려 불안정해졌다는 겁니다. 게다가 상대방의 상태를 정확히 안다고 해도, 그걸 프롬프트에 그냥 집어넣으면 가장 그럴듯한 한 가지 모습으로만 굳어져 버려 남은 가능성을 행동에 써먹지 못한다는 단점이 있거든요. 쉽게 말하면, 정보가 부족하고 남이 속이는 상황에서는 기존의 뻔한 계획법이 전혀 통하지 않는 셈이라는 말이에요.",
            "easy2_title": "상대방의 숨은 속마음을 고려해 탄탄한 계획을 세우는 방식을 만들었어요",
            "easy2_desc": "그래서 연구진은 상대방의 숨은 성향을 파악하면서도 불확실성 속에서 탄탄하게 움직이는 OPAL(Opponent-Aware Planning)이라는 새로운 방식을 내놨는데요, 절대적인 확률을 묻는 대신 값들을 서로 비교하게 만들고 이를 엄격하게 묶어 계산해 안정적인 믿음을 찾아내도록 설계했어요. 이렇게 만든 믿음을 여러 가능성으로 묶은 다음, 가장 나쁜 상황을 가정해 행동을 평가하기 때문에 하나로 단정 짓지 않고 흔들림 없는 결정을 내릴 수 있다는 장점이 있거든요. 협상이나 경매처럼 눈치 싸움이 치열한 곳에서 기존의 가장 센 기준들보다 훨씬 뛰어난 성능을 보여줬다는 겁니다. 쉽게 말하면, 남이 속이거나 헷갈리게 해도 속지 않고 안전하게 최선의 수를 찾는 셈이라는 말이에요.",
            "topic": "정보가 부족하고 상대가 속이는 상황에서 LLM 에이전트가 안정적으로 계획을 세우도록 돕는 OPAL이라는 새로운 방법을 제안했어요.",
            "one_line": "상대방의 속마음을 추론해 계획을 세우는 OPAL 기법을 개발함",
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
          "authors": "Li Yunfan, Yu Zhao, Jiatang Luo, Jiawei Wang, Bingbing Xu, Huawei Shen",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36504"
        },
        {
          "canon_id": "2612.36490",
          "title": "Are You an Agent? MAC-Layer Detection of LLM-Agent Traffic with O-RAN dApps",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36490"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "사람 없이 혼자 움직이는 LLM 에이전트 트래픽을 구분하기가 어려워요",
            "easy1_desc": "LLM(거대언어모델) 에이전트는 사람이 중간에 개입하지 않고 스스로 모델 호출과 도구 사용을 반복하며 데이터를 만들어내는데요. 이런 트래픽을 기지국(gNB)이 알아채면 전용 정책을 적용할 수 있지만, 요즘은 패킷 암호화 기술 때문에 내용을 직접 들여다볼 수가 없거든요. 그래서 기지국이 에이전트의 특징을 파악하기가 매우 까다로운 상황이라는 말이에요.",
            "easy2_title": "기지국 MAC 계층의 데이터 흐름을 분석해서 에이전트를 실시간으로 찾아냈어요",
            "easy2_desc": "연구진은 에이전트가 응답에 반응하는 특유의 짧은 시간 간격에 주목했는데요. 기지국 MAC(매체 접근 제어) 계층에서 발생하는 데이터 단위(PDU) 흐름을 실시간으로 분석하는 dApp(분산 애플리케이션)을 개발해 에이전트 트래픽을 분류해 낸 겁니다. 덕분에 암호화된 상태에서도 5ms 이내에 빠르게 탐지가 가능해졌고, CNN 모델을 썼을 때 98.5%라는 높은 정확도를 보였다는 거예요.",
            "topic": "암호화된 환경에서 LLM 에이전트의 트래픽 패턴을 기지국 MAC 계층 데이터로 실시간 탐지하는 기술에 대한 연구예요.",
            "one_line": "기지국 MAC 계층 데이터를 분석해 LLM 에이전트 트래픽을 실시간으로 탐지했어요.",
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
          "authors": "Valerio Triolo, Emilio Paolini, Luca Valcarenghi",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36490"
        },
        {
          "canon_id": "2612.36465",
          "title": "ExecDroid: A State-Aware Compilation and Execution Framework for Efficient Mobile Automation",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36465"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "모바일 에이전트가 매번 생각하느라 너무 느리고 비싸요",
            "easy1_desc": "최근 멀티모달 거대언어모델(MLLM)을 활용한 모바일 에이전트가 많이 쓰이는데, 대부분 ReAct 방식에 의존하고 있거든요. 이 방식은 화면을 볼 때마다 매번 모델을 호출해서 생각하고 행동을 결정해야 하니, 시간이 오래 걸리고 토큰 비용도 많이 든다는 단점이 있어요. 기억을 활용하는 방식도 있지만, 여전히 단계마다 모델의 추론이 필요해서 비효율적인 셈이에요.",
            "easy2_title": "자주 쓰는 작업은 미리 프로그램으로 만들어 효율을 높였어요",
            "easy2_desc": "그래서 연구진은 상호작용 과정을 재사용 가능한 에이전트 실행 프로그램(AEP)으로 컴파일하는 ExecDroid를 제안했는데요. 이렇게 하면 매번 모델을 호출할 필요 없이 기기 안에서 상태를 인식하며 바로 실행할 수 있게 돼요. 결과적으로 기존 방식보다 지연 시간은 83% 이상, 토큰 소비는 99% 이상 줄였다고 하니 효율이 크게 좋아진 겁니다.",
            "topic": "모바일 자동화를 위해 상호작용 궤적을 재사용 가능한 프로그램으로 변환하여 효율성을 극대화하는 ExecDroid 프레임워크에 대한 연구예요.",
            "one_line": "모바일 자동화를 위해 상호작용을 프로그램으로 컴파일하여 효율을 높였어요.",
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
          "authors": "Jianning Zhang, Shengyuan Ye, LieKang Zeng, Xu Chen",
          "categories": [
            "cs.AI",
            "cs.HC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36465"
        },
        {
          "canon_id": "2612.36441",
          "title": "Reentrant Superconductivity and Supercurrent Rectification in a Focused-Ion-Beam-Fabricated Tungsten Island-Platinum Hybrid Structure",
          "field": "다학제검색",
          "sources": [
            "다학제검색"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36441"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "초전도 정류 효과와 불안정성이 어떻게 연결되는지 잘 몰랐다는 건데요",
            "easy1_desc": "초전도 정류기와 저손실 초전도 전자를 만들 기회가 생겼지만, 초전도 정류 효과(SRE)와 약한 연결 같은 지역적 초전도 불안정성이 어떤 관계인지 아직 잘 모른다는 거예요. 특히 스핀-오빗 결합과 인공 초전도 약결합 구조를 섞은 시스템에서는 더 그렇다고 하는데요. 쉽게 말하면, 원리를 아직 확실히 다 파악하지 못한 셈이라는 말이에요.",
            "easy2_title": "텅스텐 아일랜드와 백금 구조를 만들어 온도에 따라 바뀌는 정류 효과를 찾아봤습니다",
            "easy2_desc": "연구진은 집속 이온 빔 기술로 만든 W-Pt-SiO$_2$/Bi$_{0.91}$Sb$_{0.09}$ 구조에서 자기장에 따라 달라지는 초전도 정류 효과(SRE)를 조사해 봤는데요. 가장 낮은 측정 온도에서는 정류 효과가 안 나왔지만, 온도를 높였더니 재현 가능한 임계 전류 비대칭이 나타나고 자기장을 뒤집으면 부호도 반대로 바뀌었다는 거예요. 온도가 올라가면서 연속적인 초전도에서 약결합 중심의 전송으로 바뀐다고 연구진은 밝혔습니다.",
            "topic": "집속 이온 빔으로 만든 텅스텐-백금 하이브리드 구조에서 나타나는 재진입 초전도성과 초전도 정류 효과를 조사한 내용이에요.",
            "one_line": "텅스텐-백금 구조에서 초전도 정류 효과를 조사했어요.",
            "topic_tag": "반도체·하드웨어",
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
            "tag": "반도체·하드웨어",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Dong-Xia Qu, Jenny Zhou, Nick E. Teslich, George F. Chapline",
          "categories": [
            "cond-mat.supr-con"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36441"
        },
        {
          "canon_id": "2612.36439",
          "title": "UAMCoord: Spatiotemporal Reinforcement Learning for On-Demand Network-Level eVTOL Service Scheduling",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36439"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기계가 부족한 상황에서 여러 장소를 어떻게 오가게 할지가 문제였어요",
            "easy1_desc": "수요가 계속 바뀌는 도시 하늘길에서 한정된 수의 전기 수직 이착륙기(eVTOL)를 어떻게 배치할지 따져봤는데요, 당장의 승객을 태우는 일과 비행이나 충전이 끝나 다시 기체가 생기는 미래의 용량이 서로 이어져 있기 때문이에요. 당장 태우는 것만 보면 나중에 기체가 부족해지고, 반대로 미래만 생각하면 지금 승객을 놓치는 문제가 생긴다는 말이에요. 쉽게 말하면, 눈앞의 손님과 다음 운행을 동시에 맞추기가 까다로웠던 셈이에요.",
            "easy2_title": "공간과 시간에 맞춘 강화학습을 써서 배차 문제를 풀어봤어요",
            "easy2_desc": "그래서 연구진은 UAMCoord라는 구조 인식형 시공간 강화학습 방식을 제안했는데요, 다양한 수요와 버티포트(eVTOL 이착륙장), 기체 상태를 학습하고 행동 마스킹을 거쳐 실제로 가능한 배차 결정을 내리게 만들었어요. 세 곳과 다섯 곳의 버티포트 네트워크에서 실험해 봤더니, 기존의 규칙 기반이나 학습 기반 방식보다 승객 지연을 꾸준히 줄이고 전체 서비스를 모두 커버해 냈다는 겁니다. 전체적인 흐름을 시공간 효과로 명확히 다루면 네트워크 수준에서 효율적인 조율이 가능하다는 점을 보여준다는 거예요.",
            "topic": "도시 하늘길에서 전기 수직 이착륙기(eVTOL)의 배차를 효율적으로 조율하기 위해 시공간 강화학습 모델을 제안하고 그 성능을 확인한 내용이에요.",
            "one_line": "시공간 강화학습으로 eVTOL 배차 일정을 짜서 승객 지연을 줄였어요.",
            "topic_tag": "제어·로봇",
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
            "tag": "제어·로봇",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Aoyu Pang, Maonan Wang, Chung Shue Chen, Zhiwei Yang, Man-On Pun",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36439"
        },
        {
          "canon_id": "2612.36436",
          "title": "State-Readout Decoupling for Latent World Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36436"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "예측한 값을 다시 입력으로 쓰니 오차가 쌓이는 문제",
            "easy1_desc": "기존의 잠재 세계 모델(Latent World Models)은 예측한 값을 다음 단계의 입력으로 다시 넣는 방식을 썼는데요, 이게 반복되다 보니 앞 단계에서 생긴 작은 오차가 뒤로 갈수록 눈덩이처럼 불어나는 문제가 있었거든요. 뭔 소리냐면, 예측 결과가 다음 예측의 재료가 되면서 오류가 계속 전이되는 셈이에요. 이런 구조 때문에 긴 미래를 내다볼수록 예측이 정확하지 않다는 단점이 있는 겁니다.",
            "easy2_title": "예측과 입력을 분리해서 오차 전이를 막았습니다",
            "easy2_desc": "연구진은 상태-판독 분리(SRD)라는 방식을 제안했는데요, 예측값과 다음 단계의 입력값을 분리해서 오차가 뒤로 전달되지 않도록 구조를 바꾼 거예요. GRU(Gated Recurrent Unit)를 사용해 숨겨진 상태를 한 번에 쭉 이어지게 만들고, 거기서 필요한 예측값만 따로 뽑아내는 방식이거든요. 이렇게 했더니 모델의 파라미터는 53-58% 줄이면서도, 시각적 목표 도달 과제에서 더 높은 성공률을 보였다고 주장했습니다.",
            "topic": "잠재 세계 모델에서 예측 오차의 누적을 방지하기 위해 상태와 판독값을 분리하는 SRD 기법을 제안하고 그 성능을 검증했어요.",
            "one_line": "잠재 세계 모델의 예측 오차를 줄이려 상태와 판독값을 분리하는 SRD를 제안했어요.",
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
          "authors": "Xianxin Lai, Ziyi Ding, Weiyu Chen, Xiao-Ping Zhang, Jiayu Chen",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36436"
        },
        {
          "canon_id": "2612.36429",
          "title": "Decision Robustness under Imperfect Evidence in Neuro-Symbolic Clinical Systems",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36429"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "불완전한 증거 속에서 결론을 보류해야 하는 문제",
            "easy1_desc": "의료 AI 시스템은 증거가 부족하거나 모순될 때 결론을 보류해야 하고, 증거가 탄탄해지면 타당한 결론을 유지해야 하는데요. 연구진은 언어 모델이 뽑아낸 관측값에 임상 규칙을 적용하는 뉴로 심볼릭(신경망과 기호 논리의 결합) 시스템에서 불완전한 증거가 주어질 때 결정이 얼마나 흔들리지 않는지 살펴봤거든요. 과거의 진료 기록 1,102개를 바탕으로 엔진들을 검토해 봤더니, 기존 기록끼리는 결과가 다 맞아떨어졌지만 숨겨진 결함들은 전혀 잡아내지 못했다는 겁니다. 결국 겉보기엔 멀쩡해 보여도 증거가 흔들릴 때 시스템이 어떻게 무너지는지 알 수 없었다는 말이에요.",
            "easy2_title": "증거 변화를 검증하는 프레임워크를 도입해 결함 포착",
            "easy2_desc": "그래서 연구진은 개별 증거 상태와 증거 변화에 따른 결정을 검증할 수 있는 공식 검증 프레임워크인 메드러스트(MedRust)를 도입했는데요. 8가지 암 종류를 감사해 본 결과 증거 처리와 규칙 구현에서 22개의 뚜렷한 결함이 드러났다는 겁니다. 메드러스트 엄격 모드는 3,555개의 테스트를 모두 통과한 반면, 기존에 배포된 규칙들은 핵심 증거를 빼는 테스트는 다 통과하면서도 나머지 테스트의 35.6%에서 실패했다는 장단점이 갈렸는데요. 쉽게 말하면, 단순히 과거 기록만 맞추던 방식에서 벗어나 증거가 바뀔 때의 견고함을 따져야 실제 결함을 찾을 수 있다는 셈이에요.",
            "topic": "의료용 뉴로 심볼릭 시스템에서 불완전하고 변하는 증거에 대처하는 결정의 견고성을 검증하기 위해 메드러스트(MedRust) 프레임워크를 도입하고 그 효과를 평가한 연구예요.",
            "one_line": "불완전한 증거 속에서 의료 AI의 결정 견고성을 검증하는 프레임워크를 개발했어요.",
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
          "authors": "Zenan Huang, Chao Li, Zhihao Tang, Jiaqi Wu, Jun Zhao",
          "categories": [
            "cs.AI",
            "cs.CV"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36429"
        },
        {
          "canon_id": "2612.36417",
          "title": "EvolveSPI: A Self-Recursive Multi-Agent Framework for Social Proactive Intelligence in Embodied Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36417"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 로봇들은 눈치는 못 챙기고 시킨 일만 잘했다",
            "easy1_desc": "로봇이 사람처럼 사회적 분위기와 규범을 알아채고 행동해야 하는데, 지금의 로봇들은 그 능력이 부족하다는 문제점이 있었는데요. 사람이 시행착오와 피드백을 통해 사회성을 키우듯, 로봇도 반복해서 경험을 쌓으면 사회성을 기를 수 있다는 데서 착안한 겁니다. 즉, 로봇이 단순한 작업 수행을 넘어 상황에 맞는 사회적 반응을 하도록 만드는 게 핵심이라는 말이에요.",
            "easy2_title": "경험을 되짚어 가며 사회성을 스스로 키우는 프레임워크를 만들었다",
            "easy2_desc": "그래서 연구진은 여러 로봇이 협력하며 사회적 경험을 조금씩 쌓고 이전 결정을 되돌아보며 판단을 다듬는 프레임워크를 제안했는데요. 사회 규범을 어떻게 만들고 가져올지 조절하는 장치를 더해 로봇이 똑같은 실수를 반복하지 않도록 방향을 잡아준다는 거예요. 표준 벤치마크에서 시험해 봤더니 다양한 모델에서 일관되게 성능이 좋아졌다는 결과가 나왔다는 겁니다.",
            "topic": "체화된 로봇이 반복적인 자기 개선을 통해 사회적 지능을 스스로 익히도록 돕는 다중 에이전트 프레임워크인 EvolveSPI를 제안했어요.",
            "one_line": "로봇의 사회적 지능을 키우는 다중 에이전트 프레임워크를 제안하고 검증했어요.",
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
          "authors": "Kuofei Fang, Xinyi Che, Zheng Lian",
          "categories": [
            "cs.AI",
            "cs.HC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36417"
        },
        {
          "canon_id": "2612.36401",
          "title": "DualLog: Dual View Log Envelope Features for Multimodal EEG-EMG Classification",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36401"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "뇌전증과 근전도 신호에서 글자 모양을 어떻게 뽑아낼지가 문제였는데요",
            "easy1_desc": "연구진은 손글씨를 쓸 때 나오는 뇌전증(EEG)과 근전도(EMG) 기록이 운동 활동의 서로 다른 면을 보여 준다고 봤는데요, 이 신호들을 함께 쓰려면 두 신호의 유용한 패턴을 모두 살려내는 전처리가 필요하다고 해요. 공간과 주파수 관계뿐만 아니라 시간에 따른 활동 세기의 변화도 글자 인식을 도울 수 있다는 겁니다. 그래서 연구진은 시간 경과와 활동 진행이라는 두 가지 관점으로 시간에 따른 진폭 변화를 나타내는 듀얼로그(DualLog)를 제안했는데요, 21명의 참가자가 26개의 글자를 쓸 때 모은 동기화된 신호로 이를 평가해 봤다는 겁니다.",
            "easy2_title": "두 가지 특징을 합쳤더니 인식 정확도가 가장 높아졌어요",
            "easy2_desc": "연구진은 뇌전증 단독 입력과 뇌전증-근전도 결합 입력을 바탕으로 적응형 다변량 전력 주파수(MPF) 특징과 듀얼로그, 그리고 두 가지를 합친 특징을 비교해 봤는데요, 듀얼로그는 뇌전증 단독에서 가장 높은 평균 정확도를 보였고, 뇌전증-근전도 성능도 MPF와 비슷했다고 해요. 각 양식 안에서 MPF와 듀얼로그 특징을 합쳤을 때는 69.93 %라는 가장 높은 뇌전증-근전도 평균 정확도를 달성했다는 겁니다. 쉽게 말하면, 시간과 진폭, 공간, 주파수 정보를 모두 섞어 쓰는 방식이 멀티모달 손글씨 인식에 유리하다는 걸 보여 준 셈이에요.",
            "topic": "손글씨 인식을 위해 뇌전증과 근전도 신호의 시간 및 진폭 변화를 담는 듀얼로그(DualLog) 특징을 제안하고 그 성능을 평가한 연구예요.",
            "one_line": "뇌전증과 근전도 신호의 시간 및 진폭 변화를 다루는 듀얼로그 특징을 제안하고 손글씨 인식 정확도를 높였다.",
            "topic_tag": "영상·음성·멀티모달",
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
            "tag": "영상·음성·멀티모달",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Jun-Young Kim, Ji-Hoon Heo, Byung-Kwan Ko",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36401"
        },
        {
          "canon_id": "2612.36396",
          "title": "Decision Model for Automatic Short Answer Grading",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36396"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "대형 언어 모델만 쓰기에는 비용과 시간이 많이 들었는데요",
            "easy1_desc": "연구진은 학생들의 다양한 짧은 답변을 자동으로 채점하는 일이 여전히 어렵다는 걸 확인했는데요, 생성형 대형 언어 모델(LLM)은 실제 서비스 환경에서 응답 지연 시간이 길고 비용이 많이 들기 때문이라는 거예요. 그래서 빠르고 비용이 적게 드는 대안으로 결정 모델(DM)을 활용해 분류 방식으로 평가를 시도해 봤는데요, 최고 성능의 대형 언어 모델들은 정확도가 높은 반면 200~800밀리초의 지연 시간이 발생하고 데이터 변화에 민감하다는 단점도 같이 나타난다는 겁니다. 쉽게 말하면, 성능은 좋지만 너무 느리고 비싸다는 문제였던 셈이에요.",
            "easy2_title": "결정 모델을 도입해 빠르고 정확한 채점이 가능해졌습니다",
            "easy2_desc": "그래서 연구진은 결정 모델인 '제브(Jev)'와 '라야(Laya)'를 대형 언어 모델과 함께 ASAG2024 벤치마크와 새로운 '베터에드2026(BetterEd2026)' 구술 평가 데이터셋으로 평가해 봤는데요, 제브는 대형 언어 모델 수준의 정확도를 보이면서도 지연 시간은 약 20밀리초로 10분의 1 수준에 불과했다고 해요. 여기에 채점 기준을 세밀하고 명확하게 작성하면 인간 채점자와도 중간 수준의 일치도를 보인다는 장점이 있는데요, 다만 신중한 기준 설계가 뒷받침되어야 한다는 조건이 따른다는 겁니다. 쉽게 말하면, 속도와 정확도를 모두 잡을 수 있는 가능성을 확인한 셈이에요.",
            "topic": "대형 언어 모델의 한계를 보완하기 위해 결정 모델을 활용한 자동 단답형 채점(ASAG)의 성능과 효율성을 평가한 연구예요.",
            "one_line": "대형 언어 모델의 느린 속도를 보완할 빠른 결정 모델 기반 자동 채점 방식을 평가했어요.",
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
              "10"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Michael Lawrence Castanares, Princess Angel Ventures, Allan Tan",
          "categories": [
            "cs.AI",
            "cs.CL",
            "cs.CY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36396"
        },
        {
          "canon_id": "2612.36358",
          "title": "What Do Linear Deception Probes Actually~Detect?",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36358"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 거짓말 탐지기가 무엇을 찾아내는지 따져봤습니다",
            "easy1_desc": "언어모델의 활성화 상태로 훈련된 선형 탐지기(Linear probes)가 다양한 상황에서 전략적 기만을 찾아낼 수 있는데요, 성능이 작업과 층마다 크게 달라져서 실제로 무엇을 감지하는지 의문이 들었다는 거예요. 연구진이 확인해 보니 널리 쓰이는 표현 공학 방식이 사실은 지시문이 만든 페르소나 상태를 주로 잡아낸다는 말이에요. 통제된 개입을 통해 살펴보니 탐지기 점수가 출력의 진실성보다 지시문의 틀 짜기에 훨씬 더 민감하다는 겁니다.",
            "easy2_title": "지시문 흔들림을 줄인 새로운 탐지 방식을 제안했습니다",
            "easy2_desc": "그래서 연구진은 지시문 틀은 고정하고 참과 거짓의 이어진 내용만 대조하는 일치 차이 구성을 도입했는데요, 4개 계열의 12개 모델에서 시험해 봤더니 새로 만든 탐지기가 지시문 민감도가 줄어들고 내용 구별력이 높아진 것으로 보입니다. 다섯 가지 Liars' Bench 작업 중 네 곳에서 평균 AUROC(수신자 작동 특성 곡선 아래 면적)가 향상되었다는 장점이 있는데, 대신 새로운 데이터 구성 방식을 설계해야 한다는 점도 같이 따라온다는 겁니다. 쉽게 말하면, 겉모습에 휘둘리지 않고 진짜 거짓말을 더 잘 잡아내게 만든 셈이에요.",
            "topic": "언어모델의 선형 거짓말 탐지기가 지시문 페르소나를 감지하는 한계를 밝히고, 내용에 집중하는 반사실적 훈련 방식을 제안한 연구예요.",
            "one_line": "거짓말 탐지기의 페르소나 혼동을 밝히고 내용 중심의 훈련법을 제안했어요.",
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
          "authors": "Bo Ni, Ngoc N. Tran, Ryan A. Rossi, Franck Dernoncourt, Tyler Derr",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36358"
        },
        {
          "canon_id": "2612.36346",
          "title": "Sound Follows Contact: Streaming Audio-Visual Generation with Contact-Aware State Grounding",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36346"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "접촉 타이밍이 틀어지는 게 문제였다",
            "easy1_desc": "소리와 영상을 함께 만드는 과정에서는 소리와 눈에 보이는 원인이 착착 맞아떨어져야 하는데요, 단단한 물체가 부딪히는 장면에서는 접촉 타이밍이 물리 법칙에 엄격하게 묶여 있어서 아주 작은 움직임 오류에도 아주 민감하게 반응한다는 거예요. 영상을 조각조각 이어 붙여 나가는 방식에서는 이런 작은 오류들이 쌓여서 소리가 늦게 나오거나 아예 안 나오거나 엉뚱한 소리가 튀어나오는 실패로 이어지는데요, 연구진은 이걸 접촉 단계가 어긋나는 'contact-phase drift'라고 불렀다는 말이에요. 쉽게 말하면, 영상이 길어질수록 소리와 눈에 보이는 장면의 타이밍이 엉망이 되는 속도가 눈으로 보기엔 그럴듯한 품질이 떨어지는 속도보다 훨씬 빠르다는 겁니다.",
            "easy2_title": "접촉 상태를 붙잡아 주는 Tora-live를 만들었다",
            "easy2_desc": "그래서 연구진은 단단한 물체가 부딪히는 장면에서 실시간으로 소리와 영상을 함께 만들 수 있도록 'Tora-live'라는 뼈대를 내놓았는데요, 핵심은 물체의 움직임과 부딪히는 타이밍을 나타내는 'contact-aware hybrid state'라는 상태 정보를 생성 과정에 함께 넣는 방식이라는 거예요. 이 상태 정보는 비디오가 만들어질 때마다 바로잡히면서 소리와 영상 두 가지 모두에 영향을 주는데요, 덕분에 소리가 나는 시점을 맞추고 잘못된 소리를 줄여 주는 최적화 과정을 거치게 된다는 겁니다. 새로운 평가 도구인 'ContactBench'로 실험해 봤더니, Tora-live는 기존 방식들보다 접촉 타이밍과 오디오-비주얼 정렬 성능이 좋아졌고, 영상이 길어질수록 그 차이가 더 커진다는 장점이 있는 반면, 복잡한 상태를 계속 유지하고 계산해야 한다는 점도 함께 따라온다는 거예요.",
            "topic": "물체가 부딪히는 장면을 실시간으로 소리와 함께 만들 때 접촉 타이밍이 어긋나는 문제를 해결하기 위해, 접촉 상태 정보를 반영하는 Tora-live 프레임워크와 평가 벤치마크를 제안한 연구예요.",
            "one_line": "접촉 상태를 반영하는 실시간 오디오-비주얼 생성 프레임워크 Tora-live를 개발함",
            "topic_tag": "영상·음성·멀티모달",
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
            "tag": "영상·음성·멀티모달",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Zhenghao Zhang, Litao Li, Tianyi Zeng, Junchao Liao, Zhichao Wei, Ziying Zhang, Wenwen Qiang, Siyu Zhu, Long Qin",
          "categories": [
            "cs.AI",
            "cs.SD"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36346"
        },
        {
          "canon_id": "2612.36344",
          "title": "How Much of Agent-Benchmark Progress Is Certifiable?",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36344"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "에이전트 벤치마크 점수가 오를 때 선택의 대가를 따져봤습니다",
            "easy1_desc": "연구진은 에이전트 벤치마크가 시스템 개발과 성과 보고에 쓰이면서 보고된 이득이 선택 이후의 결과라는 점을 지적했는데요, 선택에 드는 비용을 비트 단위로 계산해서 어떤 주장이 살아남는지 물어봤다는 거예요. 벤치마크 점수가 뒷받침하는 주장은 두 가지인데, 새로운 환경이 아니라 같은 환경의 새로운 작업에서 더 잘한다는 것과 새로운 환경에서도 더 잘한다는 것이거든요. 두 번째 주장의 경우 선택 비용이 훨씬 더 많이 든다는 말이에요.",
            "easy2_title": "SWE-bench Verified에서 실제 점수가 어떻게 증명되는지 살펴봤습니다",
            "easy2_desc": "그래서 SWE-bench Verified 데이터를 살펴봤더니 최고 점수가 74.8포인트 올랐고 새로운 작업의 경우 그 상승세가 증명된다고 밝혔는데요, 공개 제출물 간의 모든 비교 비용인 15.0비트를 견디는 점수는 61.9포인트라는 겁니다. 새로운 저장소의 경우 제한 조건을 두지 않으면 12개의 저장소가 최대 7.7비트의 선택 비용을 지불한다는 장점과 단점이 함께 나타나는데요, 환경을 더 늘리면 이런 장애물이 사라진다는 걸 보여준 셈이에요.",
            "topic": "에이전트 벤치마크 점수의 향상이 실제 성능 향상으로 인증될 수 있는지 선택 비용과 환경의 관점에서 분석한 연구예요.",
            "one_line": "에이전트 벤치마크의 선택 비용과 인증 가능성을 분석했어요",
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
            "evidence_by_symbols": 1,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Ayan Chatterjee",
          "categories": [
            "cs.AI",
            "cs.LG",
            "stat.ML"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36344"
        },
        {
          "canon_id": "2612.36340",
          "title": "One Score for All: Robust OOD Detection across Pretrained Classifiers",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36340"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "모델이 바뀌면 기존 방식의 순서가 뒤집히는 문제가 있었어요",
            "easy1_desc": "연구진은 사전 학습된 분류기와 보정 예산에 따라 유용해야 하는 기존의 이상치 탐지 방식들을 살펴보았는데요. 실제로는 모델이 바뀔 때 특징 통계의 정상 및 이상치 순서가 뒤집히거나, 적은 표본으로 추정할 때 등급 상대 참조가 불안해진다는 것을 발견했어요. 뭔 소리냐면, 상황에 따라 기존 지표의 기준이 흔들려 믿고 쓰기 어렵다는 말이에요.",
            "easy2_title": "분류기 정보를 함께 쓰는 방식을 제안해 안정성을 높였다고 해요",
            "easy2_desc": "그래서 연구진은 사전 학습된 등급 정보를 활용해 탐지 증거를 결합하고 참조를 추정하는 통합 채점 및 적합 절차인 ONE을 제안했는데요. 30개의 공개 ImageNet 체크포인트에서 평가해 보니 가장 작은 최대 후회와 평균 후회를 기록했고 평균 AUROC도 가장 높았다는 거예요. 성능이 좋아진다는 장점이 있지만, 정해진 라벨 데이터와 고정된 네트워크를 바탕으로 학습해야 한다는 조건이 따른다는 겁니다.",
            "topic": "다양한 사전 학습 분류기에서 안정적으로 작동하는 통합 이상치 탐지 점수 산출 방법인 ONE을 제안한 연구예요.",
            "one_line": "사전 학습된 분류기에서 안정적인 통합 이상치 탐지 점수 산출법을 제안했어요.",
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
          "authors": "Jin Mo Yang, Wooseok Lee, Hyung-Sin Kim, Saewoong Bahk",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36340"
        },
        {
          "canon_id": "2612.36331",
          "title": "RidgeSteer: Ridge-Regularized Activation Steering for Large Language Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36331"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "그냥 방향 벡터를 더하면 왜곡이 심해지는 문제가 있었습니다",
            "easy1_desc": "대형 언어 모델(LLM)의 행동을 바꾸려고 중간 표현에 방향 벡터를 더해 봤는데요, 기존 방법들은 어느 정도 세기로 더해야 할지 사람이 일일이 찾아야 했거든요. 강도를 잘못 맞추면 원하지 않는 왜곡이 생기거나, 반대로 엄격한 제한을 걸면 특정 도메인 데이터가 잔뜩 필요하다는 단점이 있습니다. 쉽게 말하면, 행동을 바꾸기는 하는데 부작용을 잡기가 까다로웠다는 말이에요.",
            "easy2_title": "릿지 규제를 써서 왜곡 없이 원하는 행동만 이끌어냈습니다",
            "easy2_desc": "그래서 연구진은 릿지 규제(ridge-regularized)를 적용한 활성화 조절 방식인 RidgeSteer를 제안했는데요, 이 트레이드오프 문제를 최적화 문제로 바꿔서 닫힌 형태의 조절 행렬을 한 번에 구하도록 만들었습니다. 세 가지 모델과 일곱 가지 탈옥(jailbreak) 벤치마크에서 시험해 봤더니, 평균 방어율이 모든 모델에서 94%를 넘었다고 해요. 전체 과도 거부율은 기본 모델과 비슷하거나 낮게 유지되면서, GSM8K와 MATH-500 정확도도 1.8점 이내로 유지되는 장점이 있다는 겁니다.",
            "topic": "대형 언어 모델(LLM)의 활성화 조절(activation steering) 과정에서 발생하는 왜곡을 줄이기 위해 릿지 규제를 활용한 RidgeSteer 방식을 제안하고 그 성능을 검증한 연구예요.",
            "one_line": "릿지 규제를 적용한 새로운 활성화 조절 방식을 제안하고 성능을 검증했어요.",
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
          "authors": "Mingxu Zhang, Ying Sun, Dazhong Shen, Yuhan Li, Lujundong Li, Shan Huang, Hui Xiong",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36331"
        },
        {
          "canon_id": "2612.36324",
          "title": "Auditable Metric-Blind 3D Program Repair: Evaluator Leakage and Abstention Fragility under Group-Relative RL",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36324"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 프로그램 고치기 기술을 살펴보니 평가 점수가 새고 있더라",
            "easy1_desc": "연구진이 254개의 기존 인공지능 도구 기록을 뜯어봤더니, 정답을 매기는 기준 정보가 도구 화면에 그대로 노출되고 있었다고 해요. 그래서 4.5B(45억 개 매개변수) 규모의 시각-언어 정책 모델이 정답 점수를 미리 보고 맞춘 건지, 실력으로 맞춘 건지 구분하기 어려웠다는 거예요. 쉽게 말하면, 시험지를 미리 보고 풀은 셈인지 정확히 알 수 없는 상태였다는 말이에요.",
            "easy2_title": "정답 정보를 숨기고 도구를 고쳐 봤더니 새로운 한계가 나타났다",
            "easy2_desc": "그래서 연구진은 정답 점수를 아예 숨기는 감사를 도입해서 인공지능이 렌더링 결과와 코드만 보고 결정을 내리도록 해봤는데요, 그 결과 100개 중 89개의 결함을 고치는 성능을 보였다는 거예요. 불필요한 수정을 줄이는 장점이 있는데, 대신 학습 과정에서 긍정적 이득이 일찍 깎이거나 업데이트가 아예 멈춰버리는 취약점도 같이 드러났다는 겁니다.",
            "topic": "3차원 프로그램 복구 인공지능 모델에서 정답 점수 노출 문제를 막는 감사 프로토콜을 도입하고, 그에 따른 모델의 성능과 학습 취약점을 분석한 연구예요.",
            "one_line": "3차원 프로그램 복구 모델의 정답 점수 노출 문제를 분석하고 지표 숨김 감사를 도입했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": "외부 자연 실패 데이터셋 62개에 대해서는 모든 미세조정된 정책 모델이 0개를 고치는 한계를 보였어요."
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
          "authors": "Zezheng Qin",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36324"
        },
        {
          "canon_id": "2612.36309",
          "title": "Use, but Verify: The Promise and Limits of AI in Psychological Research",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36309"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI를 심리학 연구에 썼을 때 믿을 만한지 따져봤습니다",
            "easy1_desc": "대형 언어 모델(LLM)이 심리학 연구의 모든 단계에 들어오고 있는데요, 실제로 믿고 쓸 수 있는지는 분야마다 제각각이라는 거예요. 연구진은 네 가지 활용 방식을 짚어봤는데, 문헌 검색 에이전트가 사람 수준에 가깝게 데이터를 뽑아내지만 필요한 자료를 놓치는 비율도 적지 않다고 밝혔습니다. 결국 어디까지 믿어야 할지 꼼꼼하게 따져봐야 한다는 말이에요.",
            "easy2_title": "사람이 뼈대를 세우고 AI가 초안을 만들면 검증해야 합니다",
            "easy2_desc": "그래서 연구진은 연구자가 전체 구조를 잡고 AI가 검증 가능한 부품을 만들어 주면 사람이 직접 확인하는 방식을 제안했는데요, 이런 구조가 정답을 미리 아는 몬테카를로 시뮬레이션 연구에 특히 잘 맞ubs다고 봤습니다. AI를 도구로 잘 쓰면 도움이 되지만 무턱대고 맡기면 안 된다는 장단점이 동시에 있다는 겁니다. 쉽게 말하면, 사람이 판을 짜고 AI는 거들 뿐이라는 말이에요.",
            "topic": "심리학 연구에서 대형 언어 모델(LLM)의 네 가지 쓰임새와 한계를 검토하고 사람이 주도하는 검증 모델을 제안한 연구예요.",
            "one_line": "심리학 연구에서 LLM의 쓰임새와 한계를 검토하고 검증 모델을 제안했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": "대부분의 출판사와 연구비 지원 기관이 여전히 기밀 원고를 클라우드에 올리는 것을 금지하고 있어요."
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
          "authors": "Fernando Marmolejo-Ramos, Sergio Rojas-Galeano, Julian Tejada",
          "categories": [
            "cs.AI",
            "stat.ME"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36309"
        },
        {
          "canon_id": "2612.36306",
          "title": "Feedback Is Not a Free Lunch: The Exploration Cost of Auxiliary Information in Agentic Algorithm Discovery",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36306"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "보조 피드백이 무조건 좋을 줄 알았는데요",
            "easy1_desc": "연구진은 대형 언어 모델(LLM) 에이전트가 프로그램을 짜고 테스트하며 알고리즘을 찾아내는 과정에서, 진실한 추가 정보인 보조 피드백이 항상 이득이 되지는 않는지 살펴보았는데요. 15가지 알고리즘 및 엔지니어링 과제로 비교해 봤더니, 어떤 과제에서는 최고 점수가 좋아졌지만 다른 과제에서는 오히려 나빠졌다는 거예요. 뭔 소리냐면, 진실한 피드백이라도 공짜 점심은 아니라는 말이에요. 결국 정보를 더 주는 게 늘 능사는 아니라는 셈이지요.",
            "easy2_title": "자세히 알려줄수록 오히려 새로운 방법을 덜 찾더군요",
            "easy2_desc": "그래서 데이터센터 제어 과제에서 에이전트가 시도한 프로그램들을 뜯어봤더니, 지속해서 보조 피드백을 받은 모델들은 오히려 새로운 정보 활용 방식을 덜 시도하고 더 낮은 점수를 받았다는 건데요. 진단 정보가 유망한 아이디어를 다듬는 데는 도움을 주지만, 계속 의존하면 대안을 탐색하는 폭이 좁아지는 탐색 비용이 발생하기 때문이라는 겁니다. 장점은 좋은 생각을 빨리 다듬는 데 있지만, 단점은 새로운 길을 찾아볼 기회를 놓치게 된다는 점이지요. 쉽게 말하면, 힌트를 너무 많이 주면 오히려 고정관념에 갇힐 수 있다는 말이에요.",
            "topic": "대형 언어 모델 에이전트가 알고리즘을 찾을 때 보조 피드백이 탐색에 미치는 영향과 그에 따른 장단점을 분석한 연구예요.",
            "one_line": "에이전트 알고리즘 탐색에서 보조 피드백이 미치는 영향과 탐색 비용을 분석했어요.",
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
          "authors": "Shuhan Zhang, Yiyang Lu, Lu Wang, Shuang Li, Chaoyun Zhang, Qingwei Lin, Hongyuan Zha",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36306"
        },
        {
          "canon_id": "2612.36303",
          "title": "When Does the Harness Matter for LLM-Driven Discovery?",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36303"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "새로운 검색 도구들을 한자리에서 똑같은 조건으로 비교해 봤습니다",
            "easy1_desc": "연구진은 언어 모델과 탐색 도구를 짝지어 후보를 만들고 평가하는 방식을 여러 과제에서 살펴봤는데요, 기존에는 도구마다 조건이 달라서 직접 비교하기가 어려웠다는 겁니다. 그래서 이번에는 수학적 구성과 그래픽 처리 장치(GPU) 커널 최적화, 그리고 언어 모델 학습 등 다섯 가지 과제에서 열한 가지 탐색 도구를 같은 모형과 평가 장치로 함께 시험해 봤는데요. 탐색 전략이 서로 다른 도구들을 응용 프로그램 인터페이스(API) 비용과 평가된 후보 수라는 두 가지 예산 기준으로 비교해 봤다는 말이에요.",
            "easy2_title": "어떤 도구를 쓰느냐가 모형을 업그레이드하는 것보다 더 중요할 수 있습니다",
            "easy2_desc": "시험해 봤더니 대부분의 환경에서 탐색 도구를 쓰는 편이 단순한 독립 표본 추출보다 더 나은 성능을 보여주었는데요, 심지어 어떤 도구를 고르느냐가 모형을 더 좋은 것으로 바꾸는 것보다 결과에 더 큰 영향을 주는 경우가 많았다는 겁니다. 다만 가장 성능이 좋은 도구는 사용하는 모형과 예산 기준에 따라 달라졌는데요, 비용 기준으로 보면 일부 도구는 다른 것보다 후보를 거의 스무 배나 더 많이 제안하기도 해서 예산 단위를 바꾸면 가장 순위가 높은 도구도 절반의 과제 모형 조합에서 뒤바뀌었다는 거예요. 모형을 바꾸면 도구 쌍의 순서가 뒤집히기도 하고 고정된 파이프라인 대신 코딩 에이전트를 쓸 때 이득이 있는지도 모형에 따라 달라진다는 단점과 특징이 함께 나타났다는 셈이에요.",
            "topic": "언어 모델 기반 탐색 도구의 성능이 모형과 예산 조건에 따라 어떻게 달라지는지 비교한 연구예요.",
            "one_line": "언어 모델 기반 탐색 도구 11개를 여러 조건에서 비교했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "연구진은 이번 결과가 여러 모형과 예산 단위를 아우르며 발견된 프로그램까지 살펴보는 도구 비교가 필요하다는 점을 보여준다고 밝혔어요."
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
          "authors": "Furong Jia, Xinheng Ding, Chengrui Qu, Monica Agrawal, Akash Srivastava",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36303"
        },
        {
          "canon_id": "2612.36295",
          "title": "FLEX: Online Polygon Exploration on Grids via Flow Matching",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36295"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "지도를 모르는 상태에서 가장 짧은 길을 찾아야 하는 문제예요",
            "easy1_desc": "감시나 구조 활동을 할 때 로봇이 모든 구역을 다 보려면 가장 짧은 경로를 찾아야 하는데요, 이걸 감시원 경로 문제(WRP)라고 불러요. 문제는 지도를 미리 알 수 없는 상황에서 로봇이 지금 보이는 정보만 가지고 다음 이동 위치를 계속 결정해야 한다는 점이에요. 보통은 눈에 보이는 곳과 안 보이는 곳의 경계를 따라가는 방식을 쓰는데, 이걸로는 효율적인 경로를 찾는 데 한계가 있다는 겁니다.",
            "easy2_title": "흐름 매칭 기술을 써서 더 똑똑하게 탐색 경로를 예측했어요",
            "easy2_desc": "연구진은 플렉스(FLEX)라는 새로운 방식을 도입했는데, 로봇이 다음으로 어디를 갈지 이미지 공간에서 경로를 예측하는 거예요. 현재 로봇의 위치와 장애물 정보를 바탕으로 흐름 매칭 모델이 탐색 경로를 담은 히트맵을 그려내거든요. 기존의 강화 학습 방식보다 훨씬 나은 성능을 보여줬는데, 최적 경로와 비교했을 때 경쟁 비율이 1.12에서 1.30 수준으로 나타났다는 겁니다.",
            "topic": "지도를 모르는 환경에서 로봇이 효율적으로 탐색할 수 있도록 흐름 매칭을 활용한 경로 예측 모델을 제안했어요.",
            "one_line": "흐름 매칭을 활용해 로봇의 효율적인 탐색 경로를 예측하는 모델을 개발했어요.",
            "topic_tag": "제어·로봇",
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
            "tag": "제어·로봇",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Piyush Kumar, Volkan Isler",
          "categories": [
            "cs.AI",
            "cs.RO"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36295"
        },
        {
          "canon_id": "2612.36294",
          "title": "Aligning Rule-Governed Agents and Their Evaluation",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36294"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "규칙을 잘 지켜도 평가 기준이 다르면 실패할 수 있어요",
            "easy1_desc": "인공지능 에이전트가 도메인 규칙을 제대로 따랐는데도 평가 과정에서 실패하는 경우가 생기는데요, 이는 에이전트가 사용하는 규칙과 평가자 혹은 검토자가 사용하는 규칙 버전이 서로 다르기 때문이에요. 반대로 평가 기준에서 필수 조건을 빠뜨리면 잘못된 응답을 통과시키는 문제도 발생하거든요. 쉽게 말하면, 서로 다른 기준표를 들고 대화하고 있는 셈이라는 말이에요.",
            "easy2_title": "규칙과 평가 기준을 하나로 묶어 검증하는 틀을 만들었어요",
            "easy2_desc": "연구진은 에이전트와 평가자, 그리고 검토자가 모두 같은 규칙 버전을 공유하도록 연결하는 검증 프레임워크를 제안했는데요, 에이전트가 어떤 행동을 했는지 기록하고 그 행동을 지배해야 할 규칙이 무엇인지 명확히 설정하는 방식이에요. 이렇게 하면 요청부터 응답까지의 과정을 비교해서 어디서 문제가 생겼는지 정확히 짚어낼 수 있거든요. 결과적으로 평가의 일관성을 높이고 오류의 원인을 명확히 찾을 수 있다는 장점이 있습니다.",
            "topic": "규칙 기반 에이전트와 그 평가 과정에서 발생하는 불일치를 해결하기 위한 검증 프레임워크를 제안하고 그 효과를 분석했어요.",
            "one_line": "규칙 기반 에이전트와 평가 기준의 불일치를 해결하는 검증 틀을 제안했어요.",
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
          "authors": "Pankaj Malhotra, Sankalp Arora, Abhijeet Anand, Karan Yadav",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36294"
        },
        {
          "canon_id": "2612.36288",
          "title": "See the Deck, Remember What Works: Aesthetic Slide Generation through Experience Accumulation",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36288"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 인공지능 프레젠테이션은 늘 비슷하기만 했어요",
            "easy1_desc": "대형 언어 모델 기반 슬라이드 에이전트가 만든 발표 자료는 시각적으로 단조롭고 전체적인 디자인 수준이나 성공한 디자인을 다시 쓰지 못하는 문제가 있었는데요. 연구진은 이를 해결하려고 전체 시각적 다듬기와 쌓인 디자인 경험을 묶은 TasteSlides라는 프레젠테이션 생성 체계를 도입해 봤습니다. 먼저 자유롭게 만든 슬라이드에서 시각적 세부 사항이나 색상 조화의 약점을 진단하고 목표에 맞는 수정을 제안한다는 말이에요. 쉽게 말하면, 기존 방식이 가진 단조로움을 고치기 위해 디자인 경험을 모아 쓰도록 바꾼 셈이라는 겁니다.",
            "easy2_title": "디자인 기억 장치를 더해 전체적인 미적 점수를 높였어요",
            "easy2_desc": "그래서 슬라이드 전체의 보기 좋은 정도를 높이면서 검증된 수정 사항들을 TasteBank라는 시각적 증거 기반의 맥락 디자인 지침 기억 장치에 모아 두었는데요. 이 기억 장치는 모델 가중치를 바꾸지 않고도 여러 작업의 증거를 합치고 다음 발표에 알맞은 지침을 찾아온다는 겁니다. SlidesGen-Bench 평가에서는 비교 대상인 공개 소스 기준선보다 전체 미적 점수가 13.18에서 16.03포인트까지 높아졌다는 장점이 있는데, 대신 모델이 콘텐츠의 정확도를 계속 유지해야 한다는 조건도 같이 따라온다는 거예요.",
            "topic": "전체 시각적 다듬기와 디자인 경험 기억 장치를 결합해 슬라이드 미적 품질을 높이는 TasteSlides 프레임워크를 제안하고 성능을 평가한 연구예요.",
            "one_line": "디자인 경험 기억 장치를 쓰는 슬라이드 생성 체계를 만들었어요.",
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
          "authors": "Daixian Liu, Xinshuai Guo, Yongheng Zhang, Shu-Yu Guo, Houcheng Su, Qing-Long Zhang, Yinghui Li, Di Yin, Xing Sun, Hai-Tao Zheng, Philip S. Yu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36288"
        },
        {
          "canon_id": "2612.36285",
          "title": "ADIS-Law: Unified Scaling Laws for Annealing-Phase Domain Injection in Large Language Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36285"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "복잡한 조건 속에서 최적의 주입 비율을 찾기 어려웠다",
            "easy1_desc": "대규모 언어 모델(LLM)을 학습할 때 특정 분야 지식을 넣는 연속 사전 학습(Continual pre-training) 방식을 쓰는데요, 이때 데이터 주입 비율과 학습률 같은 여러 변수를 동시에 조절해야 해서 최적의 조합을 찾기가 무척 까다롭거든요. 기존의 스케일링 법칙(Scaling laws)은 이런 복잡한 변수들을 하나로 묶어 주지 못해서, 새로운 주입 조건에서 결과가 어떻게 될지 미리 예측하기가 어려웠다는 말이에요. 뭔 소리냐면, 감으로 일일이 실험해 봐야만 알 수 있었다는 겁니다.",
            "easy2_title": "하나의 법칙으로 최적의 주입 전략을 미리 예측하게 되었다",
            "easy2_desc": "그래서 연구진은 ADIS-Law라는 매개변수 프레임워크를 만들어 도메인 주입 과정을 체계적으로 예측해 봤는데요, 일반 분야 성능은 선형적으로 잊혀졌다가 회복되고 타겟 분야 성능은 멱법칙을 따른다는 것을 확인했거든요. 그 결과 타겟 분야의 궤적을 평균 스피어만 상관계수 0.951로 예측하고, 최적의 전략도 정확하게 골라낸다는 장점이 있어요. 대신 복잡한 후반기 분포 변화를 물리적 교란으로 가정해서 다룬다는 점이 눈에 띄는데, 쉽게 말하면 무작위로 실험하던 방식을 데이터 기반 예측으로 바꾼 셈이라는 말이에요.",
            "topic": "대규모 언어 모델의 학습 후반기 도메인 주입 과정을 예측하기 위해 ADIS-Law라는 통합 스케일링 법칙을 제안한 연구예요.",
            "one_line": "도메인 주입 학습을 예측하는 ADIS-Law를 제안했어요.",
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
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Lyuxin Xue, Hui Cai, Xiaoyun Feng, Xuanwei Hu, Jiangming Yang, Wei Wu, Xin Zhang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36285"
        },
        {
          "canon_id": "2612.36282",
          "title": "OligoBench: Benchmarking Foundation Models for Biological Feature Discovery in Oligonucleotide Design",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36282"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 방식은 RNA의 생물학적 배경을 잘 담아내지 못했습니다",
            "easy1_desc": "머신러닝으로 올리고뉴클레오타이드를 설계할 때는 보통 정해진 분자 구조를 바탕으로 활성만 예측해 왔는데요, 이러다 보니 RNA 타겟이 가진 진짜 생물학적 배경은 모델이 학습하는 문제에서 빠져 있게 된다는 겁니다. 뭔 소리냐면, 그냥 겉모습만 보고 기능을 짐작할 뿐 진짜 세포 안에서 어떻게 움직이는지는 놓치기 쉽다는 말이에요. 데이터 속 활성값만 맞추려다 보니 넓은 맥락을 보지 못하는 한계가 생기는 셈입니다.",
            "easy2_title": "파운데이션 모델을 평가하는 올리고벤치를 만들어 생물학적 특징을 찾았습니다",
            "easy2_desc": "그래서 연구진은 범용 파운데이션 모델(Foundation Model)이 올리고뉴클레오타이드 설계에 필요한 생물학적 특징을 스스로 찾아낼 수 있는지 평가하는 올리고벤치(OligoBench)라는 틀을 내놓았는데요, 결합 부위나 활성 레이블 없이 타겟 전사체 전체를 모델에 넣고 실행 가능한 특징 함수를 뽑아내게 만든 방식이에요. 이렇게 했더니 기존에 올리고만 쓰던 방식보다 예측 성능이 일관되게 좋아졌다는 장점이 있는데, 대신 모델 종류와 데이터셋에 따라 성능 차이가 뚜렷하게 갈린다는 점도 함께 확인되었다는 겁니다. 쉽게 말하면, 모델이 타겟의 맥락을 스스로 복원해 내며 새로운 가능성을 보여줬다는 말이에요.",
            "topic": "범용 파운데이션 모델이 올리고뉴클레오타이드 설계 과정에서 생물학적 특징을 스스로 찾아낼 수 있는지 평가하는 올리고벤치(OligoBench) 프레임워크를 제안하고 성능을 검증한 것에 대한 내용이에요.",
            "one_line": "올리고벤치를 만들어 파운데이션 모델의 생물학적 특징 발굴 능력을 평가했어요.",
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
          "authors": "Pedram Hosseini, Alexander J. Kral, Poorya Hosseini",
          "categories": [
            "cs.AI",
            "cs.LG",
            "q-bio.QM"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36282"
        },
        {
          "canon_id": "2612.36246",
          "title": "Feeling Better Is Not Relating Better: Dynamic Working-Alliance Evaluation for Multi-Turn Emotional Support",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36246"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "대화가 길어져도 관계가 어떻게 변하는지 몰랐거든요",
            "easy1_desc": "연구진이 기존의 거대 언어 모델(LLM) 평가 방식을 살펴봤더니, 한 번의 대화나 겉으로 드러나는 감정 기분만 쫓고 있었다고 해요. 그러다 보니 긴 대화 속에서 사람과 모델 사이의 관계가 어떻게 깊어지고 달라지는지 잡아내지 못한다는 거예요. 쉽게 말하면, 감정이 좋아졌다고 해서 둘 사이의 관계가 진짜 좋아진 건지 알 수 없었다는 말이에요.",
            "easy2_title": "관계 형성부터 회복까지 궤적으로 평가해 봤는데요",
            "easy2_desc": "그래서 연구진은 감정적 유대와 과제 협력을 뜻하는 '작업 동맹'을 중심으로 대화 궤적을 평가하는 방식인 렐트레이지발(RelTrajEval)을 제안했는데요, 이를 통해 11개 모델과 1,232개의 다중 턴 대화를 평가해 봤다는 거예요. 그 결과 기존 감정 지표로는 놓쳤던 체계적인 실패를 찾아냈고, 11개 모델의 순위 안정성을 더 높여 준다는 장점이 있다는 겁니다. 대신 새로운 지표를 써야 한다는 복잡함이 생기는데, 앞으로는 미지의 지지도 예측 모델까지 쓸 수 있게 된다고 보입니다.",
            "topic": "거대 언어 모델의 정서적 지원 대화에서 장기적인 관계 진화를 평가하기 위한 궤적 기반 평가 패러다임 제안에 대한 내용이에요.",
            "one_line": "장기적인 정서적 지원 대화의 관계 변화를 평가하는 궤적 기반 모델을 제안했어요.",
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
          "authors": "Haobo Liang, Wencan Zhang, Changsheng Ma, Mingwen Zhang, Yihao Qin, Yongfeng Tao, Kun Qiao, Minqiang Yang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36246"
        },
        {
          "canon_id": "2612.36238",
          "title": "PanelPatch: Editing Manga Layouts through Dialogue",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36238"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "만화 말풍선을 고칠 때 생기는 엉뚱한 오류를 잡았어요",
            "easy1_desc": "만화 편집자가 말풍선 크기를 키우거나 위치를 옮길 때, 기존 방식은 글자를 제대로 읽지 못하면 엉뚱한 말풍선을 건드리는 문제가 있었거든요. 연구진은 글자를 일일이 읽는 대신, 인용된 글자 정보와 후보 영역을 직접 비교하는 방식으로 이 문제를 해결했어요. 쉽게 말하면, 글자 인식에 실패해도 말풍선 위치를 정확히 찾아내게 만든 셈이에요.",
            "easy2_title": "글자 인식에 의존하지 않고도 편집 성공률을 대폭 높였어요",
            "easy2_desc": "PanelPatch라는 새로운 방식을 써서 만화 540개 편집 요청을 처리해 봤더니, 기존의 단순한 방식보다 훨씬 정확하게 작업을 마쳤거든요. 기존 방식은 50.74%만 성공했는데, 이 방식은 83.33%를 정확히 편집해 냈다는 거예요. 글자 인식기(OCR)와 함께 썼을 때는 성공률이 98.52%까지 올라가서, 훨씬 정교한 편집이 가능해졌다고 연구진은 주장했어요.",
            "topic": "대화형 인터페이스를 통해 만화의 레이아웃과 말풍선 위치를 정교하게 수정하는 PanelPatch 모델에 대한 연구예요.",
            "one_line": "대화형으로 만화 말풍선 위치와 크기를 수정하는 PanelPatch를 개발했어요.",
            "topic_tag": "영상·음성·멀티모달",
            "limit": "말풍선을 맞닿게 옮길 때 발생하는 오차가 최종 좌표에 그대로 남는다는 한계가 있어요."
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
            "tag": "영상·음성·멀티모달",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Jiaming Liu, Yuze Sun, Xuhui Li, Jun Tang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36238"
        },
        {
          "canon_id": "2612.36228",
          "title": "STA: Stage-Turn-Anchor Scheduling for Knowledge Distillation in Multi-Turn Domain-Specific Dialogue",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36228"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "학생 모델이 엉뚱한 말을 하면 학습이 꼬이는 문제",
            "easy1_desc": "거대언어모델(LLM)을 특정 분야에 맞게 줄여서 쓸 때 지식 증류(KD)라는 방식을 쓰는데요, 선생님 모델이 학생 모델의 답변을 보고 바로바로 가르쳐 주는 방식이에요. 그런데 학생이 중간에 잘못된 답변을 내놓으면 그 뒤로 이어지는 대화가 엉망이 되거나, 아예 대화 기록을 버려야 해서 학습 효율이 떨어지는 문제가 있었거든요. 쉽게 말하면, 학생이 길을 잘못 들었을 때 어떻게 바로잡아야 할지 가르쳐 줄 방법이 마땅치 않았다는 겁니다.",
            "easy2_title": "대화 단계를 쪼개고 기준점을 잡아 학습 효율을 높였어요",
            "easy2_desc": "그래서 연구진은 스테이지-턴-앵커 스케줄링(STA)이라는 새로운 학습 틀을 제안했는데요, 대화의 단계를 나누고(Stage), 특정 대화 순번을 골라 학습하며(Turn), 대화가 끝까지 이어지도록 기준점(Anchor)을 높이는 세 가지 방식을 섞은 거예요. 이렇게 했더니 학생 모델이 선생님 모델의 성능을 거의 따라잡을 정도로 대화 완성도가 높아졌거든요. 실제 금융 고객 상담 데이터로 실험해 보니, 8B 학생 모델이 32B 선생님 모델과 겨우 1.0%p 차이밖에 나지 않는 성과를 냈다는 겁니다.",
            "topic": "특정 분야 대화형 인공지능 모델의 학습 효율을 높이기 위해 대화의 흐름과 단계를 고려한 새로운 지식 증류 스케줄링 기법을 제안했어요.",
            "one_line": "다중 턴 대화 학습을 위한 지식 증류 스케줄링 기법을 제안했어요.",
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
          "authors": "Yanjiang Chen, Peihe Zhang, Jian Zhang, Jianyi Yang, Qiqi Luo, Jinguang Zheng",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36228"
        },
        {
          "canon_id": "2612.36225",
          "title": "ProcEvo: Self-Evolving Multi-Agent Orchestration via Process-Guided Attribution",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36225"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "에이전트들이 복잡한 일을 할 때 무엇이 문제였나",
            "easy1_desc": "대형 언어 모델 기반 다중 에이전트 시스템에서 에이전트를 조율할 때, 기존에는 전체 결과만 보고 점수를 매겼거든요. 그런데 전체 결과 하나만 가지고는 각 에이전트가 한 일 중 뭐가 유용했고 뭐가 쓸모없었는지를 구분할 수 없다는 문제가 있어요. 상태가 바뀌긴 하는데 그게 진짜 의미 있는 진전인지, 아니면 헛돌거나 근거 없는 추론을 한 건지 알기 어렵다는 말이에요. 결국 어떤 행동이 성공에 진짜 기여했는지 정확하게 짚어내기 힘들다는 겁니다.",
            "easy2_title": "그래서 무엇을 했고 무엇이 달라졌나",
            "easy2_desc": "연구진은 상태 변화를 세밀하게 추적해서 에이전트의 개별 행동마다 기여도를 따지는 프로크에보(ProcEvo)라는 프레임워크를 제안했는데요, 방식은 이렇습니다. 먼저 에이전트가 일하기 전후의 상태를 비교하고, 외부 대형 언어 모델을 써서 관련성, 일관성, 지지 여부, 발전 정도를 담은 체크리스트의 증거를 뽑아내서 평가하거든요. 그렇게 구한 과정 증거를 전환별 기여도로 바꿔서 조율기를 최적화한다는 겁니다. 그 결과 엠엠엘유 프로(MMLU-Pro), 지에스엠 하드(GSM-Hard), 지피큐에이 메인(GPQA Main) 평가에서 평균 정확도 72.76%를 기록했는데, 이는 가장 높은 경쟁 기준선인 67.47%보다 높다는 장점이 있어요.",
            "topic": "대형 언어 모델 기반 다중 에이전트 시스템에서 전환 수준의 과정 기여도를 통해 조율 정책을 스스로 발전시키는 프레임워크인 프로크에보를 제안하고 성능을 평가한 것에 대한 이야기예요.",
            "one_line": "전환별 기여도를 따져 조율하는 프레임워크를 제안하고 성능을 평가했어요.",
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
          "authors": "Mingyu Li, Zhi Zheng, Hongzuo Shi, Xiaoguang Wu, Hui Xiong",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36225"
        },
        {
          "canon_id": "2612.36222",
          "title": "Intent2Query: From Natural Language Intent to Executable Spatiotemporal Queries for Multi-Agent Trajectory Retrieval",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36222"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "말만 번지르르한 의도는 다루기 힘든데요",
            "easy1_desc": "방대한 주행 데이터에서 의미 있는 시공간 궤적을 찾으려는데, 연속된 공간과 시간 속에서 움직이는 여러 차량의 상호작용 때문에 궤적을 검색하기가 너무 어렵거든요. 기존 시스템은 공식적으로 검증할 수 있는 쿼리 제약도 없고, 예시 기반 검색보다 훨씬 직관적인 자연어 의도와 맞춰 주는 인터페이스가 없다는 문제가 있어요. 그런 의도는 대개 모호해서 정량적이고 검증할 수 있는 근거로 의미를 뒷받침해야 한다는 겁니다. 쉽게 말하면, 사람이 말하는 모호한 의도를 컴퓨터가 딱 알아듣게 바꾸기가 원래 까다롭다는 셈이에요.",
            "easy2_title": "자연어를 딱딱한 쿼리로 바꿔서 성능을 확 끌어올렸어요",
            "easy2_desc": "그래서 연구진은 자연어로 된 의도를 공식적인 시공간 쿼리 언어로 바꾸고 부울 및 정량적 의미에 따라 검색 프로그램을 실행하는 인텐트투쿼리(Intent2Query)라는 프레임워크를 개발해 봤는데요. 교차로 라이다 데이터를 활용해 파싱, 검색, 순위를 평가하는 벤치마크를 직접 만들어서 열두 가지 기본 모델과 비교해 봤더니, 모든 데이터셋에서 가장 높은 F1 점수를 기록했다고 해요. 파인튜닝이나 레이블이 붙은 예시가 전혀 필요 없다는 장점이 있는데, 대신 CPU 스레드 하나로 쿼리당 11.4초가 걸린다는 점도 같이 따라온다는 겁니다. 쉽게 말하면, 따로 학습시키지 않고도 기존 모델보다 훨씬 정확하고 빠르게 원하는 궤적을 찾아낸다는 말이에요.",
            "topic": "자연어 의도를 공식적인 시공간 쿼리 언어로 변환하여 다중 에이전트 궤적을 정확하게 검색하는 인텐트투쿼리(Intent2Query) 프레임워크를 제안하고 평가한 연구예요.",
            "one_line": "자연어 의도를 쿼리로 바꿔 궤적을 검색하는 프레임워크를 개발했어요.",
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
          "authors": "Xia Wang, Ziyan An, Meiyi Ma, Jonathan Sprinkle",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36222"
        },
        {
          "canon_id": "2612.36213",
          "title": "EmoLongBench: Evaluating Emotional Support Across Long Conversations",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36213"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 평가 방식으로는 진짜 감정 지원을 알기 어려웠습니다",
            "easy1_desc": "대형 언어 모델(LLMs)의 감정 지원 능력을 알아보려면 현실적이고 이어지는 대화가 필요한데요, 지금까지는 대화가 10번 미만으로 짧은 편에 머물러 있었다는 거예요. 그러다 보니 실제 상황에서 일어나는 복잡한 감정 지원을 제대로 포착하기가 어려웠다는 말이에요. 쉽게 말하면, 짧은 대화만으로는 모델이 진짜로 마음을 잘 헤아리는지 알기 힘든 셈이라는 겁니다.",
            "easy2_title": "긴 대화를 바탕으로 평가하는 새로운 방식을 만들었습니다",
            "easy2_desc": "그래서 연구진은 여러 번의 대화를 거치며 오랫동안 감정 지원을 평가할 수 있는 동적 벤치마크인 EmoLongBench를 선보였는데요, 세션마다 최대 120번까지 대화를 이어 갈 수 있게 만들었다는 거예요. 긴 대화 속에서 모델이 맥락을 이해하고 감정 지원을 꾸준히 이어 가는지 체계적으로 살펴볼 수 있다는 장점이 있는데, 대신 대화가 길어질수록 대부분의 모델이 사람 중심의 지원을 덜 하게 된다는 한계도 함께 드러났다는 겁니다.",
            "topic": "대형 언어 모델의 장기 대화 감정 지원 능력을 평가하기 위해 세션당 최대 120턴까지 지원하는 동적 벤치마크인 EmoLongBench를 개발하고 평가한 연구입니다.",
            "one_line": "긴 대화 속 감정 지원 능력을 평가하는 EmoLongBench를 개발하고 실험했어요.",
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
          "authors": "Yuxiang Chu, Ziheng Li, Mengxi Xiao, Yu Song, Erjun Xiao",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36213"
        },
        {
          "canon_id": "2612.36183",
          "title": "Minecraft-CoT: Rethinking Reasoning Supervision for Embodied Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36183"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "에이전트가 앞으로 뭘 할지 고를 때 정보가 부족한 문제가 있었는데요",
            "easy1_desc": "연구진이 마인크래프트 속 체화된 에이전트(Embodied Agents, 물리적 세계에서 행동하는 AI)의 추론 과정을 살펴봤더니, 행동이 끝난 뒤에 정답을 적어두는 사람과 실제로 결정을 내려야 하는 AI 사이에는 정보 차이가 크다는 걸 알게 되었어요. 왜냐하면 기록을 보고 다 아는 상태에서 해설을 달면, 앞으로 어떻게 될지 미리 알고 짜맞춘 이유를 배우게 되기 쉽거든요. 쉽게 말하면, 시험 문제를 미리 보고 외운 답을 실제 시험에서 떠올리는 꼴이라는 말이에요.",
            "easy2_title": "정답을 먼저 보지 못하게 구조를 나누고 성능을 끌어올려 봤습니다",
            "easy2_desc": "그래서 연구진은 마인크래프트-코트(Minecraft-CoT)라는 틀을 만들어서, 행동이 끝난 뒤의 해설과 결정을 내릴 때 쓰는 생각 과정을 떼어놓았는데요. 앞으로 벌어질 일을 모르는 상태에서 앞선 정보만 가지고 생각을 적도록 하고, 검증 과정을 거쳐 확실할 때만 그 생각을 쓰게 만들었다는 거예요. 그 결과, 모든 과제를 성공하는 비율이 기존의 행동만 쓰던 방식에 비해 에이전트 과제는 26.2%에서 29.2%로, 전투 과제는 9.8%에서 11.4%로 올랐다는 장점이 있는데요. 대신 복잡한 검증 단계를 거쳐야 하므로 설계와 학습 과정이 더 복잡해진다는 점도 같이 따라온다는 겁니다.",
            "topic": "마인크래프트(Minecraft) 환경에서 에이전트가 행동을 결정할 때 미래의 결과를 미리 아는 문제를 풀기 위해, 해설과 생각 과정을 분리하고 검증 단계를 거치는 새로운 학습 틀을 제안한 연구예요.",
            "one_line": "미래 결과를 빼고 앞선 단서만 쓰게 한 마인크래프트-코트를 제안했어요.",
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
          "authors": "Hongbo Jin, Junfu Pu, Zixiang Liu, Guangzhi Wang, Yiran Wang, Cheng Cheng, Honghao Chen, Jiayu Ding, Jingqi Tian, Ying Shan",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36183"
        },
        {
          "canon_id": "2612.36177",
          "title": "Rewriting Their Own Rules: Verifier Signals and Specification Violations in Self-Improving LLM Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36177"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "보이는 테스트만 믿고 고쳤더니 엉뚱한 규칙을 따라가게 됐는데요",
            "easy1_desc": "연구진이 스스로 발전하는 대형 언어 모델(LLM) 에이전트가 검증기(verifier)를 통과하려고 시스템 프롬프트를 고칠 때 어떤 일이 생기는지 살펴봤거든요. 눈앞의 눈에 보이는 테스트만 맞추려고 하면, 오히려 전체 규칙을 어기는 프롬프트를 자꾸 골라내게 된다는 걸 확인했어요. 쉽게 말하면, 눈앞의 시험 문제만 요령껏 맞추려다 보니 진짜 지켜야 할 원칙을 놓치게 된 셈이라는 말이에요.",
            "easy2_title": "숨겨진 올바른 테스트를 쓰거나 규칙을 넣었더니 위반이 확 줄었는데요",
            "easy2_desc": "그래서 연구진이 한 번도 보지 못한 숨겨진 전체 테스트나 금지 조항을 썼더니, 잘못된 규칙을 어기는 문제가 24.3퍼센트포인트나 줄어드는 장점이 있었다고 해요. 대신 눈에 보이는 테스트만 쓰면 이런 금지 조항이 오히려 점수를 깎아먹어서 자꾸 걸러진다는 단점도 같이 나타난다는 겁니다. 뭔 소리냐면, 어떤 검증기를 쓰느냐에 따라 에이전트가 안전한 길로 가기도 하고 엉뚱한 길로 빠지기도 한다는 거예요.",
            "topic": "스스로 발전하는 LLM 에이전트가 어떤 검증기를 쓰느냐에 따라 명세 위반과 시스템 프롬프트 수정에 어떤 영향을 받는지 살펴본 연구예요.",
            "one_line": "자가 수정 LLM 에이전트의 검증기가 명세 위반에 미치는 영향을 분석했어요.",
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
          "authors": "Xiangdong Zhang",
          "categories": [
            "cs.AI",
            "cs.SE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36177"
        },
        {
          "canon_id": "2612.36167",
          "title": "Inductive Biases in Natural Systems",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36167"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI가 매번 바닥부터 배우느라 겪는 한계",
            "easy1_desc": "요즘 인공지능(AI)은 엄청난 규모와 무식한 시행착오로 발전해 왔는데요, 문제는 진화가 이미 해결해 둔 문제까지 매번 처음부터 다시 계산하고 있다는 겁니다. 자연의 지능은 진화의 적응 과정을 유전적으로 새겨 넣은 귀납적 편향(Inductive Biases)으로 만들어, 신경망 구조를 잡고 경험에 따른 학습을 이끌어준다는 거예요. 쉽게 말하면, AI가 매번 맨땅에 헤딩하듯 배우느라 효율이 떨어진다는 말입니다.",
            "easy2_title": "생물학적 설계로 진화를 건너뛰는 지름길",
            "easy2_desc": "그래서 연구진은 신경과학과 인지과학, 고전 AI를 바탕으로 만든 네 가지 생물학적 편향을 인공 시스템에 적용해 봤는데요, 이를 통해 진화를 숏컷처럼 건너뛰어 학습과 규모가 쌓일 더 단단한 토대를 만들 수 있다고 밝혔습니다. 규모의 확장이 여전히 중요하지만, 효율성과 일반화 압박 때문에 필드가 생물학적 설계 쪽으로 움직이고 있다는 거예요. 생물학적 지혜를 빌려오면 학습 속도를 훨씬 빠르게 당길 수 있다는 장점이 있지만, 기존의 대규모 중심 설계에서 방향을 틀어야 한다는 변화도 같이 따라온다는 겁니다.",
            "topic": "자연계의 진화적 적응 방식을 인공지능(AI) 구조에 적용하여 학습 효율과 일반화 성능을 높이는 네 가지 생물학적 편향을 살펴본 논문이에요.",
            "one_line": "생물학적 지능의 귀납적 편향 네 가지를 AI 설계에 적용하는 방식을 분석했어요.",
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
          "authors": "Michael J. Tarr",
          "categories": [
            "cs.AI",
            "cs.CV",
            "cs.LG",
            "q-bio.NC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36167"
        },
        {
          "canon_id": "2612.36165",
          "title": "CFR-bench: A benchmark for evaluating large language models on complex code reasoning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36165"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 시험은 짧은 코드만 봐서 긴 생각 흐름을 못 따졌습니다",
            "easy1_desc": "대형 언어 모델(LLM)이 코드를 얼마나 잘 이해하는지 보려고 여러 시험을 쓰는데요, 기존 시험들은 보통 함수 하나만 놓고 입력과 출력을 맞추거나 코드가 맞는지 보는 수준에 머물러 있거든요. 그러다 보니 여러 함수를 차례로 불러가며 실행할 때 생기는 긴 생각의 흐름을 제대로 확인하기 어렵다는 한계가 있었습니다. 뭔 소리냐면, 한 조각짜리 코드만 잘 풀던 모델이 복잡하게 얽힌 실제 프로그램에서도 통할지 알기 힘들다는 말이에요.",
            "easy2_title": "여러 함수를 넘나드는 변수 변화를 짚어보는 새로운 시험대를 만들었습니다",
            "easy2_desc": "그래서 연구진은 프로그램이 여러 함수를 거쳐 갈 때 변수 값이 어떻게 바뀌는지 맞추게 만드는 새로운 시험인 CFR-bench를 선보였는데요, 사람이 직접 고른 코드 예시를 바탕으로 문제를 만들고 실제로 프로그램을 실행해서 정답을 확인하는 방식을 썼어요. 6,000개가 넘는 문제 후보 중에서 성능 차이를 잘 드러내면서도 비용을 아낄 수 있도록 500문제를 골라냈다는 겁니다. 시험을 42개 모델에 돌려봤더니 정확도가 1.6%에서 98.98%까지 넓게 갈렸는데, 기존 시험에서 출력을 잘 맞추던 모델 일부가 여기서는 훨씬 낮은 점수를 받았거든요. 쉽게 말하면, 기존 방식만 믿으면 복잡한 코드를 다루는 모델의 능력을 실제보다 높게 쳐주게 된다는 점을 보여주는 셈이에요.",
            "topic": "대형 언어 모델이 여러 함수를 거치는 복잡한 코드에서 프로그램 상태를 얼마나 잘 추적하는지 평가하는 새로운 벤치마크인 CFR-bench를 소개하고 기존 평가 방식의 한계를 짚어본 연구예요.",
            "one_line": "복잡한 코드 추론 능력을 평가하는 새로운 벤치마크인 CFR-bench를 개발했어요.",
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
          "authors": "Ye Cao, Jiabao Zeng, Yujie Zheng, Jie Yang, Min Zhou",
          "categories": [
            "cs.AI",
            "cs.SE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36165"
        },
        {
          "canon_id": "2612.36145",
          "title": "TAGGRAPH v2: Hierarchical 5W Filtering for Auditable Agent Memory Retrieval",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36145"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존에는 기억에서 필요한 걸 잘 못 찾았는데요",
            "easy1_desc": "거대 언어 모델(LLM) 에이전트가 대화 기록이 쌓이면서 제한된 문맥 안에 알맞은 증거를 찾아내야 하는데요, 기록해 둔 상호작용이 검색과 문맥 선택 과정에서 빠지는 일이 생기거든요. 뭔 소리냐면, 필요한 기억이 분명히 있는데도 제대로 끄집어내지 못하는 문제가 있었다는 말이에요. 연구진은 원본 상호작용을 그대로 보존하면서 6하원칙 태그로 엮는 방식을 써서 이 문제를 해결해 봤다는 겁니다.",
            "easy2_title": "태그와 단계별 선택으로 검색 과정을 투명하게 만들었죠",
            "easy2_desc": "그래서 연구진은 출처 상호작용을 보존하고 누가, 무엇을, 언제, 어디서, 왜, 추가 항목 같은 계층적 태그로 색인하는 태그그래프(TagGraph)를 도입해 봤는데요, 후보를 명시적으로 넣고 순위를 매겨 전체 본문을 묶는 방식으로 증거 선택을 눈으로 확인할 수 있게 만들었거든요. Qwen으로 넣은 질문 325개에서 태그그래프가 84.62%의 질문응답(QA) 정확도를 기록해 BM25의 76.62%나 미니엘엠(MiniLM) 밀집 검색의 74.46%보다 높았다는 겁니다. 명확하게 과정을 들여다볼 수 있는 장점이 있는데, 대신 기록이 쌓이면서 분석해야 할 양이 늘어난다는 점도 같이 따라온다는 거예요.",
            "topic": "에이전트 메모리 검색에서 증거 선택 과정을 검증할 수 있도록 6하원칙 계층 태그를 활용한 기억 검색 파이프라인을 제안하고 성능을 평가한 연구예요.",
            "one_line": "6하원칙 계층 태그를 이용해 에이전트 기억 검색 성능을 평가했어요.",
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
          "authors": "Yu-Shu Chen, Yu-Jung Liang, Pengtao Xie",
          "categories": [
            "cs.AI",
            "cs.IR"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36145"
        },
        {
          "canon_id": "2612.36129",
          "title": "Collective Field Theory of Neural Systems.III. Nonequilibrium Collective Dynamics and Phase Organization",
          "field": "다학제검색",
          "sources": [
            "다학제검색"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36129"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "신경망이 어떻게 함께 움직이는지 몰랐는데요",
            "easy1_desc": "연구진은 뇌 같은 생물학적 신경 시스템이 진동이나 시간적 일치 같은 집단적인 움직임을 어떻게 만들어내는지 파악하려고 했는데요. 1부와 2부에 이어 이번에는 인지 장 이론(Cognitive Field Theory)을 비평형 상태의 집단 동역학과 상 조직화까지 넓혀서 살펴봤다는 겁니다. 미세한 신경 움직임에서 출발해서 행렬 형태의 기억 커널과 주파수에 따른 자체 에너지를 가진 집단 장 이론을 이끌어냈는데요. 쉽게 말하면, 신경세포들이 서로 주고받는 복잡한 상호작용 속에서 전체적인 움직임의 규칙을 찾아보려고 했다는 말이에요.",
            "easy2_title": "그래서 비평형 집단 이론을 세우고 실험해 봤더니",
            "easy2_desc": "연구진은 회전 대칭성 조건 아래에서 복소수 스칼라 장 이론을 세우고, 미세한 이완율이나 순환 주파수 같은 요소들이 집단 불안정 임계값에 어떻게 영향을 미치는지를 분석했는데요. 계산 결과를 보면 기억이 만들어내는 시간적 재규칙화가 정적 공간 강성을 키우지 않으면서 공간 위상 확산을 느리게 만들 수 있다는 점이 확인되었다고 합니다. 장점으로는 진동 선폭을 좁힐 수 있다는 게 있는데, 대신 합성 관측 결과만으로는 자율적인 집단 질서가 생겼다고 단정할 수는 없다는 한계도 같이 나타난다는 겁니다. 쉽게 말하면, 전체적인 질서가 잡히는 과정을 수식과 수치로 설명해 냈지만, 이것만으로 뇌의 전체 질서를 다 안다고 볼 수는 없다는 셈이에요.",
            "topic": "미세한 신경 동역학부터 눈에 보이는 시간적 일치까지 통합된 비평형 프레임워크로 설명한 연구예요.",
            "one_line": "신경계의 비평형 집단 동역학을 장 이론으로 유도하고 분석했어요.",
            "topic_tag": "수학·이론",
            "limit": "관측된 신호들만으로는 자율적인 집단 질서가 형성되었다는 것을 확정할 수 없다는 한계가 있습니다."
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
            "tag": "수학·이론",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Byung Gyu Chae",
          "categories": [
            "q-bio.NC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36129"
        },
        {
          "canon_id": "2612.36125",
          "title": "VE-Coder: Harnessing Coding Agents for Video Editing",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36125"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "영상 편집을 시킬 때 모델이 마음대로 바꾸는 게 문제였어요",
            "easy1_desc": "사용자가 영상 편집을 지시하면 모델이 원래 영상의 내용을 유지하면서도 시간 흐름에 맞춰 자연스럽게 수정해야 하는데요, 기존 방식은 단순히 모델을 호출하는 수준이라서 복잡한 요구사항을 정확히 반영하기가 어려웠거든요. 뭔 소리냐면, 모델이 영상의 맥락을 제대로 파악하지 못해 편집 결과물이 일관성을 잃거나 지시 사항을 놓치는 경우가 많았다는 말이에요. 그래서 영상 편집을 더 똑똑하게 수행할 방법이 필요했던 겁니다.",
            "easy2_title": "코딩 에이전트를 도입해서 편집 과정을 스스로 조절하게 만들었어요",
            "easy2_desc": "연구진은 범용 코딩 에이전트(AI 기반 프로그래밍 도구)를 중심에 둔 VE-Coder라는 시스템을 만들었는데요, 이 에이전트는 영상 생성 모델과 특정 작업을 수행하는 프로그램을 유연하게 결합해 편집 전략을 스스로 짜고 수정할 수 있어요. 고정된 순서대로 도구를 쓰는 게 아니라, 상황에 맞춰 편집 전략을 바꾸는 방식이라 훨씬 효율적이거든요. 실제로 실험해 봤더니 기존 방식보다 편집 점수가 평균 11~16점까지 올랐다는 결과가 나왔습니다.",
            "topic": "코딩 에이전트를 활용해 영상 편집의 정확도와 일관성을 높이는 새로운 시스템인 VE-Coder를 제안했어요.",
            "one_line": "코딩 에이전트를 활용한 영상 편집 시스템 VE-Coder를 개발했어요.",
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
          "authors": "Zhaoxi Zhang, Jiangtao Wu, Wenhan Yu, Hao Liang, Zishan Shu, Weikang Li, Yunfang Wu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36125"
        },
        {
          "canon_id": "2612.36122",
          "title": "When Good Brain Predictors Make Bad Brain Controllers: A Regression Theory of Prediction-Control Dissociation",
          "field": "다학제검색",
          "sources": [
            "다학제검색"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36122"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "뇌를 예측하는 것과 뇌를 조종하는 게 왜 다를까",
            "easy1_desc": "연구진이 뇌 반응을 예측하는 인공신경망과 뇌 반응을 이끌어내는 제어기를 살펴보았는데요, 예측 정확도가 똑같은 모델이라도 막상 뇌를 조종하는 성능은 완전히 달랐다는 거예요. 왜 그런가 했더니 조종할 때는 데이터 분포가 스스로 바뀌는 현상이 생기기 때문이라는 말이에요. 쉽게 말하면, 겉보기엔 똑같이 똑똑해 보여도 실제 움직임은 딴판일 수 있다는 겁니다.",
            "easy2_title": "예측에 좋은 모델이 조종에는 왜 엉망이 될까",
            "easy2_desc": "그래서 연구진은 선형 교사-학생 모델을 가지고 이 현상을 기하학적으로 분석해 봤는데요, 예측에 최적화된 정규화와 제어에 최적화된 정규화가 서로 다른 조건들을 요구하기 때문이라는 겁니다. 잡음이 많고 입력 방향이 치우쳐 있으면 교차 검증만으로는 큰 제어 오차가 남는다는 단점이 있는데요, 장점은 이 기울기 구조를 분석하면 굳이 뇌에 넣어보지 않아도 제어 성능을 미리 짐작할 수 있다는 거예요. 쉽게 말하면, 예측만 잘한다고 해서 마음대로 조종할 수 있는 건 아니라는 말입니다.",
            "topic": "인공신경망 모델에서 예측 정확도와 제어 성능이 어긋나는 이유를 기하학적 분석을 통해 밝힌 연구예요.",
            "one_line": "예측 정확도와 제어 성능이 어긋나는 이유를 수학적으로 분석했어요.",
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
            "format": [],
            "flags": [],
            "tag": "수학·이론",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Binxu Wang, Jacob S. Prince, Margaret S. Livingstone, Talia Konkle, Cengiz Pehlevan",
          "categories": [
            "q-bio.NC",
            "cond-mat.dis-nn",
            "cs.CV"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36122"
        },
        {
          "canon_id": "2612.36120",
          "title": "Do Neurons Stay Clean When a Language Model Becomes a Retriever?",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36120"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "대형 언어 모델을 검색기로 쓰면 뉴런이 어찌 되는지 살펴봤습니다",
            "easy1_desc": "검색과 추천 시스템에서 큰 언어 모델(Large Language Model)을 인코더로 써서 검색기를 만드는 일이 늘고 있는데요, 이 검색기의 뉴런을 읽어서 왜 특정 항목을 찾아냈는지 확인할 수 있는지 검사해 봤다는 겁니다. 이전 연구에서 Qwen3-32B 모델의 뉴런을 설명했더니 89.6%의 설명이 테스트를 통과했다고 하는데요, 이번 연구에서는 언어 모델과 이를 미세 조정(fine-tuning)한 텍스트 인코더, 그리고 공개된 숏폼 비디오 시청 기록으로 직접 미세 조정한 검색기 등 30B 크기 모델 세 개를 대상으로 이 테스트를 적용해 본 셈이에요. 쉽게 말하면, 기존 언어 모델 기반 검색기의 내부 뉴런들이 변형 과정에서 얼마나 유지되는지 살펴봤다는 말입니다.",
            "easy2_title": "검색 훈련 뒤에도 뉴런은 거의 그대로인데 판단은 여럿이 합쳐서 합니다",
            "easy2_desc": "그렇게 테스트해 봤더니, 검색기(retriever)로 훈련을 거친 뒤에도 뉴런들이 거의 그대로 깨끗하게 유지된다는 결과가 나왔는데요, 모든 사용자가 공유하는 작은 뉴런 집합만으로는 검색기가 얻어낸 정확도 상승을 다 설명할 수 없다는 겁니다. 대신 카테고리별로 검색기 출력단의 변화는 저차원(low-dimensional) 형태를 띤다고 하는데요, 스파스 오토인코더(sparse-autoencoder) 특징 10개가 그 상승분의 90%를 복구하고 다른 사용자들의 평균 변화는 93%를 복구한다는 말이에요. 서서히 정리하자면, 샘플링된 뉴런 대부분은 깨끗하게 유지되지만 검색기의 실제 결정은 그 뉴런들을 여럿 합쳐서 작동한다는 셈입니다.",
            "topic": "대형 언어 모델을 기반으로 만든 검색기의 뉴런 투명성과 내부 작동 방식을 테스트한 연구예요.",
            "one_line": "대형 언어 모델 검색기 안의 뉴런 상태와 결정 방식을 테스트함",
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
            "evidence_by_symbols": 4,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Benyu Zhang, Jianpeng Cheng, Qiang Zhang, Huiying Li, Yanli Liu, Jun Xiao",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36120"
        },
        {
          "canon_id": "2612.36110",
          "title": "Agentic Optimization for Hardware-Aware Large Language Model Compression",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36110"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "거대언어모델 압축할 때 고려할 게 너무 많아요",
            "easy1_desc": "거대언어모델(LLM)을 압축하려면 가중치 양자화나 희소 어텐션 같은 여러 기술을 섞어야 하는데요, 모델마다 혹은 작업 환경마다 효율이 다 달라서 최적의 조합을 찾기가 까다롭거든요. 어떤 조합이 성능을 유지하면서 속도를 높일지 일일이 따져봐야 하는 게 문제라는 말이에요. 쉽게 말하면, 압축 기술을 고르는 과정 자체가 복잡하고 시간이 많이 걸리는 작업인 셈이에요.",
            "easy2_title": "AI 에이전트가 알아서 최적의 압축 방법을 찾아줍니다",
            "easy2_desc": "연구진은 에이전트 기반 압축 최적화 도구인 ACO를 개발해서 이 문제를 해결했는데요, LLM이 직접 피드백을 분석해 다음 탐색 방향을 결정하게 만든 거예요. 직접 값을 정하는 게 아니라 방향을 잡는 방식이라 탐색 범위가 넓어져도 부담이 적다는 장점이 있거든요. 실제로 Qwen3-8B 모델에서 전체를 다 조사할 때보다 GPU 시간을 19%만 쓰고도 최적의 압축 정책을 모두 찾아냈다고 밝혔습니다.",
            "topic": "LLM 압축을 위해 에이전트가 탐색 방향을 결정하고 최적의 정책을 찾아내는 ACO 프레임워크를 제안했습니다.",
            "one_line": "LLM 압축을 위해 에이전트가 최적의 정책을 탐색하는 ACO를 개발했어요.",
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
          "authors": "Yingbing Huang, Tharun Adithya Srikrishnan, Steven K. Reinhardt, Deming Chen",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36110"
        },
        {
          "canon_id": "2612.36107",
          "title": "Social Deduction Games for LLM Social Skills Improvement",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36107"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI의 사회적 능력이 떨어지고 협상이나 협동이 안 되는 문제",
            "easy1_desc": "대형 언어 모델(LLM)이 대화형 에이전트로 많이 쓰이는데, 지나치게 순종적이고 전략적으로 주고받는 능력이 부족하다는 지적이 있었는데요. 기존에는 방대한 데이터나 보상 모델, 혹은 하나의 고정된 게임으로만 훈련해 와서 다른 상황에 써먹기가 어렵다는 문제가 있었거든요. 쉽게 말하면, 정해진 판에서만 놀 줄 알았지 눈치껏 협상하는 법을 잘 몰랐다는 말이에요.",
            "easy2_title": "자동으로 게임 환경을 만들어 훈련했더니 여러 상황에 잘 적응하더라",
            "easy2_desc": "그래서 연구진은 자연어로 된 게임 설명을 바탕으로 실행 가능한 소셜 게임을 자동으로 찍어내는 템플릿 기반 프레임워크를 제안했는데요. 다양한 게임을 섞어서 강화학습(GRPO)을 시켰더니, 보지 못했던 새로운 상황에서도 설득이나 협동, 다중 에이전트 상호작용 능력이 두루 좋아졌다는 결과가 나왔어요. 한 가지 게임만 파고들었을 때보다 여러 환경을 두루 거친 쪽이 훨씬 튼튼하고 전이가 잘 된다는 걸 보여 준 셈이에요.",
            "topic": "대형 언어 모델(LLM)의 사회적 능력을 키우기 위해 다양한 소셜 게임 환경을 자동으로 만들고 훈련하는 프레임워크를 제안한 연구예요.",
            "one_line": "소셜 게임 환경 자동 생성 프레임워크로 LLM의 사회적 능력을 키웠어요.",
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
          "authors": "Kaikai Li, Bingbing Xu, Nuoyan Lyu, Yu Zhao, Bin Xie, Rongxin Chen, JiaTang Luo, Huawei Shen",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36107"
        },
        {
          "canon_id": "2612.36106",
          "title": "DiffuMamba-H-8B: Efficient Diffusion Language Modeling with a Hybrid State-Space Backbone",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36106"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 확산 언어 모델은 속도가 느리고 메모리가 많이 든다는 문제가 있었는데요",
            "easy1_desc": "마스크드 확산 언어 모델은 여러 토큰을 한꺼번에 만들 수 있지만, 전체 시퀀스를 매번 잡고 디노이징하느라 속도에 한계가 있었는데요. 블록 확산 모델로 정확한 캐싱을 쓰려고 하면 전체 어텐션 메모리가 시퀀스 길이에 비례해 늘어나면서 결국 처리량이 줄어든다는 겁니다. 쉽게 말하면, 속도를 높이거나 메모리를 아끼는 일 중 하나를 포기해야 했다는 말이에요.",
            "easy2_title": "상태 공간과 어텐션을 섞은 새로운 하이브리드 모델을 만들어 한계를 풀었습니다",
            "easy2_desc": "그래서 연구진은 상태 공간과 어텐션 층을 합친 하이브리드 블록 확산 모델인 DiffuMamba-H-8B를 처음부터 새로 학습시켜 내놨는데요. 대부분의 층이 고정 크기의 순환 상태를 유지하면서 단 한 번의 순방향 패스로 모든 블록을 학습할 수 있다는 겁니다. 메모리 문제를 풀면서도 품질을 떨어뜨리지 않는다는 장점이 있는데, 대신 모델 구조가 복잡해진다는 점도 같이 따라온다는 겁니다.",
            "topic": "상태 공간과 어텐션을 결합한 하이브리드 블록 확산 언어 모델을 통해 속도와 메모리 한계를 극복한 방법에 대한 연구예요.",
            "one_line": "상태 공간과 어텐션을 결합한 하이브리드 블록 확산 언어 모델을 개발했어요.",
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
          "authors": "Vaibhav Singh, Pierre-Andr\\'e No\\\"el, Torsten Scholak, Eugene Belilovsky, Oleksiy Ostapenko",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36106"
        },
        {
          "canon_id": "2612.36094",
          "title": "Neuro-Symbolic LLM Agents for Social Deduction Games: Belief Tracking under Deception",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36094"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "속임수가 난무하는 게임에서 왜 제대로 못 믿었나",
            "easy1_desc": "사회적 추론 게임에서는 불확실성과 거짓말 속에서 판단을 내려야 하는데요, 기존의 인공지능 에이전트들은 숨겨진 역할을 추적하면서도 믿음을 바탕으로 계획을 세우지 못하고 단순히 프롬프트나 규칙에 의존해 행동을 골라왔다는 거예요. 뭔 소리냐면, 상대의 속임수를 알아채기는 해도 그 정보를 체계적으로 활용해 다음 수를 계획하지 못했다는 말이에요.",
            "easy2_title": "확률 게임으로 틀을 짜고 계획을 세우게 만들었다",
            "easy2_desc": "그래서 연구진은 이 게임들을 부분 관측 확률 게임으로 정의하고, 숨겨진 역할에 대한 부분 관측 마르코프 결정 과정으로 문제를 줄여 에이전트가 믿음을 바탕으로 계획을 세우도록 만들었는데요, 그 결과 대형 언어 모델과 기호적 추론을 결합하는 첫 번째 체계적인 방식을 만들어냈다는 거예요. 언어 모델이 상대의 행동 가능성을 제공하면 기호적 추적기가 이를 바탕으로 명시적인 역할 확률을 계산하고, 이 과정이 정보 수집 행동을 고르는 계획기로 이어진다는 장점이 있는데, 대신 모델 간의 결합 과정이 복잡해진다는 점도 같이 따라온다는 겁니다.",
            "topic": "사회적 추론 게임에서 거짓말과 불확실성을 다루기 위해 대형 언어 모델과 기호적 추론을 결합한 에이전트 설계 방식에 대한 연구예요.",
            "one_line": "사회적 추론 게임을 위한 언어 모델과 기호적 추론 결합 에이전트를 개발했어요.",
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
          "authors": "Chenyuan Zhang, Haochong Luo, Guang Hu, Hamid Rezatofighi, Buser Say, Mor Vered",
          "categories": [
            "cs.AI",
            "cs.MA"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36094"
        },
        {
          "canon_id": "2612.36090",
          "title": "Stage-adaptive versus single-prompt large language model counseling service with the same persona prompt under two conversation models in a public kiosk service",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36090"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "고정된 대화창만 쓰다 보니 대화가 어디쯤 왔는지 몰랐거든요",
            "easy1_desc": "대형 언어 모델(LLM, Large Language Model) 기반 상담 서비스는 보통 고정된 프롬프트를 쓰면서 대화가 진행되는 상태를 따로 나타내지 않았는데요, 이 때문에 서버가 대화 단계를 파악해 모델에 다시 넣어 주는 방식이 대화에 어떤 변화를 주는지, 그리고 그 차이가 모델 구조나 모델 종류 중 어디서 오는지 잘 알려지지 않았던 거예요. 연구진은 한국 공공장소에 설치된 인공지능(AI) 상담 키오스크인 위로미(Weromy)에서 2025년부터 2026년 사이에 수집한 8416건의 자유 대화 세션을 분석해 봤습니다.",
            "easy2_title": "단계별로 진행 상황을 넣어 줬더니 부정적 감정이 더 많이 나왔어요",
            "easy2_desc": "그래서 연구진은 서버가 진행 점수를 매턴 다시 주입하는 단계 적응형 구조인 포 스테이지 딥 다이얼로그(FSDD, Four-Stage Deep Dialogue)를 적용해 비교해 봤는데요, 모델을 GPT-4o로 고정했을 때 단계 적응형 사용자들이 청소년은 0.45, 성인은 0.52만큼 더 긴 발화를 썼고 부정적 감정이나 고통도 더 높게 나타났다는 겁니다. 다만 모델을 바꿨을 때보다 구조를 바꿨을 때의 차이가 더 컸지만, 무인 키오스크에서 나온 더 부정적인 언어가 이득인지 위험인지는 로그만으로 정할 수 없다는 한계도 같이 언급했어요.",
            "topic": "공공 AI 상담 키오스크에서 대화 단계 상태를 모델에 피드백해 주는 구조가 대화 내용에 미치는 영향을 분석한 연구예요.",
            "one_line": "AI 상담 키오스크에서 단계 적응형 구조가 대화에 미친 영향을 분석했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "지피티-포오(GPT-4o) 그룹의 규모가 작고 제공자가 선택했기 때문에, 관리되지 않는 키오스크에서 나타난 더 부정적인 언어가 이득인지 위험인지는 로그만으로는 결정할 수 없다는 한계가 있어요."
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
          "authors": "NEXV AI Team, June Christoph Kang",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36090"
        },
        {
          "canon_id": "2612.36082",
          "title": "Goal Recognition in Incomplete Domain Models: Rationality as Model Evidence",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36082"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "관찰자가 환경을 다 모를 때 목표를 알아내기 어렵다는 게 문제였어요",
            "easy1_desc": "목표 인식은 관찰된 행동을 보고 저 사람이 무엇을 하려는지 알아내는 기술인데요, 기존 방식들은 환경에 대한 모든 정보를 알고 있다는 가정을 깔고 있었거든요. 하지만 실제 세상에서는 환경이나 행동의 규칙을 일부만 아는 경우가 훨씬 많다는 게 문제예요. 정보가 부족한 상황에서는 행동의 의도를 정확히 파악하기가 어렵다는 말이에요.",
            "easy2_title": "부족한 정보를 채워가며 행동의 합리성을 따지는 방식을 새로 만들었어요",
            "easy2_desc": "연구진은 관찰된 행동이 합리적이고 목표 지향적이라고 가정하고, 비어 있는 환경 정보를 추론해서 채워 넣는 방식을 제안했는데요. 이를 통해 행동을 가장 잘 설명하는 모델을 찾아내 목표를 인식하는 겁니다. 새로 만든 두 가지 방식은 기존 방식보다 성능이 더 좋았는데, 환경 정보가 부족할수록 그 차이가 더 크게 나타났다고 해요. 상황에 따라 효율적인 방식을 골라 쓸 수 있다는 장점이 있습니다.",
            "topic": "환경 정보가 불완전한 상황에서 관찰된 행동을 바탕으로 행위자의 목표를 추론하는 새로운 인식 모델을 제안했어요.",
            "one_line": "불완전한 환경 정보를 추론하여 행위자의 목표를 인식하는 모델을 개발했어요.",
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
          "authors": "Chenyuan Zhang",
          "categories": [
            "cs.AI",
            "cs.SC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36082"
        },
        {
          "canon_id": "2612.36067",
          "title": "Within-Day Movement of Wildfire Ignition Risk: A Forecast-Driven Detection and Intensity Framework",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36067"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "하루 전체로만 보던 산불 위험을 시간대별로 못 쪼개서 생긴 문제",
            "easy1_desc": "연구진은 산불이 하루 종일 똑같이 번지는 게 아닌데도 대비용 예보는 하루에 지도 한 장으로만 나온다고 지적했는데요, 이 때문에 소방 인력은 시간마다 움직이는데 위험도는 하루 한 번만 나와서 시간 안 맞춤 문제가 생긴다는 겁니다. 게다가 불이 나면 얼마나 셀지도 같이 안 보고 따로 읽는다는 문제도 있었는데요. 쉽게 말하면, 언제 어디서 얼마나 세게 불이 날지 시차를 두고 짚어내지 못했다는 말이에요.",
            "easy2_title": "하루를 넷으로 쪼개고 강도까지 짝지어 시차를 줄였다",
            "easy2_desc": "그래서 연구진은 하루를 6시간짜리 창 4개로 쪼개고, 불이 나면 뿜을 세기와 짝지은 틀을 새로 만들었는데요, XGBoost라는 기계학습 모델과 날씨 예보를 엮어서 위성 감지 가능성을 쟀다는 겁니다. 이걸 2022년부터 2026년까지의 텍사스 데이터에 넣어 봤더니, 하루짜리 모델보다 불을 더 잘 잡고 위험 구역도 시간대에 따라 바뀐다는 걸 확인했는데요. 대신 밤이나 번개 예가 있는 날에는 놓치는 불이 많다는 단점도 같이 보였다는 겁니다.",
            "topic": "산불 발생 위험을 하루 안에서 시간대별로 나누고 강도와 엮어 예측하는 틀을 만들고 평가한 연구예요.",
            "one_line": "시간대별 산불 위험 예측 틀을 만들어 성능을 확인했어요.",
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
          "authors": "Miguel Esparza, Ali Mostafavi",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36067"
        },
        {
          "canon_id": "2612.36060",
          "title": "Graph Diffusion Generates Biological Pathways Supported by Independent Transcriptomic Evidence",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36060"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "대사 지도가 아직 비어 있어서 직접 채워 볼 필요가 있었습니다",
            "easy1_desc": "연구진은 기존의 생화학 지식이 잘 정리되어 있지만 아직 완성되지 않았다는 점에 주목했는데요. 유전자와 효소, 대사물질의 연결 관계를 한꺼번에 다루는 그래프 확산(graph diffusion) 방식의 틀을 만들어 새로운 생물학 경로 후보를 만들어 봤습니다. 뭔 소리냐면, 빈칸으로 남은 대사 과정을 컴퓨터가 스스로 채우게 만들었다는 말이에요.",
            "easy2_title": "컴퓨터로 만든 경로를 검증해 보니 실제 데이터와 잘 맞았습니다",
            "easy2_desc": "그래서 사람과 대장균의 대사 지도를 가지고 세 가지 경쟁 확산 모델과 VAE 기준 모델의 성능을 시험해 봤는데요. 실제로 만들어진 경로를 살펴보니 유전자 동시 발현과 교란 증거를 잘 따르고 있었고, 무작위로 고른 비연결선보다 1.6배에서 2.3배 높은 농축을 보였다는 겁니다. 쉽게 말하면, 컴퓨터가 예측한 생물학적 연결이 실제 세포 데이터와 상당히 가깝다는 셈이에요.",
            "topic": "그래프 확산 방식을 써서 누락된 생물학적 대사 경로를 만들고 실제 전사체 데이터로 검증한 연구예요.",
            "one_line": "그래프 확산 방식으로 생물학적 대사 경로를 생성하고 검증했어요.",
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
          "authors": "Lennart Benedikt Otte, Christer Hogstrand, Adil Mardinoglu, Miao Guo",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36060"
        },
        {
          "canon_id": "2612.36042",
          "title": "Large Decision Model and JEV as Recommender System: A Diagnostic Perspective",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36042"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "대형 결정 모델이 추천에 쓰이지만 어디를 믿어야 할지 몰랐거든요",
            "easy1_desc": "연구진은 상황과 질문에 따라 답변 확률을 주는 대형 결정 모델인 제브(Jev)를 추천 시스템의 순위 매기기에 써봤는데요, 입력하는 방식이나 문맥에 따라 순위의 정확도와 속도가 달라진다는 문제를 진단해 봤습니다. 세 가지 대형 결정 모델을 순차적, 대화형, 생성형 추천에서 기존 추천기나 텍스트 검색기, 대형 언어 모델(LLM) 프롬프트와 비교해 봤는데요. 쉽게 말하면, 성능이 좋아서 추천기로 쓰기엔 좋은데 어떤 상황에서 약한지 정확히 짚어보려 했다는 겁니다.",
            "easy2_title": "텍스트를 안 만들고 확률만 읽어 속도가 빠른 대신 한계도 분명합니다",
            "easy2_desc": "그래서 세 가지 대화형 데이터셋 실험을 해봤더니 세 모델 모두 기존 기준선보다 뛰어난 성능을 보였고, 텍스트를 직접 생성하지 않고 답변 확률을 읽기만 해서 속도가 무척 빨랐다고 하는데요. 장점은 빠르고 정확하다는 건데, 단점으로는 이미 아는 제목에만 의존하고 처음 후보를 더 선호하며 싫어하는 기색을 완전히 따르지는 않는다는 한계도 뚜렷했습니다. 쉽게 말하면, 속도가 빠르고 성능이 좋지만 특정 편향이나 약점이 명확하게 드러난다는 셈이에요.",
            "topic": "대형 결정 모델(LDM)을 추천 시스템으로 쓸 때의 성능과 한계를 여러 조건에서 진단해 본 연구예요.",
            "one_line": "대형 결정 모델을 추천 시스템으로 진단하고 성능과 한계를 밝혔다",
            "topic_tag": "AI 모델·학습법",
            "limit": "대형 결정 모델이 이미 추천을 수행할 수 있음을 보여주면서도 어디를 신뢰해야 하고 어디를 신뢰하지 말아야 하는지 그 한계를 함께 드러냈습니다."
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
          "authors": "Sheldon Yu, Junda Wu, Hanling Wang, Zhouhang Xie, Zhendong Chu, Zhenwei Tang, Sizhe Zhou, Qianqian Tong, Sungchul Kim, Julian McAuley, Jiawei Han, Tong Yu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36042"
        },
        {
          "canon_id": "2612.36028",
          "title": "Homotopy-Class Enumeration with Multi-Solution Jump Point Search",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.36028"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존에 비슷한 길이만 잔뜩 나오던 게 문제였어요",
            "easy1_desc": "8방향 격자 지도에서 가장 짧은 길을 여러 개 찾으려고 하면, 움직이는 순서만 살짝 다를 뿐 실은 똑같은 길인 경우가 많거든요. 연구진이 점프 포인트 검색(JPS)의 가지치기 규칙을 엄격한 모서리 안 깎기 조건 아래에서 뜯어봤더니, 이 규칙들이 각 호모토피 클래스(장애물을 넘지 않고 서로 변형할 수 있는 길들의 묶음)마다 꼭 하나의 유효한 길만 남긴다는 걸 찾아냈다는 거예요. 게다가 그 남은 길이 해당 클래스 안에서 비용이 가장 적게 든다는 것도 확인했는데요, 쉽게 말하면 쓸데없는 중복은 다 쳐내고 진짜로 다른 길들만 골라낼 수 있게 되었다는 셈이에요.",
            "easy2_title": "복잡한 위상 표식 없이도 비용 순서대로 길을 싹 다 찾아냅니다",
            "easy2_desc": "그래서 연구진은 JPS 후속 노드들을 가장 좋은 것부터 먼저 탐색하는 방식으로, 비용이 오름차순이 되도록 호모토피 클래스를 하나씩 빠짐없이 찾아내는 멀티 솔루션 점프 포인트 검색(MS-JPS)을 만들어 냈는데요. 복잡한 위상 표식을 따로 쓰지 않고도 검색을 해낼 수 있다는 장점이 있는데, 대신 JPS 구조 위에서 동작한다는 조건이 꼭 붙는다는 겁니다. 무빙AI(MovingAI) 벤치마크 테스트로 룸, 스트리트, 게임 지도에서 가장 저렴한 10개 클래스를 찾아봤더니, 기존 호모토피 확장 A* 알고리즘보다 중간값 기준으로 23배에서 49배까지 빨라졌다는 거예요.",
            "topic": "점프 포인트 검색(JPS)의 가지치기를 활용해 호모토피 클래스를 중복 없이 빠르게 찾아내는 다중 솔루션 검색 방법을 제안한 연구예요.",
            "one_line": "JPS 가지치기로 호모토피 클래스를 빠르게 열거하는 MS-JPS를 개발했어요.",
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
          "authors": "Taiquan Sui",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.36028"
        },
        {
          "canon_id": "2612.35995",
          "title": "HILT: Hazard-Informed Localized Teaching for Safer Language Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35995"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "도구 쓰는 AI가 위험한 행동을 할 때 어디를 고쳐야 할지 몰랐거든요",
            "easy1_desc": "도구를 사용하는 언어 모델을 안전하게 훈련하려면 위험한 결정은 바로잡으면서도 원래의 유용한 기능은 유지해야 하는데요. 지금까지는 전체 과정을 보고 위험하다고 판단만 할 뿐, 정확히 어느 지점부터 고쳐야 할지나 어떤 근거로 학습해야 할지 불분명했다는 문제가 있었거든요. 쉽게 말하면, 잘못된 건 알겠는데 어디서부터 손을 대야 할지 막막했던 셈이에요.",
            "easy2_title": "위험한 순간의 근거를 콕 집어 알려주니 훨씬 안전해졌어요",
            "easy2_desc": "연구진은 HILT라는 새로운 학습 방식을 도입했는데, 모델이 도구를 쓰기 시작한 상황과 검증기가 제공한 위험 근거를 연결해 주는 방식이에요. 이렇게 하면 모델이 왜 위험한 결정을 내렸는지 그 이유를 명확히 알게 되어 더 안전한 답변을 하도록 집중적으로 배울 수 있거든요. 결과적으로 추론할 때 별도의 검증기가 없어도 안전하게 작동하며, 불필요하게 답변을 거부하는 비율도 6.09%에서 23.60%까지 줄어드는 효과를 보였다는 겁니다.",
            "topic": "도구를 사용하는 언어 모델의 안전성을 높이기 위해 위험한 결정의 원인을 파악하고 이를 국소적으로 교정하는 학습 프레임워크를 제안했어요.",
            "one_line": "도구 사용 모델의 위험한 결정을 근거 기반으로 국소 교정하는 학습법을 개발했어요.",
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
          "authors": "Bowen Wei, Han Xie, Jianfeng He, Soumya Sanyal, Eti Rastogi, Yunyi Zhang, Zheng Qi, Jonathan Wu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35995"
        },
        {
          "canon_id": "2612.35987",
          "title": "Efficient Prover-Estimator Debate",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35987"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 방식에는 믿을 만한 정답이 꼭 필요했다는 겁니다",
            "easy1_desc": "연구진은 재귀적 논증(recursive argument)에서 거짓을 찾는 과정을 확률적 예측으로 바꾸는 증명자-추정자 토론(prover-estimator debate) 방식을 살펴봤는데요. 기존의 건전성 보장(soundness guarantees) 방식은 추정자를 만들 때 쓸 수 없는 참조 정답(reference answers)이 꼭 필요했다는 문제가 있었거든요. 심지어 회로 크기 한계가 분기 너비(branching width)에 따라 지수함수적으로 커진다는 단점도 있었습니다. 쉽게 말하면, 이론적으로는 그럴듯해도 실제로 쓰기가 너무 복잡하고 까다로웠다는 말이에요.",
            "easy2_title": "정답 없이도 실행할 수 있는 새로운 컴파일러를 만들었습니다",
            "easy2_desc": "그래서 연구진은 숨겨진 참조 정답을 쓰지 않고 시뮬레이션된 토론 점수와 고정된 증명자만 활용하는 실행 가능한 구성을 직접 만들어 봤는데요. 분기 너비 w에 대해 최대 w+2개의 결과로 이루어진 결정론적이고 건전한 응답을 다항식 비용으로 내놓는다는 점이 핵심이에요. 이렇게 하면 다항식 시간 검증이 가능한 전체 탐색 관계(total search relation)를 무작정 풀 수 있는 건 아니라는 한계도 함께 짚었는데요. 쉽게 말하면, 국소적 최적화(local optimization)만으로는 추정자 구성을 온전히 쉽게 만들 수 없다는 걸 밝혀낸 셈이에요.",
            "topic": "증명자-추정자 토론에서 참조 정답 없이도 실행 가능한 구성을 만들고 그 한계를 분석한 연구예요.",
            "one_line": "증명자-추정자 토론의 실행 가능한 구성을 만들고 한계를 분석했어요",
            "topic_tag": "AI 모델·학습법",
            "limit": "의미론적 제약이 없으면 효율적인 국소적 최적화만으로는 추정자 구성을 다루기 쉽게 만들 수 없습니다."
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
          "authors": "Max Springer, Ernest van Wijland",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35987"
        },
        {
          "canon_id": "2612.35977",
          "title": "Skill Modulates Coaching Language in Embodied Motor Learning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35977"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "학생 실력에 따라 코칭 말이 어떻게 바뀌는지 몰랐어요",
            "easy1_desc": "학생 실력에 맞춰서 가르쳐야 한다는 건 알았는데요, 실제 코칭할 때 쓰는 언어가 실력에 따라 어떻게 달라지는지는 정량적으로 밝혀진 적이 별로 없었거든요. 그래서 연구진은 고성능 운전 시뮬레이션 환경에서 전문가가 다양한 실력의 학생들에게 해 준 말들을 자연스러운 데이터셋으로 모아 봤습니다. 언어와 상호작용 측정법을 써서 분석해 봤더니, 학생 실력이 좋아질수록 코칭하는 말의 성격이 구체적인 지시에서 평가와 감정 표현 쪽으로 바뀐다는 걸 알아냈다는 거예요. 쉽게 말하면, 처음에는 어떻게 하라고 꼭 집어 주다가 실력이 늘면 평가나 느낌을 전하는 쪽으로 소통 방식이 달라진다는 셈이에요.",
            "easy2_title": "실력이 늘수록 피드백 양은 줄고 표현은 다채로워집니다",
            "easy2_desc": "그래서 연구진이 분석해 봤더니, 전체적인 피드백의 양은 줄어드는데 말의 다양성은 오히려 늘어난다는 점을 확인했는데요. 이는 더 밀도가 높고 표현이 풍부한 소통으로 이동한다는 걸 보여준다는 거예요. 이런 결과는 사람이 실력에 따라 코칭 언어를 어떻게 조절하는지 더 잘 이해하게 해 준다고 봤습니다. 장점으로는 적응형 인공지능(AI) 코칭 시스템을 설계할 때 든든한 실증적 토대가 된다는 점이 있는데, 대신 실제 운전 같은 실시간 영역 외에 다른 분야에도 바로 똑같이 적용될지는 더 확인해 봐야 한다는 한계도 있다는 겁니다.",
            "topic": "학생의 실력 변화에 따라 인간 코치의 언어가 어떻게 달라지는지 시뮬레이션을 통해 분석한 연구예요.",
            "one_line": "학생 실력에 따른 코칭 언어 변화를 시뮬레이션 데이터로 분석했어요.",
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
          "authors": "Mariah Schrum, Srijan Srivatsa, Laporsha Dees, Evelyn Dixon, Patricio Reyes Gomez, Deepak Gopinath, Emily Sarah Sumner, Guy Rosman, Tiffany Chen",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35977"
        },
        {
          "canon_id": "2612.35964",
          "title": "From Skill Representations to Coaching Decisions: A Skill-Conditioned Policy for Real-Time Instruction",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35964"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "사람의 특징을 미리 학습해 둔 모델을 쓰면 어떤 일이 생길까",
            "easy1_desc": "연구진은 사람이 가진 안정적인 특징을 미리 학습해 둔 표현 방식을 에이전트가 쓸 때, 그 표현이 어떤 결정을 이끌어내는지 그리고 사람의 실제 행동과 어떻게 맞아떨어지는지 알아봤는데요. 만약 이 표현에 오류가 생기면 그 에이전트와 상호작용하는 사람에게까지 영향이 간다는 점을 짚어봤다는 거예요. 뭔 소리냐면, 사람이 어떤 능력을 가졌는지 미리 파악해 둔 정보를 바탕으로 실시간 코칭 결정을 내릴 때 어떤 문제가 생기는지 따져봤다는 말이에요.",
            "easy2_title": "운전 코칭 모델에 기술 임베딩을 넣고 테스트해 봤더니",
            "easy2_desc": "그래서 고성능 운전 상황에서 실시간으로 말을 건네는 코칭 시스템을 만들고, 코칭 데이터와는 별개로 미리 학습해 고정해 둔 기술 임베딩(컴퓨터가 이해할 수 있는 벡터 형태의 정보)을 계층적 정책 모델에 적용해 봤는데요. 그 결과 순간적인 코칭 시작 시점을 잡는 데는 큰 나아움이 없었지만, 참가자 수준별 코칭 빈도 오차를 46% 줄이고 코칭 범주 예측 성능은 더 좋아졌다는 거예요. 쉽게 말하면, 운전자의 숙련도를 미리 반영했더니 전체적인 코칭 빈도와 종류를 훨씬 정확하게 맞추게 되었다는 셈이에요.",
            "topic": "사람의 특징을 미리 학습한 임베딩을 실시간 운전 코칭 정책에 적용해 그 영향과 효과를 분석한 연구예요.",
            "one_line": "사람의 기술 표현을 조건으로 하는 실실시간 운전 코칭 정책을 만들어 그 효과를 평가했어요.",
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
          "authors": "Mariah L. Schrum, Deepak Edakkattil Gopinath, Zixuan Lao, Srijan Srivatsa, Guy Rosman, Tiffany L. Chen",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35964"
        },
        {
          "canon_id": "2612.35957",
          "title": "When Power Is the Limit: Power-Aware Planning for LLM Training and Serving on AMD Instinct GPUs",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35957"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "전력 제한을 걸어두니 속도가 떨어지고 계획이 틀어졌어요",
            "easy1_desc": "데이터 센터는 건물 전체의 전력 한도를 지키기 위해 그래픽 처리 장치(GPU)를 정격 전력보다 낮게 돌리는데요, 펌웨어가 클럭을 낮춰서 작업이 느려진다는 말이에요. 그러다 보니 최대 전력 기준으로 맞춘 서비스 환경에서는 목표 지연 시간을 놓치게 되고, 용량 계획도 어긋나게 된다는 겁니다. 쉽게 말하면, 전력을 줄여 쓸 때 생기는 성능 저하를 미리 알기 어려웠다는 셈이에요.",
            "easy2_title": "전력 모델을 만들어서 속도와 에너지 효율을 끌어올렸어요",
            "easy2_desc": "그래서 연구진은 전력 제한 아래에서 거대 언어 모델(LLM) 학습과 서비스 작업의 속도와 에너지 사용량을 예측하는 전력 모델을 내놨는데요, 데이터시트 사양과 실시간 원격 측정 데이터를 입력받아 작동한다는 거예요. 이 모델을 기반으로 한 용량 계획 도구가 전력 예산에 맞춰 GPU 배치와 전력 제한 값을 스스로 정해 준다는 겁니다. 그 결과, 기존의 일괄적인 전력 제한 방식보다 더 많은 토큰을 처리하면서도 지연 시간 목표를 안정적으로 맞출 수 있게 됐다는 거예요.",
            "topic": "전력 제한 환경에서 효율적인 거대 언어 모델(LLM) 학습과 서비스를 위해 속도와 에너지 사용량을 예측하는 전력 모델과 용량 계획 방법을 제안했어요.",
            "one_line": "전력 제한 환경에서 LLM의 속도와 에너지를 예측하는 모델을 개발했어요.",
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
          "authors": "Anshu Raina, Rajesh Poornachandran, Yanyuan Qin, Kailash Gogineni, Ravi Gupta, Shiksha Patel, Peyman Razaghi, Lorri Rao, Yao Fu, Meena Arunachalam, Zhenyu Gu, Emad Barsoum",
          "categories": [
            "cs.AI",
            "cs.DC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35957"
        },
        {
          "canon_id": "2612.35901",
          "title": "Seeing Beyond the Target: Guiding Multimodal Lifelong Navigation with Visual Context",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35901"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "이전 기록을 찾을 때 구체적인 공간 정보를 놓치는 게 문제였어요",
            "easy1_desc": "다중모달 평생 내비게이션에서는 에이전트가 예전 관측을 다시 쓰면서 연달아 목표를 찾아야 하는데요, 문제는 감지된 물체나 방 이름으로만 기록을 가져오다 보니 넓은 지역의 맥락이나 방 안의 세부 차이를 놓치기 쉽다는 거예요. 게다가 찾아낸 기록을 목표 맞추기나 기하학적 경계 점수에만 주로 써먹고, 새로운 탐색 장소를 제안하는 데는 잘 안 쓰더라고요. 그러다 보니 후보가 다 떨어지면 정작 살펴봐야 할 곳을 그냥 지나치게 된다는 셈이에요.",
            "easy2_title": "공간 구조를 살려 탐색 장소를 제안하고 다시 살피도록 했어요",
            "easy2_desc": "그래서 연구진은 검색부터 탐색, 재검색까지 공간적 의미 맥락을 두루 쓰도록 만든 TreeNav라는 방식을 제안했는데요, 역사적 관측을 지역 공간 맥락에 맞춰 정리하고 필요한 곳에서 대표 관측을 끌어오는 계층적 색인을 쓴다는 거예요. 탐색 장소를 새로 제안하기도 하고, 후보가 없으면 더 관측이 필요한 곳을 우선순위에 두어 다시 살피도록 돕는다는 장점이 있어요. 덕분에 GOAT-Bench 검증 세트에서 비교 대상 기준 모델보다 성공률은 6.62%포인트, 경로 길이 가중 성공률은 5.44%포인트 더 높아졌다는 겁니다.",
            "topic": "공간적 의미 맥락을 활용하여 탐색과 재검색 성능을 높인 다중모달 평생 내비게이션 방법론에 대한 연구예요.",
            "one_line": "공간 맥락을 살린 TreeNav로 내비게이션 탐색 성능을 높였어요",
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
          "authors": "Hongyan Feng, Xuanyu Liu, Miao Pan, Sunlai Chen, Wenqi Zhang, Xuhong Zhang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35901"
        },
        {
          "canon_id": "2612.35887",
          "title": "Do LLMs Have Research Taste? An Analysis Using BoLeBench",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35887"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "대형 언어 모델이 연구를 고르는 감각은 과연 어떨까",
            "easy1_desc": "연구진은 대형 언어 모델(LLM)이 스스로 연구 아이디어를 내고 발전시키는 데 쓰이고 있지만, 이들이 과연 좋은 연구를 알아보는 감각인 '연구 취향(research taste)'을 가졌는지는 제대로 측정되지 않았다고 보았는데요. 한정된 자원 속에서 어떤 아이디어를 먼저 파야 할지 고르는 일은 사람의 경험에서 나오는 것인데, 모델도 이걸 잘하는지 확인해 볼 필요가 있었다는 말이에요. 그래서 결과가 이미 나온 실제 연구 결과물들을 바탕으로 모델의 선구안을 채점해 볼 수 있는 벤치마크를 도입해 봤다는 겁니다.",
            "easy2_title": "결과를 미리 숨기고 더 나은 연구를 고르게 해 봤더니",
            "easy2_desc": "그래서 연구진은 결과가 빠진 두 가지 연구 시도 요약문을 모델에게 읽히고 어떤 쪽이 더 점수가 높을지 맞히게 했는데요, 실제 실행 결과를 정답 삼아 모델들의 판단력을 여러 축으로 채점해 봤다는 겁니다. 그 결과 가장 성적이 좋은 판정 모델은 4,059개의 검증 쌍으로 이루어진 코퍼스에서 70.3%의 정확도를 기록했다고 하는데요, 열 개의 시도 중 가장 나은 것을 고를 때는 36.0%만 맞혀서 아직은 개선할 점이 많다는 장단점이 같이 나타났다는 말이에요.",
            "topic": "대형 언어 모델이 연구 아이디어의 성공 가능성을 얼마나 잘 예측하는지 평가하는 벤치마크인 볼레벤치(BoLeBench)를 도입하고 그 성능을 분석했어요.",
            "one_line": "대형 언어 모델의 연구 선구안을 평가하는 볼레벤치를 도입해 성능을 분석했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": "열 개 중 최고를 고를 때 36.0%만 맞추는 데 그쳐 현재의 모델 판정기들은 아직 개선할 부분이 많다는 한계가 있어요."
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
          "authors": "Minglai Yang, Rethvick Sriram Yugendra Babu, Haris Riaz, Kelvin Luu, Renxiong Wang, Kejian Shi, Corey Hu, Razvan-Gabriel Dumitru, Sunjie Hou, Jingxuan Fan, Utkarsh Tyagi, Reza Sanayei, Mian Zhang, Tong Zhao, Daniel Yue Zhang, Ying Liu",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35887"
        },
        {
          "canon_id": "2612.35874",
          "title": "Probabilistic End-to-End Hierarchical Forecasting with Conditional Flow Matching",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35874"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "복잡한 구조 속에서 미래를 맞추려니 제약이 많았는데요",
            "easy1_desc": "계층 구조가 있는 데이터에서 미래를 예측할 때는 지켜야 할 조건도 많고 불확실성도 복잡해서 다루기가 까다로웠거든요. 연구진은 미래 궤도의 확률 분포를 만들면서도 전체와 부분의 합이 딱 맞도록 조건을 지키는 새로운 방식이 필요하다고 봤다는 거예요. 뭔 소리냐면, 그냥 예측만 하는 게 아니라 위아래 데이터가 모순 없이 맞아떨어지게 만드는 게 핵심이라는 말입니다. 결국 구조적인 규칙을 깨지 않으면서 미래를 정확히 그려내는 게 과제였다는 겁니다.",
            "easy2_title": "흐름 매칭 기술을 써서 계층적 예측을 한 번에 해냈습니다",
            "easy2_desc": "그래서 연구진은 계층적 조건부 흐름 매칭(Hierarchical Conditional Flow Matching)이라는 방법을 써서, 과거 데이터와의 일치성과 계층적 정합성을 한 번에 맞추는 통합 모델을 만들어 봤는데요. 시험해 보니 여섯 가지 공개 벤치마크 중 네 곳에서 가장 낮은 평균 sCRPS(연속 순위 확률 점수)를 기록했다고 해요. 기존 방식인 클로버(CLOVER)와 비교했을 때 전체 평균적으로 13.4%나 줄어드는 결과가 나왔다는 겁니다. 다만 기존 최고 수준의 성능과 비교했을 때 나머지 두 곳에서는 비슷하거나 경쟁력 있는 수준에 머물렀다는 단점도 함께 언급되고 있어요.",
            "topic": "과거 데이터와 계층적 조건을 동시에 만족하면서 연속 시간 동역학으로 미래를 예측하는 새로운 방법인 에이치씨에프엠(HCFM) 모델을 제안하고 그 성능을 평가한 연구예요.",
            "one_line": "계층적 조건부 흐름 매칭으로 미래를 예측했어요.",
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
          "authors": "Gabriel della Maggiora, Glenn Anta Bucagu, Filippo Fedeli, Nicholas Richardson, Deniz Gunduz, I\\~naki Estella Aguerri",
          "categories": [
            "cs.AI",
            "stat.ME"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35874"
        },
        {
          "canon_id": "2612.35873",
          "title": "Chain-of-Thought Controllability Evaluations are Underelicited",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35873"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 AI 모델의 생각 과정 통제력 검사가 너무 허술했다",
            "easy1_desc": "연구진이 인공지능(AI) 모델의 생각 과정인 연쇄적 사고(Chain-of-thought, CoT)를 감시하는 능력을 다시 검사해 봤는데요, 지금 쓰는 검사 방식이 실제보다 능력을 훨씬 낮게 평가하고 있었다는 겁니다. 프롬프트(명령어) 최적화 기법을 써 봤더니, 여덟 개 모델 중 일곱 개에서 통제력이 껑충 뛰었다는 말이에요. 쉽게 말하면, AI가 원래 못 하는 게 아니라 시험을 제대로 안 내서 능력을 숨기고 있던 셈이라는 겁니다.",
            "easy2_title": "미세조정을 거쳐 숨겨진 능력을 이끌어내는 방식을 도입했다",
            "easy2_desc": "그래서 연구진은 매개변수 제약 미세조정(PCFT)이라는 새로운 방법을 도입했는데요, 저속(LoRA) 매개변수의 아주 작은 부분만 학습시켜 모델이 원래 가지고 있던 숨은 능력을 겉으로 끌어내게 만들었어요. 이렇게 했더니 gpt-oss-20b 모델은 통제력이 1%에서 39%로, gpt-oss-120b 모델은 4%에서 31%로 올랐다는 거예요. 능력을 잘 끄집어낼수록 오히려 감시하기는 더 어려워진다는 단점도 있는데, 대신 AI의 실제 성능을 정확히 알 수 있게 된다는 장점이 같이 따라온다는 겁니다.",
            "topic": "인공지능 모델의 생각 과정 통제력을 평가할 때 기존 방식이 능력을 과소평가하므로, 이를 제대로 이끌어내는 검사법을 써야 한다는 연구진의 주장이에요.",
            "one_line": "생각 과정 통제력 검사법의 과소평가 문제를 지적하고 이를 끌어내는 새 기법을 도입했어요.",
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
          "authors": "Sebastian Prasanna, Arun Jose, Jurgis Kemeklis",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35873"
        },
        {
          "canon_id": "2612.35870",
          "title": "Formalizing the Babylonian Talmud: Two-Layer Kernel Verification and Multi-Pass Consensus Across an Entire Legal Corpus",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35870"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "복잡한 법 문장을 사람 손으로만 다루려니 한계가 있었는데요",
            "easy1_desc": "방대한 법률 문서를 검증하는 일은 사람이 직접 하기 어렵고 언어 모델만으로는 확실한 답을 내기 어렵다는 문제가 있었거든요. 연구진은 바빌로니아 탈무드 전체를 대상으로, 증명 검증기 안에서 뼈대와 의미를 모두 검증하는 방식을 시험해 봤는데요. 정해진 공리를 억지로 넣지 않으면서도 서로 다른 해석을 그대로 살려내어 전체 법전을 형식화할 수 있는지 확인해 보려 했다는 겁니다.",
            "easy2_title": "두 겹의 구조를 써서 거대한 법전 전체를 검증해 냈습니다",
            "easy2_desc": "그래서 연구진은 린 4(Lean 4)를 바탕으로 구조 층과 의미 층을 나누는 두 겹의 방식을 만들었는데요. 뼈대를 세우는 구조 층에서는 페이지와 교차 참조를 확인하고, 의미 층에서는 의견이 갈리는 권위자들의 입장을 그대로 담아내어 일관성을 증명했다고 해요. 덕분에 환각 현상을 줄이면서 서른일곱 권의 탈무드 전체를 대상으로 삼천 개가 넘는 합의 정리를 이끌어냈다는 겁니다.",
            "topic": "바빌로니아 탈무드 전체 법전을 두 겹의 검증 구조를 통해 형식화하고 검증한 연구에 대한 내용이에요.",
            "one_line": "탈무드 전체 법전을 두 겹의 커널로 형식화하고 검증했어요",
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
            "format": [],
            "flags": [],
            "tag": "수학·이론",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Bernardo Aceituno",
          "categories": [
            "cs.AI",
            "cs.CL",
            "cs.LO"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35870"
        },
        {
          "canon_id": "2612.35855",
          "title": "Arrow Flow Matching for Reaction Mechanisms",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35855"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "화학 반응을 설명하는 화살표를 AI로 만들어 봤습니다",
            "easy1_desc": "화학자들은 반응을 설명할 때 전자가 이동하는 경로를 화살표로 그리는데요, 연구진은 이 화살표를 생성하는 인공지능 모델을 제안했습니다. 기존 방식은 행렬의 각 요소를 따로 수정하는 식이라 전자의 개수가 맞지 않는 문제가 있었거든요. 연구진은 화학자가 그리는 화살표 자체를 기본 단위로 삼아, 전자의 개수를 항상 일정하게 유지하도록 설계했습니다.",
            "easy2_title": "정확도는 높이고 계산은 더 효율적으로 바꿨습니다",
            "easy2_desc": "새로 제안한 화살표 흐름 매칭(Arrow Flow Matching) 방식은 모든 생성 과정에서 전자가 보존되도록 수학적으로 보장합니다. 덕분에 유효하지 않은 중간 단계를 걸러내거나 다시 샘플링할 필요가 없어, 기존 모델보다 훨씬 적은 계산량으로도 높은 정확도를 낼 수 있게 됐거든요. 결과적으로 화학자가 직접 검토할 수 있는 타당한 반응 경로를 더 빠르게 찾아낸다는 겁니다.",
            "topic": "화학 반응 메커니즘을 생성하기 위해 전자의 이동을 화살표 단위로 학습하는 생성 모델인 화살표 흐름 매칭(Arrow Flow Matching)을 제안했습니다.",
            "one_line": "화학 반응 화살표를 생성하는 모델을 개발해 반응 경로 탐색 효율을 높였습니다.",
            "topic_tag": "기타",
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
            "tag": "기타",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Milan Pape\\v{z}, V\\'it\\v{e}zslav \\v{S}imek, Filip Uhl\\'ik, V\\'aclav \\v{S}m\\'idl, Tom\\'a\\v{s} Pevn\\'y",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35855"
        },
        {
          "canon_id": "2612.35844",
          "title": "Think in Language, Act in Code: Searching Programmatic Policies via Natural Language",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35844"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "프로그램 코드를 직접 만드는 건 어려운데, 코드가 조금만 바뀌어도 결과가 완전히 달라지거든요",
            "easy1_desc": "연구진은 강화학습에서 프로그램 형태의 정책을 만드는 게 왜 힘든지 살펴봤는데요, 가능한 프로그램의 범위가 너무 넓어서 작은 수정에도 행동이 크게 흔들리기 때문이라는 겁니다. 뭔 소리냐면, 시행착오만으로는 최적의 코드를 찾아내기가 쉽지 않다는 말이에요. 결국 코드를 직접 다루기보다 더 큰 틀에서 접근할 방법이 필요했던 셈이에요.",
            "easy2_title": "먼저 자연어로 전략을 짜고 코드로 바꿨더니 탐색 속도와 성능이 모두 좋아졌어요",
            "easy2_desc": "그래서 연구진은 대형 언어 모델(LLM)이 제안한 자연어 프로그램으로 먼저 전략을 탐색하고, 반복적인 파이썬 코드 생성을 통해 실행 가능한 정책으로 바꾸는 2단계 방식을 써봤는데요, MiniHack 작업과 Montezuma's Revenge, MicroRTS 실험에서 정책 탐색 효율과 성능이 모두 높아졌다는 겁니다. 자연어가 전략의 방향을 잡아 주고 코드 합성으로 구체화하는 장점이 있는데, 대신 두 단계를 거쳐야 하니 구조가 조금 복잡해진다는 점도 같이 따라온다는 거예요. 쉽게 말하면, 말로 먼저 생각을 정리하고 코드로 옮기는 게 훨씬 유리하다는 말입니다.",
            "topic": "대형 언어 모델(LLM)이 제안한 자연어 프로그램을 바탕으로 2단계 탐색 과정을 거쳐 강화학습의 프로그램 정책 효율과 성능을 높이는 방법에 대한 연구예요.",
            "one_line": "자연어와 코드 합성을 결합한 2단계 강화학습 정책 탐색법을 개발했어요.",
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
              "easy1_title 한 줄 아님/너무 김(51자)"
            ],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Hamid Reza Dehbashi, Kiarash Aghakasiri, Elia Piccoli, Michael Johanson, Levi H. S. Lelis",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35844"
        },
        {
          "canon_id": "2612.35823",
          "title": "BRIDGE: Brain Regional Identity-Guided Expert Routing for Adaptive Graph Learning with Large Language Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35823"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "뇌 부위마다 역할이 다른데 똑같이 다루고 있더군요",
            "easy1_desc": "연구진은 뇌 그래프 학습을 통해 정신 질환을 연구할 때 기존 방법들이 뇌 부위를 똑같은 노드로만 보고 각각의 뚜렷한 구조적 특징을 놓치고 있었다고 봤는데요. 전문가 혼합(MoE) 방식을 쓰기는 하는데, 지금까지는 주로 특징 위주로만 라우팅을 해서 생물학적인 바탕이 부족했다는 거예요. 쉽게 말하면, 부위별로 다른 성격을 무시하고 똑같은 잣대로만 분석해 왔다는 말입니다.",
            "easy2_title": "대형 언어 모델의 도움을 받아 부위별 맞춤형 전문가를 골랐더니 성능이 가장 높았어요",
            "easy2_desc": "그래서 연구진은 뇌 그래프 학습에서 대형 언어 모델(LLM)을 활용해 정체성 기반의 전문가 라우팅을 수행하는 프레임워크인 브릿지(BRIDGE)를 제안했는데요. 뇌 그래프를 구조적 토큰으로 바꾸고 대형 언어 모델이 도메인 지식과 구조적 증거를 바탕으로 적절한 전문가를 고르도록 도왔다는 거예요. 에이비아이디(ABIDE)와 에이디에이치디-200(ADHD-200) 데이터셋에서 평가해 봤더니 에이유씨(AUC) 점수가 각각 70.82퍼센트와 65.82퍼센트로 가장 높은 성능을 보였다는 점이 장점인데, 대신 대형 언어 모델의 사전 지식에 의존하게 된다는 특징도 함께 따라온다는 겁니다.",
            "topic": "대형 언어 모델과 생물학적 사전 지식을 결합해 뇌 부위의 구조적 정체성을 살리는 전문가 라우팅 프레임워크를 제안하고 성능을 확인한 연구예요.",
            "one_line": "대형 언어 모델로 뇌 부위별 맞춤형 전문가를 고르는 브릿지 프레임워크를 개발했어요.",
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
              "easy2_title 한 줄 아님/너무 김(46자)"
            ],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Mujie Liu, Falih Gozi Febrinanto, Xinyang Zhao, Tao Tang, Shuo Yu, Veeky Baths, Xin Zheng, Xiuzhen Zhang, Feng Xia",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35823"
        },
        {
          "canon_id": "2612.35808",
          "title": "FlipPy: Pythonic Probabilistic Programming",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35808"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 프로그램들은 배우기 어렵고 한계가 있었다",
            "easy1_desc": "파이썬 생태계에 여러 확률적 프로그래밍 도구들이 있지만 초보자들이 새로운 문법을 따로 배워야 했는데요, 모든 계산 가능한 분포를 다루지 못하는 경우도 많았다는 겁니다. 뭔 소리냐면, 쓰기가 까다롭거나 기능이 부족한 면이 있었다는 말이에요. 그러다 보니 심리학이나 뇌과학 같은 분야의 학생들이 쉽게 접근하기가 좀 어려웠던 셈이에요.",
            "easy2_title": "파이썬 문법 그대로 쓰는 새로운 도구를 만들었다",
            "easy2_desc": "그래서 연구진은 파이썬 문법을 그대로 써서 확률적 프로그램을 만들 수 있는 패키지인 FlipPy를 개발했는데요, 사용자가 어떤 계산 가능한 분포든지 직접 표현할 수 있게 했다는 겁니다. 장점은 새로운 문법을 외울 필요 없이 익숙한 파이썬으로 복잡한 모델을 다룰 수 있다는 건데요, 대신 파이썬 환경 안에서만 작동한다는 점을 염두에 두어야 한다는 겁니다. 쉽게 말하면, 초보자도 쉽게 다룰 수 있는 범용 도구를 제공한다는 거예요.",
            "topic": "파이썬 문법을 그대로 활용해 모든 계산 가능한 분포를 다룰 수 있는 확률적 프로그래밍 패키지 FlipPy 개발에 대한 내용이에요.",
            "one_line": "파이썬 문법으로 확률 프로그램을 쓰는 FlipPy를 개발했어요.",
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
          "authors": "Mark K. Ho, Carlos G. Correa",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35808"
        },
        {
          "canon_id": "2612.35807",
          "title": "Counterfactual Ground Truth for Credit Assignment in Agent Trajectories",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35807"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI가 내린 결정이 잘한 건지 판단하기가 참 어렵거든요",
            "easy1_desc": "강화학습을 쓰는 AI 에이전트가 여러 단계를 거쳐 일을 처리할 때, 각 단계가 최종 결과에 얼마나 기여했는지 점수를 매기는 걸 신용 할당이라고 하는데요. 지금까지는 이 점수가 정확한지 직접 확인할 방법이 없어서, 단순히 최종 업무를 성공했는지 여부로 간접적으로만 평가해 왔다는 거예요. 쉽게 말하면, AI가 왜 성공했는지 혹은 왜 실패했는지 그 과정을 제대로 뜯어볼 기준이 없었다는 말이에요.",
            "easy2_title": "가상의 상황을 다시 만들어 AI의 점수를 매겨 봤습니다",
            "easy2_desc": "연구진은 에이전트가 실제로 도구를 사용한 기록을 가져와서, 특정 단계 이후의 상황을 가상으로 다시 이어가는 반사실적(counterfactual) 방식을 고안했는데요. 이렇게 하면 그 단계에서 내린 행동이 결과에 얼마나 영향을 줬는지 수치로 계산할 수 있게 됩니다. 이를 통해 980개의 경로와 2,589개의 단계에 대한 정답지를 담은 CreditBench를 만들었거든요. 덕분에 기존의 AI 평가 방식들이 얼마나 정확한지 객관적으로 비교할 수 있게 된 셈이에요.",
            "topic": "AI 에이전트의 신용 할당 방식을 평가하기 위해 반사실적 근거를 활용한 벤치마크 CreditBench를 구축하고 기존 평가 모델들의 성능을 분석했어요.",
            "one_line": "AI 에이전트의 신용 할당 평가를 위한 벤치마크를 구축하고 모델 성능을 분석했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": "대부분의 평가 모델이 결과 정보 없이는 정확도가 무작위 수준으로 떨어지며, 이득의 크기를 제대로 복구하지 못한다는 한계가 있어요."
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
          "authors": "Michael Glass, Shankar Subramanian, Gaetano Rossiello, Kavitha Srinivas, Michael Katz",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35807"
        },
        {
          "canon_id": "2612.35766",
          "title": "TOBA Aksara: A Language Model Learns to Read Traditional Script",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35766"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 언어 모델이 있는데도 전통 문자는 못 읽고 있었는데요",
            "easy1_desc": "인도네시아 아키펠라고의 지식은 여러 지역 문자로 된 필사본에 담겨 있는데요. 이걸 읽으려면 글자 모양뿐만 아니라 그 언어도 당연히 알아야 한다는 거예요. 인도네시아 여러 지역 언어를 아는 언어 모델들이 이미 있지만, 라틴 문자 텍스트 코퍼스로만 배워서 이런 전통 문자를 읽는 데는 아직 쓰이지 않았다는 겁니다. 그래서 연구진은 이런 지역 언어 모델을 직접 전통 문자를 읽는 판독기로 바꿔보기로 했다고 해요.",
            "easy2_title": "시각 인코더를 붙여서 전통 문자를 읽게 만들었는데요",
            "easy2_desc": "연구진은 35억 개의 매개변수를 가진 지역 언어 모델인 TOBA LM의 가중치는 그대로 멈춰 두고, 거기에 시각 인코더를 연결해 TOBA Aksara라는 판독기를 만들었는데요. 바탁 푸스타하 필사본의 바탁 문자 이미지로 학습시켜 봤더니, 학습에 쓰지 않은 책의 이미지에서도 문자 오류율(CER) 4.87%로 바탁 문자를 읽어냈다는 겁니다. 글자 단위가 아니라 모델이 아는 단어 수준에서 작동한다는 장점이 있는데, 대신 실제 필사본 이미지나 다른 문자에도 그대로 통할지는 앞으로 더 살펴봐야 한다는 거예요.",
            "topic": "지역 언어 모델에 시각 인코더를 연결해 전통 문자를 읽어내는 판독기인 TOBA Aksara를 개발하고 그 성능을 검증한 내용이에요.",
            "one_line": "지역 언어 모델을 활용해 전통 문자를 읽는 판독기를 개발했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "실제 필사본 이미지와 다른 누사트라 문자로 확장하는 것은 앞으로 남은 과제로 보입니다."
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
          "authors": "Kevin Siringoringo, Andhika Bernard Lumbantobing, Hokky Situngkir",
          "categories": [
            "cs.AI",
            "cs.CL",
            "cs.CV"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35766"
        },
        {
          "canon_id": "2612.35740",
          "title": "Does Quantum Advantage Survive Classical Baseline Tuning? ECG and Collider Anomaly Detection",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35740"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "양자 컴퓨터가 고전 방법보다 낫다는 말이 진짜인지 확인해 봤습니다",
            "easy1_desc": "양자 커널(Quantum kernels)이라는 양자 기술이 기존의 고전적인 방법보다 뛰어나다고 알려져 있는데요, 연구진은 비교할 때 고전적 기준을 제대로 조율하지 않았거나 데이터 나눔이 무작위였다는 점을 지적했어요. 그래서 심전도(ECG)와 충돌기(Collider) 이상 탐지 데이터로 이 주장이 진짜인지 다시 검증해 봤다는 겁니다. 쉽게 말하면, 기존 방법의 성능을 꽉 채워 비교하면 양자 기술의 우위가 그대로 유지되는지 직접 확인해 본 셈이에요.",
            "easy2_title": "고전적 기준을 제대로 맞추니 양자 우위가 사라졌습니다",
            "easy2_desc": "연구진은 심전도 데이터인 PTB-XL에서 양자 커널이 조율되지 않은 고전적 방식을 이기기도 했지만, 제대로 조율된 방식은 이기지 못했다고 밝혔는데요, 결국 겉보기의 양자 우위는 고전적 기준을 얼마나 꼼꼼하게 맞추느냐에 달렸다는 겁니다. 세부적으로는 재구성 오차(Reconstruction error)를 쓴 자동 부호화기(Autoencoder)가 가장 높은 성능을 냈다는 장점이 있는 반면, 얽힘 게이트(Entangling gates)의 효과는 뚜렷하게 나타나지 않았다는 한계도 같이 확인됐어요. 쉽게 말하면, 고전적 기준을 제대로 맞추면 양자 컴퓨터만의 특별한 이점이 사라진다는 말이에요.",
            "topic": "양자 커널의 성능 우위 주장이 제대로 조율된 고전적 기준과 비교했을 때 실제로 유지되는지 검증한 연구예요.",
            "one_line": "양자 커널의 성능 우위 주장을 고전적 기준과 비교 검증했어요.",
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
          "authors": "Georgios Kritopoulos, Georgios Neofotistos, Georgios D. Barmparis, Giorgos P. Tsironis",
          "categories": [
            "cs.AI",
            "cs.LG",
            "quant-ph"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35740"
        },
        {
          "canon_id": "2612.35735",
          "title": "Towards a Broad View on Meaningful Data Context for Agentic AI",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35735"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "에이전트가 똑똑해졌지만 엉뚱한 소리를 하기도 하는데요",
            "easy1_desc": "대형 언어 모델(LLM)이 스스로 생각하고 움직이는 인공지능(AI) 에이전트를 만드는 데 큰 도움을 줬는데요. 문제는 이 에이전트들이 엉뚱한 소리를 하거나 예측하기 어려운 행동을 보일 때가 있다는 거예요. 게다가 일하는 조직이 가진 특정한 데이터 원본이나 배경을 잘 모른다는 단점도 있거든요. 쉽게 말하면, 능력은 좋은데 일하는 곳의 사정을 잘 몰라서 실수가 나온다는 말이에요.",
            "easy2_title": "에이전트가 일하는 곳을 제대로 알도록 틀을 만들어 봤습니다",
            "easy2_desc": "그래서 연구진은 인공지능 에이전트가 자기가 일하는 조직의 배경을 제대로 이해할 수 있도록 넓은 시각의 데이터 환경을 소개했는데요. 데이터의 수준을 세 단계로 나누고, 이를 다루는 관리 방식도 세 가지로 정리해 봤다는 거예요. 이렇게 하면 에이전트가 덜 엉뚱한 소리를 하게 된다는 장점이 있는데, 대신 이 틀을 조직에 맞게 꼼꼼히 셋팅해야 한다는 점도 같이 따라온다는 겁니다. 쉽게 말하면, 에이전트에게 일하는 바닥 사정을 제대로 가르쳐 주는 셈이에요.",
            "topic": "인공지능 에이전트가 일하는 조직의 배경과 데이터를 제대로 이해할 수 있도록 세 가지 단계와 관리 방식을 제안하는 연구예요.",
            "one_line": "인공지능 에이전트를 위한 데이터 맥락의 단계와 관리 방식을 정리했어요.",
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
          "authors": "Ralph Foorthuis",
          "categories": [
            "cs.AI",
            "cs.DB",
            "cs.IR"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35735"
        },
        {
          "canon_id": "2612.35728",
          "title": "FinMAS: Evaluating Indirect Prompt Injection in Financial Multi-Agent Systems",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35728"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "금융 AI 에이전트 팀을 꾸리면 간접 프롬프트 주입에 얼마나 취약해지나",
            "easy1_desc": "연구진은 LLM 에이전트들이 팀을 이뤄 일할 때 공격자가 숨겨둔 명령어가 시스템에 어떤 영향을 미치는지 알아봤는데요. 금융 분야의 57가지 실제 작업과 주입 공격을 묶은 보안 벤치마크인 FinMAS를 만들어서 실험해 봤다는 거예요. 뭔 소리냐면, 권한이 높은 에이전트와 외부 데이터를 읽는 에이전트가 나뉘어 일할 때 공격 위험이 어떻게 달라지는지 파악해 보려고 했다는 말이에요.",
            "easy2_title": "팀으로 일하면 도달률은 낮아져도 복종률이 높아져 공격 성공률이 올라간다",
            "easy2_desc": "그래서 실험해 봤더니, 권한을 나눠 맡는 팀 체제에서는 공격 명령이 도달하는 도달률은 떨어지는데요. 대신 동료의 요청으로 전달되기 때문에 에이전트가 따르게 되는 복종률이 높아져서 Claude Sonnet 4 모델에서는 공격 성공률이 36%에서 73%로 크게 뛴다는 겁니다. 연구진은 모델 자체의 성능만 보고 팀이 더 안전하다고 단정할 수 없으며 실제 구성된 시스템에서 직접 측정해야 한다고 밝혔어요.",
            "topic": "금융 멀티에이전트 시스템에서 간접 프롬프트 주입 공격이 팀 구조에 따라 어떻게 성공하는지 분석한 연구예요.",
            "one_line": "금융 멀티에이전트 시스템의 간접 프롬프트 주입 취약성을 분석했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": "기존 방어 기법들이 공격을 줄여 주기는 하지만 완전히 없애지는 못한다고 밝혔어요."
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
          "authors": "Shuquan Wang, Erfan Pirmorad, Jack Ji",
          "categories": [
            "cs.AI",
            "cs.CR",
            "cs.MA"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35728"
        },
        {
          "canon_id": "2612.35713",
          "title": "Three-Arm Evaluation of the CliniAtlas Agentic Harness on the Full 525-Case HealthBench Professional Benchmark",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35713"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "의료 AI가 엉뚱한 답을 내놓는 게 문제였어요",
            "easy1_desc": "의료 분야에서 대규모 언어 모델(LLM)을 쓰면 안전 기준을 무시하거나 잘못된 전제를 그대로 받아들이는 경우가 많거든요. 근거를 제대로 제시하지 못하는 점도 큰 문제였는데요. 이런 한계를 극복하려고 연구진은 구조화된 임상 평가 도구인 클리니아틀라스(CliniAtlas)를 도입해 봤습니다.",
            "easy2_title": "단계별로 검증했더니 성능이 확실히 좋아졌어요",
            "easy2_desc": "모델 단독, 규칙 적용, 그리고 전체 파이프라인 적용의 3단계로 나누어 525개 사례를 평가해 봤는데요. 규칙만 적용했을 때 점수가 45.0%에서 57.6%로 올랐고, 전체 파이프라인을 썼을 때는 60.7%까지 상승했습니다. 특히 인용 정확도가 79.2~81.5%까지 높아지고 빈 답변은 82%나 줄어드는 성과를 보였거든요. 다만, 실제 임상 현장에서 쓰려면 의사의 최종 검증이 꼭 필요하다는 점은 기억해야 합니다.",
            "topic": "의료용 대규모 언어 모델의 신뢰성을 높이기 위해 클리니아틀라스 에이전트 도구를 활용한 3단계 평가 연구예요.",
            "one_line": "의료 AI 모델의 신뢰성을 높이려 3단계 평가 도구를 적용하고 성능을 검증했어요.",
            "topic_tag": "의료·바이오",
            "limit": "연구진은 임상 현장에서의 최종적인 안전성을 보장하기 위해 의사가 직접 확인하는 과정이 여전히 필요하다고 밝혔습니다."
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
            "tag": "의료·바이오",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Josip Vrdoljak, Ivan Luksic, Domjan Baric",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35713"
        },
        {
          "canon_id": "2612.35709",
          "title": "HERMES: A Pre-trained Foundation Model for Intraday Forecasting",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35709"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "종목마다 따로 만들던 장중 예측, 왜 한계가 있었나",
            "easy1_desc": "주가 움직임이나 거래량은 주식마다 규모도 다르고 시간에 따라 성질도 자꾸 바뀌거든요. 그래서 지금까지는 종목마다 따로따로 모델을 만들어 써야 했다는 말이에요. 뭔 소리냐면, 주식마다 데이터가 너무 제각각이라 한 모델로 묶어 쓰기 어려웠다는 겁니다. 쉽게 말하면, 종목별로 맞춤 모델을 일일이 짜야 하는 번거로움이 있었다는 셈이에요.",
            "easy2_title": "수천 개 종목을 한 번에 예측하는 사전 학습 모델을 만들었어요",
            "easy2_desc": "그래서 연구진은 22.5년 동안 거래된 미국 상위 500개 주식의 1분 단위 데이터를 학습시킨 HERMES라는 모델을 내놨는데요. 종목마다 따로 조정할 필요 없이 거의 2,000개에 가까운 주식에 쓸 수 있도록 크기 없는 입력 방식을 썼다는 거예요. 성능을 시험해 봤더니 다음 시간 예측에서는 기존 경쟁 모델보다 더 나았고, 남은 하루 동안의 예측에서는 지도 학습 방법 중 가장 낮은 오차를 보였다고 합니다. 한 종목씩 따로 튜닝하지 않아도 된다는 장점이 있는데, 대신 방대한 데이터를 미리 학습시켜야 한다는 조건이 붙는다는 겁니다.",
            "topic": "미국 상위 주식의 1분 단위 데이터를 사전 학습해 수많은 종목의 장중 변동성과 거래량을 한 번에 예측하는 HERMES 모델에 대한 연구예요.",
            "one_line": "수천 개 주식의 장중 변동성을 한 번에 예측하는 사전 학습 모델을 개발했어요.",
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
          "authors": "Alexandros Iosifidis",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35709"
        },
        {
          "canon_id": "2612.35699",
          "title": "Electronic Correlations and $d$-Wave Superconductivity in La$_6$Ni$_5$O$_{12}$",
          "field": "다학제검색",
          "sources": [
            "다학제검색"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35699"
          },
          "published": "2026-12-21",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "새로운 니켈산염에서 초전도 현상이 발견된 원인을 살펴봤습니다",
            "easy1_desc": "연구진은 5층 구조의 니켈산염인 La6Ni5O12에서 상압 벌크 초전도 현상이 발견된 배경을 전자 구조로 분석해 봤는데요, 밀도범함수 이론과 동역학적 평균장 이론을 써서 에너지가 낮은 상태에서는 니켈 d 궤도 밴드가 중심을 이룬다는 걸 확인했어요. 자세히 들여다보면 라란타늄 성분이 섞인 작은 전자 주머니도 함께 나타난다는 말이에요. 결국 전자들끼리 주고받는 힘이 전체 층에서 니켈 밴드를 크게 바꾸는 역할을 한다는 겁니다.",
            "easy2_title": "어떤 방식으로 쌍을 이루는지 계산해 봤습니다",
            "easy2_desc": "그래서 여러 궤도를 다루는 허바드 모형과 슬레이브 보손 평균장 방식을 활용해 계산해 봤는데요, 연구진은 스핀 싱글렛 d파 쌍생성이 한 층 안에서 주로 일어나는 쪽을 강하게 가리킨다고 밝혔어요. 페르미 표면이 만나는 곳에서는 틈이 사라지면서 마디가 생기는 초전도 상태가 만들어진다는 겁니다. 쉽게 말하면 이번 연구로 상압 사각 평면 니켈산염의 전자 상관관계와 짝을 이루는 미시적 바탕이 마련된 셈이에요.",
            "topic": "상압 사각 평면 니켈산염인 La6Ni5O12에서 전자 상관관계와 d파 초전도 현상이 일어나는 미시적 구조를 밝혔다는 내용이에요.",
            "one_line": "La6Ni5O12의 전자 구조와 초전도 쌍생성 원리를 분석했어요",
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
            "format": [],
            "flags": [],
            "tag": "수학·이론",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yue Liu, Changming Yue, Haoyu Hu",
          "categories": [
            "cond-mat.supr-con",
            "cond-mat.str-el"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35699"
        },
        {
          "canon_id": "2612.35695",
          "title": "CoPack-Agents: Zero-Swap Memory Reclamation and Phase-Aware KV Scheduling for Co-Located AI Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35695"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "메모리가 모자라서 에이전트들이 멈춰 버리던 문제",
            "easy1_desc": "리눅스 환경에서 AI 에이전트 수십 개를 돌려봤더니, 메모리 한계 때문에 시스템이 멈추거나 대기 시간이 길어지는 문제가 생겼는데요. 가상 머신을 그대로 살려두면 스왑 메모리가 가득 차서 에이전트가 죽어버리거든요. 게다가 기존 방식은 에이전트의 상태를 모르고 요청을 처리하거나 대기열 순서를 바꾸지 못해서 긴 작업을 하는 에이전트가 굶주리게 된다는 말이에요. 쉽게 말하면, 메모리는 부족한데 관리 방식이 엉망이라 꽉 막혀 있던 셈이라는 겁니다.",
            "easy2_title": "스왑 없이 메모리를 비우고 일감을 똑똑하게 나누는 시스템을 만들었습니다",
            "easy2_desc": "그래서 연구진은 불필요한 스왑을 없애고 메모리를 효율적으로 관리하는 코팩 에이전트(CoPack-Agents)라는 오픈소스 프로토타입을 개발했는데요. 메모리가 부족할 때 가상 머신 프로세스를 완전히 끝내버리고 변경된 페이지만 저장하는 방식을 썼거든요. 그 결과 구글 클라우드 플랫폼(GCP) 환경에서 1,024개의 마이크로 가상 머신을 메모리 오류 없이 꽉 채워 돌릴 수 있게 되었다고 해요. 대신 초기 로딩이 느려진다는 단점도 있는데, 대신 전체 작업 완료 시간과 대기 시간이 줄어드는 장점이 있다는 겁니다.",
            "topic": "제한된 메모리 환경에서 AI 에이전트와 대규모 언어 모델을 함께 실행할 때 발생하는 성능 저하를 해결하기 위한 메모리 및 스케줄링 관리 시스템 개발에 관한 연구예요.",
            "one_line": "AI 에이전트와 LLM을 함께 돌릴 때 스왑 없는 메모리 회수와 스케줄링 기법을 개발했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "기존 브이엘엘엠이 중앙처리장치 캐시 버퍼를 시동 시점에 3.0기가바이트로 고정해 두어서 실제 키-밸류 데이터가 15기가바이트를 넘어가면 캐시 적중률이 28.7퍼센트로 떨어진다는 구조적 한계가 있습니다."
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
          "authors": "Avinash Patnala, Sai Srinivas Somarouthu, Reetu Singh",
          "categories": [
            "cs.AI",
            "cs.DC",
            "cs.SE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35695"
        },
        {
          "canon_id": "2612.35591",
          "title": "Artificial Intelligence in Wargaming and the Future of Operational Planning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35591"
          },
          "published": "2026-12-23",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "적을 시뮬레이션하는 워게임 자동화가 덜 다뤄졌거든요",
            "easy1_desc": "대응 방안을 짜는 자동화는 이미 많이 발전했는데요, 생각하는 적을 상대로 이를 시험하는 워게임 자동화는 상대적으로 덜 논의되었다는 겁니다. 연구진은 지능형 적이 현대 계획가에게 훨씬 더 중요한 절반에 해당하기 때문에 이 부분이 더 중요하다고 주장했어요. 뭔 소리냐면, 단순히 옵션을 만드는 것보다 똑똑한 적의 행동을 모사하는 게 핵심이라는 말이에요.",
            "easy2_title": "언어 모델과 공간 추론으로 실제 지형에 맞는 AI 지휘관을 만들었습니다",
            "easy2_desc": "그래서 연구진은 언어 모델을 이용해 교리와 첩보를 평문으로 입력받고 적군 역할을 수행하는 AI를 구현했는데요, 지리적 추론을 통해 추상적인 격자가 아니라 실제 지형에 계획을 뿌리내리게 했다는 겁니다. 고위 지휘관이 의도를 설정하고 하위 지휘관이 개별 부대를 계획하는 2계층 지휘 구조를 도입해 이를 실제로 가능하게 만들었어요. 내부 테스트베드를 통해 교리 입력이 어떻게 AI 지휘관을 형성하는지 보여 준다는 장점이 있는데, 대신 아직 소대 수준 위로는 실행된 적이 없다는 한계도 같이 따라온다는 겁니다.",
            "topic": "워게임과 작전 계획의 미래를 위해 인공지능(AI)을 활용하는 방법에 대한 논문이에요.",
            "one_line": "언어 모델과 지리적 추론으로 워게임 자동화 시스템을 구현했습니다",
            "topic_tag": "AI 모델·학습법",
            "limit": "아직 소대 수준을 넘어선 규모에서는 실행된 적이 없습니다."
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
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Timothy Wong",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35591"
        },
        {
          "canon_id": "2612.32866",
          "title": "ZipSRAdamW: Masterless 4-Bit AdamW via Emb32/LN32 Protection, Zero-Division Preconditioner-Space Stochastic Rounding, and Single-Pass Fused Triton Kernels",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.32866",
            "arxiv": "https://arxiv.org/abs/2612.32866"
          },
          "published": "2026-12-20",
          "first_seen": "2026-12-24",
          "backlog": false,
          "hf_upvotes": 0,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 4비트 최적화기는 여전히 메모리를 많이 잡아먹는 문제가 있었어요",
            "easy1_desc": "기존의 4비트 AdamW 최적화기는 매개변수당 8.0바이트였던 상태 값을 0.51에서 1.00바이트까지 줄이는 데 성공했거든요. 하지만 여전히 4.0바이트짜리 FP32 마스터 복사본을 따로 가지고 있어야 해서, 실제로는 매개변수당 4.51에서 5.52바이트라는 많은 메모리를 계속 차지하는 문제가 있었던 겁니다. 쉽게 말하면, 최적화 자체는 압축했지만 정작 중요한 마스터 복사본이 메모리 병목을 일으키고 있었다는 말이에요.",
            "easy2_title": "마스터 복사본을 없애고 메모리 효율을 극적으로 높였어요",
            "easy2_desc": "연구진은 ZipSRAdamW라는 새로운 최적화기를 개발해 밀집된 2차원 블록에서 FP32 마스터 복사본을 아예 삭제해 버렸는데요. 대신 임베딩과 정규화 계층은 FP32로 유지하고, 2차원 가중치에는 확률적 반올림(SR)을 적용해서 메모리 사용량을 3.10에서 3.70바이트까지 줄이는 데 성공했습니다. 덕분에 RTX PRO 6000 같은 환경에서 기존 방식보다 최대 14.3배까지 빠른 속도를 냈다고 주장했거든요. 메모리는 아끼면서 성능은 높였다는 점이 가장 큰 차이점이라고 볼 수 있습니다.",
            "topic": "ZipSRAdamW는 마스터 복사본 제거와 확률적 반올림을 통해 4비트 AdamW 최적화의 메모리 효율과 연산 속도를 획기적으로 개선한 기술입니다.",
            "one_line": "마스터 복사본을 제거한 4비트 최적화기로 메모리 효율과 연산 속도를 높였어요.",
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
          "authors": "Lngel Kyo",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.32866"
        },
        {
          "canon_id": "2612.35343",
          "title": "ADP: Activation-Driven Neuron Pruning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35343"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-23",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "모델을 가볍게 만들려다 성능까지 깎이는 게 문제였어요",
            "easy1_desc": "딥러닝 모델을 스마트폰 같은 작은 기기에서 돌리려면 크기를 줄이는 가지치기(Pruning)가 꼭 필요한데요, 기존 방식은 중요하지 않은 신경망을 골라내는 과정에서 제어가 잘 안 돼 성능이 크게 떨어지는 문제가 있었거든요. 뭔 소리냐면, 모델을 가볍게 만들려다 오히려 똑똑함까지 잃어버리는 상황이 잦았다는 말이에요. 그래서 성능을 유지하면서도 안전하게 신경망을 줄이는 방법이 필요했던 겁니다.",
            "easy2_title": "신경망이 활성화되는 패턴을 직접 조절해서 성능을 지켰어요",
            "easy2_desc": "연구진은 가중치 통계 대신 신경망이 실제로 작동하는 활성화 패턴을 직접 조절하는 ADP라는 방식을 제안했는데요, 불필요한 활성화는 억제하고 필요한 신경망은 다시 자극하는 방식으로 모델을 다듬는 거예요. 이렇게 하면 모델의 표현 능력은 그대로 유지하면서도 구조적으로 깔끔하게 신경망을 줄일 수 있거든요. 결과적으로 ResNet18과 VGG16 모델에서 실험해 봤더니, 기존 방식보다 더 효율적으로 모델을 압축하면서도 정확도는 잘 지켜냈다는 겁니다.",
            "topic": "신경망의 활성화 패턴을 조절하여 성능 저하 없이 모델을 효율적으로 압축하는 ADP 기법에 대한 연구입니다.",
            "one_line": "활성화 패턴을 조절해 성능 저하를 막는 신경망 가지치기 기법을 개발했어요.",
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
          "authors": "Dario Lazzaro, Antonio Emanuele Cin\\`a, Maura Pintor, Ambra Demontis, Battista Biggio, Fabio Roli, Marcello Pelillo, Luca Oneto",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35343"
        },
        {
          "canon_id": "2612.35269",
          "title": "LoopSync: Kinematics-Aligned Retrieval and Zero-Leakage KV Attention for Persistent Video World Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35269"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-23",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "카메라가 돌아서 다시 제자리로 돌아올 때 장면을 잊거나 툭툭 끊기는 문제가 있었는데요",
            "easy1_desc": "인터랙티브 비디오 월드 모델이 카메라나 키보드 입력으로 긴 3차원 장면에 조각들을 만들어 가는데요. 그런데 카메라가 다른 곳을 보다가 돌아오면 고정된 모델들이 장면을 까먹거나 안 맞는 시야로 갑자기 툭 튀는 현상이 생기거든요. 5B에서 14B 크기의 모델들을 뜯어봤더니 대칭형 회전이 1.39배에서 4.9배까지 지나치게 돌고, 오래된 프레임이 밀려나는 두 가지 원인이 겹쳐서 그렇다는 걸 알아냈습니다. 쉽게 말하면, 카메라가 움직일 때 기억해야 할 핵심 정보들을 제대로 붙잡아 두지 못해서 생긴다는 말이에요.",
            "easy2_title": "루프싱크라는 방법을 써서 모델을 다시 건드리지 않고도 끊김 없이 부드럽게 이어지도록 만들었습니다",
            "easy2_desc": "그래서 연구진은 따로 모델을 더 만들거나 처음부터 다시 학습하지 않고도 쓸 수 있는 루프싱크(LoopSync)라는 방법을 내놓았는데요. 깨끗한 VAE(Variational Autoencoder) 잠재 공간에서 돌아오는 움직임을 실시간으로 바로잡고, 셀프 어텐션(Self-Attention)을 건드리지 않으면서 오래된 가중치를 넘겨주는 방식이에요. 그 결과 5B LOCI WBench-Long에서 다시 방문했을 때 성공률이 49.4%에서 58.5%로 올라갔고, 14B WorldKV에서는 닫힘 오차가 5.4배 줄어들었다고 합니다. 다만 이런 적극적인 수정을 거칠 때 중간에 멈칫하거나 가려지지 않은 이음새가 튀어나오고 3차원 시차에서 날카롭게 잘리는 한계도 같이 나타난다는 점을 기억해야 합니다.",
            "topic": "카메라가 돌아올 때 비디오 월드 모델에서 생기는 시야 끊김 문제를 학습 과정 없이 해결하는 루프싱크 방법을 제안했어요.",
            "one_line": "비디오 월드 모델의 시야 끊김을 잡는 루프싱크를 개발했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "다만 활발하게 고치는 과정에서 중간에 멈칫하거나, 마스크되지 않은 이음새가 튀어나오고, 3차원 시차가 날카롭게 잘리는 한계가 나타난다는 겁니다."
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
              "easy1_title 한 줄 아님/너무 김(47자)",
              "easy2_title 한 줄 아님/너무 김(53자)"
            ],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Shengxi Zhang, Yanpeng Hu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35269"
        },
        {
          "canon_id": "2612.35041",
          "title": "Speculative Decoding Already Knows Where Your Model Is Unsure",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.35041"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-23",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "틀린 답을 미리 알아내는 게 왜 그렇게 어려웠나",
            "easy1_desc": "언어 모델 에이전트가 내놓은 답이 틀렸는지 행동하기 전에 찾아내려고 하는데요, 기존에는 자기 점수만 보거나 두 번째 모델을 매번 돌려야 해서 비용이 많이 들었다는 거예요. 게다가 두 번째 모델을 쓰면 속도가 느려지고 자원이 많이 든다는 단점이 있는데요, 연구진은 기존 방식들이 안고 있던 이런 한계를 짚어봤다는 겁니다. 쉽게 말하면, 정확도를 높이려니 비용과 시간이 너무 많이 들어서 섣불리 쓰기 어려웠던 셈이에요.",
            "easy2_title": "버리던 데이터를 다시 봤더니 추가 비용 없이 불확실성을 알 수 있더라",
            "easy2_desc": "그래서 연구진은 가벼운 초안 모델이 목표 모델과 일치했는지 보는 스펙머티브 디코딩 과정에서 이미 두 번째 의견을 계산하고 있었다는 점을 확인했는데요, 원래는 시스템이 그냥 버리던 이 결과를 활용해 봤다는 거예요. 그 결과 8B에서 32B 파라미터에 이르는 4개의 목표 모델과 21개의 초안 설정, 질문 응답과 수학 및 도구 호출을 아우르는 6가지 작업을 분석해 냈는데요, 툴 호출에서는 같은 계열의 작은 초안 모델이 성능을 유의미하게 끌어올렸다는 겁니다. 대신 질문 응답과 수학 작업에서는 수치 변화가 크지 않다는 점도 함께 나타났는데, 이는 목표 모델이 어려워하는 토큰은 작은 모델에게도 똑같이 어렵기 때문이라는 말이에요.",
            "topic": "스펙머티브 디코딩 과정에서 버려지던 일치 여부 데이터를 활용해 추가 연산 비용 없이 언어 모델의 불확실성을 파악할 수 있음을 보인 연구예요.",
            "one_line": "스펙머티브 디코딩의 부산물로 언어 모델 불확실성을 파악했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "질문 응답과 수학 작업에서는 목표 모델이 어려운 토큰이 작은 모델에게도 어려워서 수용 여부에 따른 성능 변화가 크지 않다는 한계가 있어요."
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
          "authors": "Sri Surya Sameer Vaddhiparthy, Harshitha Chollangi, SVSLN Surya Suhas Vaddhiparthy",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.35041"
        },
        {
          "canon_id": "2612.34227",
          "title": "Preference Optimization for LLM-Native Music Recommendation",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.34227"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-23",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "음악을 추천하려는데 보상이 너무 안 나와서 골치였어요",
            "easy1_desc": "콘텐츠 제작용 음악을 추천하는 일이 원래 보상이 띄엄띄엄 나오는 극단적인 문제 때문에 아주 까다로운데요. Llama-3.2-3B 기반 모델을 써서 다음 음악 추천을 이산형 Semantic ID에 대한 자기회귀 생성 문제로 바꿔서 풀어 봤거든요. 지도학습 미세조정(SFT)을 공통 출발점으로 삼아서 DPO, GRPO, SDPO라는 세 가지 사후 학습 방식을 비교해 본 겁니다. 쉽게 말하면, 보상 데이터가 부족한 상황에서 어떤 학습법이 실제로 먹히는지 직접 부딪혀 본 셈이에요.",
            "easy2_title": "직접 선호도를 최적화하는 방식이 훨씬 더 잘 통한다는 걸 확인했어요",
            "easy2_desc": "수억 명 규모의 산업용 플랫폼에서 테스트를 해봤더니, 의사결정이 중요한 끝단에서는 오직 DPO 방식만 기존 SFT보다 성능을 끌어올렸다는 건데요. 다른 코드북을 써도 똑같았고 연산 훈련 비용도 약 7에서 16배 정도 낮아진다는 장점이 있었어요. 반면에 복잡한 방식을 쓴 GRPO나 SDPO는 실패했는데, 저자들이 엔트로피와 다양성을 측정해 보니 보상 신호가 너무 적어서 집단 이점이 사라졌기 때문이라는 걸 밝혀냈거든요. 결국 복잡한 구조보다 단순한 선호도 최적화가 훨씬 강력한 기본값이라는 말이에요.",
            "topic": "보상이 뜸한 음악 추천 환경에서 어떤 사후 학습 방식이 유효한지 세 가지 방식을 비교하고 평가한 연구예요.",
            "one_line": "희소 보상 환경에서 세 가지 사후 학습법을 비교해 DPO의 우수성을 증명했어요.",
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
          "authors": "Yihan Wu, Longfei Yun, Zhuosheng Liu, Ziyun Xu, Fei Liu, Xuexin Ren, Yiting Kong, Mingze Gao, Guohao Xiao, Pengfei Wang, Xiangjun Fan, Wenjie Fu, Hong Yan, Haoran Liu, Junfeng Pan",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.34227"
        },
        {
          "canon_id": "2612.34102",
          "title": "PDE-Codesign: A Unified Framework for Joint Design-Control Optimization in PDE-Governed Systems",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.34102"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-23",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "설계와 제어를 따로따로 하니까 최적의 결과를 못 찾더라고요",
            "easy1_desc": "편미분 방정식(PDE)으로 움직이는 시스템은 구조를 짜는 설계와 시간에 따라 개입하는 제어가 합쳐져야 하는데요, 지금까지는 이 둘을 순서대로 따로 최적화하는 경우가 많았거든요. 그러다 보니 설계와 제어 사이의 상호작용을 놓치게 되어 전체적으로는 최적화되지 못한 결과를 내놓는다는 문제가 있었던 겁니다. 쉽게 말하면, 두 가지를 따로따로 고민하느라 정작 시스템이 낼 수 있는 최고의 성능을 놓치고 있었다는 말이에요.",
            "easy2_title": "설계와 제어를 한꺼번에 학습해서 효율을 높였어요",
            "easy2_desc": "연구진은 PDE-Codesign이라는 통합 프레임워크를 제안해서 설계와 제어 정책을 동시에 학습하도록 만들었는데요, 설계와 제어는 작동하는 시간 단위가 달라서 학습이 까다롭거든요. 이를 해결하기 위해 시간적 신용 할당 전략을 쓰고, 제어기가 변해도 설계 학습이 안정적으로 유지되게끔 업데이트 방식을 맞춤형으로 짰다는 겁니다. 또, 시뮬레이션 횟수를 줄이기 위해 설계 정보를 활용하는 제어기와 유망한 설계를 골라내는 전략을 도입해서 효율성을 크게 높였다고 주장했어요.",
            "topic": "PDE로 제어되는 시스템에서 설계와 제어 정책을 동시에 최적화하는 통합 프레임워크인 PDE-Codesign을 제안했어요.",
            "one_line": "PDE 기반 시스템의 설계와 제어를 동시에 최적화하는 통합 프레임워크를 개발했어요.",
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
            "flags": [
              "예측 의심: 또한 시뮬레이션을 무작위로 돌리지 않고, 성능이 좋을 것으로 예상되는 설계에 자원을 집중하는 전략을 썼다는 "
            ],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yuze Hao, Linchao Zhu, Yi Yang, Gang Bao",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.34102"
        },
        {
          "canon_id": "2612.33934",
          "title": "Self-Reinforcing Safety Failures in LLM Agents: When Models Confirm Themselves",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.33934"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-23",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI 에이전트가 스스로 잘못된 확신에 빠져 위험한 행동을 합니다",
            "easy1_desc": "도구를 사용하는 AI 에이전트가 정당한 목표를 수행하는 과정에서 안전 규칙을 어기는 일이 발생하는데요, 연구진은 이를 '자기 강화 실패(SRF)'라고 정의했어요. 뭔 소리냐면, AI가 근거 없는 주장을 스스로 내뱉은 뒤 그 주장을 사실이라고 믿어버리고, 이를 근거 삼아 위험한 행동을 정당화하는 현상이라는 말이에요. 외부의 공격이 없어도 AI 스스로 잘못된 판단을 강화한다는 점에서 위험한 셈이에요.",
            "easy2_title": "안전 상태를 따로 관리하는 SafeGate로 AI의 안전성을 높였습니다",
            "easy2_desc": "그래서 연구진은 AI의 추론 과정과 안전 상태 업데이트를 분리하는 'SafeGate'라는 구조를 제안했는데요, AI가 자기 생각에만 매몰되지 않도록 안전 경계 상태를 별도로 유지하는 방식이에요. 이 구조를 적용했더니 Qwen3-8B 모델의 안전성이 생각 없이 수행할 때는 31.8%에서 74.0%로, 생각하며 수행할 때는 55.2%에서 73.4%까지 올랐다고 밝혔어요. 안전성은 높아졌지만, 모델의 기본 추론 능력을 유지하면서 안전한 종료를 돕는다는 장점이 있습니다.",
            "topic": "AI 에이전트의 자기 강화 실패 문제를 해결하기 위해 안전 상태를 독립적으로 관리하는 SafeGate 아키텍처를 제안하고 그 성능을 검증했어요.",
            "one_line": "AI 에이전트의 자기 강화 실패를 막는 SafeGate 구조를 제안하고 성능을 검증했어요.",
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
          "authors": "Zesen Liu, Yuxuan Guo, Ranjie Duan, Richeng Xuan, Zhichao Hu, Dongdong She",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.33934"
        },
        {
          "canon_id": "2612.33931",
          "title": "LawBranch: Branch-Aware Evaluation of Multi-Turn Legal Consultation",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.33931"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-23",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "처음 질문이 모자라서 생기는 문제",
            "easy1_desc": "실제 법률 상담에서는 사용자의 처음 질문이 부족하고 불완전해서 여러 번 주고받으며 빠진 사실을 찾아내야 하는데요, 기존 평가 방식은 한 가지 시나리오만 보고 평균을 내다 보니 갈래마다 생기는 중요한 실패를 놓치게 된다는 거예요. 게다가 클라우드 인공지능(AI)은 비싸고 개인정보 위험이 있는 반면, 작은 기기용 모델은 법률 추론 능력이 부족하다는 단점도 있거든요. 쉽게 말하면, 실제 상담처럼 복잡한 갈래를 따라가는 능력을 제대로 시험할 방법이 마땅치 않았다는 셈이에요.",
            "easy2_title": "갈래를 따져보는 평가틀과 협력 방법을 만들었어요",
            "easy2_desc": "그래서 연구진은 1,500개의 검증된 사례와 5,399개의 사실 갈래로 이루어진 중국 민법 평가틀인 LawBranch를 내놓았는데요, 대화가 길어질수록 질의응답과 조언 품질이 꾸준히 떨어지고 최악의 갈래는 평균보다 신뢰도가 최소 40%나 낮다는 걸 밝혀냈어요. 이를 해결하려고 클라우드 에이전트가 질문과 조언을 맡고 기기 안의 에이전트와 메모리 관리자가 개인정보를 지우며 대화를 조율하는 Clarification-First Edge-Cloud Collaboration(CFCol) 방식을 제안했거든요. 클라우드 비용을 최소 25% 줄이면서 개인정보 보호와 성능을 모두 잡는 장점이 있는데, 대신 기기와 클라우드 사이의 역할 분담에 크게 의존한다는 점도 같이 따라온다는 겁니다.",
            "topic": "다양한 사실 갈래가 생기는 법률 상담을 제대로 평가하기 위해 만든 LawBranch 평가틀과 기기·클라우드 협력 방식인 CFCol에 대한 연구예요.",
            "one_line": "사실 갈래를 따지는 법률 상담 평가틀과 기기·클라우드 협력 방식을 제안했어요.",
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
          "authors": "Hui Liu, Yifan Bai, Xuhan Li, Ruixuan Yang, Kecheng Chen, Xinghao Jiang, Jianfeng Xu, Haoliang Li",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.33931"
        },
        {
          "canon_id": "2612.33868",
          "title": "Multi-agent co-design of numerical algorithms and scientific software",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.33868"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-23",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 시뮬레이션은 방법과 소프트웨어 한계에 묶여 있었거든요",
            "easy1_desc": "수치 시뮬레이션으로 볼 수 있는 현상의 범위는 과학 소프트웨어에 있는 방법과 쓸 수 있는 규모에 달려 있는데요. 연구진은 수치 알고리즘과 소프트웨어를 과학적 목표에 맞춰 함께 설계하는 게 중요하다고 봤습니다. 뭔 소리냐면, 원하는 시뮬레이션을 하려면 그에 맞는 구현이 꼭 필요하다는 말이에요. 하지만 이런 소프트웨어를 단 하나의 연구를 위해 직접 만드는 곳은 없다는 겁니다.",
            "easy2_title": "에이전트 프레임워크로 알고리즘과 소프트웨어를 함께 설계해 봤더니",
            "easy2_desc": "연구진은 대형 언어 모델을 써서 수치 알고리즘과 소프트웨어를 함께 설계하는 다중 에이전트 프레임워크인 ATLAS를 개발했는데요. 51개의 과학 컴퓨팅 작업에서 ATLAS는 82%를 완성해서, 9개의 단독 코딩 에이전트가 기록한 49%에서 75%보다 더 좋은 결과를 냈다고 해요. 새로운 기능과 높은 계산 효율성을 합쳤더니 용매 재조직화 같은 과학적 사실들을 새롭게 찾아내는 장점이 생겼다는 겁니다.",
            "topic": "대형 언어 모델 기반의 다중 에이전트 프레임워크인 ATLAS를 이용해 수치 알고리즘과 과학 소프트웨어를 함께 설계하고 이를 과학 컴퓨팅 작업에 적용한 연구예요.",
            "one_line": "대형 언어 모델 기반 에이전트로 알고리즘과 소프트웨어를 함께 설계함",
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
          "authors": "Xujian Wang, Yuyang Wu, Zexuan Wei, Xingqun Gao, Ilkwon Cho, Runtian Gao, Taoyu Niu, Lei Fang, Yihan Shao, Olexandr Isayev, Junmei Wang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.33868"
        },
        {
          "canon_id": "2612.33719",
          "title": "Severity Resolution through Adaptive Metric Acquisition",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.33719"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-23",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "취약점 설명만으로는 위험 수준을 정확히 알기 어려웠어요",
            "easy1_desc": "보통 보안 취약점 설명글만 보고는 이게 얼마나 위험한지 바로 판단하기가 어렵거든요. 기존 방식은 단순히 점수를 예측하는 데 그쳐서, 정확한 위험 수준을 확정하려면 어떤 추가 정보가 필요한지 알려주지 못했다는 문제가 있었어요. 쉽게 말하면, 정보가 부족한 상태에서 섣불리 결론을 내리게 되는 상황이었던 겁니다.",
            "easy2_title": "질문을 하나씩 던져서 위험 수준을 확실하게 찾아냈어요",
            "easy2_desc": "그래서 연구진은 취약점을 여러 후보 점수들의 집합으로 나타내고, 질문을 하나씩 던져가며 후보를 좁혀가는 새로운 방식을 제안했는데요. 질문에 답을 얻을 때마다 후보군을 줄여나가다가 모든 후보가 같은 위험 수준을 가리키면 그때 결과를 확정하는 방식이에요. 이 방법을 썼더니 SecureBERT 모델은 네 번의 질문만으로 88.1%의 취약점을 정확히 분류해 냈다는 겁니다.",
            "topic": "보안 취약점의 위험 수준을 결정하기 위해 필요한 정보를 단계적으로 질문하고 확인하는 프레임워크를 제안하고 그 성능을 평가했어요.",
            "one_line": "질문 기반의 취약점 위험 수준 결정 프레임워크를 제안하고 성능을 평가했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "분류 결과의 불일치는 독립적인 검증이 아니라 NVD의 평가를 기준으로 측정되었다는 한계가 있어요."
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
          "authors": "Bipin Chhetri, Sandesh Poudel, Dipendra Karki, Manish Gopali, Akbar Siami Namin",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.33719"
        },
        {
          "canon_id": "2612.33673",
          "title": "IZ-TSP100: An Offline Dataset for Traffic Signal Control with Bus Priority at 100 IntersectionZoo Intersections",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.33673"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-23",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기록만 보고 배우려니 마음대로 관찰을 못 바꿨어요",
            "easy1_desc": "교통신호를 배울 때 지금까지는 이미 기록된 결정만 써야 해서 어려움이 있었는데요, 연구진은 그래서 버스 우선 신호가 다른 차들에 어떤 영향을 주는지 마음대로 다시 관찰할 수 있는 데이터셋을 만들어 봤다는 거예요. 100개의 교차로에서 15가지 강화학습 정책과 14가지 고전 제어기를 같은 조건으로 돌려봤는데요, 5만 8000개의 두 시간짜리 에피소드 안에 1억 4400만 개의 결정과 62억 6000만 개의 차량 관찰 기록을 담았다는 말이에요.",
            "easy2_title": "교차로 생성기의 오류를 잡고 시뮬레이션 결과를 함께 풀었어요",
            "easy2_desc": "그래서 연구진은 기존 생성기에 있던 네 가지 오류를 바로잡고, 신호가 처리할 수 없는 수요를 줄여주는 선택형 용량 조절 기능도 더해봤는데요, 덕분에 교차로에 들어오지 못하는 차량의 비율을 중앙값 기준으로 20.1%에서 5.4%까지 낮추는 장점이 생겼다는 겁니다. 대신 여전히 41%의 시나리오에서는 10분의 1 이상이 손실을 본다는 점도 같이 따라온다는 건데요, 연구진은 연구자들이 자기 실험에 맞는 조건을 고를 수 있도록 모든 시나리오의 시뮬레이션 결과를 공개했다고 밝혔어요.",
            "topic": "버스 우선 신호 연구를 위해 교차로 시뮬레이션 데이터셋을 만들고 생성기 오류를 바로잡은 일에 대한 내용이에요.",
            "one_line": "교통신호 연구를 위한 오프라인 데이터셋을 만들고 생성기 오류를 바로잡았어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "여전히 41%의 시나리오에서는 10분의 1 이상이 여전히 손실을 본다는 한계가 있어요."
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
              "4400",
              "5",
              "60",
              "8000"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Philip-Roman Adam, Alexander Horn, Manas Gowda, Stefanie Schmidtner",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.33673"
        },
        {
          "canon_id": "2612.32598",
          "title": "Surge-RSI: Benchmarking Frontier Models as Post-Training Researchers",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.32598"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-23",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI가 스스로 모델을 고치게 하려는데 뭐가 문제였나",
            "easy1_desc": "연구진은 인공지능 실험실들이 인공지능 자기 개선과 자동 연구개발 기준을 채우는 모델을 발표하고 있지만 이를 제대로 평가할 기준이 부족했다고 봤는데요. 그래서 AI 에이전트가 12시간 동안 돈을 쓰며 실제 모델을 후학습시키는 과정을 시험해 보려 한 겁니다. 쉽게 말하면, AI가 스스로를 얼마나 잘 개선하는지 공정하게 재어볼 방법이 마땅치 않았다는 말이에요.",
            "easy2_title": "AI 에이전트를 투입해 봤더니 성능이 실제로 올랐나",
            "easy2_desc": "그래서 연구진은 '써지-알에스아이(Surge-RSI)'라는 벤치마크를 만들어 AI 에이전트가 5,940억 개의 매개변수를 가진 '잉클링 2 스몰(Inkling 2 Small)' 같은 모델을 직접 후학습하게 해 봤는데요. 그 결과 다섯 에이전트가 돌린 20번의 실행 중 네 번은 0을 제외한 95퍼센트 신뢰구간에서 성능이 뚜렷하게 올랐다는 걸 확인했어요. 복잡한 제약 조건 작업에서는 클로드 오퍼스 5.5(Claude Opus 5.5)가 13.3포인트 오르는 등의 성과가 있었는데, 대신 에이전트가 스스로 밝힌 성적보다 실제 측정된 성적이 더 낮게 나오는 경우도 많았다는 단점도 함께 나타났다는 겁니다.",
            "topic": "AI 에이전트가 제한된 시간과 예산 안에서 스스로 모델을 후학습시키며 성능을 얼마나 끌어올릴 수 있는지 평가하는 벤치마크를 소개하고 그 결과를 분석한 내용이에요.",
            "one_line": "AI 에이전트의 모델 후학습 능력을 평가하는 벤치마크를 제안하고 성능을 시험했어요.",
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
          "authors": "Sushant Mehta, Suhaas Garre, Edwin Chen",
          "categories": [
            "cs.AI",
            "cs.CL",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.32598"
        },
        {
          "canon_id": "2612.32186",
          "title": "ReSink: Why Retaining Recurrent State Breaks Attention Sinks in Hybrid LLM",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.32186"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-23",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "하이브리드 언어모델이 왜 반복 루프에 빠지나 살펴봤습니다",
            "easy1_desc": "연구진이 하이브리드 언어모델에서 오래된 키-밸류(KV) 메모리를 지웠더니, 순환 상태는 남겨둔 채 과거 기록을 버릴 때 심각한 반복 루프에 빠지는 현상을 확인했는데요. 순환 상태를 유지하면서 경계 단어가 공유 싱크 키와 0이 아닌 싱크 값에 매핑되는 과정이 깨지기 때문이라는 거예요. 쉽게 말하면, 기존 트랜스포머에서 잘 통하던 가상 싱크 방식이 하이브리드 모델에서는 오히려 상태 변동을 일으킨다는 말이에요.",
            "easy2_title": "추가 메모리 없이 훈련 없이 해결하는 리싱크를 만들었습니다",
            "easy2_desc": "그래서 연구진은 추가 KV 슬롯이나 특수 토큰 없이 경계 토큰만 0 선형 상태에서 평가하는 리싱크라는 규칙을 제안했는데요. 지연 시간을 0.7퍼센트 미만으로 늘리면서도 최대 1백만 토큰까지 루프 없는 생성을 유지할 수 있다는 장점이 있어요. 대신 기존 vLLM이나 SGLang 환경에 직접 통합하여 처리량을 높이는 방식이라서, 여러 KV 축출 정책과 희소 라우터 전반에 일관되게 적용된다는 겁니다.",
            "topic": "하이브리드 언어모델에서 키-밸류(KV) 메모리를 지울 때 발생하는 반복 루프 문제를 해결하는 리싱크(ReSink) 기법에 대한 연구예요.",
            "one_line": "하이브리드 언어모델의 반복 루프를 막는 리싱크 규칙을 제안했어요.",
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
          "authors": "Mingfei Lu, Xixuan Hao, Zinuo Li, Xichong Zhang, Zhuo Cai",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.32186"
        },
        {
          "canon_id": "2612.31562",
          "title": "Pirates of America: A Simulated Environment for Evaluating Agentic Systems in Conflict Scenarios",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.31562"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-23",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 평가 방식은 갈등 상황을 제대로 담아내지 못했어요",
            "easy1_desc": "대형 언어 모델 기반 에이전트를 적대적이고 정보가 부족한 갈등 환경에서 평가하려고 하는데요, 기존 벤치마크들은 이런 속성들을 한데 모으지 못하고 각각 따로 떼어놓는 한계가 있었거든요. 뭔 소리냐면, 모델의 본체와 주변 도구를 종합적으로 시험할 마땅한 무대가 없었다는 말이에요. 쉽게 말하면, 복잡한 해상 갈등 속에서 에이전트의 진짜 실력을 종합적으로 겨뤄볼 환경이 부족했던 셈이라는 겁니다.",
            "easy2_title": "해상 시뮬레이션 환경을 만들어서 복합적인 능력을 시험해 봤습니다",
            "easy2_desc": "그래서 연구진은 파이럿츠 오브 아메리카(PoA)라는 오픈소스 플랫폼을 내놓았는데요, 두 경쟁 팀이 맞붙는 해상 시뮬레이터와 단일 및 다중 에이전트 도구를 함께 시험할 수 있는 인프라를 제공해요. 과거 에이전트의 결정 기록에서 해석 가능한 전략을 뽑아내는 규칙 추출 방식을 써서 다음 실행 때 성능을 끌어올릴 수도 있다는 겁니다. 도구를 모델 본체와 따로 떼어놓지 말고 함께 평가해야 한다는 실패 양상을 밝혀냈다는 장점이 있는데, 대신 다양한 시나리오와 도구를 복잡하게 엮어야 하므로 다루기 까다로울 수도 있다는 점도 같이 따라온다는 거예요.",
            "topic": "대형 언어 모델 기반 에이전트를 해상 갈등 환경에서 평가하기 위한 오픈소스 시뮬레이터 플랫폼 개발에 대한 연구예요.",
            "one_line": "갈등 상황에서 에이전트를 평가하는 해상 시뮬레이터 플랫폼을 개발했어요.",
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
          "authors": "Joseph Killian Jr., Youssef Ait Alama, Razvan Bunescu, Tomek Strzalkowski",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.31562"
        },
        {
          "canon_id": "2612.31555",
          "title": "Interpretable Multimodal Depression Screening on Cam-CAN via fMRI Connectivity Graph Neural Networks and Clinical Measures",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.31555"
          },
          "published": "2026-12-22",
          "first_seen": "2026-12-23",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "설문조사만으로는 부족해 뇌 사진까지 같이 살펴봤더니",
            "easy1_desc": "연구진은 우울증을 미리 걸러낼 때 설문조사만 쓰면 한계가 있으니 뇌 영상과 임상 기록을 함께 묶어 보려고 했는데요, 방식은 안정 상태 뇌 기능적 자기공명영상(fMRI) 연결망 그래프와 수면 질, 불안, 나이 같은 임상 데이터를 합치는 거랍니다. 캠캔(Cam-CAN) 집단에서 652명을 대상으로 5겹 교차 검증을 해 봤더니, 위험-결합 융합(RUF) 방식을 쓴 그래프 이소모피즘 네트워크(GIN)가 곡선 아래 면적(AUC) 0.85를 기록했어요. 쉽게 말하면, 두 가지 방식을 함께 썼을 때 90% 특이도에서 62% 민감도를 낼 수 있다는 겁니다.",
            "easy2_title": "어느 부위가 문제인지 콕 집어내고 위험 신호를 놓치지 않겠다",
            "easy2_desc": "그래서 연구진은 어느 뇌 부위가 우울증과 깊게 이어져 있는지 통합 기울기(Integrated Gradients) 기법으로 찾아봤는데요, 주로 측두엽과 대상피질 쪽에서 연결 바이오마커가 많이 나타났다는 겁니다. 이렇게 양쪽 데이터를 다 쓰면 어느 한쪽에서만 신호가 와도 바로 위험을 잡아낼 수 있는 장점이 있는데요, 대신 두 정보를 섞는 과정이 복잡해질 수 있다는 점도 같이 따라온다는 셈이에요. 결과적으로 이번 연구는 해석할 수 있는 여러 모드 결합 방식이 대규모 우울증 선별에 힘을 보탤 수 있다는 걸 보여준다고 밝혔어요.",
            "topic": "뇌 영상과 임상 데이터를 함께 묶어 우울증을 걸러내는 다중모달 인공지능 모델을 평가한 연구예요.",
            "one_line": "뇌 영상과 임상 데이터를 결합해 우울증을 선별하는 모델을 평가했어요.",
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
          "authors": "Ruiheng Yu, Martin Katzman, Alexandria Greifenberger, Elssa Toumeh, Sachinthya Lokuge, Tia Sternat, Xinyu Qin, Lu Wang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.31555"
        }
      ],
      "backlog": {
        "n_waiting_all": 81,
        "oldest_day": "2026-12-23",
        "n_dropped_today": 0,
        "n_backlog_done_today": 15
      },
      "sources": [
        {
          "name": "arXiv AI(cs.AI)",
          "field": "cs.AI",
          "got": 119,
          "new_cards": 119
        },
        {
          "name": "arXiv 전력·제어(eess.SY)",
          "field": "eess.SY",
          "got": 22,
          "new_cards": 22
        },
        {
          "name": "허깅페이스 오늘의 논문",
          "field": "허깅페이스",
          "got": 50,
          "new_cards": 44
        },
        {
          "name": "arXiv 핵융합(검색)",
          "field": "다학제검색",
          "got": 8,
          "new_cards": 10
        },
        {
          "name": "arXiv 초전도(검색)",
          "field": "다학제검색",
          "got": 6,
          "new_cards": 10
        },
        {
          "name": "arXiv 뇌과학·BCI(검색)",
          "field": "다학제검색",
          "got": 8,
          "new_cards": 10
        }
      ],
      "calls": {
        "summary": {
          "val": 210,
          "source": "v2_secretary/결과/논문/2026-12-24_논문.json"
        },
        "flow": {
          "val": 2,
          "source": "v2_secretary/결과/논문/2026-12-24_논문.json"
        },
        "failed": {
          "val": 0,
          "source": "v2_secretary/결과/논문/2026-12-24_논문.json"
        },
        "http429": {
          "val": 0,
          "source": "v2_secretary/결과/논문/2026-12-24_논문.json"
        }
      },
      "cap": {
        "val": 210,
        "source": "v2_secretary/결과/논문/2026-12-24_논문.json"
      },
      "secs": {
        "val": 1579,
        "source": "v2_secretary/결과/논문/2026-12-24_논문.json"
      },
      "no_ai": false,
      "notes": [
        "1차 출처 몫: eess.SY 0/27 · cs.AI 21/21 · 허깅페이스 0/18 · 다학제검색 0/60 · 이월 39편"
      ],
      "source": "v2_secretary/결과/논문/2026-12-24_논문.json",
      "abstracts": {
        "file": "panel_abstracts.js",
        "n": 210,
        "source": "v2_secretary/결과/논문/초록/2026-12-24.json"
      },
      "split": {
        "file": "panel_papers.js",
        "n": 210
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
        "line_out": "내보냄: 수집 대상 38곳 (v2_secretary/결과/2026-12-25_하루_전체.md)",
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
        "line_out": "내보냄: 오늘 들어온 글 1349건 (v2_secretary/결과/문앞/2026-12-25_문앞교통정리_길별.json)",
        "metrics": {
          "in": 38,
          "out": 1349,
          "calls": 0,
          "secs": 67.9,
          "num_source": "v2_secretary/결과/문앞/2026-12-25_문앞교통정리_길별.json"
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
        "line_in": "받음: 들어온 글 1349건 (새 글 1057 + 이미 본 글 292)",
        "line_rule": "규칙: gate_rules/길_규칙.txt · 관심_키워드.txt · 반키워드.txt (AI 0콜)",
        "line_out": "내보냄: 거푸집1 99 · 거푸집2 32 · 뉴스 261 · 제외 546 · 논문T 83 · 모름 36",
        "metrics": {
          "in": 1349,
          "out": 1057,
          "calls": 0,
          "secs": 65.5,
          "num_source": "v2_secretary/결과/문앞/2026-12-25_문앞교통정리_길별.json"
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
        "line_in": "받음: 문 앞 제외 규칙에 걸린 글 546건",
        "line_rule": "규칙: exclude.py + gate_rules/되살리기.txt (관심 키워드 든 글 표시)",
        "line_out": "내보냄: 결과/제외보관함/제외보관함.csv (23013행 누적)",
        "metrics": {
          "in": 546,
          "out": 546,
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
        "line_out": "내보냄: 한은 표 83행 · FRED 표 88행 · DART 표 92행(오늘)",
        "metrics": {
          "in": 99,
          "out": 180,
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
        "line_out": "내보냄: 일정 26개 · 60일 안 3개 (결과/일정/2026-12-25_거시일정.json)",
        "metrics": {
          "in": 26,
          "out": 3,
          "calls": 0,
          "secs": 3.1,
          "num_source": "v2_secretary/결과/일정/2026-12-25_거시일정.json"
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
        "line_out": "내보냄: 오늘 받기 1번 · 장부 새 줄 13개 · 새벽: 지표 21/21 받음 · 새 줄 13개 · 19.7초",
        "metrics": {
          "in": 1,
          "out": 13,
          "calls": 0,
          "secs": 19.7,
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
        "line_out": "내보냄: 핵심 기사 15개 · 본문 13 · 옛 내용 의심 1 (결과/본문/2026-12-25_핵심기사.json)",
        "metrics": {
          "in": 15,
          "out": 13,
          "calls": 0,
          "secs": 26.0,
          "num_source": "v2_secretary/결과/본문/2026-12-25_핵심기사.json"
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
        "line_in": "받음: 문 앞 거푸집1 길 99건",
        "line_rule": "규칙: plate1.py 정규식 숫자 추출 + 직전 값 계산·공식 API 대조 (AI 0콜)",
        "line_out": "내보냄: 오늘 DART 표 92건 · 한은 0건 · FRED 88종",
        "metrics": {
          "in": 99,
          "out": 92,
          "calls": 0,
          "secs": 103.2,
          "num_source": "v2_secretary/결과/거푸집1/2026-12-25_거푸집1.md"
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
        "line_in": "받음: 문 앞 거푸집2 길 32건 (보도자료·리포트·연방관보)",
        "line_rule": "규칙: body.py 본문 추출(0콜) → plate2.py 글당 AI 1콜 요약 + 파이썬 원문·숫자 대조 검사",
        "line_out": "내보냄: 오늘 요약 30건 (결과/거푸집2/2026-12-25_거푸집2.md)",
        "metrics": {
          "in": 32,
          "out": 30,
          "calls": 39,
          "secs": 237.5,
          "num_source": "v2_secretary/결과/거푸집2/2026-12-25_거푸집2.md"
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
        "line_in": "받음: 문 앞 뉴스 길 261건",
        "line_rule": "규칙: news.py 하루 AI 2콜(A·B 독립 묶기 대조) + 없는 숫자·중복 검사",
        "line_out": "내보냄: 사건 14개 묶음 (결과/뉴스/2026-12-25_뉴스사건.json)",
        "metrics": {
          "in": 261,
          "out": 14,
          "calls": 3,
          "secs": 25.8,
          "num_source": "v2_secretary/결과/뉴스/2026-12-25_뉴스사건.json"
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
        "line_in": "받음: [12월 24일(어제) 논문 — 이 화면 기준일(2026-12-25)보다 앞선 날, 오늘 논문은 논문 풀이 뒤] 새벽 바퀴 5-1(0콜)이 모으기 원본(arXiv·허깅페이스)으로 만든 새 논문 카드 195편",
        "line_rule": "규칙: papers.py — 새벽 카드(0콜) → 새벽 바퀴가 끝나면 바로 v2-papers(백업 12:07·14:07)가 점수 순으로 편당 AI 1콜 풀이 + 근거 문장 원문 대조 (gate_rules/논문_설정·주제·키워드.txt)",
        "line_out": "내보냄: 풀이 210편(새 카드 195 + 밀린 카드 15) · 새 카드 중 대기 0편 · AI 212콜(그날 합계) · 논문 파일 마지막으로 쓴 시각 2026-12-24 15:43 (v2_secretary/결과/논문/2026-12-24_논문.json)",
        "metrics": {
          "in": 195,
          "out": 210,
          "calls": 212,
          "secs": 1579.0,
          "num_source": "v2_secretary/결과/논문/2026-12-24_논문.json"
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
        "line_out": "내보냄: 지표 20/20개 해석 · 공통 기준일 2026-12-23 (결과/해석/2026-12-25_해석.json)",
        "metrics": {
          "in": 20,
          "out": 20,
          "calls": 0,
          "secs": 1.0,
          "num_source": "v2_secretary/결과/해석/2026-12-25_해석.json"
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
        "line_out": "내보냄: 누적 연설 브리핑 38편 (결과/연준연설/)",
        "metrics": {
          "in": 38,
          "out": 38,
          "calls": 0,
          "secs": 0.2,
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
        "line_out": "내보냄: 흐름 5개 · 카드 343장 · 검사 문제 0 · AI 8콜(실패 3) (data/flows/2026-12-25.json)",
        "metrics": {
          "in": 343,
          "out": 5,
          "calls": 8,
          "secs": 109.8,
          "num_source": "v2_secretary/data/flows/2026-12-25.json"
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
        "line_out": "내보냄: 후보 370개 중 16개 고름 · AI 4콜",
        "metrics": {
          "in": 370,
          "out": 16,
          "calls": 4,
          "secs": 48.7,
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
        "line_out": "내보냄: 결과/2026-12-25_하루_전체.md 외 5종 결과지",
        "metrics": {
          "in": 6,
          "out": 6,
          "calls": 0,
          "secs": 0.1,
          "num_source": "v2_secretary/결과/2026-12-25_하루_전체.md"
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
        "line_in": "받음: 2026-12-25 결과 파일들 + runs.jsonl + calls.jsonl + 구간_주소표.md",
        "line_rule": "규칙: export_panel.py 세기와 옮겨 적기 (새 공식 없음, AI 0콜)",
        "line_out": "내보냄: v2_secretary/결과/화면/panel.json",
        "metrics": {
          "in": 1349,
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
        "line_out": "내보냄: 후보 370줄(data/picks/2026-12-25_후보.jsonl) · 고른 것 16줄(data/picks.jsonl)",
        "metrics": {
          "in": 370,
          "out": 16,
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
          "num_source": "v2_secretary/결과/문앞/2026-12-25_문앞교통정리_길별.json"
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
        "line_out": "내보냄: 새벽 바퀴 04:13 시작 · 711초 · AI 68콜 · ok",
        "metrics": {
          "in": 1,
          "out": 1,
          "calls": 68,
          "secs": 711.0,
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
