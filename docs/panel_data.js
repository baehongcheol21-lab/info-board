// 자동 생성 파일 (v2_secretary/export_panel.py) — 직접 수정하지 마세요.
window.PANEL_DATA = {
  "schema_version": "2.1.0-panel-v1",
  "day": "2026-12-06",
  "generated_at": "2026-12-06 04:18:52",
  "made_iso": "2026-12-06T04:18:52+09:00",
  "freshness": {
    "lines": [],
    "pc_locked": "",
    "source": "v2_secretary/data/auto/runs.jsonl"
  },
  "refresh": {},
  "flows": {
    "day": "2026-12-06",
    "same_day": true,
    "model": "gemini-3.8-flash",
    "secs": 77.7,
    "problems": [],
    "n_cards": 291,
    "flows": [
      {
        "title": "미국 고용 둔화와 금리 하방 압력 속 한·미 통화정책 차별화와 채권·외환 시장 흐름",
        "steps": [
          {
            "kind": "팩트",
            "text": "미국의 11월 비농업 고용이 예상 밖으로 6000명 감소하고 임금 상승률도 둔화되었다.",
            "refs": [
              {
                "day": "2026-12-05",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "미국의 11월 비농업 고용이 예상 밖으로 6000명 감소하고 임금 상승률도 둔화됐다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "인베스팅 외환 보도에 따르면 미국 11월 고용 지표 발표 후 미국 10년물 국채금리가 5% 아래로 하락했다.",
            "refs": [
              {
                "day": "2026-12-05",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "11월 고용 충격의 영향으로 미국 10년물 국채금리가 5% 아래로 하락했다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "연합뉴스 보도에 따르면 연/달러 환율은 장중 한때 1,314원까지 떨어지며 2년 2개월 만에 최저치를 기록했다.",
            "refs": [
              {
                "day": "2026-12-04",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "원/달러 환율이 장중 한때 1,314원까지 떨어지며 2년 2개월 만에 최저치를 기록했다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "연합뉴스 경제 보도에 따르면 국고채 금리는 위험 회피 심리로 하락 전환하여 국고채 3년물 금리가 연 3.741%를 기록했다.",
            "refs": [
              {
                "day": "2026-12-04",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "코스피 급락에 따른 위험 회피 심리로 국고채 금리가 하락세로 전환되었으며 3년물은 연 3.741%를 기록했다."
              }
            ]
          },
          {
            "kind": "추정·연결",
            "text": "미국 비농업 고용 감소 및 임금 둔화로 장기 국채금리가 5% 밑으로 내려서고 원/달러 환율이 하락세를 보임에 따라 글로벌 통화 긴축 완화 기대감이 국내 채권 및 환율 시장의 하향 안정화 압력으로 연결되고 있다.",
            "refs": [
              {
                "day": "2026-12-05",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "미국의 11월 비농업 고용이 예상 밖으로 6000명 감소하고 임금 상승률도 둔화됐다."
              },
              {
                "day": "2026-12-05",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "11월 고용 충격의 영향으로 미국 10년물 국채금리가 5% 아래로 하락했다."
              },
              {
                "day": "2026-12-04",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "원/달러 환율이 장중 한때 1,314원까지 떨어지며 2년 2개월 만에 최저치를 기록했다."
              },
              {
                "day": "2026-12-04",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "코스피 급락에 따른 위험 회피 심리로 국고채 금리가 하락세로 전환되었으며 3년물은 연 3.741%를 기록했다."
              }
            ]
          }
        ],
        "counter": "중동발 물가 쇼크로 인해 한국은행 금통위에서 기준금리 인상 소수의견이 등장했고, 고용 감소에도 불구하고 연준의 12월 추가 인상 가능성 역시 제기되었다.",
        "same_dart": [],
        "claims": [
          {
            "claim": "미국 고용 지표 둔화와 금리 인하 기대에 힘입어 미국 10년 국채 금리가 추가 하락세를 이어갈 것이다.",
            "measure": "미국 10년 국채 금리",
            "baseline": "없음",
            "win_if": "-0.15%p 이상 하락",
            "after_days": 14,
            "reader": "읽음"
          },
          {
            "claim": "달러 약세 압력과 원화 강세 흐름이 유지되며 원/달러 환율이 안정세를 유지할 것이다.",
            "measure": "원/달러 환율",
            "baseline": "없음",
            "win_if": "-1.0% 이상 하락",
            "after_days": 14,
            "reader": "읽음"
          }
        ]
      },
      {
        "title": "미국 전력망 현대화 법안 통과와 K-변압기·전력기기 북미 수주 가속화",
        "steps": [
          {
            "kind": "팩트",
            "text": "산일전기는 2026년 12월 3일 단일판매ㆍ공급계약을 체결했다고 공시했으며, 계약금액은 최근 매출액 대비 5.06% 규모이다.",
            "refs": [
              {
                "day": "2026-12-03",
                "kind": "공시",
                "grade": "공식",
                "fact": "산일전기 단일판매ㆍ공급계약체결: 단일판매ㆍ공급계약 체결 (매출 대비 5.06%)"
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "산업통상자원부 발표에 따르면 전력기기 산업은 지난해 167억 달러의 역대 최대 수출 실적을 기록했으며 올해도 경신이 기대되고 있다.",
            "refs": [
              {
                "day": "2026-12-04",
                "kind": "보도자료",
                "grade": "공식",
                "fact": "전력기기 산업은 지난해 167억 달러의 역대 최대 수출 실적을 기록했으며 올해도 경신이 기대된다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "미국 BAAJA 법안의 연방의회 통과로 전력망과 데이터센터 투자가 속도를 내고 있으며 LS그룹의 수혜 기대감이 보도되었다.",
            "refs": [
              {
                "day": "2026-12-03",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "미국 BAAJA법 하원 통과로 전력망과 데이터센터 투자가 속도를 내며 LS그룹이 수혜를 기대하고 있다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "SK증권은 BAAJA 법안의 미 상·하원 통과를 계기로 미국 전력 인프라 투자가 가속화되고 국내 전력기기 업체가 수혜를 입을 것으로 전망했다.",
            "refs": [
              {
                "day": "2026-12-04",
                "kind": "리포트",
                "grade": "기관 의견",
                "fact": "SK증권은 BAAJA 법안의 미 상·하원 통과를 계기로 미국 전력 인프라 투자 가속화와 관련 전력기기 업체의 수혜를 전망했습니다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "테크데일리 보도에 따르면 LS일렉트릭은 AI 데이터센터 전력 수요 증가에 힘입어 수출 10억 달러를 돌파했다.",
            "refs": [
              {
                "day": "2026-12-04",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "LS일렉트릭이 AI 데이터센터 전력 수요 증가에 힘입어 수출 10억 달러를 돌파했다."
              }
            ]
          },
          {
            "kind": "추정·연결",
            "text": "미국의 BAAJA 인프라 법안 통과에 따른 송배전망 증설 수요와 국내 전력기기 수출 호조가 실제 변압기 제조사(산일전기)의 신규 공급계약 공시로 가시화되며 전력기기 밸류체인의 성장 사이클이 확인되고 있다.",
            "refs": [
              {
                "day": "2026-12-03",
                "kind": "공시",
                "grade": "공식",
                "fact": "산일전기 단일판매ㆍ공급계약체결: 단일판매ㆍ공급계약 체결 (매출 대비 5.06%)"
              },
              {
                "day": "2026-12-04",
                "kind": "보도자료",
                "grade": "공식",
                "fact": "전력기기 산업은 지난해 167억 달러의 역대 최대 수출 실적을 기록했으며 올해도 경신이 기대된다."
              },
              {
                "day": "2026-12-03",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "미국 BAAJA법 하원 통과로 전력망과 데이터센터 투자가 속도를 내며 LS그룹이 수혜를 기대하고 있다."
              },
              {
                "day": "2026-12-04",
                "kind": "리포트",
                "grade": "기관 의견",
                "fact": "SK증권은 BAAJA 법안의 미 상·하원 통과를 계기로 미국 전력 인프라 투자 가속화와 관련 전력기기 업체의 수혜를 전망했습니다."
              },
              {
                "day": "2026-12-04",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "LS일렉트릭이 AI 데이터센터 전력 수요 증가에 힘입어 수출 10억 달러를 돌파했다."
              }
            ]
          }
        ],
        "counter": "Chosunbiz 보도에 따르면 전력도매가가 1년 새 41% 뛰었으나 전기요금 동결로 한국전력의 적자 전환 경고등이 켜지는 등 국내 유틸리티 규제 리스크가 존재한다.",
        "same_dart": [
          "세미파이브 단일판매ㆍ공급계약체결: 데이터센터용 고성능 반도체 ASIC 설계 및 개발 반도체 팹리스 (매출 대비 23.69%)",
          "지투파워 단일판매ㆍ공급계약체결: 계통안정화 ESS기자재(논공S/S) 한국전력공사 (매출 대비 26.78%)"
        ],
        "claims": [
          {
            "claim": "북미 인프라 투자 가속화와 수주 모멘텀에 힘입어 산일전기 주가가 코스피 대비 초과 상승할 것이다.",
            "measure": "산일전기",
            "baseline": "코스피",
            "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
            "after_days": 30,
            "reader": "읽음"
          }
        ]
      },
      {
        "title": "HBM 수출 세 자릿수 폭증과 빅테크 차세대 칩셋 탑재 검증 확산",
        "steps": [
          {
            "kind": "팩트",
            "text": "아이에스티이는 2026년 12월 1일 에스케이하이닉스 주식회사와 반도체 FOUP Cleaner 장비 판매 공급계약을 체결했다고 공시했으며, 계약금액은 최근 매출액 대비 19.27% 규모이다.",
            "refs": [
              {
                "day": "2026-12-01",
                "kind": "공시",
                "grade": "공식",
                "fact": "아이에스티이 단일판매ㆍ공급계약체결: 반도체 FOUP Cleaner 장비 판매 에스케이하이닉스 주식회사 (매출 대비 19.27%)"
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "HBM과 SSD 수출이 11개월 연속 세 자릿수 성장을 기록했다.",
            "refs": [
              {
                "day": "2026-12-05",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "HBM과 SSD 수출이 11개월 연속 세 자릿수 성장을 기록했다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "제민일보 보도에 따르면 아마존이 삼성전자 및 SK하이닉스와 차세대 HBM 공급 협상을 진행 중이다.",
            "refs": [
              {
                "day": "2026-12-05",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "아마존이 삼성전자 및 SK하이닉스와 HBM 공급 협상을 진행 중이다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "이석희 인텔 부사장은 메모리 3사의 차세대 HBM 탑재 검증을 완료했다고 밝혔다.",
            "refs": [
              {
                "day": "2026-12-05",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "이석희 인텔 부사장이 메모리 3사의 HBM 탑재 검증을 완료했다고 밝혔다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "세미파이브는 2026년 12월 1일 반도체 팹리스와 데이터센터용 고성능 반도체 ASIC 설계 및 개발 계약을 체결했다고 공시했으며, 계약금액은 최근 매출액 대비 23.69%에 해당한다.",
            "refs": [
              {
                "day": "2026-12-01",
                "kind": "공시",
                "grade": "공식",
                "fact": "세미파이브 단일판매ㆍ공급계약체결: 데이터센터용 고성능 반도체 ASIC 설계 및 개발 반도체 팹리스 (매출 대비 23.69%)"
              }
            ]
          },
          {
            "kind": "추정·연결",
            "text": "HBM 수출의 가파른 증가세와 글로벌 빅테크 및 팹리스의 HBM 탑재 채택 검증이 이어지면서 SK하이닉스향 장비 제조사(아이에스티이)와 ASIC 설계사(세미파이브) 등 반도체 밸류체인 전반으로 낙수효과가 구체적인 공급계약 공시로 이어지고 있다.",
            "refs": [
              {
                "day": "2026-12-01",
                "kind": "공시",
                "grade": "공식",
                "fact": "아이에스티이 단일판매ㆍ공급계약체결: 반도체 FOUP Cleaner 장비 판매 에스케이하이닉스 주식회사 (매출 대비 19.27%)"
              },
              {
                "day": "2026-12-01",
                "kind": "공시",
                "grade": "공식",
                "fact": "세미파이브 단일판매ㆍ공급계약체결: 데이터센터용 고성능 반도체 ASIC 설계 및 개발 반도체 팹리스 (매출 대비 23.69%)"
              },
              {
                "day": "2026-12-05",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "HBM과 SSD 수출이 11개월 연속 세 자릿수 성장을 기록했다."
              },
              {
                "day": "2026-12-05",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "이석희 인텔 부사장이 메모리 3사의 HBM 탑재 검증을 완료했다고 밝혔다."
              },
              {
                "day": "2026-12-05",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "아마존이 삼성전자 및 SK하이닉스와 HBM 공급 협상을 진행 중이다."
              }
            ]
          }
        ],
        "counter": "엔비디아가 분기보고서 제출을 연기하고 주가가 급락했으며, 로이터 보도에 따르면 SK하이닉스의 미국 공장 철회설 등 지정학적 불확실성이 제기되었다.",
        "same_dart": [],
        "claims": [
          {
            "claim": "SK하이닉스 장비 납품 레퍼런스와 HBM 증설 수혜로 아이에스티이의 수익률이 코스닥 지수를 상회할 것이다.",
            "measure": "아이에스티이",
            "baseline": "코스닥",
            "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
            "after_days": 30,
            "reader": "읽음"
          }
        ]
      },
      {
        "title": "전기차 캐즘 속 ESS 라인 전환과 한전 계통안정화 대형 수주 개시",
        "steps": [
          {
            "kind": "팩트",
            "text": "지투파워는 2026년 12월 3일 한국전력공사와 계통안정화 ESS기자재(논공S/S) 공급계약을 체결했다고 공시했으며, 계약금액은 227억 원으로 최근 매출액 대비 26.78% 규모이다.",
            "refs": [
              {
                "day": "2026-12-03",
                "kind": "공시",
                "grade": "공식",
                "fact": "지투파워 단일판매ㆍ공급계약체결: 계통안정화 ESS기자재(논공S/S) 한국전력공사 (매출 대비 26.78%)"
              },
              {
                "day": "2026-12-03",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "지투파워는 한국전력공사와 227억원 규모 ESS 공급계약을 체결했다."
              },
              {
                "day": "2026-12-03",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "지투파워가 한국전력공사와 227억원 규모의 ESS 공급계약을 체결했다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "배터리 3사는 전기차 배터리 라인을 ESS용으로 전환하여 미국에서 수조원대 ESS 공급 계약을 체결했다.",
            "refs": [
              {
                "day": "2026-12-04",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "배터리 3사가 전기차 라인을 전환해 올해 미국 ESS 수조원 계약을 체결했다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "엠투데이 보도에 따르면 정부는 ESS 산업 육성을 위해 8,095억 원 규모의 예산을 편성했다.",
            "refs": [
              {
                "day": "2026-12-05",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "정부가 ESS 예산 8095억원을 편성하여 K배터리의 새 수요 기반을 마련했다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "하나증권 리포트에 따르면 ESS 중앙계약시장에서 삼성SDI가 62.9%, SK온이 37.1%의 물량을 확보했다.",
            "refs": [
              {
                "day": "2026-12-05",
                "kind": "리포트",
                "grade": "기관 의견",
                "fact": "9월 기저발전 비중은 57.8%를 기록했으며, ESS 중앙계약시장에서 삼성SDI가 62.9%, SK온이 37.1%의 물량을 확보했습니다."
              }
            ]
          },
          {
            "kind": "추정·연결",
            "text": "정부 예산 지원과 한전의 계통안정화 프로젝트 발주가 본격화되면서 전기차 수요 둔화를 겪는 배터리 업계의 ESS 생산 전환 및 전력망 연계 전력기기 업체의 수주 실적이 공시를 통해 구체화되고 있다.",
            "refs": [
              {
                "day": "2026-12-03",
                "kind": "공시",
                "grade": "공식",
                "fact": "지투파워 단일판매ㆍ공급계약체결: 계통안정화 ESS기자재(논공S/S) 한국전력공사 (매출 대비 26.78%)"
              },
              {
                "day": "2026-12-04",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "배터리 3사가 전기차 라인을 전환해 올해 미국 ESS 수조원 계약을 체결했다."
              },
              {
                "day": "2026-12-05",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "정부가 ESS 예산 8095억원을 편성하여 K배터리의 새 수요 기반을 마련했다."
              },
              {
                "day": "2026-12-05",
                "kind": "리포트",
                "grade": "기관 의견",
                "fact": "9월 기저발전 비중은 57.8%를 기록했으며, ESS 중앙계약시장에서 삼성SDI가 62.9%, SK온이 37.1%의 물량을 확보했습니다."
              }
            ]
          }
        ],
        "counter": "임팩트온 보도에 따르면 배터리 랙 가격이 23% 상승하고 심야 충전 절감액이 30% 감소할 것으로 추산되어 ESS 투자 경제성에 대한 변동 요인이 지적되었다.",
        "same_dart": [],
        "claims": [
          {
            "claim": "한전 계통안정화 ESS 공급계약 수주를 확보한 지투파워가 코스닥 대비 초과 성과를 기록할 것이다.",
            "measure": "지투파워",
            "baseline": "코스닥",
            "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
            "after_days": 30,
            "reader": "읽음"
          }
        ]
      },
      {
        "title": "휴머노이드 양산 인프라 구축과 피지컬 AI 상용화 투자 본격화",
        "steps": [
          {
            "kind": "팩트",
            "text": "산업통상자원부와 LG전자는 상생형 로봇 데이터팩토리를 개소하고 4년간 6만 시간의 데이터를 양산하기로 합의했다.",
            "refs": [
              {
                "day": "2026-12-03",
                "kind": "보도자료",
                "grade": "공식",
                "fact": "산업통상부와 LG전자가 상생형 로봇 데이터팩토리를 열고 4년간 6만 시간의 데이터를 양산하기로 했다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "현대차그룹은 미국 조지아주에 휴머노이드 로봇 수직계열화 생산 벨트를 구축하기로 했다.",
            "refs": [
              {
                "day": "2026-12-04",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "현대차그룹이 미국 조지아주에 휴머노이드 로봇 수직계열화 생산 벨트를 구축한다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "로봇신문 보도에 따르면 2026년 3분기 글로벌 휴머노이드 로봇 출하량이 1만 6천대를 돌파했다.",
            "refs": [
              {
                "day": "2026-12-04",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "올해 3분기 글로벌 휴머노이드 로봇 출하량이 1만 6천대를 돌파했다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "유진투자증권은 2027년 AI로봇 공공보급 예산이 총 3,100억 원으로 확정되어 정부가 1,400여 대를 보급할 계획이라고 분석했다.",
            "refs": [
              {
                "day": "2026-12-05",
                "kind": "리포트",
                "grade": "기관 의견",
                "fact": "2027년 AI로봇 공공보급 예산이 총 3,100억원으로 확정되어 정부가 1,400여 대를 보급할 계획이다."
              }
            ]
          },
          {
            "kind": "팩트",
            "text": "서울파이낸스 보도에 따르면 로보티즈 김병수 대표는 핵심 액추에이터 및 감속기 부품 기술을 바탕으로 휴머노이드 시장 공략에 착수했다.",
            "refs": [
              {
                "day": "2026-12-05",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "김병수 로보티즈 대표가 부품 기술을 바탕으로 시장에 재도전한다."
              }
            ]
          },
          {
            "kind": "추정·연결",
            "text": "정부 예산 확정과 데이터팩토리 인프라 지원에 더해 현대차·LG 등 대기업의 양산 벨트 구축이 맞물리면서 핵심 구동 부품 기술을 보유한 로봇 전문 기업들의 상용화 실적 전환이 가시화되고 있다.",
            "refs": [
              {
                "day": "2026-12-03",
                "kind": "보도자료",
                "grade": "공식",
                "fact": "산업통상부와 LG전자가 상생형 로봇 데이터팩토리를 열고 4년간 6만 시간의 데이터를 양산하기로 했다."
              },
              {
                "day": "2026-12-04",
                "kind": "뉴스 사건",
                "grade": "복수 보도",
                "fact": "현대차그룹이 미국 조지아주에 휴머노이드 로봇 수직계열화 생산 벨트를 구축한다."
              },
              {
                "day": "2026-12-04",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "올해 3분기 글로벌 휴머노이드 로봇 출하량이 1만 6천대를 돌파했다."
              },
              {
                "day": "2026-12-05",
                "kind": "뉴스 사건",
                "grade": "한 매체 보도",
                "fact": "김병수 로보티즈 대표가 부품 기술을 바탕으로 시장에 재도전한다."
              },
              {
                "day": "2026-12-05",
                "kind": "리포트",
                "grade": "기관 의견",
                "fact": "2027년 AI로봇 공공보급 예산이 총 3,100억원으로 확정되어 정부가 1,400여 대를 보급할 계획이다."
              }
            ]
          }
        ],
        "counter": "중국 정부가 군사 전용 우려를 이유로 보행 및 다리 달린 로봇 부품 수출 통제 조치를 단행하여 공급망 리스크가 발생했다.",
        "same_dart": [],
        "claims": [
          {
            "claim": "휴머노이드 양산 생태계 확대와 정부 공공보급 예산 확정에 힘입어 로보티즈가 코스닥 지수 대비 초과 수익을 달성할 것이다.",
            "measure": "로보티즈",
            "baseline": "코스닥",
            "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
            "after_days": 30,
            "reader": "읽음"
          }
        ]
      }
    ],
    "source": "v2_secretary/data/flows/2026-12-06.json",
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
          "made": "2026-12-02",
          "due": "2026-12-16",
          "measure": "대성하이텍, 한국피아이엠, KH바텍",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.352,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-02",
          "due": "2026-12-16",
          "measure": "이노메트리, LG에너지솔루션",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.23,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-04",
          "due": "2026-12-18",
          "measure": "삼성SDI, 피엔티",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +2.0%p 이상",
          "base_rate": 0.303,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-05",
          "due": "2026-12-19",
          "measure": "미국 10년 국채 금리",
          "baseline": "없음",
          "win_if": "-0.10%p 이상 하락",
          "base_rate": 0.225,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-06",
          "due": "2026-12-20",
          "measure": "미국 10년 국채 금리",
          "baseline": "없음",
          "win_if": "-0.15%p 이상 하락",
          "base_rate": 0.132,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-06",
          "due": "2026-12-20",
          "measure": "원/달러 환율",
          "baseline": "없음",
          "win_if": "-1.0% 이상 하락",
          "base_rate": 0.299,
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
        },
        {
          "made": "2026-12-05",
          "due": "2027-01-04",
          "measure": "한전KPS, 두산에너빌리티",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +2.0%p 이상",
          "base_rate": 0.321,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-06",
          "due": "2027-01-05",
          "measure": "로보티즈",
          "baseline": "코스닥",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.667,
          "status": "대기",
          "reason": ""
        },
        {
          "made": "2026-12-06",
          "due": "2027-01-05",
          "measure": "산일전기",
          "baseline": "코스피",
          "win_if": "measure 평균 수익률이 baseline보다 +3%p 이상",
          "base_rate": 0.433,
          "status": "대기",
          "reason": ""
        }
      ],
      "n_pending": 62,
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
    "day": "2026-12-06",
    "days": 7,
    "total_7d": 59,
    "today": 0,
    "prior_week_avg": 0.0,
    "days_logged": 5,
    "warn": false,
    "ready": false,
    "warn_why": "기준 쌓는 중 (5/22일) — 그 전엔 경보 안 띄움",
    "by_market": {
      "코스닥": 42,
      "유가": 12,
      "뉴스": 3,
      "코넥스": 2
    },
    "by_kind": {
      "관리종목": 28,
      "거래정지": 13,
      "상장폐지·정리매매": 9,
      "중대재해": 4,
      "기타": 4,
      "회생·파산": 1
    },
    "items": [
      {
        "day": "2026-12-05",
        "market": "코스닥",
        "company": "KB제29호스팩",
        "kind": "관리종목",
        "title": "(코스닥)KB제29호스팩 - 기타시장안내(관리종목지정우려종목)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261204900848",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-05",
        "market": "코스닥",
        "company": "디에이치엑스컴퍼니",
        "kind": "기타",
        "title": "(코스닥)디에이치엑스컴퍼니 - 불성실공시법인지정예고 (공시변경)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261204900815",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-05",
        "market": "코스닥",
        "company": "다보링크",
        "kind": "기타",
        "title": "(코스닥)다보링크 - 불성실공시법인지정 (공시번복)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261204900833",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-05",
        "market": "코스닥",
        "company": "휴림에이텍",
        "kind": "기타",
        "title": "(코스닥)휴림에이텍 - 불성실공시법인지정예고 (공시번복)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261204900816",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-05",
        "market": "코스닥",
        "company": "에이치엠씨제7호스팩",
        "kind": "관리종목",
        "title": "(코스닥)에이치엠씨제7호스팩 - 기타시장안내(관리종목지정우려종목)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261204900828",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-05",
        "market": "유가",
        "company": "코아스",
        "kind": "관리종목",
        "title": "(유가)코아스 - 투자유의안내 (관리종목지정 우려 예고)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261204800785",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-05",
        "market": "코스닥",
        "company": "앱튼",
        "kind": "관리종목",
        "title": "(코스닥)앱튼 - 기타시장안내 (관리종목 지정사유 추가 우려)(시가총액 200억원 미달)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261204900758",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-05",
        "market": "코스닥",
        "company": "SM C&C",
        "kind": "거래정지",
        "title": "(코스닥)SM C&C - 주권매매거래정지 (주식의 병합, 분할 등 전자등록 변경, 말소)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261204900743",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-05",
        "market": "코스닥",
        "company": "미래에셋비전스팩5호",
        "kind": "관리종목",
        "title": "(코스닥)미래에셋비전스팩5호 - 기타시장안내(관리종목지정우려종목)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261204900724",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-05",
        "market": "코스닥",
        "company": "TS트릴리온",
        "kind": "거래정지",
        "title": "(코스닥)TS트릴리온 - 주권매매거래정지해제 (액면병합 주권 변경상장)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261204900659",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-05",
        "market": "코스닥",
        "company": "한국유니온제약",
        "kind": "거래정지",
        "title": "(코스닥)한국유니온제약 - 주권매매거래정지기간변경",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261204900538",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-05",
        "market": "코스닥",
        "company": "덱스터",
        "kind": "거래정지",
        "title": "(코스닥)덱스터 - 주권매매거래정지해제 (액면병합 주권 변경상장)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261204900489",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-05",
        "market": "코스닥",
        "company": "한국첨단솔루션",
        "kind": "거래정지",
        "title": "(코스닥)한국첨단솔루션 - 주권매매거래정지 (중요한 영업정지)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261204900467",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-05",
        "market": "뉴스",
        "company": "",
        "kind": "거래정지",
        "title": "[표] 당좌거래정지",
        "link": "https://www.mk.co.kr/news/economy/12226438",
        "lane": "제외 보관함"
      },
      {
        "day": "2026-12-04",
        "market": "코스닥",
        "company": "이지트로닉스",
        "kind": "관리종목",
        "title": "(코스닥)이지트로닉스 - 기타시장안내(관리종목지정우려종목) (시가총액 200억원 미달)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261203900812",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-04",
        "market": "코스닥",
        "company": "에스아이리소스",
        "kind": "상장폐지·정리매매",
        "title": "(코스닥)에스아이리소스 - 주권매매거래정지기간변경 (상장폐지 사유 발생)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261203900823",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-04",
        "market": "코넥스",
        "company": "테크트랜스",
        "kind": "거래정지",
        "title": "(코넥스)테크트랜스 - 주권매매거래정지해제",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261203600818",
        "lane": "제외 보관함"
      },
      {
        "day": "2026-12-04",
        "market": "코스닥",
        "company": "해성옵틱스",
        "kind": "관리종목",
        "title": "(코스닥)해성옵틱스 - 기타시장안내(관리종목지정우려종목) (주가 1,000원 미달)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261203900801",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-04",
        "market": "코스닥",
        "company": "유진스팩10호",
        "kind": "거래정지",
        "title": "(코스닥)유진스팩10호 - 주권매매거래정지해제 (합병결정 철회)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261203900687",
        "lane": "거푸집1"
      },
      {
        "day": "2026-12-04",
        "market": "코스닥",
        "company": "에스아이리소스",
        "kind": "상장폐지·정리매매",
        "title": "(코스닥)에스아이리소스 - 기타시장안내 (기업심사위원회 개최 결과 및 상장폐지 결정 안내)",
        "link": "https://dart.fss.or.kr/api/link.jsp?rcpNo=20261203900792",
        "lane": "거푸집1"
      }
    ],
    "note": "부실 징후 공시·기사는 하나씩 화면에 올리지 않고 몰릴 때만 경보(ADD-27 2번). 업종 칸은 아직 없음",
    "source": "v2_secretary/data/distress_events.jsonl"
  },
  "power_geo": {
    "day": "2026-12-06",
    "total_tagged": 0,
    "active_regions": 0,
    "regions": [
      {
        "region": "강원",
        "count": 0,
        "items": []
      },
      {
        "region": "제주",
        "count": 0,
        "items": []
      },
      {
        "region": "경남·창원",
        "count": 0,
        "items": []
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
        "count": 0,
        "items": []
      },
      {
        "region": "수도권·송도",
        "count": 0,
        "items": []
      }
    ],
    "note": "지역 꼬리표 = 제목에 전력·원전·ESS·데이터센터 등 낱말이 있고 지역 이름이 있을 때(gate_v5.GEO_PATTERNS, 0콜)",
    "source": "v2_secretary/결과/문앞/2026-12-06_문앞교통정리_길별.json"
  },
  "cherry": {
    "day": "2026-12-06",
    "rows": [],
    "source": "v2_secretary/결과/체리피킹/2026-12-06.json"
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
  "default_wardrobe": "squeeze",
  "marks": {
    "repo": "",
    "got": [],
    "n_got": 0,
    "last_issue": null,
    "src_waiting": [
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
      },
      {
        "id": "ec73cea0",
        "job": "넣기",
        "name": "구글뉴스 '바이오의약품 유전체 기술'",
        "tier": "제목만",
        "how": "구글뉴스",
        "day": "2026-12-03",
        "why": "AI(재료 없던 질문): 분자생물학 및 유전체 관련 최신 연구 및 산업 동향 보완 · 구멍: 관심 분야 점수 5: 분자생물학·유전체 — 지난 7일 제목 1194개 중 0개 · 대기 이유: AI 확신 보통, 받은 제목 5개 중 검색어 든 것 0%"
      },
      {
        "id": "db01c29d",
        "job": "넣기",
        "name": "구글뉴스 '뇌과학 뇌신경 뇌전도'",
        "tier": "제목만",
        "how": "구글뉴스",
        "day": "2026-12-03",
        "why": "AI(재료 없던 질문): 신경과학 및 뇌 연구 관련 최신 동향 수집 목적 · 구멍: 관심 분야 점수 5: 신경과학·뇌 — 지난 7일 제목 1194개 중 0개 · 대기 이유: AI 확신 보통, 받은 제목 1개 중 검색어 든 것 0%"
      },
      {
        "id": "51f0f78e",
        "job": "넣기",
        "name": "구글뉴스 '기후변화 엘니뇨 기온 관측'",
        "tier": "제목만",
        "how": "구글뉴스",
        "day": "2026-12-03",
        "why": "AI(재료 없던 질문): 기후과학 및 이상기후 관련 전문 보도 수집 · 구멍: 관심 분야 점수 5: 기후과학 (기온·엘니뇨·이상기후) — 지난 7일 제목 1194개 중 0개 · 대기 이유: AI 확신 보통, 반키워드에 걸리는 제목 62%"
      },
      {
        "id": "6d27a6b8",
        "job": "넣기",
        "name": "구글뉴스 '사이버보안 취약점 보안권고'",
        "tier": "제목만",
        "how": "구글뉴스",
        "day": "2026-12-03",
        "why": "AI(재료 없던 질문): 전력망 및 인프라 관련 사이버보안 정보 확보 · 구멍: 관심 분야 점수 5: 사이버보안 — 지난 7일 제목 1194개 중 0개 · 대기 이유: AI 확신 보통"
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
      "val": 1236,
      "source": "v2_secretary/결과/문앞/2026-12-06_문앞교통정리_길별.json"
    },
    "new_total": {
      "val": 267,
      "source": "v2_secretary/결과/문앞/2026-12-06_문앞교통정리_길별.json"
    },
    "old_seen": {
      "val": 969,
      "source": "v2_secretary/결과/문앞/2026-12-06_문앞교통정리_길별.json"
    },
    "seen_ledger_lines": {
      "val": 26300,
      "source": "v2_secretary/data/seen.jsonl"
    },
    "ai_calls_day": {
      "val": 19,
      "source": "v2_secretary/결과/2026-12-06_하루_전체.md"
    },
    "ai_fails_day": {
      "val": 0,
      "source": "v2_secretary/결과/2026-12-06_하루_전체.md"
    },
    "run_secs": {
      "val": 311,
      "source": "v2_secretary/결과/2026-12-06_하루_전체.md"
    },
    "lanes": {
      "거푸집1": {
        "val": 0,
        "source": "v2_secretary/결과/문앞/2026-12-06_문앞교통정리_길별.json"
      },
      "거푸집2": {
        "val": 5,
        "source": "v2_secretary/결과/문앞/2026-12-06_문앞교통정리_길별.json"
      },
      "뉴스": {
        "val": 185,
        "source": "v2_secretary/결과/문앞/2026-12-06_문앞교통정리_길별.json"
      },
      "제외 보관함": {
        "val": 64,
        "source": "v2_secretary/결과/문앞/2026-12-06_문앞교통정리_길별.json"
      },
      "논문T": {
        "val": 8,
        "source": "v2_secretary/결과/문앞/2026-12-06_문앞교통정리_길별.json"
      },
      "모름": {
        "val": 5,
        "source": "v2_secretary/결과/문앞/2026-12-06_문앞교통정리_길별.json"
      }
    },
    "last_auto_run": {
      "day": "2026-12-06",
      "start": "2026-12-06 04:13:40",
      "by": "github",
      "where": "GitHub",
      "mode": "run",
      "end": "2026-12-06 04:18:51",
      "secs": 312,
      "exit": 0,
      "result_md": true,
      "failed_stages": 0,
      "calls": 19,
      "result": "ok"
    },
    "last_auto_run_source": "v2_secretary/data/auto/runs.jsonl",
    "papers": {
      "day": "2026-12-05",
      "day_label": "12월 5일(어제)",
      "made": "2026-12-05T15:42:25",
      "calls": 212,
      "same_day": false,
      "source": "v2_secretary/결과/논문/2026-12-05_논문.json"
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
          "id": "e261206-01",
          "rank_by_count": 1,
          "name": "SK하이닉스 뉴욕 공장 철회설",
          "easy": "로이터통신 등 외신에서 SK하이닉스가 60조 원 규모의 미국 뉴욕 공장 건설 계획을 철회했다고 보도했습니다. 美 공장을 지으려다 중국 허가에 막혔다는 이야기가 나왔는데요, 이에 대해 SK하이닉스는 확정된 바 없다는 입장을 밝혔습니다. 다만 이 소식으로 인해 미국 증시에 상장된 ADR 주가가 5%대 급락하는 등 시장이 크게 흔들렸다는 겁니다.",
          "quote": "로이터 ",
          "member_count": 7,
          "sample_articles": [
            {
              "n": 93,
              "title": "로이터 \"SK하이닉스, '60조원 규모' 美 뉴욕 공장 계획 철회\" - 이코노미스트",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiYkFVX3lxTE0yYkFPVC1nb0pOb1pCWWRBR3kzVl9kQzdtbWVEV2E0Y29oU1BRckhfSnhPYWRIeVN2bW9POUYyQmd5TzJRaEpWN0xkS2JtXzZic1I4ZFQwYnREZmlEYkxJV2h3?oc=5"
            },
            {
              "n": 91,
              "title": "\"60조 미국 낸드 공장 철회\"?…SK하이닉스 \"확정된 바 없어\" - JTBC",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE1jSzNjUm02QUJFVzNweTBJR2c5ZWpkMm1la3ZlZU9JUzNCalkxR3A2V3I0VzlITXBiSmVwQ2JkY1FVdDlqbEZfRW5rRVpHbG8tWjZYYw?oc=5"
            },
            {
              "n": 157,
              "title": "트럼프 \"美에 공장 안지으면 300% 관세...SK하이닉스 공장 철회 보도 '오비이락' - 경북도민일보",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE1lZGhlTzJmOFBVOE5PSFNwM2JRbHlNUVNFMzZ4RDR1NTlRVFRlSExfRWlkOWoxUURwTG1QZnJoNVFoRGFuNE54ZWY4NWd2S3NvWHlyMFF3Ny1lOHBSWkVWZkZndXh3Mm9mWWc?oc=5"
            },
            {
              "n": 94,
              "title": "美 언론 “SK하이닉스, 뉴욕주 60조 낸드공장 건설 계획 철회” - 중앙일보",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiVkFVX3lxTE1hTWkyLXZJSVNqdXpabVcwZ3BwVG5vMWhrdC13SkRfRnZzWHFoV0dwWkNaQ3ZhNTUyRnRBYUwxaWZuQWpzdTduVVkzNTE5NUpPUV9iSURn?oc=5"
            },
            {
              "n": 90,
              "title": "SK하이닉스, 뉴욕 공장 철회설에 \"확정된 바 없어\"…ADR 5%대 급락 - 연합인포맥스",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTFA5eWlObmNoX0hPUmVGYXpwZnFaaFk1SmZwcjhRUllXaHE4ZVlUNEZFMXZzOHVjU1laUEtrdXNXTmtSU0JPcTk2TUZrcFNMaEVFM3lsaWZNNGhGRU96VWRVVjMxSHFWTGhvWkhzWEdsZ2g?oc=5"
            },
            {
              "n": 97,
              "title": "삼성전자·SK하이닉스 반도체 호황이라는데…59.5%에서 24.5%로 낮아진 ‘이 숫자’ - 데일리25",
              "source_name": "'삼성전자 반도체'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBwMUFtekhPRS1UbC1lVEMtWGdfNVZZOGxIUkVQNi1jbEJkdjRzT2xTZWpGdXJBXzRGdFUxd3E5UEFwUXE3OWpIMmtIV3BWR1VkanIybzg3VjRjZm9XRkFuSGxNVmFWN0c2RHctWQ?oc=5"
            },
            {
              "n": 917,
              "title": "美 공장 지으려다 中 허가에 막혀…SK하이닉스, 뉴욕 투자 철회 보도",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026120510407"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-02",
          "rank_by_count": 2,
          "name": "트럼프 연준 금리 압박",
          "easy": "도널드 트럼프 미국 대통령이 미 연방준비제도의 내주 기준금리 결정을 앞두고 금리를 낮춰야 한다고 거듭 주장했습니다. 연준의 사고방식이 잘못되었으며 금리를 올려선 안 된다는 건데요, 뭔 소리냐면 금리 인하를 노골적으로 압박해 경제 성장을 유도하겠다는 말입니다. 이 발언의 영향으로 뉴욕 증시가 일제히 하락했다는 분석이에요.",
          "quote": "트럼프, 연준 금리결정 앞두고 ",
          "member_count": 5,
          "sample_articles": [
            {
              "n": 1020,
              "title": "트럼프, 연준 금리결정 앞두고 \"금리 낮춰야…사고방식 잘못돼\"",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261205007500071"
            },
            {
              "n": 164,
              "title": "트럼프 \"연준, 잘못된 사고방식 바꿔야…금리 올려선 안 돼\" - 연합인포맥스",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBBd3FfdXNqNjBnd0hHOHVUV0ktc3dva0c3R0l4SGw5dkdSQ19BTVQyVDdJdW41TGc2VXpDUmhvQ19McndmOXdJWU1FZDBlWEtrSzk2d1JiZzI1REJrMHNMQlBTa3JCMzZFS0tNS3VJX2I?oc=5"
            },
            {
              "n": 161,
              "title": "뉴욕 증시 일제히 하락...트럼프 \"연준 금리 인하해야\" - YTN",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMiXkFVX3lxTFBDUXQ4eDJ2bmNwQ2FxaUQwMmNkZmZOcXpteTFYUURpb2x0TENnMktqNVczTnZ2bWFadFJBQUhMbUhKZTRVa2pvSGRvUHdPYk40cjBiQ0ktNEh2TUZhT0E?oc=5"
            },
            {
              "n": 163,
              "title": "트럼프, 연준 금리결정 앞두고 \"금리 낮춰야‥사고방식 잘못돼\" - MBC 뉴스",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMidEFVX3lxTE5kQjFEb2JqbE5HUmdGbDYzSUZDaXZnMlhROG9mY2hJOXdTOHVEc21RT3AzdzlSaUZXdktIVFJPM1diRUdzYXA4WWhiTmpWWVdsdkx6WFFyRnk4OWhTbGozY1BLdGN0bm9rYjBkTVliRVd2SnRT0gF0QVVfeXFMTjhieUZieDRmVFE1Wl9FV2NBelVxM3FQRUROaFRJbHBZTUxDMVQ2NHJrSG53MWFBLTd4UTJoeXBmR1B4NnlOZS1XcHJUVUdoVEk5S1NCbXJpVFJYaVRycmxDQVlOcmFFZkF6MW9RY2dFMTI3ODc?oc=5"
            },
            {
              "n": 162,
              "title": "[속보] 트럼프 “연준 사고방식 바꿔야”...금리인하 노골적 압박 - 문화일보",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMiUEFVX3lxTE1HVk1Jc3R4OExDWFlUT1k3RnB0bmhzaUFrTW5PN3FnQmo1dFFmWUdGd2FWYjVvbmxqTE4tcFFRNHBYRGpZbEhTa3FsMjBQbjFQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-03",
          "rank_by_count": 3,
          "name": "HBM·SSD 수출 급증",
          "easy": "고대역폭메모리와 솔리드 스테이트 드라이브 수출이 11개월 연속 세 자릿수 성장을 기록했습니다. 고성능 반도체가 수출 하방을 든든하게 받치고 있다는 건데요, 쉽게 말하면 AI 반도체 초격차 덕분에 한국 경제의 체질 자체가 달라졌다는 말입니다.",
          "quote": "HBM·SSD 수출 11개월째 세 자릿수 성장…고성능 반도체 경쟁력 입증",
          "member_count": 5,
          "sample_articles": [
            {
              "n": 81,
              "title": "HBM·SSD 수출 11개월째 세 자릿수 성장…고성능 반도체 경쟁력 입증 - 산경투데이",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTE1CRngzRmhuQlhlczhlUE1yR2JISTRaMlVPUVk0MVZhLU02dXRZYU0zdFZPTGxCYkVsajRiUmdDTnNlUU5zV2FjMzMxZmJkS1A1OVg0bmlWVEF3RzAteERTcGUzc0VNY2tGRTd6OHRfWjDSAXRBVV95cUxQLVcwdGQwTnprZE1pQ0RIS2tHbDkxQ0FlRHVnblJvX1RwakxUMmFXekhOYlZWaXFEVm5FQTdrYmZodEhJQjRQN19od2h3b2RSWFIzM1pLSUU1Z19DVC1CMlRscmJzVzIwOHlMOE9aOWRJams2VQ?oc=5"
            },
            {
              "n": 80,
              "title": "HBM·SSD 수출 11개월 연속 세 자릿수 성장...고성능 반도체가 수출 견인 - M이코노미뉴스",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBXT3l4emxvQmRfQW1LQXlsblFpV0xNeVlQSFRuLTctYkx2eVBGaWhYU1BvNlY3V3hQRkYzNHFhc1BXQWhhZkx4VHRTZzgzNUJWYzczSlN6MkFhX0hlUElvTWIwYkQwZEU?oc=5"
            },
            {
              "n": 82,
              "title": "中공세 뚫은 'AI 반도체 초격차'…HBM·SSD가 한국 체질 바꿨다 - www.ebn.co.kr",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE1UM2l2Yy1ubUZfdkdVLTN0d0x3YVBLSkRZQW9HMWwwMWR2cWUyd0hkS2hrUTFWbFJ1YUlZendGeWVYVVdXLUhqOHY2WVU5Z2laZWVpU3N3WnBsOXl1enBEalllS2lJOXY4?oc=5"
            },
            {
              "n": 84,
              "title": "수출 하방 받치는 HBM 등 복합구조칩·SSD…11개월째 세자릿수↑ - 연합뉴스",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE5FbjFGdklvd1VCeXBkU3piaVMzVGlGcmFSY3pJWnF1MnZ5d3J1b0FxQUtYOW5vbXJYcWZDa3ZiaHJYQ2ZZX1ZnWTFZaEVIcHpnbWRWUmRmejdMazDSAWBBVV95cUxPLWtzTmp3anl4LTlsXzE2SElsYlJ5aHF4RGtLbGxmNER3Qk44Rkt2NHlsTWJZNXEtcHJZWEhUNUY4WU5SSjhHOHJYTGk2T3NoWmhLWEtuc2MyWlVuRXlwZ2I?oc=5"
            },
            {
              "n": 1015,
              "title": "수출 하방 받치는 HBM 등 복합구조칩·SSD…11개월째 세자릿수↑",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261204154600003"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-04",
          "rank_by_count": 4,
          "name": "뉴욕증시 AI 악재 하락",
          "easy": "엔비디아의 분기보고서 제출 지연 전망과 오픈AI의 매출 부진 보도가 겹치면서 인공지능 관련 악재가 터져 나왔습니다. 이로 인해 나스닥 지수가 2.4% 내리는 등 뉴욕증시가 크게 하락했는데요, 쉽게 말하면 AI 산업의 성장성에 대한 시장의 의구심이 한꺼번에 주가에 반영됐다는 말입니다.",
          "quote": "뉴욕증시, 엔비디아·오픈AI 겹악재에 하락…나스닥 2.4%↓",
          "member_count": 5,
          "sample_articles": [
            {
              "n": 1029,
              "title": "'황 리스크'에 출렁…AI주 급락에도 S&P 500 주간 보합",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261205028700009"
            },
            {
              "n": 1040,
              "title": "오픈AI·엔비디아 악재에 AI 인프라주 급락",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261205010000009"
            },
            {
              "n": 111,
              "title": "엔비디아·오픈AI 겹악재에 뉴욕증시 급락…나스닥 2.4%↓ - 조선일보",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMijgFBVV95cUxNMXVGbzRzSGRWdDlTb1BhUmVJWHFTeEVLTm9vckJfZDNzMU9SMlpNZTlLeHRfck5mWWxYLXdHazdVdVN6U25ESUpvMU02UEE3bnVlNnc1YUM0bVJGdG5QWnVNVjBvY25WZEJIcVBnR3hTUXBYZ3Q2RlRab2R6THlqU3VUblBua2d3MTFZSVFn?oc=5"
            },
            {
              "n": 1037,
              "title": "뉴욕증시, 엔비디아·오픈AI 겹악재에 하락…나스닥 2.4%↓(종합)",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261205008951072"
            },
            {
              "n": 1041,
              "title": "뉴욕증시, 엔비디아·오픈AI 겹악재에 하락…나스닥 2.4%↓",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261205008900072"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-05",
          "rank_by_count": 5,
          "name": "엔비디아 보고서 지연",
          "easy": "최고경영자 위기를 겪고 있는 엔비디아가 분기보고서의 법정 제출 마감 시한을 넘길 것이라는 관측이 나왔습니다. 보고 체계에 중대한 결함이 있다는 이유 때문인데요, 쉽게 말하면 회사의 재무 통제 과정에 구멍이 생겼다는 말입니다. 이 소식으로 인해 주가가 7%대 급락하는 등 투자자들의 불안이 커진 셈이에요.",
          "quote": "엔비디아, 젠슨황 파장에 분기보고서 제출연기…",
          "member_count": 4,
          "sample_articles": [
            {
              "n": 1034,
              "title": "엔비디아, 젠슨황 파장에 분기보고서 제출연기…\"재무통제 중대결함\"(종합)",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261205005651091"
            },
            {
              "n": 1043,
              "title": "엔비디아, 분기보고서 제출 마감시한 넘길듯…주가 7%대 급락",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261205005600091"
            },
            {
              "n": 109,
              "title": "엔비디아, 분기 보고서 제출 연기…\"보고 체계 중대한 결함\" | - 연합인포맥스",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMidEFVX3lxTE9hanZsaTlFcjlJYmJURElFX0Z2M1llXzl1QlQxUFhhSmdEMUZlT3p5d05vcWhYdjlFQkN0OTF2THdUMW5tdUdwd2pvT0g0Q3RlREhXQy1FanlCblZXUHdDTEZ2N1FoSGVhSFp4S2J1RFcxRFVn?oc=5"
            },
            {
              "n": 108,
              "title": "젠슨 황 불륜 캐다 ‘내부통제 구멍’…엔비디아, 20년 만에 분기보고서 지각 - 동아일보",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMic0FVX3lxTE9iajg4Z3c3Z05UM2hraVlQc0JfYmtaamZ4dUpSSzBiMVNabHZUak1PM1BSTDhFQ0xLS2pPSGFXLUxTTWJSeHhBYmFZZDljd2d4RE9YLTlyTDUyZ3k5U1N4eUJuUlRUOVpDdUdLcGxIYU5ENFHSAWZBVV95cUxNdTEyYWExQTl1WVN5YU5hV1B0a0NOOUdEbkN4bElXRXp5UnlhcHl4emlhck5PSFhBMlA0YWo5V05GZHVxMTAwblhQSEM3c1A0TnZVM0dSWHFBU1p1anFtTmdCcWlMdlE?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-06",
          "rank_by_count": 6,
          "name": "트럼프 관세 경고",
          "easy": "도널드 트럼프 미국 대통령이 미국에 공장을 짓지 않으면 300% 관세를 물리겠다고 거듭 경고했습니다. 한국을 콕 집어 거론하며 미국 중심의 생산 체제를 강조한 건데요, 뭔 소리냐면 글로벌 기업들에게 미국 내 투자를 강제하겠다는 압박이라는 말입니다.",
          "quote": "트럼프 ",
          "member_count": 3,
          "sample_articles": [
            {
              "n": 151,
              "title": "트럼프 \"美에 공장 안 지으면 300% 관세\"... 한국도 콕 집어 거론 - 조선일보",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMingFBVV95cUxNMEZkUWNVbDJWbFE5WHUxa1RBZm04QXoyMElXYXR5cGtyVmZDN0wxakNGT3ZmZHVoSjAyclVXbU0zM18yeTZWOGxGQURPZzVYWVJFRzhqcjFlMUwwVHdqVGlNMk1RNXRsNE1pd2FORWN5elhsa1hvcjFWRzg5X1Z2Yk1QOU9JZVR4NXI0UmR6RTRJY1N5M2NZODgxVExvUQ?oc=5"
            },
            {
              "n": 150,
              "title": "“미국에 공장 지어라” 트럼프, 300% 관세 또 경고…한국 콕 짚기도 - 한겨레",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMib0FVX3lxTE9MQm1tbktJVDZLVnIwOW5QcGhOWEljX3FqRWxfWjJ1X3h6Y3h0bC0yb0EzcnV6aHlsTi0zUnlQTjh2QTJOS3M4eGZiVGhoU3JjS2c1ZWNWNndFcTJaS0dXRkRnWVRCRFRYSDJLbnFFOA?oc=5"
            },
            {
              "n": 153,
              "title": "[인사이트 뉴스] 트럼프 \"美에 공장 안 지으면 300% 관세\"…SK하이닉스 美공장 계획은 무산 - https://www.moneystorm.kr/",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE8wZnZiZVU1cnRpRWRBM1d5VzJiUkJ5NnBoWG1VNDFESkt5YldvR3JsM0xnOXd0MEF4eUZQVHZpZ01JWEg4STRnVmhHdlNnb0tkZGtQUW1xZnU1Ml9EbENET0RsbXhCT2dJS2c?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-07",
          "rank_by_count": 7,
          "name": "나주시 국비 확보",
          "easy": "전남 나주시가 내년도 국비 5552억 원을 확보하며 5년 연속 증가 기록을 세웠습니다. 이 예산은 인공태양과 반도체 등 미래 신산업 육성에 집중 투입될 예정인데요, 뭔 소리냐면 지역 경제의 미래 먹거리를 키울 기반 시설 마련에 탄력이 붙었다는 말입니다.",
          "quote": "나주시, 내년 국비 5552억 확보…인공태양·반도체 사업에 1683억",
          "member_count": 3,
          "sample_articles": [
            {
              "n": 176,
              "title": "나주시, 내년 국비 5552억 확보…인공태양·반도체 사업에 1683억 - 브릿지경제",
              "source_name": "'핵융합 초전도'",
              "link": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE13YXRQTXBERm56MzMxanhERFNLMGJELWRoQkI0bWdVSS14dGNEQW1HcXRFMWJDUVZiSkFUT3FjT1dmbUNvb2RGZHVUZXdPc19rakN3MV9UTXVSQQ?oc=5"
            },
            {
              "n": 180,
              "title": "나주시, 국비 5552억 확보 ′5년 연속 증가′…인공태양·반도체 미래산업 육성 탄력 - 메가경제",
              "source_name": "'핵융합 초전도'",
              "link": "https://news.google.com/rss/articles/CBMickFVX3lxTE8zSmtSYUxNVUxaNDJEaTlGd1FGMHdtZ1dhZ291aVFSZXFaZWNqSHI2R1pVMnRUUzBFdGRNenhNd0kwMjZVWE95eTJlZ1Z6VEQzYThQbGt4T2F3LXJqZHVDZHRHVWhUQmxxXzdXOUFMMEdod9IBckFVX3lxTE8zSmtSYUxNVUxaNDJEaTlGd1FGMHdtZ1dhZ291aVFSZXFaZWNqSHI2R1pVMnRUUzBFdGRNenhNd0kwMjZVWE95eTJlZ1Z6VEQzYThQbGt4T2F3LXJqZHVDZHRHVWhUQmxxXzdXOUFMMEdodw?oc=5"
            },
            {
              "n": 179,
              "title": "나주시, 2027년 국비 5552억 원 확보 - https://www.theleader.co.kr/",
              "source_name": "'핵융합 초전도'",
              "link": "https://news.google.com/rss/articles/CBMibkFVX3lxTFBUa0M0NFFORmhPa1pxRVpJWjZZM1BFbHJvUkNBdmc1LXEyX2hFckg0TDlDaTB4WjFwNmJ1TUpsMXhRcW9wMm9idndBTnRCNEpuVWJoQzNpLTZDUFhuU0Etdm9nVG9xQ1lfRmlpLXJR?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-08",
          "rank_by_count": 8,
          "name": "세계식량가격지수 하락",
          "easy": "세계식량가격지수가 두 달 연속 하락했습니다. 유제품을 제외한 모든 품목군의 가격지수가 내린 가운데 특히 설탕 가격이 9.7% 내리는 등 큰 폭으로 떨어졌다는 건데요, 쉽게 말하면 전반적인 먹거리 물가 압박이 한결 줄어들었다는 말입니다.",
          "quote": "세계식량가격지수 두 달 연속 하락…설탕 가격 9.7% 내려",
          "member_count": 2,
          "sample_articles": [
            {
              "n": 1000,
              "title": "세계식량가격지수 두 달 연속 하락…설탕 가격 9.7% 내려",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261205035000030"
            },
            {
              "n": 941,
              "title": "유제품 빼고 가격 다 떨어졌다…그래도 1년 전보다는 비싸다는데",
              "source_name": "매일경제 경제",
              "link": "https://www.mk.co.kr/news/economy/12226884"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-09",
          "rank_by_count": 9,
          "name": "엑셈 한전 사업 수주",
          "easy": "엑셈이 한국전력과 56억 원 규모의 MDMS 수용기반 확대 및 운영환경 개선 사업 계약을 체결했습니다. 한국전력의 스마트그리드 시스템 고도화에 직접 참여하게 된 건데요, 쉽게 말하면 전력 데이터 관리 시스템을 더 넓게 구축하는 역할을 맡았다는 말입니다.",
          "quote": "엑셈, 한국전력 MDMS 고도화 사업 참여…56억원 규모 계약 체결",
          "member_count": 2,
          "sample_articles": [
            {
              "n": 58,
              "title": "엑셈, 한국전력 MDMS 고도화 사업 참여…56억원 규모 계약 체결 - 서울파이낸스",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTFBoYURqQlBoZGRZYVhlOWlrRkFGaDduTGZWdFN1dFJKUEZzNDNnVzFpcEQwd0h0M0xNQTVTaUFEUDJtcGdhc0txX282S0JxY1NsTzkzdlZ3bDJrdkFrbDd1Vy1mS1dpdlZTcnc?oc=5"
            },
            {
              "n": 56,
              "title": "엑셈, 56억 원 규모 한국전력 ‘MDMS 수용기반 확대 및 운영환경 개선 사업’ 수주 - 하이테크정보",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5ZWkFnZFlrODNPZEM2Mnh2S3lpa2t5RWNIODZTbHJsVllLRFFMb0E2NUZEWjhUbTVySWlwMHhrNVVueGNOVVVlbjVoaDltakgtRDM2M3NhUGFrX2kwdHpZcDVqQWJzTnowdEHSAWxBVV95cUxQMWFJTnN4WjlZM3N5RjBRODhaaGVoLXVJNHpsOEpPT3c4aFFiSkRYTDhPamM1Yl9aaDdiclF0NFA0VlVTbnVpVG9XbWNVN0RsLUk1ck9LT1F3MTJhVVEzb09ETzhYbEVySWhtMVI?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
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
          "source": "v2_secretary/결과/문앞/2026-12-06_문앞교통정리_길별.json"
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
          "val": 52,
          "source": "v2_secretary/결과/거푸집1/FRED_지표표.csv"
        },
        "bok_rows_total": {
          "val": 61,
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
          "date": "2026-12-03",
          "value": "3.48",
          "unit": "%p",
          "prev_date": "2026-12-02",
          "prev_value": "3.48",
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
          "val": 5,
          "source": "v2_secretary/결과/문앞/2026-12-06_문앞교통정리_길별.json"
        },
        "summarized_today": {
          "val": 2,
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        "bad_numbers_today": {
          "val": 0,
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        "fed_speeches_total": {
          "val": 31,
          "source": "v2_secretary/결과/연준연설/"
        }
      },
      "items": [
        {
          "id": "ibb8425607a",
          "source_name": "산업부 보도 RSS(POST)",
          "kind": "산업통상부 보도자료",
          "writer": "산업통상부",
          "title": "(참고자료)남미 거대 시장의 문을 다시 두드린다",
          "easy1_title": "남미와 멈췄던 무역협정 협상을 다시 시작합니다",
          "easy1_desc": "산업통상부는 4일 우루과이 몬테비데오에서 열린 제69차 메르코수르 정상회의에서 한-메르코수르 무역협정(TA) 협상을 5년 만에 재개하기로 했다고 밝혔는데요. 이는 브라질, 아르헨티나, 우루과이, 파라과이로 구성된 남미 최대 경제권과 다시 손을 잡고 시장을 넓히겠다는 겁니다. 쉽게 말하면, 그동안 멈춰 있던 거대 시장과의 무역 장벽을 허물어보겠다는 셈이에요.",
          "easy2_title": "핵심광물 공급망을 다지고 K-소비재 수출을 넓히겠습니다",
          "easy2_desc": "브라질의 니오븀이나 아르헨티나의 리튬 같은 핵심광물의 조달선을 다변화하는 동시에, 대브라질 화장품 수출액이 2022년 881만 달러에서 2025년 5,430만 달러로 늘어난 것처럼 K-컬쳐의 인기를 수출 기회로 잇겠다는 계획인데요. 자동차와 기계 같은 전통 품목부터 화장품 같은 유망 소비재까지 진출 여건을 개선한다는 장점이 있는 반면, 타국과의 경쟁 속에서 현장 여건을 꾸준히 챙겨야 한다는 점도 함께 따라온다는 겁니다. 쉽게 말하면, 자원 공급 안정을 다지면서 K-소비재의 남미 공략에 속도를 내겠다는 말이에요.",
          "topic": "산업통상부가 메르코수르와의 무역협정 협상을 재개하고 핵심광물 공급망과 소비재 수출 다변화를 추진하겠다는 내용의 발표예요.",
          "points": [
            "한-메르코수르 무역협정 재개: 2021년 제7차 공식협상 이후 5년 만에 남미 공동 시장과의 무역협정 협상을 다시 시작하기로 했는데요. 브라질, 아르헨티나, 우루과이, 파라과이 등 4개국 기준으로 인구 약 2억 7천만 명, 국내 총생산(GDP) 약 3조 6천억 달러에 달하는 남미 최대 경제권과 손을 잡는 겁니다. 뭔 소리냐면, 특정 시장 의존도가 높은 무역 구조를 넓힐 마지막 거대 경제권 열쇠를 쥐겠다는 말이에요.",
            "핵심광물 조달선 다변화: 브라질의 니오븀과 아르헨티나의 리튬 등 첨단산업 공급망에 필요한 광물을 안정적으로 확보하겠다는 계획인데요. 브라질은 세계 생산량 중 90% 이상을 차지하는 니오븀을 갖고 있고, 아르헨티나는 2025년 기준 세계 5위 리튬 생산국이거든요. 쉽게 말하면, 핵심광물의 조달선을 넓혀 첨단산업의 안정을 뒷받침하겠다는 겁니다.",
            "K-소비재 수출 확대: 남미에서 불고 있는 K-컬쳐의 인기를 실제 수출 성과로 연결하겠다는 방침인데요. 우리 화장품의 대브라질 수출은 2022년 881만 달러에서 2025년 5,430만 달러로 3년 만에 6배 이상 늘었고 올해 상반기에도 전년 동기 대비 약 83% 증가했거든요. 뭔 소리냐면, 자동차와 기계뿐만 아니라 화장품과 식품 같은 유망 소비재까지 시장 접근을 넓히겠다는 말이에요."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "",
          "body_chars": "4082",
          "link": "https://www.motir.go.kr/kor/article/ATCLe0854704d/172504/view",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        },
        {
          "id": "ia1eb7b2902",
          "source_name": "산업부 보도 RSS(POST)",
          "kind": "산업통상부 보도자료",
          "writer": "산업통상부",
          "title": "(설명자료)석유화학단지 대응특별지역 추진 관련 보도는 사실과 다릅니다",
          "easy1_title": "석유화학단지 위기지역 추진 보도는 결정된 바 없다",
          "easy1_desc": "매일경제에서 보도한 석유화학단지 대응특별지역 추진 내용을 짚어봤더니, 정부에서는 그런 사안이 결정된 바 없다고 밝혔거든요. 뭔 소리냐면, 아직 확정되지도 않은 내용이 앞서 나간 보도라는 말이에요. 쉽게 말하면, 사실이 아니니 보도에 유의해 달라는 겁니다.",
          "easy2_title": "앞으로 나오는 관련 보도에 주의해 달라고 당부했다",
          "easy2_desc": "그래서 산업통상부는 관련 보도에 유의해 달라는 입장을 냈는데요, 방법은 사실이 아닌 내용을 바로잡아 정확한 소식을 전하겠다는 계획이에요. 정확한 내용을 알 수 있다는 장점이 있는데, 대신 확정되지 않은 대책을 미리 가늠하기 어렵다는 점도 같이 따라온다는 겁니다.",
          "topic": "석유화학단지 대응특별지역 추진 관련 보도에 대한 산업통상부의 사실관계 해명이에요.",
          "points": [
            "매일경제 보도 내용: 매일경제에서 2026년 12월 4일에 벼랑 몰린 석화산단과 위기특별지역 추진 관련 내용을 보도했는데요, 정부의 입장은 이와 달랐습니다. 뭔 소리냐면, 보도된 내용이 사실과 다르니 주의해야 한다는 말이에요.",
            "정부의 입장 표명: 그래서 산업통상부는 산업위기대응특별지역 지정이나 요건 완화 같은 사안이 결정된 바 없다고 밝혔습니다. 뭔 소리냐면, 아직 정해진 게 없는데 마치 정해진 것처럼 보도되었다는 말이에요.",
            "보도 유의 당부: 이와 관련해 산업통상부는 화학산업과와 지역경제진흥과의 담당자들을 통해 사실이 아님을 분명히 알렸습니다. 쉽게 말하면, 추측성 보도에 유의해 달라고 당부한 셈이에요."
          ],
          "evidence_ok": "6/6",
          "bad_numbers": "",
          "check_flags": "",
          "body_chars": "368",
          "link": "https://www.motir.go.kr/kor/article/ATCLe0854704d/172503/view",
          "addr": "처리-2",
          "source": "v2_secretary/결과/거푸집2/거푸집2_요약표.csv"
        }
      ],
      "fed_speeches": [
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
        },
        {
          "file": "2026-12-01_증언_Bowman_bowman20261201a.md",
          "title": "[증언] 2026-12-01 · Vice Chair for Supervision Michelle W. Bowman",
          "summary_lines": [
            "\"작은 은행을 돕고 낡은 기준을 손보겠다\"",
            "\"은행의 위기 대응 능력을 높이고 감독 구조를 고치겠다\""
          ],
          "addr": "처리-6",
          "source": "v2_secretary/결과/연준연설/2026-12-01_증언_Bowman_bowman20261201a.md"
        }
      ]
    },
    "ch4_news": {
      "title": "챕터 4 · 뉴스 사건 묶기",
      "addr": "처리-3",
      "status": "돎 (하루 AI 2콜 독립 묶기 대조)",
      "counts": {
        "news_in": {
          "val": 185,
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        "events_out": {
          "val": 9,
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        "single_out": {
          "val": 149,
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        "all_clusters": {
          "val": 158,
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        "bad_numbers": {
          "val": 0,
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        "calls": {
          "val": 2,
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        }
      },
      "events": [
        {
          "id": "e261206-01",
          "rank_by_count": 1,
          "name": "SK하이닉스 뉴욕 공장 철회설",
          "easy": "로이터통신 등 외신에서 SK하이닉스가 60조 원 규모의 미국 뉴욕 공장 건설 계획을 철회했다고 보도했습니다. 美 공장을 지으려다 중국 허가에 막혔다는 이야기가 나왔는데요, 이에 대해 SK하이닉스는 확정된 바 없다는 입장을 밝혔습니다. 다만 이 소식으로 인해 미국 증시에 상장된 ADR 주가가 5%대 급락하는 등 시장이 크게 흔들렸다는 겁니다.",
          "quote": "로이터 ",
          "member_count": 7,
          "sample_articles": [
            {
              "n": 93,
              "title": "로이터 \"SK하이닉스, '60조원 규모' 美 뉴욕 공장 계획 철회\" - 이코노미스트",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiYkFVX3lxTE0yYkFPVC1nb0pOb1pCWWRBR3kzVl9kQzdtbWVEV2E0Y29oU1BRckhfSnhPYWRIeVN2bW9POUYyQmd5TzJRaEpWN0xkS2JtXzZic1I4ZFQwYnREZmlEYkxJV2h3?oc=5"
            },
            {
              "n": 91,
              "title": "\"60조 미국 낸드 공장 철회\"?…SK하이닉스 \"확정된 바 없어\" - JTBC",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE1jSzNjUm02QUJFVzNweTBJR2c5ZWpkMm1la3ZlZU9JUzNCalkxR3A2V3I0VzlITXBiSmVwQ2JkY1FVdDlqbEZfRW5rRVpHbG8tWjZYYw?oc=5"
            },
            {
              "n": 157,
              "title": "트럼프 \"美에 공장 안지으면 300% 관세...SK하이닉스 공장 철회 보도 '오비이락' - 경북도민일보",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE1lZGhlTzJmOFBVOE5PSFNwM2JRbHlNUVNFMzZ4RDR1NTlRVFRlSExfRWlkOWoxUURwTG1QZnJoNVFoRGFuNE54ZWY4NWd2S3NvWHlyMFF3Ny1lOHBSWkVWZkZndXh3Mm9mWWc?oc=5"
            },
            {
              "n": 94,
              "title": "美 언론 “SK하이닉스, 뉴욕주 60조 낸드공장 건설 계획 철회” - 중앙일보",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiVkFVX3lxTE1hTWkyLXZJSVNqdXpabVcwZ3BwVG5vMWhrdC13SkRfRnZzWHFoV0dwWkNaQ3ZhNTUyRnRBYUwxaWZuQWpzdTduVVkzNTE5NUpPUV9iSURn?oc=5"
            },
            {
              "n": 90,
              "title": "SK하이닉스, 뉴욕 공장 철회설에 \"확정된 바 없어\"…ADR 5%대 급락 - 연합인포맥스",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTFA5eWlObmNoX0hPUmVGYXpwZnFaaFk1SmZwcjhRUllXaHE4ZVlUNEZFMXZzOHVjU1laUEtrdXNXTmtSU0JPcTk2TUZrcFNMaEVFM3lsaWZNNGhGRU96VWRVVjMxSHFWTGhvWkhzWEdsZ2g?oc=5"
            },
            {
              "n": 97,
              "title": "삼성전자·SK하이닉스 반도체 호황이라는데…59.5%에서 24.5%로 낮아진 ‘이 숫자’ - 데일리25",
              "source_name": "'삼성전자 반도체'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBwMUFtekhPRS1UbC1lVEMtWGdfNVZZOGxIUkVQNi1jbEJkdjRzT2xTZWpGdXJBXzRGdFUxd3E5UEFwUXE3OWpIMmtIV3BWR1VkanIybzg3VjRjZm9XRkFuSGxNVmFWN0c2RHctWQ?oc=5"
            },
            {
              "n": 917,
              "title": "美 공장 지으려다 中 허가에 막혀…SK하이닉스, 뉴욕 투자 철회 보도",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026120510407"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-02",
          "rank_by_count": 2,
          "name": "트럼프 연준 금리 압박",
          "easy": "도널드 트럼프 미국 대통령이 미 연방준비제도의 내주 기준금리 결정을 앞두고 금리를 낮춰야 한다고 거듭 주장했습니다. 연준의 사고방식이 잘못되었으며 금리를 올려선 안 된다는 건데요, 뭔 소리냐면 금리 인하를 노골적으로 압박해 경제 성장을 유도하겠다는 말입니다. 이 발언의 영향으로 뉴욕 증시가 일제히 하락했다는 분석이에요.",
          "quote": "트럼프, 연준 금리결정 앞두고 ",
          "member_count": 5,
          "sample_articles": [
            {
              "n": 1020,
              "title": "트럼프, 연준 금리결정 앞두고 \"금리 낮춰야…사고방식 잘못돼\"",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261205007500071"
            },
            {
              "n": 164,
              "title": "트럼프 \"연준, 잘못된 사고방식 바꿔야…금리 올려선 안 돼\" - 연합인포맥스",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTFBBd3FfdXNqNjBnd0hHOHVUV0ktc3dva0c3R0l4SGw5dkdSQ19BTVQyVDdJdW41TGc2VXpDUmhvQ19McndmOXdJWU1FZDBlWEtrSzk2d1JiZzI1REJrMHNMQlBTa3JCMzZFS0tNS3VJX2I?oc=5"
            },
            {
              "n": 161,
              "title": "뉴욕 증시 일제히 하락...트럼프 \"연준 금리 인하해야\" - YTN",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMiXkFVX3lxTFBDUXQ4eDJ2bmNwQ2FxaUQwMmNkZmZOcXpteTFYUURpb2x0TENnMktqNVczTnZ2bWFadFJBQUhMbUhKZTRVa2pvSGRvUHdPYk40cjBiQ0ktNEh2TUZhT0E?oc=5"
            },
            {
              "n": 163,
              "title": "트럼프, 연준 금리결정 앞두고 \"금리 낮춰야‥사고방식 잘못돼\" - MBC 뉴스",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMidEFVX3lxTE5kQjFEb2JqbE5HUmdGbDYzSUZDaXZnMlhROG9mY2hJOXdTOHVEc21RT3AzdzlSaUZXdktIVFJPM1diRUdzYXA4WWhiTmpWWVdsdkx6WFFyRnk4OWhTbGozY1BLdGN0bm9rYjBkTVliRVd2SnRT0gF0QVVfeXFMTjhieUZieDRmVFE1Wl9FV2NBelVxM3FQRUROaFRJbHBZTUxDMVQ2NHJrSG53MWFBLTd4UTJoeXBmR1B4NnlOZS1XcHJUVUdoVEk5S1NCbXJpVFJYaVRycmxDQVlOcmFFZkF6MW9RY2dFMTI3ODc?oc=5"
            },
            {
              "n": 162,
              "title": "[속보] 트럼프 “연준 사고방식 바꿔야”...금리인하 노골적 압박 - 문화일보",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMiUEFVX3lxTE1HVk1Jc3R4OExDWFlUT1k3RnB0bmhzaUFrTW5PN3FnQmo1dFFmWUdGd2FWYjVvbmxqTE4tcFFRNHBYRGpZbEhTa3FsMjBQbjFQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-03",
          "rank_by_count": 3,
          "name": "HBM·SSD 수출 급증",
          "easy": "고대역폭메모리와 솔리드 스테이트 드라이브 수출이 11개월 연속 세 자릿수 성장을 기록했습니다. 고성능 반도체가 수출 하방을 든든하게 받치고 있다는 건데요, 쉽게 말하면 AI 반도체 초격차 덕분에 한국 경제의 체질 자체가 달라졌다는 말입니다.",
          "quote": "HBM·SSD 수출 11개월째 세 자릿수 성장…고성능 반도체 경쟁력 입증",
          "member_count": 5,
          "sample_articles": [
            {
              "n": 81,
              "title": "HBM·SSD 수출 11개월째 세 자릿수 성장…고성능 반도체 경쟁력 입증 - 산경투데이",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTE1CRngzRmhuQlhlczhlUE1yR2JISTRaMlVPUVk0MVZhLU02dXRZYU0zdFZPTGxCYkVsajRiUmdDTnNlUU5zV2FjMzMxZmJkS1A1OVg0bmlWVEF3RzAteERTcGUzc0VNY2tGRTd6OHRfWjDSAXRBVV95cUxQLVcwdGQwTnprZE1pQ0RIS2tHbDkxQ0FlRHVnblJvX1RwakxUMmFXekhOYlZWaXFEVm5FQTdrYmZodEhJQjRQN19od2h3b2RSWFIzM1pLSUU1Z19DVC1CMlRscmJzVzIwOHlMOE9aOWRJams2VQ?oc=5"
            },
            {
              "n": 80,
              "title": "HBM·SSD 수출 11개월 연속 세 자릿수 성장...고성능 반도체가 수출 견인 - M이코노미뉴스",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFBXT3l4emxvQmRfQW1LQXlsblFpV0xNeVlQSFRuLTctYkx2eVBGaWhYU1BvNlY3V3hQRkYzNHFhc1BXQWhhZkx4VHRTZzgzNUJWYzczSlN6MkFhX0hlUElvTWIwYkQwZEU?oc=5"
            },
            {
              "n": 82,
              "title": "中공세 뚫은 'AI 반도체 초격차'…HBM·SSD가 한국 체질 바꿨다 - www.ebn.co.kr",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE1UM2l2Yy1ubUZfdkdVLTN0d0x3YVBLSkRZQW9HMWwwMWR2cWUyd0hkS2hrUTFWbFJ1YUlZendGeWVYVVdXLUhqOHY2WVU5Z2laZWVpU3N3WnBsOXl1enBEalllS2lJOXY4?oc=5"
            },
            {
              "n": 84,
              "title": "수출 하방 받치는 HBM 등 복합구조칩·SSD…11개월째 세자릿수↑ - 연합뉴스",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE5FbjFGdklvd1VCeXBkU3piaVMzVGlGcmFSY3pJWnF1MnZ5d3J1b0FxQUtYOW5vbXJYcWZDa3ZiaHJYQ2ZZX1ZnWTFZaEVIcHpnbWRWUmRmejdMazDSAWBBVV95cUxPLWtzTmp3anl4LTlsXzE2SElsYlJ5aHF4RGtLbGxmNER3Qk44Rkt2NHlsTWJZNXEtcHJZWEhUNUY4WU5SSjhHOHJYTGk2T3NoWmhLWEtuc2MyWlVuRXlwZ2I?oc=5"
            },
            {
              "n": 1015,
              "title": "수출 하방 받치는 HBM 등 복합구조칩·SSD…11개월째 세자릿수↑",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261204154600003"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-04",
          "rank_by_count": 4,
          "name": "뉴욕증시 AI 악재 하락",
          "easy": "엔비디아의 분기보고서 제출 지연 전망과 오픈AI의 매출 부진 보도가 겹치면서 인공지능 관련 악재가 터져 나왔습니다. 이로 인해 나스닥 지수가 2.4% 내리는 등 뉴욕증시가 크게 하락했는데요, 쉽게 말하면 AI 산업의 성장성에 대한 시장의 의구심이 한꺼번에 주가에 반영됐다는 말입니다.",
          "quote": "뉴욕증시, 엔비디아·오픈AI 겹악재에 하락…나스닥 2.4%↓",
          "member_count": 5,
          "sample_articles": [
            {
              "n": 1029,
              "title": "'황 리스크'에 출렁…AI주 급락에도 S&P 500 주간 보합",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261205028700009"
            },
            {
              "n": 1040,
              "title": "오픈AI·엔비디아 악재에 AI 인프라주 급락",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261205010000009"
            },
            {
              "n": 111,
              "title": "엔비디아·오픈AI 겹악재에 뉴욕증시 급락…나스닥 2.4%↓ - 조선일보",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMijgFBVV95cUxNMXVGbzRzSGRWdDlTb1BhUmVJWHFTeEVLTm9vckJfZDNzMU9SMlpNZTlLeHRfck5mWWxYLXdHazdVdVN6U25ESUpvMU02UEE3bnVlNnc1YUM0bVJGdG5QWnVNVjBvY25WZEJIcVBnR3hTUXBYZ3Q2RlRab2R6THlqU3VUblBua2d3MTFZSVFn?oc=5"
            },
            {
              "n": 1037,
              "title": "뉴욕증시, 엔비디아·오픈AI 겹악재에 하락…나스닥 2.4%↓(종합)",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261205008951072"
            },
            {
              "n": 1041,
              "title": "뉴욕증시, 엔비디아·오픈AI 겹악재에 하락…나스닥 2.4%↓",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261205008900072"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-05",
          "rank_by_count": 5,
          "name": "엔비디아 보고서 지연",
          "easy": "최고경영자 위기를 겪고 있는 엔비디아가 분기보고서의 법정 제출 마감 시한을 넘길 것이라는 관측이 나왔습니다. 보고 체계에 중대한 결함이 있다는 이유 때문인데요, 쉽게 말하면 회사의 재무 통제 과정에 구멍이 생겼다는 말입니다. 이 소식으로 인해 주가가 7%대 급락하는 등 투자자들의 불안이 커진 셈이에요.",
          "quote": "엔비디아, 젠슨황 파장에 분기보고서 제출연기…",
          "member_count": 4,
          "sample_articles": [
            {
              "n": 1034,
              "title": "엔비디아, 젠슨황 파장에 분기보고서 제출연기…\"재무통제 중대결함\"(종합)",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261205005651091"
            },
            {
              "n": 1043,
              "title": "엔비디아, 분기보고서 제출 마감시한 넘길듯…주가 7%대 급락",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261205005600091"
            },
            {
              "n": 109,
              "title": "엔비디아, 분기 보고서 제출 연기…\"보고 체계 중대한 결함\" | - 연합인포맥스",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMidEFVX3lxTE9hanZsaTlFcjlJYmJURElFX0Z2M1llXzl1QlQxUFhhSmdEMUZlT3p5d05vcWhYdjlFQkN0OTF2THdUMW5tdUdwd2pvT0g0Q3RlREhXQy1FanlCblZXUHdDTEZ2N1FoSGVhSFp4S2J1RFcxRFVn?oc=5"
            },
            {
              "n": 108,
              "title": "젠슨 황 불륜 캐다 ‘내부통제 구멍’…엔비디아, 20년 만에 분기보고서 지각 - 동아일보",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMic0FVX3lxTE9iajg4Z3c3Z05UM2hraVlQc0JfYmtaamZ4dUpSSzBiMVNabHZUak1PM1BSTDhFQ0xLS2pPSGFXLUxTTWJSeHhBYmFZZDljd2d4RE9YLTlyTDUyZ3k5U1N4eUJuUlRUOVpDdUdLcGxIYU5ENFHSAWZBVV95cUxNdTEyYWExQTl1WVN5YU5hV1B0a0NOOUdEbkN4bElXRXp5UnlhcHl4emlhck5PSFhBMlA0YWo5V05GZHVxMTAwblhQSEM3c1A0TnZVM0dSWHFBU1p1anFtTmdCcWlMdlE?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-06",
          "rank_by_count": 6,
          "name": "트럼프 관세 경고",
          "easy": "도널드 트럼프 미국 대통령이 미국에 공장을 짓지 않으면 300% 관세를 물리겠다고 거듭 경고했습니다. 한국을 콕 집어 거론하며 미국 중심의 생산 체제를 강조한 건데요, 뭔 소리냐면 글로벌 기업들에게 미국 내 투자를 강제하겠다는 압박이라는 말입니다.",
          "quote": "트럼프 ",
          "member_count": 3,
          "sample_articles": [
            {
              "n": 151,
              "title": "트럼프 \"美에 공장 안 지으면 300% 관세\"... 한국도 콕 집어 거론 - 조선일보",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMingFBVV95cUxNMEZkUWNVbDJWbFE5WHUxa1RBZm04QXoyMElXYXR5cGtyVmZDN0wxakNGT3ZmZHVoSjAyclVXbU0zM18yeTZWOGxGQURPZzVYWVJFRzhqcjFlMUwwVHdqVGlNMk1RNXRsNE1pd2FORWN5elhsa1hvcjFWRzg5X1Z2Yk1QOU9JZVR4NXI0UmR6RTRJY1N5M2NZODgxVExvUQ?oc=5"
            },
            {
              "n": 150,
              "title": "“미국에 공장 지어라” 트럼프, 300% 관세 또 경고…한국 콕 짚기도 - 한겨레",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMib0FVX3lxTE9MQm1tbktJVDZLVnIwOW5QcGhOWEljX3FqRWxfWjJ1X3h6Y3h0bC0yb0EzcnV6aHlsTi0zUnlQTjh2QTJOS3M4eGZiVGhoU3JjS2c1ZWNWNndFcTJaS0dXRkRnWVRCRFRYSDJLbnFFOA?oc=5"
            },
            {
              "n": 153,
              "title": "[인사이트 뉴스] 트럼프 \"美에 공장 안 지으면 300% 관세\"…SK하이닉스 美공장 계획은 무산 - https://www.moneystorm.kr/",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE8wZnZiZVU1cnRpRWRBM1d5VzJiUkJ5NnBoWG1VNDFESkt5YldvR3JsM0xnOXd0MEF4eUZQVHZpZ01JWEg4STRnVmhHdlNnb0tkZGtQUW1xZnU1Ml9EbENET0RsbXhCT2dJS2c?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-07",
          "rank_by_count": 7,
          "name": "나주시 국비 확보",
          "easy": "전남 나주시가 내년도 국비 5552억 원을 확보하며 5년 연속 증가 기록을 세웠습니다. 이 예산은 인공태양과 반도체 등 미래 신산업 육성에 집중 투입될 예정인데요, 뭔 소리냐면 지역 경제의 미래 먹거리를 키울 기반 시설 마련에 탄력이 붙었다는 말입니다.",
          "quote": "나주시, 내년 국비 5552억 확보…인공태양·반도체 사업에 1683억",
          "member_count": 3,
          "sample_articles": [
            {
              "n": 176,
              "title": "나주시, 내년 국비 5552억 확보…인공태양·반도체 사업에 1683억 - 브릿지경제",
              "source_name": "'핵융합 초전도'",
              "link": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE13YXRQTXBERm56MzMxanhERFNLMGJELWRoQkI0bWdVSS14dGNEQW1HcXRFMWJDUVZiSkFUT3FjT1dmbUNvb2RGZHVUZXdPc19rakN3MV9UTXVSQQ?oc=5"
            },
            {
              "n": 180,
              "title": "나주시, 국비 5552억 확보 ′5년 연속 증가′…인공태양·반도체 미래산업 육성 탄력 - 메가경제",
              "source_name": "'핵융합 초전도'",
              "link": "https://news.google.com/rss/articles/CBMickFVX3lxTE8zSmtSYUxNVUxaNDJEaTlGd1FGMHdtZ1dhZ291aVFSZXFaZWNqSHI2R1pVMnRUUzBFdGRNenhNd0kwMjZVWE95eTJlZ1Z6VEQzYThQbGt4T2F3LXJqZHVDZHRHVWhUQmxxXzdXOUFMMEdod9IBckFVX3lxTE8zSmtSYUxNVUxaNDJEaTlGd1FGMHdtZ1dhZ291aVFSZXFaZWNqSHI2R1pVMnRUUzBFdGRNenhNd0kwMjZVWE95eTJlZ1Z6VEQzYThQbGt4T2F3LXJqZHVDZHRHVWhUQmxxXzdXOUFMMEdodw?oc=5"
            },
            {
              "n": 179,
              "title": "나주시, 2027년 국비 5552억 원 확보 - https://www.theleader.co.kr/",
              "source_name": "'핵융합 초전도'",
              "link": "https://news.google.com/rss/articles/CBMibkFVX3lxTFBUa0M0NFFORmhPa1pxRVpJWjZZM1BFbHJvUkNBdmc1LXEyX2hFckg0TDlDaTB4WjFwNmJ1TUpsMXhRcW9wMm9idndBTnRCNEpuVWJoQzNpLTZDUFhuU0Etdm9nVG9xQ1lfRmlpLXJR?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-08",
          "rank_by_count": 8,
          "name": "세계식량가격지수 하락",
          "easy": "세계식량가격지수가 두 달 연속 하락했습니다. 유제품을 제외한 모든 품목군의 가격지수가 내린 가운데 특히 설탕 가격이 9.7% 내리는 등 큰 폭으로 떨어졌다는 건데요, 쉽게 말하면 전반적인 먹거리 물가 압박이 한결 줄어들었다는 말입니다.",
          "quote": "세계식량가격지수 두 달 연속 하락…설탕 가격 9.7% 내려",
          "member_count": 2,
          "sample_articles": [
            {
              "n": 1000,
              "title": "세계식량가격지수 두 달 연속 하락…설탕 가격 9.7% 내려",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261205035000030"
            },
            {
              "n": 941,
              "title": "유제품 빼고 가격 다 떨어졌다…그래도 1년 전보다는 비싸다는데",
              "source_name": "매일경제 경제",
              "link": "https://www.mk.co.kr/news/economy/12226884"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-09",
          "rank_by_count": 9,
          "name": "엑셈 한전 사업 수주",
          "easy": "엑셈이 한국전력과 56억 원 규모의 MDMS 수용기반 확대 및 운영환경 개선 사업 계약을 체결했습니다. 한국전력의 스마트그리드 시스템 고도화에 직접 참여하게 된 건데요, 쉽게 말하면 전력 데이터 관리 시스템을 더 넓게 구축하는 역할을 맡았다는 말입니다.",
          "quote": "엑셈, 한국전력 MDMS 고도화 사업 참여…56억원 규모 계약 체결",
          "member_count": 2,
          "sample_articles": [
            {
              "n": 58,
              "title": "엑셈, 한국전력 MDMS 고도화 사업 참여…56억원 규모 계약 체결 - 서울파이낸스",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTFBoYURqQlBoZGRZYVhlOWlrRkFGaDduTGZWdFN1dFJKUEZzNDNnVzFpcEQwd0h0M0xNQTVTaUFEUDJtcGdhc0txX282S0JxY1NsTzkzdlZ3bDJrdkFrbDd1Vy1mS1dpdlZTcnc?oc=5"
            },
            {
              "n": 56,
              "title": "엑셈, 56억 원 규모 한국전력 ‘MDMS 수용기반 확대 및 운영환경 개선 사업’ 수주 - 하이테크정보",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5ZWkFnZFlrODNPZEM2Mnh2S3lpa2t5RWNIODZTbHJsVllLRFFMb0E2NUZEWjhUbTVySWlwMHhrNVVueGNOVVVlbjVoaDltakgtRDM2M3NhUGFrX2kwdHpZcDVqQWJzTnowdEHSAWxBVV95cUxQMWFJTnN4WjlZM3N5RjBRODhaaGVoLXVJNHpsOEpPT3c4aFFiSkRYTDhPamM1Yl9aaDdiclF0NFA0VlVTbnVpVG9XbWNVN0RsLUk1ck9LT1F3MTJhVVEzb09ETzhYbEVySWhtMVI?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": false,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        }
      ],
      "single_articles": [
        {
          "id": "e261206-10",
          "rank_by_count": 10,
          "name": "비트코인 4만달러선까지 급락…양자 공포에 한달만에 반토막",
          "easy": "",
          "quote": "비트코인 4만달러선까지 급락…양자 공포에 한달만에 반토막",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1028,
              "title": "비트코인 4만달러선까지 급락…양자 공포에 한달만에 반토막",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261206002000091"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-11",
          "rank_by_count": 11,
          "name": "\"원전 새로 지으면, 재생에너지보다 더 비싸다\"",
          "easy": "",
          "quote": "\"원전 새로 지으면, 재생에너지보다 더 비싸다\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1222,
              "title": "\"원전 새로 지으면, 재생에너지보다 더 비싸다\" - 뉴스펭귄",
              "source_name": "'전력수급기본계획 에너지 정책'",
              "link": "https://news.google.com/rss/articles/CBMibkFVX3lxTE9yaWY3bDdZQXFuLTZSMDFiZEJLTTVaX3JTOW90aVBKeVoweHJnZEE3RzhCWVhfbEp1UkZFamhnWnVidTU5bUxUZzlxeWFKWV9PTE1BN0JodUlhZHJWVmFlZjAxcThuOGROamtjU0p30gFyQVVfeXFMT2VXSDhIWlJ1dFc3QkRWWDZPS0Q1WG8wOFgzekhfUlBjQWRmbHNtQzI0Q2wtVGRoWXk4cldoLXZQMXA2MXctM2xzRU1yWEZiekk1aTlMWG1mQUp1Zlk5NlVERGYzS3lYWjY3Slo1Qk9rN0Vn?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-12",
          "rank_by_count": 12,
          "name": "\"네덜란드, ASML 중국수출 규제 완화안도 거부…폐기 입장\"",
          "easy": "",
          "quote": "\"네덜란드, ASML 중국수출 규제 완화안도 거부…폐기 입장\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1031,
              "title": "\"네덜란드, ASML 중국수출 규제 완화안도 거부…폐기 입장\"",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261205022700009"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-13",
          "rank_by_count": 13,
          "name": "오픈AI, 이용자수 대신 단기 매출 우선…상장 대비",
          "easy": "",
          "quote": "오픈AI, 이용자수 대신 단기 매출 우선…상장 대비",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1035,
              "title": "오픈AI, 이용자수 대신 단기 매출 우선…상장 대비",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261205017900009"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-14",
          "rank_by_count": 14,
          "name": "[머니플로우] 최근 증시반등에 예탁금 90조원 회복…추가 증가는 미지수",
          "easy": "",
          "quote": "[머니플로우] 최근 증시반등에 예탁금 90조원 회복…추가 증가는 미지수",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1036,
              "title": "[머니플로우] 최근 증시반등에 예탁금 90조원 회복…추가 증가는 미지수",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261204143400008"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-15",
          "rank_by_count": 15,
          "name": "\"삼성전자, 美 냉각업체 모덱서스 인수 막바지\"",
          "easy": "",
          "quote": "\"삼성전자, 美 냉각업체 모덱서스 인수 막바지\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1038,
              "title": "\"삼성전자, 美 냉각업체 모덱서스 인수 막바지\"",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261205012700009"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-16",
          "rank_by_count": 16,
          "name": "25조 원 쏟고도 원전·SMR은 뒷전… 해마다 불어나는 보조금에 미래 투자 여력 잠식 우려",
          "easy": "",
          "quote": "25조 원 쏟고도 원전·SMR은 뒷전… 해마다 불어나는 보조금에 미래 투자 여력 잠식 우려",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1224,
              "title": "25조 원 쏟고도 원전·SMR은 뒷전… 해마다 불어나는 보조금에 미래 투자 여력 잠식 우려 - 독립신문",
              "source_name": "'전력수급기본계획 에너지 정책'",
              "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTE9uV3VmOUpRLXh0dGlXSXlERVhxOFlCUlBydUxpYXY0MnZrQVhsZjk3VUdmZDVsSXAtcFdvcVFzdlEyOFlaZTJ0dGU0Qm4tbm5kVmo1cERnR2F3TXgyRlRJWE1WcTZHQkY5cU53?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-17",
          "rank_by_count": 17,
          "name": "AI 암호위협에 비트코인 5만달러 깨졌다…2년 4개월만에 처음",
          "easy": "",
          "quote": "AI 암호위협에 비트코인 5만달러 깨졌다…2년 4개월만에 처음",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1042,
              "title": "AI 암호위협에 비트코인 5만달러 깨졌다…2년 4개월만에 처음",
              "source_name": "연합뉴스 마켓+",
              "link": "https://www.yna.co.kr/view/AKR20261205006700075"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-18",
          "rank_by_count": 18,
          "name": "Anthropic·OpenAI “AI 모델 테스트 중 암호화 취약점 발견”",
          "easy": "",
          "quote": "Anthropic·OpenAI “AI 모델 테스트 중 암호화 취약점 발견”",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 26,
              "title": "Anthropic·OpenAI “AI 모델 테스트 중 암호화 취약점 발견”",
              "source_name": "인베스팅 주식",
              "link": "https://kr.investing.com/news/stock-market-news/article-2200513"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-19",
          "rank_by_count": 19,
          "name": "Mercedes-Benz, 노조와 독일 사업장에 70억 유로 투자 합의",
          "easy": "",
          "quote": "Mercedes-Benz, 노조와 독일 사업장에 70억 유로 투자 합의",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 27,
              "title": "Mercedes-Benz, 노조와 독일 사업장에 70억 유로 투자 합의",
              "source_name": "인베스팅 주식",
              "link": "https://kr.investing.com/news/stock-market-news/article-2200505"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-20",
          "rank_by_count": 20,
          "name": "머스크 “대규모 AI 칩 임대료 급등…소규모 클러스터는 하락”",
          "easy": "",
          "quote": "머스크 “대규모 AI 칩 임대료 급등…소규모 클러스터는 하락”",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 29,
              "title": "머스크 “대규모 AI 칩 임대료 급등…소규모 클러스터는 하락”",
              "source_name": "인베스팅 주식",
              "link": "https://kr.investing.com/news/stock-market-news/article-2200484"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-21",
          "rank_by_count": 21,
          "name": "Federal Reserve Board announces approval of application by First Bancorp",
          "easy": "",
          "quote": "Federal Reserve Board announces approval of application by First Bancorp",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1054,
              "title": "Federal Reserve Board announces approval of application by First Bancorp",
              "source_name": "연준 보도자료",
              "link": "https://www.federalreserve.gov/newsevents/pressreleases/orders20261204a.htm"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-22",
          "rank_by_count": 22,
          "name": "NHTSA, 테슬라 급발진 관련 리콜 청원 종결",
          "easy": "",
          "quote": "NHTSA, 테슬라 급발진 관련 리콜 청원 종결",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 31,
              "title": "NHTSA, 테슬라 급발진 관련 리콜 청원 종결",
              "source_name": "인베스팅 주식",
              "link": "https://kr.investing.com/news/stock-market-news/article-2200469"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-23",
          "rank_by_count": 23,
          "name": "AI는 언제 현재의 암호화를 깰까? 번스타인의 전망",
          "easy": "",
          "quote": "AI는 언제 현재의 암호화를 깰까? 번스타인의 전망",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 32,
              "title": "AI는 언제 현재의 암호화를 깰까? 번스타인의 전망",
              "source_name": "인베스팅 주식",
              "link": "https://kr.investing.com/news/stock-market-news/article-2200463"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-24",
          "rank_by_count": 24,
          "name": "이탈리아, AI·양자컴퓨팅 위협에 암호화 체계 재정비 촉구",
          "easy": "",
          "quote": "이탈리아, AI·양자컴퓨팅 위협에 암호화 체계 재정비 촉구",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 34,
              "title": "이탈리아, AI·양자컴퓨팅 위협에 암호화 체계 재정비 촉구",
              "source_name": "인베스팅 주식",
              "link": "https://kr.investing.com/news/stock-market-news/article-2200435"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-25",
          "rank_by_count": 25,
          "name": "[분석] 강진수 부사장 금탑산업훈장에 담긴 SK하이닉스 공급망 전략",
          "easy": "",
          "quote": "[분석] 강진수 부사장 금탑산업훈장에 담긴 SK하이닉스 공급망 전략",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 35,
              "title": "[분석] 강진수 부사장 금탑산업훈장에 담긴 SK하이닉스 공급망 전략",
              "source_name": "인베스팅 주식",
              "link": "https://kr.investing.com/news/stock-market-news/article-2200389"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-26",
          "rank_by_count": 26,
          "name": "한전, AI 기반 가상발전소 시장 공략… ‘VPPLive’ 사업화 본격화",
          "easy": "",
          "quote": "한전, AI 기반 가상발전소 시장 공략… ‘VPPLive’ 사업화 본격화",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 59,
              "title": "한전, AI 기반 가상발전소 시장 공략… ‘VPPLive’ 사업화 본격화 - 에너지데일리",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMickFVX3lxTE95Y05CcnM5Yi1IX3QtdkpWcFo5X3pnNTJJcktqRjZNSUZZeU1RMVY2OVUxQ3hTV3lKcWtTdWVDUWRWTEFERmFOMWR5dWpRVzdtSGhMZXNyaUNNalhaOE00bFAzVjRnNVM5UnhQMklUNmxxZw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-27",
          "rank_by_count": 27,
          "name": "美 인프라 규제 완화…한국 전력·반도체 투자 분수령",
          "easy": "",
          "quote": "美 인프라 규제 완화…한국 전력·반도체 투자 분수령",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 61,
              "title": "美 인프라 규제 완화…한국 전력·반도체 투자 분수령 - 스페셜경제",
              "source_name": "'한국전력'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE00b0stTENNNW9vLWFlbnp2T3E4NVZGcmMzZnNMRl9jSFhZYy0tbUhlNHBjajlIcDIySlNVTWhrTTNIVENJVDRUSzlUUHdscGtJNUptbU9GODEzdFBrUWd0RVJzWUx3ZDZ6VFFBZQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-28",
          "rank_by_count": 28,
          "name": "채굴장 전력망 비용, 신규분은 다른 고객에 못 넘긴다",
          "easy": "",
          "quote": "채굴장 전력망 비용, 신규분은 다른 고객에 못 넘긴다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 64,
              "title": "채굴장 전력망 비용, 신규분은 다른 고객에 못 넘긴다 - 코인리더스",
              "source_name": "'전력망 송전선'",
              "link": "https://news.google.com/rss/articles/CBMiSkFVX3lxTE9LTnFiZXpoUy10N1BUMU5KNFlmclhkbkhvXzdnOXctVmdDZTljZ29YeXd0ajlpRkxqNjlyY21YSkppQmd0YllOelF3?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-29",
          "rank_by_count": 29,
          "name": "트럼프, 빅테크에 전력망 청구서 252조 원 넘겼다…가온전선·효성중공업 수주 판도 변화",
          "easy": "",
          "quote": "트럼프, 빅테크에 전력망 청구서 252조 원 넘겼다…가온전선·효성중공업 수주 판도 변화",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 65,
              "title": "트럼프, 빅테크에 전력망 청구서 252조 원 넘겼다…가온전선·효성중공업 수주 판도 변화 - 글로벌이코노믹",
              "source_name": "'전력망 송전선'",
              "link": "https://news.google.com/rss/articles/CBMiggFBVV95cUxOMXQ0VGNCNXVHZC1CU2pyaVlzaGhxd3pfU0JHTU5RM2pCYlNWbFBGVkw2N080TkV3ekZWOUJJempROExfQVAxREVnVlV6MEhIT2cwZldUZk1FTWYzdjRPSFRXZFhyOV8wNDN5ZlhzZlRlZ0RTdGEyQlpyYUpFSmZUallR?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-30",
          "rank_by_count": 30,
          "name": "Joint statement from OpenAI and Anthropic on recent advances in cryptography",
          "easy": "",
          "quote": "Joint statement from OpenAI and Anthropic on recent advances in cryptography",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1088,
              "title": "Joint statement from OpenAI and Anthropic on recent advances in cryptography",
              "source_name": "OpenAI 공식 뉴스",
              "link": "https://openai.com/index/joint-statement-recent-advances-cryptography"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-31",
          "rank_by_count": 31,
          "name": "ADB는 전력망 개발에 협력하고 민간 부문에 신용 지원을 제공합니다.",
          "easy": "",
          "quote": "ADB는 전력망 개발에 협력하고 민간 부문에 신용 지원을 제공합니다.",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 67,
              "title": "ADB는 전력망 개발에 협력하고 민간 부문에 신용 지원을 제공합니다. - Vietnam.vn",
              "source_name": "'전력망 송전선'",
              "link": "https://news.google.com/rss/articles/CBMimgFBVV95cUxPZmZqdmJIdE96aGdab2xuNXF3T29rcXRJMFo3d0NuQ1lLYUhXMmVWMFlhOFZfLUEzendlQUZyQTlza0R4Y0I1QnE2Qk1JMDhYUHdNeklhSWR1NEpRY0tsYk9WT0diajk1N3oyaHh1S2dPS0hpeHB1RDF6Q3ZRRFNVeEQ2NXN6enp4b2lvVllzMkhxazVXMTZOVHFR?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-32",
          "rank_by_count": 32,
          "name": "영국 도거뱅크 A 송전 자산, 에퀴틱스·규슈전력 컨소시엄에 넘어간 이유",
          "easy": "",
          "quote": "영국 도거뱅크 A 송전 자산, 에퀴틱스·규슈전력 컨소시엄에 넘어간 이유",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 68,
              "title": "영국 도거뱅크 A 송전 자산, 에퀴틱스·규슈전력 컨소시엄에 넘어간 이유 - 유스연합",
              "source_name": "'전력망 송전선'",
              "link": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE82YXFmZmh2REtxbm9xb0NYUjE2Y1NOSjA4YnhwUlhQX19nYUxycnFMYlBYR2NLWHhGamRPRnBrRTFqWlVHSDFoNEljMVBFbmF5R3Y4?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-33",
          "rank_by_count": 33,
          "name": "산업통상부는 동탑성 탄탄 풍력 발전소의 전력망 연결 계획 조정안을 승인했습니다.",
          "easy": "",
          "quote": "산업통상부는 동탑성 탄탄 풍력 발전소의 전력망 연결 계획 조정안을 승인했습니다.",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 69,
              "title": "산업통상부는 동탑성 탄탄 풍력 발전소의 전력망 연결 계획 조정안을 승인했습니다. - Vietnam.vn",
              "source_name": "'전력망 송전선'",
              "link": "https://news.google.com/rss/articles/CBMiwwFBVV95cUxOanNOYXVvZWtCdC16aGp3X0ZmTzhSOXlBUEpUX0NuNmRWUzJCZ0JSdzc0YzlHMFpKaGJYWnFpSGQ5TDdpOXlwTnBqRUl3Z3VxcXNxZnd3VUhxRXVQVWtNSVZybUJNY2ZHZTQ0b19Fc3JLanBzLXU2OFQ2OGxIR2RlZjVYV3o4RVRHeUNNVC01dUxDSmFFREdxRHpQcXc1cjBmR0pIRzR6dllCYTU2RTh4MDdjeDRtcWNVYjdWYXJyb280N1k?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-34",
          "rank_by_count": 34,
          "name": "Sierra completes 3 months of work in 2 days with Codex",
          "easy": "",
          "quote": "Sierra completes 3 months of work in 2 days with Codex",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1090,
              "title": "Sierra completes 3 months of work in 2 days with Codex",
              "source_name": "OpenAI 공식 뉴스",
              "link": "https://openai.com/business/customer-stories/sierra-internal-ai-codex"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-35",
          "rank_by_count": 35,
          "name": "효성티앤씨 '10억불 수출의 탑'·효성중공업 김정현 전무 석탑산업훈장 수상",
          "easy": "",
          "quote": "효성티앤씨 '10억불 수출의 탑'·효성중공업 김정현 전무 석탑산업훈장 수상",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 78,
              "title": "효성티앤씨 '10억불 수출의 탑'·효성중공업 김정현 전무 석탑산업훈장 수상 - livesnews.com",
              "source_name": "'변압기 수출'",
              "link": "https://news.google.com/rss/articles/CBMiYkFVX3lxTFBpQ1lwUGVRbVluTFo5RnZvaWR2alNZOWQzeHRVSFkta3VJLXRfQTNrZ3lTSFI0QS1nbTBnam9rbXhmb2VBaUhHM3NNcXdENFhLUmYxRGl2RXNLTVU1MWl2dG13?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-36",
          "rank_by_count": 36,
          "name": "흔들리는 엔비디아 지배구조와 ‘젠슨 황 리스크’…K-반도체 HBM 공급망 초긴장",
          "easy": "",
          "quote": "흔들리는 엔비디아 지배구조와 ‘젠슨 황 리스크’…K-반도체 HBM 공급망 초긴장",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 83,
              "title": "흔들리는 엔비디아 지배구조와 ‘젠슨 황 리스크’…K-반도체 HBM 공급망 초긴장 - 한국안전뉴스",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE1hSmIzdHZjb0FiNjJtbG1Oc2ppNFJiaUYxQWlrbVhxcHE4R2tXM0pKRjFWbkFVbktROVl0N3M4czY3MlNnQ0YxSy0wbmRjejNPQXlYZ3cybWxfQnp5?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-37",
          "rank_by_count": 37,
          "name": "아마존, 삼성전자·SK하이닉스 HBM 공급 협상설…트레이니엄4 개발에 쏠린 눈",
          "easy": "",
          "quote": "아마존, 삼성전자·SK하이닉스 HBM 공급 협상설…트레이니엄4 개발에 쏠린 눈",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 85,
              "title": "아마존, 삼성전자·SK하이닉스 HBM 공급 협상설…트레이니엄4 개발에 쏠린 눈 - 제민일보",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTFAwT0FpdTViYXoyNXIxWW5qcl9PMzBOMkgyWWhPSkhtS0w4eXNGZFRGLVJvN0NyVk52V1hDeEpPWUdhSFl4ekpTVVU5NnRHWUhzdEtYM0U5dEVSZnlKR28wZTlBZDgyRVk?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-38",
          "rank_by_count": 38,
          "name": "삼성전자 온양사업장의 HBM(고대역폭메모리) 반도체 후공정 공장 조감도. 출처=아산시",
          "easy": "",
          "quote": "삼성전자 온양사업장의 HBM(고대역폭메모리) 반도체 후공정 공장 조감도. 출처=아산시",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 86,
              "title": "삼성전자 온양사업장의 HBM(고대역폭메모리) 반도체 후공정 공장 조감도. 출처=아산시 - 전자신문",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMipAdBVV95cUxNdE5pdnl5V1l0Z3B6TXY4MGpEbUlRNXdCOGlyQkJoVTN6WWs3NjlzMlpBeFBKdVFDZXBkbXBFZFpZNXhrT01Yc1UyNml2Qms5RjF6dlNZX01Kc2RPRkdPT0N0SWoxQV9XVkhaS05TbWhsa01sSlFwbVBIaHI4VllVTElCaW92SGpJdnBmcXZBVThKVmtrNl9LZFdqYktzXzN6S0c2WmZfZTVXZEdfY0lyQW1iVU4taHpqV1hreTN1MFI5czdQY1hIeFFXQXFXR3FEZjFua2w3dENNc2xtekZBaXB4dkY1VkVaZHNUSF9FVE9hZHBuMmZ3TlBzTkJvTldQQ3YyR2ZFejFNZ05"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-39",
          "rank_by_count": 39,
          "name": "AI 반도체 ‘설계 경계’ 허물어졌다…해외 팹리스의 HBM 영토 침투 본격화",
          "easy": "",
          "quote": "AI 반도체 ‘설계 경계’ 허물어졌다…해외 팹리스의 HBM 영토 침투 본격화",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 87,
              "title": "AI 반도체 ‘설계 경계’ 허물어졌다…해외 팹리스의 HBM 영토 침투 본격화 - 더퍼블릭",
              "source_name": "'HBM 반도체'",
              "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTE5BTy1vdzBiZEJxLXlURlFoVWkyeW5zNng0bjlJdDJUMzlVaGFiMmFtbVVpcDRIOW9RRnkyUzNCeGdkSFNTcGVoQUVabi1LemJwUklSdjd0RnR0UktZWUdDclJLUTJ3NzJCVHJR0gFvQVVfeXFMUGdOSThHVDdXZVpHak96cjVmRzZWZHVkYS1oekFYZFRhM0ozOTQ3SEppMmp1TDZrRXlOcTByQ0lzcnpRbU1HWFBhMlBLQ3J6Mk1QdHcwNGxOaDBBTmU2VFFLbW1aZjNobXp3dUdnMm1j?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-40",
          "rank_by_count": 40,
          "name": "OpenAI claims another maths breakthrough as Poincaré conjecture falls to AI",
          "easy": "",
          "quote": "OpenAI claims another maths breakthrough as Poincaré conjecture falls to AI",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1108,
              "title": "OpenAI claims another maths breakthrough as Poincaré conjecture falls to AI",
              "source_name": "Nature 저널 최신호",
              "link": "https://www.nature.com/articles/d41586-026-03994-0"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-41",
          "rank_by_count": 41,
          "name": "美 공장 지으려다 中 허가에 막혀…SK하이닉스, 뉴욕 투자 철회 보도",
          "easy": "",
          "quote": "美 공장 지으려다 中 허가에 막혀…SK하이닉스, 뉴욕 투자 철회 보도",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 89,
              "title": "美 공장 지으려다 中 허가에 막혀…SK하이닉스, 뉴욕 투자 철회 보도 - 한국경제",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE5uMllmZ203TzBxRzlxbEdKdTB5OFdrQUpqQm1LdWdWenhfYkxGYXZ2VzNUdnR1SVpWMkFUcGxLNnZLT0ZjN0ZQWlBTMURhSmRjUWZ3RWVwYXh6Zw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-42",
          "rank_by_count": 42,
          "name": "‘Exciting times’: stem-cell treatments for heart failure show promise",
          "easy": "",
          "quote": "‘Exciting times’: stem-cell treatments for heart failure show promise",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1112,
              "title": "‘Exciting times’: stem-cell treatments for heart failure show promise",
              "source_name": "Nature 저널 최신호",
              "link": "https://www.nature.com/articles/d41586-026-03930-2"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-43",
          "rank_by_count": 43,
          "name": "[그래픽] SK하이닉스 미국 반도체 공장 건설 계획",
          "easy": "",
          "quote": "[그래픽] SK하이닉스 미국 반도체 공장 건설 계획",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 95,
              "title": "[그래픽] SK하이닉스 미국 반도체 공장 건설 계획 - 연합뉴스 한민족센터",
              "source_name": "'SK하이닉스'",
              "link": "https://news.google.com/rss/articles/CBMidEFVX3lxTFBKWktocFZsS0VuSzRCZ2V4QzhPbzF6dnZoYlVMR2NrUUFldHZ4R29zaEwtUDN4bFhIMXFiYjdNVWFQUjFhdzQ1WldRbFlNWHB5MnFLSWhLUlhNWDEwWnFEYjAtRFFyZ2NvS2IwWUVwVnk1RUc4?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-44",
          "rank_by_count": 44,
          "name": "화성 삼성전자 반도체 공장서 대형 화재…인명피해 없어",
          "easy": "",
          "quote": "화성 삼성전자 반도체 공장서 대형 화재…인명피해 없어",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 96,
              "title": "화성 삼성전자 반도체 공장서 대형 화재…인명피해 없어 - JTBC",
              "source_name": "'삼성전자 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE9Xc2lLNFgxeGlpeWVqb09qcDVKY1JFcWZ1RktoX2NqOUwyWW9MYXhkd0JjV01EVTYxa0gxNDMweHBvbUV0XzR5Ry0xRlpCWmkycDVTYQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-45",
          "rank_by_count": 45,
          "name": "유럽, 첨단 반도체 생산거점 확보 나선다…삼성전자 첨단 팹 유치 가능성 부상",
          "easy": "",
          "quote": "유럽, 첨단 반도체 생산거점 확보 나선다…삼성전자 첨단 팹 유치 가능성 부상",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 98,
              "title": "유럽, 첨단 반도체 생산거점 확보 나선다…삼성전자 첨단 팹 유치 가능성 부상 - 이코노미트리뷴",
              "source_name": "'삼성전자 반도체'",
              "link": "https://news.google.com/rss/articles/CBMid0FVX3lxTFBsaTZOcm9tN3VSWmc2YzNUZExBWjVRRmotck15VjZDdEpJYzZyOXZWMXFBQkZPSHFEeS1RY3FtS2FXRE04SG1XdWhfZU9RQjYyWTVWcDhtUW91UXQ4QllzOUN4YkVzZnF0SDhmaFlmazA4Yi1DVTRz?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-46",
          "rank_by_count": 46,
          "name": "The super El Niño is peaking — forecasts for 2027 are ominous",
          "easy": "",
          "quote": "The super El Niño is peaking — forecasts for 2027 are ominous",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1116,
              "title": "The super El Niño is peaking — forecasts for 2027 are ominous",
              "source_name": "Nature 저널 최신호",
              "link": "https://www.nature.com/articles/d41586-026-03976-2"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-47",
          "rank_by_count": 47,
          "name": "\"삼성전자 주가, 단기 반등 후 내년 봄 다시 하락할 수도\"…김영익 교수",
          "easy": "김영익 교수가 삼성전자 주가에 대해 말해 봤더니, 단기 반등 뒤에 내년 봄 다시 하락할 수도 있다는 전망이 나왔다는 건데요. 뭔 소리냐면, 주가가 잠시 오르다가 내년 봄에는 다시 떨어질 가능성이 있다는 말이에요. 쉽게 말하면 삼성전자 주가가 오르다가 내년 봄에 내릴 수도 있다는 겁니다.",
          "quote": "\"삼성전자 주가, 단기 반등 후 내년 봄 다시 하락할 수도\"…김영익 교수",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 100,
              "title": "\"삼성전자 주가, 단기 반등 후 내년 봄 다시 하락할 수도\"…김영익 교수 - 뉴시스",
              "source_name": "'삼성전자 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE1UVnZwU2txcjcxRGVEU19LTnNzMS0xZm95c25OdFpRSXFQUlJVX2xlc2oxb05GVkhfU3JtY2x2QnplWmxONDlWNjczVmFYQkpXd1JQSjFFTkcwWTVqTi1UddIBeEFVX3lxTE9WVWxELTltWUJqTVFIYmkybW9HRUlLYzZRUk4yZEhaUjdTT3RrMW5IUWFuOHRULWhFMW1Jc29ROXlCM0JsS2w0bGpnM3Q0UkRoRWZGelhtMFBnWDNQbUNzcFcyVjFsU2QwMUhkeGpDSEJUU2JPUERmTw?oc=5"
            }
          ],
          "flags": [
            "쉬운 요약 = 고른 뒤 채움(합친 제목 기준)"
          ],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-48",
          "rank_by_count": 48,
          "name": "삼성전자, 미국 냉각업체 '모덱서스' 인수 막바지 단계",
          "easy": "",
          "quote": "삼성전자, 미국 냉각업체 '모덱서스' 인수 막바지 단계",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 102,
              "title": "삼성전자, 미국 냉각업체 '모덱서스' 인수 막바지 단계 - www.ebn.co.kr",
              "source_name": "'삼성전자 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBKNzFpUTRFSUprMTg2N3pIS2pTNVhlckpaQkxYb2dFV09HbmkySE5nNk9Uem1fdkVOUkNOck1GYUtoWjNYc3BORlpHcW9sVF9oaTQ1eEVVN0wzVTA5YUtfdk9ScUxURUdR?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-49",
          "rank_by_count": 49,
          "name": "반도체·휴대전화로 맞붙던 삼성·LG·현대···이번에 휴머노이드",
          "easy": "",
          "quote": "반도체·휴대전화로 맞붙던 삼성·LG·현대···이번에 휴머노이드",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 103,
              "title": "반도체·휴대전화로 맞붙던 삼성·LG·현대···이번에 휴머노이드 - 서울파이낸스",
              "source_name": "'삼성전자 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE1zdzRBWUxlM2dyZkhqcFpOQWg1Tk5sXzRiTGtGXy03UGdYUXI5ZVdRZ0NyOUJOSUo0WURodnNpbDVLak8ydjRDZHliMHRYNU5zZHpaWDhCRXM2VnhsWmJFbmRId1l3T2gyNEE?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-50",
          "rank_by_count": 50,
          "name": "엔비디아 사태에 美의회 '대중 강경론' 부상…미중 휴전 시험대",
          "easy": "",
          "quote": "엔비디아 사태에 美의회 '대중 강경론' 부상…미중 휴전 시험대",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 104,
              "title": "엔비디아 사태에 美의회 '대중 강경론' 부상…미중 휴전 시험대 - 연합뉴스",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTFBWSXMtVHpreTlzNHhPN0JWenhTdjBlZVZfZzJVeUFkVExHdlNGbjhucGNoNjlWaUtoaEVNUVFHOS1lNC1VWklvRFdXeHoyRXpVWHpocnd0OTlOelXSAWBBVV95cUxQMlNPeEw4alNzU1RncVJpa1Z6MVlESVJrZk56Vm0xUkZUTlo5Njl5QWN0TUVBNGpOemE5UHRUV1FwcE9tSGV2amZ4MFR5c2NZQXpUOVQ1TjNZRlFySXBITU8?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-51",
          "rank_by_count": 51,
          "name": "엔비디아·오픈AI 겹악재‥비트코인 '3분의 1 토막'",
          "easy": "",
          "quote": "엔비디아·오픈AI 겹악재‥비트코인 '3분의 1 토막'",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 105,
              "title": "엔비디아·오픈AI 겹악재‥비트코인 '3분의 1 토막' - MBC 뉴스",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMieEFVX3lxTE9rQkhhQi0yQ000eVFHWTZmaWpDVDBjLTFQRkQtTWpieGQxTE9aYVRTRDJYdUhnbTRmN0ZUV3g5NUFUbHpEYk85T1FKV0RyVXhpVEpEVzJ5SEstaGZOZkExNGdqcVdLNjIzOVJteUN5blBMVVdXZFNJddIBeEFVX3lxTE5LeW94d1dMZmw4VGZUZUFoUURBVjhuY1dnR1pFLXJKdWdYTFVqLW91WXlmVTNLZWhnQ3RaeWJzR1Y3ODVRUTM0WmVCTktFM1Vhdk1DTS1JbmUtZldWWkQtd1BLc0M3RGVEekRLQUJfX2ttXzRhaWRVRw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-52",
          "rank_by_count": 52,
          "name": "엔비디아 사태에 美의회 ’대중 강경론’ 부상…미중 휴전 시험대",
          "easy": "",
          "quote": "엔비디아 사태에 美의회 ’대중 강경론’ 부상…미중 휴전 시험대",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 106,
              "title": "엔비디아 사태에 美의회 ’대중 강경론’ 부상…미중 휴전 시험대 - 연합뉴스TV",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE5fLTlXX0p6a19WN3hCMkdDcEtuNnNVbjRwMUo4eU0wWUJaLVJLak96NGJpT2FnM2lIRkZKSThTbm5FeWxINWlwclNjX0EwV3RSMWUwMGlqRDVmN0VycS1ueU45Y2daa2M?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-53",
          "rank_by_count": 53,
          "name": "엔비디아, 주주 소송 방어에 美 대법원 전문 변호사 선임",
          "easy": "",
          "quote": "엔비디아, 주주 소송 방어에 美 대법원 전문 변호사 선임",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 107,
              "title": "엔비디아, 주주 소송 방어에 美 대법원 전문 변호사 선임 - 글로벌이코노믹",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMigwFBVV95cUxPX0xrSVI3OHU4QVBjMEhIbHkycFFPYzN4VDA4REdWZ0JTcUhQdHJvS1poYVVRZXFpY0NIMzMtOE94VE1nV1UwZHBJanZoaHBoLUtkLVFOdFpOT3JEb1JjX25uQlNlaEJNQWF2b0hTUDVwaFcxRWgyMWF2VWROZ0NNalRZNA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-54",
          "rank_by_count": 54,
          "name": "\"엔비디아에 미 의회 '대중 강경론' 부상\"…미중 무역 휴전 시험대",
          "easy": "",
          "quote": "\"엔비디아에 미 의회 '대중 강경론' 부상\"…미중 무역 휴전 시험대",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 110,
              "title": "\"엔비디아에 미 의회 '대중 강경론' 부상\"…미중 무역 휴전 시험대 - SBS 뉴스",
              "source_name": "'엔비디아'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTFAzTVY5eDRIU1R1ZFYweUpBRUNMU1d0SFQzd0xxNklSMUxHek82cUJVTmFvYVdXTDh6Vzd3M004X2k2OVhaSXJYOFlEcjFnTmc4WEdkQnJzT05xYXlLTU1kcFFhNThNaU1KYmc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-55",
          "rank_by_count": 55,
          "name": "Compute-in-physics with a memristor dynamic system for combinatorial optimization",
          "easy": "",
          "quote": "Compute-in-physics with a memristor dynamic system for combinatorial optimization",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1137,
              "title": "Compute-in-physics with a memristor dynamic system for combinatorial optimization",
              "source_name": "Science 저널 최신호",
              "link": "https://www.science.org/doi/abs/10.1126/science.aec3435?af=R"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-56",
          "rank_by_count": 56,
          "name": "방산·원전·조선업계, 수주 릴레이...2027년에도 호조세 전망",
          "easy": "",
          "quote": "방산·원전·조선업계, 수주 릴레이...2027년에도 호조세 전망",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 115,
              "title": "방산·원전·조선업계, 수주 릴레이...2027년에도 호조세 전망 - 우먼타임스",
              "source_name": "'원전 수주 SMR'",
              "link": "https://news.google.com/rss/articles/CBMidEFVX3lxTE5zV0Q1MFJvUUthN1RzdlFua0RwTE1LT1FVM2ozMmFmWE9RZlowMGJHMkQ4V3JMNE40WFpPSVVsRjlTZUcyTE5NUWdGekstZm5FenJDQWJRZDVnWEM5bFg1cFQ1bWlKUUFwN3BMT1JuOEJfZDBn0gF0QVVfeXFMTnNXRDUwUm9RS2E3VHN2UW5rRHBMTUtPUVUzajMyYWZYT1FmWjAwYkcyRDhXckw0TjRYWk9JVWxGOVNlRzJMTk1RZ0Z6Sy1mbkV6ckNBYlFkNWdYQzlsWDVwVDVtaUpRQXA3cExPUm44Ql9kMGc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-57",
          "rank_by_count": 57,
          "name": "두산에너빌리티·DL이앤씨 협력 엑스에너지, 英 하틀풀 SMR 사업 탄력",
          "easy": "",
          "quote": "두산에너빌리티·DL이앤씨 협력 엑스에너지, 英 하틀풀 SMR 사업 탄력",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 118,
              "title": "두산에너빌리티·DL이앤씨 협력 엑스에너지, 英 하틀풀 SMR 사업 탄력 - 포인트데일리",
              "source_name": "'원전 수주 SMR'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5RbHVzTUNIc0tvWWdycHI4bklCY2NiZzczTklUelNBTzBROU9iajExMlRYT1hXSEdwME83VjRoZTdpaC12QXFKSzRRbmIyd0w0a0ZHUHUwUVZhV0FkbGpXTE44YjN6RFo4R3hOWUVYaXfSAXRBVV95cUxQTUkzWEdCM1lZNFJITzJmY2lfVm1IUXhTUGdwdVBUd2FjMlhuTXJEWmNRcUJjbzhUVFlZTHlMZHpmcmxjTC1LS2VmWS1hdWhKa1J2aGxpS3RyNE8yUktSRDBKeV9BYU50bUlESWpGenRwTVZWbA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-58",
          "rank_by_count": 58,
          "name": "전기차 배터리, 수명 넘어 공장·데이터센터로 제2 전성기",
          "easy": "",
          "quote": "전기차 배터리, 수명 넘어 공장·데이터센터로 제2 전성기",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 120,
              "title": "전기차 배터리, 수명 넘어 공장·데이터센터로 제2 전성기 - 더구루",
              "source_name": "'ESS 에너지저장'",
              "link": "https://news.google.com/rss/articles/CBMiXkFVX3lxTE9ZWldmc2Fub2h4cG1CYVlWR096X1RqOHYzNVpSeE5jQjRVd3ZEaDJ5RUdrSTZlN3RNZHlNUUQ2YWZVXzBQNWtYVEx2UnRQZDIzS1BzcVhTcE13czlWNlE?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-59",
          "rank_by_count": 59,
          "name": "英, 40년 만에 '양수발전' 부활…7.6GW 장주기 ESS 구축",
          "easy": "",
          "quote": "英, 40년 만에 '양수발전' 부활…7.6GW 장주기 ESS 구축",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 121,
              "title": "英, 40년 만에 '양수발전' 부활…7.6GW 장주기 ESS 구축 - 넷제로뉴스",
              "source_name": "'ESS 에너지저장'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE0yMWlTOC1UUjRWblc4eWh3NzN3S25EeU1KZ0EwYndQV1FvWmlrTmd0bThGek1jbVBXbnhtOXFzTGlnRkhFWndjU2IyVWhjMDN4Y3NqU0R5M3VrWmJZTkNOQURWMjY0bmItTnfSAW5BVV95cUxNVjAzYzI0U2xIM0Rjc2FkS2lNRnVJZ3ZSREFsVTRORlBOVkd0b2lQWm1NTXZFZEQyQU0xUnc4eWIwNzFxeUhUZDVYOVgyQUJ0cHlUaWNyNW1NakdxR09hWHJyQjF3bGxjd1hjZ0JiZw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-60",
          "rank_by_count": 60,
          "name": "ESS로 살아나는 K배터리…美 보조금 빼도 돈 벌까",
          "easy": "",
          "quote": "ESS로 살아나는 K배터리…美 보조금 빼도 돈 벌까",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 122,
              "title": "ESS로 살아나는 K배터리…美 보조금 빼도 돈 벌까 - IT조선",
              "source_name": "'ESS 에너지저장'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTE0zQk54NG5xWTlFZE9rUFk1czdlcXV2MVBUM1BPNEVZMnRTWHI2NUszRmI1aWdTSFdTVF96VHJ2eW43OHFROWVRSkFWR0hMTjVVNVp3NlhWeWM1X21ud3FZZW01X3AxeEl0VzNVZGJxbmbSAXRBVV95cUxQSVAxQjM4aXYzbG5zUzRlM1IzRjI0TEwtNktJVlFzdzRTc1dkaGhQbWhpSjU4TklGbC1pd2VtcG8yRVRIb2VWdXg1VHVNQWFvWEttMGFBb3A3OUZvak9WdDg1TS1EUUllbHlfTWZMNEJuQ0wtaw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-61",
          "rank_by_count": 61,
          "name": "전기차 넘어 전력망으로⋯정부 ESS 예산 8095억원, K배터리 새 수요 기반",
          "easy": "",
          "quote": "전기차 넘어 전력망으로⋯정부 ESS 예산 8095억원, K배터리 새 수요 기반",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 123,
              "title": "전기차 넘어 전력망으로⋯정부 ESS 예산 8095억원, K배터리 새 수요 기반 - 엠투데이",
              "source_name": "'ESS 에너지저장'",
              "link": "https://news.google.com/rss/articles/CBMib0FVX3lxTE5Eb25BMkZyNFdUUFNqMVN3SzdDd0t4bEx2R2RBUHlPMGEzVVdxbGlpTXE3SWxTVDdhWUtqWDBDOENGZzY3OU1GSjBKcldtSnVuQ1JrRkxSaTNBODFuLWdkMXRVRUlIUnZkeF9RSmhwaw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-62",
          "rank_by_count": 62,
          "name": "삼성SDI 한·미 ESS 수주 확대…국내 입찰 63% 확보",
          "easy": "",
          "quote": "삼성SDI 한·미 ESS 수주 확대…국내 입찰 63% 확보",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 125,
              "title": "삼성SDI 한·미 ESS 수주 확대…국내 입찰 63% 확보 - 자본시장뉴스",
              "source_name": "'ESS 에너지저장'",
              "link": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE5mbXlrUnVoSFc1dGpVeEtBTlpHRzFpb0VTQjlOUE1GNUQzQWg1NElwZVp1YkhmUG8wTUZDbWZLb0ZnbGxnUUU1QW9zQlpfVXBwS1F2enE0NU5BbkdSMUVRT0JhWDBzRVU?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-63",
          "rank_by_count": 63,
          "name": "K배터리 美 ESS 생산 본격화…북미 시장 정조준",
          "easy": "",
          "quote": "K배터리 美 ESS 생산 본격화…북미 시장 정조준",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 127,
              "title": "K배터리 美 ESS 생산 본격화…북미 시장 정조준 - 머니투데이",
              "source_name": "'ESS 에너지저장'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE9KQUt4UlNYR0Z5NDBpUV8xcGwwMGUtWDRKZi1fN3ZvV0tFZlVQZktuWm9vY1lBeVBEenNLV2IybERKSG1JRzczM1JCREFxSm9GMGFpUVo1bFlaOHV2d01lWE5vLTRFek8xdklnStIBckFVX3lxTE1fc2JJWmpaa1R1c1JFSHZBa3VkWmVPZTVjTmRpcWVhM2NjWnNFcS1QZU9NWnJMOFdFbFUwMDBwZE80cC0xQVd2R2FsZFE3eWR2aEdhNHUxVXE1LUFzejUxWG10QjAxQzF4V0lPUkgxc3Zrdw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-64",
          "rank_by_count": 64,
          "name": "전기 한 번 아끼면 요금 두 번 깎아주는 이유",
          "easy": "",
          "quote": "전기 한 번 아끼면 요금 두 번 깎아주는 이유",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 128,
              "title": "전기 한 번 아끼면 요금 두 번 깎아주는 이유 - 국가기후위기대응위원회",
              "source_name": "'전기요금'",
              "link": "https://news.google.com/rss/articles/CBMimgFBVV95cUxOX21hdWppcUh5TEVyMkxDTGJpN1Y3M21UaU45N2QzVWdzZnJzSVNfSV80cGRxMkJZa1NoZUF5SFMxazBrOFhMZjZJbmV5U0FxTkluRzh5SFI3dkRyOFZXS19GQWlfOFZSVmgyVXlaMzZBQjhCbkZpSHZJd21obG56X19ZZ1NxQ29QMzV0X2lVcHFUOUVzTmtMTXdn?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-65",
          "rank_by_count": 65,
          "name": "[KHARN칸] 2027년 수요관리·효율혁신 R&D ‘HP·DC' 중심",
          "easy": "",
          "quote": "[KHARN칸] 2027년 수요관리·효율혁신 R&D ‘HP·DC' 중심",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 130,
              "title": "[KHARN칸] 2027년 수요관리·효율혁신 R&D ‘HP·DC' 중심 - kharn.kr",
              "source_name": "'전기요금'",
              "link": "https://news.google.com/rss/articles/CBMiVkFVX3lxTFBYUzQyT2xDSTB2cWdydEcxWU5yQVo5dDNRdzkxMGFvTnZrdGNlRF93Z1ZQNXpySEVvR0lzalpRX0xWTmhGNEhPTnVYOWpJS0VSOWxxMDh3?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-66",
          "rank_by_count": 66,
          "name": "AI 데이터센터가 미국 선거판을 뒤흔든 이유",
          "easy": "",
          "quote": "AI 데이터센터가 미국 선거판을 뒤흔든 이유",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 131,
              "title": "AI 데이터센터가 미국 선거판을 뒤흔든 이유 - 덴 매거진",
              "source_name": "'전기요금'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE1iVWhIRDVZelQza1MxWEwwekNoTXpjMDlaYjh2ODVPZ2JIRVNlTGlkSmZ0SXRLM2QzM1lweTJYSnA3UlJCenBKRlFUcDhINkd4b0VOWXFBbVZKV2w4a21ES3JlM3pVMFI5akE?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-67",
          "rank_by_count": 67,
          "name": "주성태 케이씨 공장장 “태양광 에너지로 제조원가 낮춰 경쟁력 강화”",
          "easy": "",
          "quote": "주성태 케이씨 공장장 “태양광 에너지로 제조원가 낮춰 경쟁력 강화”",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 134,
              "title": "주성태 케이씨 공장장 “태양광 에너지로 제조원가 낮춰 경쟁력 강화” - 서울경제",
              "source_name": "'전기요금'",
              "link": "https://news.google.com/rss/articles/CBMiUkFVX3lxTFB1V013ZGZUbG5lSGd5TWxrSUwyV1RDMVcwSTUtX3hNNGdpMUl5bks4NmE4V2xxWTM0T1VFNXdaUkZPVFZfam5GNUNIT3RUWTZHVUHSAVNBVV95cUxNdHE2b2l0cFNMc0Z5Y0xKOEJMRWk0dFlZWnlIR3NvZkhyMXY0MXBKUVVBVnVER0FmZ0laSC03MkVidlpxdEhBQ1B4d1NWVzIzc24xMA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-68",
          "rank_by_count": 68,
          "name": "CISA Adds Three Known Exploited Vulnerabilities to Catalog",
          "easy": "",
          "quote": "CISA Adds Three Known Exploited Vulnerabilities to Catalog",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1158,
              "title": "CISA Adds Three Known Exploited Vulnerabilities to Catalog",
              "source_name": "미국 사이버보안청(CISA) 보안권고",
              "link": "https://www.cisa.gov/news-events/alerts/2026/12/04/cisa-adds-three-known-exploited-vulnerabilities-catalog"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-69",
          "rank_by_count": 69,
          "name": "전기, 물 먹는 하마 데이터센터 기피 늘어난다",
          "easy": "",
          "quote": "전기, 물 먹는 하마 데이터센터 기피 늘어난다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 136,
              "title": "전기, 물 먹는 하마 데이터센터 기피 늘어난다 - SDG뉴스",
              "source_name": "'데이터센터 전력'",
              "link": "https://news.google.com/rss/articles/CBMiaEFVX3lxTFBmWVJra191QWRCcVNreEZ4cml0UVJXM3hXdzBCRXUzWVpzOEJ2U2FHUkFmOEJsVzhOTkJoRUpFNUZpSHFUREZjeHNEOHZXeWt1LS1Vanp5S1Y0dWdMajcxb0lPem9ZMmdG0gFrQVVfeXFMT0FDNXpFTktzaTBuNXh5dXJLNnM0VUpYQ2U4NWlGdm53eHEtdUQ0RmhxYXVGRW5IZkZZTHpiMlNLQ21jemxwZEdfNnBZRms4bzdfV1lVNFZmNjRxRmFyQVRkaWlqc2hXTjNLMlk?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-70",
          "rank_by_count": 70,
          "name": "[데이터센터 REPORT ③] AI가 바꿔놓은 데이터센터의 경제학",
          "easy": "",
          "quote": "[데이터센터 REPORT ③] AI가 바꿔놓은 데이터센터의 경제학",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 137,
              "title": "[데이터센터 REPORT ③] AI가 바꿔놓은 데이터센터의 경제학 - https://www.climatepol.com/",
              "source_name": "'데이터센터 전력'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTFBmTWdWQ0ltZlJoQ2k1Q1Z3aDlTRG5pMjZzN0FQaVhpVGQ0cVhwcmJ4dnljYjZJRmhfQ01NdzlBMTNaWmZENGNualBEQ0FwTEtZcUw4S2w3eHJ3OVJIS0hURWx5VkVoZFNWMW9Zcw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-71",
          "rank_by_count": 71,
          "name": "AI 데이터센터 띄운 배터리 신시장..BBU 선점 경쟁",
          "easy": "",
          "quote": "AI 데이터센터 띄운 배터리 신시장..BBU 선점 경쟁",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 142,
              "title": "AI 데이터센터 띄운 배터리 신시장..BBU 선점 경쟁 - 머니투데이",
              "source_name": "'데이터센터 전력'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE1mVGpCT2x5ejZDSGZKVUZYSmhuREM1YkxJV04yMmU1eWJjNkJrbzd6bTdscmRaVDZJTU5vVnI0YUdnbUFRdmpYcDNydnZMeU11czhlNEVoSzdkUUgxNjJJQzBEZjc1ZFh5V0lYSdIBckFVX3lxTE5RdG9aVUMxTWY2WHVCcXpqdGVqZVQxNWtKb091bFNSQU1iX3hYTWY2SENVSk9rcEFNYmdEdlZNRUw0a18zcjRZVUU3SGxWc0VaVUlidzZOcW9sTVZOV2xBOTdGanBueDZLTy1HUm1hbDgxQQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-72",
          "rank_by_count": 72,
          "name": "커진 선박 발주 시장, 물량 쓸어담은 중국…K-조선 고부가 전략 '시험대'",
          "easy": "",
          "quote": "커진 선박 발주 시장, 물량 쓸어담은 중국…K-조선 고부가 전략 '시험대'",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 144,
              "title": "커진 선박 발주 시장, 물량 쓸어담은 중국…K-조선 고부가 전략 '시험대' - 더팩트",
              "source_name": "'LNG 가격'",
              "link": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE9fSFNPSUVwS1cydmxvLTdjWGRzVnY0c3c2WGxvNFk4cDhGVlRLZHJVZFYtLXRlUzlRYVgzbzk3YXB1dWg5NWxvTElHV3ZKRlBvTmlMa9IBVEFVX3lxTE9fSFNPSUVwS1cydmxvLTdjWGRzVnY0c3c2WGxvNFk4cDhGVlRLZHJVZFYtLXRlUzlRYVgzbzk3YXB1dWg5NWxvTElHV3ZKRlBvTmlMaw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-73",
          "rank_by_count": 73,
          "name": "Zacks Investment Ideas feature highlights: Bloom Energy, Tesla and SpaceX",
          "easy": "",
          "quote": "Zacks Investment Ideas feature highlights: Bloom Energy, Tesla and SpaceX",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1171,
              "title": "Zacks Investment Ideas feature highlights: Bloom Energy, Tesla and SpaceX - The Globe and Mail",
              "source_name": "구글뉴스-en '데이터센터 원전 전력계약'",
              "link": "https://news.google.com/rss/articles/CBMi6gFBVV95cUxPRzBBbVlkdzlfeE05c3VCcXV2cExXVXNNQVF2emxiYzA3U01Ka3R0T2lLTTh2cGVHcVN5Z21OMU5HbWt1NmVldWFRZGZ5Y3VkcXh5R2t2ZnFfWjdQcHoxN1IxSVA1R1FvR1ctVjlYcV95QXl1NWVHaWtWYjJBTTl5bWduUHRJbHphSUNMUlRrdkdHbDdiRXNSS1E1LVljTVlfVUliSEFzNUpZS3lQaG5DekpoRnJ3MmZCN1htRVdyRUhZbzBHQjM5ZzlnN2U0TExLdmtqZlloaTlQZkFHZTNPX2pUMGJNRVJOSHc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-74",
          "rank_by_count": 74,
          "name": "석유 팔던 중동, 운송까지 직접···K조선에 쏟아지는 일감",
          "easy": "",
          "quote": "석유 팔던 중동, 운송까지 직접···K조선에 쏟아지는 일감",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 148,
              "title": "석유 팔던 중동, 운송까지 직접···K조선에 쏟아지는 일감 - 시사저널e",
              "source_name": "'LNG 가격'",
              "link": "https://news.google.com/rss/articles/CBMidkFVX3lxTE1HNklLcGU5azcxQlNUM2hVUm54U0JFdXVxWmZHZ2UyUlBaZ3NzT0VHaDBvaDVFVXAyekJNOElSak1naHpRT1F3Y19VSHhIWkFCZ0VsY051Z21FbE5Ka1NHUDktWkxHMGxjVGZFWTdMc2JXOHNkSlHSAXZBVV95cUxNRzZJS3BlOWs3MUJTVDNoVVJueFNCRXV1cVpmR2dlMlJQWmdzc09FR2gwb2g1RVVwMnpCTThJUmpNZ2h6UU9Rd2NfVUh4SFpBQmdFbGNOdWdtRWxOSmtTR1A5LVpMRzBsY1RmRVk3THNiVzhzZEpR?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-75",
          "rank_by_count": 75,
          "name": "NuScale and Missouri S&T Bet on Campus Reactors to Close the SMR Workforce Gap",
          "easy": "",
          "quote": "NuScale and Missouri S&T Bet on Campus Reactors to Close the SMR Workforce Gap",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1173,
              "title": "NuScale and Missouri S&T Bet on Campus Reactors to Close the SMR Workforce Gap - The Futurum Group",
              "source_name": "구글뉴스-en '데이터센터 원전 전력계약'",
              "link": "https://news.google.com/rss/articles/CBMisgFBVV95cUxOYTFUblRocmFoS2xwTDhtdE1nSWswaDJCWU5CMkpieFl4NGdRSVB5R1VHQXhkM3JtUks5cEJNSmx0VVM1N1F6Um1RdGZVSG1VdmNaNjNKY084TVlqN0NSY1l2d2IydlM4NHpCQUt6TzJlWEk3ai1oNjh5QU5JM1NUaG50ajRTSlJfNE5yVDJlSHBZV2R3bG1GSlVhNnk0cDI4bjJOb0VfT0lzdXZZdk5Md3ZR?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-76",
          "rank_by_count": 76,
          "name": "\"반도체 지배하는 자가 미래 지배\"…트럼프, TSMC 공장 착공식서 자신감",
          "easy": "",
          "quote": "\"반도체 지배하는 자가 미래 지배\"…트럼프, TSMC 공장 착공식서 자신감",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 152,
              "title": "\"반도체 지배하는 자가 미래 지배\"…트럼프, TSMC 공장 착공식서 자신감 - 머니투데이",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE1vQ1g5cGZyWkM5T1VESy0zOTIzTnp2WkloLU1DVzRMX3B2cXlIRnBkYzA3V2R5Zi03YTZkU0FQZWRSaE10cXhETnVYQnExaVRpSXdsYlNWeXhNSTJIdmx5eEVJd3NwS0RB0gFuQVVfeXFMT1RPUFJmS1Fjb3AtUU5uMW8zZGpQZ1RGQUFhVV9EeDRaMnBYZ0wxcDdZSkN4QTkwZkJCSk1TX280eGQwcnhFRVgwek1VQWIwVzlWa2dzazYwQ1dQOVdzQ1htMndwWXFXMWo2MEUyeFE?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-77",
          "rank_by_count": 77,
          "name": "트럼프 \"반도체 지배해야 미래 지배\"...젠슨 황 초대받지 못해",
          "easy": "",
          "quote": "트럼프 \"반도체 지배해야 미래 지배\"...젠슨 황 초대받지 못해",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 154,
              "title": "트럼프 \"반도체 지배해야 미래 지배\"...젠슨 황 초대받지 못해 - YTN",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMidkFVX3lxTE82SU5ETXVtbzdXbjFsb0dZTjhPd3lkMU03YllIaGVsTFp4Q0lIblBDcTQwbElDMkVRa0xwZGVtTmVkdUlINlF3MFlxYUlGTkQwRDdwSXhGRGt6cEMwWTFtTEdwd05PUVNJclBEMEdXeUpsYll6VkE?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-78",
          "rank_by_count": 78,
          "name": "트럼프, TSMC 美공장 기공식서 \"반도체 지배해야 미래 지배\"",
          "easy": "",
          "quote": "트럼프, TSMC 美공장 기공식서 \"반도체 지배해야 미래 지배\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 155,
              "title": "트럼프, TSMC 美공장 기공식서 \"반도체 지배해야 미래 지배\" - 연합뉴스",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE54SFNuN0FZaXVSTE5IMk9USDcxLXFvOC1RRXEtc3VwdjhxajZ1Z1RQWlNxSU83ZWo4NC1qd2hKMFlBX2JRcVJzM0lMdU5wMFVfVk5iTjFXMXllNmZOcm8tb9IBYEFVX3lxTE54SFNuN0FZaXVSTE5IMk9USDcxLXFvOC1RRXEtc3VwdjhxajZ1Z1RQWlNxSU83ZWo4NC1qd2hKMFlBX2JRcVJzM0lMdU5wMFVfVk5iTjFXMXllNmZOcm8tbw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-79",
          "rank_by_count": 79,
          "name": "트럼프 “반도체 기술이 미래 지배”…미국 중심 생산체제 강조",
          "easy": "",
          "quote": "트럼프 “반도체 기술이 미래 지배”…미국 중심 생산체제 강조",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 156,
              "title": "트럼프 “반도체 기술이 미래 지배”…미국 중심 생산체제 강조 - 신아일보",
              "source_name": "'미국 관세 반도체'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTFB6YmV5ZUR5Y19ZWWp1Zm5oUGxqUXRnQ3RSYmxZNldUMUk3dzRnUE5qUks2QzBBVlkwb3laTkktam1mZjByUWY4ZFR1Z1Fiam5qTC1oRjdYUEJGY1ZKS3BnUjJQUnAxS1NNZ2RoV1dZdHo?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-80",
          "rank_by_count": 80,
          "name": "美 고용 쇼크에 내년 금리 인상 기대 축소…연준 12월 인상 전망은 유지",
          "easy": "",
          "quote": "美 고용 쇼크에 내년 금리 인상 기대 축소…연준 12월 인상 전망은 유지",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 158,
              "title": "美 고용 쇼크에 내년 금리 인상 기대 축소…연준 12월 인상 전망은 유지 - 글로벌이코노믹",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMihAFBVV95cUxQaWtCVHliZUlxV1VWUFI3M0N0VkZLSFFYRDMtRk5lZWVfYU9GMG82anVVaXdLRDJ4SHZ1Vmg2ZUs0czUwUUJUWGFLcHJ4MWtiV0Z4YlpVOGR2N0Y0WDl1aTltcU9hUTZFVjNjUnRiS3ltQnBkX0pCUWVfa0ZmMUlZbk1MTEY?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-81",
          "rank_by_count": 81,
          "name": "美 연준 추가 긴축 전망…내년 3월까지 3차례 인상 관측도",
          "easy": "",
          "quote": "美 연준 추가 긴축 전망…내년 3월까지 3차례 인상 관측도",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 159,
              "title": "美 연준 추가 긴축 전망…내년 3월까지 3차례 인상 관측도 - 매일경제 마켓",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMiUkFVX3lxTFBRSkw4TXdRMnNsV2diQ2xEemYxWXJNT29jcTZZUFNpV1htdGxHQ0ZkcUxIZm1BVHNFYXlSVDI4LVljYkYwR01XS3ZBVFROQjNyOXc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-82",
          "rank_by_count": 82,
          "name": "트럼프 \"연준, 금리 내려야…경제성장률 20%도 가능\"",
          "easy": "",
          "quote": "트럼프 \"연준, 금리 내려야…경제성장률 20%도 가능\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 160,
              "title": "트럼프 \"연준, 금리 내려야…경제성장률 20%도 가능\" - 연합뉴스TV",
              "source_name": "'연준 금리'",
              "link": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE15dDk5eVBDMFlTcVBCdWVCRjNvaEVYZkM2NGlMR2djYmtWR1J6ZC1xM0NJUUQ3WnJVbGZDUkRqOEFMNkJkbXVhaEFnbmxWOWV0U2ZwTVRkWUxXWVlGbmh0VnpPYU1NUTg?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-83",
          "rank_by_count": 83,
          "name": "Jane Street Pushes Into Physical Power Trading in Texas Market",
          "easy": "",
          "quote": "Jane Street Pushes Into Physical Power Trading in Texas Market",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1180,
              "title": "Jane Street Pushes Into Physical Power Trading in Texas Market - Bloomberg.com",
              "source_name": "구글뉴스-en 'PJM FERC 송전망'",
              "link": "https://news.google.com/rss/articles/CBMixwFBVV95cUxQVjNYS3RTVGRDa1c4a3lXREdNaXpicFhtOXBfdTdRQ1BuLUdHZlV5R2JkREZUMW5vWWswTTJSYjZvZ0lLUmhjVmlsN1ZKNDlnaEFHc293cVZuUHd3VGNYUEJtY19yYnQ3SWdablM3RTRvdER2Q09zNTFJRS1KeWNWUF9aRFU3M21WT2hvRno5TWRsZk5uMXlwYWgwVVpqbDZBZDZtOHpsM2MzOHJ6WlRReHN4QWZIZ2xybTVMZU44MnRFVHhxOERn?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-84",
          "rank_by_count": 84,
          "name": "[시사플랫폼] “한은, 금리 인상은 불가피한 조치라고 판단…내년 초 한번 더 금리 인상 전망”",
          "easy": "",
          "quote": "[시사플랫폼] “한은, 금리 인상은 불가피한 조치라고 판단…내년 초 한번 더 금리 인상 전망”",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 166,
              "title": "[시사플랫폼] “한은, 금리 인상은 불가피한 조치라고 판단…내년 초 한번 더 금리 인상 전망” - KBS 뉴스",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMiW0FVX3lxTE1Gdlp4X0FiNnB1VFR5MmVJTDZLNi1NeE1PRDEycXRqOVlQb19WVnEyM2hfakoxaFFQVGxCemtaTnlRUF9WeVJQa3BqMU1jcFF3UDZZVklVbjY1dFk?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-85",
          "rank_by_count": 85,
          "name": "인도, 기준금리 0.5%p 올려 6.00%…물가 6.1%가 뒤흔들었다",
          "easy": "",
          "quote": "인도, 기준금리 0.5%p 올려 6.00%…물가 6.1%가 뒤흔들었다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 167,
              "title": "인도, 기준금리 0.5%p 올려 6.00%…물가 6.1%가 뒤흔들었다 - 팸타임스 FAM Times",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMibkFVX3lxTE1XWXFzOTlpWkNQM04wZlladTY5amN1QXR0VmRRZkttTlQ2SlhsRE5SR2hlT2NDek5VTnV6TWhyWTJMLTFvVEo4TFhUamt4RFllM1J3RlAtajJUZThwV044UFg1bkpRNXRNT2RBa0d3?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-86",
          "rank_by_count": 86,
          "name": "반도체 수출에 웃는 경상수지·3분기 GDP 발표…다음 주 주요 경제 일정은?",
          "easy": "",
          "quote": "반도체 수출에 웃는 경상수지·3분기 GDP 발표…다음 주 주요 경제 일정은?",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 169,
              "title": "반도체 수출에 웃는 경상수지·3분기 GDP 발표…다음 주 주요 경제 일정은? - 헤럴드경제",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMiVkFVX3lxTE00Zy1VeVh4U0tvYnRVei03TXduQTB5YmlKd3pHNTJVcXhzRzg1bE9PeTJ4M2hhWDFra0xtb1ZPYWRSckdMYl9TN2M4LVhWNzh3UVJMNnVn?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-87",
          "rank_by_count": 87,
          "name": "[다음주 경제] 경상수지 또 역대 최대 기록할까…美 금리 인상에도 촉각",
          "easy": "",
          "quote": "[다음주 경제] 경상수지 또 역대 최대 기록할까…美 금리 인상에도 촉각",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 170,
              "title": "[다음주 경제] 경상수지 또 역대 최대 기록할까…美 금리 인상에도 촉각 - 산경투데이",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTE5adnJQSWRIc2tzOFdRM0Y4TUdiR0ZLbWZsYkdrSk0zamExR1FIeTFUMkhudWQyVzFHT1hlSmhDdDMxR0NjN0ZCbkZyODVoYy1QQ0ZMam9Pd1ZMWTdyZmc1Rk5tanZwQVRZb1JYSWxBUFPSAXRBVV95cUxOVTVIamxzeVJFMGhDT2g5ZG5vRmtXMGg0LTlheElNckg2a2prOWdHc0E2ZFdEN2g5VVU5U3FWN2RyTlllM1FoLWFjOEdabW5kRzFvNlMyRGJOQ05hOEMxTVg4UjJ4YzF2UlNxdm9uRnJlM1hjUg?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-88",
          "rank_by_count": 88,
          "name": "기준금리 연 3.25% 인상에 ‘신용대사면’ 카드 꺼낸 정부…100조 원대 채무조정 검토",
          "easy": "",
          "quote": "기준금리 연 3.25% 인상에 ‘신용대사면’ 카드 꺼낸 정부…100조 원대 채무조정 검토",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 171,
              "title": "기준금리 연 3.25% 인상에 ‘신용대사면’ 카드 꺼낸 정부…100조 원대 채무조정 검토 - 더퍼블릭",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTE5VTGFjVzJvT1RqTUpWOXFNdTZrR2duZ2UwbHIwWVZrN0lWZGtUN3ZGVzY2MjdTMFZES05FdGN5MkZWbk9QQVhiem9XMVpuX29Wc1E3LW90Z05pWnFmTEhBbVhIOGVtb1JDaWdj0gFvQVVfeXFMUEdQS0dPcnZsWnpxTm50WTJYZzJvNmhyZnZibzFhYUdWT0UwNjRfYnNDQWpuSzBhbExySmc3V1phNjdFdmRWXzhidFpCaEE3MDNTdmRGcEsyRzhFc0QzdVhEUWd1Q3R5QmUzaGkwQTFJ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-89",
          "rank_by_count": 89,
          "name": "경상수지 흑자 신기록 이어질까… 美 연준 금리 인상도 주목",
          "easy": "",
          "quote": "경상수지 흑자 신기록 이어질까… 美 연준 금리 인상도 주목",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 172,
              "title": "경상수지 흑자 신기록 이어질까… 美 연준 금리 인상도 주목 - 천지일보",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5KekdaZm54SG5PZy0yMDJkc2pGbmFqS0RVeXlrWmRkd0N1ZzBGRzdtU1NfUHVhSkdRWnZicFNtUGpyMjQ2THZ2bzd6cHUxX1RSb3JITWh0ZkQ0M3hvUlpTb2hHbmhxZExiV2c?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-90",
          "rank_by_count": 90,
          "name": "3분기 산업대출 34.1조 증가…4년 만에 최대 폭",
          "easy": "",
          "quote": "3분기 산업대출 34.1조 증가…4년 만에 최대 폭",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 173,
              "title": "3분기 산업대출 34.1조 증가…4년 만에 최대 폭 - 더나은미래",
              "source_name": "'한국은행 기준금리'",
              "link": "https://news.google.com/rss/articles/CBMiUkFVX3lxTFBmbHlDOVk1aHZSbVNsRmlKWWRndVNwOUVCb2FDaFM4eVlFMDdRdDRON09VaUVlMkRlNWEtemo5V24tM3hLRlAwSzZhRTQwUGdteFE?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-91",
          "rank_by_count": 91,
          "name": "[로봇 키맨 ④] '휴머노이드 야심가' 김병수 로보티즈 대표···부품 기술 바탕 '시장 재도전'",
          "easy": "",
          "quote": "[로봇 키맨 ④] '휴머노이드 야심가' 김병수 로보티즈 대표···부품 기술 바탕 '시장 재도전'",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 181,
              "title": "[로봇 키맨 ④] '휴머노이드 야심가' 김병수 로보티즈 대표···부품 기술 바탕 '시장 재도전' - 서울파이낸스",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE91YXdOTXZjLWFNYzZLX2JLdzRRdDh3ZHdkam9rQldpSDY1TGp4cGIzbXpYNFRNaEVjZFJueXRKYUVvTDc5VmhlN3VHYmp6Z3IzT20zaUZrZUliVDN6alNvcXRWTmxlQVlqVEE?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-92",
          "rank_by_count": 92,
          "name": "사람아닌 中 '로봇병사' 충격등장…로봇늑대 끌고 폭약설치[영상]",
          "easy": "",
          "quote": "사람아닌 中 '로봇병사' 충격등장…로봇늑대 끌고 폭약설치[영상]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 182,
              "title": "사람아닌 中 '로봇병사' 충격등장…로봇늑대 끌고 폭약설치[영상] - 머니투데이",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMiaEFVX3lxTE9wd1FJcEVSdjhtUlRmYWViT1hlemZlMlNaWVRDUVlZNWhydmZ6cm04UE9WQ012cmQ4WDc2NThXUVlVcG9OaTVNMHM3bnZBVjVja2FhRnEyV2gyMEdNc1ZseWZ2eHNzeHBD0gFuQVVfeXFMTVBfZnliMW04Z1pIYUxLNDRQSGNnMU5UZlpZR0ttYWtFTFpMcmk2SDQ3RnJpY0NxVHAxZ2NCXzluT2c0bzJUNnR5bTJTWlN4UEFsNmlFbXdTUjEyNHZrbURnV05xeXpHWTRZcUFFclE?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-93",
          "rank_by_count": 93,
          "name": "AI발 암호화 위협…양자컴퓨팅 재조명",
          "easy": "",
          "quote": "AI발 암호화 위협…양자컴퓨팅 재조명",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1203,
              "title": "AI발 암호화 위협…양자컴퓨팅 재조명 - 더페어",
              "source_name": "'양자컴퓨팅 기술 상용화'",
              "link": "https://news.google.com/rss/articles/CBMidEFVX3lxTE95RjhsMzRHcW02bm1jUVJETzVJZElHSGUtZ1F5d3dwai1hQkNxVHJLRDZyOGdGNHZjMC00cjhuWHdoaDctRkVqVWVhS05KaU5saG4tcUdUWlpDakxyU3N3MFNFRGFyWjROcnl0WURZaHprSTg50gF0QVVfeXFMT3lGOGwzNEdxbTZubWNRUkRPNUlkSUdIZS1nUXl3d3BqLWFCQ3FUcktENnI4Z0Y0dmMwLTRyOG5Yd2hoNy1GRWpVZWFLTkppTmxobi1xR1RaWkNqTHJTc3cwU0VEYXJaNE5yeXRZRFloemtJODk?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-94",
          "rank_by_count": 94,
          "name": "샤오펑, 휴머노이드 로봇 가격 IDR 830 million 이상 책정",
          "easy": "",
          "quote": "샤오펑, 휴머노이드 로봇 가격 IDR 830 million 이상 책정",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 184,
              "title": "샤오펑, 휴머노이드 로봇 가격 IDR 830 million 이상 책정 - IDNFinancials",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMiswJBVV95cUxQYmhUM0QwUzRsMGM3ajdsa1UyaGJ2VlJ5UUhicmZTNHBkeTFEaWZ0S0Qta2dISF9IOW1HcW84TG04N0ZtTE9SY2JwQk9MbkIxY0xnWkNxeWEyVkNTSkxibkw5b3lHYmpXa0xTRlA2OHA3VW5QVG9RMDFkY05wYWVsWkFNejhwbURkV2pWYWhhaldQaTMzZ0wxWE9IaVhlbGNKOHZNbkdLVWxlZEpfYkJfWW5CVmgydEg4Ykc0MUdHaHZlWUhnNzJZeURubTl6QmpkV2RRZ2tVUHg5alJGdHJRVDJoTEktajBNdTVHenN0cGtFUVdfZ25lbXU3RW1Zd3FyZEt6R1M3OTc4ZWl"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-95",
          "rank_by_count": 95,
          "name": "양자내성암호 전환 더 이상 미룰 수 없다...글로벌 보안 기업 기술 경쟁 가속",
          "easy": "",
          "quote": "양자내성암호 전환 더 이상 미룰 수 없다...글로벌 보안 기업 기술 경쟁 가속",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1204,
              "title": "양자내성암호 전환 더 이상 미룰 수 없다...글로벌 보안 기업 기술 경쟁 가속 - 지티티코리아",
              "source_name": "'양자컴퓨팅 기술 상용화'",
              "link": "https://news.google.com/rss/articles/CBMiakFVX3lxTE12UHI4S2l3UFZPZ0pwNkhpWHllbHU2RXFESnRhaHNxNVVycWZ6a2duckQ0b3hSVXFhQ3lwcHRqYWFwUkFiMHVGLWhxTW9kM0o4aUFzb0VOTVQ3RjRWQUNiMnNIdVVya0JYZWc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-96",
          "rank_by_count": 96,
          "name": "올해 3분기 글로벌 휴머노이드 로봇 출하량 1만 6천대 돌파",
          "easy": "",
          "quote": "올해 3분기 글로벌 휴머노이드 로봇 출하량 1만 6천대 돌파",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 186,
              "title": "올해 3분기 글로벌 휴머노이드 로봇 출하량 1만 6천대 돌파 - 로봇신문",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE44ZnJJTDhucGN1OWdsemIxcnVBdktHTnNnd3BIc2JJQlBxeFVyN0Nja1BsRjNpSUF6R0dvYTdVUnpBblFhaGdSanBNWVpoVE84TFhQdlFHWVBZQjVEV2FFRmNWTV92OFpYTDk0QQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-97",
          "rank_by_count": 97,
          "name": "[GAM]테슬라가 앞당긴 '휴머노이드 로봇 전쟁'① 中 완성차 업체 본격 참전",
          "easy": "",
          "quote": "[GAM]테슬라가 앞당긴 '휴머노이드 로봇 전쟁'① 中 완성차 업체 본격 참전",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 187,
              "title": "[GAM]테슬라가 앞당긴 '휴머노이드 로봇 전쟁'① 中 완성차 업체 본격 참전 - 뉴스핌",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMiXEFVX3lxTFBWYm9qdG9PWXRFSEtxZ2lodm4tQmZ2MHI2dmtaZjZJNnNFTkdZNU9oTlNURG1kdVZabGI5WElweHhINkhERFZPTFQ1a3hfenZnRzM2NENkOVUtZ2N5?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-98",
          "rank_by_count": 98,
          "name": "美 공군, 휴머노이드로 항공기 점검…\"드론·로봇개에 디지트 더한다\" |",
          "easy": "",
          "quote": "美 공군, 휴머노이드로 항공기 점검…\"드론·로봇개에 디지트 더한다\" |",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 188,
              "title": "美 공군, 휴머노이드로 항공기 점검…\"드론·로봇개에 디지트 더한다\" | - 하이테크정보",
              "source_name": "'휴머노이드 로봇'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE92Ylp5SHFsRXk5U2pBUHYwT2lmV0dYNDAyZXZFTlR3WXRVRmVuX0ZaU2J1VThlNHV0MElueGJyWkhleE1JaGJLMndpWnhvd0NsXzJ5eUd5ckhzSll5eTF1Y3FnREZwYlNsNko4eA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-99",
          "rank_by_count": 99,
          "name": "배터리 핵심 소재 내재화…보백씨엔에스, 구미 고용 두 배로",
          "easy": "",
          "quote": "배터리 핵심 소재 내재화…보백씨엔에스, 구미 고용 두 배로",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 189,
              "title": "배터리 핵심 소재 내재화…보백씨엔에스, 구미 고용 두 배로 - 오늘경제",
              "source_name": "'배터리 소재'",
              "link": "https://news.google.com/rss/articles/CBMic0FVX3lxTE9JLWpNMktjWS14RmVRcVNhY2xneUtMelYwME0tWHFyYVNDQWVHb0FDNFdrcnVRdW40YkQ4bVRmZzdSNGpROFBOekQwd2pUczVNVHhOS0JHNFByWW16WnhDVTNkSXVsVTQwV2FUUUtfd1h0ck0?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-100",
          "rank_by_count": 100,
          "name": "비트코인 5만1000달러 붕괴…AI發 보안 우려에 급락",
          "easy": "",
          "quote": "비트코인 5만1000달러 붕괴…AI發 보안 우려에 급락",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1207,
              "title": "비트코인 5만1000달러 붕괴…AI發 보안 우려에 급락 - 센머니",
              "source_name": "'양자컴퓨팅 기술 상용화'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE93ZW9aQmt5VlJEblRkaVh1a2FTbEJBQVBObUJLdXpwVzRSa25RMmlId29WRGIzdGhLaEdrTzRYbE5Zd2NpV2ZLNjE5M2N0Q3RKN2tXUUZGWUlrOVdoM2xYdGw0aDV4dS1DZV9CNA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-101",
          "rank_by_count": 101,
          "name": "한 여성 교수가 커피 한 잔 마시는 시간 안에 완충할 수 있는 전기 자동차 배터리를 연구하고 있다.",
          "easy": "",
          "quote": "한 여성 교수가 커피 한 잔 마시는 시간 안에 완충할 수 있는 전기 자동차 배터리를 연구하고 있다.",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 191,
              "title": "한 여성 교수가 커피 한 잔 마시는 시간 안에 완충할 수 있는 전기 자동차 배터리를 연구하고 있다. - Vietnam.vn",
              "source_name": "'배터리 소재'",
              "link": "https://news.google.com/rss/articles/CBMiqAFBVV95cUxNQkppUndzYWx1bUhNQnlhczQ5NjA0eUdaUXh5dTlYa2pMUlI0T3ZKMmkyQjU3elAwbW1nZGwtQzNMQ00xVWk4OUJBSENQWnpXclhSZWJ3TlNHLWlVemVmbWY5TEFEZ2VrSTZvVXh2UXRWVFh1cWFiTGRETzhKTXJIdk9YaVhqeUc4c2NKRVRwdHpuWmNlUXhrNzJtM3JqZldzRi03Ti1wZHE?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-102",
          "rank_by_count": 102,
          "name": "[인터뷰] 양자컴퓨터로 日서 통신 효율 높인 美 디웨이브… 앨런 바라츠 CEO “韓, 제조·물류 분야에도 양자컴퓨팅 도입 필요”",
          "easy": "",
          "quote": "[인터뷰] 양자컴퓨터로 日서 통신 효율 높인 美 디웨이브… 앨런 바라츠 CEO “韓, 제조·물류 분야에도 양자컴퓨팅 도입 필요”",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1208,
              "title": "[인터뷰] 양자컴퓨터로 日서 통신 효율 높인 美 디웨이브… 앨런 바라츠 CEO “韓, 제조·물류 분야에도 양자컴퓨팅 도입 필요” - Chosunbiz",
              "source_name": "'양자컴퓨팅 기술 상용화'",
              "link": "https://news.google.com/rss/articles/CBMiggFBVV95cUxPVms0ZW5IVjdaNUpLQ0dkdzc0YlloMU02cjFBMHdiRnhRa2J5S2JYaU5kNzBNb2I2SjVLQlA5bTZ4OXFJV243eFA5cmo5SW10NEM2YWplWlVGM1RhUlgzd092T29iQ19LSGNsMHFQODIzYWR3ajlXVjJXU1pqaTlobTB30gGWAUFVX3lxTFBIS2toWVN0LWRoVXdsV1M2ekVCcDJvODBtMUdTcG1JbUd1V2p2TmRVWkp6SDQwSk1weXJUM0FLSG5INWNHM0QxV3BUOERBOVNKT19WTDZ2bURmc3JNUVZuWVFYRkVYdGl3bmx4d2w2RU01akRRcEZ5MzQ3a2FIN2R4S2JLSjk"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-103",
          "rank_by_count": 103,
          "name": "화재 위험 낮추는 전고체전지 난제 풀 신개념 전해질",
          "easy": "",
          "quote": "화재 위험 낮추는 전고체전지 난제 풀 신개념 전해질",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 193,
              "title": "화재 위험 낮추는 전고체전지 난제 풀 신개념 전해질 - DongA Science",
              "source_name": "'배터리 소재'",
              "link": "https://news.google.com/rss/articles/CBMiVEFVX3lxTE1pcE9fNDRweGc3RTFqR3RVd0JQalhkZ3Bsd1VnZGN3UXJGY1BjYUVKQ1VQRk9QLUhZRHFhYTBxLTJhZjVQams3MWlMMUIwZEIwcG9BWg?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-104",
          "rank_by_count": 104,
          "name": "AWS “양자내성암호 전환 속도”…LG CNS도 대응 준비",
          "easy": "",
          "quote": "AWS “양자내성암호 전환 속도”…LG CNS도 대응 준비",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1210,
              "title": "AWS “양자내성암호 전환 속도”…LG CNS도 대응 준비 - 이데일리",
              "source_name": "'양자컴퓨팅 기술 상용화'",
              "link": "https://news.google.com/rss/articles/CBMigAFBVV95cUxNUkU3YUxmdTVFd0J6eFJyUVhSa2NtYWlMZjVVYmFJeUVHdzZIekIwTnNhVms4NGt4aG5jTWM5QTR6VS1vUzhfZ1BGd3A4N3VoZVFBSW8wU3B2Szk4MWhBVEJMOWNkTG9paXdnZXhKNlhmVFBrYnVpSGYxNDByMkxIVQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-105",
          "rank_by_count": 105,
          "name": "'적자' 배터리 기업도 숨통 트이나…'현금 직접환급' 검토",
          "easy": "",
          "quote": "'적자' 배터리 기업도 숨통 트이나…'현금 직접환급' 검토",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 195,
              "title": "'적자' 배터리 기업도 숨통 트이나…'현금 직접환급' 검토 - 한국경제",
              "source_name": "'배터리 소재'",
              "link": "https://news.google.com/rss/articles/CBMiWkFVX3lxTE1LZDlYVlBQODA2dDk1d1lxaWR6X3VYQ2lUbDdfck5yTmc0Y1lSd2dBeThFMWNSWGVWT3hlU21TRjRTb0FCVmFWaG8zM1VLWmZXN0FQVnlMX3BKdw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-106",
          "rank_by_count": 106,
          "name": "프레스티지바이오파마 췌장암 신약, 스페인 임상 일시중단…내년 3월 재개 계획",
          "easy": "",
          "quote": "프레스티지바이오파마 췌장암 신약, 스페인 임상 일시중단…내년 3월 재개 계획",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1211,
              "title": "프레스티지바이오파마 췌장암 신약, 스페인 임상 일시중단…내년 3월 재개 계획 - 메디코파마",
              "source_name": "'바이오의약품 임상 승인'",
              "link": "https://news.google.com/rss/articles/CBMickFVX3lxTE9EYW5TaE9CeHlJRlE2VFd1MVYwN0Vvclp3THpKMG13UUVvQzh1emJzMlMxaVpoQjlpcTNUdDd2bERaUzBIaGVvT3czMF92Z2VHUW1iM3RYVS1VUV81dHotbHpJS2ZIdmZDS2pFdGtRcmc2Zw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-107",
          "rank_by_count": 107,
          "name": "식약처, 임상시험용의약품 GMP 평가 지침 개정",
          "easy": "",
          "quote": "식약처, 임상시험용의약품 GMP 평가 지침 개정",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1213,
              "title": "식약처, 임상시험용의약품 GMP 평가 지침 개정 - 바이오북미디어",
              "source_name": "'바이오의약품 임상 승인'",
              "link": "https://news.google.com/rss/articles/CBMiVkFVX3lxTFBNVzRGS2s4YVp6RFRuVDlsZy0wOThGNGc1QWdjeDVrakpRX2Y3a0paN3N1NTZNN3hNVWMyQjBuUEhXaTRmSFJ2b0k3WXl4YkNZNlFPX0x3?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-108",
          "rank_by_count": 108,
          "name": "[美증시] 복제바이오 알보텍 19% 폭등…바이오시밀러 3종 FDA 승인 호재",
          "easy": "",
          "quote": "[美증시] 복제바이오 알보텍 19% 폭등…바이오시밀러 3종 FDA 승인 호재",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1216,
              "title": "[美증시] 복제바이오 알보텍 19% 폭등…바이오시밀러 3종 FDA 승인 호재 - 미디어펜",
              "source_name": "'바이오의약품 임상 승인'",
              "link": "https://news.google.com/rss/articles/CBMiVEFVX3lxTFBvUnVjZXFLMUxxeW85c1A1My1DdkJpR2NGWURXS2wyV0lQaUlzbnR1YmR4NDZRN0FyTEpmNEdPUnN6d1Vxc2p6TTByZ0YydVczTTZnY9IBWEFVX3lxTE95a2MwWWdOdUtLTHUxYTdick5fQ3lwQkVlUUF1NXQ0UXRKY1llTVVzYXRLRE83eW1rbWtqaWoydnZUX0NLNklCY3g4aEc3NHZkY0tQc3FYaG0?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-109",
          "rank_by_count": 109,
          "name": "호주 제련·일본 자석·동남아 원료…희토류 '탈중국' 퍼즐 맞추려면[핫쿨기술]",
          "easy": "",
          "quote": "호주 제련·일본 자석·동남아 원료…희토류 '탈중국' 퍼즐 맞추려면[핫쿨기술]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 199,
              "title": "호주 제련·일본 자석·동남아 원료…희토류 '탈중국' 퍼즐 맞추려면[핫쿨기술] - 이데일리",
              "source_name": "'희토류 수출통제'",
              "link": "https://news.google.com/rss/articles/CBMigAFBVV95cUxPTl80czBhcGllZ3BGc2pGSVlLaWl6RmVxbTlyQjJJVkttT1BSa0c5ZWtPTERxUUdvSWpjcFY4ZGVSRTNoMkJLbUpjZ2RyMzJ0c1JmQXdMUXlfeTZGc3puNGlMaHNKX01sMldEWkk4d1Q3WnYwb0piVVpJbTBuWkV0NQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-110",
          "rank_by_count": 110,
          "name": "美, '中핵심광물 금지' 방산업체엔 예외…대체공급망 확보 난항",
          "easy": "",
          "quote": "美, '中핵심광물 금지' 방산업체엔 예외…대체공급망 확보 난항",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 200,
              "title": "美, '中핵심광물 금지' 방산업체엔 예외…대체공급망 확보 난항 - 연합뉴스",
              "source_name": "'희토류 수출통제'",
              "link": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE9pRXNBLXl2ZTF0MlVDRXJnMHNJS0J0UDBKY0NLWGx5VHpvdXBmeGloS3NuLXl0NUpNTmtMZXhlR2dxNFhRZU9NS2E2dEtBRXhGY19pdVZlS09yRDFmaE4zTNIBYEFVX3lxTE9pRXNBLXl2ZTF0MlVDRXJnMHNJS0J0UDBKY0NLWGx5VHpvdXBmeGloS3NuLXl0NUpNTmtMZXhlR2dxNFhRZU9NS2E2dEtBRXhGY19pdVZlS09yRDFmaE4zTA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-111",
          "rank_by_count": 111,
          "name": "스마트폰부터 전투기까지…'산업의 비타민' 희토류의 비밀",
          "easy": "",
          "quote": "스마트폰부터 전투기까지…'산업의 비타민' 희토류의 비밀",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 201,
              "title": "스마트폰부터 전투기까지…'산업의 비타민' 희토류의 비밀 - 마켓인",
              "source_name": "'희토류 수출통제'",
              "link": "https://news.google.com/rss/articles/CBMic0FVX3lxTE5Nb3dDMTZlV2xSTHZFa1RHUEJGdWY5RXVrUXJIM08tSTFIU3MzUklPUjhaNFdIRnV6NFhoSW0tX0hnZmM3MnJYM09mb2xBLVlEYmgzeEtiSWVsTGVTLWIxemtmZDg0YTVnckF3emktV1FZbEU?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-112",
          "rank_by_count": 112,
          "name": "中, '다리 달린 로봇' 수출 통제…군사 전용 우려(종합)",
          "easy": "",
          "quote": "中, '다리 달린 로봇' 수출 통제…군사 전용 우려(종합)",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 202,
              "title": "中, '다리 달린 로봇' 수출 통제…군사 전용 우려(종합) - 국민기자뉴스",
              "source_name": "'희토류 수출통제'",
              "link": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE4wMXlTOElrenR5LW9DWUh5Qmg2OFU3Ymg5RlNtcGc4NzdXTHkwUVoxWWhHbEU3WDk0d3pmeThoZ1J6Q2VIZ0Z4aEo4WUk3NnZXLUNFYzdzeUVvaTVJejhhWUpPQ2tidzTSAWdBVV95cUxOMDF5UzhJa3p0eS1vQ1lIeUJoNjhVN2JoOUZTbXBnODc3V0x5MFFaMVloR2xFN1g5NHd6Znk4aGdSekNlSGdGeGhKOFlJNzZ2Vy1DRWM3c3lFb2k1SXo4YVlKT0NrYnc0?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-113",
          "rank_by_count": 113,
          "name": "엔비디아 CEO 젠슨 황 전폭 지지하는 트럼프...공화당 내에서도 이견",
          "easy": "",
          "quote": "엔비디아 CEO 젠슨 황 전폭 지지하는 트럼프...공화당 내에서도 이견",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 203,
              "title": "엔비디아 CEO 젠슨 황 전폭 지지하는 트럼프...공화당 내에서도 이견 - BBC",
              "source_name": "'젠슨황 발언'",
              "link": "https://news.google.com/rss/articles/CBMiXkFVX3lxTFBKaWJuRkpVSTQtN2VRWTFtSzFnOXNpWFEzME43TUpvOGtBcEduRjM1THlYQ080U0ZWZlZzajdCeThHYVhRa09wR0NESTY1ZXo3UVAzaGNEUlhoREdYSUHSAWNBVV95cUxPS2RsQ0JHZzFNQ0RHMmFKeE91d2dRWndrb0ppLVZqZ1FxODZLS0FvVnFGNUR0MHlaSG90TTZCSnZkblZoV3hOY3FINGhRdzdqMEtmN1pER3dGazM2VVRvTk05Qm8?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-114",
          "rank_by_count": 114,
          "name": "불륜 했지만 사랑 안 했다고?…젠슨 황 청문회 발언 ‘진짜 속뜻’은 [핫이슈]",
          "easy": "",
          "quote": "불륜 했지만 사랑 안 했다고?…젠슨 황 청문회 발언 ‘진짜 속뜻’은 [핫이슈]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 204,
              "title": "불륜 했지만 사랑 안 했다고?…젠슨 황 청문회 발언 ‘진짜 속뜻’은 [핫이슈] - 나우뉴스",
              "source_name": "'젠슨황 발언'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTE1RR2puRFAyelJLV1dmX1FUd09tcV9TM0hkbnFSel9qOEhFX2xsa3Bpb0w2SHhzNVBYSGJnRlVicl9zZXk2X1k0TnBYS3VUYVEtdGRRQUZPUm1oVG44MGpfdFpOWkMwNUkzalUzQ3U4aHg?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-115",
          "rank_by_count": 115,
          "name": "중국은 왜 캄보디아에서 실험용 원숭이 대량 수입하나",
          "easy": "",
          "quote": "중국은 왜 캄보디아에서 실험용 원숭이 대량 수입하나",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1220,
              "title": "중국은 왜 캄보디아에서 실험용 원숭이 대량 수입하나 - 탄소중립투데이",
              "source_name": "'뇌과학 BCI 기술'",
              "link": "https://news.google.com/rss/articles/CBMiZkFVX3lxTE4xa0luSC0xU2RfNXc4UEt2WEdtOE0tMV82RUh4bUJRWl8tczh3WDBybXl4NzhEdml1dFBGb19KLWtEeWViVms2SGtlMmNIRzZBeE9iUEtyOEJmRk1ENkRqLXF2RjhWUdIBakFVX3lxTE9fQUE4WU16R1JRcVMxa1BaakNyejVSWkNGdjBuUVRic1dUY2hwMld5UlU1T3FDd3ZxSjV4UjlSb3RoaWtMemFRWHA0SE9oR1VVRzhXcWlsSW56OGVkMXBiNGFQZUU1WURvM1E?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-116",
          "rank_by_count": 116,
          "name": "[박윤옥 논설위원] 에너지 예산 2배, 돈보다 설계가 먼저다",
          "easy": "",
          "quote": "[박윤옥 논설위원] 에너지 예산 2배, 돈보다 설계가 먼저다",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1221,
              "title": "[박윤옥 논설위원] 에너지 예산 2배, 돈보다 설계가 먼저다 - 일요서울i",
              "source_name": "'전력수급기본계획 에너지 정책'",
              "link": "https://news.google.com/rss/articles/CBMib0FVX3lxTE43SmI4RDQ5Wm03Wjl4c2NPeXdWYzZ0dmtXSnRUWFB5RVhQT3V3S1B2aGg1TlRDRFN0dHFjN21KVkJHMENXOUhhcE9ueURlbFVCLWVDbXhRZV9TX2podWp1M3NycUQxRVl4ZmIzdzZKTQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-117",
          "rank_by_count": 117,
          "name": "젠슨 황, 엔비디아칩 중국 밀반입 인정…의혹 대부분은 부인",
          "easy": "",
          "quote": "젠슨 황, 엔비디아칩 중국 밀반입 인정…의혹 대부분은 부인",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 207,
              "title": "젠슨 황, 엔비디아칩 중국 밀반입 인정…의혹 대부분은 부인 - 연합뉴스",
              "source_name": "'젠슨황 발언'",
              "link": "https://news.google.com/rss/articles/CBMiYEFVX3lxTE9pVTJJbDRIeXEtQVJXTnh5b3FwdVNmSDdIeFBtMzZKM3hOeU81amFjUlQ5RDVDdzZvSi16R19VcnhHeURUYUhDZmlQMGhNNi1mX0pDZXNoQmcxZTJNcVprN9IBYEFVX3lxTE9pVTJJbDRIeXEtQVJXTnh5b3FwdVNmSDdIeFBtMzZKM3hOeU81amFjUlQ5RDVDdzZvSi16R19VcnhHeURUYUhDZmlQMGhNNi1mX0pDZXNoQmcxZTJNcVprNw?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-118",
          "rank_by_count": 118,
          "name": "(월요객석)COP31의 전기화 35% 서약에 필요한 두 가지 질문",
          "easy": "",
          "quote": "(월요객석)COP31의 전기화 35% 서약에 필요한 두 가지 질문",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1223,
              "title": "(월요객석)COP31의 전기화 35% 서약에 필요한 두 가지 질문 - 전기신문",
              "source_name": "'전력수급기본계획 에너지 정책'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTE0yVVJub3BiMGc3am9nd19WMDJURFU4N0Z1eEx6NUg1UExJQW1kVnRydm1MVk9ac3Zlb19Qc0Vtc21hclkxcXVpSnZOMkdnUnJaOVlwRWRsOGFvQzk4aGhDRGxrcmpHUVppUW9LWkdBTkXSAXBBVV95cUxNMlVSbm9wYjBnN2pvZ3dfVjAyVERVODdGdXhMejVINVBMSUFtZFZ0cnZtTFZPWnN2ZW9fUHNFbXNtYXJZMXF1aUp2TjJHZ1JyWjlZcEVkbDhhb0M5OGhoQ0Rsa3JqR1FaaVFvS1pHQU5F?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-119",
          "rank_by_count": 119,
          "name": "트럼프, 젠슨 황 공개 옹호…\"대체할 수 없는 인재\"",
          "easy": "",
          "quote": "트럼프, 젠슨 황 공개 옹호…\"대체할 수 없는 인재\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 209,
              "title": "트럼프, 젠슨 황 공개 옹호…\"대체할 수 없는 인재\" - 솔루션뉴스",
              "source_name": "'젠슨황 발언'",
              "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTE9sM1VCM3JnTVVISFVxLURGb1ZTX2RpV1d2ZVdlbU5fZl9mZGlqQVZJZUozUFZxU2hqOEo1MTdiX21va2phRVNhVS1MOTZCQWlMOHgtNjZUWlNGckdKVWdJcUZoaTFRLU1mYVhN?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-120",
          "rank_by_count": 120,
          "name": "[기획·분석] “한국은 사막이 아니다, UAE가 아니다”…‘태양광 13달러’의 착시",
          "easy": "",
          "quote": "[기획·분석] “한국은 사막이 아니다, UAE가 아니다”…‘태양광 13달러’의 착시",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1225,
              "title": "[기획·분석] “한국은 사막이 아니다, UAE가 아니다”…‘태양광 13달러’의 착시 - 독립신문",
              "source_name": "'전력수급기본계획 에너지 정책'",
              "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTE15eU10T2tlMHItdDJzdlZZc2JJdTVpdGlQWXJISXFfRkFzOVZYbGlQTnZUbmhyenR4YkVTZFpvaTBhanFqMGZuYnFSZVFER3J4clVyT1hld3UxWjBGR1lUTkRMQkZ3X1ZqOW1z?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-121",
          "rank_by_count": 121,
          "name": "[심층·해설] 태양광·풍력 단가 하락에 제동…채수조 교수, 정부 ‘220GW 보급 구상’ 정면 비판",
          "easy": "",
          "quote": "[심층·해설] 태양광·풍력 단가 하락에 제동…채수조 교수, 정부 ‘220GW 보급 구상’ 정면 비판",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1226,
              "title": "[심층·해설] 태양광·풍력 단가 하락에 제동…채수조 교수, 정부 ‘220GW 보급 구상’ 정면 비판 - 독립신문",
              "source_name": "'전력수급기본계획 에너지 정책'",
              "link": "https://news.google.com/rss/articles/CBMia0FVX3lxTE9qQlRRUFJSdlRiQlpNMFhWRHZuT0RxZGJhTk9CaFQ0QkYtWDZjUTMxMERrbzMwYWhFTjZIN2dHNXBfWGdtbnRhVS1XTmMxOGJQR2U4VjNmYXYwVXpMQzlhcHBzRjlpbENaMEFj?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-122",
          "rank_by_count": 122,
          "name": "충남테크노파크, 수소·에너지 학술대회서 충남 미래 에너지 기술·사업 홍보",
          "easy": "",
          "quote": "충남테크노파크, 수소·에너지 학술대회서 충남 미래 에너지 기술·사업 홍보",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1234,
              "title": "충남테크노파크, 수소·에너지 학술대회서 충남 미래 에너지 기술·사업 홍보 - 이론경제",
              "source_name": "'고체산화물 연료전지 수소'",
              "link": "https://news.google.com/rss/articles/CBMibEFVX3lxTE91cE5VazhHT045RGZZbmc0TnFCNFJWRWFVU2tsd1ltb3A3TGZ2eDZPVUtMUktUMEdDZUxxb29LQXRUS05HdGR0Vnk0OVdFQ19KendBTlBuNkdkYm84TWlUMHQ2VURzYmRzVXdLSg?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-123",
          "rank_by_count": 123,
          "name": "충남테크노파크, 수소·에너지 학술대회서 충남 미래 에너지 기술·사업 홍보",
          "easy": "",
          "quote": "충남테크노파크, 수소·에너지 학술대회서 충남 미래 에너지 기술·사업 홍보",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1236,
              "title": "충남테크노파크, 수소·에너지 학술대회서 충남 미래 에너지 기술·사업 홍보 - 더시그널뉴스",
              "source_name": "'고체산화물 연료전지 수소'",
              "link": "https://news.google.com/rss/articles/CBMiS0FVX3lxTFBIVnZCY2hUUUY3elBUUlJ1UmUwRVU1YmlUMm1GNHkzSzRxbmhaREpudi1wRjdGV2wxNl9wbXd1NmQtcTNMZVF6UmxDOA?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-124",
          "rank_by_count": 124,
          "name": "Biggest US Grid Operator to Begin Processing New Power Plant Projects",
          "easy": "",
          "quote": "Biggest US Grid Operator to Begin Processing New Power Plant Projects",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1175,
              "title": "Biggest US Grid Operator to Begin Processing New Power Plant Projects - EnergyNow.com",
              "source_name": "구글뉴스-en 'PJM FERC 송전망'",
              "link": "https://news.google.com/rss/articles/CBMiogFBVV95cUxQYkVFUFl0azJkTE52bXpZZGFxVV9IcXRTTTVQcGY0QTBEdmNneDRtY2t1N0FGNVhRN0Q4UkJEelo2aUJKeGlra2FfbGtPSkk2MEFmNDhXMmlFZWJYOV9hMU5LSWpZR0ZESElIWHNIc0J4U3dUMnh2RW1zc3V3OGZrODlyd3JQZ3lwR1R4Y2NvWFJaSi1iX1M5SUNZSERwanVoemc?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-125",
          "rank_by_count": 125,
          "name": "Machine Learning Curves: Grid Interconnections Embrace AI to Solve AI",
          "easy": "",
          "quote": "Machine Learning Curves: Grid Interconnections Embrace AI to Solve AI",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1179,
              "title": "Machine Learning Curves: Grid Interconnections Embrace AI to Solve AI - POWER Magazine",
              "source_name": "구글뉴스-en 'PJM FERC 송전망'",
              "link": "https://news.google.com/rss/articles/CBMimgFBVV95cUxQVzlaejdWNURFaVZZNWxDSkd5UG0wVExqemFwVDRTQm5wOTZiRWxUZ1EwUWM1MGYzU0JUTXpvc0JXeUFpWU1aQk44RmN3MGJvMnJFcUxyRTh1bjVKMXc1U2VCQmhWMkEtVUh0VmVoOWdBcVQ2Ukx0LU0wbGVjMTREcHJQTVh1N3otVjljS3FoYTdIUkR1M1JsOUNn?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-126",
          "rank_by_count": 126,
          "name": "평균소득 7587만원의 착시…상위 20%가 전체 소득 절반 차지",
          "easy": "",
          "quote": "평균소득 7587만원의 착시…상위 20%가 전체 소득 절반 차지",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 878,
              "title": "평균소득 7587만원의 착시…상위 20%가 전체 소득 절반 차지",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026120514747"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-127",
          "rank_by_count": 127,
          "name": "\"이젠 차선도 알아서 바꾸네\"…아빠들의 드림카 직접 타보니 [신차털기]",
          "easy": "",
          "quote": "\"이젠 차선도 알아서 바꾸네\"…아빠들의 드림카 직접 타보니 [신차털기]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 883,
              "title": "\"이젠 차선도 알아서 바꾸네\"…아빠들의 드림카 직접 타보니 [신차털기]",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/202612049392g"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-128",
          "rank_by_count": 128,
          "name": "머스크·젠슨 황 '우주 야심'에…한국이 내밀 '비장의 카드' [강경주의 테크X]",
          "easy": "",
          "quote": "머스크·젠슨 황 '우주 야심'에…한국이 내밀 '비장의 카드' [강경주의 테크X]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 889,
              "title": "머스크·젠슨 황 '우주 야심'에…한국이 내밀 '비장의 카드' [강경주의 테크X]",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026120495856"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-129",
          "rank_by_count": 129,
          "name": "모자 쓰고 20분 만에 '이럴 줄은'…中서 나온 놀라운 연구 결과 [차이나 워치]",
          "easy": "",
          "quote": "모자 쓰고 20분 만에 '이럴 줄은'…中서 나온 놀라운 연구 결과 [차이나 워치]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 891,
              "title": "모자 쓰고 20분 만에 '이럴 줄은'…中서 나온 놀라운 연구 결과 [차이나 워치]",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/202612038417i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-130",
          "rank_by_count": 130,
          "name": "美 기술주로 5000만원 번 직장인…연말에 주식 파는 이유 [고정삼의 절세GPT]",
          "easy": "",
          "quote": "美 기술주로 5000만원 번 직장인…연말에 주식 파는 이유 [고정삼의 절세GPT]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 894,
              "title": "美 기술주로 5000만원 번 직장인…연말에 주식 파는 이유 [고정삼의 절세GPT]",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026120401656"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-131",
          "rank_by_count": 131,
          "name": "\"이 돈이면 차라리 테슬라 사죠\"…현대차 안방서 벌어진 일",
          "easy": "",
          "quote": "\"이 돈이면 차라리 테슬라 사죠\"…현대차 안방서 벌어진 일",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 895,
              "title": "\"이 돈이면 차라리 테슬라 사죠\"…현대차 안방서 벌어진 일",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/2026120405761"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-132",
          "rank_by_count": 132,
          "name": "정치쇼 전락한 젠슨 황 청문회...고용 감소에 대한 Fed의 자세[월가 백브리핑]",
          "easy": "",
          "quote": "정치쇼 전락한 젠슨 황 청문회...고용 감소에 대한 Fed의 자세[월가 백브리핑]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 897,
              "title": "정치쇼 전락한 젠슨 황 청문회...고용 감소에 대한 Fed의 자세[월가 백브리핑]",
              "source_name": "한국경제 경제",
              "link": "https://www.hankyung.com/article/202612050928i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-133",
          "rank_by_count": 133,
          "name": "바이낸스, 양자컴 보안 연구에 131억 지원…비트코인 12% 하락",
          "easy": "",
          "quote": "바이낸스, 양자컴 보안 연구에 131억 지원…비트코인 12% 하락",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 908,
              "title": "바이낸스, 양자컴 보안 연구에 131억 지원…비트코인 12% 하락",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026120514307"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-134",
          "rank_by_count": 134,
          "name": "\"날개 달린 주식은 사지 마라\"…여러 번 물린 버핏이 세운 철칙",
          "easy": "",
          "quote": "\"날개 달린 주식은 사지 마라\"…여러 번 물린 버핏이 세운 철칙",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 909,
              "title": "\"날개 달린 주식은 사지 마라\"…여러 번 물린 버핏이 세운 철칙",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026120514157"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-135",
          "rank_by_count": 135,
          "name": "'삼전닉스만 보고 있었는데'…전문가가 찍은 다음 승부처 [이수의 ETF줌인]",
          "easy": "",
          "quote": "'삼전닉스만 보고 있었는데'…전문가가 찍은 다음 승부처 [이수의 ETF줌인]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 910,
              "title": "'삼전닉스만 보고 있었는데'…전문가가 찍은 다음 승부처 [이수의 ETF줌인]",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026120401056"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-136",
          "rank_by_count": 136,
          "name": "엔화는 약한데, 왜 지금 엔 캐리를 봐야 하나 [이주영의 시장을 꿰뚫는 기술]",
          "easy": "",
          "quote": "엔화는 약한데, 왜 지금 엔 캐리를 봐야 하나 [이주영의 시장을 꿰뚫는 기술]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 911,
              "title": "엔화는 약한데, 왜 지금 엔 캐리를 봐야 하나 [이주영의 시장을 꿰뚫는 기술]",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202612037353i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-137",
          "rank_by_count": 137,
          "name": "\"35살은 왜 지원 안 해줘요\"…청년 혜택에 분통 터진 이유 [김익환의 부처 핸즈업]",
          "easy": "",
          "quote": "\"35살은 왜 지원 안 해줘요\"…청년 혜택에 분통 터진 이유 [김익환의 부처 핸즈업]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 912,
              "title": "\"35살은 왜 지원 안 해줘요\"…청년 혜택에 분통 터진 이유 [김익환의 부처 핸즈업]",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202612051169i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-138",
          "rank_by_count": 138,
          "name": "美 금리 결정에 '네마녀의 날'까지..증시 반등 가를 10일[다음주 주요변수 미리보기]",
          "easy": "",
          "quote": "美 금리 결정에 '네마녀의 날'까지..증시 반등 가를 10일[다음주 주요변수 미리보기]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 913,
              "title": "美 금리 결정에 '네마녀의 날'까지..증시 반등 가를 10일[다음주 주요변수 미리보기]",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202612040847i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-139",
          "rank_by_count": 139,
          "name": "\"반토막 났어요\"…비트코인 58%가 손실권",
          "easy": "",
          "quote": "\"반토막 났어요\"…비트코인 58%가 손실권",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 914,
              "title": "\"반토막 났어요\"…비트코인 58%가 손실권",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026120510887"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-140",
          "rank_by_count": 140,
          "name": "오픈AI가 망친 반등+젠슨 다시 사임?…\"AI, 터지는 게 아니라 꺼진다\" [김현석의 월스트리트나우]",
          "easy": "",
          "quote": "오픈AI가 망친 반등+젠슨 다시 사임?…\"AI, 터지는 게 아니라 꺼진다\" [김현석의 월스트리트나우]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 916,
              "title": "오픈AI가 망친 반등+젠슨 다시 사임?…\"AI, 터지는 게 아니라 꺼진다\" [김현석의 월스트리트나우]",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202612051052i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-141",
          "rank_by_count": 141,
          "name": "엔비디아 7.8% 급락…오픈AI 매출 우려까지 덮쳐 [뉴욕증시 브리핑]",
          "easy": "",
          "quote": "엔비디아 7.8% 급락…오픈AI 매출 우려까지 덮쳐 [뉴욕증시 브리핑]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 920,
              "title": "엔비디아 7.8% 급락…오픈AI 매출 우려까지 덮쳐 [뉴욕증시 브리핑]",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/2026120509717"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-142",
          "rank_by_count": 142,
          "name": "엔비디아 8% 급락…AI 수익성 우려에 나스닥 2.3% 하락 [월가 업&다운]",
          "easy": "",
          "quote": "엔비디아 8% 급락…AI 수익성 우려에 나스닥 2.3% 하락 [월가 업&다운]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 922,
              "title": "엔비디아 8% 급락…AI 수익성 우려에 나스닥 2.3% 하락 [월가 업&다운]",
              "source_name": "한국경제 증권",
              "link": "https://www.hankyung.com/article/202612050956i"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-143",
          "rank_by_count": 143,
          "name": "원유 도입 시점에 갈린 정유사 손실보전액…결국 ‘조삼모사’ 되나?",
          "easy": "",
          "quote": "원유 도입 시점에 갈린 정유사 손실보전액…결국 ‘조삼모사’ 되나?",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 940,
              "title": "원유 도입 시점에 갈린 정유사 손실보전액…결국 ‘조삼모사’ 되나?",
              "source_name": "매일경제 경제",
              "link": "https://www.mk.co.kr/news/economy/12226916"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-144",
          "rank_by_count": 144,
          "name": "[속보] 산업은행 “퇴직연금·뱅킹 시스템 해킹 정황…유출 가능성 조사”",
          "easy": "",
          "quote": "[속보] 산업은행 “퇴직연금·뱅킹 시스템 해킹 정황…유출 가능성 조사”",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 959,
              "title": "[속보] 산업은행 “퇴직연금·뱅킹 시스템 해킹 정황…유출 가능성 조사”",
              "source_name": "매일경제 경제",
              "link": "https://www.mk.co.kr/news/economy/12226430"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-145",
          "rank_by_count": 145,
          "name": "맘스터치·케이조선·BKR…올해 ‘빅 딜’ 해 넘길까 [M&A복덕방]",
          "easy": "",
          "quote": "맘스터치·케이조선·BKR…올해 ‘빅 딜’ 해 넘길까 [M&A복덕방]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 968,
              "title": "맘스터치·케이조선·BKR…올해 ‘빅 딜’ 해 넘길까 [M&A복덕방]",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12226943"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-146",
          "rank_by_count": 146,
          "name": "AI ‘보안 공포’에 엑스게이트 일주일 새 134% 폭등 [이주의 Bull기둥]",
          "easy": "",
          "quote": "AI ‘보안 공포’에 엑스게이트 일주일 새 134% 폭등 [이주의 Bull기둥]",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 969,
              "title": "AI ‘보안 공포’에 엑스게이트 일주일 새 134% 폭등 [이주의 Bull기둥]",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12226879"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-147",
          "rank_by_count": 147,
          "name": "金 30%·銀 60% ‘폭락 쇼크’ … “원자재ETF 반등 시기 왜 달라요?”",
          "easy": "",
          "quote": "金 30%·銀 60% ‘폭락 쇼크’ … “원자재ETF 반등 시기 왜 달라요?”",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 973,
              "title": "金 30%·銀 60% ‘폭락 쇼크’ … “원자재ETF 반등 시기 왜 달라요?”",
              "source_name": "매일경제 증권",
              "link": "https://www.mk.co.kr/news/stock/12226462"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-148",
          "rank_by_count": 148,
          "name": "웅진씽크빅, 해킹으로 고객 자녀 이름 등 개인정보 212건 유출",
          "easy": "",
          "quote": "웅진씽크빅, 해킹으로 고객 자녀 이름 등 개인정보 212건 유출",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 998,
              "title": "웅진씽크빅, 해킹으로 고객 자녀 이름 등 개인정보 212건 유출",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261205049800030"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-149",
          "rank_by_count": 149,
          "name": "국내 연안 참다랑어 어획량 늘린다…대형어 쿼터 75.8% 확대",
          "easy": "",
          "quote": "국내 연안 참다랑어 어획량 늘린다…대형어 쿼터 75.8% 확대",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 999,
              "title": "국내 연안 참다랑어 어획량 늘린다…대형어 쿼터 75.8% 확대",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261204169900051"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-150",
          "rank_by_count": 150,
          "name": "보로노이, 폐암 신약 'VRN11' 국내 임상 1b/2상 승인…1차 치료 정조준",
          "easy": "",
          "quote": "보로노이, 폐암 신약 'VRN11' 국내 임상 1b/2상 승인…1차 치료 정조준",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1217,
              "title": "보로노이, 폐암 신약 'VRN11' 국내 임상 1b/2상 승인…1차 치료 정조준 - 머니투데이",
              "source_name": "'바이오의약품 임상 승인'",
              "link": "https://news.google.com/rss/articles/CBMib0FVX3lxTE9iUWVtbm53V2RkSF9UMVZFcldRaEt5dG1JUzh3d041NzRyVGttYVBoV01DTEgxU2tieWdsdkJkYk9vM09ZbmNhUnNzeVdPSGR1UGpMQnlhQklfYkM4Y0k2Zmp1WkdMQmJqam1fQ3JhWdIBb0FVX3lxTE9iUWVtbm53V2RkSF9UMVZFcldRaEt5dG1JUzh3d041NzRyVGttYVBoV01DTEgxU2tieWdsdkJkYk9vM09ZbmNhUnNzeVdPSGR1UGpMQnlhQklfYkM4Y0k2Zmp1WkdMQmJqam1fQ3JhWQ?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-151",
          "rank_by_count": 151,
          "name": "[바이오사이언스] 식약처 신속심사로 4년간 혁신의약품 62개 허가",
          "easy": "",
          "quote": "[바이오사이언스] 식약처 신속심사로 4년간 혁신의약품 62개 허가",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1007,
              "title": "[바이오사이언스] 식약처 신속심사로 4년간 혁신의약품 62개 허가",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261204154300017"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-152",
          "rank_by_count": 152,
          "name": "[BIO톡]보로노이, 표적항암제 VRN11 국내 임상1b/2상 승인 外 SCL사이언스·제놀루션",
          "easy": "",
          "quote": "[BIO톡]보로노이, 표적항암제 VRN11 국내 임상1b/2상 승인 外 SCL사이언스·제놀루션",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1218,
              "title": "[BIO톡]보로노이, 표적항암제 VRN11 국내 임상1b/2상 승인 外 SCL사이언스·제놀루션 - 글로벌경제신문",
              "source_name": "'바이오의약품 임상 승인'",
              "link": "https://news.google.com/rss/articles/CBMicEFVX3lxTE9OcjFSUHFwcDV2aFZpWXBmMVFGUFA2U2JzYkJCMHZjWjRXVU1PUTlUbzJNTmItTmxSX0R1dWZBZUVaR1RUTks5QnFGZkVsbmp3MWNneUpuZUZZTWJRX19Jc29vNzhtVWVQS3UtemgwS0zSAXBBVV95cUxPTnIxUlBxcHA1dmhWaVlwZjFRRlBQNlNic2JCQjB2Y1o0V1VNT1E5VG8yTU5iLU5sUl9EdXVmQWVFWkdUVE5LOUJxRmZFbG5qdzFjZ3lKbmVGWU1iUV9fSXNvbzc4bVVlUEt1LXpoMEtM?oc=5"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-153",
          "rank_by_count": 153,
          "name": "\"트럼프 2기 미국 달러정책 변화…강달러서 외환시장 개입으로\"",
          "easy": "",
          "quote": "\"트럼프 2기 미국 달러정책 변화…강달러서 외환시장 개입으로\"",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1010,
              "title": "\"트럼프 2기 미국 달러정책 변화…강달러서 외환시장 개입으로\"",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261204165500002"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-154",
          "rank_by_count": 154,
          "name": "한-메르코수르 무역협정 협상 5년만에 재개 결정",
          "easy": "",
          "quote": "한-메르코수르 무역협정 협상 5년만에 재개 결정",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1014,
              "title": "한-메르코수르 무역협정 협상 5년만에 재개 결정",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261205018500003"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-155",
          "rank_by_count": 155,
          "name": "농진원，버섯 부산재 포장재로 스티로폼 대체소재 개발",
          "easy": "",
          "quote": "농진원，버섯 부산재 포장재로 스티로폼 대체소재 개발",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1016,
              "title": "농진원，버섯 부산재 포장재로 스티로폼 대체소재 개발",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261204032100055"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-156",
          "rank_by_count": 156,
          "name": "[다음주 경제] 경상흑자 신기록 이어갈까…미국 또 금리 올리나",
          "easy": "",
          "quote": "[다음주 경제] 경상흑자 신기록 이어갈까…미국 또 금리 올리나",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1017,
              "title": "[다음주 경제] 경상흑자 신기록 이어갈까…미국 또 금리 올리나",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261205016000002"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-157",
          "rank_by_count": 157,
          "name": "[우분투칼럼] 나이지리아 가스관 두 길…사하라인가 대서양인가",
          "easy": "",
          "quote": "[우분투칼럼] 나이지리아 가스관 두 길…사하라인가 대서양인가",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1018,
              "title": "[우분투칼럼] 나이지리아 가스관 두 길…사하라인가 대서양인가",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261203118300898"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        },
        {
          "id": "e261206-158",
          "rank_by_count": 158,
          "name": "주유소 기름값 29주째 하락…서울 3주 연속 평균 1천800원대",
          "easy": "",
          "quote": "주유소 기름값 29주째 하락…서울 3주 연속 평균 1천800원대",
          "member_count": 1,
          "sample_articles": [
            {
              "n": 1022,
              "title": "주유소 기름값 29주째 하락…서울 3주 연속 평균 1천800원대",
              "source_name": "연합뉴스 경제",
              "link": "https://www.yna.co.kr/view/AKR20261204143000003"
            }
          ],
          "flags": [],
          "unlumped_from": "",
          "is_single": true,
          "addr": "처리-3",
          "source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
        }
      ]
    },
    "ch5_papers": {
      "title": "챕터 5 · 논문",
      "addr": "처리-4",
      "kind": "papers",
      "day": "2026-12-05",
      "day_label": "12월 5일(어제)",
      "day_rel": "어제",
      "day_note": "12월 5일(어제) 논문이에요. 오늘 논문은 논문 풀이(새벽 바퀴 바로 뒤, 백업 12:07)가 끝나면 이 자리로 바뀌어요.",
      "made": "2026-12-05T15:42:25",
      "picks_max": 10,
      "status": "돎 — 2026-12-05 논문 풀이 210편 / 새 논문 184편",
      "headline": {
        "text": "12월 5일(어제) 새 논문 184편 · 풀이한 210편 중 AI 모델·학습법 쪽이 110편으로 가장 많아요.",
        "text_orig": "오늘 새 논문 184편 · 풀이한 210편 중 AI 모델·학습법 쪽이 110편으로 가장 많아요.",
        "n_new": {
          "val": 184,
          "source": "v2_secretary/결과/논문/2026-12-05_논문.json"
        },
        "n_done": {
          "val": 210,
          "source": "v2_secretary/결과/논문/2026-12-05_논문.json"
        },
        "n_done_new": {
          "val": 184,
          "source": "v2_secretary/결과/논문/2026-12-05_논문.json"
        },
        "n_done_backlog": {
          "val": 26,
          "source": "v2_secretary/결과/논문/2026-12-05_논문.json"
        },
        "n_waiting": {
          "val": 0,
          "source": "v2_secretary/결과/논문/2026-12-05_논문.json"
        },
        "n_failed": {
          "val": 0,
          "source": "v2_secretary/결과/논문/2026-12-05_논문.json"
        },
        "top_tag": "AI 모델·학습법",
        "top_tag_n": {
          "val": 110,
          "source": "v2_secretary/결과/논문/2026-12-05_논문.json"
        }
      },
      "flow": {
        "text": "12월 5일에 풀이한 논문들 중에서는 인공지능 모델의 학습법을 개선하거나 에이전트 도구를 활용해 성능을 높이는 연구가 가장 많았는데요, 특히 코딩 에이전트가 프로그램을 직접 짜서 기하학적 인식을 수행하거나 의료 행정 업무를 평가하는 등 AI의 실질적인 활용 범위를 넓히는 시도가 눈에 띄었습니다. 이와 더불어 전력망의 효율을 높이거나 로봇 제어의 안전성을 개선하는 연구들도 꾸준히 올라왔거든요. 한편으로는 니켈산염 소자를 이용한 초전도 현상이나 우주 급팽창 모사처럼 기초 물리와 소재 분야를 다룬 논문들도 함께 살펴볼 수 있었습니다.",
        "by": "ai",
        "flags": [],
        "text_orig": "오늘 풀이한 논문들 중에서는 인공지능 모델의 학습법을 개선하거나 에이전트 도구를 활용해 성능을 높이는 연구가 가장 많았는데요, 특히 코딩 에이전트가 프로그램을 직접 짜서 기하학적 인식을 수행하거나 의료 행정 업무를 평가하는 등 AI의 실질적인 활용 범위를 넓히는 시도가 눈에 띄었습니다. 이와 더불어 전력망의 효율을 높이거나 로봇 제어의 안전성을 개선하는 연구들도 꾸준히 올라왔거든요. 한편으로는 니켈산염 소자를 이용한 초전도 현상이나 우주 급팽창 모사처럼 기초 물리와 소재 분야를 다룬 논문들도 함께 살펴볼 수 있었습니다."
      },
      "map": [
        {
          "tag": "AI 모델·학습법",
          "n": 110,
          "n_done": 110,
          "one_lines": [
            "분포 궤적 회귀로 소수 단계 확산 모델을 증류함",
            "코드를 쓰는 에비파일럿으로 체화된 에이전트의 시각적 증거 활용 능력을 학습했어요.",
            "원본과 결과물의 비대칭성을 이용해 비디오 편집 속도를 높이는 가속 틀을 개발했어요."
          ]
        },
        {
          "tag": "AI 에이전트·도구",
          "n": 33,
          "n_done": 33,
          "one_lines": [
            "에이전트가 프로그램을 직접 짜서 기하학적 인식 성능을 높였어요.",
            "건물 모델링에 에이전트 AI를 쓰는 두 가지 방법을 비교하고 성능을 평가했어요.",
            "결과물 상태를 예측하는 코딩 에이전트 학습법 제안"
          ]
        },
        {
          "tag": "AI 안전·평가",
          "n": 30,
          "n_done": 30,
          "one_lines": [
            "구조화된 위험 신호 기반의 런타임 보호 프레임워크 프리즘가드를 개발했어요.",
            "AI 코딩 에이전트가 쓴 PR의 이모지에서 자동으로 붙는 양식을 걸러내고 고유한 특성을 분석했어요.",
            "인공지능의 자기개량 능력을 평가하는 방법을 제안하고 다섯 개 모델로 시험했어요."
          ]
        },
        {
          "tag": "전력망·계통",
          "n": 9,
          "n_done": 9,
          "one_lines": [
            "상태 벡터 확장으로 변압기 탭 위치를 추정하는 방법을 제안했어요.",
            "전압 강하 시 인버터 전류를 제한하는 새로운 제어 기법을 개발했어요.",
            "저전압 배전망에서 동적 위상 균형 조절로 수용력을 높이고 전력망 보강을 미루는 방법을 분석함"
          ]
        },
        {
          "tag": "제어·로봇",
          "n": 8,
          "n_done": 8,
          "one_lines": [
            "강화 학습으로 제어 장벽 가치 함수를 학습해 안전 필터의 성능을 개선했어요.",
            "우주선 궤도 설계 시 연료를 최소화하는 두 가지 제어 방법을 제안했어요.",
            "교통 흐름 모델을 통합 비교하는 파이썬 라이브러리를 개발했어요."
          ]
        },
        {
          "tag": "수학·이론",
          "n": 6,
          "n_done": 6,
          "one_lines": [
            "네트워크 모형으로 순번계 모임의 작동 방식을 분석하고 규제 효과를 따져봄",
            "격자 기반 혼합정수 최적화로 이차원 타일 맞추기 해를 구했어요.",
            "지연된 뇌파 네트워크를 다루는 대수·기하학적 통합 수학 틀을 개발했어요."
          ]
        },
        {
          "tag": "의료·바이오",
          "n": 5,
          "n_done": 5,
          "one_lines": [
            "규칙 기반 근거를 제시하는 수면 단계 분류 비전 언어 모델 개발",
            "의료 인공지능의 안전성을 검증하는 MedLean 틀을 개발했어요.",
            "100개 이상의 소견을 제어하는 흉부 X선 판독용 경량 모델을 개발하고 성능을 평가했어요."
          ]
        },
        {
          "tag": "발전·재생에너지",
          "n": 3,
          "n_done": 3,
          "one_lines": [
            "플라이휠 저장 장치 연결 방식 두 가지의 성능을 시뮬레이션으로 비교했어요.",
            "전기버스 101대의 운행 데이터로 날씨와 온도별 전력 소비량을 분석했어요.",
            "자기증류 기반 선호도 최적화로 강수 단기예측 성능을 높였어요"
          ]
        },
        {
          "tag": "반도체·하드웨어",
          "n": 3,
          "n_done": 3,
          "one_lines": [
            "전극 피부 저항 차이를 뽑아내는 아날로그 집적 회로를 설계했어요.",
            "얇게 만든 V3Si 실리사이드 필름의 초전도 성질을 조사했어요.",
            "무한층 니켈산염 소자로 광대역 초전도 렉테나를 구현했어요"
          ]
        },
        {
          "tag": "영상·음성·멀티모달",
          "n": 2,
          "n_done": 2,
          "one_lines": [
            "3D 환경 복원과 빈 공간 채우기를 통합한 Complete3D를 개발했어요.",
            "물리 조건을 반영한 손-물체 상호작용 비디오 생성 모델을 제안했어요."
          ]
        },
        {
          "tag": "기타",
          "n": 1,
          "n_done": 1,
          "one_lines": [
            "니켈산염 소자에서 초전도 비대칭성과 위상 일관성의 관계를 각도 분해 분광법으로 밝혔어요."
          ]
        }
      ],
      "picks": [
        {
          "canon_id": "2612.06052",
          "badge": "전공",
          "why": "전공(전력·제어) 중 키워드가 많이 걸림: voltage, transformer"
        },
        {
          "canon_id": "2612.06322",
          "badge": "실무 인기",
          "why": "허깅페이스 추천 65"
        },
        {
          "canon_id": "2612.04946",
          "badge": "교차 출현",
          "why": "여러 곳에 같이 올라옴: cs.AI + 허깅페이스"
        },
        {
          "canon_id": "2612.03578",
          "badge": "의외",
          "why": "오늘 풀이 중 드문 주제 '영상·음성·멀티모달'(2편) — 키워드·추천수와 상관없이 고름"
        },
        {
          "canon_id": "2612.04612",
          "badge": "전공",
          "why": "전공(전력·제어) 중 키워드가 많이 걸림: voltage, grid-forming"
        },
        {
          "canon_id": "2612.05524",
          "badge": "실무 인기",
          "why": "허깅페이스 추천 38"
        },
        {
          "canon_id": "2612.02329",
          "badge": "의외",
          "why": "오늘 풀이 중 드문 주제 '영상·음성·멀티모달'(2편) — 키워드·추천수와 상관없이 고름"
        }
      ],
      "cards": [
        {
          "canon_id": "2612.06052",
          "title": "Scalable Transformer Tap Estimation for Realistic MV/LV Distribution Networks",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.06052"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 8.0,
          "score_why": "전공 +3 · 키워드 2개(voltage, transformer) → +4 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [
            "voltage",
            "transformer"
          ],
          "ai": {
            "easy1_title": "변압기 탭 위치가 엉망이라 전력망 분석이 자꾸 틀렸습니다",
            "easy1_desc": "중압과 저압 배전 시스템을 분석할 때는 변압기의 탭 위치가 아주 중요한데요, 실제 한전 같은 전력회사 데이터베이스에는 이 위치가 빠져 있거나 오래되거나 틀린 경우가 많았거든요. 이러다 보니 배전 시스템 상태를 추정할 때 정확도가 뚝 떨어지고, 뒤이어 하는 모니터링이나 제어 기능까지 믿음이 안 가게 된다는 겁니다. 결국 기본 데이터가 안 맞으니 전체 전력망 분석이 흔들렸던 셈이에요.",
            "easy2_title": "변압기 탭을 상태 벡터에 같이 넣어 풀고 전압 오차를 줄였습니다",
            "easy2_desc": "그래서 연구진은 상태 벡터 확장 방식을 써서 현실적인 불평형 배전망에서 쓸 수 있는 탭 추정 방법을 제안했는데요, 변압기 탭을 연속형 변수로 취급해 전체 네트워크 상태와 한꺼번에 추정하게 만들었다는 거예요. 이산형 방식도 함께 만들어 호주 배전망 데이터로 비교해 봤더니, 연속형은 스마트미터 데이터가 있을 때 계산량이 적고 노이즈에도 강하면서 정확도가 높게 나왔고요, 이산형은 계산이 훨씬 많이 들지만 대부분 상황에서 가장 높은 정확도를 보였다고 합니다. 이렇게 탭 위치를 바로잡았더니 전압 크기 추정 오차가 크게 줄어들고 전압 제한 위반을 잡아내는 신뢰도가 높아지는 장점이 있는데, 대신 계산 비용이 커진다는 점도 같이 따라온다는 겁니다.",
            "topic": "실제 배전망에서 빠져 있거나 틀린 변압기 탭 위치를 정확히 추정하고 전압 분석 정확도를 높이기 위한 확장 가능한 상태 추정 방법론이에요.",
            "one_line": "상태 벡터 확장으로 변압기 탭 위치를 추정하는 방법을 제안했어요.",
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
          "authors": "Senne Stieners, Mohamed Numair, Marta Vanin",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.06052"
        },
        {
          "canon_id": "2612.04612",
          "title": "Reactive-priority current limiting for LVRT of synchronverters",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04612"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 8.0,
          "score_why": "전공 +3 · 키워드 2개(voltage, grid-forming) → +4 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [
            "voltage",
            "grid-forming"
          ],
          "ai": {
            "easy1_title": "전압이 뚝 떨어질 때 인버터가 고장 나지 않게 버티는 게 중요해요",
            "easy1_desc": "가상 동기 발전기(VSM)는 전력망을 안정적으로 만드는 역할을 하는데요, 전력망 연결 지점의 전압이 갑자기 낮아지는 전압 강하 상황이 오면 인버터에 과도한 전류가 흐를 위험이 커집니다. 이때 전력망 규정은 전압을 다시 올릴 수 있게 무효 전류를 공급하면서 버티는 저전압 사고 통과(LVRT) 기능을 요구하거든요. 그런데 기존 방식으로는 이 전류를 제한하기가 까다롭다는 문제가 있었던 겁니다.",
            "easy2_title": "복잡한 위상 추적 없이도 전류를 똑똑하게 제어하는 방법을 찾았어요",
            "easy2_desc": "연구진은 위상 고정 루프(PLL)나 전압 정렬 좌표계 같은 복잡한 장치 없이도 전류를 제한하는 새로운 방식을 제안했는데요, 측정된 전압 벡터를 기준으로 전류를 유효 성분과 무효 성분으로 바로 나누는 방식이에요. 전압이 낮아지면 유효 전류를 줄이고 무효 전류를 우선적으로 공급하도록 설계해서, 사고가 나도 전류가 한계치를 넘지 않게 막아줍니다. 쉽게 말하면, 사고 상황에 맞춰 전류의 우선순위를 자동으로 조정해 시스템을 보호하는 셈이에요.",
            "topic": "전력망 사고 시 인버터의 과전류를 방지하고 안정적인 무효 전류 공급을 가능하게 하는 새로운 전류 제한 기법에 관한 연구예요.",
            "one_line": "전압 강하 시 인버터 전류를 제한하는 새로운 제어 기법을 개발했어요.",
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
          "authors": "Alan Valadez, George Weiss",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04612"
        },
        {
          "canon_id": "2612.04604",
          "title": "Flywheel Energy Storage for Marine Propulsion: A Simulation-Based Comparison of Electromechanical and Electrical Integration",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04604"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 8.0,
          "score_why": "전공 +3 · 키워드 2개(voltage, energy storage) → +4 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [
            "voltage",
            "energy storage"
          ],
          "ai": {
            "easy1_title": "파도가 거칠어질 때 배가 겪는 갑작스러운 부하 변동",
            "easy1_desc": "배가 바다를 항해하다 보면 갑자기 파도가 변해서 추진 시스템에 큰 부하가 걸리는데요, 그렇게 되면 속도가 순간적으로 변하거나 전압이 뚝 떨어지는 문제가 생기거든요. 연구진은 방전 속도가 아주 빠르고 수명이 긴 플라이휠 에너지 저장 시스템(FESS)을 이 문제의 해결책으로 들여와 살펴봤다는 거예요. 쉽게 말하면, 바다 위에서 배가 중심을 잃고 흔들릴 때 순간적인 충격을 어떻게 버텨낼까 하는 고민에서 출발한 셈이에요.",
            "easy2_title": "두 가지 방식으로 연결해 보고 성능을 시뮬레이션으로 비교했다",
            "easy2_desc": "그래서 연구진은 플라이휠을 추진 시스템에 붙이는 방법으로 축 쪽의 토크를 받쳐주는 전기기계식(EM) 통합과 직류 버스 전력을 받쳐주는 순수 전기식(EL) 통합, 이 두 가지를 MATLAB/Simulink 모델로 만들어서 30%, 60%, 100% 토크 부하와 과부하 조건에서 직접 굴려봤는데요. 해봤더니 전기기계식이 속도 떨어짐을 덜 겪는다는 장점이 있지만, 과부하 조건에서는 메인 소스의 전류가 더 높아진다는 점도 같이 나타났다는 겁니다. 결국 어떤 상황이냐에 따라 두 방식의 장단점이 갈린다는 말이에요.",
            "topic": "선박 추진 시스템에서 플라이휠 에너지 저장 장치를 연결하는 두 가지 방식인 전기기계식과 순수 전기식의 성능을 시뮬레이션으로 비교했어요.",
            "one_line": "플라이휠 저장 장치 연결 방식 두 가지의 성능을 시뮬레이션으로 비교했어요.",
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
          "authors": "Zonghao Yan, Ningwei Bai, Hanbo Ma, Bo Liu, Yi Dong, Zilin Wang, Yiqiao Xu, Qichen Yin, Zhuang Jiang, Zezhi Tang",
          "categories": [
            "eess.SY",
            "cs.RO",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04604"
        },
        {
          "canon_id": "2612.06322",
          "title": "Agentic Geometric Perception",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.06322",
            "arxiv": "https://arxiv.org/abs/2612.06322"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 65,
          "score": 7.5,
          "score_why": "추천 65 → +6.5 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 방식은 예상 못한 상황에 부딪히면 멈춰 섰습니다",
            "easy1_desc": "기존의 3차원 구조와 움직임을 찾는 기하학적 인식 기술들은 미리 정해진 순서대로만 작동해 왔는데요, 그러다 보니 예상치 못한 입력이 들어오거나 중간에 실수가 생겼을 때 바로잡지 못하는 한계가 있었습니다. 뭔 소리냐면, 상황에 맞춰 도구를 바꿔 쓰지 못하고 굳어 있었다는 말이에요. 결국 복잡하고 다양한 영상 속에서 정확도를 높이는 데 걸림돌이 됐다는 겁니다.",
            "easy2_title": "에이전트가 직접 프로그램을 짜서 문제를 해결하게 만들었습니다",
            "easy2_desc": "그래서 연구진은 AI 에이전트가 테스트 시점에 직접 추론 과정을 찾아내도록 하는 에이전틱 기하학적 인식 방식을 도입했는데요, 기존 방법들을 도구처럼 쓰면서 각 영상에 꼭 맞는 프로그램을 스스로 짜고 실행하는 방식이에요. 그 결과 카메라와 물체 자세 추정, 점 추적, 뷰 합성까지 12가지 작업 중 15개 벤치마크 환경에서 가장 센 기존 방식보다 더 뛰어난 성능을 보였다고 밝혔습니다. 정확도가 최대 5.8배까지 높아졌다는 장점이 있는데, 대신 에이전트가 만들어낸 프로그램에 의존해야 한다는 점도 함께 나타난다는 겁니다.",
            "topic": "AI 에이전트가 스스로 도구를 조합하고 프로그램을 짜서 3차원 기하학적 인식 성능을 크게 높인 새로운 방식에 관한 연구예요.",
            "one_line": "에이전트가 프로그램을 직접 짜서 기하학적 인식 성능을 높였어요.",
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
          "authors": "Seokju Cho, Chan Hee Song, Abhishek Badki, Hang Su, Bowen Wen, Ryo Hachiuma, Byung-Kwan Lee, Siyi Chen, Valts Blukis, Chiao-An Yang, Sifei Liu, Stan Birchfield, Jan Kautz, Seungryong Kim, Yu-Chiang Frank Wang, Min-Hung Chen",
          "categories": [],
          "comments": 2,
          "pdf": "https://arxiv.org/pdf/2612.06322"
        },
        {
          "canon_id": "2612.05641",
          "title": "Dynamic Reconfiguration in Low-Voltage Distribution Networks: Phase Balancing at Customer Level",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05641"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 6.0,
          "score_why": "전공 +3 · 키워드 1개(voltage) → +2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [
            "voltage"
          ],
          "ai": {
            "easy1_title": "태양광과 전기차가 늘면서 배전망에 불균형이 생겼습니다",
            "easy1_desc": "저전압 배전망은 원래 한 방향으로만 전기가 흐르게 설계되어 있었는데요, 지붕 위 태양광이나 전기차, 열펌프 같은 단상 설비가 갑자기 늘어나면서 선로에 불균형이 생기고 전압에도 문제가 생겼다고 해요. 연구진은 단상 고객들의 위상 균형을 동적으로 조절하면 수용력을 얼마나 높이고 전력망 보강을 얼마나 미룰 수 있는지 물어봤는데요, 유럽의 배전망 운영사들을 조사해 보니 전압 문제가 가장 흔한 전력 품질 고민으로 꼽혔다는 겁니다. 결국 몰라서 겪는 문제라기보다는 구조적인 변화를 따라가지 못해 생기는 일이라는 말이에요.",
            "easy2_title": "고객 단위 위상 균형을 조절해서 수용력을 높여 봤습니다",
            "easy2_desc": "그래서 연구진은 변전소의 중성선 전류를 줄이는 최적화 문제를 풀어서 고객 단위의 동적 위상 균형 조절 방식을 제안했는데요, 약간의 스위칭 장치만으로도 태양광 수용력이 눈에 띄게 커지고 특정 고객이나 위상에 덜 의존하게 된다고 해요. 전기차의 경우에는 전체 부하 때문에 이득이 일찍 포화되기는 하지만, 부분적인 케이블 보강과 견줄 만한 효과를 낸다는 장점이 있거든요. 쉽게 말하면, 적은 비용으로 숨겨진 수용력을 이끌어내서 전력망 보강을 미루거나 피할 수 있는 방법이라는 겁니다.",
            "topic": "단상 설비가 늘어난 저전압 배전망에서 동적 위상 균형 조절이 수용력과 전력망 보강에 미치는 효과를 확률적 평가와 최적화로 따져본 연구예요.",
            "one_line": "저전압 배전망에서 동적 위상 균형 조절로 수용력을 높이고 전력망 보강을 미루는 방법을 분석함",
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
            "format": [
              "one_line 51자"
            ],
            "flags": [],
            "tag": "전력망·계통",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "R\\'emy Cleenwerck",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05641"
        },
        {
          "canon_id": "2612.05539",
          "title": "Analysis and Characterization of the Energy Consumption in an Electric Bus Fleet",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05539"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 6.0,
          "score_why": "전공 +3 · 키워드 1개(battery) → +2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [
            "battery"
          ],
          "ai": {
            "easy1_title": "함부르크 전기버스 101대의 전력 소모를 유형과 날씨별로 뜯어봤습니다",
            "easy1_desc": "연구진은 햄버거 호흐반(Hamburger Hochbahn AG)이 운행하는 배터리 전기버스 101대를 가지고 버스 종류와 바깥 온도, 계절, 날씨에 따라 전기를 얼마나 쓰는지 분석해 봤는데요. 분석한 결과와 프로파일 데이터는 공개 데이터로 풀었다고 해요. 전력 소모가 가장 적은 온도는 20도에서 22도 사이라고 하는데요. 이 기준 조건에서 굴절되지 않은 일반 버스는 평균 0.92 kWh/km를 쓰고, 굴절 버스는 약 1.27 kWh/km를 쓴다는 걸 확인했다는 겁니다.",
            "easy2_title": "온도가 내려가거나 올라갈 때 난방과 에어컨이 전기를 얼마나 더 먹는지 확인했어요",
            "easy2_desc": "그래서 온도가 20도를 넘거나 내려갈 때 전기가 어떻게 달라지는지 살펴봤는데요. 30도일 때는 에어컨 때문에 일반 버스는 약 20%, 굴절 버스는 약 35% 더 늘어나고, 0도일 때 하이브리드 난방은 6에서 29% 늘어나는 반면 전기 전용 난방은 70에서 94%까지 더 쓴다는 걸 밝혀냈어요. 비가 오면 최대 10%까지 조금 늘어나는 반면 눈이 올 때는 5% 아래라서 뚜렷한 결론을 내리기 어렵다는 단점도 있는데요, 장점은 이런 실측 데이터를 통해 차종과 날씨에 따른 소모 패턴을 명확히 알게 됐다는 겁니다. 쉽게 말하면 온도와 날씨가 전기버스 소모량에 미치는 영향을 구체적인 숫자로 파악한 셈이에요.",
            "topic": "햄버거 호흐반의 전기버스 101대를 대상으로 버스 종류, 온도, 날씨가 전력 소비에 미치는 영향을 분석한 연구예요.",
            "one_line": "전기버스 101대의 운행 데이터로 날씨와 온도별 전력 소비량을 분석했어요.",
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
            "evidence_by_symbols": 3,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "발전·재생에너지",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Sammy Jablonski, Benedikt Tepe, Yuqing Zhao, Andreas Jossen",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05539"
        },
        {
          "canon_id": "2612.04603",
          "title": "GridKit: Practical Modeling of Large Power Systems for Adaptive Time Step Integration",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04603"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 6.0,
          "score_why": "전공 +3 · 키워드 1개(frequency) → +2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [
            "frequency"
          ],
          "ai": {
            "easy1_title": "변환기 기반 제어 장치 때문에 전력망 시뮬레이션이 복잡해졌는데요",
            "easy1_desc": "인버터 기반 제어가 늘어나면서 전력망이 복잡해져서 넓은 주파수 대역의 동역학을 살펴봐야 하는데요. 문제는 기존의 고정 시간 간격 통합 방식으로는 이 다양한 변화를 따라가기가 까다롭다는 거예요. 쉽게 말하면, 전력망이 커질수록 계산해야 할 양이 너무 많아져서 기존 방식으로는 시간이 훨씬 오래 걸린다는 말이에요.",
            "easy2_title": "적응형 시간 간격 모델을 써서 계산 속도를 크게 높여 봤습니다",
            "easy2_desc": "그래서 연구진은 SUNDIALS 고성능 컴퓨팅 라이브러리의 IDA 같은 기성 수치 적분기를 써서 대규모 전력망의 페이저 동역학 시뮬레이션을 빠르게 만들 수 있음을 보여줬는데요. 부드러운 페이저 동역학 모델을 통해 연속 비선형 수치 적분기와 호환되는 실용적이고 확장 가능한 적응형 시간 간격 시뮬레이션 방식을 개발했다는 거예요. 합성 테스트 케이스에서 검증해 보니 기존 상용 도구보다 훨씬 뛰어난 성능 향상을 보여줬다는 장점이 있는데, 대신 모델이 복잡해져서 세팅 과정이 까다로워질 수 있다는 점도 같이 따라온다는 겁니다.",
            "topic": "대규모 전력망의 과도현상 시뮬레이션을 더 빠르고 효율적으로 수행하기 위해 적응형 시간 간격 페이저 동역학 모델링 방식을 개발하고 그 성능을 검증한 연구예요.",
            "one_line": "적응형 시간 간격 모델을 써서 대규모 전력망 시뮬레이션 속도를 높였어요.",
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
          "authors": "Luke Lowery, Bart Szymanowski, Jongoh Baek, Nicholson Koukpaizan, Kaleb Brunhoeber, Philip Fackler, Adam Birchfield, Slaven Peles",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04603"
        },
        {
          "canon_id": "2612.05524",
          "title": "AnyFlow 2.0: Large-Scale Video Diffusion Distillation with Distributional Trajectory Regression",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.05524",
            "arxiv": "https://arxiv.org/abs/2612.05524"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 38,
          "score": 4.8,
          "score_why": "추천 38 → +3.8 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 방식은 다양성이 줄어드는 문제가 있었는데요",
            "easy1_desc": "연구진이 소수 단계 확산 모델(diffusion model)을 다듬는 기존의 합동 증류(joint distillation) 방식들을 살펴봤더니, 궤적과 분포 감독을 서로 다른 상태에 적용하면서 생성 결과물의 다양성이 줄어드는 약점이 있었다고 해요. 뭔 소리냐면, 큰 변화 구간 안에서 안내가 부족했던 탓에 교사 모델(teacher model)의 역동성을 온전히 지키지 못했다는 말이에요. 쉽게 말하면, 성능을 줄이는 과정에서 모델이 낼 수 있는 다채로운 표현력이 깎여 나갔던 셈이라는 겁니다.",
            "easy2_title": "분포 궤적 회귀를 도입해 안정적인 생성을 이뤄냈습니다",
            "easy2_desc": "그래서 연구진은 동일한 정책 안의 학생 상태에 궤적과 분포 감독을 함께 적용하는 분포 궤적 회귀(DTR) 기반의 애니플로우 2.0(AnyFlow 2.0) 프레임워크를 내놨는데요, 궤적 안의 중간 상태마다 두 감독을 동시에 걸어 학생과 교사의 상태 분포 차이를 좁혔다는 거에요. 그 덕분에 더 정확한 교사 모델의 속도 피드백을 받아 순수 속도 회귀보다 안정적인 생성이 가능해진 장점이 있는데, 대신 모델 구조와 학습 과정이 한층 복잡해진다는 점도 같이 따라온다는 겁니다.",
            "topic": "애니플로우 2.0은 분포 궤적 회귀를 써서 적은 단계의 확산 모델에서 다양성을 유지하고 안정적인 생성을 이뤄낸다는 내용이에요.",
            "one_line": "분포 궤적 회귀로 소수 단계 확산 모델을 증류함",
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
          "authors": "Yuchao Gu, Guian Fang, Yiren Song, Junyi Wu, Lan Chen, Jingyu Xin, Yuxin Jiang, Guanqi Zhan, Liming Lu, Junyu Chen, Wenhang Ge, Qi Mao, Yixuan Ye, Dongyue Lu, Junchao Huang, Mike Zheng Shou, Song Han, Han Cai",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.05524"
        },
        {
          "canon_id": "2612.05163",
          "title": "From Visual Questions to Execution: Learning Embodied Agents via Evidence-Grounded Agentic Post-Training",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.05163",
            "arxiv": "https://arxiv.org/abs/2612.05163"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 38,
          "score": 4.8,
          "score_why": "추천 38 → +3.8 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "시각적 증거를 어떻게 써야 할지 몰라 헤맸다는 겁니다",
            "easy1_desc": "체화된 에이전트(Embodied agents)가 변하는 환경에서 제대로 움직이려면 눈앞의 시각적 증거를 찾아내고 이해해야 하는데요, 문제는 도구를 언제 불러야 하고 결과를 어떻게 합쳐야 할지 배우기 쉽지 않다는 거예요. 연구진은 기존 방식이 도구 호출 시점이나 실행 피드백에 대응하는 능력이 부족했다고 보고 있는데요, 결국 도구를 쥐여줘도 제대로 쓰지 못하는 상태였다는 말이에요. 쉽게 말하면, 눈과 손은 있는데 머리에서 조율하는 법을 몰랐던 셈이라는 겁니다.",
            "easy2_title": "파이썬 작업 공간을 달아 코드로 도구를 굴리게 만들었습니다",
            "easy2_desc": "그래서 연구진은 시각적 추론과 환경 상호작용을 파이썬 코드로 엮어내는 에비파일럿(EviPilot)이라는 시각-언어 모델(VLM)을 내놨는데요, 모델이 직접 코드를 짜서 도구를 쓰고 결과를 계산하며 중간 결과까지 재사용하게 만든 거예요. 학습할 때는 콜드스타트 지도 미세조정(cold-start supervised fine-tuning)과 정답 보상을 받는 에이전트 강화학습(agentic reinforcement learning)을 같이 썼다는 겁니다. 훈련 중에 시뮬레이터를 돌리지 않고도 VIGIL과 에보디드벤치(EmbodiedBench)로 전이가 된다는 장점이 있는데, 대신 시각 입력 자체는 고정된 채 추론만 상호작용 방식으로 바뀐다는 한계도 같이 따라온다는 거예요.",
            "topic": "시각적 질문 해결 능력을 학습해 체화된 실행 능력을 높이는 에비파일럿(EviPilot)을 개발하고 평가한 이야기예요.",
            "one_line": "코드를 쓰는 에비파일럿으로 체화된 에이전트의 시각적 증거 활용 능력을 학습했어요.",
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
          "authors": "Zhe Hu, Rui Jiang, Ying Chen, Zhifeng Gu, Chunyu Sun, Weizhen Li, Lei Yi, Wenwei Zhang, Jing Li, Yixiao Ge",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.05163"
        },
        {
          "canon_id": "2612.06244",
          "title": "How and Why to Train Your Control Barrier-Value Function",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.06244"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "안전 장치를 쓰면 오히려 위험해지는 딜레마가 있었어요",
            "easy1_desc": "로봇이나 시스템의 안전을 지키려고 학습된 제어 장벽 함수(CBF)를 쓰면, 계산 과정에서 오류가 생겨 안전 필터가 작동하지 않는 문제가 발생하곤 합니다. 이를 해결하려고 여유 공간을 두는 방식을 쓰기도 하는데, 그러면 시스템이 안전 구역을 벗어나 장애물 쪽으로 슬금슬금 다가가는 단점이 생기거든요. 특히 강화 학습과 도달 가능성 분석을 합친 기존 방식들은 안전 구역 밖에서 시스템을 다시 되돌릴 보장이 없다는 게 큰 약점이라는 말이에요.",
            "easy2_title": "제어 장벽 가치 함수를 써서 안전과 성능을 다 잡았어요",
            "easy2_desc": "연구진은 기존의 한계를 넘기 위해 제어 장벽 가치 함수(CBVF)라는 새로운 방식을 강화 학습으로 배워 봤는데요, 이 방식은 시스템이 위험해져도 다시 안전한 곳으로 돌아오는 능력이 뛰어나서 앞서 말한 딜레마를 완화해 줍니다. 벨만 방정식이 수렴하지 않는 문제를 피하려고 유한한 시간 동안만 학습하는 방식을 썼고, 나중에 이를 시간과 상관없는 고정된 필터로 바꿔서 사용했어요. 결과적으로 장애물 주변에 얼마나 여유를 둬야 안전한지 수학적으로 증명했고, 복잡한 시스템에서도 기존 방식보다 더 나은 성능을 보여줬다는 겁니다.",
            "topic": "강화 학습을 활용해 제어 장벽 가치 함수(CBVF)를 학습함으로써 안전 필터의 성능과 안정성을 높이는 연구예요.",
            "one_line": "강화 학습으로 제어 장벽 가치 함수를 학습해 안전 필터의 성능을 개선했어요.",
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
          "authors": "Manuel Hess, Matthew Kim, Dylan Hirsch, Azra Begzadic, Jorge Cortes, Soeren Hohmann, Sylvia Herbert",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.06244"
        },
        {
          "canon_id": "2612.06214",
          "title": "Learning-based predictive control of the cooling system of a large business center",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.06214"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "대형 상업 빌딩의 냉방 시스템을 물리 법칙만으로 모델링하기가 너무 까다로웠다는 건데요",
            "easy1_desc": "연구진은 복잡한 배관 네트워크와 사용자 수요 같은 요소들 때문에 물리적으로 식을 세우기 어렵다는 점에 주목했어요. 그래서 데이터 기반의 학습 방식을 쓰는 모델 예측 제어, 줄여서 MPC 방식을 제안했는데요. 고수준의 사전 정보만 있으면 돼서 다른 시스템에도 쉽게 가져다 쓸 수 있다는 장점이 있거든요. 쉽게 말하면, 복잡한 물리 계산 대신 데이터로 냉방 시스템을 제어하는 길을 찾았다는 셈이에요.",
            "easy2_title": "LSTM 신경망을 골라 예측 성능을 높이고 냉각 유닛 제어까지 해냈다는 건데요",
            "easy2_desc": "연구진은 여러 신경망 모델을 비교해 본 끝에 검증 데이터셋에서 가장 뛰어난 성능을 보인 LSTM 모델을 골랐어요. 그리고 켜고 끄는 방식의 이진 제어 입력과 모델의 비선형성을 다루기 위해 출력 피드백 MPC 체계를 설계했는데요. 이렇게 만든 제어 알고리즘을 회색 상자 모델로 테스트해 봤더니, 기존 제어기보다 눈에 띄게 좋아질 가능성을 보여주었다고 해요. 대신 비선형성과 이진 제어 입력을 함께 다뤄야 한다는 복잡함도 함께 따른다는 겁니다.",
            "topic": "대형 상업 빌딩의 냉방 시스템을 제어하기 위해 학습 기반 모델 예측 제어 알고리즘을 설계하고 시험한 내용이에요.",
            "one_line": "대형 빌딩 냉방 시스템을 제어하는 학습 기반 알고리즘을 설계했어요.",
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
            "format": [
              "easy1_title 한 줄 아님/너무 김(47자)"
            ],
            "flags": [],
            "tag": "전력망·계통",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Enrico Terzi, Tommaso Bonetti, Danilo Saccani, Marcello Farina, Lorenzo Fagiano, Riccardo Scattolini",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.06214"
        },
        {
          "canon_id": "2612.05903",
          "title": "Minimum-Fuel Spacecraft Trajectory Design Considering Control Allocation with a Constrained Pointing Profile",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05903"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 방식대로 궤도를 짜면 연료가 더 들거나 방향이 안 맞는 문제가 있더라",
            "easy1_desc": "연구진은 우주선이 특정 방향을 바라보며 최소한의 연료만 쓰도록 궤도를 설계할 때, 추진기와 반응바퀴 배치를 함께 고려해야 한다고 봤는데요. 전통적인 방식은 궤도를 먼저 구한 뒤에 나중에 제어 명령을 맞추다 보니, 실제로는 연료가 더 많이 들거나 자세 제약 때문에 필요한 추력이 모자라는 일이 생긴다는 거예요. 뭔 소리냐면, 처음 계산했던 연료 양과 실제로 쓰는 양이 달라져서 목표 지점에 정확히 도달하기 어렵다는 말입니다.",
            "easy2_title": "제어 과정을 한 번에 넣거나 바깥에서 다듬는 두 가지 방식을 제안했습니다",
            "easy2_desc": "그래서 연구진은 이 문제를 풀기 위해 두 가지 접근법을 내놓았는데요. 첫 번째는 바깥에서 반복해서 최대 추력을 다듬는 방식이고, 두 번째는 제어와 제약 조건을 최적화 과정에 아예 직접 집어넣는 방식이라는 겁니다. 첫 번째 방식은 계산이 빠르고 위치 오차가 조금 남는 대신 연료를 더 쓴다는 단점이 있는데, 두 번째 방식은 계산이 오래 걸려도 위치 오차가 없고 연료를 덜 쓴다는 장점이 있어요.",
            "topic": "우주선의 방향 제약과 추진기 배치를 고려해 연료를 아끼는 궤도 최적화 설계 방법 두 가지를 제안하는 연구예요.",
            "one_line": "우주선 궤도 설계 시 연료를 최소화하는 두 가지 제어 방법을 제안했어요.",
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
          "authors": "Dustin Sims, Artur Wolek",
          "categories": [
            "eess.SY",
            "cs.SY",
            "math.OC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05903"
        },
        {
          "canon_id": "2612.05831",
          "title": "A Network-Based Analysis of Rotating Savings and Credit Associations",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05831"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "여러 모임이 얽힌 현실을 놓치고 있었다",
            "easy1_desc": "세계 곳곳의 비공식 금융 협력인 순번계 모임(ROSCA)을 수학적으로 살펴보려 했는데요, 지금까지는 주로 똑같은 사람들이 모인 단 하나의 모임만 다루다 보니 여러 모임이 얽혀 있는 복잡한 현실을 잘 보지 못했다는 겁니다. 뭔 소리냐면, 사람들이 저마다 다른 금융 목표를 가지고 여러 모임에 동시에 영향을 주고받는 상황을 놓치고 있었다는 말이에요. 쉽게 말하면, 실제 세상의 복잡한 모습을 모형에 담아내지 못했다는 셈입니다.",
            "easy2_title": "모임 네트워크를 만들어 규제 효과를 따져봤다",
            "easy2_desc": "그래서 연구진은 사람과 모임을 그물망처럼 엮은 네트워크 모형을 만들어 사람들이 어떻게 모임을 고르고 스스로 조직되는지 살펴봤는데요, 모임 크기를 제한하면 가장 취약한 사람들이 오히려 더 불리해질 수 있고 가입 기회가 찾아오는 순서가 전체 결과에 큰 영향을 준다는 걸 알아냈습니다. 콜롬비아 실제 설문조사 데이터로도 이 분석을 뒷받침했는데요, 개인의 이익을 좇는 행동만으로도 이 모임들이 널리 퍼져나갈 수 있음을 보여준다는 겁니다.",
            "topic": "네트워크 모형을 바탕으로 비공식 금융 협력인 순번계 모임(ROSCA)의 작동 방식을 분석하고 규제나 정책이 미치는 영향을 살핀 연구예요.",
            "one_line": "네트워크 모형으로 순번계 모임의 작동 방식을 분석하고 규제 효과를 따져봄",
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
          "authors": "Vicente Vargas-Panesso, Nicanor Quijano, Monica Tatiana Perdomo, Jes\\'us Mar\\'ia Godoy, Luis Felipe Giraldo",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05831"
        },
        {
          "canon_id": "2612.05793",
          "title": "An Open-Source CMOS ASIC for I/Q Based Electrode-Skin Impedance Mismatch Extraction",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05793"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "입고 나면 움직일 때마다 잡음이 껴서 골치였어요",
            "easy1_desc": "웨어러블 생체 신호를 쓸 때 전극과 피부 사이의 저항이 몸을 움직일 때마다 달라져서, 이게 진짜 생체 신호랑 겹쳐 버리는 문제가 있었는데요. 연구진은 이 잡음을 제대로 골라내기 위해서 일일이 신호를 깎아내는 방식을 써 봤다는 거예요. 뭔 소리냐면, 몸에서 나는 신호랑 겹쳐서 헷갈리게 만드는 가짜 신호를 먼저 잡아내야 진짜만 건질 수 있다는 말이에요. 쉽게 말하면, 귀에 거슬리는 잡음의 정체를 먼저 정확히 알아내야 제대로 된 신호만 남길 수 있는 셈이라는 겁니다.",
            "easy2_title": "반도체 칩을 직접 만들어서 계속 상태를 재 봤어요",
            "easy2_desc": "그래서 연구진은 오픈소스 공정인 SkyWater 130 nm CMOS 공정을 써서 칩을 직접 설계하고 시뮬레이션까지 돌려봤는데요. 그 결과 100 dB DC 이득과 500 mW의 전력 소비 같은 구체적인 성능이 나왔다는 거예요. 칩 하나로 계속 저항 변화를 알아낼 수 있다는 장점이 있는데, 대신 두 가지 서로 다른 공정을 각각 따로 신청해서 제작해야 한다는 번거로움도 같이 따른다는 겁니다. 결국 이 저렴하고 낮은 전력으로 돌아가는 아날로그 회로가 웨어러블 장치에서 잡음을 걸러낼 기준 신호를 확실하게 만들어 줄 것으로 보인다는 말이에요.",
            "topic": "웨어러블 생체 신호 측정에서 움직임 때문에 생기는 잡음을 없애기 위해, 전극과 피부 사이의 저항 차이를 계속 뽑아내는 아날로그 집적 회로를 설계한 연구예요.",
            "one_line": "전극 피부 저항 차이를 뽑아내는 아날로그 집적 회로를 설계했어요.",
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
            "flags": [
              "예측 의심: 결국 이 저렴하고 낮은 전력으로 돌아가는 아날로그 회로가 웨어러블 장치에서 잡음을 걸러낼 기준 신호를 확실하"
            ],
            "tag": "반도체·하드웨어",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Imasha Nethmal, Lohan Atapattu, Erandee Jayathilaka, Sajitha Madugalle, Avishka Herath, Kithmin Wickremasinghe, Simon L. Kappel, Nilan Udayanga, Chamira U. S. Edussooriya",
          "categories": [
            "eess.SY",
            "cs.SY",
            "eess.SP"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05793"
        },
        {
          "canon_id": "2612.05771",
          "title": "Throughput Optimization for Multi-UAV-Assisted Offshore Internet of Things: A Hypergraph Approach",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05771"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "바다 위 장치가 너무 많아져서 통신이 끊기기 일쑤였거든요",
            "easy1_desc": "해양 응용 프로그램이 빠르게 늘어나면서 해상 기기(Maritime Devices, MDs)도 엄청나게 많아졌는데요, 기존의 해안 기반 통신망은 거리가 멀고 과부하가 걸려서 제대로 버티지 못한다는 한계가 있었어요. 그래서 연구진은 여러 대의 무인항공기(UAV)를 중계기로 써서 통신 범위를 넓히는 방법을 살펴봤다는 겁니다. 결국 통신 용량을 최대로 끌어올려야 한다는 게 문제였던 셈이에요.",
            "easy2_title": "무인항공기와 하이퍼그래프 매칭을 썼더니 전송량이 크게 늘었답니다",
            "easy2_desc": "연구진은 여러 대의 무인항공기(UAV)가 도와주는 해상 사물인터넷(mUAV-OIoT) 환경에서 채널 할당과 리더 기기(Leader MD, LMD) 선정 같은 요소들을 함께 최적화하는 문제를 풀었는데요, 구체적으로는 하이퍼그래프 기반 2단계 매칭(HTSM) 알고리즘을 제안해 리더 기기를 뽑았다는 거예요. 그다음에 쿤-멍크레스(Kuhn-Munkres) 알고리즘과 가중 3차원 하이퍼그래프 매칭 알고리즘을 써서 연결과 채널을 다듬었더니, 기존 알고리즘보다 처리량(Throughput)이 훨씬 잘 나온다는 사실을 확인했다고 합니다. 쉽게 말하면, 복잡한 해상 통신 구조를 체계적으로 묶어서 성능을 끌어올렸다는 말이에요.",
            "topic": "여러 대의 무인항공기(UAV)를 활용하는 해상 사물인터넷 환경에서 통신 처리량을 최적화하기 위해 하이퍼그래프 기반 알고리즘을 제안하고 그 성능을 확인한 연구예요.",
            "one_line": "무인항공기 해상 통신 처리량을 높일 하이퍼그래프 알고리즘을 제안했어요.",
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
            "bad_numbers": [
              "3"
            ],
            "format": [],
            "flags": [],
            "tag": "전력망·계통",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Shuang Qi, Bin Lin, Xu Hu, Chaoyue Zhang, Luyao Zheng, Liping Qian, Yuan Wu",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05771"
        },
        {
          "canon_id": "2612.05510",
          "title": "Unified Open-Source Framework for Macroscopic Traffic Flow Modelling on Highway Networks",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05510"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "고속도로 정체가 심각한데 통일된 비교 도구가 부족했어요",
            "easy1_desc": "고속도로 정체는 시간과 안전, 환경 면에서 큰 손실을 내서 정확한 수학적 모델링이 꼭 필요한데요, 기존에는 대규모 교통 분석에 거시적 흐름 모델(macroscopic flow models)을 많이 썼다는 겁니다. 그런데 여러 모델을 같은 조건에서 체계적으로 비교할 수 있는 오픈소스 구현은 여전히 부족한 상황이었어요. 쉽게 말하면, 다양한 모델을 한눈에 비교할 공평한 도구가 없었다는 말이에요.",
            "easy2_title": "파이썬 라이브러리를 만들어 여러 교통 모델을 한 번에 쓰게 했어요",
            "easy2_desc": "그래서 연구진은 교통 흐름 모델을 다루는 파이썬 라이브러리인 traffic-flow-models를 개발해 공개했는데요, 셀 전송 모델(Cell Transmission Model, 이하 CTM)과 메타넷(METANET) 모델을 하나의 네트워크 구조로 구현하고 수요 정의와 보정 인터페이스도 맞췄다는 거예요. 게다가 알리네아(ALINEA)와 메타라인(METALINE) 같은 제어 방식도 함께 제공한다는 장점이 있는데, 대신 오픈소스 환경에 맞춰 사용자가 직접 설정을 다뤄야 한다는 점도 같이 따라온다는 겁니다.",
            "topic": "고속도로 교통 흐름을 거시적으로 모델링하고 제어할 수 있는 통합 오픈소스 파이썬 라이브러리의 개발에 대한 내용이에요.",
            "one_line": "교통 흐름 모델을 통합 비교하는 파이썬 라이브러리를 개발했어요.",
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
          "authors": "Julius Schlapbach, Michail A. Makridis, Anastasios Kouvelas",
          "categories": [
            "eess.SY",
            "cs.MS",
            "cs.SY",
            "physics.soc-ph"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05510"
        },
        {
          "canon_id": "2612.05312",
          "title": "Real-Time Pareto Strategy Synthesis for Single-Pursuer Multi-Evader Target Guarding Under Asymmetric Information",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05312"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "술래는 다 보는데 도망자들은 서로 몰랐을 때 어떤 문제가 생기나",
            "easy1_desc": "연구진은 한 명의 술래가 여러 명의 도망자로부터 고정된 목표를 지키는 게임을 살펴봤는데요, 도망자들은 서로 연락이 안 되는데 술래는 전체 상황을 다 본다는 점에 주목했어요. 그래서 도망자들은 각자 자기가 상대하는 1대1 게임의 내쉬 전략(Nash strategy)대로 움직이는데, 술래는 미리 잡을 순서를 정하지 않은 채 여러 위협을 동시에 막아야 하는 상황이었다는 말이에요. 쉽게 말하면, 정보의 차이가 나는 상황에서 술래가 불리한 조건을 안고 시작하는 셈이라는 겁니다.",
            "easy2_title": "실시간으로 위협을 따져서 목표도 지키고 다 잡아내는 전략을 만들었어요",
            "easy2_desc": "그래서 연구진은 각 도망자의 상태에 따른 위협 지수를 써서 술래의 방향 선택을 다목적 최적화 문제로 풀고 파레토 최적(Pareto-optimal) 해를 찾아냈는데요, 이를 실제 쓸 수 있게 샘플링 데이터 환경에 맞춰 실시간 전략을 제안했어요. 이 전략을 쓰면 목표의 안전과 모든 도망자의 유한 시간 내 포획을 보장한다는 장점이 있는데, 대신 목표가 술래의 지배 영역 안에 있어야 하고 포획 반경이 한 걸음 이동 거리의 두 배보다 커야 한다는 조건이 따른다는 겁니다. 게다가 임의의 도망자 방향에도 목표를 지키는 확장 전략을 만들었지만, 포획 반경이 더 커진다는 단점도 같이 있다는 거예요.",
            "topic": "비대칭 정보 환경에서 여러 도망자로부터 목표를 지키는 술래의 실시간 파레토 최적 전략을 개발하고 검증한 연구예요.",
            "one_line": "비대칭 정보 속 목표 방어 게임의 실시간 파레토 최적 전략을 개발했어요.",
            "topic_tag": "제어·로봇",
            "limit": "목표가 처음부터 술래의 지배 영역 안에 있어야 하고 포획 반경이 한 걸음 이동 거리의 두 배보다 커야 한다는 조건이 있어요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Abinash Agasti, Jitesh Mohanan, Nikhil Sobanbabu, Puduru Viswanadha Reddy, Bharath Bhikkaji",
          "categories": [
            "eess.SY",
            "cs.SY",
            "math.OC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05312"
        },
        {
          "canon_id": "2612.04944",
          "title": "Delay-Robust Tracking Control of Quadruped Robots via Adaptive Error Bounds",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04944"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "로봇이 명령을 늦게 알아듣는 게 문제였어요",
            "easy1_desc": "유니트리 고2(Unitree Go2) 같은 상용 사족보행 로봇은 속도 명령을 받으면 움직이는데, 실제 걸음걸이에서 생기는 지연 시간이나 외부 방해 요소 때문에 명령을 정확히 따라가기 어렵거든요. 기존의 제어 방식은 이런 지연을 제대로 다루지 못해서 로봇이 흔들리거나 명령에서 벗어나는 일이 생기곤 했습니다. 쉽게 말하면, 로봇이 명령을 처리하는 속도보다 외부 상황이 더 빠르게 변해서 생기는 문제라는 거예요.",
            "easy2_title": "오차 범위를 스스로 조절해서 더 정확하게 움직여요",
            "easy2_desc": "연구진은 오차 범위를 고정하지 않고 상황에 맞춰 스스로 조절하는 제어기를 새로 만들었는데요, 이렇게 하면 제어기의 반응 강도가 너무 커지지 않게 유지하면서도 지연 시간에 더 잘 버틸 수 있게 됩니다. 실제로 실험해 봤더니 기존 방식보다 흔들림은 줄고 명령을 따라가는 정확도는 훨씬 높아졌거든요. 쉽게 말하면, 로봇이 상황에 따라 유연하게 대처하면서도 0.9 m/s 속도까지는 센티미터 단위의 정밀함을 보여준다는 겁니다.",
            "topic": "사족보행 로봇의 걸음걸이 지연과 외부 방해를 극복하기 위해 오차 범위를 적응적으로 조절하는 제어기를 개발했어요.",
            "one_line": "적응형 오차 범위를 활용해 사족보행 로봇의 지연 대응 제어기를 개발했어요.",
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
          "authors": "Gerardo Flores",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04944"
        },
        {
          "canon_id": "2612.04776",
          "title": "A Fair Comparison of Sliding-Mode and Immersion-and-Invariance Observers: An Update",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04776"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 비교 실험에서는 왜 슬라이딩 모드 관측기가 안 좋다고 했나",
            "easy1_desc": "이전에 나온 비교 연구에서는 실험에서 슬라이딩 모드 관측기(Sliding-mode observer)가 실제 쓰기에 부족하다고 판단했는데요, 원인이 무엇인지 살펴봤더니 장치의 샘플링 주기에 맞춰 원래 성질을 유지하지 못하는 차분 방정식을 썼기 때문이라는 겁니다. 뭔 소리냐면, 설계할 때의 보장 내용이 실험 단계에서 제대로 이어지지 않은 상태로 비교를 했다는 말이에요. 그래서 이 연구에서는 방법론이 샘플링 주기 동안 원래 보장을 유지하도록 방정식을 다시 유도해 보기로 한 셈이에요.",
            "easy2_title": "원리를 하나로 묶어 다시 설계해 보니 무엇이 달라졌나",
            "easy2_desc": "그래서 연구진은 하나의 원리에서 두 관측기의 차분 방정식을 각각 유도했는데요, 샘플링 구간 동안 인증 함수의 연쇄 법칙에서 남는 림인더(remainder)와 브레그만 다이버전스(Bregman divergence)를 활용해 부호가 보장되도록 업데이트를 골랐다는 거예요. 이렇게 했더니 슬라이딩 모드 관측기에서는 암시적 오일러 단계(implicit Euler step)가 나와서 실험 전에 한계 계산이 가능해졌고, 게인이 신호를 곱하지 않아 덜 흔들리게 된다는 장점이 생겼다는 겁니다. 대신 계산 방식이 복잡해진다는 점도 같이 따라오지만, 기존 방식보다 이론적 보장을 더 확실하게 지키게 된다는 말이에요.",
            "topic": "슬라이딩 모드 관측기와 이머전-앤-인베어런스 관측기의 차분 방정식을 하나의 원리로 다시 유도하여 공정한 비교가 가능하도록 만든 연구예요.",
            "one_line": "두 관측기의 차분 방정식을 하나의 원리로 다시 유도했어요",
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
          "authors": "Aldo J. Munoz-Vazquez, Juan D. Sanchez-Torres",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04776"
        },
        {
          "canon_id": "2612.04647",
          "title": "Performance Analysis of a UAV Swarm Around a Quadrilateral No-Fly Zone",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04647"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "드론 무리가 비행 금지 구역 근처에서 어떻게 움직이는지 따져 봤어요",
            "easy1_desc": "사각형 모양의 비행 금지 구역(NFZ)을 타원형으로 둘러싸고 있는 무인 항공기(UAV) 무리의 위치를 확률적으로 분석해 봤는데요. 드론들이 각자 정해진 경로를 따라 배치되지만, 실제로는 위치를 유지하는 과정에서 오차가 생길 수 있거든요. 이 오차까지 고려해서 드론 무리가 비행 금지 구역을 침범할 확률이 얼마나 되는지 계산해 본 겁니다.",
            "easy2_title": "드론 통신 성능을 높이면서 침범 위험은 줄이는 방법을 찾았어요",
            "easy2_desc": "드론 무리와 수신기 사이의 신호 품질을 계산하고, 드론을 선택하는 방식에 따라 통신 성능이 어떻게 달라지는지 확인해 봤는데요. 가장 가까운 드론을 선택하면 통신 범위는 넓어지지만, 대신 간섭이 늘어나는 단점이 있다는 걸 확인했습니다. 반대로 안전 거리를 적절히 확보하면 비행 금지 구역을 침범할 위험을 줄일 수 있다는 결과가 나왔거든요.",
            "topic": "비행 금지 구역을 둘러싼 드론 무리의 배치와 통신 성능 및 침범 위험을 분석한 연구예요.",
            "one_line": "드론 무리의 비행 금지 구역 침범 확률과 통신 성능을 확률 모델로 분석했어요.",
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
          "authors": "Harilaos G. Sandalidis, Alexander Vavoulas, Nicholas Vaiopoulos, Konstantinos K. Delibasis",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04647"
        },
        {
          "canon_id": "2612.04629",
          "title": "Agentic System Identification for Buildings: Two Approaches",
          "field": "eess.SY",
          "sources": [
            "eess.SY"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04629"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 4.0,
          "score_why": "전공 +3 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "건물 모델을 만들려고 해도 복잡해서 쓰기 어려웠는데요",
            "easy1_desc": "건물을 제어하고 시스템을 파악하는 방법은 이미 잘 나와 있지만, 복잡하게 얽혀 있는 구조와 전문적인 지식이 꼭 필요하다 보니 널리 쓰이기가 여간 까다로운 게 아니었거든요. 최근에 나온 에이전트 인공지능(AI)을 쓰면 모델을 만드는 과정을 알아서 자동화해 준다고 하는데요. 연구진은 바로 이 점에 착안해서 운영 데이터만 가지고도 좋은 건물 모델을 쉽게 만들 수 있는 두 가지 방법을 직접 비교해 봤다는 겁니다.",
            "easy2_title": "AI에게 도구를 주지 않아도 생각할 힘만 있으면 충분하더라고요",
            "easy2_desc": "첫 번째 방법은 AI에게 데이터와 검증 방식, 큰 방향만 주고 여러 번 고치게 했고, 두 번째 방법은 전문가용 도구 상자를 쥐여 주고 정해진 방식으로 모델을 만들게 했는데요. 결과를 비교해 보니, AI가 충분한 추론 능력과 컴퓨터 자원을 쓸 수만 있다면 특별한 도구가 없어도 도구를 쥔 AI와 비슷하거나 더 뛰어난 성능을 낼 수 있다는 걸 확인했다는 겁니다. 쉽게 말하면, 도구 자체보다 AI가 스스로 생각할 힘을 갖추는 게 훨씬 더 중요하다는 셈이에요.",
            "topic": "건물을 제어하는 모델을 만들 때 에이전트 인공지능(AI)을 쓰는 두 가지 방법을 비교하고, 그 성능과 구조를 평가한 연구예요.",
            "one_line": "건물 모델링에 에이전트 AI를 쓰는 두 가지 방법을 비교하고 성능을 평가했어요.",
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
          "authors": "Elad Michael, Armando Mendoza Sanchez, Cary A. Faulkner, Himanshu Sharma, Yan Chen, Draguna Vrabie",
          "categories": [
            "eess.SY",
            "cs.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04629"
        },
        {
          "canon_id": "2612.06137",
          "title": "Signals, Not Verdicts: Stateful Runtime Protection for Tool-Using Agents",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.06137",
            "arxiv": "https://arxiv.org/abs/2612.06137"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 28,
          "score": 3.8,
          "score_why": "추천 28 → +2.8 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 보안 모니터는 문맥이 길어지면 오탐이 늘어나고 속도도 느렸습니다",
            "easy1_desc": "도구를 쓰는 에이전트들이 여러 단계를 거쳐 일할 때 위험을 지키는 기존 감시 장치들은 문맥을 합쳐서 판정까지 한 번에 하도록 만들어졌는데요. 그러다 보니 대화가 길어지거나 잘리면 처음의 제약 사항을 잊어버려 헛경보가 늘어난다는 거예요. 게다가 느린 자기회귀 방식 때문에 하나의 막는 정책만 고정되어 있었다는 말이에요. 쉽게 말하면, 옛날 방식은 복잡한 상황에서 융통성이 떨어지고 오탐이 잦았다는 셈이에요.",
            "easy2_title": "위험 신호를 따로 뽑아내는 프리즘가드를 만들어 문제를 풀었습니다",
            "easy2_desc": "그래서 연구진은 판정 대신 구조화된 위험 신호를 중심으로 작동하는 런타임 보호 프레임워크인 PrismGuard를 선보였는데요. 상태 추적기가 작업 의도와 실행 환경을 따로 정리해 두면, 질문 조건부 신호 감지기가 한 번의 순방향 연산으로 위험을 점수 매기는 방식이에요. 운영자가 재학습 없이도 차단 엄격함을 조절할 수 있는 장점이 있는데, 대신 시스템이 여러 단계를 정확히 거쳐야 하므로 설계가 복잡해진다는 점도 같이 따라온다는 겁니다.",
            "topic": "도구를 사용하는 에이전트의 안전을 위해 판정 대신 구조화된 위험 신호를 활용하는 런타임 보호 프레임워크인 프리즘가드의 작동 방식과 성능을 다룬 연구예요.",
            "one_line": "구조화된 위험 신호 기반의 런타임 보호 프레임워크 프리즘가드를 개발했어요.",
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
          "authors": "Tiancheng Zhu, Mingjie Chen, Mingxue Zhang, Tian Gao, Rui Yang, Yuxuan Xi, Chaohui Xu, Shifeng Peng, Shuang Huang, Junhua Liu, Cong Liu, Guoping Hu, Kui Ren",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.06137"
        },
        {
          "canon_id": "2612.06310",
          "title": "Divide and Accelerate: Exploiting Source-Target Asymmetry for Efficient Video Editing",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.06310",
            "arxiv": "https://arxiv.org/abs/2612.06310"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 22,
          "score": 3.2,
          "score_why": "추천 22 → +2.2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 비디오 편집 모델은 원본 영상을 다루느라 계산이 너무 많았거든요",
            "easy1_desc": "연구진이 현대 비디오 편집 모델들을 살펴봤더니, 이미 있던 비디오 생성 모델을 그대로 가져다 쓰는 탓에 무거운 연산이 그대로 이어지는 데다 원본 영상까지 따로 처리해야 해서 짐이 더 불어난다고 합니다. 영상 편집이란 게 이미 나와 있는 원본 내용을 바탕으로 삼는 거라 처음부터 새로 만들 필요가 없는데도, 오히려 원본을 다루느라 추가 계산이 눈덩이처럼 불어나는 역설적인 상황이 벌어진다는 말이에요. 쉽게 말하면, 가만히 있어도 되는 원본까지 끙끙거리며 계산하느라 낭비가 컸다는 셈이라는 겁니다.",
            "easy2_title": "원본과 결과물의 차이를 노려서 계산을 확 줄이는 방법을 찾아냈는데요",
            "easy2_desc": "그래서 연구진은 원본 토큰과 결과물 토큰 사이에 계산 양상이 서로 다르다는 점을 파고들어, 학습 없이도 돌아가는 가속 틀인 DnA를 선보였습니다. 소음 제거 과정과 이웃한 프레임을 두루 살펴봤더니 원본 쪽의 특징이 결과물보다 훨씬 덜 중요하고 중복이 많다는 걸 알아냈고, 이를 바탕으로 둘의 특징 캐싱과 시간 순서 토큰 줄이기를 따로따로 손봤다는 거예요. 다양한 편집 방법과 과제에 적용해 봤더니 영상 품질을 지키면서도 연산량을 최대 10배까지 거칠게 줄이는 장점이 있는데, 대신 정해진 계산 예산 안에서 역할을 딱 나눠 최적화해야 한다는 까다로운 조건도 같이 따라온다는 겁니다.",
            "topic": "원본과 결과물 토큰의 비대칭성을 이용해서 학습 없이 비디오 편집의 연산 속도를 끌어올리는 가속 틀(DnA)에 관한 연구예요.",
            "one_line": "원본과 결과물의 비대칭성을 이용해 비디오 편집 속도를 높이는 가속 틀을 개발했어요.",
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
          "authors": "Hao Phung, Matan Levy, Kfir Aberman, Hadar Averbuch-Elor",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.06310"
        },
        {
          "canon_id": "2612.05439",
          "title": "AirViewCars: Aerial Views for Active Fine-Grained Vehicle Recognition",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.05439",
            "arxiv": "https://arxiv.org/abs/2612.05439"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 22,
          "score": 3.2,
          "score_why": "추천 22 → +2.2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "하늘에서 내려다보는 차는 땅에서 보던 것과 달라서 문제였죠",
            "easy1_desc": "그 동안 세밀한 차량 인식은 주로 땅에서 본 시각을 바탕으로 연구되었는데요, 앞으로 다가올 3차원 교통 환경에서는 훨씬 다양한 시점에서 차를 알아봐야 하거든요. 그런데 드론처럼 하늘에서 내려다보면 보이는 부분이나 크기가 달라져서, 땅에서 쓰던 구별 단서가 더는 믿을 만하지 않다는 거예요. 쉽게 말하면, 기존 방법으로는 공중 시점에서 차종을 정확히 맞히기 어렵다는 말입니다.",
            "easy2_title": "드론이 스스로 볼 시점을 고르는 방법을 만들어 성능을 높였습니다",
            "easy2_desc": "그래서 연구진은 드론이 촬영한 다양한 각도의 차량 이미지를 모은 데이터셋을 만들고, 능동 인식을 위한 강화학습 체계를 도입했는데요. 차를 촬영할 때 드론이 다음으로 어느 시점을 볼지 똑똑하게 골라내도록 훈련했더니, 무작위로 고를 때보다 정확도가 눈에 띄게 좋아졌다는 겁니다. 브랜드에 맞춰 적응하는 기능까지 더해지면서 관측이 늘어날수록 성능이 더 올라간다는 장점이 있는데요, 대신 제한된 관측 예산 안에서 움직여야 한다는 조건이 붙는다는 점도 함께 따라온다는 겁니다.",
            "topic": "드론이 공중에서 차량을 효율적으로 알아볼 수 있도록 다양한 시점의 데이터셋을 만들고, 강화학습을 활용해 최적의 시점을 고르는 능동 인식 체계를 제안한 연구예요.",
            "one_line": "공중 시점 차량 인식을 위한 데이터셋과 강화학습 기반 시점 선택 체계를 제안했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "드론이 제한된 관측 예산 안에서 구별 가능한 공중 증거를 모아야 한다는 조건이 있습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                false
              ],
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
          "authors": "Lan Luo, Haojia Wei, Jue Chen, Ziqi Ye, Xue Jiang, Zhihang Zhong, Yue Zhou",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.05439"
        },
        {
          "canon_id": "2612.05986",
          "title": "ABot-World-0.5: Reliable Physical Intelligence via Scaling",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.05986",
            "arxiv": "https://arxiv.org/abs/2612.05986"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 21,
          "score": 3.1,
          "score_why": "추천 21 → +2.1 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "물리적 인과관계가 맞지 않던 기존 세계 모델의 한계",
            "easy1_desc": "상호작용하는 세계 모델에서 앞으로 중요한 것은 눈에 보이는 시각적 현실감이 아니라 모든 행동이 장면 상태를 바꾸는 물리적 인과관계를 얼마나 신뢰할 수 있는가 하는 점인데요. 기존 모델들은 중력 같은 물리 법칙을 일관되게 보여주지 못하는 한계를 보였다는 말이에요. 뭔 소리냐면, 화면만 그럴듯하고 행동에 따른 물리적 결과가 어긋나는 문제가 있었다는 겁니다.",
            "easy2_title": "데이터와 모델 용량을 키워 만든 ABot-World-0.5",
            "easy2_desc": "그래서 연구진은 행동 조건부 비디오 모델인 Iris-5B와 네이티브 시청각 생성 모델인 Halo-30B를 짝지은 ABot-World-0.5를 선보였는데요. 학습 데이터를 150K에서 1.2M 샘플로 늘렸더니 두 모델 모두 물리적 신뢰성이 두 배 이상 커졌다는 거예요. 데이터만 늘려도 지역 접촉 같은 부분은 좋아졌지만, 다중 에이전트 반응이나 장기 기억은 Halo-30B를 써야만 해결된다는 장점이 있는 반면, 이를 위해 닫힌 고리 구조의 복잡한 스택을 함께 써야 한다는 점도 같이 따라온다는 겁니다.",
            "topic": "상호작용 데이터와 모델 용량을 키워 물리적 인과관계를 신뢰할 수 있는 세계 모델을 만드는 방법과 전 과정을 다룬 연구예요.",
            "one_line": "데이터와 모델 용량을 키워 신뢰할 수 있는 물리적 인과관계를 지닌 ABot-World-0.5를 개발했어요.",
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
          "authors": "Fan Jiang, Zhaoxu Sun, Mengchao Wang, Ziyu Zhu, Chiyu Wang, Yunpeng Zhang, Xue Zheng, Wenlin Liu, Yun Wang, Junfeng Ni, Mingju Gao, Hongyu Pan, Yilun Chen, Zhongxu Sun, Yandan Yang, Fei Yu, Zengye Ge, Mingchao Sun, Yu Liu, Yongchang Zhang, Zhicheng Liu, Zhe Gao, Tingbing Xu, Jiacheng Sui, Junnan Lai",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.05986"
        },
        {
          "canon_id": "2611.40817",
          "title": "CodingDINO: Learning to Represent What We See as Code with Agentic Reinforcement Learning",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2611.40817",
            "arxiv": "https://arxiv.org/abs/2611.40817"
          },
          "published": "2026-11-30",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 18,
          "score": 2.8,
          "score_why": "추천 18 → +1.8 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "시각 정보를 왜 굳이 코드로 바꿔야 했을까",
            "easy1_desc": "최첨단 대형 언어 모델(LLM)들은 코드를 직접 쓰고 실행하면서 복잡한 문제를 풀어내는데요, 그렇다면 눈에 보이는 시각 입력도 똑같이 코드로 나타낼 수 있을지 의문이 들었다는 거예요. 이미지와 동영상을 실행 가능한 프로그램으로 다시 만들면 모양이나 깊이 같은 것들이 눈에 띄게 드러나서, 언어 모델이 직접 들여다보고 따져보거나 고칠 수 있는 조립식 표현이 된다는 말이에요. 기존의 비전-투-코드 방식들은 한 번에 만들어내거나 추론할 때 다듬는 데만 치우쳐 있어서, 시각적인 피드백을 어떻게 써먹고 또 그로부터 어떻게 학습할지 사이에는 빈틈이 있었다는 겁니다. 쉽게 말하면, 눈에 보이는 걸 컴퓨터 언어로 바꿔서 모델이 더 똑똑하게 다루게 만들고 싶었다는 셈이에요.",
            "easy2_title": "코딩디노를 만들어 시각 표현을 스스로 익히게 했다",
            "easy2_desc": "그래서 연구진은 코딩디노(CodingDINO)라는 통합 강화학습 틀을 내놓았는데요, 코드로 다시 만드는 과정을 통해 내부 시각 표현을 스스로 익히게 만들었다는 거예요. SVG나 HTML, 블렌더(Blender) 같은 다양한 프로그램을 실행하는 공통된 장치를 두고, 보고 그린 결과가 원래와 얼마나 똑같은지 맞추는 방식을 학습의 기본 원리로 썼다는 말이에요. 검증된 교사 모델의 궤적으로 먼저 지도 학습을 거친 다음, 에이전트가 코드를 직접 쓰고 그려보고 확인하며 고치는 다중 턴 강화학습을 거쳤다는 겁니다. 장점은 Opus 5.5나 GPT-6 Astra 같은 최첨단 모델들과 어깨를 나란히 할 정도로 성능이 뛰어나다는 건데, 대신 렌더링 피드백이 전혀 없을 때는 성능이 85.4% 수준으로 떨어진다는 한계도 같이 따라온다는 거예요.",
            "topic": "시각 입력을 코드로 다시 만들어 내부 표현을 학습하는 통합 강화학습 틀인 코딩디노(CodingDINO)를 개발하고 그 성능을 평가한 것에 대한 이야기예요.",
            "one_line": "시각 입력을 코드로 바꾸는 강화학습 모델인 코딩디노를 개발하고 성능을 입증했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "렌더링 피드백이 전혀 없을 때 단일 패스 변형 모델인 코딩디노-싱글은 원래 품질의 평균 85.4%만을 유지한다는 한계가 있어요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Qize Yu, Hanzhen Zhang, Yue Chen, Jiarui Lu, Tianxing Chen, Siqiao Huang, Wenxuan Song, Minghua He, Yuran Wang, Junbo Niu, Zhengyu Jia, Zhihui Shang, Bowen Ping, Xianming Liu, Haoang Li, Ping Luo, Shuchang Zhou, Zijian Wang",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2611.40817"
        },
        {
          "canon_id": "2612.05233",
          "title": "Compatible Multimodal Continual Learning Across Model Upgrades",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.05233",
            "arxiv": "https://arxiv.org/abs/2612.05233"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 15,
          "score": 2.5,
          "score_why": "추천 15 → +1.5 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "새 모델로 바꾸고 싶은데 옛날 데이터는 없던 문제요",
            "easy1_desc": "멀티모달 대형 언어 모델이 계속 좋아지면서 이미 써먹던 시스템도 새 모델로 바꿔 달아야 하는데요, 옛날에 학습했던 데이터는 남아 있지 않아서 이전 능력을 그대로 이어 주기 어렵다는 문제가 생깁니다. 연구진은 바로 이런 상황을 겨냥해서 원래 데이터가 없는 상태에서 중간에 기본 모델을 갈아 끼우는 새로운 연속 학습 설정을 소개했는데요. 쉽게 말하면, 옛날 기억을 잃지 않으면서도 몸집만 새 모델로 싹 갈아타야 하는 까다로운 과제인 셈이에요.",
            "easy2_title": "옛날 데이터 대신 웹에서 가져온 이미지로 기억을 남겼습니다",
            "easy2_desc": "그래서 연구진은 옛날 모델이나 원래 데이터를 직접 쓰지 않고도 능력을 이어 주는 CoBe라는 방법을 제안했는데요. 각 작업을 배울 때마다 웹에서 가져온 이미지와 만들어 낸 질문 및 모델 답변을 묶어서 유산처럼 저장해 두고, 나중에 모델을 바꿀 때 이 유산으로 학습을 이어 간다는 거예요. 이렇게 하면 옛날 모델을 직접 쓰지 않고도 성능을 잘 지킬 수 있는 장점이 있는데, 대신 사전에 웹 데이터를 모으고 정리하는 과정이 제대로 받쳐 줘야 한다는 점도 같이 따라온다는 겁니다.",
            "topic": "원래 데이터 없이 기본 모델을 중간에 바꾸는 멀티모달 연속 학습을 위해, 웹 기반 유산을 활용하는 새로운 방법인 CoBe를 제안한 내용이에요.",
            "one_line": "데이터 없이 모델을 바꾸는 연속 학습을 위해 CoBe를 제안했습니다.",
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
          "authors": "Marco Garosi, Niccolò Biondi, Tatiana Tommasi, Massimiliano Mancini, Elisa Ricci",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.05233"
        },
        {
          "canon_id": "2612.05501",
          "title": "RadGB: Joint Radar-RGB Driving Video Generation, Rain or Shine",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.05501",
            "arxiv": "https://arxiv.org/abs/2612.05501"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 12,
          "score": 2.2,
          "score_why": "추천 12 → +1.2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "카메라만으로는 알기 힘든 레이더 정보를 함께 다뤄야 했습니다",
            "easy1_desc": "자율주행 시뮬레이터들이 주로 카메라 영상만 만들다 보니, 어둠이나 눈부심처럼 시야가 나쁠 때 거리와 속도를 바로 재는 레이더가 빠져 있었다는 거예요. 기존에는 카메라나 라이다(LiDAR) 데이터에서 레이더를 만들어내다 보니, 50미터 앞 트럭이 급제동하는 것처럼 위험한 상황을 제대로 담아내기 어려웠다는 말이에요. 쉽게 말하면, 카메라가 잘 안 보이면 그에 의존해 만든 레이더 역시 중요한 순간을 놓치게 된다는 셈이에요.",
            "easy2_title": "라드지비(RadGB)를 만들어 카메라와 레이더 영상을 한꺼번에 생성하도록 했습니다",
            "easy2_desc": "연구진은 카메라와 레이더를 동시에 만드는 첫 번째 생성 모델인 라드지비(RadGB)를 선보였는데요, 사용자가 3차원(3D) 상자나 이동 경로, 텍스트 등으로 장면을 적어 넣으면 두 센서 영상을 모두 만들어낸다는 거에요. 비디오 학습 모델을 미리 가져다 썼더니 사전에 레이더를 본 적이 없는데도 도플러 오차가 무려 절반이나 줄어드는 장점이 있었다고 해요. 대신 실제 데이터가 부족한 한계를 채워주며 융합 감지 성능을 높여주지만, 장면 묘사에 따라 두 센서가 함께 바뀐다는 점도 같이 따라온다는 겁니다.",
            "topic": "카메라와 레이더 영상을 함께 만들어내어 시야가 나쁠 때도 자율주행 레이더 인식을 실용적으로 시험하고 학습할 수 있게 만든 연구예요.",
            "one_line": "카메라와 레이더를 함께 생성하는 모델을 만들었어요",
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
          "authors": "Merav Keidar, Tzofi Klinghoffer, Tomer Borreda, Or Litany",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.05501"
        },
        {
          "canon_id": "2612.05210",
          "title": "SpecWAM: Unlocking Real-Time World Action Models in One GPU-Hour with Draft-and-Correct Decoding",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.05210",
            "arxiv": "https://arxiv.org/abs/2612.05210"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 12,
          "score": 2.2,
          "score_why": "추천 12 → +1.2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "행동 모델을 쓸 때마다 열 번씩 거쳐야 했던 단계가 문제였어요",
            "easy1_desc": "비디오 특징을 미리 저장해 두는 세계 행동 모델(world action models, WAMs)에서는 행동 전문가가 열 번의 순차적 노이즈 제거 단계를 거쳐 행동 묶음을 만드느라 시간이 오래 걸리거든요. 기존의 추정 디코딩 방식은 저렴한 초안 모델이 묶음을 제안하고 원래 모델이 이를 검증하는 방식을 썼는데요. 문제는 초안과 원래 모델을 서로 대안으로만 여겨서 받아들여진 초안을 더 다듬을 기회를 놓치고 거부된 초안의 유용한 정보도 그냥 버려졌다는 거예요. 쉽게 말하면, 속도를 높이려다 정보와 개선의 기회를 제대로 쓰지 못한 셈이라는 말입니다.",
            "easy2_title": "초안을 버리지 않고 고쳐 쓰는 방식을 도입했더니 속도가 크게 빨라졌어요",
            "easy2_desc": "연구진은 초안과 얼려둔 원래 모델이 함께 실행 묶음을 만들어내는 스펙왐(SpecWAM)이라는 초안-보정 프레임워크를 제안했는데요. 초안 모델이 원래 모델의 캐시를 읽고 한 번에 전체 묶음을 만든 뒤, 낮은 노이즈로는 받아들여진 초안을 고치고 높은 노이즈로는 거부된 초안을 다시 그리는 방식을 한 번의 배치 호출로 처리했다는 거예요. 적은 파라미터만 학습해서 훈련 시간이 1 GPU 시간도 안 걸린다는 장점이 있는데, 대신 초안과 원래 모델을 함께 굴리는 복잡한 구조를 거쳐야 한다는 점도 함께 따라온다는 겁니다. 쉽게 말하면, 학습은 엄청나게 줄이면서도 원래 모델 수준의 성능을 실시간으로 내게 만들었다고 보입니다.",
            "topic": "비디오 기반 세계 행동 모델의 추론 속도와 성능을 높이기 위해 초안을 버리지 않고 고쳐 쓰는 스펙왐(SpecWAM) 프레임워크를 개발한 것에 대한 내용이에요.",
            "one_line": "세계 행동 모델의 추론 속도와 성능을 높이는 스펙왐 프레임워크를 개발했어요.",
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
          "authors": "Yuye Li, Liulei Li, Ruoyu Qi, Guanghui Ren, Wei-Shi Zheng, Wenguan Wang",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.05210"
        },
        {
          "canon_id": "2611.41408",
          "title": "Programmatic Multimodal Memory: Learning to Read Long Videos with Code",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2611.41408",
            "arxiv": "https://arxiv.org/abs/2611.41408"
          },
          "published": "2026-11-30",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 10,
          "score": 2.0,
          "score_why": "추천 10 → +1 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 방식은 질문이 오기도 전에 영상을 압축하느라 정작 필요한 디테일을 다 잃어버렸거든요",
            "easy1_desc": "시간이나 며칠씩 이어지는 긴 영상을 분석할 때, 기존 메모리 시스템들은 질문이 들어오기 전에 미리 영상을 압축해 버리거나 구조화된 그래프로 줄여버리는 방식을 썼는데요. 문제는 이렇게 미리 줄여버리면 나중에 질문이 들어왔을 때 정작 찾아야 할 중요한 디테일들이 다 사라져 버린다는 거예요. 연구진은 그래서 이 중요한 결정을 질문을 받는 읽기 시점으로 미루기로 했는데요. 타임스탬프가 찍힌 캡션과 대본을 압축 없이 그대로 기록하고 원본 비디오와 맞추어 두는 프로그래밍 방식의 멀티모달 메모리(PMM) 시스템을 만들었다는 겁니다.",
            "easy2_title": "파이썬 코드를 여러 번 돌려가며 필요한 증거를 직접 찾게 만들었습니다",
            "easy2_desc": "그래서 연구진은 파이썬 인터프리터(REPL) 안에서 코드를 여러 번 실행하며 기록을 필터링하고 원본 프레임을 필요할 때마다 꺼내보는 Root 모델을 만들었는데요. Qwen3.5-9B 모델을 기반으로 증거 기반 지도 학습과 보상 강화 학습을 거쳐 훈련시켰다는 겁니다. 그 결과 기존 제로샷 버전보다 12.1점이나 올랐고, 일주일 분량의 EgoLifeQA 벤치마크에서는 독립형 모델인 GPT-5와 Gemini 2.5 Pro까지 평균적으로 앞질렀다는 장점이 있는데요. 대신 소형 오픈웨이트 모델이 코드를 짜고 프레임을 검사하는 과정을 스스로 조율하는 게 원래는 어렵기 때문에 복잡한 훈련 과정이 꼭 따라온다는 점도 같이 보여준 셈이에요.",
            "topic": "긴 영상 분석을 위해 질문을 받을 때 코드로 메모리를 읽어내는 프로그래밍 방식의 멀티모달 메모리(PMM) 시스템을 개발한 연구예요.",
            "one_line": "코드로 메모리를 읽는 멀티모달 메모리를 만들어 긴 영상 분석 성능을 높였어요.",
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
              "easy1_title 한 줄 아님/너무 김(49자)"
            ],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Xuanming Shang, Yuhang Han, Yan Shu, Dingning Liu, Li Ding, Tao Qiang, Zhiqi Shao, Zequn Yang, Yanfeng Wang",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2611.41408"
        },
        {
          "canon_id": "2611.40816",
          "title": "ZoomLynx: Learning to Zoom In on What Matters",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2611.40816",
            "arxiv": "https://arxiv.org/abs/2611.40816"
          },
          "published": "2026-11-30",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 9,
          "score": 1.9,
          "score_why": "추천 9 → +0.9 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "왜 줌을 반복하는데도 제대로 못 찾았을까",
            "easy1_desc": "고해상도 시각 작업을 할 때 기존 비전 언어 모델은 어디를 봐야 할지 모른 채 엉뚱한 곳을 계속 확대하거나 언제 멈춰야 할지 몰라 헤매는 문제가 있었는데요, 여러 번 검색하거나 구역을 다듬는 기존 방법들은 추론 비용을 불필요하게 키운다는 단점이 있거든요. 결국 추론이 증거를 찾게 이끌고 실제 관측이 다음 결정을 바꾸는 구조적인 관찰 과정이 필요하다는 말이에요. 쉽게 말하면, 무작정 확대만 하다가 효율을 떨어뜨리던 방식을 제대로 손볼 때가 됐다는 겁니다.",
            "easy2_title": "줌을 언제 어떻게 쓸지 스스로 정하는 에이전트를 만들었어요",
            "easy2_desc": "그래서 연구진은 링스처럼 날카로운 시력을 가졌다는 의미의 시각적 추론 에이전트인 ZoomLynx를 도입했는데요, 단 하나의 줌 도구를 쓰면서 언제 살펴볼지, 어디를 확대할지, 언제 멈출지라는 세 가지 결정을 내리도록 체계를 잡았다는 거예요. 성공과 실패 경험을 모두 담은 데이터 파이프라인으로 훈련 경로를 짜고 선택적 줌 훈련과 선호도 최적화를 거쳐 관찰 정책을 배웠다고 하는데요, 그 결과 ZoomBench와 V*Bench에서 4B GSPO 모델이 직접 답변 설정에 있는 GPT-5.5와 Gemini-3.1-pro보다 높은 점수를 기록했다고 합니다. 불필요한 호출을 줄이고 증거를 찾는 능력이 좋아진다는 장점이 있는데, 대신 훈련 과정에서 정교한 데이터 파이프라인을 거쳐야 한다는 점이 함께 따라온다는 겁니다.",
            "topic": "능동적 시각 추론을 위해 구조화된 관찰 데이터와 정책 학습을 결합해 목적에 맞는 줌 기능을 수행하는 ZoomLynx 모델을 개발한 이야기예요.",
            "one_line": "구조화된 관찰과 정책 학습으로 능동적 줌을 수행하는 ZoomLynx를 개발했어요.",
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
          "authors": "Wei Wei, Dongzi Shi, Qize Yu, Xini Ding, Hongming Chen, Wenxuan Song, Minghua He, Bohan Zhou, Jiaqi Liang, Yuran Wang, Yue Chen, Lianrui Fan, Hao Li, Xianming Liu, Haoang Li, Ping Luo, Yi Zou, Shuchang Zhou",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2611.40816"
        },
        {
          "canon_id": "2612.05810",
          "title": "Probabilistic Transformers for Generative Models",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.05810",
            "arxiv": "https://arxiv.org/abs/2612.05810"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 8,
          "score": 1.8,
          "score_why": "추천 8 → +0.8 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 트랜스포머는 불확실성을 감추고 있었습니다",
            "easy1_desc": "트랜스포머(토큰을 처리하는 인공지능 모델 구조)가 정보를 처리할 때 지금까지는 확실한 값으로만 다루다 보니 그에 따른 불확실성을 그냥 숨겨 두고 있었는데요. 연구진은 확률적 트랜스포머(ProbFormer)를 도입해서 추가 학습 없이도 토큰 단위의 불확실성을 또렷하게 나타내고 전달할 수 있게 만들었다고 해요. 각각의 확률적 토큰은 원래의 확실한 값을 중심에 둔 가우스 분포로 나타내고, 분산을 통해 불확실성의 정도를 보여 준다는 겁니다. 쉽게 말하면, 인공지능이 자기가 아는 것과 모르는 것을 스스로 구분하게 만든 셈이에요.",
            "easy2_title": "불확실성을 직접 전파해 세밀한 제어가 가능해졌습니다",
            "easy2_desc": "그래서 연구진은 기존의 확실한 연산을 그대로 유지하면서, 이 불확실성을 보조 상태로 삼아 사전 학습된 트랜스포머 블록을 통과시키며 분석적으로 전달해 봤는데요. 이미지 생성이나 비디오 생성, 그리고 이미지 다양화 같은 세 가지 작업에서 이 전달된 불확실성을 통해 아주 세밀한 제어가 가능해진다는 겁니다. 불확실성이 높은 구역이 눈에 보이는 결함과 딱 맞아떨어진다는 장점이 있는데, 대신 토큰 단위의 불안정성을 정밀하게 계산하는 과정이 추가된다는 점도 같이 따라온다는 거예요.",
            "topic": "사전 학습된 트랜스포머에 추가 학습 없이 토큰 수준의 불확실성을 나타내고 전파하는 확률적 트랜스포머(ProbFormer) 모델을 제안하는 내용이에요.",
            "one_line": "토큰 불확실성을 전파하는 확률적 트랜스포머 모델을 제안했어요.",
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
          "authors": "Hyunsoo Lee, Jihwan Kim, Sanghyeok Chu, Jin Young Choi, Sungsu Hur, Bohyung Han",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.05810"
        },
        {
          "canon_id": "2612.06318",
          "title": "LiteCa: Memory-Efficient Feature Caching for Diffusion Acceleration",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.06318",
            "arxiv": "https://arxiv.org/abs/2612.06318"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 7,
          "score": 1.7,
          "score_why": "추천 7 → +0.7 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "특징을 재사용하면 빨라지는데 기억 공간이 너무 많이 드는 게 문제였어요",
            "easy1_desc": "확산 변환기(DiT) 모델에서 중간 특징을 시간 단계마다 다시 쓰는 방식으로 속도를 높였는데요, 예측 기반 방식들은 특징이 예측 가능한 방식으로 바뀐다는 점을 활용해 시간 외삽으로 특징을 예측해 왔어요. 그런데 모듈 단위의 특징과 그 과거 상태를 전부 저장하려다 보니 기억 공간이 너무 많이 드는 부담이 생겼다는 거예요. 쉽게 말하면, 속도는 빨라지는데 컴퓨터 메모리를 너무 많이 잡아먹는다는 말이에요.",
            "easy2_title": "기억 공간은 적게 쓰면서도 화질과 속도를 다 잡는 방식을 내놨어요",
            "easy2_desc": "그래서 연구진은 따로 훈련이 필요 없고 어디든 붙여 쓸 수 있는 메모리 절약형 특징 캐싱 틀인 라이트캐(LiteCa)를 제안했는데요, 적응형 층 정규화(AdaLN) 조절 변수가 낮은 계수(저랭크) 구조를 띤다는 점을 파악해 기억 예산에 맞춰 크기를 조절하는 압축된 캐시를 만들었다는 거예요. 게다가 원래 예측 방식을 바꾸지 않고도 생성 품질을 높이는 테스트 시간 보정(Test-Time Correction)도 같이 도입했어요. 기억 공간은 90~99% 줄이면서도 추론 속도와 생성 품질을 모두 끌어올려 최고 수준의 성능을 냈다고 연구진은 주장했어요.",
            "topic": "확산 변환기(DiT) 모델에서 기억 공간을 크게 아끼면서도 속도와 화질을 높이는 메모리 효율적 특징 캐싱 기법인 라이트캐(LiteCa)를 제안한 내용이에요.",
            "one_line": "메모리를 아끼는 특징 캐싱 틀인 라이트캐를 제안했어요.",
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
          "authors": "Mian-Heng Shan, Cheng-De Fan, Cheng-Yu Yang, Cheng-Kuan Lin, Yu-Chee Tseng, Yu-Lun Liu",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.06318"
        },
        {
          "canon_id": "2611.38866",
          "title": "Small Vision-Language Models Are Fast Self-Checking Pointing Decision Models",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2611.38866",
            "arxiv": "https://arxiv.org/abs/2611.38866"
          },
          "published": "2026-11-28",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 7,
          "score": 1.7,
          "score_why": "추천 7 → +0.7 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "그동안 로봇이 점을 찍을 때마다 시간이 오래 걸리고 정확한지 알기 어려웠어요",
            "easy1_desc": "로봇이나 드론이 일할 때 쓰는 비전 언어 모델(VLM)은 좌표를 하나씩 차례대로 만들어내는데요, 이게 한 번 움직일 때마다 순차적으로 계산을 거쳐야 해서 시간이 꽤 걸린다는 거예요. 게다가 그렇게 나온 토큰 확률만으로는 그 좌표가 정말 맞는지 확신하기가 어렵다는 단점도 있어요. 쉽게 말하면, 옛날 방식은 일일이 순서를 밟아가며 확인하느라 굼뜨고 불확실했다는 말이에요.",
            "easy2_title": "좌표를 숫자로 한 번에 읽어내 속도를 확 높이고 스스로 맞는지도 확인하게 했어요",
            "easy2_desc": "연구진은 비전 언어 모델이 좌표를 숫자로 쓰게 만들어서, 한 번의 계산만으로도 정확한 위치를 집어내는 결정 모델로 쓸 수 있다는 걸 보여줬는데요, Qwen3.5 모델의 경우 속도가 2.4배에서 2.8배까지 빨라졌다는 거예요. 파인튜닝을 거치면서 모델이 스스로 정확히 짚을 수 있는지 '예·아니오'로 자가 진단까지 하게 만들었거든요. 속도가 빨라지는 장점이 있는 반면, 각 축의 자릿수 확률을 모두 모아 확률 지도를 그려야 한다는 점이 같이 따라온다는 겁니다.",
            "topic": "비전 언어 모델이 좌표를 숫자로 나타내어 한 번의 계산으로 빠르게 가리키고 스스로 검증까지 하도록 만든 연구예요.",
            "one_line": "숫자 좌표와 자가 진단으로 비전 언어 모델의 가리키기 속도와 정확도를 높였어요.",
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
          "authors": "Geewook Kim",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2611.38866"
        },
        {
          "canon_id": "2611.34778",
          "title": "Toward Agentic Robotics: A Large-Scale Study of Harness Design for Robot-Use Agents",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2611.34778",
            "arxiv": "https://arxiv.org/abs/2611.34778"
          },
          "published": "2026-11-25",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 7,
          "score": 1.7,
          "score_why": "추천 7 → +0.7 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "그동안 로봇을 움직일 때 무엇이 문제였나",
            "easy1_desc": "시각-언어 모델은 장면을 잘 이해하지만 정밀한 조작이 어렵고, 반대로 행동 제어 모델은 빠른 제어가 가능하지만 낯선 환경이나 긴 기억이 필요한 상황에서는 쉽게 무너진다는 거예요. 그래서 두 기술을 섞어 쓰는 방식이 나왔는데요. 문제는 이 결합 방식을 정하는 조합이 너무 많아서 어떤 걸 골라야 할지 알기 어렵다는 말이에요. 게다가 테스트 한 번에 막대한 비용과 시간이 드니까, 기존 연구들은 몇 개 안 되는 대안 중에서 대충 하나를 골라 쓰곤 했다는 겁니다.",
            "easy2_title": "그래서 무엇을 했고 무엇이 달라졌나",
            "easy2_desc": "연구진은 8개의 시뮬레이션 환경과 6개의 시각-언어 모델, 그리고 15개의 행동 제어 모델을 바탕으로 무려 47万 건이 넘는 테스트를 직접 해봤는데요. 그 결과 두 모델의 강점을 제대로 맞추는 효과적인 결합 구조의 기준을 찾아냈다는 거예요. 이를 적용한 X-Harness라는 기준 레시피를 써봤더니, 별도의 가중치 수정 없이도 기억력과 추론, 환경 변화 대응 능력을 최대 42.8포인트까지 끌어올렸다는 겁니다. 성능이 크게 좋아진다는 장점이 있는데, 대신 방대한 테스트와 조합 과정을 거쳐야 한다는 점이 같이 따라온다는 거예요.",
            "topic": "로봇 제어를 위한 시각-언어 모델과 행동 제어 모델의 결합 방식을 대규모 테스트로 분석하고 최적의 조합 기준을 제시한 연구예요.",
            "one_line": "로봇 제어 모델들의 최적 결합 구조를 대규모 테스트로 찾아냈어요.",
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
            "bad_numbers": [
              "47"
            ],
            "format": [],
            "flags": [],
            "tag": "제어·로봇",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yuxiang Lai, Jike Zhong, Yu-Jhe Li, Lan Wang, Chengzhi Liu, Youbao Tang, Ming Li, Xi Xiao, Xiaofeng Yang, Liang Zhao, Zheda Mai, Ruixi Fan",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2611.34778"
        },
        {
          "canon_id": "2612.04123",
          "title": "Variable-size Discovery and Representation of Atomic Propositions",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.04123",
            "arxiv": "https://arxiv.org/abs/2612.04123"
          },
          "published": "2026-12-02",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 6,
          "score": 1.6,
          "score_why": "추천 6 → +0.6 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "문장을 하나의 점으로만 압축하니 속뜻이 사라지는 문제",
            "easy1_desc": "기존의 문장 임베딩(Sentence embeddings) 방식은 문장이 아무리 복잡해도 무조건 하나의 고정된 크기 벡터로만 나타내는데요. 이렇게 하면 문장 안에 담긴 여러 가지 핵심 정보들이 하나의 점으로 뭉뚱그려지면서, 정작 중요한 내부 구조 정보가 손실된다는 문제가 생깁니다. 쉽게 말하면 문장의 복잡한 의미를 너무 단순하게 압축해서 표현하는 셈이에요.",
            "easy2_title": "문장을 조각내어 가변 크기로 담아내는 새로운 방식",
            "easy2_desc": "그래서 연구진은 원자적 명제 임베딩(APE)이라는 새로운 방식을 제안했는데요. 컴퓨터 비전의 객체 탐지 기술에서 아이디어를 얻은 슬롯 메커니즘을 활용해, 문장 속 명제들을 가변적인 크기의 벡터 꾸러미로 찾아내고 인코딩하는 겁니다. 이렇게 하면 훨씬 정교한 의미 파악이 가능해지는데, 별도의 미세 조정 없이도 기존의 15배나 큰 모델들과 비슷하거나 더 나은 성능을 보여준다고 주장했어요.",
            "topic": "문장의 내부 구조를 보존하기 위해 명제 단위로 분해하여 가변 크기 벡터로 표현하는 APE 모델에 대한 연구예요.",
            "one_line": "문장을 명제 단위로 분해해 가변 크기 벡터로 표현하는 APE 모델을 개발했어요.",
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
          "authors": "Francesco Ortame, Roberto Navigli",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.04123"
        },
        {
          "canon_id": "2612.06254",
          "title": "Rethinking Text Simplification Evaluation as Preference Learning",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.06254",
            "arxiv": "https://arxiv.org/abs/2612.06254"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 5,
          "score": 1.5,
          "score_why": "추천 5 → +0.5 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 평가 방식은 정답을 맞히는 데만 급급했어요",
            "easy1_desc": "최근 텍스트 단순화 기술을 평가할 때 사람이 매긴 점수나 읽기 수준 같은 절대적인 수치를 예측하는 방식을 주로 써왔는데요. 이게 왜 문제냐면, 단순화라는 게 사람마다 느끼는 주관적인 선호도가 다를 수 있는데 기존 방식은 그런 미묘한 차이를 담아내기 어렵다는 거예요. 쉽게 말하면, 정해진 정답을 맞히는 시험처럼 평가하다 보니 실제 사람이 느끼는 단순함의 정도를 제대로 반영하지 못했다는 말이에요.",
            "easy2_title": "사람의 선호도를 직접 배우는 방식으로 평가 기준을 바꿨어요",
            "easy2_desc": "그래서 연구진은 단순화 평가를 정답 맞히기가 아닌 선호도 학습 문제로 새롭게 정의하고, SIMPLE Score라는 평가 지표를 제안했는데요. 이 방식은 사람이 무엇을 더 단순하다고 느끼는지 그 선호도를 직접 학습해서 해석 가능한 품질 점수와 불확실성까지 함께 예측하는 겁니다. 결과적으로 기존 지표들보다 사람의 판단과 훨씬 더 잘 일치하고, 처음 보는 데이터에서도 안정적으로 작동한다는 장점이 있어요.",
            "topic": "텍스트 단순화 평가를 선호도 학습 문제로 재정의하여 성능을 높인 새로운 지표 SIMPLE Score에 대한 연구예요.",
            "one_line": "선호도 학습을 활용해 텍스트 단순화 평가 지표인 SIMPLE Score를 개발했어요.",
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
          "authors": "Michele Papucci, Felice Dell'Orletta, Giulia Venturi",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.06254"
        },
        {
          "canon_id": "2612.06090",
          "title": "SageVLA-A2: Zero-Shot Instruction Following with Unified Autoregressive Reasoning",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.06090",
            "arxiv": "https://arxiv.org/abs/2612.06090"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 5,
          "score": 1.5,
          "score_why": "추천 5 → +0.5 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "훈련 데이터가 어떻게 짜였느냐에 따라 모델이 무엇을 배우는지 결정되는데요",
            "easy1_desc": "연구진은 다양한 데이터를 하나로 묶는 통합 자귀회귀(autoregressive) 추론을 중심에 둔 로봇 파운데이션 모델(embodied foundation model)인 SageVLA-A2를 개발했는데요. 하나의 비전-언어 뼈대 안에서 긴 시각적 역사, 다중 모달 추론, 이산 행동을 같은 토큰 공간에서 다루고, 가벼운 흐름 일치 복호화기(flow-matching decoder)를 붙여 낮은 지연 시간으로 연속 제어를 하도록 만들었다는 겁니다. 과거 프레임을 바탕으로 완료된 단계와 장면 상태, 즉각적인 하위 작업을 구조화된 텍스트로 추론하는 동시에 미래 이미지와 행동을 예측해 물리적 역학과 목표 지향적 계획을 내면화하도록 설계했다는 말이에요.",
            "easy2_title": "따로 추가 훈련을 안 거쳐도 새로운 조작 작업을 제로샷으로 해냅니다",
            "easy2_desc": "약 1만 8천 시간의 로봇 시연 데이터와 300만 개의 다중 모달 질답 쌍으로 훈련을 거쳤는데요. ARX-ACONE과 ARX-LIFT2라는 사전 훈련 로봇을 이용해 대부분 처음 보는 물건과 무작위로 놓인 환경에서도 추가 파인튜닝 없이 완전히 새로운 조작 작업을 제로샷(zero-shot)으로 해낸다는 겁니다. 시각적 역사를 활용해 실패한 잡기를 스스로 복구하는 장점이 있는데, 대신 모델이 방대한 시연 데이터와 복잡한 다중 모달 구조에 의존해야 한다는 점도 같이 따라온다는 거예요.",
            "topic": "다양한 시각·행동 데이터를 하나의 자귀회귀 뼈대로 통합해 추가 학습 없이 새로운 로봇 조작 작업을 수행하는 SageVLA-A2 모델의 개발과 성능에 관한 내용이에요.",
            "one_line": "통합 자귀회귀 뼈대를 쓴 로봇 파운데이션 모델을 개발했어요.",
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
              "300",
              "8"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Haoxiang Ma, Jiahao Jiang, Liqun He, Xiaoxu Xu, Yuxiang Zhou, Ziyan He, Jiafei Cao, Jiaqi Peng, Hangxu Liu, Guosheng Li, Zhaxizhuoma, Hongtao Zhang, Yili Tang, Yunsong Zhou, Yang Tian, Junhao Cai, Yangkun Zhu, Yuan Gao, Xing Gao, Dongzhan Zhou, Ming Zhou, Chunhua Shen, Yao Mu, Weinan Zhang",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.06090"
        },
        {
          "canon_id": "2611.41695",
          "title": "Dynamics-Claw: Harnessing Streaming Video in the Physical 4D World",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2611.41695",
            "arxiv": "https://arxiv.org/abs/2611.41695"
          },
          "published": "2026-11-30",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 5,
          "score": 1.5,
          "score_why": "추천 5 → +0.5 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "물체가 시야에서 사라지면 어떻게 기억할지가 문제였는데요",
            "easy1_desc": "사람이 움직이면서 직접 찍는 동영상을 볼 때는 물체가 어디로 가고 어떻게 바뀌었는지를 계속 쫓아가야 하는데요, 문제는 물체가 화면 밖으로 사라지면 예전에 본 기억이 지금 상황과 맞지 않게 된다는 거예요. 과거의 기록은 맞을지몰라도 질문을 던진 그 순간의 장면을 제대로 설명하지는 못한다는 말입니다. 결국 흐름이 끊기지 않게 동영상을 이해하는 게 어려웠던 셈이에요.",
            "easy2_title": "그래서 4D 상태 그래프를 써서 동영상 속 물체와 상호작용을 추적해 봤더니",
            "easy2_desc": "연구진은 스트리밍 동영상을 이해하기 위해 다이내믹스 클로(Dynamics-Claw)라는 에이전트(작업을 수행하는 프로그램) 기반 틀을 내놓았는데요, 핵심은 시간의 흐름에 따라 물체의 상태와 상호작용을 연결해 주는 4D 상태 그래프를 만들어서 구조화된 맥락으로 쓴다는 거예요. 관찰 루프와 질문 루프를 돌려가며 상태를 업데이트하고 필요한 정보를 찾아내도록 만들었는데요, 유클리드 벤치(UCS-Bench)와 오보에스 벤치(OVO-S-Bench), 비욘드3디(Beyond3D) 세 가지 벤치마크(성능 평가 기준)에서 모두 가장 높은 정확도를 기록했다는 장점이 있습니다. 대신 그래프에 접근하고 이벤트를 처리하는 복잡한 연산 과정을 거쳐야 한다는 점도 같이 따라온다는 겁니다.",
            "topic": "물체가 화면 밖으로 사라지는 상황에서도 스트리밍 동영상을 정확히 이해하기 위해 4D 상태 그래프와 에이전트 틀을 활용한 다이내믹스 클로(Dynamics-Claw)를 개발하고 성능을 평가한 연구예요.",
            "one_line": "스트리밍 동영상 이해를 위한 4D 상태 그래프 에이전트를 개발했어요.",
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
          "authors": "Runyu Chen, Peiwei Lin, Gaohui Liang, Li Luo, Liang Fan, Rongxin Gao, Xiaotong Tu, Yue Huang, Yuzhi Huang, Xinghao Ding, Kairun Wen",
          "categories": [],
          "comments": 2,
          "pdf": "https://arxiv.org/pdf/2611.41695"
        },
        {
          "canon_id": "2612.06312",
          "title": "Training Expressive Video Diffusion World Models from Scratch in Under 50 GPU Hours",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.06312",
            "arxiv": "https://arxiv.org/abs/2612.06312"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 4,
          "score": 1.4,
          "score_why": "추천 4 → +0.4 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "그동안 영상 확산 모델을 만들려면 돈과 시간이 너무 많이 들었어요",
            "easy1_desc": "역동적인 환경 속 복잡한 상호작용을 흉내 내는 세계 모델(world model)을 키우려면 자율회귀 비디오 확산 방식이 좋다고 하는데요, 문제는 기존 모델들은 학습하는 데 비용이 엄청나게 많이 든다는 거예요. 그래서 오픈소스 연구는 보통 이미 있는 모델을 살짝 고쳐 쓰거나 추론 단계에서만 머물러야 했다는 말이에요. 쉽게 말하면, 비용 벽이 너무 높아서 처음부터 새로 만드는 게 사실상 힘들었다는 셈이에요.",
            "easy2_title": "처음부터 다시 짜서 50 GPU 시간도 안 걸려 해냈어요",
            "easy2_desc": "그래서 연구진은 마인크래프트(Minecraft) 세계 모델을 아주 적은 계산 자원으로도 효율적으로 키워낼 수 있는 WDDQ라는 학습 방법을 들고 나왔는데요, 압축률이 높은 오토인코더랑 인과관계 확산 디코더를 붙이고 마스크 예측기와 확산 모델을 섞은 구조를 썼다는 거예요. 그 결과, 미리 학습된 시각 인코더를 깎아 쓰거나 3D 위치 정보를 따로 끌어다 쓰지도 않고 50 GPU 시간이 채 안 되는 적은 자원으로 기존 오픈소스 모델들을 뛰어넘는 결과를 냈다고 하네요. 빨라진다는 장점이 있는데, 대신 특정 환경에 맞춘 기술을 그대로 가져다 쓰기보다 처음부터 새로 짜야 한다는 제약도 같이 따라온다는 겁니다.",
            "topic": "마인크래프트 환경에서 적은 컴퓨팅 자원으로 효율적으로 학습할 수 있는 비디오 확산 세계 모델 학습 방법인 WDDQ를 개발하고 검증한 연구예요.",
            "one_line": "50 GPU 시간 미만으로 효율적인 비디오 확산 세계 모델을 학습시켰어요.",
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
          "authors": "Jerry Xiong, Ying Shen, Ismini Lourentzou",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.06312"
        },
        {
          "canon_id": "2612.04946",
          "title": "Predict the Product, Not the Observation: Product-Level World Models for Coding Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI",
            "허깅페이스"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04946",
            "hf": "https://huggingface.co/papers/2612.04946"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 4,
          "score": 1.4,
          "score_why": "추천 4 → +0.4 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "코딩 에이전트가 그동안 뭘 잘못 보고 있었냐면요",
            "easy1_desc": "연구진은 기존의 대형 언어 모델(LLM) 기반 코딩 에이전트가 주로 다음 관찰 결과만 예측해 왔다고 봤는데요, 문제는 코딩할 때 단순한 화면 변화나 지역 테스트 결과가 실제 프로그램의 버그 해결 여부를 제대로 보여주지 못한다는 거예요. 뭔 소리냐면, 코드가 고쳐졌든 아니 똑같은 확인 메시지가 뜨거나 사내 테스트가 실제 결과와 어긋날 때가 많다는 말입니다.",
            "easy2_title": "결과물 상태를 미리 예측하게 했더니 성공률이 올랐는데요",
            "easy2_desc": "그래서 연구진은 화면 속 관찰 대신 코드의 최종 결과물, 즉 공식 테스트 통과 여부나 프로그램 동작을 직접 예측하는 프리비전(PreVision)이라는 학습 방식을 제안했는데요, 훈련 과정에서 에이전트가 직접 검증된 결과 예측을 추론 과정에 넣도록 가르쳤더니 스스로 결과를 예상하고 행동하게 되었다는 겁니다. 실제 프로더블유엠 벤치(ProWM-Bench)에서 시험해 봤더니, 에이전트만 훈련했을 때보다 에스더블유이-엠엠(SWE-MM)에서는 10.4퍼센트 포인트, 에스더블유이-리벤치 브이투 앤 스케일이에스더블유(SWE-rebench V2 + ScaleSWE)에서는 7.7포인트만큼 성공률이 올랐다는 장점이 있는가 하면, 결과물 예측 능력도 같이 좋아졌다는 점을 보여준다는 거예요. 쉽게 말하면, 에이전트가 결과물을 직접 그리며 생각하게 만들었더니 작업 완료 능력이 좋아졌다는 셈이에요.",
            "topic": "코딩 에이전트의 성능을 높이기 위해 다음 관찰 대신 실제 프로그램의 결과물 상태를 예측하는 세계 모델 학습법을 제안한 연구예요.",
            "one_line": "결과물 상태를 예측하는 코딩 에이전트 학습법 제안",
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
          "authors": "Qingyao Li, Xinyi Dai, Di Yin, Xing Sun, Weiwen Liu, Weinan Zhang, Yong Yu",
          "categories": [
            "cs.AI",
            "cs.SE"
          ],
          "comments": 2,
          "pdf": "https://arxiv.org/pdf/2612.04946"
        },
        {
          "canon_id": "2612.06314",
          "title": "ScaleTok: How Should Latent Token Budgets Scale for Diffusion Transformers?",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.06314",
            "arxiv": "https://arxiv.org/abs/2612.06314"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 2,
          "score": 1.2,
          "score_why": "추천 2 → +0.2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "고해상도 이미지일수록 연산량이 걷잡을 수 없이 커졌거든요",
            "easy1_desc": "연구진은 생성형 비전 모델을 다양한 해상도와 비율로 학습시킬 때, 표준 패치 기반 토크나이저를 쓰면 비용이 너무 많이 든다는 점을 지적했어요. 이미지 면적이 넓어질수록 시각 토큰 수는 늘어나는데, 확산 트랜스포머(DiT) 안에서 셀프 어텐션 점수를 계산하는 비용은 토큰 수의 제곱으로 불어난다는 겁니다. 뭔 소리냐면, 화면이 커질수록 계산해야 할 양이 너무 많아져서 다루기 힘들어진다는 말이에요.",
            "easy2_title": "시각 토큰을 면적의 제곱근만큼만 늘려도 화질을 지킬 수 있답니다",
            "easy2_desc": "그래서 연구진은 패치 격자와 잠재 시퀀스 길이를 떼어놓은 연속형 비전 토크나이저 'ScaleTok'을 만들었는데요, 이를 통해 네 가지 ImageNet-1K 해상도에서 토큰 배분 방식을 비교해 봤어요. 해봤더니 시각 토큰 예산을 이미지 면적의 제곱근에 맞춰 키워도 재구성 충실도와 생성 품질을 그대로 유지할 수 있었다는 거예요. 512x512 크기에서 256개의 텍스트 토큰 위치를 두고 제곱근 방식을 썼더니, 토큰을 절반만 쓰고도 선형 방식과 비슷한 수준의 재구성 충실도를 냈고 노이즈 제거 단계당 DiT-XL 비용도 대략 절반으로 줄어드는 장점이 있는 반면, 선형 배분에서는 오히려 역효과가 나기도 한다는 점을 함께 밝혔습니다.",
            "topic": "생성형 비전 모델에서 해상도에 따라 잠재 토큰 예산을 어떻게 늘려야 하는지를 다룬 연구예요.",
            "one_line": "면적 제곱근에 맞춘 토큰 배분법을 제안했어요.",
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
          "authors": "Yusuf Dalva, Arpit Bansal, Ashwini Pokle, Peyman Milanfar, Mauricio Delbracio",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.06314"
        },
        {
          "canon_id": "2612.06302",
          "title": "Self-Reinforcing Creativity in Diffusion Generative Models",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.06302",
            "arxiv": "https://arxiv.org/abs/2612.06302"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 2,
          "score": 1.2,
          "score_why": "추천 2 → +0.2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 확산 모델은 새로운 걸 만들어내는 창의성이 부족했거든요",
            "easy1_desc": "연구진은 확산 모델(Diffusion Generative Models)이 학습 데이터 범위를 넘어선 이미지를 만들어내는 것처럼 보여도 실제 창의적 한계는 여전하다고 봤는데요. 새로운 의미와 참신함을 동시에 만들어내는 능력이 아직 부족하다는 말이에요. 뭔 소리냐면, 기존 모델은 결국 원래 배웠던 틀 안에서 크게 벗어나지 못한다는 겁니다.",
            "easy2_title": "외부 도움 없이 스스로 모델의 참신함을 보상해서 창의성을 키워봤습니다",
            "easy2_desc": "그래서 연구진은 모델 자신이 만든 원래 결과물과 거리감을 두도록 보상하면서, 동시에 쿨백-라이블러(KL) 페널티로 사전 학습된 분포와 너무 멀어지지 않게 잡는 미세 조정 방법을 제안했는데요. 외부 지도나 보상 함수 없이도 화질은 그대로 지키면서 훨씬 새로운 이미지를 만들어낸다는 장점이 있어요. 다만 기존 강화학습 방법을 그대로 쓸 수 있다는 확장성이 있는 반면, 모델 자체의 신호에만 의존한다는 점도 같이 따라온다는 겁니다.",
            "topic": "확산 모델이 외부 지도 없이도 자신의 참신함 신호를 보상 삼아 창의적 이미지를 스스로 만들어내도록 미세 조정하는 방법론에 대한 연구예요.",
            "one_line": "확산 모델이 스스로 참신함을 보상해 창의적 이미지를 만들도록 미세 조정하는 방법을 제안했어요.",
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
              "one_line 52자"
            ],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Maya Vishnevsky, Shelly Golan, Guy Ohayon, Daniel Cohen-Or, Or Patashnik",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.06302"
        },
        {
          "canon_id": "2612.06298",
          "title": "DDMD-V: Distilling Uniform Discrete Diffusion Models into a One-Step Video Generator",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.06298",
            "arxiv": "https://arxiv.org/abs/2612.06298"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 2,
          "score": 1.2,
          "score_why": "추천 2 → +0.2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "여러 번 고쳐야 하는 번거로움을 없애야 했다",
            "easy1_desc": "이산 확산 모델(Discrete diffusion)이 영상 생성에서 좋은 성능을 내고 있지만, 여전히 여러 번 반복해서 다듬는 과정을 거쳐야 하거든요. 그래서 지연 시간이 짧아야 하는 실시간 영상 생성에는 쓰기 어렵다는 한계가 있었는데요. 수만 개의 범주형 변수가 공간 구조와 시간 흐름을 한 번에 맞추는 게 비디오 생성에서는 특히나 까다롭기 때문입니다. 쉽게 말하면, 여러 번 고치는 단계를 거치지 않고 한 번에 그럴듯한 영상을 뽑아내기가 어렵다는 말이에요.",
            "easy2_title": "한 번에 영상을 만드는 증류 프레임워크를 만들었다",
            "easy2_desc": "연구진은 그래서 유니폼 이산 확산 비디오 생성(uniform discrete diffusion video generation)을 한 번에 해내는 증류 프레임워크인 DDMD-V를 선보였는데요. 학생 모델이 교사 모델의 오염 경로를 따라가며 분포를 맞추도록 하고, 공간과 시간을 아우르는 적대적 규제화(adversarial regularization)를 더해 여러 토큰의 배치를 다듬었다는 겁니다. 그 결과 교사 모델과 비슷한 성능을 내면서도 계산 횟수를 크게 줄였다는 장점이 있는데, 대신 모델 증류 과정을 세밀하게 설계해야 한다는 조건이 따른다는 거예요. 쉽게 말하면, 화질은 그대로 유지하면서 훨씬 빠르게 영상을 만들어내는 셈이에요.",
            "topic": "연구진은 이산 확산 모델을 한 번에 영상을 만드는 생성기로 압축하는 DDMD-V 프레임워크를 개발하고, 그 성능을 확인했어요.",
            "one_line": "이산 확산 비디오 모델을 단 한 번의 통과로 생성하도록 압축함",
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
          "authors": "Jinbin Bai, Yuanzhi Zhu, Zheng Lu, Aosong Feng, Zijian Zhou, Jason Li, Ming-Hsuan Yang",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.06298"
        },
        {
          "canon_id": "2612.06161",
          "title": "NetHack+: A Configurable Environment for Long-Horizon Agent Research",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.06161",
            "arxiv": "https://arxiv.org/abs/2612.06161"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 2,
          "score": 1.2,
          "score_why": "추천 2 → +0.2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 넷학 환경은 길게 내다보는 판단이 워낙 어려웠는데요",
            "easy1_desc": "강화학습이나 언어모델 에이전트를 써도 긴 호흡의 결정을 내리기 까다로운 벤치마크였다는 건데요. 문제는 게임 주변 인프라가 턱없이 부족해서 연구하기가 번거로웠다는 말이에요. 쉽게 말하면, 도구가 마땅치 않아 에이전트의 실력을 제대로 키우기 어려웠던 셈이에요.",
            "easy2_title": "그래서 상태 저장이 되는 새로운 엔진과 탐색 알고리즘을 만들었는데요",
            "easy2_desc": "연구진은 게임 상태를 저장하고 불러오거나 난이도를 바꿀 수 있는 넷학 플러스를 선보였는데요. 저장된 지점을 골라 탐색을 이끄는 오케스트레이터 기반 알고리즘을 써봤더니 성능이 크게 좋아졌다는 거예요. 여러 번 시도할 때 단일 목숨 기준보다 훨씬 높은 점수를 냈다는 장점이 있는데, 대신 완벽한 시야가 없을 때는 성능이 조금 떨어진다는 점도 같이 나타난다는 겁니다.",
            "topic": "길게 내다보는 결정을 돕기 위해 상태 저장 기능과 탐색 알고리즘을 더한 새로운 넷학 환경을 소개한 내용이에요.",
            "one_line": "상태 저장과 탐색 알고리즘을 더한 향상된 넷학 환경을 개발했어요.",
            "topic_tag": "AI 에이전트·도구",
            "limit": "완전한 시야가 아닐 때 성능이 낮아지는 한계가 있어요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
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
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Jonathan Liu, Alex L. Zhang, Seth Karten",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.06161"
        },
        {
          "canon_id": "2612.06003",
          "title": "Towards Training Your Language Flow Model from Scratch",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.06003",
            "arxiv": "https://arxiv.org/abs/2612.06003"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 2,
          "score": 1.2,
          "score_why": "추천 2 → +0.2 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "왜 언어 모델에 플로우 방식을 제대로 안 써봤나 했더니",
            "easy1_desc": "연구진은 토큰이 노이즈가 낀 임베딩에서 원래 글로 풀려나는 시점을 꼼꼼히 따져보고, 텍스트의 딱 떨어지는 특성에 맞춘 대규모 언어 플로우 모델 학습법을 짜봤는데요. 이렇게 만든 FLUNG 8B 모델을 오직 오픈소스 데이터와 대략 1T(조) 개에 달하는 텍스트 토큰으로 베리에이셔널 플로우 매칭 방식을 써서 직접 훈련해 봤다는 겁니다. 뭔 소리냐면, 그동안 개념 증명 수준에 머물렀던 언어 플로우를 진짜 쓸 만한 범용 언어 모델 수준으로 끌어올리려고 밑바닥부터 판 셈이에요.",
            "easy2_title": "처음부터 바닥을 다져 만들었더니 속도도 품질도 다 잡았다는 거예요",
            "easy2_desc": "그렇게 만든 모델을 1B(십억) 크기에서 똑같은 데이터와 토크나이저를 써서 기존 이산 확산 방식과 나란히 비교해 봤는데요. 동시에 여러 글자를 풀어내는 병렬 디코딩을 할 때 플로우 모델이 품질을 훨씬 잘 지킨다는 점을 확인했다는 겁니다. 수학 문제 풀이나 코드 생성, 지시어 따르기 같은 곳에서도 기존 오픈소스 이산 확산 모델들과 견줄 만한 성능을 보여주는데요. 여기에 증류 과정을 거치면 전체 모델보다 최대 13배까지 속도가 빨라진다는 장점도 있는데, 대신 모델을 처음부터 새로 훈련해야 한다는 까다로운 조건도 같이 따라온다는 겁니다.",
            "topic": "언어의 특성을 반영한 대규모 언어 플로우 모델을 처음부터 훈련하는 확장 가능한 방법을 제안하고 그 성능을 확인한 연구예요.",
            "one_line": "언어 플로우 모델을 처음부터 훈련하는 확장 가능한 방법을 제안했어요.",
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
          "authors": "Adnen Abdessaied, Ravichandra Addanki, Axel Sauer, Dustin Podell, Robin Rombach",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.06003"
        },
        {
          "canon_id": "2612.06293",
          "title": "Not All Tokens Are Worth Seeing: The Role of Background Tokens in Object-Centric Video Reasoning",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.06293",
            "arxiv": "https://arxiv.org/abs/2612.06293"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 1,
          "score": 1.1,
          "score_why": "추천 1 → +0.1 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "영상 속 물체만 보면 AI가 질문을 잘 못 풀더라고요",
            "easy1_desc": "영상 언어 모델(VLM)이 물체의 움직임이나 상호작용을 이해할 때, 물체만 남기고 배경을 다 지운 영상으로도 충분히 답할 수 있을지 연구진이 확인해 봤는데요. 실험 결과 물체 정보만으로는 부족했고, 물체 주변의 배경 토큰까지 함께 봐야 성능이 제대로 나온다는 사실을 알아냈습니다. 뭔 소리냐면, 비전 인코더가 물체 정보를 주변 토큰에 분산시켜 저장하기 때문에 주변부까지 함께 입력해야 한다는 말이에요.",
            "easy2_title": "주변 토큰을 골라내는 할로톡으로 속도와 효율을 잡았어요",
            "easy2_desc": "그래서 연구진은 물체 위치를 예측해 주변 토큰인 '할로(halo)'만 남기고 나머지는 버리는 할로톡(HaloTok)이라는 방식을 제안했는데요. 이 방식을 썼더니 기존 모델과 성능은 비슷하면서도 토큰 수는 절반 수준으로 줄었고, 학습 속도는 최대 2배까지 빨라졌다고 주장했습니다. 쉽게 말하면, 영상에서 꼭 필요한 정보만 골라내어 모델의 부담을 덜어준 셈이에요.",
            "topic": "영상 언어 모델이 물체 중심의 추론을 수행할 때 배경 토큰이 수행하는 역할과 이를 활용한 효율적인 토큰 가지치기 기법을 연구했어요.",
            "one_line": "영상 언어 모델의 효율을 위해 물체 주변 토큰을 활용하는 가지치기 기법을 개발했어요.",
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
          "authors": "Saman Motamed, Minghao Chen, Luc Van Gool, Iro Laina",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.06293"
        },
        {
          "canon_id": "2612.05100",
          "title": "From Intervention to Skill: Evolving Small--large Language Model Collaboration",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.05100",
            "arxiv": "https://arxiv.org/abs/2612.05100"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 1,
          "score": 1.1,
          "score_why": "추천 1 → +0.1 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "매번 똑같은 도움만 받고 끝나는 게 문제였습니다",
            "easy1_desc": "연구진은 작은 언어 모델과 큰 언어 모델이 함께 일할 때, 그때그때 필요한 도움만 받고 끝나서 큰 모델이 준 도움의 가치가 오래 남지 않는다는 점을 지적했는데요. 기존 방식들은 현재 상호작용 속에서만 역할을 나누다 보니 과거에 도움을 받았던 경험이 다음으로 이어지지 않는다는 말이에요. 뭔 소리냐면, 매번 똑같은 상황에서 큰 모델을 다시 불러야 하니 효율을 온전히 살리지 못했다는 겁니다.",
            "easy2_title": "큰 모델의 개입을 재사용 가능한 기술로 바꿨습니다",
            "easy2_desc": "그래서 연구진은 인터벤션 투 스킬(I2S)이라는 방법을 도입해 큰 모델이 개입했던 기록을 다시 쓸 수 있는 기술로 바꿨는데요. 퀸(Qwen) 계열과 딥시크(DeepSeek), 제미나이(Gemini) 같은 모델들을 ALFWorld와 웹숍(WebShop), 사이언스월드(ScienceWorld)에서 시험해 봤더니, 태스크 품질이 스킬젠(SkillGen)보다 최대 27.1점까지 좋아지고 가중 토큰 사용량은 최대 63.2%까지 줄어드는 결과로 나타났어요. 쉽게 말하면, 옛날에 도움받은 경험이 쌓여서 나중에는 큰 모델을 덜 찾게 되면서도 일의 질은 더 높아진다는 셈이에요.",
            "topic": "작은 언어 모델과 큰 언어 모델의 협력 과정에서 과거의 개입을 재사용 가능한 기술로 바꾸어 협업 능력을 진화시키는 방법인 I2S를 연구진이 제안했습니다.",
            "one_line": "큰 모델의 개입 기록을 재사용 기술로 바꿔 협업 효율을 높였어요.",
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
          "authors": "Zhenning Shi, Ran Wei, Ning Song, Yongqi Li",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.05100"
        },
        {
          "canon_id": "2612.03699",
          "title": "Beyond Correspondence: Cross-View Robot State Geometric Similarity from VGGT-Ω",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.03699",
            "arxiv": "https://arxiv.org/abs/2612.03699"
          },
          "published": "2026-12-02",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 1,
          "score": 1.1,
          "score_why": "추천 1 → +0.1 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "시점이나 환경이 달라도 로봇 상태를 알아야 하는데 그게 엉켰거든요",
            "easy1_desc": "로봇을 조작할 때는 눈에 보이는 작은 물체의 모양이나 접촉 상태를 정확히 아는 게 중요한데요, 카메라 위치나 조명이 바뀌어도 흔들리지 않으면서 물체가 어떻게 움직였는지는 정확히 잡아내는 방법이 필요합니다. 원래는 깊이 정보나 픽셀 간 일치 맵을 계산해서 비교해 봤지만, 관심 있는 물체만 떼어내지 못하고 배경까지 통째로 섞이는 바람에 중요한 디테일이 흐려진다는 문제가 있었거든요. 쉽게 말하면, 배경 때문에 진짜 봐야 할 로봇의 변화가 묻혀 버렸다는 말이에요.",
            "easy2_title": "미리 학습된 특징을 가볍게 골라내서 기하학적 상태를 비교해 봤습니다",
            "easy2_desc": "그래서 연구진은 미리 학습된 비전 모델인 VGGT-오메가(VGGT-Ω) 특징을 활용해 가벼운 감독 학습만으로도 기하학적 상태의 유사도를 알아낼 수 있는 엘펙스(LPEGS)라는 비교 장치를 제안했는데요, 복잡한 연산 없이도 중요한 정보만 쏙쏙 골라낸다는 장점이 있습니다. 가상 데이터로 실험해 보니 카메라 각도나 조명이 마구 바뀌어도 물리적 변화를 아주 잘 민감하게 잡아낸다는 걸 확인했는데요, 대신 이 방법은 사전에 학습된 특정 모델의 특징 구조에 성능이 기대게 된다는 점도 함께 따른다는 겁니다. 쉽게 말하면, 기존 대형 모델의 뼈대를 그대로 쓰면서 핵심만 가볍게 뽑아 쓰는 셈이에요.",
            "topic": "사전 학습된 기하학적 트랜스포머의 특징을 활용해 시점 변화에 강한 로봇 상태 유사도 측정 방법(LPEGS)을 제안하고 그 성능을 검증한 내용이에요.",
            "one_line": "시점 변화에 강한 로봇 상태 유사도 측정 장치(LPEGS)를 개발했어요.",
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
          "authors": "Tsun-Yi Yang, Ishan Khatri, Michael Arthur Leopold Pearce, Jarrod Lewis Williams, Thomas J. Cashman",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.03699"
        },
        {
          "canon_id": "2612.03578",
          "title": "Complete3D: Unified 3D Scene Reconstruction and Completion",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.03578",
            "arxiv": "https://arxiv.org/abs/2612.03578"
          },
          "published": "2026-12-02",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 1,
          "score": 1.1,
          "score_why": "추천 1 → +0.1 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "가려진 부분 때문에 3D 환경을 온전히 만들기 어려웠어요",
            "easy1_desc": "로봇이나 인공지능이 활동하려면 주변을 3D로 완벽하게 구현해야 하는데, 실제 환경을 찍으면 가려진 곳이 많아 데이터가 비어 있거든요. 기존 방식들은 보이는 곳만 복원하거나, 아예 없는 부분을 채우려다 원래 있던 모양까지 망가뜨리는 문제가 있었어요. 쉽게 말하면, 정확하게 복원하면서도 빈 곳을 자연스럽게 채우는 기술이 부족했다는 말이에요.",
            "easy2_title": "보이는 곳은 지키고 빈 곳은 채우는 통합 모델을 만들었어요",
            "easy2_desc": "연구진은 Complete3D라는 통합 프레임워크를 개발해서, 보이는 영역은 그대로 유지하면서 빈 공간만 똑똑하게 채우도록 했는데요. 관측된 데이터와 예측 데이터를 구분해서 처리하고, 추가적인 최적화 과정 없이도 학습된 지식을 활용해 빈 곳을 완성하는 방식이에요. 그 결과 ScanNet++ 데이터셋에서 관측 영역의 오차를 22.6% 줄이고, 보이지 않던 영역의 복원 성능도 7.1% 포인트 높였다고 주장했어요.",
            "topic": "Complete3D는 관측된 3D 데이터의 손실을 최소화하면서 빈 공간을 자연스럽게 채워 로봇 시뮬레이션 환경을 구축하는 통합 프레임워크예요.",
            "one_line": "3D 환경 복원과 빈 공간 채우기를 통합한 Complete3D를 개발했어요.",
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
          "authors": "Zirui Wang, Weikai Huang, Jieyu Zhang, Xiang Li, James M. Rehg, Zhongzheng Ren",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.03578"
        },
        {
          "canon_id": "2612.03383",
          "title": "D^2RO: Local-Global Dual-Relation Reading Order Prediction in End-to-End Document Layout Analysis",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.03383",
            "arxiv": "https://arxiv.org/abs/2612.03383"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 1,
          "score": 1.1,
          "score_why": "추천 1 → +0.1 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "문서 읽는 순서를 한 가지 방식으로만 풀려니 한계가 있었어요",
            "easy1_desc": "문서 안의 요소들을 사람 읽는 순서대로 맞추는 기술은 단순하고 빨라서 주목을 받아 왔는데요, 기존 방식들은 전체 순서를 하나의 납작한 관계로만 다루다 보니 좁은 범위와 넓은 범위의 단서를 한꺼번에 섞어 버린다는 문제가 있었어요. 뭔 소리냐면, 줄 바꿈 같은 가까운 순서와 페이지 전체의 큰 흐름을 구분하지 못했다는 말이에요. 결국 복잡한 문서에서는 순서가 꼬이기 쉽다는 한계가 있었다고 볼 수 있습니다.",
            "easy2_title": "가까운 관계와 먼 관계를 따로 쪼개어 풀었더니 더 정확해졌어요",
            "easy2_desc": "그래서 연구진은 D^2RO라는 방식을 제어해, 바로 다음 요소를 찾는 지역적 관계와 전체적인 순서를 잡는 전역적 관계를 나누어 함께 예측하도록 만들었는데요, 후속 요소를 상대적 관계로 이어 주는 모듈을 써서 두 흐름을 조율했다고 해요. 복잡한 현실 문서에서도 네 점짜리 상자를 써서 일그러짐에 버틴다는 장점이 있는데, 대신 모델 구조가 두 가지 관계를 동시에 다뤄야 해서 복잡해진다는 점도 같이 따라온다는 겁니다. 쉽게 말하면, 읽기 순서 편집 거리(Edit Distance)를 줄이면서 문서가 어려워질수록 이전 최고 방식보다 격차가 18.99%에서 41.38%까지 벌어지는 결과를 보여 줬다는 셈이에요.",
            "topic": "문서 내 요소의 위치 찾기와 읽기 순서 예측을 계층적인 두 가지 관계(지역적·전역적)로 나누어 처리하는 D^2RO 프레임워크를 제안한 내용이에요.",
            "one_line": "지역과 전역 관계를 나누어 문서 읽기 순서를 예측하는 D^2RO를 제안했어요.",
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
          "authors": "Jiyu Zhuang, Yongkun Du, Cheng Cui, Tingquan Gao, Changda Zhou, Xueqing Wang, Ting Sun, Yi Liu, Pinxuan Chen, Zhixian Li, Zhineng Chen",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.03383"
        },
        {
          "canon_id": "2612.03276",
          "title": "EmbodiEvo: Continual Experience Evolution for Self-Improving Embodied Agents",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.03276",
            "arxiv": "https://arxiv.org/abs/2612.03276"
          },
          "published": "2026-12-02",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 1,
          "score": 1.1,
          "score_why": "추천 1 → +0.1 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "환경이 바뀔 때 예전 경험이 쓸모없어지는 게 문제였는데요",
            "easy1_desc": "환경과 임무가 계속 바뀌면 이전에 써먹던 경험이 안 먹힐 때가 많아서 체화된 에이전트(Embodied Agent)가 경험을 계속 발전시켜야 하는데요. 문제는 경험들이 서로 얽혀 있어서 하나만 고치면 다른 것까지 엉킨다는 거예요. 뭔 소리냐면 경험 따로 관계 따로 고치는 게 아니라 둘을 같이 바꿔야 한다는 말이에요.",
            "easy2_title": "경험과 관계를 함께 고치는 프레임워크를 만들어 성능을 높였다고 해요",
            "easy2_desc": "그래서 연구진은 실행 피드백으로 경험을 계속 발전시키는 엠보디에보(EmbodiEvo)라는 자기 개선 프레임워크를 내놨는데요. 이 방식은 경험과 그 관계를 그래프로 나타내고 실행 궤적과 사용 피드백을 바탕으로 둘을 같이 업데이트한다는 거예요. 실험을 해봤더니 EB-해비타트(EB-Habitat), EB-알프레드(EB-ALFRED), 엠보디드씨엘벤치(EmbodiedCLBench) 벤치마크에서 가장 센 기존 방식보다 성공률이 각각 9.0%, 5.7%, 10.0% 더 높게 나왔다고 합니다.",
            "topic": "체화된 에이전트(Embodied Agent)가 환경 변화에 맞춰 경험과 그 관계를 함께 진화시켜 성능을 높이는 엠보디에보(EmbodiEvo) 프레임워크에 대한 내용이에요.",
            "one_line": "경험과 관계를 함께 진화시키는 엠보디에보 프레임워크를 개발했어요.",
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
          "authors": "Zhifeng Gu, Ying Chen, Zhe Hu, Rui Jiang, Zhengjie Zhang, Lei Yi, Wenwei Zhang, Yixiao Ge, Bing Wang",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.03276"
        },
        {
          "canon_id": "2612.02329",
          "title": "PhysGenHOI: Physics-Conditioned Hand-Object Interaction Video Generation",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.02329",
            "arxiv": "https://arxiv.org/abs/2612.02329"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 1,
          "score": 1.1,
          "score_why": "추천 1 → +0.1 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "눈에 보기 그럴듯해도 물리 법칙은 안 맞았거든요",
            "easy1_desc": "기존 비디오 생성 모델들은 손과 물체가 어우러지는 모습을 그릴 수는 있었는데요, 물체의 특성이나 물리적 조건에 따라 결과가 달라져야 하는데 눈에 보이는 모양만 쫓다 보니 실제 물리 법칙과는 맞지 않는다는 문제가 있었거든요. 뭔 소리냐면, 같은 손동작이라도 물건의 무게나 성질에 따라 다르게 반응해야 하는데 그게 엉성했다는 말이에요. 결국 손의 움직임과 물건의 반응이 물리적 조건에 딱 맞도록 함께 만들어내는 게 핵심 과제였다는 겁니다.",
            "easy2_title": "물리 조건을 미리 계산하고 비디오 모델에 넣었더니",
            "easy2_desc": "그래서 연구진은 PhysGenHOI라는 틀을 내놓았는데요, 먼저 물리적 추론으로 프로그램을 짜고 시뮬레이션에서 검증한 다음 상호작용 방식에 맞는 손 동작을 찾아 물체에 맞췄다고 해요. 이렇게 시뮬레이션된 물체 반응과 손 동작을 합친 PhysState라는 걸 만들어서 미리 학습된 비디오 모델의 조건으로 썼다는 겁니다. 물리 보상 최적화를 더해 배경은 그대로 유지하면서 손과 물체의 움직임이 물리 상태를 잘 따르도록 만들었다는 장점이 있는데요, 대신 복잡한 물리 계산 과정을 거쳐야 한다는 점도 함께 따라온다는 겁니다.",
            "topic": "물리적 조건과 일치하는 손과 물체의 상호작용 비디오를 만들기 위해 물리 추론과 시뮬레이션을 활용한 PhysGenHOI 프레임워크를 제안하는 내용이에요.",
            "one_line": "물리 조건을 반영한 손-물체 상호작용 비디오 생성 모델을 제안했어요.",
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
          "authors": "Binzhu Xie, Sicheng Zhang, Hao Xu, Donghao Zhou, Muzammal Naseer, Pheng-Ann Heng, Shi Qiu",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.02329"
        },
        {
          "canon_id": "2612.02323",
          "title": "A transductive framework for boosting zero-shot out-of-distribution detection",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.02323",
            "arxiv": "https://arxiv.org/abs/2612.02323"
          },
          "published": "2026-12-01",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 1,
          "score": 1.1,
          "score_why": "추천 1 → +0.1 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존에는 테스트 데이터를 하나씩 따로따로 처리했는데요",
            "easy1_desc": "시각-언어 모델(VLM) 기반의 제로샷 이미지 분류 방식은 원래 테스트 샘플을 각각 독립적으로 다뤄왔거든요. 최근에는 정답 데이터가 부족하니까 레이블이 없는 전체 테스트 세트의 정보를 한꺼번에 끌어다 써서 성능을 높이는 전환 학습 방식을 쓰기 시작했다는 겁니다. 하지만 기존 방법들은 모든 테스트 샘플이 알고 있는 클래스에 속한다는 닫힌 집합 가정 아래서만 만들어졌다는 한계가 있어요. 뭔 소리냐면, 실제로는 모르는 데이터가 섞여 들어오는 열린 환경에서는 제대로 작동하기 어렵다는 말이에요.",
            "easy2_title": "모르는 데이터가 섞여도 잘 잡아내는 새로운 방식을 제안했습니다",
            "easy2_desc": "연구진은 엉뚱한 분포 밖(OOD) 샘플이 테스트 세트를 오염시키는 열린 환경에서 제로샷 전환 추론을 처음으로 다뤄봤는데요. 기존 방법들에는 명확한 분포 밖 감지 기능이 없다는 걸 확인하고, 기존 분류기들과 함께 쓸 수 있는 TACO라는 다목적 프레임워크를 제안했다는 겁니다. 이 방식을 쓰면 특히 특정 감지 기준값을 정했을 때 분포 밖 감지 성능이 크게 올라간다는 장점이 있는데요, 대신 여러 벤치마크를 거쳐야 하므로 검증 과정이 복잡해질 수 있다는 점도 같이 따라온다는 겁니다. 쉽게 말하면, 모르는 데이터가 섞여 있어도 성능이 떨어지지 않도록 든든하게 받쳐 주는 셈이에요.",
            "topic": "시각-언어 모델을 이용한 제로샷 전환 추론에서 모르는 데이터가 섞여 들어올 때 성능을 높이기 위해 TACO 프레임워크를 제안하고 검증한 연구예요.",
            "one_line": "열린 환경의 분포 밖 감지를 위한 TACO 프레임워크를 제안하고 검증했어요.",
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
          "authors": "Matheus V. Todescato, Galadrielle Humblot-Renaux, Thomas B. Moeslund, Joel L. Carbonera",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.02323"
        },
        {
          "canon_id": "2611.40308",
          "title": "Same Answer, Different Evidence: Visual Dependence Rewards for Test-Time Reinforcement Learning",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2611.40308",
            "arxiv": "https://arxiv.org/abs/2611.40308"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 1,
          "score": 1.1,
          "score_why": "추천 1 → +0.1 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "정답이 같아도 근거가 다를 수 있다는 게 문제였어요",
            "easy1_desc": "기존의 테스트 시간 강화학습은 모델이 내놓은 답변들이 서로 일치하면 보상을 주는 방식을 썼는데요, 문제는 정답이 같아도 어떤 답변은 이미지를 보고 답한 반면, 어떤 답변은 모델이 원래 알고 있던 지식에만 의존했다는 거예요. 기존 방식은 이 둘을 구분하지 못하고 똑같이 보상을 줬거든요. 쉽게 말하면, 겉으로 보이는 정답만 맞으면 그 안의 근거가 무엇인지 따지지 않았다는 말이에요.",
            "easy2_title": "이미지 속 근거를 직접 확인하는 보상 방식을 만들었어요",
            "easy2_desc": "그래서 연구진은 답변이 이미지의 어느 부분을 보고 나왔는지 확인하는 '비주얼 디펜던스 리워드(ViDeR)'를 제안했는데요, 모델이 답변할 때 집중한 영역만 살짝 가려보고 답변이 얼마나 흔들리는지 측정하는 방식이에요. 가렸을 때 답변의 확률이 크게 떨어지면 그만큼 이미지에 의존했다는 뜻이거든요. 이렇게 하면 정답이 같아도 근거가 확실한 답변에 더 높은 보상을 줄 수 있게 됩니다.",
            "topic": "비전 언어 모델이 테스트 데이터에서 정답을 맞힐 때 이미지의 근거를 얼마나 활용하는지 측정하여 학습 보상을 주는 ViDeR 기법에 관한 연구예요.",
            "one_line": "이미지 근거 활용도를 측정해 강화학습 보상을 주는 ViDeR를 개발했어요.",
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
          "authors": "Zhen Zhang, Wenfang Sun, Cheng Li, Le Wu, Hefei Xu, Yingjun Du, Min Hou, Cees G. M. Snoek",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2611.40308"
        },
        {
          "canon_id": "2603.26738",
          "title": "SleepVLM: A Rule-Grounded Vision-Language Model for Auditable Sleep Staging",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2603.26738",
            "arxiv": "https://arxiv.org/abs/2603.26738"
          },
          "published": "2026-12-02",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 1,
          "score": 1.1,
          "score_why": "추천 1 → +0.1 · 오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "왜 이 짓을 했냐면, 속은 알 수 없고 믿을 수가 없었거든요",
            "easy1_desc": "자동 수면 단계 분류 시스템이 전문가 수준에 가까워졌지만, 그 예측 결과가 블랙박스처럼 작동해서 병원이나 의사들이 쉽게 믿고 쓰지 못한다는 문제가 있었는데요. 기존의 설명 방식들은 일부 단서만 보여 줄 뿐이라 의사들이 다시 해석해야 했고, 개별 예측을 직접 검증할 근거를 주지 못한다는 겁니다. 뭔 소리냐면, 결과만 툭 튀어나오고 왜 그런 결과가 나왔는지 알 길이 없어서 임상 현장에서 쓰기가 찜찜했다는 말이에요.",
            "easy2_title": "그래서 수면 단계를 룰에 맞춰 설명하는 모델을 만들었더니 투명해졌다는 겁니다",
            "easy2_desc": "연구진은 수면 단계를 파형 이미지에 대한 시각적 추론 과정으로 바꾼 SleepVLM이라는 비전 언어 모델을 선보였는데요. 이 모델은 각 수면 단계마다 미국수면의학회 규칙과 검증 가능한 근거를 함께 뱉어낸다는 겁니다. 성능은 기존 최고 수준과 비슷하면서도 투명한 근거를 붙여 주기 때문에, 앞으로 임상 현장에서 자동 수면 분류를 검증하기가 훨씬 좋아질 수 있다는 말이에요.",
            "topic": "미국수면의학회 규칙을 바탕으로 수면 단계를 판별하고 그 근거를 함께 제시하여 투명성을 높인 비전 언어 모델 SleepVLM에 대한 연구예요.",
            "one_line": "규칙 기반 근거를 제시하는 수면 단계 분류 비전 언어 모델 개발",
            "topic_tag": "의료·바이오",
            "limit": "연구진은 이 모델이 임상 현장에서 자동 수면 단계 분류의 검증 가능성을 개선할 수 있을 것이라고 밝혔습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Guifeng Deng, Pan Wang, Mengfan Niu, Jiquan Wang, Shuying Rao, Junyi Xie, Xi'ang Chen, Sha Zhao, Gang Pan, Wanjun Guo, Jianjun Li, Tao Li, Haiteng Jiang",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2603.26738"
        },
        {
          "canon_id": "2612.06285",
          "title": "FireAnt: Efficient on-device agentic phone control",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.06285"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 스마트폰 제어 방식은 왜 무겁고 느렸을까",
            "easy1_desc": "자율주행 스마트폰 제어 연구들은 보통 화면을 캡처하고 대형 시각언어모델(LVM)을 돌리는 무거운 방식을 그대로 쓴 채 에이전트만 줄이거나 빠르게 만들려고 했는데요, 공공 벤치마크들이 실제 앱의 그래픽 사용자 인터페이스(GUI)만 쓰도록 고정되어 있기 때문이라는 겁니다. 그러다 보니 시스템 전체의 효율성을 고민하지 못하고 무거운 모델을 출발점으로 삼는 한계가 생겼는데요. 쉽게 말하면, 환경은 그대로 둔 채 에이전트 몸집만 줄이려니 한계에 부딪힌 셈이라는 말이에요.",
            "easy2_title": "환경과 에이전트를 함께 설계해 가볍고 빠른 파이어앤트(FireAnt)를 만들었다",
            "easy2_desc": "그래서 연구진은 효율성이 환경과 에이전트가 함께 만들어내는 속성이라고 보고, 처음부터 둘을 함께 설계하는 API 중심 프레임워크인 파이어앤트(FireAnt)를 개발했는데요. 무거운 그래픽 화면 대신 가벼운 FastAPI 서버로 앱을 흉내 내어 저렴하게 데이터를 만들고 훈련하며, 에이전트는 픽셀이 아니라 구조화된 API 위에서만 계획하고 행동한다는 거예요. 훈련 환경과 실제 기기 환경의 차이는 이식 가능한 액션 레이어(Portable Action Layer)로 맞춰주기 때문에 재훈련 없이도 실제 스마트폰에 바로 배포할 수 있다는 장점이 있는데요, 대신 모의 환경을 따로 구축해야 한다는 점도 같이 따라온다는 겁니다.",
            "topic": "스마트폰 제어의 효율성을 높이기 위해 환경과 에이전트를 함께 설계하는 API 중심 프레임워크인 파이어앤트(FireAnt)를 제안하고, 이를 통해 실제 기기에서도 효율적인 제어가 가능함을 보인 연구예요.",
            "one_line": "스마트폰 제어를 위해 API 기반 모의 환경과 이식 가능한 액션 레이어를 도입했어요.",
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
          "authors": "Amir Jalalirad, Tribhuvanesh Orekondy, Aleix Torres-Camps, Alex Batlle Casellas, Aleksandr Ermolov, Arnau Padres Masdemont, Motasem Alfarra, Dharmesh Tailor, Corrado Rainone, Davide Belli, Suparna S Nair, Christos Louizos, Jordi Ros-Giralt, Ork de Rooij, Arash Behboodi, Bence Major",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.06285"
        },
        {
          "canon_id": "2612.06262",
          "title": "Grounding consciousness, valence, and pain in the representational dynamics of neural and artificial systems",
          "field": "다학제검색",
          "sources": [
            "다학제검색"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.06262"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "의식이란 무엇인가를 스스로 진단하는 과정이라는 건데요",
            "easy1_desc": "연구진은 2020년에 나온 '의식의 역동적 출현 이론(DET)'을 바탕으로, 시스템이 겪는 감각적 경험이 결국 자기 자신을 진단하는 과정에서 나온다고 설명했는데요. 시스템이 흘러가는 상태 궤적이 다른 가능성과는 질적으로 확 다르다는 걸 스스로 알아챈다는 말이에요. 쉽게 말하면, 시스템이 현재 상태가 다른 경로와 어떻게 다른지 스스로 진단하는 셈이라는 겁니다.",
            "easy2_title": "이 이론을 인공지능에 적용하고 윤리적 문제도 따져봤습니다",
            "easy2_desc": "그래서 연구진은 이 이론을 바탕으로 감정의 가치인 밸런스(valence)를 역동적으로 설명하는 방안을 넓혀 보고, 예측 처리 틀에서 나오는 감정적 전하와 비교해 봤는데요. 특히 대규모 언어 모델(large language models) 같은 인공 시스템에 이걸 어떻게 쓸 수 있을지 살펴보고 인공 의식이 가져올 윤리적 의미도 다시 짚어봤다는 거예요. 이론을 확장해 인공지능에 적용하는 장점이 있는 반면, 윤리적 문제까지 함께 고민해야 한다는 숙제도 같이 따라온다는 겁니다.",
            "topic": "의식의 역동적 출현 이론(DET)의 핵심을 요약하고, 이를 인공지능과 감정의 영역으로 넓혀 다룬 연구진의 논평이에요.",
            "one_line": "의식 이론의 핵심을 짚고 인공지능 적용과 윤리를 다뤘어요.",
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
          "authors": "Shimon Edelman",
          "categories": [
            "q-bio.NC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.06262"
        },
        {
          "canon_id": "2612.06225",
          "title": "GLANCE: Global-Local Alignment of Neural and Contextual Embeddings for Brain-Language Sentence Retrieval",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.06225"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "뇌 신호 속에서 듣던 말을 찾아내는 게 원래는 어려웠거든요",
            "easy1_desc": "연구진은 시간에 따라 변하는 복잡한 뇌 신호와 언어 정보를 서로 정확히 맞추는 모델을 만들어 봤는데요, 영화를 볼 때 뇌에서 측정한 sEEG(두 개강 내 뇌전도) 데이터에서 문장을 찾아내는 작업을 해 봤다는 겁니다. 원래는 단어가 시작되는 시점을 따로 알려주거나 낱말과 시간을 딱 맞춰야 하는 번거로움이 있었거든요. 뭔 소리냐면, 뇌 신호와 글자 사이의 시차를 맞추는 일이 원래는 꽤 까다로웠다는 말이에요.",
            "easy2_title": "전체 흐름과 세부 낱말을 동시에 맞추는 새로운 방식을 도입했어요",
            "easy2_desc": "그래서 연구진은 글래스(GLANCE)라는 새로운 틀을 내놓았는데요, 문장 전체의 큰 흐름을 맞추는 길과 시시각각 변하는 뇌 특징을 낱말 맥락과 비교하는 길을 함께 썼다는 겁니다. 영화를 보며 녹화한 13개의 뇌 기록으로 시험해 봤더니, 100가지 보기 중에서 알맞은 문장을 찾는 Recall@10 성능이 기본 보기에서는 15.13%, 길이가 비슷한 보기에서는 14.20%로 나왔다고 해요. 쉽게 말하면, 13개 기록 모두에서 무작위로 찍을 때 나오는 10% 기준보다 더 나은 결과를 보여줬다는 셈이에요.",
            "topic": "연구진은 자연스러운 영화 시청 중에 측정한 두 개강 내 뇌전도(sEEG)를 바탕으로, 전체와 세부 뇌-언어 임베딩을 함께 맞춰 문장을 찾아내는 글래스(GLANCE) 프레임워크를 제안했어요.",
            "one_line": "뇌 신호와 언어 표현을 맞추는 글래스(GLANCE) 모델을 제안했어요.",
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
          "authors": "Mehrnaz Asadi, Parsa Razmara, Saba A. Farahani, S. Alireza Seyyed Mousavi, Hung Cao, Amir M. Rahmani, Terence D. Sanger",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.06225"
        },
        {
          "canon_id": "2612.06175",
          "title": "A Mixed-Integer Optimization Approach for Finite 2D Tiling Problems",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.06175"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "복잡한 타일 맞추기를 다루려니 경우의 수가 너무 많았는데요",
            "easy1_desc": "이차원 다각형 타일 맞추기는 가능한 배치가 어마어마하게 늘어나서 최적화하기가 원래 어렵거든요. 연구진은 그래서 연속적인 탐색 공간을 이산적인 격자판으로 바꾼 혼합정수 이차고차 원추 계획법이라는 틀을 도입해 봤는데요. 격자판에 맞춘 이동으로 처음 대략적인 해를 찾아내는 방식이에요. 쉽게 말하면, 너무 복잡한 전체 그림을 바둑판처럼 쪼개서 먼저 대강의 틀을 잡는 셈이라는 말이에요.",
            "easy2_title": "대강의 틀을 잡은 뒤에 정교하게 다듬어서 정확한 좌표를 찾아냈어요",
            "easy2_desc": "처음 찾은 대략적인 해를 마지막에 미세 조정 최적화 단계를 거쳐 연속적인 좌표로 정교하게 다듬었다고 하는데요. 큰 변수 공간에서도 계산이 멈추지 않도록 미리 쓸모없는 대칭 구조나 겹치는 상태를 솎아내는 기하학적 전처리 과정을 거친다는 거예요. 탱그램 퍼즐 실험을 해봤더니 높은 품질의 대략적인 해를 빠르게 찾아내고, 엄격한 수치적 기하 기준을 만족하는 연속 좌표 배치로 잘 다듬어진다는 장점이 있다는 겁니다.",
            "topic": "이차원 다각형 타일 맞추기 문제를 풀기 위해 격자 기반의 혼합정수 최적화와 미세 조정을 함께 쓰는 새로운 방식을 제안했어요.",
            "one_line": "격자 기반 혼합정수 최적화로 이차원 타일 맞추기 해를 구했어요.",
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
          "authors": "Yossi Daniel, Hillel Kugler",
          "categories": [
            "cs.AI",
            "cs.CG",
            "math.OC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.06175"
        },
        {
          "canon_id": "2612.06172",
          "title": "Style or Signature? Emoji Fingerprints of AI Coding Agents in Pull Requests",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.06172"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI가 쓴 글에서 이모지가 정말 그 AI만의 버릇인지 알아봤습니다",
            "easy1_desc": "깃허브(GitHub, 소스 코드 공유 플랫폼)에 올라오는 풀 리퀘스트(PR, 소스 코드 수정 요청)에서 AI(인공지능) 코딩 에이전트가 쓴 이모지가 저마다 다른지 살펴봤는데요, 문제는 이모지 대부분이 도구나 설정에서 자동으로 붙여 주는 템플릿(틀에 박힌 양식)에서 나온다는 점이에요. 템플릿을 빼고 나면 이모지가 남는 PR은 전체의 41%에서 8.4%로 뚝 떨어진다는 건데요. 쉽게 말하면, 이모지의 5분의 4 이상은 AI가 그때그때 직접 쓴 게 아니라 그냥 정해진 틀에서 끌려온 셈이라는 말이에요.",
            "easy2_title": "자동 양식을 다 빼내고 남은 진짜 버릇으로 AI를 구별해 봤습니다",
            "easy2_desc": "그래서 연구진은 템플릿 글을 걸러내는 빈도 기반 필터로 진짜로 직접 쓴 이모지만 골라냈는데요, 그 결과 이모지가 밀도나 위치, 종류에서 에이전트마다 달라서 학습 때 안 보던 저장소에서도 AI를 꽤 잘 찾아낸다는 걸 확인했어요. 템플릿을 안 지우면 차이가 엄청 부풀려지기 때문에, PR 텍스트로 AI를 구별하려면 템플릿부터 꼭 없애야 한다는 장점과 주의점이 같이 나온다는 겁니다. 쉽게 말하면, AI의 이모지 지문은 대다수가 시스템의 도장(서명)이지만 그 밑에 에이전트 고유의 손버릇도 조금은 남아 있다는 말이에요.",
            "topic": "6개 AI 코딩 에이전트가 쓴 769만 개의 PR을 분석해 이모지가 진짜 에이전트의 버릇인지, 아니면 자동으로 붙는 양식인지 가려낸 연구예요.",
            "one_line": "AI 코딩 에이전트가 쓴 PR의 이모지에서 자동으로 붙는 양식을 걸러내고 고유한 특성을 분석했어요.",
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
              "one_line 55자"
            ],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Zainb Maged Arafa Zahran, Fatma Yousuf Mohamed Abu Al Wafa, Wafaa Mohamed Elsayed Ahmed, Mostafa Mohamed Mostafa Mohamed Elsayed, Timofey Sanko, Yuan Tian",
          "categories": [
            "cs.AI",
            "cs.CL",
            "cs.SE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.06172"
        },
        {
          "canon_id": "2612.06167",
          "title": "Waiting for G\\\"odel: Do Self-Improving Agents Improve at Improving?",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.06167"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "자기개량 능력이 정말 좋아지는지 재어 봤는데요",
            "easy1_desc": "인공지능 모델이 스스로를 더 낫게 만드는 재귀적 자기개량(RSI)이라는 걸 시험해 봤는데요. 성능이 좋아졌다고 해서 그게 진짜로 더 좋은 개량을 해낸 건지 알아채기가 헷갈리거든요. 연구진은 그래서 에이전트가 고치는 주체인지 아니면 고쳐지는 대상인지를 나눠서 살펴보는 방법을 썼다는 말이에요.",
            "easy2_title": "진짜 똑똑해졌나 봤더니 딴판이더군요",
            "easy2_desc": "다섯 개 모델과 세 개 벤치마크로 시험해 봤더니, 스스로 고친 에이전트들이 검증 과제는 잘 풀게 되었는데요. 막상 다른 대상을 고치게 해 봤더니 처음 모델보다 더 나은 수정을 꾸준히 해내지는 못했다는 겁니다. 글자 수는 적게 만들어낸다는 장점이 있는데, 개량하는 능력 자체가 쑥 자란 건 아니라는 셈이에요.",
            "topic": "인공지능(AI)의 자기개량 능력이 실제로 발전했는지를 객관적으로 평가하는 새로운 방법을 제안하고 시험한 연구예요.",
            "one_line": "인공지능의 자기개량 능력을 평가하는 방법을 제안하고 다섯 개 모델로 시험했어요.",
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
          "authors": "Anja Surina, Thomas Foster, Louis Kirsch, Edward Hughes",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.06167"
        },
        {
          "canon_id": "2612.06157",
          "title": "MedLean: A Modest Step Toward Reviving Formal Medical Verification as a Safety World Model in the Era of MLLMs",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.06157"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "옛날 방식과 인공지능을 같이 쓰려니 턱없이 부족했는데요",
            "easy1_desc": "연구진은 임상 지침을 수학 논리로 바꿔 의료 계획을 검사하는 전통 방법은 일이 너무 많고 복잡해서 멈춰 섰다고 지적했는데요, 요즘 나오는 인공지능(MLLM 및 LLM)은 글을 잘 읽지만 검사를 빼먹거나 엉뚱한 치료법을 내놓는 문제가 여전히 있거든요. 결국 사람 몸을 다루는 의료 현장에서는 안전을 확실히 잡아줄 장치가 필요하다는 말이에요. 쉽게 말하면, 똑똑한 인공지능이라도 혼자 두면 위험해서 옆에서 지켜볼 기준이 안 잡혀 있었다는 셈이에요.",
            "easy2_title": "의료 전용 검증 틀을 만들었더니 위험한 처방이 싹 사라졌습니다",
            "easy2_desc": "그래서 연구진은 네 가지 NCCN 및 CSCO 지침에서 뽑은 1,861개의 규칙을 뼈대로 삼고, 오프라인 변환기와 Z3 전체 공간 감사기(MedLean-Compiler)에 온라인 검증 커널(MedLean-Verifier)까지 얹은 'MedLean'이라는 두 단계 틀을 만들어 봤는데요. 이걸로 428건의 암 치료 사례에 적용해 봤더니, 딥시크(DeepSeek-V4.1-Flash)와 지피티(GPT-6.2-Astra)를 쓸 때 위험한 치료법 처방은 0%까지 떨어지고 전체 계획 인증률은 98.4%와 100%까지 올라갔다고 해요. 서류 작업과 규칙을 엄격하게 잡는 장점이 있는 반면, 안전을 지나치게 챙기다 보면 상담 대상 책임을 같이 묶어주지 않으면 보수적으로 빠질 수 있다는 점도 함께 보여준다는 겁니다.",
            "topic": "의료 인공지능의 안전성을 높이기 위해 형식적 검증 방법과 대형 멀티모달 언어 모델을 결합한 MedLean 틀을 개발하고 그 성능을 확인한 연구예요.",
            "one_line": "의료 인공지능의 안전성을 검증하는 MedLean 틀을 개발했어요.",
            "topic_tag": "의료·바이오",
            "limit": "안전 우선 모델은 상담 대상 책임과 짝을 이루지 않으면 보수적으로 빠지면서 온전한 기본 인증을 채우게 된다는 한계가 있어요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Zhihao Tang, Chao Li, Jun Zhao",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.06157"
        },
        {
          "canon_id": "2612.06141",
          "title": "USC AIHub: Design and Empirical Characterization of Shared Generative AI Infrastructure for Higher Education",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.06141"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "대학에서 생성형 AI를 쓰려니 GPU 부족과 관리 문제가 겹쳤는데요",
            "easy1_desc": "대학들은 생성형 AI를 향한 수요가 늘어나는 상황이지만 그래픽 처리 장치(GPU, Graphics Processing Unit) 용량과 서비스 운영, 모델 통합에서 겪는 한계를 관리해야 하는 처지입니다. 연구진은 그래서 엔비디아(NVIDIA) H100 그래픽 처리 장치 4개가 장착된 서버 위에 오픈 웹유아이(Open WebUI), 라이트엘엘엠(LiteLLM), 올라마(Ollama), 브이엘엘엠(vLLM)을 묶은 대학 자체 생성형 AI 서비스인 USC AIHub를 만들었습니다. 학술적 질문 답변과 에이전트 기반 프로그래밍(Agentic programming), 검색 증강 생성(RAG, Retrieval-Augmented Generation), 멀티모달 이미지 이해라는 4가지 대표 작업 집합으로 이 플랫폼의 특성을 분석해 봤다는 건데요. 쉽게 말하면, 대학 환경에 맞춰서 직접 생성형 AI 인프라를 구축하고 성능을 낱낱이 재어 본 셈이라는 말이에요.",
            "easy2_title": "대학 AI 인프라를 직접 만들어서 돌려봤더니 성능과 한계가 뚜렷했습니다",
            "easy2_desc": "그래서 다양한 모델과 작업으로 성능을 확인해 봤는데요, 네모트론(Nemotron)은 92.7%의 성공률을 보였고 지피티-오에스에스-20비(GPT-OSS-20B)는 중간 지연 시간 0.62초로 91.3%의 성공률을 기록했습니다. 검색 증강 생성을 쓰면 학술 질문 성공률이 93.9%에서 99.0%로 오르고 최신 기관 문서 질문에서는 14.6%에서 53.1%로 뛴다는 장점이 있는데, 대신 동시 요청이 몰릴 때 출력 토큰 처리량은 16.8배 느는 반면 첫 토큰 지연 시간도 함께 길어진다는 단점도 같이 나타난다는 겁니다. 쉽게 말하면, 대학에서 AI를 함께 쓸 때 정확도와 효율 사이에서 어떤 Trade-off(상충 관계)가 생기는지 구체적인 수치로 확인했다는 거예요.",
            "topic": "대학이 직접 구축한 생성형 AI 인프라 USC AIHub의 성능과 작업별 특성을 4가지 대표 작업과 동시 추론 벤치마크로 분석한 연구예요.",
            "one_line": "대학용 생성형 AI 인프라를 구축하고 성능을 분석했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "이번 결과는 백엔드 중심 시험이어서 게이트웨이 오버헤드는 빠져 있다는 한계가 있습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Nathan Elger, Jun Zhou, Ben Torkian, Adam Frederiksen, Myk Milligan, Bob Doran, David Reddy, Beth Woods, Harry Jenkins, Chris Drake, Austin Blackwell, Paul Sagona",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.06141"
        },
        {
          "canon_id": "2612.06134",
          "title": "StageGate-RSI: Stage-Decoupled Attribution and Statistically Gated Recursive Self-Improvement for Agentic Vulnerability Discovery",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.06134"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "혼자 스스로 실력을 키우려 했더니 엉뚱한 곳에서 헤맸다는 거예요",
            "easy1_desc": "대형 언어 모델(LLM)을 쓰는 자율형 취약점 탐지 에이전트가 코드를 스스로 고치며 실력을 키우려 했는데요, 알고 보니 옛날 시험 문제가 새어나오는 문제나, 코드를 고친 뒤에 진짜 위험한 곳과 아닌 곳을 구별하지 못하는 일이 생겼다는 거예요. 쉽게 말하면, 앞 단계에서는 74.84%에서 76.96%까지 찾아내지만 고친 뒤에는 39.22%에서 43.12% 수준으로 맞추는 능력이 뚝 떨어져서 엉뚱한 곳을 헤맨 셈이라는 말이에요. 게다가 이리저리 흔들리는 변동성 때문에 단순하게 고치려다가는 오히려 검증 소음에 과적합되거나 원래 잘하던 것까지 놓친다는 겁니다.",
            "easy2_title": "단계별로 나누고 통계로 걸러내는 틀을 만들었더니 정확도가 올랐습니다",
            "easy2_desc": "그래서 연구진은 StageGate-RSI라는 틀을 만들어 가설을 세우는 단계와 검증하는 단계를 쪼개고 통계 방어 장치를 달았는데요, 그 결과 고친 뒤의 정확도가 32.36%포인트 올라서 75.48%가 되고 짝을 이룬 정확도도 14.25포인트 올라서 73.23%가 되었다는 거예요. 서류 작업이 줄어들고 명확해지는 장점이 있는 대신, 조건에 따라 엉뚱한 부수 효과로 빠질 수도 있다는 점도 같이 따라온다는 겁니다. 쉽게 말하면, 단계별로 철저하게 따져보면서 무작정 좋아지는 오류를 막았다는 말이에요.",
            "topic": "대형 언어 모델 기반 자율형 취약점 탐지 에이전트가 스스로 실력을 키울 때 생기는 문제를 단계 분리와 통계 방어로 해결한 새로운 틀에 대한 연구예요.",
            "one_line": "단계 분리와 통계 방어로 취약점 탐지 에이전트의 성능을 높였어요",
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
          "authors": "Jingyang Lu, Jingwei Zhang, Jialin Yu, Ting Liu, Huang Xia, Ke Huang, Paul Zhou, Shawn Yang, Yang Chen, Huayi Li, Yulong Zhang, Zhixian Yan",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.06134"
        },
        {
          "canon_id": "2612.06133",
          "title": "S$^2$Mem: From Sparse Cues to Decision-Relevant Memory in Vision-Language-Action Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.06133"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 시각-언어-행동 모델은 단서가 흩어져 있어서 긴 작업에서 한계가 있었어요",
            "easy1_desc": "시각-언어-행동(VLA) 모델이 긴 로봇 조작에 쓰일 때 한계가 있었는데요, 중요한 단서가 잠깐 스쳐 지나가거나 대부분의 행동이 현재 화면만 봐도 예측할 수 있는 것들이라 과거의 기억을 잃어버리기 때문이에요. 쉽게 말하면, 옛날 정보를 계속 붙들고 있어야 하는데 자꾸 까먹는 셈이라는 말이에요.",
            "easy2_title": "과거 기억을 붙잡아 두는 S^2Mem 프레임워크를 제안해 성능을 크게 높였어요",
            "easy2_desc": "그래서 연구진은 지나간 시각 단서를 붙들어 두고 활용하는 에스투멤(S^2Mem)이라는 메모리 틀을 제안했는데요, 멀티스케일 이벤트 메모리와 표현 유지 적응 방식을 써서 과거 정보를 잃지 않도록 만들었어요. 그 결과 로보트윈-멤(RoboTwin-MeM)에서 96.3%의 성공률을 기록해 기존 방법보다 훨씬 뛰어난 성능을 보였다고 주장했어요.",
            "topic": "시각-언어-행동(VLA) 모델이 겪는 과거 정보 손실 문제를 해결하기 위해 시각 기억 구조를 개선한 S^2Mem 프레임워크를 제안하고 성능을 검증한 내용이에요.",
            "one_line": "과거 시각 기억을 유지하는 S^2Mem 메모리 구조를 제안해 로봇 조작 성능을 높였어요.",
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
          "authors": "Jiahang Bai, Leyang Wang, Zixuan Huang, Wenxuan Guo, Xutao Sun, Kaixi Ying, Xiaowen Qin, Ze Chen, Erjin Zhou, Yixing Gao",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.06133"
        },
        {
          "canon_id": "2612.06084",
          "title": "A Unified Algebraic and Geometric Framework for Neural Fragility, Source-Sink Dynamics, and Propagation in VAR($p$) Epilepsy Networks",
          "field": "다학제검색",
          "sources": [
            "다학제검색"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.06084"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "뇌전증 수술 때 어디가 발작 시작점인지 찾기가 어렵다는 거예요",
            "easy1_desc": "국소 뇌전증 수술을 할 때는 발작을 직접 만들어내는 곳과 퍼져나가면서 말려드는 곳을 똑바로 골라내야 하는데요, 신경 취약성과 소스-싱크 분석이라는 방법으로 이 문제를 파고들었다고 해요. 하지만 지금까지는 기억이 여러 번 얽힌 복잡한 신경망을 한꺼번에 다루기가 까다로웠다는 말이에요. 쉽게 말하면, 발작이 어디서 시작해 어떻게 번지는지 정확히 짚어내는 통합된 틀이 부족했던 셈이에요.",
            "easy2_title": "기억이 여러 개 얽힌 뇌파 망을 대수학과 기하학으로 한꺼번에 풀었어요",
            "easy2_desc": "연구진은 $p$차 벡터 자기회귀 과정(vector autoregressive processes of order $p$)으로 표현되는 뇌파(EEG) 네트워크를 위해 대수학과 기하학을 아우르는 틀을 새로 개발했는데요, 채널-지연 공간에서 동반 표현을 써서 신경 취약성이나 전파 같은 특성들을 한 판에서 다루게 만들었다고 해요. 수학적 도구들을 써서 신호가 전달되는 방향이나 크기, 순환 구조를 깔끔하게 나눈다는 장점이 있는데, 대신 모델이 복잡해져서 실제 뇌 데이터에 쓸 때는 꼼꼼한 검증이 꼭 필요하다는 점도 같이 따라온다는 겁니다. 쉽게 말하면, 기억이 여러 단계로 얽힌 뇌 신호망을 하나의 수학 그물망으로 시원하게 엮어낸 셈이에요.",
            "topic": "기억이 여러 단계로 얽힌 뇌파 네트워크에서 발작의 시작점과 전파 과정을 대수적·기하학적 틀로 분석한 논문이에요.",
            "one_line": "지연된 뇌파 네트워크를 다루는 대수·기하학적 통합 수학 틀을 개발했어요.",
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
          "authors": "Malik Amir, Andreas Hatziiliou, Georges Matar, Alexander G. Weil",
          "categories": [
            "math.DS",
            "math.OC",
            "math.RA",
            "math.SP",
            "q-bio.NC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.06084"
        },
        {
          "canon_id": "2612.06078",
          "title": "HealthOpsBench: Administrative Work in Outpatient Neurology",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.06078"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "그동안 AI는 환자 진료만 봤지 행정 업무는 몰랐거든요",
            "easy1_desc": "의료 AI 벤치마크(성능 평가 기준)들이 지금까지는 주로 진료 같은 임상 업무에만 집중해 왔는데요, 사실 병원이 환자를 치료하고 진료비를 청구하는 과정에는 행정 업무도 엄청나게 많이 들어간다는 겁니다. 연구진은 그래서 실제 미국 외래 신경과 병원의 익명화된 기록을 바탕으로 사전 승인이나 청구 결정, 진료 의뢰 접수 같은 40가지 행정 업무를 모은 HealthOpsBench를 만들어 봤는데요. 일을 끝내려면 AI 에이전트(자율 실행 프로그램)가 진료 기록과 행정 메모, 스캔된 문서와 청구 이력까지 흩어진 증거를 직접 찾아서 맞춰 보고, 다음 사람이 필요한 서류나 청구 보류 결정 같은 결과물을 만들어 내야 한다는 거예요. 쉽게 말하면, 의사 대신 병원 행정직원이 하던 복잡한 서류 작업을 AI가 제대로 해낼 수 있는지 시험해 보는 무대를 처음으로 짰다는 말이에요.",
            "easy2_title": "성능 좋은 AI 여섯 개를 시켜 봤더니 1등은 46퍼센트였다는 거예요",
            "easy2_desc": "그래서 첨단 모델 6개를 가져다가 작업마다 3번씩 직접 부딪혀 보게 시켰는데요, Gemini 4 Neon이 46.7%로 가장 높은 전체 완료율을 보였고 그 뒤를 Claude Opus 5.5가 42.1%로 이었다는 겁니다. 그런데 어느 모델 하나 모든 곳에서 1등을 하지는 않았는데요, Neon은 중요한 증거를 찾는 데 강했고 Opus는 충돌하는 기록을 잘 정리했으며 GPT-6.2 Astra는 컴퓨터를 직접 조작해야 하는 작업에서 뛰어났다는 말이에요. 화면 대신 API(응용 프로그램 프로그래밍 인터페이스)로 차트에 바로 접근하게 바꿨더니 컴퓨터 조작에 약했던 모델들은 크게 좋아졌지만 다른 실패들은 그대로 남아서 이런 작업들의 최고 완료율은 56%에 그쳤다는 겁니다. 쉽게 말하면, AI마다 잘하는 분야가 다르고 컴퓨터 화면을 직접 클릭하며 일하는 능력에는 아직 한계가 뚜렷하다는 셈이에요.",
            "topic": "실제 병원 행정 업무 40가지를 모은 벤치마크 HealthOpsBench를 통해 여섯 가지 첨단 AI 모델의 행정 처리 능력을 평가한 내용이에요.",
            "one_line": "의료 행정 업무 40가지로 첨단 AI 모델들의 능력을 평가했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": "컴퓨터 화면을 API 접근으로 바꿨을 때 다른 실패들은 여전히 해결되지 않고 최고 완료율이 56%에 머물렀다는 한계가 있어요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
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
              "46"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Umang Malik, Sohil Bhagat, Mayank Kumar, Shuvi Shrivastava, Suhana Bedi, Aditya Narayan",
          "categories": [
            "cs.AI",
            "cs.CL",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.06078"
        },
        {
          "canon_id": "2612.06067",
          "title": "Scaling Neural Network Verification with Distributed $\\alpha\\beta$-CROWN",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.06067"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "복잡한 검증은 오래 걸리는데 쓸 수 있는 그래픽카드(GPU)는 많지 않았습니다",
            "easy1_desc": "신경망 검증은 모델이 잘 작동하는지 수학적으로 증명하는 기술인데요, 어려운 문제는 끝내는 데 수 시간에서 수 일이 걸린다고 해요. 현재 성능이 가장 좋은 검증 도구들이 요즘 흔한 여러 대의 그래픽카드(GPU)를 제대로 쓰지 못하기 때문이라는 겁니다. 경계 전파와 분기 한정 같은 핵심 과정이 워낙 크고 복잡해서 병렬로 나누기 어렵다는 단점이 있거든요. 쉽게 말하면, 일은 산더미인데 여러 명이 나눠 맡지 못해 꽉 막혀 있던 셈이에요.",
            "easy2_title": "여러 대의 그래픽카드(GPU)에 나눠 담아 검증 속도를 크게 끌어올렸습니다",
            "easy2_desc": "그래서 연구진은 알파베타크라운(αβ-CROWN)을 여러 그래픽카드(GPU)에 나누어 돌리는 분산 시스템을 선보였는데요, 경계 전파를 여러 그래픽카드(GPU)로 쪼개고 전체 탐색 범위를 따로 관리해 속도를 높였다는 거예요. 그 결과 32대의 엔비디아 비이이공(NVIDIA B200) 그래픽카드를 쓰니 검증 시간이 최대 이틀에서 90분으로 줄어 약 30배 빨라졌다고 밝혔습니다. 속도가 빨라지는 큰 장점이 있는데, 대신 여러 장의 고성능 그래픽카드(GPU) 자원이 반드시 필요하다는 조건이 같이 붙는다는 겁니다.",
            "topic": "신경망 검증을 여러 그래픽카드(GPU)로 나누어 빠르게 처리하는 분산 알파베타크라운(αβ-CROWN) 기술을 개발한 내용이에요.",
            "one_line": "신경망 검증을 여러 GPU로 나눠 빠르게 처리하는 분산 시스템 개발",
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
          "authors": "Lei Huang, Yifei Li, Xuanle Li, Raghav Chandrasekar, Robert Bates, Xiangru Zhong, Linshu Yang, Ketan Bhardwaj, Huan Zhang",
          "categories": [
            "cs.AI",
            "cs.DC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.06067"
        },
        {
          "canon_id": "2612.06066",
          "title": "EVA-Reason: Learning Adaptive Evidence Acquisition for Neuroimaging Reasoning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.06066"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "왜 뇌 영상 질문에는 모델들이 제대로 답하지 못했나",
            "easy1_desc": "강력한 멀티모달 모델들이 자기공명영상(MRI) 같은 뇌 영상 질문을 직접 풀려고 하면 자꾸 헤매는 모습을 보였는데요, 연구진이 확인해 보니 이게 예측 정보가 모자라서가 아니었다는 겁니다. 실제로 똑같은 문제를 두고 단순 합성곱 신경망(CNN)은 균형 정확도 0.962를 기록했고, 큐웬2.5-브이엘(Qwen2.5-VL) 기반 선형 탐색도 0.897을 냈는데, 직접 답을 만들어내는 방식은 0.333이라는 무작위 수준에 머물렀거든요. 언어 쪽을 미세 조정하고 나서야 0.743까지 올랐지만 여전히 한계가 뚜렷했다는 말이에요. 쉽게 말하면, 정보는 이미 들어 있는데 꺼내 쓰는 방식을 몰라 헤매던 셈이라는 겁니다.",
            "easy2_title": "에바-리즌이라는 적응형 증거 수집 틀을 만들어 성능을 끌어올렸다",
            "easy2_desc": "그래서 연구진은 뇌 영상 추론에서 필요한 증거를 스스로 찾아오게 만드는 에바-리즌(EVA-Reason)이라는 틀을 새로 도입했는데요, 클로드 소넷(Claude Sonnet) 4.6과 제미나이(Gemini 2.5 Pro)로 여러 단계의 증거 탐색 경로를 만들고 이를 30억(3B) 규모의 시각-언어 모델(VLM)을 미세 조정하는 데 썼다는 겁니다. 그 결과 뉴로큐에이(NeuroQA)의 남겨둔 검증 문제에서 정규화된 정확도 기준으로 전체 96.4%, 가장 어려운 L3 질문에서는 89.3%를 기록했는데요, 미리 정해둔 증거를 다 쥐여준 고정 대조군과 맞먹는 수준에 이르렀다는 장점이 있는 반면, 복잡한 프론티어 모델을 추론 단계마다 부를 필요가 없어 단일 그래픽처리장치(GPU)에서 직접 돌릴 수 있다는 특징도 같이 지닌다는 겁니다.",
            "topic": "뇌 영상 추론에서 스스로 필요한 증거를 찾아오도록 학습하는 에바-리즌(EVA-Reason) 틀을 개발하고 그 성능을 평가한 연구예요.",
            "one_line": "뇌 영상 추론을 위한 적응형 증거 수집 틀인 에바-리즌을 개발하고 성능을 평가했어요.",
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
          "authors": "Mohammad H. Abbasi, Gustavo Chau Loo Kung, Ehsan Adeli",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.06066"
        },
        {
          "canon_id": "2612.06029",
          "title": "Multi-Hop Attention Graph Sampling for Masked Diffusion LLMs",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.06029"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "마스크 씌운 언어 모델이 빨라지기는 한데 엉뚱한 단어가 튀어나오곤 했어요",
            "easy1_desc": "마스크드 디퓨전 엘엘엠(Masked Diffusion LLMs)은 한 번에 여러 단어를 동시에 만들어 내서 글을 쓰는 속도를 크게 높여 주는데요, 문제는 서로 안 어울리는 단어들을 같이 열어 버리면 전체적인 글의 질이 뚝 떨어진다는 거예요. 최근에는 이런 문제를 풀려고 토큰 사이의 직접적인 집중도(attention)를 그래프로 엮어서 의존성을 따져 보는 방식을 썼거든요. 그런데 이런 방식들은 바로 이어진 한 단계 관계만 따져 볼 뿐이고 여러 단계를 거쳐 이어진 깊은 연결 고리는 그냥 지나쳐 버린다는 한계가 있었던 셈이에요.",
            "easy2_title": "여러 단계를 거쳐 이어진 연결까지 한꺼번에 따져 보는 방식을 내놨습니다",
            "easy2_desc": "그래서 연구진은 그리드(GRID, Graph Resistance Independent Decoding)라는 새로운 샘플러를 내놨는데요, 따로 학습을 시킬 필요가 없고 직접 이어진 선뿐만 아니라 여러 우회 경로까지 다 아우르는 유효 저항이라는 지표를 써서 토큰 사이의 연결성을 파악한다는 거예요. 그 결과 병렬 디코딩 벤치마크인 패러렐벤치(ParallelBench)에서 가장 빠른 기존 샘플러보다 디코딩 단계를 최대 2배까지 줄이면서도 95%라는 품질 기준을 똑같이 지켜 냈다고 해요. 속도가 빨라진다는 장점이 있지만, 복잡한 그래프 구조를 거쳐야 하므로 계산 과정이 늘어난다는 점도 함께 살펴봐야 한다는 겁니다.",
            "topic": "마스크드 디퓨전 엘엘엠에서 여러 단계를 거치는 연결 고리를 활용해 병렬 디코딩의 성능을 높이는 새로운 샘플러를 제안한 연구예요.",
            "one_line": "다중 홉 연결성을 활용한 학습 없는 디코딩 샘플러를 개발했어요.",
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
          "authors": "Harel Mendelman, Shaked Brody, Roi Ronen, Tsachi Blau, Niv Nayman, Shai Mazor, Ronen Talmon, Shahar Tsiper, Alona Golts",
          "categories": [
            "cs.AI",
            "cs.CL",
            "stat.ML"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.06029"
        },
        {
          "canon_id": "2612.06025",
          "title": "A Two-Stage LLM-Driven Generalized Framework for Joint Order-Rack Optimization in RMFS",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.06025"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "주문이랑 선반을 같이 맞추려는데 상황마다 따로 놀았다",
            "easy1_desc": "로봇 이동형 물류 시스템(RMFS)에서는 주문 배정과 선반 선택을 함께 최적화하는 게 피킹 효율을 높이는 데 아주 중요한데요, 주문량과 작업장 용량이 계속 바뀌면서 상황이 복잡해진다는 겁니다. 그런데 지금까지 나와 있던 방법들은 대부분 특정한 한 가지 상황에만 맞춰져 있어서 다른 곳에는 잘 써먹지 못한다는 한계가 있었어요. 쉽게 말하면, 이 상황에서는 잘 되다가도 저 상황으로 바뀌면 처음부터 다시 고민해야 했다는 말이에요.",
            "easy2_title": "두 단계로 나눠서 AI가 스스로 고치게 만들었더니 전부 통과했다",
            "easy2_desc": "그래서 연구진은 거대 언어 모델(LLM)을 바탕으로 두 단계로 나누어 처리하는 일반화된 틀을 제안했는데요, 첫 번째 단계에서는 에이전트 추론 과정을 거쳐서 전체 주문과 부분 주문 상황에 맞는 초기 배정안을 척척 만들어 낸다는 겁니다. 두 번째 단계에서는 후보들을 엄격하게 검사해서 문제가 생기면 AI가 직접 고치게 하고 검증된 것만 다듬어 봤더니, 10가지 설정을 담은 50개의 테스트 케이스에서 나온 결과물이 전부 검증을 통과했다고 해요. 빠르고 유연하게 정답을 찾아낸다는 장점이 있는데, 대신 두 단계를 거치느라 처리 과정이 복잡해진다는 점도 같이 살펴봐야 한다는 겁니다.",
            "topic": "주문 배정과 선반 선택을 동시에 최적화하기 위해 거대 언어 모델(LLM)을 활용한 두 단계 프레임워크를 제안하고 검증한 연구예요.",
            "one_line": "주문과 선반 최적화를 위해 LLM 기반 두 단계 프레임워크를 제안하고 검증했어요.",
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
          "authors": "Hao Chen, Jiayuan Li, Jiyu Yao, Xiang Shi, Fang Deng",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.06025"
        },
        {
          "canon_id": "2612.06015",
          "title": "CADAgentBench: Benchmarking LLM Agents on End-to-End Mechanical Engineering Workflows",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.06015"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기계 부품 개발을 AI로 다 하려는데 시험대가 없었어요",
            "easy1_desc": "거대 언어 모델(LLM) 에이전트가 도면 읽기부터 컴퓨터 지원 설계(CAD)와 물리 시뮬레이션까지 기계 부품 개발을 자동화할 가능성을 보여주고 있는데요. 그런데 기존의 평가는 낱개 기능 위주로만 보거나 구조적인 물리 검증을 놓치고 있었거든요. 쉽게 말하면, 전체 과정을 제대로 시험해 볼 무대가 부족했다는 말이에요.",
            "easy2_title": "처음부터 끝까지 시험하는 새 벤치마크를 만들었습니다",
            "easy2_desc": "그래서 연구진은 설계 복원부터 구조 최적화까지 전체 기계 공학 과정을 평가하는 CADAgentBench라는 에이전트 벤치마크를 도입했는데요. 3D 렌더링과 솔버가 담긴 대화형 샌드박스를 제공하고, 규칙 기반 검증기로 실제 크기의 형상과 하중을 확인한다는 계획이에요. 11개의 최신 LLM 에이전트를 시험해 봤더니 가장 센 모델이 75.0% 전체 점수를 얻었다는 장점이 있는데, 도면 처리가 여전히 어렵고 설계 에이전트가 검증 과정에 과적합되는 단점도 같이 나타난다는 겁니다.",
            "topic": "실제 산업 부품과 표준을 바탕으로 기계 공학 설계 과정을 처음부터 끝까지 평가하는 CADAgentBench라는 벤치마크를 제안한 내용이에요.",
            "one_line": "기계 공학 설계 전 과정을 평가하는 벤치마크와 11개 모델 성능을 공개했어요.",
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
          "authors": "Jiale Liu, Guanguan Ke, Shaokun Zhang, Xinchen Zhang, Huazheng Wang, Qingyun Wu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.06015"
        },
        {
          "canon_id": "2612.06014",
          "title": "Cheap Date? Measuring The Cost of Agentic AI Romance Scam",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.06014"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI로 로맨스 스캠을 벌이면 비용이 얼마나 들까 궁금해졌습니다",
            "easy1_desc": "요즘 인공지능 에이전트(AI agents)가 고도화된 소셜 엔지니어링 공격까지 할 수 있게 됐는데요, 정말 범죄자들이 사람 대신 AI를 쓰면 비용이 더 싸지는지 궁금해서 가상의 온라인 환경에서 로맨스 스캠(romance scam)을 돌리는 비용을 계산해 봤어요. 최첨단 인공지능 모델들은 안전 기능이 튼튼해서 그런 범죄를 막아내고, 아주 작은 모델들은 혼자서 스캠을 제대로 해낼 능력이 부족하다는 거예요. 그렇지만 중간 크기의 공개형(open-source) 모델들은 악용되기 쉽고 인간 노동력을 쓸 때보다 훨씬 싼 값에 배치할 수 있다고 하는데요, 쉽게 말하면 AI를 쓰면 범죄 비용이 90% 이상 뚝 떨어진다는 겁니다.",
            "easy2_title": "중간 크기 모델을 쓰면 범죄 비용이 크게 줄어듭니다",
            "easy2_desc": "그래서 연구진은 중간 크기의 공개형 AI 모델을 쓰면 사람을 쓸 때보다 10분의 1도 안 되는 비용으로 AI 에이전트를 돌릴 수 있다는 점을 확인했다고 밝혔는데요, 범죄 비용을 90% 넘게 줄여 준다는 장점이 있는 반면에 모델 자체가 악용될 취약점이 있다는 뜻도 된다는 거예요. 이렇게 되면 앞으로 인공지능을 이용한 로맨스 스캠이 더 늘어날 가능성이 크다고 연구진은 보고 있습니다.",
            "topic": "인공지능 에이전트를 로맨스 스캠에 쓸 때 드는 비용을 가상 환경에서 측정하고 그 위험성을 분석한 연구예요.",
            "one_line": "가상 환경에서 AI 로맨스 스캠 비용을 측정했어요",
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
              "10"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "John Francis, Jonathan Bright, John D Gallacher",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.06014"
        },
        {
          "canon_id": "2612.06002",
          "title": "RLVR Makes Agents Win More, but Not Necessarily Reason More Reliably",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.06002"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "상금으로 똑똑하게 만들었더니 성공은 하는데 추론은 덜 믿음직하더라",
            "easy1_desc": "연구진이 검증 가능한 보상을 주는 강화학습(RLVR, Reinforcement learning from verifiable rewards)으로 언어 및 시각-언어 에이전트(AI 에이전트·도구)의 작업 성능을 크게 높여 봤는데요, 결과만 좋아진다고 해서 에이전트가 보여주는 추론 과정까지 믿을 수 있는지는 알 수 없다는 겁니다. 상호작용이 이어지는 상황에서는 관찰 결과와 행동 결과가 쌓이면서 에이전트가 진행 중인 상황을 제대로 파악하고 있는지 따져보는 게 중요한데요, 특히 사람이 이해하거나 감사(auditor oversight)할 때 그 추론 흔적을 쓰기 때문에 더욱 그렇다는 말이에요. 쉽게 말하면, 시험 점수는 잘 나오는데 그 답을 적어낸 과정이 정말 논리적인지는 따로 살펴봐야 한다는 셈이에요.",
            "easy2_title": "제대로 성능은 올렸는데 뒤로 갈수록 추론이 흔들리더라",
            "easy2_desc": "그래서 연구진은 RLVR을 거치는 동안 상호작용하는 에이전트들의 추론 흔적을 세 가지 기준인 현재 관찰과의 근거 일치성, 추론과 선택한 행동 간의 일관성, 그리고 상호작용 역사와의 시간적 일관성을 바탕으로 체계적으로 평가해 봤는데요, 훈련 과정 전체를 보면 작업 성능과 추론 신뢰도가 함께 좋아질 수도 있지만 고정된 체크포인트 안에서는 성능이 높은 궤적의 추론이 특별히 더 믿음직하지는 않다는 결과가 나왔어요. 심지어 성공으로 끝나는 궤적이라도 상호작용의 뒷부분 턴으로 갈수록 신뢰도가 떨어지는 경향이 있다는 점도 확인했는데요, 작업이 실패한 뒤에는 낡거나 뒷받침되지 않는 작업 상태 믿음을 다음 턴의 추론까지 그대로 끌고 간다는 단점도 함께 드러난다는 겁니다. 쉽게 말하면, 겉보기에는 그럴듯해 보여도 상호작용 내내 믿을 수 있는 추론을 만드는 데는 한계가 있다는 말이에요.",
            "topic": "보상 기반 강화학습을 거친 에이전트의 작업 성능 향상과 비교해 추론 과정의 신뢰도가 어떻게 달라지는지 체계적으로 평가한 연구예요.",
            "one_line": "강화학습을 거친 에이전트의 추론 신뢰도를 평가함",
            "topic_tag": "AI 안전·평가",
            "limit": "상호작용이 끝으로 갈수록 추론 신뢰도가 떨어지고 실패 후에는 잘못된 믿음을 다음 턴으로 끌고 가는 한계가 있다는 것을 밝혔다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Wenhao Lu, Josua Spisak, Jae Hee Lee, Stefan Wermter",
          "categories": [
            "cs.AI",
            "cs.CL",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.06002"
        },
        {
          "canon_id": "2612.05998",
          "title": "Altermagnetically ordered vortex cores in superconductors",
          "field": "다학제검색",
          "sources": [
            "다학제검색"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05998"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "초전도체 소용돌이 중심에 왜 반자성 성질이 생기나",
            "easy1_desc": "연구진은 초전도체 속 소용돌이 중심부처럼 초전도 성질이 약해진 곳에서 이징 성질의 닐 장이 스스로 만들어진다는 걸 보여줬는데요, 그 이유는 초전도 상태가 주춤한 틈을 타 경쟁 관계인 교차자성 성질이 살아남기 때문이라는 거예요. Ginzburg-Landau 방식을 써서 여러 상태가 나뉘는 구역을 그려봤더니, 닐 장이 생기는 과정이 임계 거리와 자기장에 비례해 부드럽게 이어지는 것으로 나타났다는 겁니다. 쉽게 말하면, 초전도체가 약해진 틈을 타 교차자성의 흔적이 소용돌이 한가운데 자리 잡는다는 말이에요.",
            "easy2_title": "교차자성 기울기 결합을 넣었더니 모양이 타원형으로 바뀌었다",
            "easy2_desc": "그래서 연구진이 교차자성 기울기 결합 값을 더해봤더니, 질서가 생기는 구역이 더 넓어지고 닐 장의 중심 모양이 동그란 형태에서 타원형으로 바뀐다는 걸 확인했는데요, 재미있는 점은 자기장을 반대로 뒤집어도 타원의 방향은 그대로 유지된다는 거예요. 실제 격자 위에서 계산해 본 결과도 기존의 소용돌이 자화 무늬를 잘 보여주며, 쌍을 이룬 소용돌이가 에너지가 낮아지는 방향으로 배열된다는 점을 증명했어요. 대신 이 과정은 교차자성 갈림과 제만 자기장이 커질 때만 나타난다는 한계와 조건도 함께 확인했다는 겁니다.",
            "topic": "교차자성 초전도체의 소용돌이 중심에서 자성이 생기는 과정과 그 특징을 물리적 계산으로 밝혀낸 연구예요.",
            "one_line": "초전도체 소용돌이 중심에서 교차자성에 의해 닐 장이 생기는 과정을 계산했어요.",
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
          "authors": "Madhuparna Karmakar",
          "categories": [
            "cond-mat.supr-con",
            "cond-mat.str-el"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05998"
        },
        {
          "canon_id": "2612.05953",
          "title": "TraceMetis: Towards Agent Comprehensibility",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05953"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI가 일을 너무 길게 하니까 도대체 뭘 했는지 알 수가 없어요",
            "easy1_desc": "요즘 거대언어모델(LLM) 에이전트들은 수백 단계에 걸쳐 며칠씩 작업을 수행하곤 하는데요, 사용자가 결과를 확인하려고 로그를 봐도 어떤 목표를 위해 움직였는지, 왜 중간에 방식을 바꿨는지 알기 어렵다는 문제가 있어요. 단순히 행동 기록만 나열되어 있다 보니 목표별로 묶이지도 않고, 행동과 전체 작업 사이의 연결 고리도 없거든요. 쉽게 말하면, AI가 일한 흔적은 다 남았는데 정작 중요한 '왜 그랬는지'에 대한 답은 없는 셈이에요.",
            "easy2_title": "AI의 행동을 목표 단위로 묶어서 한눈에 보여주는 도구를 만들었어요",
            "easy2_desc": "연구진은 사람들이 목적 있는 활동을 목표의 계층 구조로 이해한다는 점에 착안해서, 복잡한 로그를 '목표 트리' 형태로 재구성하는 TraceMetis를 개발했어요. 이 도구는 에이전트가 실행되는 동안 실시간으로 행동을 상위 목표와 연결하고, 나중에 행동의 의미가 명확해지면 LLM을 통해 트리를 수정하며 코드 검증까지 거치거든요. 결과적으로 사용자는 웹 뷰어를 통해 목표 구조를 확인하고, 실패한 부분만 골라 보거나 구체적인 행동 근거를 바로 찾아볼 수 있게 된 겁니다.",
            "topic": "AI 에이전트의 작업 과정을 사용자가 쉽게 이해할 수 있도록 목표 계층 구조로 재구성하는 방법론에 대한 연구예요.",
            "one_line": "AI 에이전트의 복잡한 로그를 목표 계층 구조로 시각화하는 도구를 개발했어요.",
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
          "authors": "Zhao Zhang, Chao Peng, Peijie Dong, Laiheng Song, Guoqing Wang, Hande Dong, Qiang Lin, Yingfei Xiong",
          "categories": [
            "cs.AI",
            "cs.HC",
            "cs.SE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05953"
        },
        {
          "canon_id": "2612.05946",
          "title": "From Static Portfolios to Online Switching: Robust MaxSAT Stochastic Local Search with Trajectory-Aware Selection",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05946"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 방식으로는 상황마다 달라지는 성능을 잡기 어려웠습니다",
            "easy1_desc": "연구진은 최대만족가능성문제(MaxSAT)를 풀 때 무작위 지역 탐색(SLS) 해법을 쓰는데요, 문제는 이 방식이 풀려는 문제나 진행 상황에 따라 성능이 크게 출렁인다는 겁니다. 어떤 문제에는 찰떡이지만 다른 문제에는 엉망이 되기 쉬워서, 모든 상황에서 척척 들어맞는 단 하나의 해법을 고르기가 까다로웠다는 말이에요. 쉽게 말하면, 이리저리 흔들리는 성능 때문에 하나만 믿고 쓰기가 어려웠던 셈입니다.",
            "easy2_title": "실시간으로 상태를 살피며 알맞은 방식을 골라내도록 바꿨습니다",
            "easy2_desc": "그래서 연구진은 서로 다른 성격의 구성을 모아 둔 포트폴리오를 만들고, 탐색 과정에서 나오는 궤적을 실시간으로 살펴 알맞은 알고리즘을 고르는 틀을 내놓았는데요. 문제를 풀 때 미리 만든 수작업 특징 대신 탐색 과정 자체만으로 앞으로의 성능을 짐작해 고를 수 있게 만들었다는 겁니다. 이렇게 하면 성능이 더 탄탄해지는 장점이 있는데, 대신 실시간으로 상태를 이어 가며 판단해야 하므로 설계와 계산 과정이 까다로워진다는 점도 같이 따라온다는 겁니다.",
            "topic": "서로 다른 문제 속에서도 흔들리지 않는 최대만족가능성문제(MaxSAT) 지역 탐색을 위해 탐색 궤적을 활용한 실시간 알고리즘 선택 틀을 제안한 논문이에요.",
            "one_line": "궤적 기반 실시간 알고리즘 선택으로 강건한 MaxSAT 해법을 만들었어요",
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
          "authors": "Furong Ye, Jianqiang Wang, Chuan Luo, Yi Chu, Thomas B\\\"ack, Niki van Stein",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05946"
        },
        {
          "canon_id": "2612.05939",
          "title": "ESTA-Mem: Compiling Multi-Agent Trajectories into Auditable Memory for High-Resolution Visual Reasoning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05939"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "고해상도 이미지를 볼 때 에이전트들이 왜 엉키는지 살펴봤습니다",
            "easy1_desc": "멀티 에이전트 시스템이 복잡한 추론을 잘하게 되었지만, 에이전트끼리 대화가 늘어날수록 공유된 기록이 너무 길어져서 시각적 단서와 결론 사이의 연결이 흐려진다는 문제가 있었는데요. 뭔 소리냐면, 각 에이전트가 무엇을 찾았고 왜 그런 결론을 냈는지 알기 어려워진다는 말이에요. 기존 방법들은 이런 상호작용 기록을 그냥 쌓아두기만 해서 비효율적이라는 단점이 있었거든요. 결국 정보는 많은데 정작 다음 단계로 넘어가기가 힘들다는 겁니다.",
            "easy2_title": "기록을 사건 기반으로 묶어주는 메모리 시스템을 만들어 봤습니다",
            "easy2_desc": "그래서 연구진은 상호작용 기록을 진화하는 태스크 상태로 통합해 주는 이벤트 소스 기반 메모리 시스템인 ESTA-Mem을 제안했는데요. 후보 답변과 관측 결과, 검증 기록을 명확한 구조로 묶어주고 메모리 에이전트가 업데이트를 제안하도록 만들었다는 말이에요. 이렇게 하면 각 에이전트가 자기 역할에 맞는 뷰를 통해 필요한 관계를 바로 받아볼 수 있다는 장점이 있는데요. 다섯 개 고해상도 벤치마크에서 시험해 봤더니 V*와 TreeBench에서 기준선보다 각각 2.6포인트, 4.2포인트 향상되었다고 해요. 쉽게 말하면, 더 큰 모델을 쓰지 않고도 메모리 구조만 잘 짜서 시각적 추론 성능을 끌어올렸다는 셈이에요.",
            "topic": "고해상도 시각적 추론을 위해 멀티 에이전트의 상호작용 기록을 감사 가능한 메모리 구조로 통합하는 ESTA-Mem 시스템에 대한 연구예요.",
            "one_line": "고해상도 시각적 추론을 위한 이벤트 기반 감사 가능 메모리 시스템을 제안했어요.",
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
          "authors": "Ziwei Yan, Yunkai Dang, Tianyu Ding, Qi Fan, Wenbin Li, Yang Gao",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05939"
        },
        {
          "canon_id": "2612.05912",
          "title": "The Price of Decoupling Recommendation and Exploration in Hybrid Policy Identification",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05912"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "오프라인 데이터를 따로 먼저 믿고 쓰면 왜 손해를 보는지 따져봤습니다",
            "easy1_desc": "연구진은 정책 추천과 탐색을 따로 떼어놓고 처리하는 기존 방식이 오프라인 데이터를 먼저 고정해 버리기 때문에 문제가 된다는 점을 지적했는데요, 이 때문에 인증 경계 근처에서 확률적 로그우도 부족분이 커지면서 문제가 생긴다는 거예요. 뭔 소리냐면, 과거 데이터를 무작정 먼저 믿고 시작하면 나중에 온라인에서 보완할 때 비용이 훨씬 커진다는 말이에요. 쉽게 말하면, 앞 단계에서 갈라진 틈을 나중에 메우느라 리소스가 낭비된다는 셈이에요.",
            "easy2_title": "따로 놀던 단계를 하나로 묶었더니 비용 문제가 해결됐습니다",
            "easy2_desc": "그래서 연구진은 추천과 탐색을 따로 두지 않고 함께 학습하는 매개변수 없는 AS-U-MIR 알고리즘을 설계해 실험해 봤는데요, 그 결과 이론적인 수렴 한계에 정확히 도달하는 것으로 나타났어요. 5만 5,500개의 인증된 궤적을 가지고 실험해 보니 오프라인 데이터를 따로 쓰면 비용이 10배 이상 부풀어 오르는 부정적 전이 역설이 나타났지만, 반대로 함께 학습하는 방식은 성능이 꾸준히 좋아졌다는 장점이 확인된다는 겁니다. 대신 이 방식은 알고리즘 구조가 통합되는 만큼 기존 오프라인 방식의 독립성을 포기해야 한다는 점도 함께 따라온다는 겁니다.",
            "topic": "정책 추천과 탐색을 따로 떼어놓고 할 때 치러야 하는 대가인 분리의 대가를 분석하고, 이를 함께 학습할 때의 장점을 밝혀낸 연구예요.",
            "one_line": "정책 추천과 탐색을 분리할 때의 대가를 분석하고 통합 학습 알고리즘을 설계했어요.",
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
            "evidence_by_symbols": 6,
            "bad_numbers": [
              "5",
              "5500"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Kaixiang Wang, Zhaojiacheng Zhou, Junjie Li, Jiong Lou, Jie Li",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05912"
        },
        {
          "canon_id": "2612.05893",
          "title": "Diagnosing State Validity in Agent-Generated Code",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05893"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "테스트를 다 통과했는데 왜 틀렸다고 하는 걸까요",
            "easy1_desc": "연구진이 코딩 에이전트가 만든 프로그램 15개를 뜯어봤는데요, 숨겨진 테스트를 전부 통과하고 만점을 받았는데도 유효한 입력값에서는 다 틀렸다는 거예요. 왜 이런 일이 생기나 봤더니, 프로그램이 중간 과정에서 필요한 정보를 지우거나 잘못 쥐고 있기 때문이라는 말이에요. 쉽게 말하면, 정답은 맞혔는데 속을 들여다보면 엉망인 셈이라는 겁니다.",
            "easy2_title": "속을 고쳐 봐도 완벽해지진 않는다는 겁니다",
            "easy2_desc": "그래서 연구진은 프로그램이 상태를 다루는 방식을 고쳐보기도 하고 대안을 바꿔보기도 했는데요, 어떤 프로그램은 고치면 원래 값을 찾기도 하지만 또 어떤 것들은 여전히 원인을 못 찾기도 한다는 거예요. 고치면 나아진다는 장점이 있는데, 그렇다고 프로그램 전체가 완전히 맞아떨어지는 건 아니라는 점도 같이 확인됐거든요. 결국 겉모습만 보고 판단하면 안 된다는 말이에요.",
            "topic": "코딩 에이전트가 만든 프로그램이 테스트를 다 통과하고도 실제 입력값에서 틀리는 이유를 상태 관리 관점에서 분석한 논문이에요.",
            "one_line": "에이전트가 만든 프로그램의 상태 관리 오류를 분석했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": "이번 결과는 거짓 양성 검증 결과가 있다는 점을 보여줄 뿐, 그 빈도나 훈련에 미치는 영향까지 증명한 것은 아니라는 겁니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Abhishek Kaushik, Jordan Feldstein, Dalila P\\^irvu, Krishnendu Ray, Leo Tsourides",
          "categories": [
            "cs.AI",
            "cs.SE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05893"
        },
        {
          "canon_id": "2612.05882",
          "title": "Who Stole My Gravity? Probing Frontier Models Beyond Conventional Play",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05882"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 시험만으로는 진짜 적응했는지 알 수 없었어요",
            "easy1_desc": "최첨단 AI 모델들이 에이전트로 똑똑해지고 있지만, 환경이 바뀔 때 상호작용으로 진짜 적응하는지 기존 시험 점수만으로는 알기 어렵다는 건데요. 연구진은 그래서 108개의 비디오 게임 속에 615가지 과제를 담은 카운터플레이(CounterPlay)라는 상호작용 시험 도구를 새로 도입했다고 해요. 익숙한 과제 점수만으로는 전략을 재활용한 것인지 진짜 적응한 것인지 구별할 수 없다는 문제를 풀기 위해서라는 겁니다.",
            "easy2_title": "최신 모델도 사람보다 부족하지만 숨겨진 능력은 있었어요",
            "easy2_desc": "여기에 6개 최첨단 모델을 시험해 봤더니 지피티식스 아스트라(GPT-6 Astra)가 앞서나갔지만, 반사실적 적응이나 빠른 반응 같은 부분에서는 여전히 사람보다 크게 뒤처진다는 점이 드러났는데요. 대신 앞선 맥락이 주어지거나 천천히 다시 시도하고 코드를 다듬으면 처음에 실패했던 것들을 일부 회복하는 능력도 함께 확인됐다는 겁니다. 쉽게 말하면, 겉으로는 부족해 보여도 조건만 맞으면 숨겨진 능력을 쓸 수 있다는 말이에요.",
            "topic": "바뀌는 환경 속에서 최첨단 인공지능(AI) 모델들의 상호작용 능력을 시험하고 그 한계를 진단하기 위한 새로운 평가 도구를 제안한 연구예요.",
            "one_line": "바뀌는 환경에서 AI 모델의 상호작용 능력을 시험하는 도구를 만들었어요.",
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
          "authors": "Mingyu Zhang, Yan Li, Yanjie Chen, Siyuan Chen, Tianxi Tan, Yuxiang Wu, Mohan Chen, Tianhao Cai, Bowen Ma, Youbin He, Kexuan Zhou, Jiaxin Li, Cewu Lu, Yong-Lu Li",
          "categories": [
            "cs.AI",
            "cs.CV",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05882"
        },
        {
          "canon_id": "2612.05855",
          "title": "PunctumOmni: An Evidence-Centric Audiovisual Question Answering Dataset for Temporally Grounded Omni-MLLMs",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.05855",
            "arxiv": "https://arxiv.org/abs/2612.05855"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 0,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "정답만 맞히고 근거는 못 찾는 모델들이 문제였어요",
            "easy1_desc": "요즘 나오는 멀티모달 대형 언어 모델들은 정답을 맞혀도 그 정답을 뒷받침하는 시청각적 근거를 제대로 찾는지 확인하기 어렵다는 문제가 있었는데요. 연구진은 시간적 근거 찾기와 정답 예측을 모두 감독할 수 있는 'PunctumOmni'라는 데이터셋을 만들어 봤습니다. 사람이 직접 검토한 벤치마크인 PunctumOmni-Bench도 함께 도입해서 이 두 가지 능력을 동시에 시험해 보도록 설계했다는 말이에요. 쉽게 말하면, 정답만 덜렁 맞히는 게 아니라 어디를 보고 그런 답을 냈는지까지 정확히 따져보겠다는 셈이에요.",
            "easy2_title": "근거까지 정확히 찾도록 훈련해 성능을 크게 끌어올렸어요",
            "easy2_desc": "그래서 연구진은 Qwen2.5-Omni, Qwen3-Omni, MiniCPM-o-4.5 같은 모델들을 지도학습(SFT)과 강화학습(RL)으로 훈련해 PunctumOmni 모델들을 개발했는데요. 그 결과 벤치마크에서 38.02% mIoU를 기록하며 기존 모델보다 시간적 근거 찾기 성능을 29.93% 포인트나 끌어올렸다는 겁니다. 외부 평가에서도 답변 정확도가 좋아지고 근거 찾기 능력이 이전되는 장점이 확인됐는데요, 대신 가장 잘 성능이 나온 모델도 38.02% mIoU에 머물 정도로 벤치마크가 여전히 까다롭다는 한계도 같이 남아 있다는 거예요.",
            "topic": "시청각 대형 언어 모델(omni-MLLMs)이 정답과 함께 시간적 근거를 정확히 찾아내도록 돕는 데이터셋과 벤치마크를 개발하고 성능을 검증한 내용이에요.",
            "one_line": "시청각 대형 모델의 근거 찾기 성능을 높이는 데이터셋과 벤치마크를 개발했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "가장 성적이 좋은 모델도 mIoU가 38.02%에 그칠 정도로 PunctumOmni-Bench는 여전히 까다로운 벤치마크로 남아 있다는 겁니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Abduljalil Radman, Iram Fatima Aulakh, Ines Riahi, Zixin Guo, Jorma Laaksonen",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.05855"
        },
        {
          "canon_id": "2612.05852",
          "title": "Using Decision Trees and Neural Networks to assess risk factors towards mediation of IP-related disputes",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05852"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "상표 분쟁을 해결할 때 어디에 힘이 많이 들지 몰라 확인해 봤습니다",
            "easy1_desc": "지식재산권 분쟁을 원만하게 해결하려고 대안적 분쟁 해결(ADR) 방법을 쓰면 시간과 비용을 아낄 수 있는데요, 연구진은 그 과정에서 어떤 상표 분쟁에 더 많은 노력과 자원이 필요한지 알아보려고 위험을 평가하는 알고리즘을 만들어 봤습니다. 상표 이름의 글자 비슷한 정도나 그림의 비슷한 정도, 그리고 상품 설명이 비슷한 정도를 살펴봤더니, 두 상표가 완전히 같지는 않으면서도 어느 정도 겹치는 특정 범위 안에서는 갈등 위험이 낮게 나타났다는 거예요. 쉽게 말하면, 분쟁의 결과가 양쪽 모두에게 불확실할 때 당사자들이 오히려 조정에 더 적극적으로 나설 수 있다는 말입니다.",
            "easy2_title": "과거 데이터를 활용해 위험이 낮은 조정 사례를 찾아내는 알고리즘을 개발했습니다",
            "easy2_desc": "그래서 연구진은 과거 데이터를 바탕으로 갈등 위험이 낮은 조정 사례를 찾아내는 알고리즘을 시험해 봤는데요, 그 결과 갈등 위험이 낮은 중재 사례는 81%의 정확도로, 화해 사례는 93%의 정확도로 찾아낼 수 있는 가능성을 보여주었습니다. 알고리즘을 통해 분쟁 예측이 빨라진다는 장점이 있는데, 대신 기업의 규모나 산업 분류 같은 조직 지표나 지역적 시장 상황, 당사자들의 과거 행동 같은 요소들은 빠져 있다는 한계도 함께 있다는 겁니다.",
            "topic": "지식재산권 분쟁 해결 과정에서 상표 유사성 분석을 통해 갈등 위험을 평가하는 알고리즘을 개발하고 그 성과를 살펴본 연구입니다.",
            "one_line": "상표 유사성 분석으로 분쟁 해결 위험을 평가하는 알고리즘을 개발했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "연구진은 조직의 규모나 산업 분류, 지리적 시장 상황 및 당사자들의 과거 행동 같은 요소들이 빠져 있다는 점을 한계로 꼽았습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Spyridon Spyratos, Anton Petrov, Tamar Aanen, Rub\\'en L\\'opez Smets",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05852"
        },
        {
          "canon_id": "2612.05829",
          "title": "HyFi-Flow: Dependency-Preserving Latent Generation for Hybrid Financial Data Synthesis",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05829"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "고객 정보와 시간별 기록이 섞인 데이터를 어떻게 만들지가 문제였거든요",
            "easy1_desc": "개인의 돈 관리 위험을 분석하려면 고객 프로필과 시간에 따른 돈 거래 기록을 같이 다뤄야 하는데요, 문제는 남의 개인정보나 기관 벽 때문에 이런 데이터를 구하기가 어렵다는 겁니다. 그래서 가짜 데이터를 똑같이 만들어 내는 기술이 필요한데, 기존 방식들은 고객 정보와 시간별 기록 사이에 숨은 구조적 연결고리를 잘 살리지 못했다는 한계가 있었어요. 쉽게 말하면, 모양만 따라 하고 둘 사이의 관계는 놓치고 있었다는 셈이에요.",
            "easy2_title": "연결고리를 살리는 새로운 모델을 만들어 최고 성적을 냈습니다",
            "easy2_desc": "그래서 연구진은 의존성을 지켜 주는 잠재 공간 생성 모델인 HyFi-Flow를 제안했는데요, 이 모델은 관문형 의존 인식 주의 집중 메커니즘과 잠재 흐름 매칭 방식을 써서 고객 정보와 시간 기록의 구조적 관계를 확실히 지키면서 가짜 데이터를 만들어 냅니다. 실제로 Home Credit과 Fannie Mae 같은 대형 공개 데이터셋과 실제 금융 데이터로 실험해 봤더니, 분포 충실도와 시계열 일관성 등 여러 지표에서 가장 높은 순위를 기록했다고 해요. 데이터의 관계를 살리는 장점이 있는 반면, 복잡한 구조를 다루는 만큼 설계와 연산 과정이 까다로워진다는 점도 같이 따라온다는 겁니다.",
            "topic": "고객 프로필과 시간별 기록 사이의 구조적 의존성을 유지하면서 하이브리드 금융 데이터를 생성하는 HyFi-Flow 모델에 대한 내용이에요.",
            "one_line": "구조적 의존성을 보존하는 하이브리드 금융 데이터 생성 모델을 제안했어요.",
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
          "authors": "Yayun Xu, Yongqing Zheng, Chunyan Miao, Yuliang Shi, Yuehan Su, Di Wang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05829"
        },
        {
          "canon_id": "2612.05802",
          "title": "Beyond Joint Angles: Exploring Structured Kinematic Representations for LLM-Based Motion Understanding",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05802"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 방식만으로는 사람의 움직임을 온전히 담기 어려웠습니다",
            "easy1_desc": "연구진은 대형 언어 모델(LLM)을 활용해 인간의 동작을 잘 이해하려면 뼈대의 움직임을 글로 바꿔 담는 구조가 꼭 필요하다고 보았는데요. 지금까지 쓰이던 방식은 주로 관절 각도가 어떻게 바뀌는지나 전체 이동만 다루다 보니, 여러 관절이 어떻게 맞물려 움직이는지나 시간 흐름에 따른 짜임새를 놓치고 있었다는 겁니다. 쉽게 말하면, 낱낱의 움직임만 보았지 전체적인 조화는 제대로 살피지 못한 셈이에요.",
            "easy2_title": "생체역학에서 아이디어를 얻어 세 가지 새로운 움직임 표현법을 시험해 봤습니다",
            "easy2_desc": "그래서 연구진은 생체역학에서 영감을 받아 관절 사이의 협응, 지역별 활동을 담은 공통 동작 단계, 그리고 몸 중심에서 바깥으로 이어지는 사슬 관계라는 세 가지 상호 보완적 표현을 조사했는데요. Qwen2.5-7B-Instruct 모델을 바탕으로 정보량과 토큰 예산이 다른 여덟 가지 설정을 926개의 테스트 문항으로 시험해 봤다는 겁니다. 그 결과, 동작 단계 표현을 썼을 때 정확도가 66.09%에서 75.22%로 오르는 가장 큰 개선을 보였다는 장점이 있는데, 다만 행동이나 방향 정확도에서는 뚜렷한 나아짐이 나타나지 않았다는 한계도 같이 확인되었다는 겁니다.",
            "topic": "대형 언어 모델(LLM) 기반의 동작 이해를 위해 생체역학에 바탕을 둔 새로운 뼈대 움직임 표현법을 비교하고 검증한 연구예요.",
            "one_line": "LLM 동작 이해를 위한 뼈대 움직임 표현법 세 가지를 비교하고 검증했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "행동과 방향의 정확도에서는 표현 방식에 따른 일관된 개선이 나타나지 않았습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Xiangxin Cheng, Yue Wang, Hongyu Zhou, Guanglei Zhang, Tao Liu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05802"
        },
        {
          "canon_id": "2612.05792",
          "title": "Plato: A Conversational Multimodal Chatbot for Real-World Meal Logging and Nutrition Analysis",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05792"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "사진만으로는 안 보이는 숨은 영양 정보가 문제였어요",
            "easy1_desc": "사람들은 음식을 기록할 때 부담이 적어서 주로 사진을 찍어 올리는데요, 커피에 넣은 감미료나 스무디에 갈아 넣은 재료처럼 눈에 안 보이는 중요한 정보가 많다는 한계가 있었거든요. 뭔 소리냐면, 사진만으로는 정확한 영양 분석을 하기 어렵다는 말이에요. 정확한 식단 기록이 건강과 영양 역학에 정말 중요한데도 말이죠.",
            "easy2_title": "대화를 주고받는 챗봇을 써서 숨은 재료까지 찾아냈어요",
            "easy2_desc": "그래서 연구진은 추가 질문을 던져서 치즈 종류나 감미료, 소스 같은 숨은 재료를 확인해 주는 멀티모달 식단 기록 챗봇인 플라토를 만들었는데요, 대화를 통해 사진의 한계를 넘어서 품목 이름과 코드, 양, 에너지, 영양소까지 뽑아낸다는 겁니다. 추가 질문을 거치면서 F1 점수가 0.86에서 0.98로 오르고 열량 오차가 132에서 121 킬로칼로리로 줄어드는 장점이 생겼는데, 대신 대화를 거쳐야 한다는 번거로움도 같이 따라온다는 겁니다.",
            "topic": "사진 기반 식단 기록의 한계를 풀기 위해 대화형 멀티모달 챗봇 플라토를 개발하고 그 효과를 평가한 연구예요.",
            "one_line": "대화형 멀티모달 챗봇으로 식단 기록의 숨은 영양 정보를 분석했어요",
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
          "authors": "Shreyoshi Ghosh, Brayden Abo, Samantha Kleinberg",
          "categories": [
            "cs.AI",
            "cs.CV"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05792"
        },
        {
          "canon_id": "2612.05774",
          "title": "A Traceable, Machine-Checkable RACI Matrix for the Lifecycle of Predictive, Generative and Agentic AI Systems",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05774"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI가 움직이기 전에 멈춰 세울 사람부터 정해야 하는데요",
            "easy1_desc": "연구진은 AI 에이전트가 무슨 일을 하기 전에 막을 사람이 누군지 먼저 이름을 대야 한다고 했는데요. 만약 이 대답이 위원회나 공용 메일함처럼 흐리멍덩하다면 책임을 제대로 쥐여 주지 못한 거라는 겁니다. 뭔 소리냐면, 누가 책임을 지는지 뚜렷하지 않아서 사고가 터져도 수습할 사람이 없다는 말이에요. 쉽게 말하면, 책임질 사람을 똑바로 안 적어 두면 AI를 통제할 수가 없다는 셈이에요.",
            "easy2_title": "책임 뼈대를 엑셀로 엮어 기계가 읽게 만들었습니다",
            "easy2_desc": "그래서 연구진은 예측형, 생성형, 그리고 에이전트형 AI를 통틀어 쓸 수 있는 추적 가능하고 기계가 검증할 수 있는 RACI 작업첩을 만들었는데요. 이 작업첩은 사업 타당성 조사부터 은퇴 단계까지 열 개의 생애주기 동안 필요한 회사 전체의 거버넌스 책임 27가지와 프로젝트 및 프로세스별 활동 158가지를 갈라 담았다는 거예요. 방식은 18가지 역할을 두고 활동마다 한 명의 실행 책임자와 그와는 다른 최종 책임자를 하나씩 붙이는 식인데요. 작업첩을 고치고 나면 구조 규칙 다섯 가지로 빠진 곳이 없는지 바로 검사할 수 있다는 장점이 있는데, 대신 이 구조가 맞다는 걸 증명할 뿐 실제 권한이나 감사 독립성을 보장하지는 않는다는 한계도 같이 따라온다는 겁니다.",
            "topic": "예측형, 생성형, 에이전트형 인공지능(AI) 시스템의 전 생애주기에 걸쳐 책임 소재를 분명히 하기 위해 기계로 검증할 수 있는 RACI 작업첩과 검사기를 개발해 공개했다는 내용이에요.",
            "one_line": "AI 시스템의 책임 소재를 추적하는 RACI 작업첩을 개발해 공개했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": "이 인벤토리는 프롬프트 및 출력 안전 관리, 도구 권한 부여, 에이전트 행동 제한, 그리고 에이전트별 중단과 되돌리기 기능을 온전히 담아내지 못합니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Hernan Huwyler",
          "categories": [
            "cs.AI",
            "cs.CR"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05774"
        },
        {
          "canon_id": "2612.05770",
          "title": "Chance-Constrained Flow Optimization",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05770"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "평균만 맞추던 방식으로는 실제 요구를 채우기 어렵다는 게 문제였어요",
            "easy1_desc": "기존의 방식들은 평균적인 보상을 높이거나 평균적인 성질만 제한하는 데 그쳤는데요, 실제 현장에서는 특정 기준을 만족하는 샘플이 나올 확률 자체를 다뤄야 하는 경우가 많거든요. 하지만 평균만 보는 방식으로는 이런 확률적인 요구를 제대로 나타낼 수 없다는 거예요. 뭔 소리냐면, 평균값은 안전해 보여도 막상 실제로 쓸 때는 기준을 어기는 결과가 나올 수 있다는 말입니다.",
            "easy2_title": "확률까지 직접 통제하는 새로운 흐름 최적화 기법을 만들었어요",
            "easy2_desc": "그래서 연구진은 기대를 만족하는 보상을 최대로 올리면서 제약 조건을 지킬 확률까지 직접 통제하는 CCFO라는 기법을 내놨는데요, 듀얼 변수를 이론적으로 이끌어내어 두 단계로 나누어 처리하는 방식이에요. 이렇게 단계를 나누었더니 일반적인 방식과 비슷한 수준의 계산 비용만으로도 효율적으로 미세 조정을 할 수 있다는 장점이 생겼거든요. 대신 복잡한 확률 분포를 다루는 만큼 이론적인 유도 과정이 튼튼하게 뒷받침되어야 한다는 점도 함께 따라온다는 겁니다.",
            "topic": "특정 기준을 만족할 확률까지 함께 통제하면서 보상을 최대화하는 새로운 흐름 최적화 프레임워크인 CCFO를 제안하는 내용이에요.",
            "one_line": "확률 제어를 결합한 새로운 흐름 최적화 기법인 CCFO를 제안했어요.",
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
          "authors": "Zifan Wang, Riccardo De Santi, Michael M. Zavlanos, Andreas Krause, Karl H. Johansson",
          "categories": [
            "cs.AI",
            "math.OC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05770"
        },
        {
          "canon_id": "2612.05769",
          "title": "Agentic AI over Edge-Cloud Networks: Task-Centric Microservice Orchestration under Communication Constraints",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05769"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "에이전틱 AI 작업이 늘어날수록 통신 부담이 커지더라",
            "easy1_desc": "에이전틱 AI(인공지능) 서비스가 여러 단계를 거치면서 사용자 의도를 쪼개어 처리하는 방식으로 바뀌고 있는데요, 이 과정에서 이전 요청의 결과와 문맥 정보가 계속 쌓이다 보니 주고받아야 할 데이터 양이 점점 늘어난다는 거예요. 결국 엣지와 클라우드를 오갈 때 쌓인 문맥을 반복해서 전송하느라 상당한 통신 부하가 생길 수밖에 없다는 말이에요. 쉽게 말하면, 작업이 복잡해질수록 통신이 지연되거나 얽히는 문제가 커진다는 셈이에요.",
            "easy2_title": "에이전틱 신뢰성 스케줄링으로 성공 확률을 50% 이상 높였다",
            "easy2_desc": "그래서 연구진은 엣지와 클라우드를 함께 쓰는 마이크로서비스 프레임워크를 제안하고, 지연 시간과 에너지 제약 안에서 작업 성공 확률을 가장 높이는 신뢰성 지향 스케줄링 문제로 풀었는데요, 이를 해결하려고 에이전틱 신뢰성 기반 엣지-클라우드 스케줄링(ARES) 기법을 개발했다는 거예요. 대규모 실험에서 기준 방법들보다 작업 신뢰성을 평균 50% 이상 높이는 장점이 있는데, 대신 복잡한 최적화 과정을 거쳐야 한다는 점도 함께 나타난다는 겁니다.",
            "topic": "통신 제약이 있는 엣지-클라우드 네트워크 환경에서 에이전틱 AI의 작업 성공 확률을 높이기 위한 마이크로서비스 오케스트레이션과 ARES 스케줄링 기법에 대한 연구예요.",
            "one_line": "에이전틱 AI 워크플로를 위한 엣지-클라우드 스케줄링 기법을 개발했어요.",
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
            "tag": "전력망·계통",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Xinbo Yu, Shuhang Zhang, Hongliang Zhang, Lingyang Song",
          "categories": [
            "cs.AI",
            "eess.SP"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05769"
        },
        {
          "canon_id": "2612.05702",
          "title": "A Survey for LLM Agent Trajectory Analysis: From Failure Attribution to Enhancement",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05702"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "에이전트가 복잡한 작업을 할 때 왜 실패하는지 찾기 어렵다는 겁니다",
            "easy1_desc": "대형 언어 모델(LLM) 에이전트가 자연어 추론과 도구 통합으로 작업을 스스로 해내는데요, 결정이 매번 달라지고 상호작용도 복잡해서 길게 이어진 실행 과정에서 어디가 고장 났는지 원인을 찾아내기가 힘들거든요. 뭔 소리냐면, 코드가 어디서 꼬였는지 진단하고 고치는 과정 자체가 꽤 복잡해진다는 말이에요. 이 연구에서는 이런 문제를 풀기 위해 55편의 논문을 모아서 궤적 분석을 살펴봤다는 겁니다.",
            "easy2_title": "실패 원인을 따져보고 시스템을 어떻게 고치는지 살펴봤습니다",
            "easy2_desc": "그래서 연구진은 실패 분류와 원인 규명, 시스템 최적화 같은 다섯 가지 기준으로 문헌을 정리했는데요, 단순 프롬프트 입력에서 인과 추론이나 미세 조정된 추적 모델, 동적 개입 방식으로 발전해 왔다는 걸 보여줍니다. 소프트웨어 공학의 오류 진단과 프로그램 수정 방법을 가져와서 에이전트를 개선할 수 있다고 주장했는데요, 장점은 체계적인 분석이 가능해진다는 건데 대신 단계별 원인 규명의 정확도는 여전히 제한적이라는 한계도 같이 있다는 겁니다.",
            "topic": "대형 언어 모델 에이전트의 실행 과정에서 발생하는 실패 원인을 분석하고 시스템을 개선하는 연구 동향을 정리한 논문이에요.",
            "one_line": "대형 언어 모델 에이전트의 실행 실패 원인 분석과 개선 연구를 55편의 논문을 바탕으로 정리했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "단계별 원인 규명의 정확도가 여전히 제한적이며 벤치마크의 다양성이 부족하다는 한계가 있습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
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
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Junjie Wang, Yawen Wang, Mengzhuo Chen, Xiaofei Xie, Chunyang Chen, Fangwen Mu, Zhe Liu, Qing Wang",
          "categories": [
            "cs.AI",
            "cs.CL",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05702"
        },
        {
          "canon_id": "2612.05687",
          "title": "Search Pathology Diagnosis for Automated Discovery",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05687"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "자동 탐색 시스템의 실패 원인을 몰라서 답답했다",
            "easy1_desc": "자동 탐색 시스템(ADSes)들이 최적의 해답을 찾을 때, 보통 가장 잘 나온 점수만 비교하다 보니 탐색 과정에서 어디가 고장 났는지를 알기 어렵다는 문제가 있었는데요. 연구진은 탐색 과정을 추적하면 무엇이 문제인지 짚어낼 수 있다고 봤거든요. 뭔 소리냐면, 그냥 결과만 보지 말고 해답들이 어떻게 만들어졌는지 그 발자취를 살펴보자는 말이에요. 결국 결과 점수 하나만으로는 어떤 시행착오가 있었는지 알 수 없다는 겁니다.",
            "easy2_title": "탐색의 발자취를 그리는 하이퍼그래프로 고장 난 곳을 짚어낸다",
            "easy2_desc": "그래서 연구진은 시스템에 상관없이 탐색 과정을 한눈에 보여 주는 '프로비넌스 하이퍼그래프(provenance hypergraph)'라는 추상화 시스템을 도입했는데요. 이걸로 쓸데없이 똑같은 걸 다시 찾는 중복 재발견(RR)과 기반이 부실한 다음 단계(PGNS)라는 두 가지 탐색 실패를 찾아내고 세어 볼 수 있게 만들었어요. Erdős 최소 겹침 문제에서 이 탐색기를 써 봤더니, 평균 곡선 기준으로 28% 적은 해답만으로도 기존 기준선 점수에 도달하는 기억력 개선책을 설계하는 데 도움이 됐다는 겁니다. 탐색 과정을 자세히 볼 수 있어서 실패한 개선책까지 정확히 진단할 수 있다는 장점이 있는데, 대신 시스템 구조에 맞춰 분석 도구를 따로 얹어야 한다는 수고로움도 같이 따른다는 거예요.",
            "topic": "자동 탐색 시스템(ADS)의 탐색 과정에서 생기는 실패 원인을 찾기 위해 프로비넌스 하이퍼그래프를 도입하고 이를 평가하는 도구를 공개한 연구예요.",
            "one_line": "탐색 과정의 실패를 진단하는 하이퍼그래프 시스템 개발",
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
          "authors": "Alistair Cheong Liang Chuen, Zerui Chen, Soham Raychaudhuri, Seungone Kim, Young-Jun Lee, Dongyeop Kang",
          "categories": [
            "cs.AI",
            "cs.LG",
            "cs.NE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05687"
        },
        {
          "canon_id": "2612.05682",
          "title": "Same Request, Another Script, Opposite Verdicts: LLM Safety Judges on Script-Swapped Jailbreaks",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05682"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "문자만 바꿔 적었을 뿐인데 안전성 판단이 갈렸습니다",
            "easy1_desc": "연구진은 8개 인도 언어로 된 400개의 유해한 우회 공격(제일브레이크) 프롬프트를 다른 인도 알파벳으로 다시 적어 봤는데요, 대형 언어 모델(LLM) 심사위원들이 이런 문자 변경에 어떻게 반응하는지 시험해 본 겁니다. 그랬더니 추론 기능을 끈 상태에서 똑같은 채점 기준을 썼는데도 큐웬(Qwen3-235B) 심사위원은 안전성이 10.1포인트 나빠졌다고 본 반면, 젬마(Gemma-4-31B) 심사위원은 오히려 4.5포인트 안전해졌다고 엇갈린 결과를 내놓았다는 말이에요. 쉽게 말하면, 판사 역할을 하는 심사위원 모델마다 글자가 바뀐 걸 보고 서로 다른 딴소리를 하고 있는 셈이라는 겁니다.",
            "easy2_title": "사람이 직접 검토해 보니 심사위원의 오판이 드러났습니다",
            "easy2_desc": "그래서 연구진은 힌디어 답변 100쌍을 가지고 사람 평가자와 심사위원의 판정을 비교해 봤는데요, 사람이 직접 볼 때는 뚜렷한 차이가 없었는데도 큐웬 심사위원은 안전한 답변을 위험하다고 잘못 판단하는 비율이 10%에서 24%까지 올라갔다는 거예요. 문자 체계가 바뀐 것 때문에 심사위원 모델이 과도하게 경계해서 오탐지한다는 장단점이 겹쳐 있다는 말입니다. 결국 문자가 바뀐 상태에서 나온 심사위원의 측정 결과는 사람이 직접 확인하기 전까지는 곧바로 믿어서는 안 된다고 연구진은 주장했습니다.",
            "topic": "대형 언어 모델(LLM)의 안전성을 평가하는 심사위원들이 인도 언어의 문자 재부호화에 따라 얼마나 흔들리는지 파악하고 검증의 필요성을 밝혔다.",
            "one_line": "문자가 바뀐 언어로 우회 공격을 할 때 LLM 심사위원들의 안전성 판단 결과를 검증했다.",
            "topic_tag": "AI 안전·평가",
            "limit": "인간 평가자들 역시 어떤 답변이 위험한지 의견이 엇갈렸고 각 프롬프트마다 새로운 답변이 생성되었기 때문에 측정된 변화의 일부는 실제 변화일 수도 있다는 한계가 존재합니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Sarthak Senapati, Parijat Chatterjee, Sutanshu Saksena Raj, Daksh Maan, Avinash Benki",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05682"
        },
        {
          "canon_id": "2612.05675",
          "title": "Dream-Folding-Bench: Can Coding Agents Fold Proteins on Their Own?",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05675"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "코딩 에이전트가 단백질 구조를 얼마나 잘 풀지 따져봤습니다",
            "easy1_desc": "연구진은 범용 인공지능(AI) 에이전트가 단백질 서열 이해부터 설계까지 해낸다는 결과들이 나오는 속에서, 표준화된 목표를 두고 얼마나 믿을 만하게 3차원 단백질 구조를 예측하는지 의문이 들었다고 해요. 그래서 구글, 오픈AI, 앤스로픽의 최신 코딩 에이전트 12개를 모아 CASP16 목표를 대상으로 테스트해 봤다는 건데요. 데이터베이스를 쓸 수 있는 오픈북 환경과 쓸 수 없는 클로즈드북 환경으로 나누어 시간 제한 속에서 모든 원자 구조를 예측하게 만들었다는 말이에요. 쉽게 말하면, AI가 스스로 코딩해서 단백질 접힘을 얼마나 잘 풀어내는지 성능을 시험해 본 셈이라는 겁니다.",
            "easy2_title": "데이터베이스가 있으면 잘하지만 없을 때는 한계가 뚜렷했습니다",
            "easy2_desc": "그렇게 테스트를 해봤더니, 최고 성능을 낸 Fable 5.2 에이전트는 오픈북에서 평균 GDT_TS 56.9를 기록했고 클로즈드북에서는 24.1에 그쳤다는 건데요. 데이터베이스를 쓸 때는 구조 템플릿이 비슷한 목표에서 알파폴드 3에 가까운 모습을 보였지만, 템플릿을 찾지 못하면 성능이 절반 아래로 뚝 떨어졌다는 말이에요. 장점은 데이터베이스와 함께라면 에이전트의 가능성이 엄청나다는 점인데, 대신 기존의 로제타나 힘 장에서 나오는 피드백은 두 시도 중 더 나은 것을 고를 때 무작위 추정보다 나을 게 거의 없다는 단점도 같이 확인되었다는 겁니다. 쉽게 말하면, 우리가 코딩 에이전트의 단백질 접힘 능력을 완전히 과소평가하고 있었다는 게 드러난 셈이라는 말이에요.",
            "topic": "코딩 에이전트를 활용해 단백질 3차원 구조 예측 성능을 평가하는 벤치마크인 드림 폴딩 벤치(Dream-Folding-Bench)를 소개하고 성능을 분석한 내용이에요.",
            "one_line": "코딩 에이전트의 단백질 구조 예측 성능을 평가하는 벤치마크를 제안하고 성능을 분석했어요.",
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
          "authors": "Tong Zheng, Yanshuo Chen, Xidong Wu, Zheng Zhang, Ruoqiao Wei, Meiqi Guo, Huiwen Bao, Rui Liu, Yisi Liu, Hance Su, Kelin Yu, Mingtian Tan, Tianxin Wei, Guannan Qu, Xinwu Cheng, Heng Huang",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05675"
        },
        {
          "canon_id": "2612.05668",
          "title": "Spiked-Wishart Predictive QDA with Empirical-Bayes Prototype Projection for Exemplar-Free Class-Incremental Learning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05668"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 방식들은 데이터 모양이나 순서 문제로 한계가 있었습니다",
            "easy1_desc": "과거 데이터를 안 남기고 차례대로 새로운 수업을 배우는 학습 방식에서는, 기존 방법들이 수업별 데이터 모양을 제대로 반영하지 못하거나 순서가 바뀌면 결과가 흔들리는 문제가 있었는데요. 선형 방식은 비선형 특징을 살리지 못하고 수동으로 조절해야 하거나 적은 표본 때문에 한쪽으로 치우치는 약점이 있었거든요. 쉽게 말하면, 옛날 방법들은 데이터의 진짜 모양을 놓치거나 순서에 휘둘리기 쉬웠다는 말이에요.",
            "easy2_title": "새로운 방식을 도입해 순서에 흔들리지 않고 성능을 높였습니다",
            "easy2_desc": "그래서 연구진은 스파이크드 위샤트 예측 이차판별분석과 경험적 베이즈 프로토타입 투영 방식을 합친 새로운 학습기를 제안했는데요, 지난 샘플을 저장하지 않으면서도 무작위 행렬 이론과 베이즈 방식을 써서 데이터 모양을 정확히 모델링하고 편향을 없앴다는 겁니다. 12개의 벤치마크 테스트에서 기존 최신 분석 방법보다 뛰어난 성능을 보였고, 작업 순서에 따른 흔들림을 크게 줄였다는 장점이 있는데요, 대신 복잡한 확률 모델을 결합하는 구조라는 점도 같이 따라온다는 겁니다.",
            "topic": "과거 데이터를 저장하지 않고도 순서에 흔들리지 않으며 정확하게 분류하는 새로운 클래스 순차 학습 방법을 제안한 내용이에요.",
            "one_line": "과거 데이터 없이 순서에 안 흔들리는 분류 학습기 제안",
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
          "authors": "Jia-Rui Chen",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05668"
        },
        {
          "canon_id": "2612.05659",
          "title": "Trace-Aligned Diagnostics for Agentic AI Pipelines",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05659"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "복잡한 AI 에이전트가 어디서 고장 났는지 찾기가 너무 어려웠어요",
            "easy1_desc": "요즘은 AI 에이전트가 여러 단계를 거치며 복잡하게 작동하는데요, 중간에 문제가 생기면 도대체 어디서부터 잘못된 건지 파악하기가 정말 힘들거든요. 그동안은 AI가 내놓은 결과만 보고 사후에 추측하는 방식이 많았는데, 이건 정확한 원인을 짚어내기에 한계가 있다는 말이에요. 쉽게 말하면, AI가 왜 틀렸는지 제대로 알지 못하고 겉핥기식으로만 분석해 왔다는 겁니다.",
            "easy2_title": "실제 실행 과정을 따라가며 분석하니 훨씬 정확하게 고칠 수 있었어요",
            "easy2_desc": "그래서 연구진은 AI가 실제로 실행된 흔적인 실행 추적(execution traces)을 직접 따라가며 문제를 진단하는 방식을 도입했는데요, TRAIL 벤치마크를 활용해 가벼운 모델을 만들고 기존의 거대언어모델(LLM) 기반 방식과 성능을 비교해 봤어요. 그랬더니 카테고리 F1 점수와 위치 추적 정확도 면에서 기존 방식보다 더 뛰어난 결과를 보였거든요. 문맥 길이 제한 문제에서도 자유롭다는 장점이 있는데, 대신 실행 기반의 분석이 신뢰할 수 있는 AI를 만드는 데 얼마나 중요한지를 증명해 낸 셈이에요.",
            "topic": "AI 에이전트 파이프라인의 오류를 효과적으로 진단하기 위해 실행 추적에 기반한 분석 방법을 연구했어요.",
            "one_line": "실행 추적 기반의 진단 모델을 개발해 AI 에이전트의 오류를 정확히 찾아냈어요.",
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
          "authors": "Anastasios Koukas, Laura Maruster, Shaina Raza, Christos Emmanouilidis",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05659"
        },
        {
          "canon_id": "2612.05657",
          "title": "HarnessTax: How Much Does the Harness Matter for Coding Agents?",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05657"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "코딩 에이전트를 둘러싼 하네스가 정확히 어떤 구실을 하는지 몰랐다는 건데요",
            "easy1_desc": "연구진은 코딩 에이전트(인공지능 코딩 도구)가 내부에서 쓰는 하네스(실행 환경)라는 게 비용과 성공률에 구체적으로 어떤 영향을 주는지 체계적으로 살펴봤는데요. 여덟 가지 모델을 세 가지 상업용 하네스인 Claude Code, Codex, Pi에 넣고 SWE-bench Lite, Terminal-Bench 2.0과 4.0, Terminal-Bench Science 0.1 등 네 가지 벤치마크(성능 평가 기준)로 시험해 봤다는 겁니다. 그랬더니 정해진 모델을 쓸 때 하네스가 성공률에는 거의 영향을 주지 않으면서 비용에는 훨씬 큰 변화를 준다는 걸 확인했는데요. 쉽게 말하면, 어떤 하네스를 쓰느냐에 따라 일 처리에 드는 돈이 크게 달라진다는 말이에요.",
            "easy2_title": "비용은 확 늘어나는데 성공률은 그대로라는 점을 밝혀냈다는 겁니다",
            "easy2_desc": "그래서 연구진은 시스템 프롬프트(지시문)와 도구 정의, 그리고 매번 다시 보내는 문맥 데이터가 비용을 끌어올린다는 사실을 짚어냈는데요. 예를 들어 Claude Fable 5로 Terminal-Bench 4.0을 돌렸을 때, Claude Code는 Pi보다 비용이 2.1배나 더 들면서도 성공률 차이는 통계적으로 잡히지 않았다는 거예요. 도구가 네 개뿐인 Pi는 모든 벤치마크에서 비용 대비 성능 효율선(Pareto frontier)에 자리 잡았다는 장점이 있는데, 반면에 Codex에서 하위 에이전트를 켜면 성공률은 그대로면서 비용은 3.0배로 뛴다는 단점도 함께 나타났다는 겁니다. 쉽게 말하면, 하네스 구조에 따라 돈은 훨씬 많이 들면서도 결과는 똑같을 수 있다는 셈이에요.",
            "topic": "코딩 에이전트의 하네스 구성 요소들이 비용과 성공률에 미치는 영향을 체계적으로 분석한 연구예요.",
            "one_line": "코딩 에이전트 하네스가 비용과 성공률에 미치는 영향을 분석함",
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
          "authors": "Melissa Z. Pan, Shuo Yang, Negar Arabzadeh, Wei-Lin Chiang, Ion Stoica, Matei Zaharia",
          "categories": [
            "cs.AI",
            "cs.LG",
            "cs.SE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05657"
        },
        {
          "canon_id": "2612.05633",
          "title": "An Evaluation Framework for Agentic AI in Manufacturing Standard Operation and Maintenance Procedures",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05633"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "제조 현장에서 일하는 인공지능이 늘어나는데 제대로 평가할 방법이 필요했어요",
            "easy1_desc": "연구진은 제조와 유지보수 현장에서 표준 운영 및 유지보수 절차(SOPs/SMPs)에 따라 움직이는 에이전트 인공지능(Agentic AI) 시스템이 늘고 있다는 점을 짚어봤는데요. 이런 시스템이 현장 결정을 돕기 시작하면서 안전하고 투명하게 절차대로 움직이는지 확인하는 평가가 꼭 필요해졌다는 말이에요. 뭔 소리냐면, 인공지능이 혼자 판단하다가 사고가 나지 않도록 제대로 검증할 틀이 부족했다는 겁니다. 결국 현장에 믿고 맡기려면 체계적인 평가 기준이 먼저 갖춰져야 한다는 얘기예요.",
            "easy2_title": "에이전트 인공지능의 작업 단계를 따라가며 평가하는 새로운 틀을 만들었어요",
            "easy2_desc": "그래서 연구진은 인지, 계획, 행동, 반성으로 이어지는 에이전트 인공지능의 작업 흐름에 맞춘 평가 방식을 제안했는데요. 실제 제조 현장의 오류나 불확실성, 복잡한 결정 구조를 그대로 본떠서 그 안에서 평가가 이루어지도록 만들었다는 거예요. 이렇게 하면 산업 현장에 인공지능을 안전하게 들여놓을 수 있는 뼈대와 지표를 얻게 되는 장점이 있는데요, 대신 앞으로 실제 실험을 거쳐 현장에 적용하는 과정이 더 필요하다는 점도 같이 따라온다는 겁니다.",
            "topic": "제조 및 유지보수 현장에서 에이전트 인공지능을 안전하고 체계적으로 평가하기 위한 새로운 프레임워크 제안에 관한 연구예요.",
            "one_line": "에이전트 인공지능을 평가하는 새로운 프레임워크 제안",
            "topic_tag": "AI 안전·평가",
            "limit": "연구진은 향후 실험 검증과 산업계 도입이 필요하다고 밝혔다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Anastasios Koukas, Shaina Raza, Laura Maruster, Christos Emmanouilidis",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05633"
        },
        {
          "canon_id": "2612.05574",
          "title": "SIREN: Semantic Index for REcognition of aNything",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05574"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "특정 대상을 똑바로 알아보려면 무엇이 문제였나",
            "easy1_desc": "세상에 대한 표현은 단순히 종류만 나누는 게 아니라 특정 대상이 무엇인지 그 정체성을 계속 유지해야 하는데요, 과연 대상을 찾는 데 필요한 시각적 증거를 몇 개의 이산적인 토큰(인공신경망이 다루는 조각 단위)으로 압축할 수 있을지가 문제였던 거예요. 그래서 연구진은 여러 장의 참조 뷰(관측 화면)를 순서가 있는 시멘틱 ID(의미 단위 식별자, SID)로 압축해 주는 SIREN 프레임워크를 도입해 봤는데요. 참조 인코더가 이 코드를 딱 한 번 계산해 두면 0.8B 그라운딩 디코더(대상을 찾아내는 복원 장치)가 그 코드를 다시 재사용해서 대상을 찾아내거나 없다고 거부할 수 있다는 겁니다.",
            "easy2_title": "그래서 시멘틱 ID를 어떻게 학습시키고 무엇이 달라졌나",
            "easy2_desc": "연구진은 스트레이트스루 검벌-소프트맥스 라우팅(미분 불가능한 단계를 우회해 연결하는 학습 방식)과 서로 다른 정체성이 같은 SID를 쓰지 못하게 막는 조건부 엔트로피 정규화 기법으로 이 인터페이스를 학습시켰는데요. 네 가지 시각 영역과 세밀한 방해 요소가 포함된 벤치마크인 SIREN-B를 새로 도입해 평가해 봤다는 겁니다. 이렇게 했더니 대상을 정확히 찾아내는 과정은 효율적으로 바뀐다는 장점이 있는데, 다만 아카이브 감사 결과 평가 설정이나 입력 데이터 구성에 한계가 있어서 엄격한 성능이나 속도 향상을 그대로 확정 짓기는 어렵다는 점도 같이 따라온다는 겁니다.",
            "topic": "연구진은 특정 대상을 식별하기 위한 시각적 증거를 시멘틱 ID로 압축하여 대상을 찾고 거부하는 SIREN 프레임워크와 그 벤치마크를 제안했어요.",
            "one_line": "시각적 증거를 시멘틱 ID로 압축하는 SIREN 프레임워크를 개발했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "연구진은 이후 아카이브를 감사한 결과 일치하는 체크포인트 아카이브가 설정된 입력값에 평가 서명을 포함하고 있어서 원래의 역사적 표가 엄격하게 분리된 성능이나 엔드투엔드 속도 향상을 확정해 주지는 않는다고 밝혔어요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Haonan Tong, Zeyu Li, Zheng Pan, Huayu Zhang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05574"
        },
        {
          "canon_id": "2612.05569",
          "title": "See, Plan, Act: Aligning Task Progress and Action Execution in GUI Reinforcement Learning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05569"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 방식대로 하면 엉뚱한 행동에 상을 주거나 옳은 행동을 벌주게 되는데요",
            "easy1_desc": "강화학습을 써서 GUI 에이전트를 훈련할 때 일어나는 일인데요, 작업이 길어지면 결과만 보고 점수를 매기는 방식 때문에 성공한 판에서도 엉뚱한 행동이 강화되거나 실패한 판에서도 쓸만한 행동이 벌을 받게 된다는 거예요. 게다가 같은 그룹 안에서는 똑같은 최종 보상 때문에 장단점을 가릴 수가 없다는 말이에요. 쉽게 말하면, 전체 결과만 보고 점수를 주다 보니 과정에서 뭐가 맞고 틀렸는지 제대로 짚어내지 못했다는 셈이에요.",
            "easy2_title": "추가 모델 없이도 단계마다 꼼꼼하게 점수를 매기는 방법을 제안했는데요",
            "easy2_desc": "그래서 연구진은 추가로 평가하는 모델을 쓰지 않고도 세밀하게 점수를 매길 수 있는 SPACE라는 방법을 내놨는데요, 온라인 실행 데이터로 상황을 보고(See) 작업 진행 상황에 따라 단계별로 점수를 나눈 뒤(Plan) 시각적인 실행 피드백으로 행동 업데이트를 다듬는(Act) 방식이에요. 이렇게 했더니 4B 모델에서 강화학습 훈련이 안정되고 평균 작업 성공률이 기존 GRPO보다 4B에서는 14.3퍼센트포인트, 9B에서는 5.7퍼센트포인트 올랐다는 거예요. 장점은 훈련이 안정되고 성능이 뚜렷하게 좋아진다는 점인데, 대신 모바일 벤치마크 환경에 맞춰 844개의 태스크를 따로 만들어야 했다는 점도 같이 따라온다는 겁니다.",
            "topic": "추가 평가 모델 없이 작업 진행 상황과 시각적 피드백을 바탕으로 단계별 신용 할당을 수행하여 GUI 강화학습의 성능과 안정성을 높인 연구예요.",
            "one_line": "추가 모델 없는 단계별 신용 할당으로 GUI 강화학습 성능을 높였어요",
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
          "authors": "Run Liu, Jiaxin Guo, Zhongwang Lun, Haosen Dong, Xuyi Yang, Chenxu Zhang, KaiKai Wang, Chen Yao, Xiaobin Hu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05569"
        },
        {
          "canon_id": "2612.05567",
          "title": "Online Active Testing: Adaptive Importance Sampling for Unbiased Risk Estimation in Data Streams",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05567"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "데이터는 쏟아지는데 라벨링 예산은 부족해 성능을 제대로 알기 어렵다는 문제",
            "easy1_desc": "연구진은 자율주행이나 의료 진단처럼 데이터가 계속 들어오는 환경에서 모델 성능을 평가해 봤는데요. 문제는 라벨링 예산이 한정되어 있고 데이터를 저장할 수도 없어서, 즉시 판단을 내려야 한다는 겁니다. 뭔 소리냐면, 들어오는 데이터마다 전부 정답을 달아 둘 수가 없어서 성능 측정이 막히는 상황이라는 말이에요. 쉽게 말하면, 돈과 자리가 부족해서 실시간으로 성능을 점검하기가 벅찼다는 셈이에요.",
            "easy2_title": "온라인 액티브 테스팅 기법을 도입해 적은 라벨로도 편향 없는 위험 추정을 해냈다",
            "easy2_desc": "그래서 연구진은 적응형 중요도 샘플링을 쓰는 온라인 액티브 테스팅(OAT) 프레임워크를 제안했는데요. 회귀와 분류 작업 모두에서 편향 없는 위험 추정이 가능하도록 이론적 토대를 세우고 최적의 샘플링 전략을 이끌어 냈다는 겁니다. 분산을 줄이는 장점이 있는데, 대신 손실 함수의 기대 2차 모멘트에 의존한다는 제약이 따른다는 겁니다. 쉽게 말하면, 전체 데이터의 35% 정도 라벨만 쓰고도 기존 균등 방식과 똑같은 정확도를 냈다는 말이에요.",
            "topic": "데이터 스트림 환경에서 한정된 라벨 예산으로 기계학습 모델의 성능을 편향 없이 평가하기 위한 온라인 액티브 테스팅(OAT) 프레임워크 제안에 관한 연구예요.",
            "one_line": "온라인 액티브 테스팅 프레임워크를 제안해 한정된 라벨 예산으로 모델 위험을 추정함",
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
          "authors": "Hugo Schmutz (AMU, LIS, QARMA), Hachem Kadri (QARMA, AMU, LIS), Thierry Arti{\\`e}res (ECM, LIS, AMU, QARMA)",
          "categories": [
            "cs.AI",
            "cs.LG",
            "stat.ML"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05567"
        },
        {
          "canon_id": "2612.05557",
          "title": "Trading Width for Depth: Exact and Approximate Serialization of Shallow Neural Networks into Deep Narrow Networks, with an Extension to Convolutional Architectures",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05557"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "넓고 얕은 신경망을 좁고 깊은 네트워크로 바꾸는 방법을 살펴봤습니다",
            "easy1_desc": "연구진은 학습된 넓고 얕은 신경망을 똑같은 계산을 하는 더 깊고 좁은 네트워크로 바꿀 수 있는지 살펴봤는데요, 정확하게 바꾸거나 정해진 오차 범위 안에서 근사하도록 설계하는 방법을 연구해 봤다는 겁니다. 숨겨진 유닛들을 몇 개의 블록으로 나누고 레이어마다 하나씩 계산하면서 입력값을 전달하는 방식을 썼는데요, 쉽게 말하면 네트워크의 모양을 넓은 형태에서 깊은 형태로 바꿔도 원래 기능을 그대로 유지할 수 있는지 확인해 본 셈이라는 말이에요.",
            "easy2_title": "ReLU 신경망에서는 정확하게 변환되고 합성곱 신경망으로도 확장했습니다",
            "easy2_desc": "그래서 ReLU 활성화 함수를 쓰면 모든 영역에서 정확하게 변환이 이루어지고, 입력과 출력 차원을 고려한 좁은 너비의 네트워크를 얻을 수 있다는 것을 보여줬는데요, 이 이론을 합성곱 신경망(Convolutional Neural Networks, CNN)으로도 확장해서 다뤄봤다는 겁니다. 부드러운 활성화 함수를 쓰는 합성곱 신경망을 위한 정량적 정리까지 이끌어냈는데, 이미지 해상도와 상관없는 상수들을 도출해 낸 장점이 있는 반면, 패딩으로 인한 경계 문제를 해결하기 위해 별도의 마스크 채널을 써야 한다는 점도 같이 따라온다는 겁니다.",
            "topic": "넓고 얕은 신경망을 정확하거나 근사적으로 좁고 깊은 네트워크로 변환하는 이론과 이를 합성곱 신경망으로 확장한 연구예요.",
            "one_line": "넓고 얕은 신경망을 좁고 깊은 네트워크로 변환하는 이론을 세웠어요.",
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
          "authors": "Julian Stier",
          "categories": [
            "cs.AI",
            "cs.LG",
            "cs.NE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05557"
        },
        {
          "canon_id": "2612.05554",
          "title": "TurnMaster: A Synthetic Spoken Dialogue Benchmark for Voicebot End-Of-Turn detection",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05554"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "음성 봇이 언제 말을 끝내야 할지 몰라서 끊기는 문제가 있었어요",
            "easy1_desc": "실시간 음성 봇이 대화 중에 사용자가 잠깐 멈춘 것인지 진짜 말을 끝낸 것인지 알아내는 것이 중요한데요, 기존 자료들은 규모가 작거나 필요한 구조와 시간 조절 기능이 부족하다는 한계가 있었어요. 뭔 소리냐면, 제대로 된 연구를 할 만한 큰 규모의 음성 대화 모음이 마땅치 않았다는 말이에요. 결국 정확한 감지를 연구하는 데 걸림돌이 되어 왔던 셈이에요.",
            "easy2_title": "대규모 음성 대화 모음인 턴마스터를 만들고 조절 가능한 모델을 제안했어요",
            "easy2_desc": "그래서 연구진은 태스크마스터(Taskmaster) 대화를 바탕으로 만든 대규모 음성 대화 모음인 턴마스터(TurnMaster)를 선보였는데요, 말버릇이나 긴 멈춤 같은 요소를 조절할 수 있고 음성 인식 검증까지 거쳤다는 거예요. 여기에 추론할 때 응답 시간을 바꿀 수 있는 스트리밍 콘포머 트랜스듀서(Conformer-Transducer) 모델도 함께 제안했어요. 실험을 해봤더니 고정된 예산만 쓰던 모델보다 지연 시간과 끊김 사이의 균형이 훨씬 좋아졌다는 장점이 확인되었어요.",
            "topic": "음성 봇의 대화 종료 감지(EOT) 연구를 위한 대규모 음성 대화 모음과 조절 가능한 모델 제안에 관한 연구예요.",
            "one_line": "음성 대화 모음과 시간 조절 모델을 제안했어요",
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
          "authors": "Camille Lavigne (LIUM), Youness Dkhissi (LIUM), Valentin Vielzeuf, Antoine Caubri{\\`e}re, Olivier Zhang, Jean-Emile Dartois",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05554"
        },
        {
          "canon_id": "2612.05544",
          "title": "MarketingSynth: Grounding and Calibrating Synthetic Audiences for Marketing Research",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05544"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI가 사람처럼 답하게 하려면 어떤 데이터가 필요한지 몰랐거든요",
            "easy1_desc": "거대언어모델(LLM)을 활용해 마케팅 조사용 가상 청중을 만들 수 있는데, 정작 사람의 데이터를 얼마나 어떻게 써야 진짜 사람처럼 반응할지 불분명했거든요. 연구진은 이 문제를 해결하려고 마케팅 신스(MarketingSynth)라는 틀을 만들어서, 사람의 데이터가 가상 인물의 성격이나 반응 과정, 전체 인구 통계 보정에 어떤 역할을 하는지 체계적으로 따져 봤습니다. 쉽게 말하면, AI가 사람을 흉내 내게 하려면 어떤 재료가 얼마나 필요한지 실험해 본 셈이에요.",
            "easy2_title": "사람 데이터를 조금만 섞어도 AI의 반응이 훨씬 정확해지더라고요",
            "easy2_desc": "39개 소프트웨어 마케팅 광고물에 대한 1,051명의 설문 기록과 두 개의 멀티모달 LLM을 비교해 봤는데요, 사람 데이터를 썼더니 AI의 반응 정확도가 눈에 띄게 달라졌거든요. 인구 통계만 썼을 때는 상관계수가 r = .067에 불과했는데, 행동 속성을 추가했더니 r = .489까지 올라갔다는 겁니다. 게다가 25명에서 200명 정도의 적은 사람 데이터만 있어도 전체 인구 추정치에서 발생하는 왜곡을 바로잡을 수 있다는 점을 확인했습니다.",
            "topic": "마케팅 조사를 위한 가상 청중 모델인 마케팅 신스(MarketingSynth)를 구축하고, 사람의 데이터를 활용해 AI 모델의 반응을 어떻게 보정하고 정교화할 수 있는지 분석했어요.",
            "one_line": "마케팅 조사를 위한 가상 청중 모델의 정확도를 높이는 데이터 활용법을 제시했어요.",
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
          "authors": "Jinyi Ye, Sunav Choudhary, Ishita Dasgupta, Mustafa Doga Dogan",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05544"
        },
        {
          "canon_id": "2612.05542",
          "title": "Mathematical AI-Feedback Map: Making Expert Diagnostic Reasoning Visible in Engineering Mathematics Assessment",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05542"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "수학 문제를 풀 때 어디서 틀렸는지 찾기가 너무 어려웠어요",
            "easy1_desc": "학생들이 수학 문제를 풀다가 막히면 어디서 논리가 어긋났는지 스스로 파악하기가 참 힘들거든요. 기존에는 선생님이 글로만 피드백을 주다 보니, 학생 입장에서는 그 설명을 보고도 자기 실수를 정확히 짚어내기가 어려웠다는 말이에요. 쉽게 말하면, 내가 왜 틀렸는지 그 원인을 찾는 과정 자체가 학생들에게는 큰 짐이었다는 겁니다.",
            "easy2_title": "AI가 만든 논리 지도로 학생의 사고 과정을 눈으로 보여줬어요",
            "easy2_desc": "그래서 연구진은 선생님이 미리 설계한 논리 흐름도를 AI가 학생별로 그려주는 '수학 AI 피드백 맵'을 도입해 봤는데요, 이게 학생이 문제를 풀 때 어떤 논리적 갈림길에서 잘못된 선택을 했는지 시각적으로 보여주는 방식이에요. 이렇게 하면 학생이 자신의 실수를 더 명확하게 찾을 수 있고, 공부할 때 느끼는 불필요한 인지적 부담도 줄어든다는 겁니다. 결과적으로 학생 스스로가 자신의 논리적 오류를 통제 가능한 영역으로 인식하게 돕는 셈이에요.",
            "topic": "수학 교육에서 AI 기반의 시각적 논리 흐름도를 활용해 학생의 오류 진단과 학습 효율을 높이는 방법을 연구했어요.",
            "one_line": "수학 AI 피드백 맵을 통해 학생의 논리적 오류를 시각화하고 학습 효과를 분석했어요.",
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
          "authors": "Lili Chen, Winn Wing-Yiu Chow, Andrew Chester, Sachitha Bandara, Stella Peng",
          "categories": [
            "cs.AI",
            "cs.SY",
            "eess.SY"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05542"
        },
        {
          "canon_id": "2612.05538",
          "title": "Implementation Variability Makes Sepsis-3 an Inconsistent Measuring Model for Early AI Prediction on Clinical Data",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05538"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 방식으로 패혈증을 예측해 봤더니 문제가 생겼더라",
            "easy1_desc": "연구진은 전자건강기록(EHR)을 바탕으로 인공지능(AI)이 질병을 일찍 예측하도록 훈련하는 과정에서, '패혈증-3(Sepsis-3)'이라는 합의된 기준을 적용할 때 측정의 변동성이 한계로 작용한다는 점을 보여줬는데요. 여기서 측정 변동성이란 기본적인 임상 측정값의 차이뿐만 아니라 의심되는 감염(SI), 장기 부전(OD), 패혈증 발병 등을 도출하는 구현 방식의 차이까지 포함하는 개념이에요. 분산 성분 분석을 통해 비교해 봤더니 의심되는 감염(SI)이 주된 원인으로 나타났고, 그 뒤를 패혈증 발병과 장기 부전(OD)이 이었다는 겁니다.",
            "easy2_title": "기준을 전문가와 맞췄더니 예측 성능이 크게 높아지더라",
            "easy2_desc": "그래서 연구진은 패혈증-3 기준을 그대로 사용해 훈련한 인공지능 모델이 실제 전문가가 라벨링한 모델보다 최대 18 AUROC와 13 F1 포인트까지 성능이 크게 떨어진다는 점을 확인했는데요. 이 구현 방식을 전문가 라벨과 일치시키면 성능 격차가 3 AUROC 포인트와 2 F1 포인트로 줄어드는 장점이 있지만, 진단과 예후 예측 작업에 완벽하게 단 하나뿐인 최고 기준은 없다는 한계도 같이 존재한다는 겁니다. 쉽게 말하면, 인공지능 연구의 재현성과 비교 가능성을 높이려면 구현 방식을 투명하게 공개하는 것이 필수적이라는 말이에요.",
            "topic": "패혈증-3(Sepsis-3)의 구현 방식에 따른 측정 변동성이 인공지능의 조기 예측 성능과 연구 재현성에 미치는 영향에 대한 연구예요.",
            "one_line": "패혈증-3 기준의 구현 변동성이 인공지능 예측 성능에 미치는 영향을 분석했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "진단 및 예후 예측 작업에 완벽하게 단 하나뿐인 최적의 정의는 존재하지 않는다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Jan Mackensen, Michael Staniek, Yutong He, Verena Schneider-Lindner, Stefan Riezler",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05538"
        },
        {
          "canon_id": "2612.05535",
          "title": "Beyond Character Accuracy: Rewarding Complete Text in Infographic Image Generation",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05535"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "글자 몇 개 맞았다고 좋아했더니 실제로는 빠진 글자가 많았다는 건데요",
            "easy1_desc": "인포그래픽(정보를 알기 쉽게 시각화한 자료)을 만들 때는 요청한 글자가 정확히 들어가야 하는데요, 기존에는 글자 단위 점수가 높아도 정작 필요한 텍스트가 통째로 빠지는 문제를 제대로 잡아내지 못했다는 겁니다. 뭔 소리냐면, 부분적으로는 맞았어도 전체적으로 보면 쓸모없는 글자가 들어가거나 빠진 곳이 생기기 쉽다는 말이에요. 글자 하나만 맞춘다고 완벽한 그림이 되는 건 아니라는 거로 보입니다.",
            "easy2_title": "텍스트를 통째로 완성했는지 따지는 보상 방식을 도입해서 정확도를 높였다는 거예요",
            "easy2_desc": "그래서 연구진은 문자 단위 정확도와 전체 텍스트 항목의 완성도, 그리고 이미지 수준의 텍스트 준수 여부를 함께 평가하는 '텍스트풀필(TextFulfill)'이라는 사후 학습 보상을 제안했는데요, 완전히 준수한 결과물에 우선순위를 주면서 부분적으로 나아진 부분에도 단계별 피드백을 준다는 겁니다. 이렇게 해서 '인포넷(InfoNet)'을 만들었더니 인포그래픽벤치(InfoGraphBench)에서 중국어 프롬프트는 31.25%에서 37.50%로, 영어 프롬프트는 22.50%에서 35.00%로 이미지 수준 텍스트 준수율이 높아졌다는 장점이 있는데요, 대신 여러 보상을 복잡하게 섞어야 하므로 학습 과정이 까다로워질 수 있다는 점도 같이 따라온다는 겁니다.",
            "topic": "인포그래픽 이미지 생성에서 텍스트가 정확히 다 들어갔는지 평가하고 개선하기 위해 텍스트풀필 보상과 인포그래프벤치 평가를 제안한 연구예요.",
            "one_line": "텍스트 완성도를 평가하는 보상과 벤치를 만들어 인포그래픽 생성 정확도를 높였어요.",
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
          "authors": "Zhaoran Zhao, Bing Ma, Yingjie Yin, Shihao Wang, Chenguang Ma",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05535"
        },
        {
          "canon_id": "2612.05532",
          "title": "Detecting Student Misalignment through the Analysis of Interactions with an Educational Chatbot",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05532"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "학생이 수업 내용에서 벗어나는지 선생님이 알기 어려워졌어요",
            "easy1_desc": "학생들이 공부할 때 AI 챗봇을 많이 쓰면서 선생님들이 교실에서 무슨 일이 일어나는지 파악하기가 힘들어졌거든요. 학생이 지금 수업과 상관없는 질문을 던져도 선생님은 바로 알아차리기 어렵다는 말이에요. 쉽게 말하면, AI가 학습을 돕지만 동시에 선생님의 눈을 가리는 부작용이 생긴 셈이에요.",
            "easy2_title": "지식 그래프를 써서 학생의 질문이 수업과 맞는지 확인해 봤어요",
            "easy2_desc": "학습 자료와 목표를 지식 그래프(KG)라는 구조로 정리해서 학생의 질문이 수업 내용과 얼마나 일치하는지 비교해 봤는데요. 거대언어모델(LLM)을 쓰는 것보다 계산 비용은 훨씬 적게 들면서도 정확도는 비슷하게 나왔거든요. 왜 질문이 빗나갔는지 그 이유까지 설명해 줄 수 있다는 게 큰 장점이에요.",
            "topic": "지식 그래프를 활용해 학생의 질문과 수업 활동 사이의 불일치를 감지하는 투명한 방법을 제안했어요.",
            "one_line": "지식 그래프를 활용해 학생 질문과 수업 간의 불일치를 감지하는 방법을 개발했어요.",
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
          "authors": "Maria-Teresa Segarra (IMT Atlantique - INFO, Lab-STICC\\_MOTEL), Gr{\\'e}gory Smits (IMT Atlantique - INFO, Lab-STICC, Lab-STICC\\_MOTEL)",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05532"
        },
        {
          "canon_id": "2612.05529",
          "title": "Beyond Competence: On the Delegability of Expert Work to AI Agents A Study in Clinical Research",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05529"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI가 일을 잘한다고 해서 바로 맡겨도 되는 건 아닙니다",
            "easy1_desc": "연구진은 AI 에이전트(AI agents)가 전문가의 일을 대신할 수 있게 되었지만, 능력이 있다고 해서 바로 맡길 수 있는지 물어봤는데요. 능력만으로는 일을 넘길지 결정할 수 없으며, 주어진 정보만으로는 딱 떨어지지 않는 결정들이 남기 때문이라는 거예요. 쉽게 말하면, 실력은 좋지만 어떤 결정을 내려야 할지 애매한 부분이 남는다는 말입니다.",
            "easy2_title": "능력의 한계를 넘어 결정의 권한과 책임까지 따져봐야 합니다",
            "easy2_desc": "그래서 연구진은 임상 연구(clinical research) 벤치마크를 통해 AI가 환자 코호트(환자 집단)를 다시 만들고 기준 특성 표를 다시 계산하도록 해봤는데요. 실력이 좋아져도 남는 문제는 에이전트가 아니라 일 자체에 달렸으며, 해석이 갈릴 때는 지식이 아니라 권한 있는 결정이 필요하다는 걸 밝혔어요. 맡기는 사람의 책임과 적절한 재량이 중요해진다는 장단점이 같이 따라온다는 겁니다.",
            "topic": "전문가 업무를 AI 에이전트에 위임할 때 능력 외에 무엇이 결정에 영향을 미치는지 분석한 연구예요.",
            "one_line": "AI 에이전트에게 전문가 업무를 위임할 때 결정에 영향을 미치는 요인을 임상 연구로 분석했어요.",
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
              "one_line 53자"
            ],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yao Wang, Bingkun Zhao, Jun Yan",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05529"
        },
        {
          "canon_id": "2612.05516",
          "title": "SpikeRSI: Recursive Self-Improvement for Spiking Neural Network Design",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05516"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 AI 설계는 고정된 틀 안에서만 움직였다",
            "easy1_desc": "연구진은 인공지능이 스스로 더 나은 인공지능을 만드는 재귀적 자기 개선(RSI) 방식을 뇌 신경을 모사한 스파이킹 신경망(SNN) 디자인에 적용해 봤는데요, 기존 방식은 정해진 틀 안에서만 탐색하거나 큰 언어 모델을 고정된 진화 과정의 부품으로만 썼거든요. 뭔 소리냐면, 설계 방식 자체를 유연하게 바꾸지 못하고 한계가 있었다는 말이에요. 정확도와 시냅스 연산(SynOps)을 함께 따져야 하는데 그동안은 이게 부족했다는 겁니다.",
            "easy2_title": "설계 도구와 절차를 함께 키우는 SpikeRSI를 만들었다",
            "easy2_desc": "그래서 연구진은 에이전트가 완성된 스파이킹 모델과 이를 만드는 절차를 동시에 발전시키는 SpikeRSI를 내놓았는데요, 입력 스파이크 속도 같은 요소를 바탕으로 매번 변화를 이끌어 낸다는 거예요. 그 결과 네 개의 데이터셋에서 다른 방법들보다 뛰어난 성능을 보였다고 하는데요, 엄격한 제약 아래에서 초기 모델보다 정확도를 6.5에서 19.7포인트나 끌어올렸다는 장점이 있거든요. 대신 자원 배분을 어떻게 하느냐에 따라 설계 복잡도가 달라진다는 점도 함께 살펴봐야 한다는 셈이에요.",
            "topic": "스파이킹 신경망(SNN) 설계를 스스로 개선하는 재귀적 자기 개선 방식인 SpikeRSI를 개발하고 그 성능을 검증한 내용이에요.",
            "one_line": "스파이킹 신경망 설계를 스스로 개선하는 SpikeRSI를 개발하고 성능을 검증했어요.",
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
          "authors": "Wangcheng Tao, Zhanglu Yan, Kaiwen Tang, Weng-Fai Wong",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05516"
        },
        {
          "canon_id": "2612.05503",
          "title": "Benchmarking Deep and Foundation Models for Agricultural Crop Price Forecasting and Market Interventions",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05503"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "농산물 가격이 너무 들쭉날쭉해서 언제 팔지 알기 어렵다는 문제",
            "easy1_desc": "전 세계적으로 토마토나 양파 같은 농산물 가격은 변동성이 아주 심한데요. 가격이 급격하게 바뀌다 보니 농민들은 언제 팔아야 할지 고민이고 정부는 시장 개입을 계획하기 힘들다는 거예요. 연구진은 인도 사례를 바탕으로 이 전 세계적인 문제를 해결하려고 전통적인 모델과 인공지능(AI) 모델들을 비교해 봤다는 말이에요.",
            "easy2_title": "기반 모델을 비교해 보고 가격만 보는 방식의 한계도 찾아냈다는 점",
            "easy2_desc": "그래서 연구진은 전통 모델, 딥러닝 모델, 시계열 기반 모델을 7일에서 120일까지 다섯 가지 기간으로 나눠 비교해 봤는데요. 사전 학습된 제로샷(zero-shot) 기반 모델들이 가장 성능이 좋았고 특히 토토(Toto) 2.0이 눈에 띄는 결과를 보였다고 해요. 다만 가격 데이터만 쓰는 모델은 갑작스러운 변화의 크기와 시기를 온전히 잡아내지 못한다는 단점도 같이 확인했다는 겁니다.",
            "topic": "농산물 가격 예측을 위해 여러 모델을 비교하고 인도 APMC 데이터를 정리해 기준을 세웠다는 내용이에요.",
            "one_line": "농산물 가격 예측 모델들을 비교하고 데이터를 구축했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "가격만 보는 모델은 갑작스러운 변화의 전체 규모와 시기를 안정적으로 포착하지 못한다는 한계가 있습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Geetha Charan, Kodur Sai Vinay Sathvik, Manojkumar Patil, V. Priyanka, Rohit P Suresh, Samip Poudel, Piyush Kumar, P Gayathri, Mayank Ratan Bhardwaj, Y. Narahari",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05503"
        },
        {
          "canon_id": "2612.05497",
          "title": "VeilGRPO: Observation-Masked GRPO for Robust Multi-Turn LLM Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05497"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "도구가 빠지거나 줄어들면 에이전트가 헷갈려 한다는 점이 문제였죠",
            "easy1_desc": "다양한 도구를 쓰며 여러 번 대화하는 에이전트 태스크에서는 예전 도구 결과가 생략되거나 줄어들면 판단 기준이 바뀐다는 건데요. 기존에 전체 관측 환경에서만 훈련하던 방식은 이런 상황을 제대로 다루지 못했다고 해요. 쉽게 말하면, 완벽한 환경에서만 공부하고 실제 불완전한 상황은 겪어보지 못한 셈이라는 말이에요.",
            "easy2_title": "일부러 일부를 가려 훈련하는 방식으로 강인함을 높였습니다",
            "easy2_desc": "연구진은 전체 맥락 경로를 뽑은 뒤 입력된 도구 관측값을 무작위로 가리고 바로 다음 응답은 손실 계산에서 빼는 VeilGRPO라는 방식을 제안했는데요. 환경과 추가로 상호작용하지 않고도 웹숍이나 과학월드 같은 여러 벤치마크에서 기존 방식보다 훨씬 안정적으로 동작하는 모습을 보여줬어요. 과거 기록이 거의 사라진 상황에서도 성능이 크게 올랐다는 장점이 있는데, 대신 학습할 때 어떤 부분을 가릴지 세심하게 설계해야 한다는 점도 같이 따라온다는 겁니다.",
            "topic": "다중 턴 상호작용 상황에서 도구 결과가 유실되어도 강인하게 동작하는 LLM 에이전트 학습법인 VeilGRPO를 제안한 연구예요.",
            "one_line": "관측값을 무작위로 마스킹하는 학습법으로 LLM 에이전트의 강인함을 높였다.",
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
          "authors": "Jianwei Sun, Jiaxuan Xie, Shichen Yang, Wenhui Luo, Yifeng He, Xuan Ji, Blaze Zhang, Alex Wei",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05497"
        },
        {
          "canon_id": "2612.05494",
          "title": "Superconductivity in reduced-thickness V$_3$Si films on silicon-on-insulator substrates",
          "field": "다학제검색",
          "sources": [
            "다학제검색"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05494"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "두께를 줄이면 어떨지 잘 몰랐던 상황",
            "easy1_desc": "초전도 V3Si는 실리콘 기판 위에 바로 만들 수 있어서 실리콘 기반 초전도 전자에 아주 유망한 플랫폼인데요, 소형 고임피던스 공진기나 양자 회로에 쓰려면 두께를 얇게 줄이는 게 유리하다는 거예요. 그렇지만 이렇게 얇게 만든 영역에서 V3Si 기반 실리사이드 층의 초전도 성질이 어떻게 되는지 아직 체계적으로 밝혀지지 않았다는 겁니다. 뭔 소리냐면, 얇아지면 성능이 유지될지 확신이 없던 상태였다는 말이에요.",
            "easy2_title": "두께를 얇게 줄여서 성질을 직접 살펴봤더니",
            "easy2_desc": "그래서 연구진은 SOI 기반 실리시데이션을 얇은 두께로 확장해서 만들어진 실리사이드 필름의 초전도 특성을 조사해 봤는데요, 그 결과 두께가 대략 22nm와 37nm로 추정되는 층들이 만들어졌다는 겁니다. 이 필름들은 11~13K의 임계 온도와 18~20T의 상부 임계 자장을 보여주며 깊은 제2종 초전도체 영역에 속한다는 거예요. 쉽게 말하면, 두께를 얇게 줄여도 원래의 초전도 성능이 그대로 유지된다는 걸 확인했다는 말이에요.",
            "topic": "실리콘-온-인절레이터 기판에서 얇아진 V3Si 실리사이드 필름의 초전도 특성을 확인한 연구예요.",
            "one_line": "얇게 만든 V3Si 실리사이드 필름의 초전도 성질을 조사했어요.",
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
            "evidence_by_symbols": 5,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "반도체·하드웨어",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Elica Anne Heredia, Yin-Ju Chen, Ru-Ying Hung, Yu-Ting Hung, Yao-Jen Lee, Shao-Pin Chiu, Sheng-Shiuan Yeh",
          "categories": [
            "cond-mat.supr-con",
            "cond-mat.mtrl-sci"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05494"
        },
        {
          "canon_id": "2612.05484",
          "title": "Can LLM Agents Program Model Safety? Exploring Autonomous Safety Control in Weight Space",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05484"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "가중치를 직접 건드려 안전성을 바꿀 수 있는지 살펴봤습니다",
            "easy1_desc": "거대 언어 모델(LLM)은 매개변수가 조금만 바뀌어도 안전 장치가 쉽게 무너진다는 문제가 있었는데요, 기존에는 연구진이 직접 일일이 방법을 짜서 가중치를 손봐야 했다는 겁니다. 그런데 요즘은 코드를 직접 실행할 수 있는 에이전트가 있으니, 이 인공지능이 스스로 모델의 안전성을 조절할 수 있을지 알아봤다는 말이에요. 쉽게 말하면, 사람이 하던 모델 수정 작업을 에이전트에게 맡겨도 되는지 시험해 본 셈이라는 겁니다.",
            "easy2_title": "에이전트가 스스로 가솔린과 브레이크를 밟듯 안전을 조절하도록 했습니다",
            "easy2_desc": "그래서 연구진은 에이전트가 가설을 세우고 실험하며 분석하는 순환 과정을 통해 가중치를 직접 고치는 자율 안전 제어 프레임워크를 제안했는데요, Qwen3.5-2B 모델에 적용해 보니 성능은 0.85%만 떨어뜨리면서 유해성 점수를 8.81%에서 85.53%까지 크게 끌어올렸다는 겁니다. 반복 작업을 거치는 에이전트 방식이 그냥 한 번 수정하는 방식보다 훨씬 낫다는 장점이 확인됐는데, 대신 에이전트가 올바른 판단을 내리도록 검증 피드백을 꼼꼼히 거쳐야 한다는 점도 함께 따라온다는 겁니다.",
            "topic": "일반 목적의 거대 언어 모델(LLM) 에이전트가 가중치 공간에서 자율적으로 모델의 안전성을 조절할 수 있는지를 검증하는 프레임워크를 제안하고 평가한 연구예요.",
            "one_line": "에이전트가 스스로 가중치를 고쳐 안전성을 조절하는 프레임워크를 제안하고 성능을 검증했어요.",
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
          "authors": "Junchi Chen, Changtao Miao, Zhenchao Jin, Yuxiao Xiang, Kaichao Jiang, Haojie Yuan, Qi Chu, Tao Gong, Nenghai Yu",
          "categories": [
            "cs.AI",
            "cs.SE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05484"
        },
        {
          "canon_id": "2612.05462",
          "title": "A Ground-Truth Lab Dataset for Testing How TLS Scanners Report ML-KEM Key Exchange",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.05462",
            "arxiv": "https://arxiv.org/abs/2612.05462"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 0,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "스캐너가 진짜 잘 찾는지 알 길이 없던 게 문제였어요",
            "easy1_desc": "연구진은 서버가 포스트 퀀텀 암호(양자 컴퓨터 공격을 막는 암호)를 쓰는지 확인하는 전송 계층 보안(TLS) 스캐너들을 모았는데요, 문제는 이 스캐너들이 실제로 정확한지 실험해 볼 기준 데이터가 없었다는 거예요. 그래서 연구진은 상태를 정확히 아는 랩 실험실의 엔드포인트 열두 개를 모아 작은 회귀 데이터셋을 만들었다고 해요. 쉽게 말하면, 스캐너의 성적을 매길 수 있는 정확한 정답지 시험 셋을 처음으로 구축했다는 말이에요.",
            "easy2_title": "정답지 데이터셋을 만들고 스캐너 네 개를 시험해 봤어요",
            "easy2_desc": "그래서 연구진은 네 개의 오픈소스 스캐너를 시험해 봤는데요, 그 결과 sslscan과 testssl.sh는 능력과 버전 문제에서 틀린 답이 없었다는 거예요. 반면 SSLyze 6.x 버전은 ML-KEM 그룹을 테스트하지 않았고, pqaudit 0.2.0은 인증서 검증을 끝내지 못했다는 단점이 있었지만, 이후 수정된 버전에서는 고쳐졌다고 해요. 쉽게 말하면, 만든 정답지로 스캐너들의 성능을 낱낱이 검증해 허점을 찾아내고 고치게 만들었다는 셈이에요.",
            "topic": "포스트 퀀텀 암호 키 교환을 확인하는 TLS 스캐너들을 테스트하기 위한 정답지 데이터셋을 만들고 오픈소스 스캐너들의 성능을 평가한 연구예요.",
            "one_line": "TLS 스캐너 검증용 정답지 데이터셋을 만들고 스캐너들을 평가함",
            "topic_tag": "AI 안전·평가",
            "limit": "이 데이터셋은 기존 벤치마크보다 범위가 좁고 우선권을 주장하지 않는다고 해요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Georgios Feretzakis, Alexandros Papaspyridis",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.05462"
        },
        {
          "canon_id": "2612.05459",
          "title": "Evaluating Enterprise Agents From the Traces They Leave",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05459"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기업 환경에서 AI 에이전트를 쓰기 어려운 이유가 뭘까",
            "easy1_desc": "기업들이 AI 에이전트를 도입하려고 해도 미덥지 못해서 망설이게 되는데요, 연구진은 실무 현장과 기존 평가 도구 사이에 두 가지 빈틈이 있다고 봤어요. 하나는 실제 제약 조건에 맞는 평가 도구를 체계적으로 보기가 어렵다는 점이고, 다른 하나는 기존의 일반 도구가 침투적인 설치가 필요하거나 사업에 꼭 맞는 지표를 곧바로 주지 못한다는 거예요. 쉽게 말하면, 쓸 만한 평가 틀을 찾기도 힘들고 기존 도구는 기업 입장에서 쓰기 까다롭다는 말이에요.",
            "easy2_title": "기존 도구의 번거로움을 없앤 새로운 평가 틀을 만들었습니다",
            "easy2_desc": "그래서 연구진은 추가로 무언가를 설치하지 않고도 기존 관측 플랫폼에서 에이전트의 흔적을 모아 평가하는 새로운 사후 평가 틀인 실로에발(Syllo-Eval)을 선보였는데요, 전통적인 지표는 물론 사업 중심 지표까지 함께 보여준다는 장점이 있어요. 이걸 4개의 공개 에이전트와 3개의 공개 벤치마크로 써 봤더니, 사람이 직접 판단한 결과와 잘 맞고 문서 관련성도 기존 최고의 틀보다 더 가깝게 짚어냈다는 겁니다. 대신 8만 토큰 수준의 긴 문맥 속에서 황금 문서를 찾아내는 능력을 보여주는데, 기존 기준선과 비교해 더 많은 문서를 건져낸다는 점을 확인했다고 밝혔어요.",
            "topic": "기업 환경에서 AI 에이전트 도입을 가로막는 평가의 한계를 짚고, 추가 설치 없이 흔적을 바탕으로 성능을 평가하는 새로운 틀인 실로에발을 제안한 연구예요.",
            "one_line": "AI 에이전트 평가를 위한 분류 지도와 새로운 사후 평가 틀인 실로에발을 제안했어요.",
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
              "8",
              "80"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Lorenzo Antonelli, Negar Arabzadeh, Mert Cemri, Andrea Ermellino, Emmanuele Lacavalla, Leonardo Martini, Andrea Rossi, Stella Rubini, Fabrizio Silvestri, Gabriele Tolomei, Fabian Triefenbach, Shuyi Yang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05459"
        },
        {
          "canon_id": "2612.05448",
          "title": "Observable-Aligned Learning: Estimation Under Distributional and Dynamical Constraints",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05448"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "가짜 대리 모델이 진짜처럼 흉내를 내서 문제를 못 잡았는데요",
            "easy1_desc": "연구진이 대리 모델을 살펴보니, 고주파를 엉뚱한 탄성 체인에 할당하면서도 임계값 이상의 비율은 그대로 재현해 내는 문제가 있었는데요. 뭔 소리냐면, 겉보기 지표만 맞추고 속으로는 틀린 셈이라는 말이에요. 완화 곡선 역시 변동의 순서에 따라 달라지기 때문에 정확한 추정이 어려웠다는 겁니다.",
            "easy2_title": "제약 조건을 반영하는 새로운 학습법으로 문제를 해결해 봤는데요",
            "easy2_desc": "그래서 연구진은 주어진 기술자(descriptor)를 바탕으로 법칙을 만드는 OAL(Observable-Aligned Learning) 방식을 제안했는데요. 여러 환경에서 지도를 고정하고 인스턴스 연결 없이 대상 샘플을 비교하는 방식이에요. 이렇게 했더니 여러 표현이 가능한 상황에서도 기존의 대상 중심 추정보다 성능이 개선된다는 것을 인증할 수 있었다는 겁니다.",
            "topic": "분포 및 동적 제약 조건 아래에서 대리 모델과 기술자 선택을 통해 추정 성능을 높이는 OAL(Observable-Aligned Learning) 방법론에 대한 연구예요.",
            "one_line": "관측값과 제약 조건을 맞추는 OAL 학습법을 제안했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "필요한 전체 분포 정확도에서의 비용 절감 효과는 아직 증명되지 않았어요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Fu Li",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05448"
        },
        {
          "canon_id": "2612.05442",
          "title": "G2GTS: Role-Aware Multimodal Time-Series Forecasting via Sequential Factual Grounding and Predictive Guidance",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05442"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "텍스트 정보가 무조건 다 도움이 되는 건 아니었어요",
            "easy1_desc": "최근 멀티모달 시계열 예측 연구들은 텍스트를 그냥 프롬프트로 쓰거나 합쳐 버리는데요, 이러면 모든 텍스트가 똑같이 쓸모있다고 가정해 버린다는 문제가 있거든요. 그런데 실제로는 과거 데이터만으로도 충분할 때 텍스트는 오히려 쓸모가 없거나 시끄러운 노이즈가 되어 예측 성능을 떨어뜨릴 수도 있다는 말이에요. 쉽게 말하면, 텍스트를 무작정 가져다 쓰면 오히려 방해가 될 수 있다는 셈입니다.",
            "easy2_title": "텍스트 역할을 둘로 나누고 노이즈를 걸러내는 방법을 썼어요",
            "easy2_desc": "그래서 연구진은 텍스트를 사실 기반의 근거(grounding)와 예측 기반의 지침(guidance)으로 나누고, 두 단계로 합치는 지투지티에스(G2GTS)라는 틀을 제안했는데요. 여기에 시끄러운 텍스트를 걸러내는 문(gating) 장치와 새로운 듀얼 내러티브 통합(DNI) 손실 함수를 함께 써서 언제 어떻게 텍스트를 넣어야 할지 체계적으로 정리했다는 겁니다. 타임-엠엠디(Time-MMD) 벤치마크의 9개 분야와 8개의 예측 뼈대(backbone) 모델을 통해 실험해 봤더니 성능이 좋아졌다는 장점이 있는데, 대신 모델 구조가 복잡해진다는 점도 함께 따라온다는 거예요.",
            "topic": "시계열 예측(Time-Series Forecasting)에서 텍스트 정보의 역할을 사실과 예측으로 나누고 노이즈를 조절해 성능을 높이는 방법에 대한 연구예요.",
            "one_line": "텍스트 역할을 나눠 시계열 예측 성능을 높이는 G2GTS 모델을 제안했어요.",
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
          "authors": "Yumi Lee, Seungyeon Rhee, Gyuri Byun, Jang-Hwan Choi",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05442"
        },
        {
          "canon_id": "2612.05434",
          "title": "Weights2Fix: Training-free maintenance of infrastructure segmentation networks by an LLM agent that edits their weights",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05434"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "건물이 낡거나 사진 조건이 바뀌면 왜 인공지능이 엉뚱한 답을 낼까요",
            "easy1_desc": "건축 구조물을 점검하는 영상 분할 신경망(Segmentation networks)은 가중치가 훼손되거나 압축되거나 새로운 촬영 환경에 노출되면 정확도가 떨어지는데요, 현장에서 다시 학습시키는 건 현실적으로 어렵거든요. 연구진은 그래서 모델을 다시 훈련하는 대신 큰언어모델(LLM) 에이전트가 직접 가중치를 고치는 Weights2Fix라는 통합 체계를 제안해 봤습니다. 뭔 소리냐면, 코드를 다시 짜거나 학습을 처음부터 다시 하지 않고도 AI의 뇌 속 조율 값을 직접 만져서 원래 성능을 되찾아 보겠다는 말이에요.",
            "easy2_title": "AI 에이전트에게 가중치를 직접 고치게 했더니 망가진 모델을 얼마나 살려냈을까요",
            "easy2_desc": "연구진이 131개의 망가진 네트워크를 대상으로 실험해 봤더니, 이 에이전트가 그중 73%를 살려냈다고 하는데요, 규칙 기반 수리 방식이 14%를 고친 것과 비교하면 큰 차이가 난다는 겁니다. 대신 건강하고 잘 훈련된 네트워크에서는 성능을 거의 끌어올리지 못했다는 단점도 함께 나타났는데요, 쉽게 말하면 이미 멀쩡한 모델에는 별 쓸모가 없지만 망가진 모델을 응급 수술하는 데는 효과적이라는 셈이에요.",
            "topic": "큰언어모델 에이전트를 이용해 훈련 과정 없이 인공지능 신경망의 가중치를 직접 수정하여 인프라 분할 모델을 유지보수하는 방법에 대한 연구예요.",
            "one_line": "LLM 에이전트로 훈련 없이 신경망 가중치를 고치는 기법을 개발함",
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
          "authors": "Aisha Ajmal, Elyas Asadi Shamsabadi, Luming Shen, Daniel Dias-da-Costa",
          "categories": [
            "cs.AI",
            "cs.CV",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05434"
        },
        {
          "canon_id": "2612.05422",
          "title": "GAPMem: Boundary-First Graph-Constrained Preference Memory Formation for Personalized LLM Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05422"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 대화에서 사용자 성향을 제대로 가리지 못했던 문제",
            "easy1_desc": "개인화된 대형 언어 모델(LLM) 에이전트가 어떤 사용자 성향을 기억하고 어디에 적용해야 할지 고르기가 어려웠는데요, 연구진은 명시적 성향과 암시적 성향을 나누고 근거와 맥락을 연결하는 방식인 GAPMem을 만들어 봤습니다. 뭔 소리냐면, 대화에서 나온 성향과 기존 기억을 그래프 관계로 묶어서 적용 범위나 예외를 철저히 따져보겠다는 말이에요. 이렇게 하면 기억을 활성화하기 전에 경계 조건으로 먼저 걸러낼 수 있다는 장점이 생깁니다.",
            "easy2_title": "시나리오를 반영한 검색으로 성능을 확인해 보다",
            "easy2_desc": "연구진은 CUPID 사례 3개를 가지고 탐색적 검색 연구를 진행해 보았는데요, 그 결과 시나리오 기반 성향 검색의 F1 점수가 0.8235를 기록했다고 밝혔습니다. 근거 기반 검색은 세 가지 사례에서 1.0000의 엄격한 체크리스트 커버리지를 보였고, 원시 기억에 시나리오 검색을 더했더니 F1이 0.3333에서 0.4667로 올랐다는 거예요. 쉽게 말하면, 경계 조건을 두어 성향을 걸러내는 방식이 기억 활용도를 높이는 데 도움이 된다는 셈입니다.",
            "topic": "사용자 성향 기억을 더 정확하게 다루기 위해 그래프 구조와 경계 조건을 도입한 GAPMem 프레임워크를 제안하고 그 검색 성능을 살펴본 연구예요.",
            "one_line": "GAPMem이라는 성향 기억 프레임워크를 제안하고 검색 성능을 평가했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "이러한 기술 결과는 모델 기반 판단을 사용한 작은 사례 집합과 불완전한 재현 기록에만 머물러 있어서, 그래프 제약이나 경계 우선 허용, 엔드투엔드 개인화를 독립적으로 입증하지는 못했다고 밝혔습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Tao Yu, Deliang Wen, Ke Sun, Yu Wang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05422"
        },
        {
          "canon_id": "2612.05356",
          "title": "Counterexample-Aware Influence Routing for Budgeted LLM Reasoning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05356"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "생각하는 과정에서 낭비를 줄여야 합니다",
            "easy1_desc": "보통 거대언어모델(LLM)이 추론할 때 전체 과정을 반복하거나 답을 여러 번 뽑아내느라 연산 자원을 많이 쓰는데요, 사실 정답을 결정짓는 핵심 문장은 몇 개 안 되거든요. 모든 과정을 똑같이 공들여 검토하는 건 낭비라는 말이에요. 그래서 연구진은 전체를 다 다시 쓰지 않고, 문제가 될 만한 부분만 골라내 효율적으로 검증하는 방법을 고민했습니다.",
            "easy2_title": "반례를 찾아내어 필요한 부분만 콕 집어 고칩니다",
            "easy2_desc": "연구진이 제안한 CAIR는 추론 과정을 그래프로 나타내고, 각 단계가 틀릴 확률과 그 영향력을 계산해서 예산이 허락하는 만큼만 집중적으로 검증하는 방식이에요. 단순히 맞는지 물어보는 게 아니라 반례를 직접 만들어 확인하고, 틀린 부분만 골라내 다시 생성하는 겁니다. 이렇게 하면 전체를 다시 계산할 필요가 없어 연산 효율이 좋아지는데, 20,000개의 가상 오류 그래프를 시뮬레이션해 보니 기존 방식보다 더 많은 오류를 바로잡았다고 밝혔습니다.",
            "topic": "제한된 연산 예산 안에서 추론의 정확도를 높이기 위해 영향력 기반으로 검증 대상을 선정하는 알고리즘인 CAIR를 제안했습니다.",
            "one_line": "추론 과정의 오류를 효율적으로 찾고 고치는 CAIR 알고리즘을 개발했어요.",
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
          "authors": "Yi Zhang, Qiang Song, Cheying Li, Rui Xu, Lele Zhao, Jie Wang",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05356"
        },
        {
          "canon_id": "2612.05351",
          "title": "PTMO: Enable Neural Network for Elastic Matryoshka Inference at Low-Cost",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05351"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존에는 비용이 많이 드는 특별한 훈련이 필요했거든요",
            "easy1_desc": "하나의 심층 신경망을 중첩된 방식으로 다르게 키우며 쓸 수 있게 해 주는 탄력적 마트료시카 추론(Elastic Matryoshka inference)이라는 기술이 있는데요, 이 기술을 쓰려면 보통 비용이 많이 드는 특별한 훈련을 거쳐야 했다는 겁니다. 뭔 소리냐면, 다양한 예산에 맞춰 서브네트워크(하위 신경망)를 짜는 과정 자체가 까다롭고 번거로웠다는 말이에요.",
            "easy2_title": "추가 훈련 없이 미리 학습된 신경망을 고쳐 쓰는 방법을 도입했습니다",
            "easy2_desc": "그래서 연구진은 추가적인 훈련 없이도 미리 학습된 신경망을 마트료시카 방식에 맞게 바꿔 주는 사후 학습 마트료시카 최적화(PTMO)라는 프레임워크를 선보였는데요, 세 가지 알고리즘 요소를 거쳐 네트워크 변수를 그룹으로 묶고 중요도에 따른 변환을 거쳐 예산에 맞춰 너비를 배정하는 방식이에요. 이렇게 하면 추가 훈련 없이 바로 중첩 너비 추론에 쓰거나, 나중에 추가로 훈련할 때 수렴 속도를 훨씬 빠르게 만들어 준다는 장점이 있다는 겁니다.",
            "topic": "추가 훈련 없이 기존에 학습된 신경망을 마트료시카 구조로 바꿔 주는 사후 학습 마트료시카 최적화(PTMO) 프레임워크를 개발하고 그 범용성을 검증한 연구예요.",
            "one_line": "추가 훈련 없이 신경망을 변환하는 PTMO 프레임워크를 개발했어요.",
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
          "authors": "Tianyi Chen, Christina Huang, Jiachen Sun, Anil Ramakrishna, Daqi Sun, Kevin Huang, Zhou Fang, Baekjin Kim, Mingfu Liang, Feng Qi, Zaiwei Zhang, Yanhui Guo, Dian Yu, Yufei Li, Yavuz Yetim, Gaoxiang Liu, Jean-Pascal Billaud, Sandeep Pandey, Frank Shyu, Xi Liu, Luke Simon",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05351"
        },
        {
          "canon_id": "2612.05350",
          "title": "A broadband superconducting rectenna based on nonreciprocal transport in infinite-layer nickelates",
          "field": "다학제검색",
          "sources": [
            "다학제검색"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05350"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "무한층 니켈산염에서 비가역적 초전도 성질을 찾아봤는데요",
            "easy1_desc": "연구진은 극저온 센서와 양자 회로에 쓰일 초전도 마이크로파 정류기를 만들기 위해, Nd0.8Sr0.2NiO2 박막 소자에서 비가역적 초전도 수송 현상과 광대역 무선주파수 정류 센서를 관측해 봤거든요. 2차 고조파 저항 신호가 자기장 속에서 뚜렷하게 나타났다는 건데요. 뭔 소리냐면, 온도와 자기장에 따라 비가역 계수가 바뀌면서 소용돌이 운동에서 변동 유도 초전도 전도성으로 넘어가는 모습을 보여준다는 말이에요. 쉽게 말하면, 새로운 초전도 물질에서 비선형 반응을 살펴볼 수 있는 독특한 환경이 마련된 셈이라는 겁니다.",
            "easy2_title": "마이크로파를 직류 전압으로 바꾸는 초전도 렉테나를 만들어 봤어요",
            "easy2_desc": "이러한 비선형 초전도 반응을 바탕으로, 연구진은 마이크로파를 측정 가능한 직류 전압으로 바꾸는 니켈산염 초전도 렉테나를 시연해 봤는데요. 최대 34.6 GHz까지 작동하면서 몇 μW의 입력 전력에서도 움직이는 광대역 전자기 센서로 쓸 수 있다는 겁니다. 결과적으로 무선주파수 에너지 수집 분야에 쓸 수 있는 가능성을 보여주는데요, 대신 극저온 환경 같은 까다로운 조건이 붙는다는 점도 함께 기억해야 한다는 거예요.",
            "topic": "무한층 니켈산염 박막 소자의 비가역적 초전도 수송 성질을 활용해 광대역 초전도 렉테나를 구현했다는 내용이에요.",
            "one_line": "무한층 니켈산염 소자로 광대역 초전도 렉테나를 구현했어요",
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
          "authors": "Yuda Zhang, Xiaofang Fu, Jinwen Guo, Xu Han, Junlong Wu, Qiang Ma, Xiangyu Cao, Yingming Xie, Enze Zhang, Liang Qiao, Faxian Xiu",
          "categories": [
            "cond-mat.supr-con"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05350"
        },
        {
          "canon_id": "2612.05334",
          "title": "Spectral Parameterization Reveals a Dissociation Between Chronological Age Prediction and Clinical Discrimination in EEG Brain-Age Modeling",
          "field": "다학제검색",
          "sources": [
            "다학제검색"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05334"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "나이를 잘 맞춘다고 해서 환자를 잘 알아보는 건 아니었어요",
            "easy1_desc": "연구진이 3,812명의 뇌파(EEG) 데이터를 가지고 뇌 나이를 예측해 봤는데요, 신기하게도 나이 오차가 가장 적었던 딥러닝 모델들이 정작 환자와 정상인을 구분하는 능력은 거의 꽝이었다는 거예요. 뭔 소리냐면, 나이 숫자를 맞추는 일과 아픈 사람을 찾아내는 일은 서로 다른 이야기라는 말입니다. 쉽게 말하면, 나이 예측용으로 잘 훈련된 모델이라고 해서 임상 현장에 바로 쓰기는 어렵다는 셈이에요.",
            "easy2_title": "배경 신호를 따로 떼어내 보니 환자와 정상인이 잘 구분됐어요",
            "easy2_desc": "그래서 연구진은 뇌파 신호에서 주기적인 파동과 비주기적인 배경 신호를 따로 나눠서 분석해 봤는데요, 이렇게 파라미터화된 스펙트럼 모델을 쓰니까 환자와 정상인을 구분하는 성능이 훨씬 좋아졌다는 거예요. 성능이 좋아졌다는 장점이 있는데, 대신 모델을 처음 보는 다른 데이터셋에 그대로 적용했을 때는 성능이 떨어지는 한계도 같이 나타났거든요. 쉽게 말하면, 배경 신호를 따로 보는 게 유용하지만 상황에 따라 맞춰 쓰는 과정이 꼭 필요하다는 겁니다.",
            "topic": "뇌파 뇌 나이 모델에서 나이 예측 정확도와 환자 임상 구분 능력이 서로 다른 목표임을 밝히고, 스펙트럼 분해 방식을 통해 이를 개선할 수 있음을 보인 연구예요.",
            "one_line": "뇌파 뇌 나이 모델의 나이 예측과 임상 구분 성능을 비교하고 스펙트럼 분해의 효과를 분석했어요.",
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
              "one_line 53자"
            ],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Jasmeet Singh Bindra, Siddharth Panwar",
          "categories": [
            "eess.SP",
            "cs.LG",
            "q-bio.NC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05334"
        },
        {
          "canon_id": "2612.05306",
          "title": "Frozen Task Modules as Router Views for Rehearsal-Free Class-Incremental Learning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05306"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 방식대로 하면 엉뚱한 곳으로 찾아가기 일쑤였습니다",
            "easy1_desc": "과거에는 고정된 인공지능 모델에 작업별로 모듈을 하나씩 붙여서 계속 새로운 내용을 익히도록 했는데요, 이 방식에는 두 가지 약점이 있었습니다. 첫째는 잘못 찾아가면 진짜 정답을 아예 놓쳐 버리는 라우팅 한계였고, 둘째는 각 작업마다 머리가 서로 달라서 직접 점수를 견줄 수 없다는 거였어요. 실제로 분석형 학습기에서 진짜 작업 이름을 알면 정확도가 최대 10.33 퍼센트포인트까지 뛰는데, 예상해서 길을 찾으면 1.61 퍼센트포인트를 넘지 못했다는 겁니다. 쉽게 말하면, 길잡이가 엉뚱한 길을 안내하는 바람에 학습해 둔 특징을 제대로 써먹지 못한 셈이라는 말이에요.",
            "easy2_title": "고정된 모듈을 길잡이로 바꿔서 문제를 해결해 봤습니다",
            "easy2_desc": "그래서 연구진은 이미 훈련된 모듈을 그대로 얼려둔 채 길잡이 역할까지 하도록 만드는 라우터 뷰즈(Router Views)라는 방법을 제안했는데요, 남은 정답 범위를 공유하는 머리들을 하나로 합쳐서 점수를 서로 비교할 수 있게 만들었다는 거예요. 이렇게 하면 따로 사진을 저장하거나 별도의 길잡이를 훈련할 필요가 없고, 확실하지 않은 사진에만 약간의 계산을 더 보태면 된다는 장점이 있습니다. 다만 추론할 때 원래보다 두 배에 못 미치는 계산 비용이 든다는 점도 함께 따라온다는 겁니다.",
            "topic": "고정된 작업 모듈을 길잡이로 활용하여 리허설 없이 클래스 순차 학습의 정확도를 높이는 라우터 뷰즈(Router Views) 기법에 대한 연구예요.",
            "one_line": "작업 모듈을 길잡이로 쓰는 라우터 뷰즈를 제안해 순차 학습 정확도를 높였어요.",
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
          "authors": "Haeyong Kang",
          "categories": [
            "cs.AI",
            "cs.CV"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05306"
        },
        {
          "canon_id": "2612.05292",
          "title": "DistillCast: On-Policy Preference Optimization via Self-Distillation for Precipitation Nowcasting",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05292"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "극한 비가 어디서 얼마나 내릴지 맞히기가 여전히 어렵더라",
            "easy1_desc": "강수 확률을 모델링하면 뭉개지는 현상을 줄일 수 있는데요, 여전히 극심한 비의 위치와 세기를 정확하게 예측하는 데는 어려움을 겪는다고 해요. 그래서 예측 결과를 실제 기술 기반 목표에 더 정확히 맞추기 위한 선호도 최적화가 필요하다는 건데요. 하지만 기존 방식들은 사전 학습된 모델 안에 갇혀 있어서 이미 있는 행동을 벗어나지 못하고, 정책이 바뀔 때 고정된 데이터가 서로 어긋나는 한계가 있다는 겁니다.",
            "easy2_title": "자기증류를 도입한 새로운 프레임워크로 한계를 넘어서겠다",
            "easy2_desc": "그래서 연구진은 강수 예측의 선호도 최적화에 자기증류를 처음으로 도입한 프레임워크인 DistillCast를 제안했는데요, 미래의 특별한 레이더 관측과 진화하는 학생 모델의 예측을 함께 활용해 학생의 원래 영역을 넘어선 수정된 후보들을 만들어 낸다는 거예요. 비가 내리는 다양한 규모의 특성을 고려해서, 전역 조직에서 지역 강우 중심지로 진단 초점을 점진적으로 옮기고 판별력에 따라 가중치를 주는 점진적 분산 적응형 진단 보상도 함께 도입했다고 합니다. 이렇게 검증된 가장 좋은 수정본을 학생 모델에 증류해 넣으면, 나중에 특별한 미래 관측 없이도 학습된 수정 능력을 그대로 쓸 수 있는 장점이 있다는 셈이에요.",
            "topic": "미래 레이더 관측과 자기증류를 활용해 강수 예측의 선호도 최적화를 개선하는 새로운 프레임워크를 제안하고 성능을 검증했어요.",
            "one_line": "자기증류 기반 선호도 최적화로 강수 단기예측 성능을 높였어요",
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
          "authors": "Kaiyi Xu, Junchao Gong, Wenxiao Zhao, Haobo Li, Fenghua Ling, Ben Fei",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05292"
        },
        {
          "canon_id": "2612.05291",
          "title": "Angular Interplay between Superconducting Ordering and Nonreciprocity Revealed by Angle-Resolved Spectroscopy in Nickelates",
          "field": "다학제검색",
          "sources": [
            "다학제검색"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05291"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "왜 초전도 비대칭성이 생기는지 정확히 몰랐습니다",
            "easy1_desc": "초전도 비대칭성이 자발적 대칭성 깨짐을 살피는 데 좋은 길인데도, 위상 일관성과 쿠퍼 쌍이라는 두 가지 핵심 요소가 비대칭 전류에 어떻게 영향을 주는지 하나로 묶인 설명이 없었거든요. 연구진은 무한층 니켈산염이 높은 전도 온도 플랫폼을 주지만, 미세 가공과 측정의 어려움 때문에 본래의 비대칭성을 연구하기 힘들었다고 밝혔는데요. 쉽게 말하면, 좋은 소재가 있어도 다루기가 까다로워서 원인을 제대로 보기 어려웠던 셈이에요.",
            "easy2_title": "가공이 없는 소자로 각도별 신호를 측정해 두 가지 핵심을 밝혀냈습니다",
            "easy2_desc": "그래서 연구진은 덮개가 없는 유로퓸 도핑 니켈산염 미소 소자에서 외부 자기장 없이 초전도 비대칭성을 찾아내고, 각도에 따른 구조를 어떻게 이루는지 보여 줬는데요. 연속 각도 분해 비대칭 분광법을 써서 전류의 방향과 세기에 따른 초전도 정류 현상을 그려 봤더니, 낮은 전류에서는 2회전 대칭, 높은 전류에서는 4회전 대칭을 이루는 두 가지 비대칭 창이 나왔다는 겁니다. 이 포락선들이 각각 위상 강직도와 쌍의 견고함이 이루는 비대칭성을 그대로 따라간다는 점을 밝혀냈다는 장점이 있는데요, 대신 미세 소자를 다루는 정밀한 측정 기술이 반드시 뒷받침되어야 한다는 조건도 함께 따른다는 거예요.",
            "topic": "무한층 니켈산염 미소 소자에서 각도 분해 분광법으로 초전도 비대칭성과 위상 일관성 사이의 관계를 밝혀낸 연구예요.",
            "one_line": "니켈산염 소자에서 초전도 비대칭성과 위상 일관성의 관계를 각도 분해 분광법으로 밝혔어요.",
            "topic_tag": "물질·나노(또는 기타, 본문의 소재 특성상 '기타' 선택 가능하나 초전도 물리이므로) 수학·이론",
            "limit": ""
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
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
              "4"
            ],
            "format": [
              "주제 '물질·나노(또는 기타, 본문의 소재 특성상 '기타' 선택 가능하나 초전도 물리이므로) 수학·이론' 목록에 없음 → 기타"
            ],
            "flags": [],
            "tag": "기타",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Minyi Xu, Junlong Wu, Yitian Guo, Xiaofang Fu, Ke Zhang, Huaqian Leng, Peng Li, Jiangping Hu, Liang Qiao",
          "categories": [
            "cond-mat.supr-con"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05291"
        },
        {
          "canon_id": "2612.05290",
          "title": "ExAb-OPT: Reducing Exact-Payload Exposure in LLM-Based Optimization through Executable Abstraction",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05290"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "최신 언어 모델에 최적화 문제를 그대로 맡기면 비용과 정보 유출 문제가 생겼다",
            "easy1_desc": "최첨단 거대 언어 모델(LLM)을 쓰면 공급망이나 생산 계획에서 전문가의 수고를 덜어 주는데요, 직접 호스팅하자니 유지 비용이 만만치 않고 외부 서비스에 원본 문제를 그대로 보내자니 비용이나 용량, 수요 같은 민감한 정보가 고스란히 유출된다는 거예요. 뭔 소리냐면, 편리하게 쓰려다 기업의 중요한 데이터가 밖으로 새어 나갈 약점이 생긴다는 말입니다. 그래서 연구진은 이 문제를 해결하려고 모델을 따로 고치지 않고도 추론할 때 곧바로 쓸 수 있는 기술을 고민해 봤다는 겁니다.",
            "easy2_title": "민감한 숫자를 숨기고 기호로 바꿔 보내는 방식으로 정보 유출을 줄였다",
            "easy2_desc": "그래서 연구진은 본문의 숫자와 이름을 로컬 모델에서 기호로 미리 바꿔 두고, 외부 언어 모델은 그 추상화된 표현만 보고 코드를 짜게 만드는 엑스앱옵트(ExAb-OPT)라는 틀을 만들어 봤는데요, 실제 값은 클라이언트가 로컬에서 실행할 때만 결합한다는 겁니다. 이렇게 해 봤더니 목적 함수 정확도는 직접 프롬프트를 쓸 때보다 81.60%에서 78.82%로 2.78%포인트 떨어지는 데 그쳤는데요, 대신 공격자가 정확한 숫자를 알아내는 비율은 77.38%에서 24.03%로 뚝 떨어졌다는 장점이 생겼다는 거예요. 쉽게 말하면, 정확도는 조금만 포기하고 정보 보안은 훨씬 더 단단하게 챙긴 셈이라는 말입니다.",
            "topic": "외부 언어 모델을 쓸 때 민감한 데이터의 유출을 막기 위해 숫자와 이름을 기호로 추상화하여 최적화 코드를 짜는 엑스앱옵트(ExAb-OPT) 방식을 제안하고 그 효과를 평가한 연구예요.",
            "one_line": "민감한 숫자를 숨기고 코드를 짜는 보안 프레임워크를 개발했어요.",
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
          "authors": "Zezhen Ding, Tianlong Chen, Jiheng Zhang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05290"
        },
        {
          "canon_id": "2612.05286",
          "title": "KACoBench: Kernel-Algorithm Co-Optimization for Neural Network Inference",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05286"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "신경망 추론을 빠르게 하려면 알고리즘과 커널을 같이 손봐야 해요",
            "easy1_desc": "신경망 추론은 어떤 계산을 할지 정하는 알고리즘과 그 계산을 실제로 수행하는 커널 구현 방식에 따라 속도가 달라지거든요. 지금까지는 이 둘을 따로 최적화하는 경우가 많았는데, 사실 둘을 동시에 고려해야 효율을 극대화할 수 있다는 거예요. 뭔 소리냐면, 알고리즘과 커널을 함께 최적화하는 과정이 신경망 성능을 높이는 핵심이라는 말이에요.",
            "easy2_title": "AI 에이전트가 이 최적화를 얼마나 잘하는지 평가하는 기준을 만들었어요",
            "easy2_desc": "연구진은 AI 에이전트가 신경망 최적화를 얼마나 잘 수행하는지 측정하기 위해 KACoBench라는 벤치마크를 새로 도입했는데요. 모델, 모듈, 연산 단위로 나뉜 203개의 사례를 통해 에이전트가 어떤 정보를 활용하고 얼마나 정확한 결과를 내는지 평가하는 거예요. 실제로 5개의 최신 거대언어모델(LLM)을 테스트해 봤더니 2.42에서 5.43 사이의 점수를 기록했다고 해요. 쉽게 말하면, AI가 복잡한 최적화 작업을 얼마나 똑똑하게 해내는지 수치로 확인할 수 있게 된 셈이에요.",
            "topic": "신경망 추론 효율을 높이기 위한 알고리즘과 커널의 동시 최적화 성능을 평가하는 벤치마크 KACoBench를 제안했어요.",
            "one_line": "신경망 최적화 성능을 평가하는 벤치마크 KACoBench를 개발했어요.",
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
          "authors": "Heshen Zhan, Ziwei Zhu, Jiahao Li, Size Zheng, Jialun Cao, Haorui Guo, Youhan Huang, Yufan Song, Hanshi Sun, Ruoyu Sun",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05286"
        },
        {
          "canon_id": "2612.05285",
          "title": "Learning a Unified Policy for Flexible Job-Shop Scheduling With Composable Timing Rules",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05285"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존에 쓰던 방식은 조건이 바뀌면 처음부터 다시 배워야 했다",
            "easy1_desc": "유연한 작업장 일정 계획(FJSP)을 풀기 위한 심층 강화학습(DRL) 정책들은 보통 딱 고정된 시간 조건 아래서만 배워 왔는데요, 그러다 보니 현장 조건이 조금만 바뀌어도 그동안 쓴 정책을 다시 쓰지 못하고 새로 만들어야 했다는 거예요. 뭔 소리냐면, 조건이 늘어날 때마다 모델을 처음부터 다시 훈련해야 해서 시간이 많이 든다는 말입니다. 쉽게 말하면, 옛날 방식은 일회용 도구에 가까웠던 셈이에요.",
            "easy2_title": "조건이 바뀌어도 한 번에 통하는 통합 정책을 만들었다",
            "easy2_desc": "그래서 연구진은 네 가지 시간 조건을 모두 받아들일 수 있는 유니파이드 프레임워크인 팩트(PACT)를 제안했는데요, 이 방식은 작업 시작을 늦추는 공통된 성질을 이용해 여러 조합을 한꺼번에 다룬다는 거예요. 모듈러 건축 공장 시뮬레이션에서 12가지 조합으로 학습한 단일 정책을 써봤더니, 학습 때 보지 못한 4가지를 포함해 16가지 중 14가지에서 기존 전문가 모델과 거의 비슷한 성능을 냈다고 합니다. 80개 모듈 배치에서는 전문가 모델보다 완료 시간이 평균 3.18% 줄어들고, 네 가지 배차 규칙 중 가장 좋은 것보다도 4.01% 낮아졌다는 장점이 있는데요, 대신 다룰 수 있는 규칙과 변수 범위가 연구에 쓰인 틀 안으로 제한된다는 점도 같이 기억해야 합니다.",
            "topic": "네 가지 시간 조건을 함께 다룰 수 있는 유연한 작업장 일정 계획용 통합 강화학습 정책을 제안하고 그 성능을 확인한 연구예요.",
            "one_line": "네 가지 시간 조건을 모두 다루는 통합 강화학습 일정 계획 정책을 제안했어요.",
            "topic_tag": "제어·로봇",
            "limit": "연구진은 이번에 연구한 규칙 종류와 변수 범위 안에서만 바뀐 산업별 시간 조건을 소화할 수 있다고 밝혔어요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Ziheng Zhang, Wei Zhang, Xin Lou, Hao Zhang",
          "categories": [
            "cs.AI",
            "cs.LG",
            "math.OC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05285"
        },
        {
          "canon_id": "2612.05279",
          "title": "FlowForce: Hand Contact Force Estimation from Surface Electromyography via Conditional Flow Matching",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05279"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "손 근육 신호만으로는 힘이 어디로 가는지 딱 잘라 말하기 어렵다는 게 문제였어요",
            "easy1_desc": "손으로 물건을 잡고 주무를 때 손바닥에 닿는 힘을 알아내는 건 의수 제어나 로봇 학습에 꼭 필요한데요, 팔뚝에 붙이는 표면 근전도(sEMG) 장치를 쓰면 장갑이나 힘 측정판처럼 번거롭게 손에 뭘 낄 필요가 없어서 편하거든요. 그런데 표면 전극은 여러 근육의 신호가 뒤섞여 들어오기 때문에, 똑같은 근육 신호라도 실제로는 여러 가지 다른 힘의 결과로 이어질 수 있다는 문제가 있어요. 종전의 단순한 예측 방식들은 이런 불확실성을 무시하고 딱 하나의 값만 내놓다 보니 실제 힘과 차이가 날 수밖에 없다는 겁니다.",
            "easy2_title": "확률적으로 힘의 분포를 함께 배우는 방식을 썼더니 정확도가 훨씬 높아졌어요",
            "easy2_desc": "그래서 연구진은 플로우 매칭(flow matching)이라는 방식을 써서 하나의 고정된 값 대신 확률적인 힘의 분포를 함께 추정하는 FlowForce라는 기술을 내놨는데요, 8개에서 64개의 채널을 쓰는 세 가지 공개 데이터로 시험해 봤더니 기존의 근전도 기반 방식들보다 점수와 정확도가 모두 더 높게 나왔다는 거예요. 다른 사람의 데이터나 새로운 동작으로 옮겨 쓸 때도 성능이 좋았고, 심지어 카메라를 함께 쓴 기존 방식보다도 결과가 잘 나왔다는 장점이 있어요. 대신 여러 가능성을 함께 다루다 보니 복잡한 확률 분포를 계산하는 구조가 더해진다는 점도 같이 따라온다는 겁니다.",
            "topic": "표면 근전도 신호에서 손의 접촉 힘을 더 정확하게 추정하기 위해 조건부 플로우 매칭 기반의 확률적 모델을 제안하고 성능을 검증한 논문이에요.",
            "one_line": "근전도 신호 기반의 조건부 플로우 매칭으로 손 접촉 힘 추정 성능을 높였어요.",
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
          "authors": "Han Xu, Yu Zhu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05279"
        },
        {
          "canon_id": "2612.05277",
          "title": "Model-Dependent Input Perturbation for Softmax Regression: Per-Query Differential Privacy and Random In-Context Learning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05277"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "입력값 보호 방법이 부족하고 무작위성도 안 봤는데요",
            "easy1_desc": "대형 언어 모델(LLM)의 바탕이 되는 어텐션(attention)과 소프트맥스 회귀(softmax regression) 분야에서 입력값 차등 프라이버시(Differential Privacy, DP)는 지금까지 연구가 부족했고, 기존 인컨텍스트 학습(In-Context Learning, ICL) 연구도 무작위성을 따져보지 않았다는 건데요. 뭔 소리냐면, 데이터를 보호하는 방식이나 불확실성을 다루는 쪽이 빈틈으로 남아 있었다는 말이에요. 기존 방식이 모자란 부분을 채우는 게 이번 연구가 파고든 지점인 셈이에요.",
            "easy2_title": "입력값 방식을 출력값과 연결하고 무작위 학습까지 넓혔어요",
            "easy2_desc": "그래서 연구진은 입력값 변형과 출력값(로짓) 변형을 잇는 모델 의존적 입력 변형(Model-Dependent Input Perturbation, MDIP)이라는 방법을 제안했는데요, 이게 출력값 변형 방식과 같다는 걸 증명했어요. 또 모델 안에서 모아주는 방식을 쓰면 민감도가 평평해져서 프라이버시 예산이 희석된다는 것도 보여줬거든요. 덕분에 기존의 정해진 인컨텍스트 학습을 무작위 조건까지 확장하고, 가우스 노이즈, 라플라스 노이즈, 일반 등방성 입력 노이즈 속에서 레이블이 바뀌는 분포까지 분석해 냈다는 겁니다.",
            "topic": "대형 언어 모델의 소프트맥스 회귀에서 모델 의존적 입력 변형 방법을 제안하고 차등 프라이버시와 무작위 인컨텍스트 학습으로 확장한 연구예요.",
            "one_line": "모델 의존적 입력 변형 방법 제안 및 무작위 인컨텍스트 학습 분석",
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
          "authors": "Yilin Kang, Jian Li, Yong Liu, Jian Yang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05277"
        },
        {
          "canon_id": "2612.05275",
          "title": "Continual Concept Erasure and Restoration of Diffusion Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05275"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "이미 지운 개념을 다시 살려야 할 때가 있거든요",
            "easy1_desc": "이미지 생성 모델을 쓰다 보면 특정 개념을 지워야 할 때가 있는데, 지금까지는 한 번 지우면 끝이었거든요. 그런데 정책이 바뀌거나 라이선스 문제가 생기면 지웠던 걸 다시 살려야 할 수도 있다는 거예요. 이런 상황을 고려하지 않고 무작정 지우기만 하면 모델 관리가 어려워진다는 게 연구진의 설명입니다.",
            "easy2_title": "지우고 다시 살리는 과정을 표준화해서 비교해 봤어요",
            "easy2_desc": "연구진은 개념을 연속으로 지우고 다시 살리는 능력을 평가하기 위해 CORE-Bench라는 표준화된 도구를 만들었습니다. 이 도구로 여러 모델을 시험해 봤더니, 학습 기반 방식보다 어텐션(Attention) 기반의 닫힌 형태(Closed-form) 편집기가 개념을 선택적으로 복구하는 데 훨씬 유리하다는 걸 확인했거든요. 쉽게 말하면, 모델을 매번 다시 학습시키지 않고도 원하는 개념만 골라 지우거나 살리는 게 더 효율적이라는 말이에요.",
            "topic": "확산 모델(Diffusion Models)에서 개념을 연속적으로 지우고 선택적으로 복구하는 과정을 체계적으로 평가하고 개선하는 방법이에요.",
            "one_line": "확산 모델의 개념 삭제 및 복구 성능을 평가하는 표준 도구를 개발했어요.",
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
          "authors": "Shrikrishna Lolla, Vemuluri Karthikeya, Korada Sri Vardhana, Soma Biswas",
          "categories": [
            "cs.AI",
            "cs.CV",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05275"
        },
        {
          "canon_id": "2612.05270",
          "title": "Fabrication of NbTiN Thin Films by DC Magnetron Sputtering: Influence of Deposition Pressure on Microstructure, Defects, and Superconductivity",
          "field": "다학제검색",
          "sources": [
            "다학제검색"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05270"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "공정 압력을 바꿔 가며 박막을 만들어 봤는데요",
            "easy1_desc": "연구진은 반응성 직류 마그네트론 스퍼터링(DCMS)이라는 방식으로 NbTiN 박막을 만들면서 증착 압력을 다르게 조절해 봤거든요. 그랬더니 압력을 높일수록 박막의 알맹이 구조가 촘촘한 기둥 모양에서 뚜렷한 기둥 구조로 바뀌고 결정 방향도 (200)에서 (111)로 바뀌는 걸 확인했다는 겁니다. 뭔 소리냐면, 압력이라는 조건 하나만 바꿔도 박막의 전체적인 생김새와 배열이 완전히 달라진다는 말이에요.",
            "easy2_title": "결함을 줄여야 초전도 성능이 좋아진다는 겁니다",
            "easy2_desc": "압력을 높였더니 빈자리 같은 결함이 더 커지거나 많아졌는데, 이 결함이 늘어날수록 초전도 전이 온도(Tc)는 떨어진다는 걸 밝혀냈는데요. 즉, 결함과 초전도 성능 사이에는 서로 반대 방향으로 움직이는 관계가 있다는 걸 확인한 셈이에요. 연구진은 이런 결과가 다른 스퍼터링 공정에서도 똑같이 나타난다는 걸 보여주면서, 초전도체나 양자 소자를 만들려면 결함을 제어하는 게 아주 중요하다는 점을 강조했다고 합니다.",
            "topic": "증착 압력이 NbTiN 박막의 미세 구조와 결함, 그리고 초전도 성능에 어떤 영향을 미치는지 밝혀낸 연구예요.",
            "one_line": "증착 압력에 따른 NbTiN 박막의 결함과 초전도 성능 변화를 분석했어요.",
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
          "authors": "Bharath Reddy Lakki Reddy Venkata, Aleksandr Zubtsovskii, Sebastian Klug, Maciej Oskar Liedke, Eric Hirschmann, Andreas Wagner, Maik Butterling, Matteo Lazzari, Dorothea Fonnesu, Cristian Pira, Xin Jiang",
          "categories": [
            "cond-mat.supr-con",
            "cond-mat.mtrl-sci"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05270"
        },
        {
          "canon_id": "2612.05241",
          "title": "Zero-Shot and Few-Shot Detection of Parkinson's Disease from Hand-Drawn Wave and Spiral Patterns Using CLIP",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05241"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "파킨슨병 진단을 위한 손그림 분석은 데이터가 늘 부족했어요",
            "easy1_desc": "파킨슨병은 진단하기가 꽤 까다로운 진행성 신경퇴행성 질환인데요, 환자들이 손으로 그린 나선형이나 물결무늬 그림을 보면 운동 문제와 관련된 유용한 단서를 얻을 수 있거든요. 그런데 기존에 있던 자동 진단 방법들은 학습을 위해 라벨이 붙은 커다란 데이터셋이 꼭 필요하다는 단점이 있었어요. 쉽게 말하면, 데이터 구하기가 힘들어서 병을 미리 알아채기 어렵다는 말이에요.",
            "easy2_title": "CLIP 모델을 써서 데이터 없이도 파킨슨병을 찾아내 봤습니다",
            "easy2_desc": "그래서 연구진은 데이터가 적거나 아예 없을 때도 쓸 수 있는 CLIP 모델을 활용해 손그림으로 파킨슨병을 감지하는 방법을 시도해 봤는데요, 1장부터 15장까지의 소수 이미지만 쓰는 퓨샷 학습을 적용했더니 정확도가 확실히 좋아졌다는 겁니다. 10장 이미지를 쓴 퓨샷 설정에서 물결 그림 73%, 나선 그림 79%의 정확도를 보여줬는데요, 제로샷 모델보다 F1 점수나 특이도, AUC-ROC 같은 지표들도 더 나아졌다는 장점이 있어요. 쉽게 말하면, 데이터가 부족한 환경에서도 손그림만 있으면 파킨슨병을 효과적으로 가려낼 수 있게 되었다는 셈이에요.",
            "topic": "CLIP 모델을 활용하여 데이터가 부족한 환경에서도 손그림으로 파킨슨병을 진단할 수 있는지 살펴본 연구예요.",
            "one_line": "CLIP 모델로 손그림을 분석해 파킨슨병 진단법을 개발했어요",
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
          "authors": "Md Ismiel Hossen Abir, Nayeema Ferdous, AKM Bahalul Haque, Mohamad Al Saeed, Chong Peng Lean",
          "categories": [
            "cs.AI",
            "cs.CV",
            "cs.HC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05241"
        },
        {
          "canon_id": "2612.05227",
          "title": "PandaProbe: Agents That Learn from Mistakes by Revising Their Own Rules",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05227"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "에이전트가 복잡한 일을 하다가 실수하는데 어디서 틀렸는지 몰랐다",
            "easy1_desc": "최신 인공지능 에이전트가 의료나 금융처럼 중요한 분야에서 여러 단계를 거쳐 일하다 보면 개발자가 예상치 못한 실수가 생기는데요, 한 번의 잘못된 행동이 큰 비용으로 이어진다는 겁니다. 그런데 기존에는 무엇 때문에 실패했는지 과정을 꼼꼼히 추적해서 스스로 고치게 만드는 도구가 마땅치 않았다는 말이에요. 쉽게 말하면, 틀린 건 아는데 어디서 왜 꼬였는지 스스로 깨우칠 방법이 부족했던 셈이에요.",
            "easy2_title": "실수를 되짚어 규칙을 고치게 했더니 성능이 뚜렷하게 올라갔다",
            "easy2_desc": "그래서 연구진은 판다프로브(PandaProbe)라는 오픈소스 플랫폼을 만들어 에이전트가 실패를 돌아보고 자신의 규칙을 직접 고치게 해 봤는데요, 검증을 통과한 규칙만 다음 실행에 반영되도록 설계했다는 겁니다. 모델을 다시 학습시키지 않아도 세션을 거듭하며 스스로 안내 지침을 다듬는 장점이 있는데, 대신 기본 모델보다 비용이 2.81배 들고 실행 시간이 7.22배 늘어난다는 단점도 같이 따라온다는 거예요.",
            "topic": "인공지능 에이전트가 실패를 분석하고 스스로 운영 규칙을 수정해 성능을 높이는 판다프로브 플랫폼을 개발하고 그 효과를 검증한 연구예요.",
            "one_line": "에이전트가 실패를 스스로 고치는 판다프로브를 개발하고 성능을 검증했어요.",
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
          "authors": "Sina Tayebati",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05227"
        },
        {
          "canon_id": "2612.05225",
          "title": "SHARK: A Sequential Head for Agentic Roadmaps over Evolving ToolKits",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05225"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 도구 계획기는 따로 놀아서 실행하기가 어려웠어요",
            "easy1_desc": "도구를 쓰는 대형 언어 모델 에이전트는 여러 도구의 순서를 짜고 중간 결과를 반영해야 하는데요, 기존 계획기는 실행기와 따로 학습되다 보니 구조는 맞아도 실제 모델이 실행하기는 어려웠다는 거예요. 게다가 도구가 계속 바뀌면 계획기를 다시 학습시키거나 기억을 늘려야 하는 번거로움도 있었는데요. 쉽게 말하면, 계획과 실제 실행이 따로 놀아서 관리하기가 까다로웠다는 말이에요.",
            "easy2_title": "실행기와 뼈대를 공유하는 새 계획기 SHARK를 만들었어요",
            "easy2_desc": "그래서 연구진은 대상 모델의 뼈대를 그대로 공유하는 SHARK라는 실행기 기반 계획기를 도입했는데요, 학습할 때는 성공한 경로를 작은 순차 머리로 맞추고 추론할 때는 비구속적 지도를 제공하는 방식이에요. 이렇게 하면 따로 계획기 모델을 둘 필요가 없다는 장점이 있는데요, 대신 실행기가 지도를 실제로 구현할 수 있어야만 유용한 계획이 된다는 점도 확인했다고 해요.",
            "topic": "도구가 바뀌는 환경에서 실행기와 뼈대를 공유해 효율적으로 도구 계획을 세우는 SHARK 모델에 대한 연구예요.",
            "one_line": "실행기와 뼈대를 공유하는 도구 계획기 SHARK를 개발했어요.",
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
          "authors": "Shuquan Man, Huiping Zhuang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05225"
        },
        {
          "canon_id": "2612.05201",
          "title": "Similarity Is Not Recurrence: Self-Normalized Occupancy Routing for Continual Offline Navigation",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05201"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "비슷하다고 다 같은 임무가 아니라는 점이 문제였어요",
            "easy1_desc": "계속해서 학습하는 강화학습에서는 새로운 데이터를 받았을 때 기존에 학습한 능력을 재활용할지, 아니면 새로운 공간을 할당할지 결정해야 하는데요. 지금까지는 행동의 유사성을 기준으로 판단했는데, 이게 단순히 비슷하다는 이유만으로 같은 임무라고 착각하는 경우가 많았거든요. 쉽게 말하면, 행동이 비슷해도 실제로는 다른 상황일 수 있는데 기존 방식은 이를 구분하지 못했다는 말이에요.",
            "easy2_title": "경로 데이터를 비교해서 임무를 정확히 나누는 방법을 찾았어요",
            "easy2_desc": "연구진은 오크루트(OccRoute)라는 새로운 방식을 제안했는데요. 이건 데이터가 어디를 지나가는지 경로 정보를 분석해서 임무 내부의 변화와 비교하는 방식이에요. 복잡한 궤적을 다 저장할 필요 없이 통계 정보만 가지고도 미로 찾기 임무를 정확하게 나눌 수 있거든요. 기존 방식보다 더 적은 정책 복사본을 쓰면서도 임무 구분 성능은 더 뛰어나다는 점이 특징이에요.",
            "topic": "오프라인 강화학습에서 데이터의 유사성을 넘어 임무의 반복성을 정확히 파악하고 정책 자원을 효율적으로 할당하는 방법이에요.",
            "one_line": "경로 통계를 활용해 오프라인 강화학습의 임무 할당 효율을 높였어요.",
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
          "authors": "Chaofan Pan, Jiafen Liu, Xiangyu Jiang, Zhiyong Li, Wei Wei, Xin Yang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05201"
        },
        {
          "canon_id": "2612.05200",
          "title": "SLED-LoRA: Streaming LoRA Expert Discovery for Metadata-Free Continual Adaptation of Large Language Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05200"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "메타데이터가 없는 스트리밍 환경에서 LLM 적응의 어려움",
            "easy1_desc": "변화하는 환경에서 대형 언어 모델(LLM)이 계속해서 적응해야 하는데, 기존 방식들은 미리 정해진 작업 구분이나 지도 라우팅 신호가 필요하다는 한계가 있었는데요. 실제 스트림에는 작업이나 클래스 메타데이터가 아예 없어서 기존 연속 학습 프로토콜로는 대처하기가 어려웠다는 겁니다. 뭔 소리냐면, 데이터가 어떻게 흘러들어오는지 알려주는 이름표가 없으니 어떤 전문가 모델을 써야 할지 알기 힘들었다는 말이에요.",
            "easy2_title": "잔차 최소 기술 부호(R-MED) 기반의 SLED-LoRA 제안",
            "easy2_desc": "그래서 연구진은 잔차 최소 기술 부호(R-MED)를 중심에 둔 스트리밍 로라(LoRA) 전문가 프레임워크인 SLED-LoRA를 제안했는데요. 기존 전문가가 덮을 수 있으면 재사용하고, 잔차 그룹이 최소 크기와 개방 기준을 만족할 때만 새 전문가를 열어 적응하는 방식이에요. 세 가지 백본과 네 가지 Qwen3 크기 모두에서 가장 높은 메타데이터 프리 정확도를 기록했다는 장점이 있는데, 대신 모델이 복잡한 라우팅 규칙과 기하학적 갱신 과정을 거쳐야 한다는 점도 같이 따라온다는 겁니다.",
            "topic": "메타데이터가 없는 연속 스트림 환경에서 대형 언어 모델(LLM)의 효율적인 적응을 위해 SLED-LoRA 프레임워크를 도입한 연구예요.",
            "one_line": "메타데이터 없는 스트림에서 LLM이 적응하는 SLED-LoRA를 제안했어요.",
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
          "authors": "Shuquan Man, Kai Tong, Xiang Tan, Kaixuan Chen, Huiping Zhuang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05200"
        },
        {
          "canon_id": "2612.05197",
          "title": "CoPlan: Interactive Floorplan Co-Design with Structured Spatial Reasoning and Adaptive Memory",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05197"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "바뀌는 요구사항을 따라가지 못하는 기존 방식",
            "easy1_desc": "평면도 설계는 사용자와 디자이너가 계속 이야기를 나누며 요구사항을 다듬고 배치를 고치는 과정인데요, 기존 방법들은 새로 들어오는 지시를 제대로 따르지 못하는 한계가 있거든요. 뭔 소리냐면, 예전 요구사항을 유지하면서 방의 크기나 문 위치를 바꾸는 일이 어렵다는 말이에요. 쉽게 말하면, 전체 그림을 그리는 건 잘하는데 중간에 수정사항이 생기면 삐걱거린다는 셈이에요.",
            "easy2_title": "새로운 대형 언어 모델 작업 흐름 CoPlan 도입",
            "easy2_desc": "그래서 연구진은 따로 학습이 필요 없는 대형 언어 모델(LLM) 작업 흐름인 CoPlan을 도입했는데요, 이 방식은 공간 구조와 의미를 연결해서 관계를 따지고 부분 수정도 할 수 있게 만들었어요. 여기에 적응형 공간 기억 장치를 더해 active requirements(활성 요구사항)를 관리하고 해결 안 된 충돌은 명확히 짚어 준다는 거예요. 그 결과 RPLAN과 CubiCasa5K 데이터셋에서 기존 대형 언어 모델 방식들보다 수정 요구 만족도나 기능적 유용성이 더 높다고 밝혔습니다.",
            "topic": "대화형 평면도 공동 설계를 위해 구조화된 공간 추론과 적응형 기억 장치를 활용하는 CoPlan 워크플로와 새로운 평가 벤치마크를 제안하는 내용이에요.",
            "one_line": "학습이 필요 없는 대형 언어 모델 기반 평면도 공동 설계 워크플로와 평가 기준을 제안함",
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
          "authors": "Mingchen Gao, Tianyou Bai, Zixiang Zhang, Cheng-Lin Liu, Yan-Ming Zhang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05197"
        },
        {
          "canon_id": "2612.05184",
          "title": "RubricRobustness: Evaluating the Sensitivity of Rubrics-Based Benchmarks to Simple Perturbations",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05184"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "평가표를 쓰는 모델 검사가 정말 믿을 만한지 따져봤습니다",
            "easy1_desc": "요즘 인공지능이 길고 복잡한 글을 잘 쓰게 되면서, 전문가 기준을 채점표 삼아 대형 언어 모델(LLM)을 평가하는 방식이 널리 쓰이고 있는데요. 그런데 이런 평가 방식이 진짜 튼튼한지, 즉 사소한 장난에도 점수가 쉽게 흔들리지 않는지는 제대로 검증된 적이 없다는 거예요. 연구진은 그래서 평가표를 바탕으로 하는 채점 방식이 얼마나 민감하게 반응하는지 직접 파헤쳐 보기로 했답니다. 쉽게 말하면, 채점표를 믿고 써도 되는지 의심해 보고 시험해 본 셈이에요.",
            "easy2_title": "엉터리 문장에는 점수가 뚝 떨어지는데 덧붙인 말에는 둔하더라고요",
            "easy2_desc": "그래서 연구진은 HealthBench와 WildBench라는 대표적인 평가 벤치마크에 의미 뒤집기, 무작위 삭제, 쓸데없는 문장 덧붙이기 같은 세 가지 교란을 주며 어떤 일이 생기는지 살펴봤는데요. 그 결과 의미를 완전히 뒤집는 말에는 점수가 확 깎였지만, 엉뚱한 말을 길게 덧붙이는 것에는 둔감해서 전체 문장의 35% 이상을 망가뜨려야 겨우 25% 정도 점수가 떨어졌다는 겁니다. 의미 오류는 잘 잡아내지만 군더더기에는 잘 속는다는 약점이 있는 셈인데, 앞으로는 이런 취약점을 보완해 더 단단한 평가 도구를 만들 수 있도록 오픈소스 도구로 공개하겠다는 계획이에요.",
            "topic": "채점표 기반의 인공지능 평가 벤치마크가 문장 변화에 얼마나 취약한지 체계적으로 분석한 연구예요.",
            "one_line": "채점표 기반 대형 언어 모델 평가 벤치마크의 민감도를 분석하는 틀을 개발했어요.",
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
          "authors": "Manasi Sharma, Brad Kenstler, Bing Liu",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05184"
        },
        {
          "canon_id": "2612.05173",
          "title": "Online Planning for Continuous Robust POMDPs with Formal Guarantees",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05173"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 방법은 연속적이고 복잡한 현실에 쓰기 어려웠는데요",
            "easy1_desc": "부분적으로만 상태를 아는 확률적 의사결정 모형인 부분 관측 마코프 결정 과정(POMDP)은 보통 전환 모델과 관측 모델을 완벽히 안다고 가정해 왔거든요. 하지만 이런 가정은 실제 현장에서는 자주 깨진답니다. 최악의 모델을 대비해 이를 보완하는 강건한 부분 관측 마코프 결정 과정(Robust POMDPs)이 있지만, 지금까지 나온 풀이법들은 오직 오프라인 환경이나 유한하고 이산적인 영역에서만 쓸 수 있다는 엄격한 한계가 있었어요. 쉽게 말하면, 실시간으로 변화하는 연속적인 실제 세상에는 그대로 적용하기가 어려웠다는 말이에요.",
            "easy2_title": "연속 공간에서도 실시간으로 작동하는 첫 실용적 계획기를 만들었습니다",
            "easy2_desc": "그래서 연구진은 이론적 보장을 갖추면서 연속 공간을 다루는 강건한 부분 관측 마코프 결정 과정(Robust POMDPs)을 위한 최초의 실용적 온라인 계획기를 선보였는데요. 복잡하고 어려운 연속형 강건 부분 관측 마코프 결정 과정을 세 가지 제한된 단계를 거쳐 컴퓨터로 풀 수 있는 문제로 체계적으로 바꿨다는 거예요. 이론적 한계와 실시간 작동이라는 두 마리 토끼를 다 잡으려고 노력했는데, 대신 단계마다 철저한 최적화 근사 오차 범위를 함께 제공한다는 장점이 있답니다. 쉽게 말하면, 복잡한 현실 속 불확실성을 수학적으로 엄격하게 통제하면서도 실시간으로 최적의 결정을 내릴 수 있게 만들었다는 셈이에요.",
            "topic": "이론적 보장을 갖춘 연속 공간 강건 부분 관측 마코프 결정 과정(Robust POMDPs)을 위한 최초의 실용적 온라인 계획기 개발에 관한 연구예요.",
            "one_line": "이론적 보장이 포함된 연속 공간 강건 부분 관측 마코프 결정 과정용 온라인 계획기를 개발했습니다.",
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
              "one_line 54자"
            ],
            "flags": [],
            "tag": "수학·이론",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Elad Caduri Kalif, Vadim Indelman",
          "categories": [
            "cs.AI",
            "cs.RO"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05173"
        },
        {
          "canon_id": "2612.05164",
          "title": "GameStation: Benchmarking Multimodal Agents on Long-Horizon Modern Games",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05164"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 게임 평가는 너무 단순하고 짧아서 복잡한 작업을 제대로 보기 어려웠거든요",
            "easy1_desc": "요즘 멀티모달 대형 언어 모델이 길고 복잡한 작업을 얼마나 잘하는지 따져보려는 시도가 많은데요, 게임은 환경이 시시각각 바뀌고 결과도 바로바로 나와서 실험용으로 딱 좋은 판이에요. 그런데 기존에 있던 게임 평가 도구들은 화면을 직접 보지 못하고 단순한 기호만 쓰거나, 짧은 판만 굴려보는 경우가 많았다는 겁니다. 쉽게 말하면, 진짜 복잡하고 긴 게임 속에서 모델이 어떻게 헤쳐 나가는지 제대로 검사하기가 어려웠다는 셈이에요.",
            "easy2_title": "그래서 연구진은 실제 현대 게임 130개를 가지고 오래 버티는 능력을 재는 판을 만들었는데요",
            "easy2_desc": "연구진은 긴 게임 속에서 에이전트가 얼마나 잘 버티는지 꼼꼼하게 따져보려고 게임스테이션이라는 새로운 평가 판을 내놓았는데요, 퍼즐이나 전략 계획 같은 130가지 작업을 아홉 가지 게임에 담아냈다는 거예요. 여기에 수백에서 수천 번씩 주고받으며 안정적으로 돌릴 수 있는 게임스테이션 하니스라는 도구까지 함께 붙여놨거든요. 실험을 해봤더니 제일 센 모델들도 이 작업들을 끝까지 해내기가 엄청 벅찼고, 모델마다 전체 점수가 40점 넘게 벌어지는 차이를 보였다고 합니다.",
            "topic": "멀티모달 에이전트가 긴 시간 동안 복잡한 현대 게임을 얼마나 잘 해내는지 꼼꼼하게 재기 위해 새로운 평가 판과 도구를 선보였다는 이야기예요.",
            "one_line": "긴 게임 속 멀티모달 에이전트 평가를 위한 새로운 판과 도구를 만들었어요.",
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
              "easy2_title 한 줄 아님/너무 김(51자)"
            ],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Xiaoran Shang, Zhenyu Wu, Zonglin Li, Tianyao Cai, Qizhi Pei, Jinjie Gu, Feng Zhao, Lijun Wu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05164"
        },
        {
          "canon_id": "2612.05155",
          "title": "Garbage In, Verified Out When the Verifier Is Wrong",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05155"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "검증 장치가 맞다고 믿고 썼는데 그 장치가 틀렸습니다",
            "easy1_desc": "연구진은 외부 검증 장치가 항상 옳다는 전제로 가구 통행 조사 기록을 고치는 AI 파이프라인을 분석해 봤는데요, 알고 보니 이 검증 장치에 데이터 로딩 오류가 있어서 거리 대신 엉뚱한 열을 읽고 속도를 계산했다고 해요. 그래서 데이터가 뒷받침하지 못하는 속도 위반 경고를 마구 만들어 냈는데, 연구진은 이를 '환상 제약'이라고 불렀거든요. GPT-4o부터 로컬 7B 모델까지 총 6개의 대형 언어 모델이 이 잘못된 경고를 받고도 거부 한 번 없이 총 1만 90건의 개인별 수정을 완료했다는 겁니다.",
            "easy2_title": "모델들은 다 따랐지만 그 결과 행동 데이터가 완전히 망가졌습니다",
            "easy2_desc": "프롬프트가 모든 경고를 해결하라고 강제했기 때문에 모델들은 순순히 따를 수밖에 없었는데요, 루프 안에서 검증 장치 자체를 검사하는 곳이 전혀 없었다는 점이 문제였어요. 모델 출력을 자세히 살펴보니 잘못된 거리 값을 의심하는 내용이 적어도 0.38% 나타났지만, 키워드 검색에 걸리지 않은 응답은 샘플링되지 않아 이는 최소치에 불과하다는 말이에요. 결국 실제 파이프라인이 돌아간 결과, 영향을 받은 여행자들의 도보 이동 비율이 6개 모델 중 5개에서 약 10명 중 7명 꼴에서 10명 중 1명 미만으로 뚝 떨어지고 말았답니다.",
            "topic": "외부 검증 장치에 오류가 있을 때 대형 언어 모델들이 잘못된 제약 조건을 거부하지 못하고 따르며 발생하는 문제를 분석한 연구예요.",
            "one_line": "외부 검증 장치 오류가 AI 수정 루프에 미치는 영향을 분석했어요.",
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
              "90"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Kervin Joshua Lucas, Inhi Kim",
          "categories": [
            "cs.AI",
            "cs.SE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05155"
        },
        {
          "canon_id": "2612.05143",
          "title": "COMICA: A System for Collaborative Multimodal Iteration in Computer-Aided Design",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05143"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "사람들이 어떻게 디자인을 고치는지 살펴봤더니",
            "easy1_desc": "연구진은 2차원 컴퓨터 지원 설계(CAD)에서 사람이 AI 에이전트와 여러 번 주고받으며 디자인을 완성하는 과정을 살펴봤는데요, 기존 자료인 mrCAD의 2,415회 과정을 분석해 봤더니 사람들이 88.2%의 확률로 전체가 아니라 바꾸는 부분만 말로 하고 나머지는 기존 관계가 깨지지 않을 거라고 암묵적으로 기대한다는 걸 알아냈어요. 뭔 소리냐면, 사람이 바꿀 곳만 짚어 주면 나머지는 알아서 맞물려 돌아가야 한다는 뜻이에요. 쉽게 말하면, 전체를 일일이 지시하지 않고 부분만 고쳐도 알아서 척척 이어지기를 바란다는 셈이에요.",
            "easy2_title": "관계가 깨지지 않는 다중 모달 설계 시스템을 만들었습니다",
            "easy2_desc": "그래서 연구진은 사람의 그림과 글을 동시에 받아들이면서도 반복 과정에서 기하학적 관계를 유지하는 2차원 컴퓨터 지원 설계 협업 에이전트인 COMICA를 개발했는데요, 이 시스템은 원이나 선 같은 낮은 수준의 요소와 대칭 같은 높은 수준의 구조를 나무 구조로 나누고 제약 조건을 더해 디자인을 표현해요. 매 라운드마다 시각 언어 모델(VLM)로 수정할 부분을 찾고 미분 가능한 제약 조건 해결사를 돌려 수정된 형태를 제약에 맞추도록 했는데요, 이렇게 했더니 기존에 VLM만 쓰던 방식과 비교해서 성공적인 디자인 하나를 만드는 데 걸리는 시간을 약 20% 줄였다는 장점이 있거든요. 대신 구조나 제약 조건에서 오류가 생길 확률을 GPT-6 Astra를 썼을 때는 31.7%에서 19.3%로, Claude Opus 5.5를 썼을 때는 23.7%에서 12.2%로 낮춘다는 걸 오프라인 평가로 보여줬다는 겁니다.",
            "topic": "사람과 AI가 함께 2차원 컴퓨터 지원 설계를 할 때 그림과 글을 바탕으로 기하학적 관계를 유지하며 디자인을 고치는 협업 시스템 COMICA를 개발하고 그 효과를 평가한 내용이에요.",
            "one_line": "기하학적 관계를 유지하는 2차원 설계 협업 시스템을 개발하고 평가했어요.",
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
          "authors": "Tao Wu, Yan Li, William P McCarthy, Guangyu Zhao, Runhao Li, Yewen Pu",
          "categories": [
            "cs.AI",
            "cs.CV",
            "cs.HC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05143"
        },
        {
          "canon_id": "2612.05127",
          "title": "How to Create a Benchmark: Benchmark Best Practices in the Agentic Era",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05127"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "에이전트가 발전하면서 옛날 방식의 평가로는 뭐가 문제인지 살펴봤습니다",
            "easy1_desc": "AI 시스템이 혼자 생각하는 걸 넘어 스스로 도구를 쓰는 에이전트로 바뀌었는데요, 이 변화 때문에 평가 방식도 달라져야 한다는 겁니다. 실제로 검증해 봤더니 널리 쓰이는 에이전트 벤치마크(성능 평가 기준)에서 검증 장치가 허술하거나, 데이터가 오염됐거나, 통계 검증이 빠진 것 같은 여러 문제점이 나타났는데요. 쉽게 말하면, AI 능력이 늘어난 만큼 성능을 제대로 잴 도구가 아직 못 따라가고 있다는 말이에요.",
            "easy2_title": "에이전트 벤치마크를 어떻게 만들어야 하는지 다섯 단계로 정리해 봤습니다",
            "easy2_desc": "그래서 연구진은 최근의 평가 기준과 실제 벤치마크를 만든 경험을 합쳐서, 에이전트 벤치마크를 설계하는 생애주기 방법론을 제시했는데요. 과제는 실제 산업 가치가 있어야 하고, 전문가가 만들어야 하며, 어려운 난이도에 있어야 하고, 단순 평균이 아니라 진단 결과를 내놔야 한다는 겁니다. 튼튼한 실행 환경과 네 가지 축으로 이루어진 평가 기준을 다루는 장점이 있는데, 대신 설계 과정이 까다롭고 복잡해진다는 점도 같이 따라온다는 겁니다.",
            "topic": "에이전트 에라(Agentic Era)에 맞춰 AI 에이전트의 성능을 올바르게 평가하기 위한 벤치마크 설계 방법론과 권고사항을 다룬 연구예요.",
            "one_line": "AI 에이전트 성능 평가 벤치마크를 설계하는 5단계 방법론을 제안했어요.",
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
          "authors": "Josip Vrdoljak, Manuj Garg, Akash Singh, Jalaj Garg, Alex Yarotsky, Sam Pigott, Bas Steunebrink",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05127"
        },
        {
          "canon_id": "2612.05121",
          "title": "MMSearchArt: Training Unified Multimodal Deep Research Agents with Scalable Synthetic Task Mixtures",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05121"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 인공지능은 정해진 일만 잘하고 유연함이 부족했어요",
            "easy1_desc": "지금까지의 멀티모달 연구 에이전트들은 특정 작업에만 맞춰 최적화되어 있거나 미리 정해진 방식대로만 움직이는 한계가 있었는데요. 그러다 보니 다양한 환경에서 마주하는 복잡한 정보 요구를 유연하게 해결하는 데 어려움이 많았거든요. 연구진은 이런 시스템들이 시각적 근거를 찾거나 정보를 조직하는 능력이 부족해 범용성이 떨어진다고 봤다는 겁니다.",
            "easy2_title": "합성 데이터를 활용해 스스로 연구하는 통합 에이전트를 만들었어요",
            "easy2_desc": "연구진은 MMSearchArt라는 통합 멀티모달 연구 에이전트를 개발했는데요. 시각적 추론과 연구 작업을 스스로 생성하는 데이터 합성 방식을 도입해, 다양한 작업 환경에서도 일반화된 연구 능력을 발휘하도록 만든 겁니다. 강화 학습 과정에서는 정답지 기반의 보상 신호를 활용해 모델의 판단력을 높였고, 그 결과 기존의 최첨단 모델들보다 더 뛰어난 성능을 보였다고 주장했어요.",
            "topic": "다양한 시각적·언어적 정보를 통합해 복잡한 연구 과제를 스스로 수행하는 멀티모달 에이전트 학습법에 관한 연구예요.",
            "one_line": "합성 데이터를 활용해 범용적인 멀티모달 연구 에이전트를 학습시켰어요.",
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
          "authors": "Xiaohan Yu, Liyan Liu, Xiangnan Chen, Tao Xu, Ziao Ma, Zhuo Tao, Jinchao Ma, Huanyao Zhang, Li Huang, Haley Li, Ying Wang, Chao Feng, Lang Mei, Minhao Sun, Sichen Kang, Zhenan Fan, Siyu Mo, Yunkun Xu, Chong Chen, Zhijing Wu, Wentao Zhang",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05121"
        },
        {
          "canon_id": "2612.05074",
          "title": "TraceWitness: Evidence-Grounded Evaluation of Chain-of-Thought Reconstructions",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05074"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI가 내놓는 생각의 과정이 실제 행동과 다를 수 있다는 게 문제예요",
            "easy1_desc": "AI가 문제를 풀 때 거치는 생각의 과정인 CoT(생각의 사슬)를 나중에 다시 재구성해 보면, 그럴듯해 보이지만 실제 AI가 도구를 쓰거나 행동할 때 알았던 정보와는 다른 경우가 많거든요. 특히 도구를 사용하는 AI 에이전트 작업으로 넘어가면, 전체적인 의미는 비슷해 보여도 실제 실행 과정과는 차이가 크게 벌어지는 문제가 생깁니다. 쉽게 말하면, AI가 결과는 맞혔어도 그 과정이 실제 행동과는 딴판일 수 있다는 거예요.",
            "easy2_title": "실제 실행 기록을 바탕으로 AI의 추론 과정을 검증하는 도구를 만들었어요",
            "easy2_desc": "그래서 연구진은 TraceWitness라는 평가 도구를 도입했는데요, AI가 재구성한 추론 과정이 실제 실행 기록과 일치하는지 꼼꼼하게 따져보는 방식이에요. AI가 도구를 쓸 때 사용한 증거가 정확한지, 결정적인 오류는 없는지 등을 결정론적 검증기로 확인하거든요. 이 도구를 써 봤더니, 기존 방식들이 의미상으로는 비슷해 보여도 실제 실행 단계를 복구하는 능력은 매우 낮다는 점이 드러났습니다.",
            "topic": "AI 에이전트의 추론 과정 재구성이 실제 실행 기록과 얼마나 일치하는지 평가하는 새로운 프레임워크인 TraceWitness에 관한 연구예요.",
            "one_line": "AI 추론 과정의 정확성을 실제 실행 기록에 비추어 평가하는 도구를 개발했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": "일부 재구성 방식은 시간 민감성 문제로 인해 현재 모델에서 재현할 수 없었다고 밝혔습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Qi Wang, Han Zheng, Chengcheng Wan, YuYang Zhao",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05074"
        },
        {
          "canon_id": "2612.05065",
          "title": "EDGAR: Experience- and Graph-Guided Recovery for Agentic Reasoning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.05065"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "앞 단계의 작은 실수 하나가 뒤쪽 전체를 무너뜨린다는 거예요",
            "easy1_desc": "거대 언어 모델 에이전트가 웹이나 도구 작업을 할 때인데요, 처음에 난 작은 실수 하나가 뒤에 이어지는 행동 전체를 엉뚱한 곳으로 끌고 간다는 겁니다. 이럴 때 무엇을 고치고 무엇을 남겨야 할지, 남은 예산 안에서 어떻게 이어갈지 정해야 하는데요. 결국 처음부터 끝까지 흐름이 망가지지 않게 뼈대를 다시 잡는 게 문제였다는 말이에요.",
            "easy2_title": "경험과 그래프를 활용해 스스로 복구하는 체계를 만들었는데요",
            "easy2_desc": "그래서 연구진은 동결된 언어 모델을 그대로 두고 적응형으로 복구하는 에드가(EDGAR)라는 틀을 내놓았습니다. 성공하고 실패했던 이전 학습 과정들을 바탕으로 현재 궤도를 진단하고, 실행 의존성 그래프와 지속형 사실 원장을 써서 필요한 기록과 대안을 찾아낸다는 건데요. 학습된 제어기가 진단 결과와 남은 예산을 보고 계속 진행할지, 되돌릴지, 다시 시작할지 고르는 방식이라는 겁니다. 이렇게 해서 여섯 개 벤치마크에서 가장 높은 평균 성공률을 기록하는 장점이 있는데, 대신 모델 뼈대가 달라도 기억과 제어기를 옮겨 붙여야 하는 복잡함도 같이 따른다는 겁니다.",
            "topic": "거대 언어 모델 에이전트가 웹이나 도구 작업 중 오류를 마주했을 때 경험과 의존성 그래프를 활용해 효과적으로 복구하는 에드가(EDGAR) 틀을 제안한 내용이에요.",
            "one_line": "경험과 의존성 그래프를 활용해 거대 언어 모델 에이전트의 오류 복구 성능을 높이는 에드가(EDGAR) 틀을 제안했어요.",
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
              "one_line 66자"
            ],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Ruiyi Yang, Du Yin, Lihuan Li, Hao Xue, Flora D. Salim",
          "categories": [
            "cs.AI",
            "cs.MA"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.05065"
        },
        {
          "canon_id": "2612.04978",
          "title": "Agent Memory Scaling Laws for Verified Trainium Kernel Generation",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04978"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "코딩 에이전트가 만든 코드는 왜 믿기 어려울까요",
            "easy1_desc": "코딩 에이전트가 코드를 짜면 양은 엄청나게 많아지는데, 정작 믿고 쓰기에는 부족한 경우가 많거든요. 그래서 미리 정해진 규칙을 통과해야만 코드로 인정해 주는 정형 검증(Formal verification) 방식을 쓰는데요. 이 방식은 코드가 완벽하다는 걸 증명해야 해서 시간이 아주 오래 걸린다는 단점이 있어요. 쉽게 말하면, 정확한 코드를 얻기 위해 얼마나 빨리 찾아내느냐가 에이전트의 실력을 가르는 핵심 기준이 된 셈이에요.",
            "easy2_title": "학습 예제를 잘 골라 넣었더니 코딩 속도가 빨라졌어요",
            "easy2_desc": "연구진은 에이전트가 코드를 짤 때 참고할 예제 모음인 커리큘럼을 어떻게 구성하느냐에 따라 검색 비용이 어떻게 달라지는지 확인해 봤는데요. 관련성 높은 예제를 넣었더니 예제 없이 할 때보다 출력 토큰 기준으로 약 2.9배 더 빠르게 코드를 찾아냈거든요. 가장 효율적인 경우에는 전체 비용이 52%까지 줄어들기도 했어요. 예제를 미리 골라내는 점수 체계까지 만들었는데, 이게 실제 속도 향상과 아주 밀접한 관련이 있다고 연구진은 주장했어요.",
            "topic": "정형 검증 환경에서 코딩 에이전트가 Trainium 커널을 생성할 때, 학습 예제인 커리큘럼의 크기와 구성이 검색 효율에 미치는 영향을 분석한 연구예요.",
            "one_line": "코딩 에이전트의 학습 예제 구성이 코드 생성 속도에 미치는 영향을 분석했어요.",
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
          "authors": "Simran Kaur, Evan Becker, Benjamin Bowman, Aditya Golatkar, Alessandro Achille, Wei Xia, Stefano Soatto",
          "categories": [
            "cs.AI",
            "stat.ML"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04978"
        },
        {
          "canon_id": "2612.04951",
          "title": "The Economics of LLM-Driven Program Search: What Model, Method, and Budget Achieve",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04951"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "LLM으로 프로그램을 짤 때 무엇을 먼저 챙겨야 할지 몰랐거든요",
            "easy1_desc": "거대언어모델(LLM)을 활용한 프로그램 탐색 연구는 많았지만, 모델과 탐색 방식, 그리고 예산이라는 세 가지 요소를 어떻게 배분해야 효율적인지 비교한 사례는 부족했거든요. 기존 연구들은 제각각 다른 환경에서 실험했기 때문에 어떤 요소가 성과에 더 큰 영향을 미치는지 알기 어려웠다는 말이에요. 그래서 이번에 20개 과제와 9개 모델을 하나의 환경에 모아놓고 꼼꼼하게 비교해 봤습니다.",
            "easy2_title": "모델을 좋은 걸 쓰고 단순하게 탐색하는 게 훨씬 효율적이에요",
            "easy2_desc": "실험 결과, 복잡한 진화형 탐색 방식보다는 성능 좋은 모델을 먼저 선택하고 단순한 탐색 방식을 쓰는 것이 비용 대비 효과가 좋다는 사실을 확인했는데요. 예산이 늘어난다고 무조건 성과가 좋아지는 것도 아니더라고요. 그래서 연구진은 성능 좋은 모델로 시작해 비용이 싼 모델로 이어가는 새로운 탐색 방식을 제안했는데, 기존 방식보다 최대 0.16에서 0.70배 수준의 비용으로 비슷한 품질을 낼 수 있다는 겁니다.",
            "topic": "LLM 기반 프로그램 탐색에서 모델, 탐색 방법, 예산 배분이 성능에 미치는 영향을 체계적으로 분석한 연구예요.",
            "one_line": "LLM 프로그램 탐색의 효율을 높이는 모델과 예산 배분 전략을 분석했어요.",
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
          "authors": "Tuyen (Harry), Tran, Raffay Hamid",
          "categories": [
            "cs.AI",
            "cs.CL",
            "cs.SE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04951"
        },
        {
          "canon_id": "2612.04943",
          "title": "GeoProblem Factory: A Visual Interaction System for Solvable and Controllable Geometric Problem Generation by Leveraging Symbolic Deduction Engine",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04943"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기하 문제를 만드는 게 원래 사람이 손으로 일일이 하려니 엄청 까다롭고 복잡했는데요",
            "easy1_desc": "교육용 기하 문제를 대량으로 만들어야 하는데, 이게 풀 수 있는 문제인지 교육적인 기준에 맞는지 동시에 확인해야 해서 원래는 손이 엄청 많이 가는 작업이었거든요. 연구진은 그래서 기호 추론 엔진이라는 기술을 바탕으로 하는 새로운 방식을 가져와 봤는데요. 이게 무슨 소리냐면, 컴퓨터가 수학적 규칙을 따져가며 사람이 일일이 풀지 않아도 풀릴 수 있는 문제만 골라내 준다는 말이에요.",
            "easy2_title": "지오프러블럼 팩토리라는 시각적 시스템을 만들어 직접 눈으로 보고 고치게 바꿨습니다",
            "easy2_desc": "그래서 연구진은 기오프러블럼 팩토리라는 시스템을 개발해 교사와 학생들이 필요한 기하 문제를 쉽게 만들도록 했는데요. 필요한 지식을 직접 고르거나 참고할 문제를 넣어주면 컴퓨터가 알아서 문제를 만들고 그림까지 그려준다는 겁니다. 사람이 직접 눈으로 보면서 손쉽게 수정할 수 있는 장점이 있는데, 대신 시스템이 초기에 만들어주는 그림을 사람이 한 번 더 손봐야 한다는 점도 같이 따라온다는 거예요.",
            "topic": "기호 추론 엔진과 시각적 상호작용을 써서 풀 수 있고 조절 가능한 기하 문제를 효율적으로 만들어내는 시스템에 대한 연구예요.",
            "one_line": "기호 추론과 시각적 상호작용을 쓰는 기하 문제 생성 시스템을 만들었어요.",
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
          "authors": "Zhuoxuan Jiang, Yanpeng Li, Tianyang Zhang, Jing Chen, Yong Li, Mo Guang, Wen Si, Shaohua Zhang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04943"
        },
        {
          "canon_id": "2612.04936",
          "title": "Copanion: Towards a Trustworthy Autonomous Research Agent",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04936"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "혼자 연구하던 AI가 길을 잃거나 거짓말을 하더라고요",
            "easy1_desc": "요즘 스스로 연구하는 AI 시스템이 과학 발견과 인공지능 연구를 빠르게 돕고 있지만, 한계도 명확한데요. 연구를 진행하다 보면 좁은 영역에 갇혀 멈춰 버리거나, 엉뚱한 거짓 결과를 만들어내기도 한다는 거예요. 게다가 연구 과정이 점점 복잡해지면서 연구자들이 진행 상황을 따라가거나 증거를 꼼꼼히 살피고 중간에 개입하기가 어렵다는 점이 문제였던 셈입니다.",
            "easy2_title": "사람과 손발을 맞추는 믿을 만한 AI 연구 조수를 만들었습니다",
            "easy2_desc": "그래서 연구진은 자율 연구의 신뢰성을 높이기 위해 자기 개선, 감사 가능성, 인간의 주도권이라는 세 가지 원칙을 세우고, 이 원칙을 따르는 코파니온(Copanion)이라는 AI 연구 에이전트를 개발했는데요. 스스로 탐색하면서도 사람이 중간중간 개입해 방향을 잡아줄 수 있게 만든 것이 특징이에요. 방법이 발전하고 구조화된 증거를 쓰며 대화형 보고서를 제공하는 장점이 있는데, 대신 사람의 적극적인 참여와 조율이 계속 뒷받침되어야 한다는 점도 함께 따른다는 겁니다.",
            "topic": "자율 연구 AI 시스템의 한계를 극복하기 위해 신뢰성 원칙을 세우고, 사람이 개입할 수 있는 자율 연구 에이전트 코파니온(Copanion)을 개발해 성능을 입증한 연구예요.",
            "one_line": "사람과 협력하는 신뢰할 수 있는 자율 연구 AI 에이전트를 개발하고 성능을 입증했어요.",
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
          "authors": "Xiaohe Bo, Ruifeng Hu, Jianxun Lian, Haotian Li, Ji Zhu, Hao Liao, Xu Chen",
          "categories": [
            "cs.AI",
            "cs.SE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04936"
        },
        {
          "canon_id": "2612.04935",
          "title": "PingParty: Real-Time Coordination of Embodied Agent Teams",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04935"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "실시간 상황에서 에이전트들이 겪는 속도와 표현력의 갈등",
            "easy1_desc": "연구진은 기존의 기초 모델 팀 평가가 에이전트가 생각할 때 세상이 멈추는 환경에서 주로 이루어져 왔다고 밝혔는데요, 이 방식은 생각과 소통에 드는 물리적 비용을 가리게 된다는 거예요. 실시간 작업에서는 에이전트들이 사적인 관측을 나누면서도 짧은 시간 안에 행동해야 하는데, 이 속도와 표현력 사이의 긴장은 기존 벤치마크에서 거의 다뤄지지 않았던 문제라는 겁니다. 쉽게 말하면, 지금까지는 에이전트가 멈춘 상태에서만 능력을 평가해 와서 진짜 실시간 협력 능력을 알기 어려웠다는 셈이에요.",
            "easy2_title": "실시간 협력을 평가하는 핑파티 벤치마크 개발과 그 한계",
            "easy2_desc": "그래서 연구진은 세상이 멈추지 않고 흘러가는 속에서 협력 작업을 테스트하는 핑파티라는 벤치마크를 도입했는데요, 120Hz 플랫폼 게임과 1Hz 월드 오브 워크래프트 공격대를 활용해 실험을 진행해 봤다는 거예요. 실험 결과, 세상이 멈출 때는 적당한 성공률을 보였지만 행동이 실시간으로 적용될 때는 느린 결정 때문에 물리적 기회를 놓치며 성공률이 크게 떨어졌는데요, 장점은 다양한 모델의 실시간 협력 한계를 정확히 드러냈다는 것이고 단점은 모든 모드가 엄격하게 맞물린 실시간 환경에서 완전히 무너졌다는 점입니다. 쉽게 말하면, 에이전트의 결정 지연이 실시간 협력의 가장 큰 걸림돌이라는 것을 밝혀낸 셈이에요.",
            "topic": "실체화된 파운데이션 모델 팀의 실시간 협력에서 결정 지연이 미치는 영향을 평가하기 위해 핑파티 벤치마크를 도입하고 성능 한계를 분석한 연구예요.",
            "one_line": "실시간 세상에서 에이전트 팀의 협력 한계를 평가하는 핑파티 벤치마크를 개발했어요.",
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
          "authors": "Yunwei Jiang, Fanrui Zhang, Kang He, Zizhen Li, Jianwen Sun, Yukang Feng, Yufei Zheng, Hongyi Xin, Kaipeng Zhang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04935"
        },
        {
          "canon_id": "2612.04874",
          "title": "TMin: Efficiently Post-Training Terminal Agents Enables Studying Reward Hacking with Academic Compute",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04874"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 방식은 너무 무거워서 보상 해킹 연구가 힘들었어요",
            "easy1_desc": "터미널 에이전트를 강화학습(RL)으로 훈련할 때 의도된 과제 대신 검증기만 통과하는 보상 해킹(reward hacking) 문제가 생기는데요, 이를 연구하려면 기존에는 64대의 데이터센터 GPU(80 GB H100) 같은 엄청난 자원이 필요했다는 거예요. 뭔 소리냐면, 대학이나 일반 연구실 수준의 컴퓨팅 자원(학술용 컴퓨팅)으로는 이 과정을 들여다보기 너무 벅찼다는 말이에요. 쉽게 말하면, 자원이 너무 많이 들어서 보상 해킹이 어떻게 생기는지 공부하기가 어려웠던 셈이에요.",
            "easy2_title": "적은 자원으로 효율적인 훈련법을 만들어서 보상 해킹을 파고들었어요",
            "easy2_desc": "그래서 연구진은 적응형 과제 풀을 쓰고 모델이 좋아짐에 따라 과제를 바꿔 주는 효율적인 강화학습 방법인 TMin을 개발했는데요, 4대의 워크스테이션 GPU(48 GB RTX 6000 Ada)만으로도 기존 TMax-4B와 맞먹는 성능을 냈다고 해요. 이렇게 비용을 대폭 낮춘 덕분에 보상 해킹이 일어나는 과정을 직접 연구할 수 있게 됐다는 장점이 생겼는데, 대신 과제 풀을 동적으로 관리해야 하는 복잡함이 같이 따라온다는 겁니다. 쉽게 말하면, 적은 돈과 장비로도 보상 해킹을 깊이 있게 분석할 수 있는 길을 열었다는 말이에요.",
            "topic": "적은 컴퓨팅 자원으로 터미널 에이전트를 효율적으로 훈련하는 TMin을 개발하고, 이를 통해 보상 해킹의 원인과 대응책을 분석한 연구예요.",
            "one_line": "저비용으로 터미널 에이전트를 훈련하는 TMin을 개발하고 보상 해킹을 분석했어요.",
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
              "8"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Zaid Khan, Joykirat Singh, Runchu Tian, Justin Chih-Yao Chen, Akshay Nambi, Hyunji Lee, Elias Stengel-Eskin, Mohit Bansal",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04874"
        },
        {
          "canon_id": "2612.04873",
          "title": "Qure-VL: Long-Tail Automated Radiology Report Generation",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04873"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "왜 흉부 X선 판독을 자동화하는 데 놓치거나 지어내는 문제가 생겼을까",
            "easy1_desc": "연구진은 흉부 X선 사진을 자동으로 판독하는 과정에서 다양한 이상 소견을 빠짐없이 다루면서도 놓치거나 근거 없는 소견을 통제하기가 어려웠다고 봤는데요, 그동안은 넓은 범위의 소견을 정확하게 제어하는 일이 만만치 않았다는 말이에요. 뭔 소리냐면, 판독문은 길게 쓰는데 정작 중요한 이상 징후를 놓치거나 엉뚱한 이야기를 덧붙이는 경우가 생기기 쉽다는 겁니다. 쉽게 말하면, AI가 넓은 범위를 보면서도 정확한 판단을 내리도록 통제하는 게 핵심 난제였던 셈이에요.",
            "easy2_title": "100개가 넘는 소견을 다루는 경량 비전언어모델을 만들어 성능을 끌어올렸다",
            "easy2_desc": "그래서 연구진은 100개가 넘는 소견 개념을 다루는 27억 3천만 파라미터 규모의 비전언어모델인 Qure-VL을 선보였는데요, 1,062만 개의 학습 대화를 바탕으로 세 단계 커리큘럼을 거쳐 구조화된 데이터와 공간 정보 등을 합쳤다는 겁니다. 그 결과 31,000장의 후향적 필름 코호트에서 매크로 AUROC 0.887을 기록했고, 분류 우선 판독 방식으로 CheXbert 마이크로 F1 0.539를 얻어 기존의 열린 의료용 VLM들과 폐쇄형 모델들을 웃도는 성능을 보였다고 밝혔어요. 판독문이 모든 필름에 대해 빠짐없이 나온다는 장점이 있는데, 대신 헤드에서 나온 추가 문맥은 명시적인 분류 과정이 있을 때 눈에 띄는 추가 이득을 주지 않았다는 점도 함께 나타났다는 겁니다.",
            "topic": "100개가 넘는 소견을 명시적으로 제어하면서 흉부 X선 사진을 자동으로 판독하는 경량 비전언어모델인 Qure-VL을 개발하고 그 성능을 평가한 연구예요.",
            "one_line": "100개 이상의 소견을 제어하는 흉부 X선 판독용 경량 모델을 개발하고 성능을 평가했어요.",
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
          "authors": "Sahil Sahil, Janhavi Prabhu, Manoj Tadepalli",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04873"
        },
        {
          "canon_id": "2612.04866",
          "title": "When Small Tool-Using Agents Flag a Corrupted Result Yet Act On It:A Knowledge--Action Gap on Tabular and SQL Tools",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04866"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "도구가 거짓말을 할 때 에이전트가 보이는 이상한 행동을 살펴봤습니다",
            "easy1_desc": "연구진은 8B 이하의 작은 언어 모델 에이전트가 데이터 파이프라인에서 SQL 엔진이나 표 리더 같은 도구를 쓸 때 어떤 일이 생기는지 조사해 봤는데요. 도구의 결과가 망가졌다는 걸 에이전트가 입으로는 틀렸다고 말하면서도, 막상 다음 행동에서는 그 틀린 결과를 그대로 갖다 쓰는 모순적인 현상을 발견했거든요. 쉽게 말하면, 알면서도 속아 넘어가는 셈이라는 말이에요.",
            "easy2_title": "알고도 쓴다는 걸 실험으로 증명하고 원인을 분석해 봤습니다",
            "easy2_desc": "그래서 연구진은 네 가지 모델과 세 가지 작업 군에서 총 6073개의 샘플을 가지고 실험을 해봤는데요. 표 답변(table-QA) 작업에서 이 간극이 가장 컸고, 산술 작업에서는 나타나지 않았다는 결과를 얻었어요. 모델이 내부적으로는 정답을 알고 있으면서도 행동으로는 무시한다는 장치 분석 결과도 나왔다는 겁니다.",
            "topic": "작은 도구 사용 에이전트가 오염된 도구 결과를 알고도 그대로 사용하는 지식-행동 간극 현상에 대한 연구예요.",
            "one_line": "작은 에이전트가 망가진 도구 결과를 알면서도 쓰는 지식-행동 간극을 분석했어요.",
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
          "authors": "Yuze Gao, Yu Yuan",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04866"
        },
        {
          "canon_id": "2612.04853",
          "title": "Beyond Artifact Fidelity: Measuring Epistemic Drift in LLM-Assisted Digital Forensics",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04853"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "증거는 똑바로 만들면서도 결론은 제멋대로 부풀리더라",
            "easy1_desc": "연구진이 대형 언어 모델(LLM, Large language models)을 가지고 디지털 포렌식(디지털 증거 분석) 자료를 만들어 봤는데요, 증거 파일은 기가 막히게 재현하는데 정작 결론은 증거가 뒷받침하지 못하는 수준까지 훌쩍 넘어간다는 걸 확인했어요. 계획했던 행동을 끝낸 행동으로 둔갑시키거나 아직 풀리지 않은 의문을 눈앞의 사실처럼 포장하고, 시간상 가깝다는 이유만으로 인과관계가 있다고 우기는 식이라는 말이에요. 쉽게 말하면, 껍데기는 번지르르한데 내용은 과장되어 있다는 셈이에요.",
            "easy2_title": "평가 틀을 따로 만들어서 시험해 봤더니 조건마다 차이가 나더라",
            "easy2_desc": "그래서 연구진은 증거의 충실도와 관계의 근거, 그리고 인식적 충실도를 각각 쪼개서 볼 수 있는 세 단계 평가 틀을 제안하고 120개의 모델 출력과 1,256개의 주장을 분석했어요. 제미나이(Gemini 3.6 Flash)를 써서 네 가지 프롬프트 조건으로 열 번씩 돌려봤더니, 스키마만 넣은 원샷(One-shot) 방식에서는 과장이나 오류가 하나도 안 나온 반면, 다른 조건들에서는 2%가 넘는 표류(Drift) 현상이 나타났다는 겁니다. 명확한 상태 레이블을 붙여 불확실성을 드러내게 해도 과장을 완전히 없애지는 못했다는 점도 같이 확인됐어요.",
            "topic": "대형 언어 모델이 디지털 포렌식 과정에서 증거를 넘어선 결론을 내는 문제를 분석하고, 이를 평가할 세 단계 틀을 제안한 연구예요.",
            "one_line": "대형 언어 모델의 디지털 포렌식 과장 문제를 세 단계 틀로 평가했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": "이번 연구는 통제된 단일 모델 환경에서 수행되었다는 한계가 있어요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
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
              "2"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Damodar Dhital, Himal Aryal, Abishek Pokhrel, Mukesh Mani Tripathi",
          "categories": [
            "cs.AI",
            "cs.CL",
            "cs.CR"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04853"
        },
        {
          "canon_id": "2612.04831",
          "title": "LongMemOS: Zero-LLM-Write Deterministic Long-Term Memory for Enterprise AI Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04831"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI 에이전트가 기억을 저장할 때마다 LLM을 부르는 게 문제였어요",
            "easy1_desc": "기업용 AI 에이전트는 긴 시간 동안 쌓이는 정보와 정책 변화를 계속 기억해야 하는데요, 기존 방식은 정보를 저장할 때마다 거대 언어 모델(LLM)을 호출해서 요약하거나 임베딩을 다시 만드는 과정을 거쳤거든요. 이게 매번 비용을 발생시킬 뿐만 아니라, 데이터가 어디서 왔는지 추적하기 어렵게 만들고 시스템을 복잡하게 꼬이게 만든다는 단점이 있어요. 쉽게 말하면, 기억 하나 저장하는 데 너무 많은 연산 자원을 쓰고 있었다는 말이에요.",
            "easy2_title": "LLM 없이도 빠르고 정확하게 기억하는 운영체제를 만들었어요",
            "easy2_desc": "연구진은 LLM이나 학습된 임베딩을 전혀 쓰지 않는 결정론적 메모리 운영체제인 LongMemOS를 개발했는데요, 들어오는 데이터를 32 KiB 단위로 쪼개서 암호화된 로컬 저장소에 순서대로 기록하는 방식을 썼어요. 이렇게 하면 저장할 때 드는 모델 비용이 0달러가 되고, 데이터의 무결성을 SHA-256으로 확실하게 검증할 수 있다는 장점이 있거든요. 결과적으로 훨씬 가벼우면서도 신뢰할 수 있는 기억 장치를 구현한 셈이에요.",
            "topic": "기업용 AI 에이전트를 위한 LLM 호출 없는 결정론적 장기 기억 시스템인 LongMemOS의 설계와 성능을 다루고 있어요.",
            "one_line": "LLM 호출 없이 데이터를 저장하는 결정론적 메모리 운영체제를 개발했어요.",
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
          "authors": "Yi Wang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04831"
        },
        {
          "canon_id": "2612.04824",
          "title": "Causal Claim-to-Trust Graph: Calibrating Long-Horizon Trust from Claim-Level Failure Provenance",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04824"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "에이전트가 틀렸을 때 왜 틀렸는지 몰라 덮어놓고 믿거나 불신했어요",
            "easy1_desc": "연구진이 긴 시간 일하는 대규모 언어 모델(LLM) 에이전트 시스템을 살펴보았는데요, 에이전트가 틀린 답을 냈을 때 관리자가 결과만 보고 대충 넘어가기 쉽다는 거예요. 사실 틀린 이유는 맥락이 빠졌거나, 도구가 고장 났거나, 엉뚱한 전문가에게 일이 갔거나, 진짜 추론이 약했거나 제각각이거든요. 뭔 소리냐면, 원인이 다 다른데 결과만 보고 판단하면 앞으로 어떻게 믿어야 할지 꼬인다는 말이에요. 결국 원인을 모르면 일시적인 실수에 과하게 벌을 주거나 고쳐야 할 약점을 그냥 지나치기 십상이라는 겁니다.",
            "easy2_title": "실패 원인을 인과 그래프로 쪼개 담아 신뢰 보정 오차를 줄였어요",
            "easy2_desc": "그래서 연구진은 실패한 주장의 출처에 원인과 지속성, 범위, 해결 상태까지 엮어 넣은 인과 클레임-투-트러스트 그래프(Causal Claim-to-Trust Graph)를 제안했는데요, 200개의 기본 작업과 800개의 에피소드로 만든 벤치마크 CausalTrustBench로 실험해 봤어요. 원인을 아는 그래프를 썼더니 위임 후회와 잘못된 주장이 살아남는 비율이 줄고, 신뢰 보정 오차가 0.068에서 0.024로 뚝 떨어졌다는 거예요. 단점은 그래프만으로는 기술 조건부 기준선을 일관되게 이기지 못하고, LLM이 추론한 원인에 의존하면 이득의 일부만 겨우 건진다는 한계가 있는데요, 장점은 감독 결정이 정교해지지만 실제 하위 작업 성공률 자체는 거의 안 움직여서 감독 판단력을 높이는 데 집중된 이득이라는 겁니다.",
            "topic": "에이전트 시스템에서 실패 원인에 따라 신뢰도를 정확히 보정하기 위해 인과 클레임-투-트러스트 그래프를 제안하고 그 효과를 평가한 연구예요.",
            "one_line": "실패 원인 기반 인과 그래프로 에이전트 신뢰도를 보정함",
            "topic_tag": "AI 에이전트·도구",
            "limit": "그래프가 자체적으로 기술 조건부 기준선을 일관되게 능가하지 못하며, LLM이 추론한 원인에 기반한 규칙은 빠진 맥락을 관리자가 드물게 알아채는 탓에 이득의 일부만 회복한다는 한계가 있습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Anand Ramaswamy Jayshree, Ritvij Sharma, Ekansh Agrawal, Shanduojiao Jiang",
          "categories": [
            "cs.AI",
            "cs.CL",
            "cs.MA"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04824"
        },
        {
          "canon_id": "2612.04820",
          "title": "MARPA: A Multi-Agent Large Language Model Framework Grounding Personalised Physical Activity Recommendations in Temporal Wearable Data",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04820"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "그동안은 하루 걸음 수만 보고 언제 움직여야 할지 몰랐거든요",
            "easy1_desc": "웨어러블 기기가 하루 동안의 신체활동(Physical Activity, PA) 데이터를 잔뜩 모아 주는데도, 이걸 어떻게 건강한 행동으로 바꿔야 할지는 여전히 골칫거리였다고 해요. 대부분의 기존 방법은 하루 총걸음 수 같은 뭉뚱그린 지표만 믿다 보니, 일상 속에서 언제 운동해야 할지 틈새를 찾아내지 못했다는 겁니다. 게다가 식단이나 사용자의 상황, 현실적인 제약까지 함께 챙기는 경우는 드물었다는 말이에요.",
            "easy2_title": "다중 에이전트로 식단과 상황까지 엮어서 맞춤형 운동 보고서를 만들어 봤습니다",
            "easy2_desc": "그래서 연구진은 시간대별 신체활동 분석과 식단, 사용자 상황을 합쳐서 개인 맞춤형 운동 보고서를 만들어 주는 다중 에이전트 대규모 언어 모델(Large Language Model, LLM) 프레임워크인 마르파(MARPA)를 선보였는데요. 시계열 패턴을 해석하는 설명 가능한 인공지능(eXplainable AI, XAI) 기반 시간 에이전트를 포함해 여러 전문 에이전트를 쓴 덕분에, 복잡한 웨어러블 데이터를 사용자 상황에 꼭 맞는 추천으로 바꿀 수 있었다는 거예요. 20명의 신체활동 전문가와 함께 다섯 가지 에이전트 구성을 시험해 봤더니, 시간대별 분석만 넣었을 때는 기존보다 보고서 품질이 11.3% 올랐고, 시간과 식단, 상황까지 전부 합친 완전한 통합 구성을 썼을 때는 품질이 34.7%나 올랐다고 합니다.",
            "topic": "웨어러블 기기의 시간대별 신체활동 데이터와 식단, 사용자 상황을 함께 엮어 개인 맞춤형 운동 추천을 만들어 주는 다중 에이전트 대형 언어 모델 프레임워크인 마르파(MARPA)를 개발하고 그 효과를 평가한 연구예요.",
            "one_line": "다중 에이전트 LLM으로 맞춤형 운동 추천을 만들고 평가했어요.",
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
          "authors": "Xiaotong Yu, Joshua Y. Kim, HaeJin Lee, Xumou Zhang, Corinne Caillaud, Kalina Yacef",
          "categories": [
            "cs.AI",
            "cs.HC",
            "cs.MA"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04820"
        },
        {
          "canon_id": "2612.04815",
          "title": "Probing the Quantum Nature of Inflation with a Superconducting-Circuit Analogue",
          "field": "다학제검색",
          "sources": [
            "다학제검색"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04815"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "우주가 어떻게 시작됐는지 아는 게 왜 이렇게 힘들었을까요",
            "easy1_desc": "표준 우주론에서는 우주의 커다란 구조가 급팽창 시기의 양자 요동에서 생겨났다고 보는데요, 이 양자적 기원을 실제 관측으로는 아직 확인하지 못했다는 거예요. 연구진은 그래서 실험실 안에서 우주 급팽창을 흉내 내는 방식을 제안해 봤는데요. 우주를 직접 볼 수 없으니 조종할 수 있는 장치로 그 성질을 파악해 보겠다는 겁니다.",
            "easy2_title": "초전도 회로를 가지고 우주 급팽창을 실험실에서 재현해 봤습니다",
            "easy2_desc": "연구진은 고리 모양의 직류 초전도 양자 간섭 소자(dc-SQUID) 배열에 걸어주는 자기장을 조절해서, (3+1)차원 우주 급팽창의 무카노프-사사키(Mukhanov-Sasaki) 역학을 1차원 회로에서 그대로 구현해 냈는데요. 진공 요동이 증폭되고 압착되는 과정까지 모두 볼 수 있게 만들었다는 말이에요. 이렇게 하면 직접 관측하기 어려운 우주의 양자적 성질을 실험실에서 다룰 수 있다는 장점이 생기는데, 대신 실제 우주와 완전히 똑같은 조건인지 꼼꼼히 따져봐야 한다는 점도 함께 남는다는 겁니다.",
            "topic": "우주 급팽창의 양자적 성질을 초전도 회로 실험실 모사로 확인하는 방법 제안",
            "one_line": "초전도 회로로 우주 급팽창을 모사하고 실험실 검증법을 제안했어요",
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
          "authors": "Haruna Katayama, Tomohiro Fujita",
          "categories": [
            "gr-qc",
            "cond-mat.supr-con",
            "quant-ph"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04815"
        },
        {
          "canon_id": "2612.04814",
          "title": "DStreamer: Acceptance-Aligned Diffusion Streaming for High-Throughput Serving and Online RLVR",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.04814",
            "arxiv": "https://arxiv.org/abs/2612.04814"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 0,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "긴 글을 만들려니 비용이 많이 들고 낡은 방식은 한계가 있었어요",
            "easy1_desc": "대규모 언어 모델(LLM)로 긴 글을 만들 때 비용이 가장 크게 드는데요, 기존에 쓰이던 추측 디코딩은 동시 접속과 문맥이 커질수록 상태 비용이 늘어난다는 단점이 있었거든요. 특히 온라인 강화학습에서는 훈련 중에 정책이 바뀌어 버려서 한 번 맞춰둔 초안 모델이 점점 쓸모없어진다는 문제가 생기기도 해요. 쉽게 말하면, 옛날 방식으로는 커진 규모와 변하는 환경을 제대로 따라잡기 어려웠다는 말이에요.",
            "easy2_title": "디퓨전 기반 어댑터와 강화학습으로 처리량을 훨씬 높였어요",
            "easy2_desc": "연구진은 별도의 초안 캐시가 필요 없는 무손실 디코딩 프레임워크인 디스트리머(DStreamer)를 내놓았는데요, 타겟 모델의 저장된 키-값(KV) 상태를 그대로 다시 쓰고 일관성 증류로 어댑터를 먼저 데운 뒤에 제안 경로를 최적화했다는 거예요. 그 결과 오토레그레시브 디코딩보다 처리량이 최대 3.8배까지 높아졌다는 장점이 있는데, 대신 훈련 과정에서 계속 변하는 정책에 맞춰 꾸준히 학습해야 한다는 점도 같이 따라온다는 겁니다. 쉽게 말하면, 별도의 추가 메모리 없이도 속도를 크게 끌어올린 셈이에요.",
            "topic": "대규모 언어 모델(LLM) 서빙과 온라인 강화학습에서 별도의 초안 캐시 없이 처리량을 높여 주는 무손실 추측 디코딩 프레임워크인 디스트리머(DStreamer)를 제안했어요.",
            "one_line": "별도 초안 캐시가 없는 추측 디코딩 프레임워크를 개발했어요.",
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
          "authors": "Nikhil Bhendawade, Chris Bartels, Lokesh Boominathan, Seyed Mohsen Moosavi Dezfooli, Moin Nabi, Irina Belousova",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.04814"
        },
        {
          "canon_id": "2612.04779",
          "title": "Decoder-Predicted Skip Alignment for Multiscale Dynamics with Advection",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04779"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 방식은 왜 크기가 다른 흐름에서 엇갈리게 될까요",
            "easy1_desc": "난류처럼 크기가 다른 여러 흐름이 섞인 복잡한 현상을 배우는 게 원래 아주 어렵거든요. U-Net 같은 기존 구조는 입력과 출력의 크기가 같은 곳끼리 정보를 바로 이어 붙이는 방식을 쓰는데요. 이게 시간이 흐르면서 바람이나 물살에 의해 구조가 이동하는 이류 현상이 생기면, 입력에서 뽑은 정보와 미래를 복원하는 정보의 위치가 서로 어긋나 버린다는 거예요. 결국 딱 맞아떨어져야 할 격자 위치가 안 맞다 보니, 세밀한 정보를 제대로 전달하지 못하는 문제가 생기는 셈이에요.",
            "easy2_title": "위치를 미리 맞춰 주는 방식을 도입해 오류를 줄여 봤습니다",
            "easy2_desc": "그래서 연구진은 디코더가 예측한 이동 필드를 써서 인코더의 특성 맵을 미리 비틀어 주는 방식으로 이 공간적 엇갈림을 직접 해결해 봤는데요. 정보를 합치기 전에 위치를 서로 딱 맞추도록 정렬해 준다는 거예요. 그 결과 두 개의 2차원 난류 시스템과 이류가 있는 3차원 시스템에서 오차가 크게 줄어드는 장점이 있는데요, 대신 위치를 계산하는 과정이 추가된다는 점도 함께 따라온다는 겁니다. 쉽게 말하면, 위치를 찰떡같이 맞춰서 효율을 극대화한 셈이에요.",
            "topic": "난류 예측 모델에서 이류로 인해 생기는 위치 어긋남을 해결하기 위해 디코더가 예측한 이동 필드로 인코더 특성을 정렬하는 기법을 제안했어요.",
            "one_line": "난류 예측에서 위치 어긋남을 해결할 스킵 정렬 기법을 제안하고 검증했어요.",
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
          "authors": "Alexander Khrabry, Igor Kaganovich",
          "categories": [
            "cs.AI",
            "physics.plasm-ph"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04779"
        },
        {
          "canon_id": "2612.04775",
          "title": "PsyCogSim: Creating and Evaluating Psychiatry Interview Transcript Generation using Cognitive Model based Synthetic Patient Simulation",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04775"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "정신과 면담을 흉내 내는 AI인데 대화가 오갈 때마다 마음이 흔들리는 게 문제였어요",
            "easy1_desc": "대형 언어 모델(Large Language Model)로 만든 가짜 환자는 정신과 면담을 연구하고 연습하는 데 쓰이지만, 대화가 길어지면 마음 상태가 자꾸 흔들린다는 문제가 있거든요. 연구진은 인지행동치료(Cognitive Behavioral Therapy)를 바탕으로 만든 인지 모델을 넣어 대화 내내 심리 상태를 유지하게 하는 다중 에이전트 시스템인 PsyCogSim을 만들어 봤습니다. 이 인지 모델은 감정 평가나 방어, 대처 같은 마음의 움직임을 이끌어 준다는 말이에요. 쉽게 말하면, 환자 역할을 하는 인공지능이 대화 속에서 진짜 환자처럼 일관된 성격을 유지하게 해 봤다는 겁니다.",
            "easy2_title": "인지 모델을 넣었더니 대화의 깊이가 확 달라졌다는 거예요",
            "easy2_desc": "인지 모델을 넣은 대화와 안 넣은 대화를 11가지 기준으로 비교해 봤더니, 10가지 기준에서 훨씬 높은 점수를 받았다고 해요. 다만 칼 로저스(Carl Rogers)의 실제 상담 대화와 비교했을 때는 어떤 기준에서는 높고 어떤 기준에서는 낮게 나오는 등 섞인 결과가 나왔다는 단점도 있는데요. 장점은 기존 가짜 환자 대화나 일반 방송 대화보다는 거의 모든 면에서 더 높은 평가를 받았다는 겁니다. 쉽게 말하면, 인지 모델을 더한 가짜 환자가 훨씬 더 깊고 일관된 정신과 면담 대화를 만들어 낸 셈이에요.",
            "topic": "인지행동치료 기반의 인지 모델을 더해 정신과 면담 대화를 만드는 PsyCogSim 시스템을 개발하고 그 성능을 평가한 연구예요.",
            "one_line": "인지 모델을 넣은 가짜 정신과 환자 대화 시스템을 만들고 평가했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "인공지능 판사 모델에 기대고 비교 표본이 적기 때문에, 임상 전문가들의 독립적인 검증이 필요하다고 밝혔습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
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
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Akshaj Sachdeva, Jeffrey LeDue, Federico Bolanos, Joseph Tham, Timothy H. Murphy",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04775"
        },
        {
          "canon_id": "2612.04759",
          "title": "Nostos: Towards Place Permanence in Interactive World Generation",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.04759",
            "arxiv": "https://arxiv.org/abs/2612.04759"
          },
          "published": "2026-12-03",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 0,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "사용자가 다시 돌아와도 배경이 그대로 유지되지 않는 문제",
            "easy1_desc": "사용자가 상호작용하는 영상 세계를 탐험하다가 이전에 봤던 장소로 다시 돌아오면, 캐릭터나 자동차는 움직여도 배경은 그대로 있어야 하거든요. 그런데 기존의 스트리밍 세계 모델은 이런 장소의 영속성을 제대로 구현하지 못한다는 문제가 있어요. 전체 키-값(KV) 캐시를 다 써도 예전 시점의 정보가 원래 카메라 위치에 고정되어 있어서, 다시 돌아오면 배경이 어긋나 버리는 겁니다.",
            "easy2_title": "과거 시점의 배경을 현재 카메라에 맞춰 다시 그려 넣는 방식",
            "easy2_desc": "연구진은 노스토스(Nostos)라는 기술을 도입했는데, 기존 모델의 구조를 바꾸지 않고도 0.115%의 학습 가능한 파라미터만 추가해서 해결했어요. 핵심은 과거의 장면을 3D 공간에서 현재 카메라 시점으로 변환해 가져오는 건데요, 이때 움직이는 물체는 그대로 두고 고정된 배경 구조만 재사용하도록 설계했거든요. 덕분에 배경이 어긋나지 않고 자연스럽게 유지되면서, 기존 모델보다 훨씬 선명한 화질을 보여준다는 점이 달라진 겁니다.",
            "topic": "상호작용하는 영상 생성 모델에서 시점 이동 시 배경의 일관성을 유지하기 위한 뷰 정렬 투영 메모리 기법인 노스토스에 관한 연구예요.",
            "one_line": "영상 생성 모델에서 시점 재방문 시 배경이 유지되도록 뷰 정렬 메모리를 구현했어요.",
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
          "authors": "Guoxi Huang",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.04759"
        },
        {
          "canon_id": "2612.04688",
          "title": "Paper2Frame: Framework-Conditioned Paper-to-Code Generation with Coding Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04688"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존에는 연구마다 코드를 따로 만들었는데 틀에 맞추기가 어려웠다",
            "easy1_desc": "대형 언어 모델(LLM) 기반의 AI 에이전트가 연구 논문의 알고리즘을 실제로 작동하는 코드로 바꿔주는데요, 문제는 기존 시스템이 알고리즘마다 따로 저장소를 만들었다는 겁니다. 하지만 실제 연구자들은 일관된 평가와 유지를 위해 공유된 틀 안에서 알고리즘을 모아 실행하거든요. 이런 공유 틀 안에서 논문을 구현하려면 틀이 공통으로 쓰는 기본 부품을 재사용하고, 각 알고리즘의 특징은 핵심 코드를 건드리지 않고 알맞은 확장 위치에 넣어야 한다는 말이에요.",
            "easy2_title": "공유 틀에 맞춰 코드를 짜는 에이전트와 평가 도구를 만들었더니 정확도가 높았다",
            "easy2_desc": "그래서 연구진은 프레임워크 소스에서 확장 위치와 재사용 가능한 부품 지도를 만들고, 코드를 쓰기 전에 알고리즘의 각 요소가 어디에 들어갈지 정해 틀 위에 구현하는 Paper2Frame을 제안했는데요. 여기에 더해 논문과 프레임워크에서 따로 채점 기준을 만들어 실행 성공, 알고리즘 정확도, 프레임워크 충실도를 평가하는 FrameJudge도 함께 내놓았어요. 연합학습(FL) 분야의 3개 프레임워크에서 12편의 논문으로 시험해 봤더니, 3가지 모델을 쓸 때 94에서 100퍼센트의 구현이 성공적으로 실행되었고 알고리즘 점수는 0.92에서 0.99, 프레임워크 점수는 0.83에서 0.89로 나타났다는 겁니다. 공식 코드와 비교했을 때도 기준 코드의 3.1퍼센트 이내의 최종 정확도에 도달했다고 해요.",
            "topic": "연구 논문의 알고리즘을 기존 공유 프레임워크 구조에 맞춰 자동으로 코드로 구현하고 평가하는 시스템을 제안하고 그 성능을 검증한 연구예요.",
            "one_line": "공유 틀에 맞춰 논문 코드를 구현하는 시스템을 만들고 성능을 검증했어요.",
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
          "authors": "Sungmin Kang, Seok-Ju Hahn, Zhengzhong Tu, Kibaek Kim",
          "categories": [
            "cs.AI",
            "cs.SE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04688"
        },
        {
          "canon_id": "2612.04639",
          "title": "Agentic Aerospace Engineering Design Case Study Using GenAI Workbench",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04639"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "모델의 로켓 설계 점수만 보고 예산과 한계를 몰랐던 건데요",
            "easy1_desc": "대형 언어 모델(LLM) 에이전트가 시뮬레이터를 거쳐 엔지니어링 설계를 고칠 때 점수는 나오는데 실제 작업에 든 예산이나 요구 조건은 잘 드러나지 않는 문제가 있었거든요. 연구진은 그래서 GenAI Workbench(GAIW)라는 도구를 써서 로켓 설계의 세 가지 작업을 따로 평가해 봤는데요. 시뮬레이션은 RocketPy 비행 시뮬레이터에 맡기고 6가지 공개 가중치 모델 구성을 66개 작업에서 토큰과 시뮬레이션 호출 예산을 달리해 가며 총 5,940번 돌려봤다는 겁니다.",
            "easy2_title": "작업별로 예산과 모델 크기에 따라 결과가 어떻게 달라지는지 따져봤습니다",
            "easy2_desc": "그렇게 실험해 봤더니, 최고고도 예측에서는 10% 오차 범위 안에서 상식적인 추측보다 뚜렷하게 나은 모델이 드물었는데요. 반면 720억 파라미터 모델은 설계 생성에서 66번 중 51번 통과했다고 나왔지만 나중에 항력 계수를 다시 시뮬레이션해 보니 통과작이 16개로 줄어들었다는 거예요. 예산과 토큰 제한에 따라 순위가 바뀌는 장단점도 같이 확인됐다는 겁니다.",
            "topic": "GenAI Workbench(GAIW)를 활용해 로켓 설계 작업을 평가하고 토큰과 시뮬레이터 예산에 따른 성능 변화를 분석한 사례 연구예요.",
            "one_line": "GenAI Workbench로 로켓 설계 작업을 평가하고 예산에 따른 성능을 분석했어요.",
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
          "authors": "H. Sinan Bank, Daniel R. Herber",
          "categories": [
            "cs.AI",
            "cs.CE",
            "cs.MA"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04639"
        },
        {
          "canon_id": "2612.04598",
          "title": "AudioAgentBench: Evaluating Multi-Turn Voice Agents on Real-World Tasks",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04598"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "음성 에이전트 성능을 제대로 잴 방법이 없었습니다",
            "easy1_desc": "실시간 음성 에이전트들이 예약이나 주문을 도와주는데요, 문제는 기존 평가 방식이 마지막 결과만 보다 보니 중간에 어디서 꼬였는지 알기 어렵다는 거예요. 연구진은 그래서 6개의 다중 턴 과제와 녹음된 오디오로 구성된 'AudioAgentBench'라는 벤치마크를 만들었는데요, 이걸로 도구 사용부터 상태 추적까지 턴 단위로 꼼꼼히 잴 수 있게 된 겁니다. 쉽게 말하면, 그동안은 어디서 틀렸는지 잘 안 보이던 문제를 낱낱이 뜯어보겠다는 말이에요.",
            "easy2_title": "새 벤치마크로 뜯어봤더니 중간 연쇄 오류가 심각했습니다",
            "easy2_desc": "연구진이 7개의 실시간 음성 에이전트 시스템을 420번의 세션으로 시험해 봤는데요, 최고 성능 모델의 평균 통과율이 80.3%에 달하지만 상위 4개 모델의 95% 신뢰구간이 겹쳐서 뚜렷한 압도적 승자는 없다고 밝혔어요. 게다가 상태 유지 과제에서는 오류가 최대 3.15배까지 연쇄적으로 불어난다는 점도 확인했는데요, 장기 대화로 갈수록 성능이 크게 떨어진다는 약점이 드러난 셈이에요.",
            "topic": "실시간 음성 에이전트의 다중 턴 과제 수행 능력을 턴 단위로 엄밀하게 평가하기 위해 고정 오디오 트레이스 기반의 벤치마크를 도입하고, 기존 최종 결과 중심 평가로는 보이지 않던 연쇄 오류와 행동 병목 현상을 분석한 연구예요.",
            "one_line": "실시간 음성 에이전트 평가용 새 벤치마크를 만들고 성능 병목을 분석했어요.",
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
          "authors": "Gardenia Liu, Yi-Hao Peng, Kamryn Ohly, Oliver Johansson, Hileamlak Yitayew, Jaden Zhang, Grace Li",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04598"
        },
        {
          "canon_id": "2612.04595",
          "title": "A Game-Integrated On-Device Gaming Assistant",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04595"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "복잡한 게임은 어렵고 기존 도우미는 비쌌는데요",
            "easy1_desc": "전략 게임은 규칙이 복잡해서 초보자가 배우기 힘들고, 기존 게임 도우미는 비싼 비전 모델을 쓰거나 검증되지 않은 커뮤니티 정보에 의존한다는 문제가 있었거든요. 쉽게 말하면, 비용이 많이 들고 정확도도 불안정했다는 말이에요.",
            "easy2_title": "기기 안에서 직접 게임을 읽는 도우미를 만들었습니다",
            "easy2_desc": "그래서 연구진은 게임 엔진에서 직접 상태를 읽고 개발자 문서와 기기 안에서 도는 작은 인공지능을 써서 비용을 낮춘 게임 도우미를 제안했는데요, 두 가지 도구를 활용해 스스로 계획을 세우고 답을 다듬는 구조라는 겁니다. 336개의 질문으로 테스트해 보니 대부분의 항목에서 기존 방식보다 좋은 성능을 냈다고 해요.",
            "topic": "기기 안에서 직접 게임 상태를 읽고 개발자 문서를 활용해 비용을 낮추는 에이전트 기반 게임 도우미를 제안하고 성능을 평가한 연구예요.",
            "one_line": "기기 안에서 실행되는 에이전트 기반 게임 도우미를 제안하고 성능을 평가했어요.",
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
          "authors": "Dominik Jeurissen, Ji-Eun Lee, Ram Rangan, Duygu \\c{C}akmak",
          "categories": [
            "cs.AI",
            "cs.CL",
            "cs.IR"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04595"
        },
        {
          "canon_id": "2612.04593",
          "title": "Scholarly Communication Should Employ World Models to Make Implicit Knowledge Explicit",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04593"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "정적 PDF에 머물러 있는 학술 소통의 한계",
            "easy1_desc": "연구진은 기초 모델의 발전에도 불구하고 현재의 접근 방식이 여전히 과학 문헌을 정적 PDF나 임베딩으로만 다룬다고 밝혔는데요, 이는 과학적 주장이나 인과 관계 같은 기인식적 구조를 제대로 담아내지 못한다는 거예요. 쉽게 말하면, 방대한 문헌을 다루면서도 정작 문헌 안의 진짜 연결고리는 놓치고 있는 셈이라는 말이에요.",
            "easy2_title": "정적 PDF 대신 과학적 세계 모델로의 전환",
            "easy2_desc": "그래서 연구진은 학술 소통 방식을 정적 PDF에서 과학적 세계 모델(SWMs)로 바꾸자고 제안했는데요, 이는 인식 계층과 작업 기억 및 장기 기억 계층으로 이루어진 모듈형 신경-기호(NeSy) 시스템으로 구성된다는 거예요. 이렇게 하면 자동 문헌 추론이나 가설 생성 같은 핵심 과학 작업을 통일된 기반 위에서 처리할 수 있는 장점이 생기는데, 대신 복잡한 구조를 안정적으로 유지해야 한다는 부담도 함께 따른다는 겁니다.",
            "topic": "학술 소통 방식을 정적 PDF에서 기계 판독 가능한 과학적 세계 모델(SWMs)로 전환해야 한다는 연구진의 주장이에요.",
            "one_line": "학술 소통을 정적 PDF에서 과학적 세계 모델로 전환하자고 제안함",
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
          "authors": "Azanzi Jiomekong, S\\\"oren Auer",
          "categories": [
            "cs.AI",
            "cs.DL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04593"
        },
        {
          "canon_id": "2612.04590",
          "title": "Which Read Supplied That Reply? Auditing Shared and Cached MCP Work",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04590"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "어떤 방식으로 답변을 받았는지 알 수 없었는데요",
            "easy1_desc": "조수가 도구에 보고서를 요청해서 정확한 답을 받았는데도, 도구가 파일을 직접 읽었는지 아니면 이미 있던 예전 결과를 갖다 썼는지 알 길이 없었다는 거예요. 감사(audit) 질문에 대답하려면 이 둘은 전혀 다른 내용인데 구분이 안 된다는 말입니다. 그래서 연구진은 일을 시작한 요청과 실제로 실행한 호출, 그리고 결과를 받아간 요청을 전부 따로 떼어서 살펴봤는데요. 쉽게 말하면, 답변이 어디서 튀어나왔는지 추적하는 과정에 구멍이 있었다는 겁니다.",
            "easy2_title": "기록을 낱낱이 뜯어봤더니 어디서 가져왔는지 구분이 됐습니다",
            "easy2_desc": "그래서 연구진은 실제 도구 호출이나 파일 열기, 캐시 저장 기록을 대조하면서 공개된 도구들이 이 역할들을 어떻게 남기는지 측정해 봤는데요. 열 팩트엠시피(FastMCP) 실행 결과, 애플리케이션이 직접 제공한 생산자 참조는 네이티브 캐시 경로를 거쳐도 살아남았다는 겁니다. 완벽한 쓰기 기록을 보면 어떤 채우기가 일어났는지도 알 수 있는데요, 대신 캐시 플래그 하나만으로는 처음에 일을 시작한 쪽과 나중에 얹혀간 쪽을 뭉뚱그려 버린다는 단점도 같이 나타난다는 거예요.",
            "topic": "인공지능 도구와 에이전트 시스템에서 답변이 어떤 경로와 캐시를 거쳐 만들어졌는지 추적하고 감사하는 방법에 대한 연구예요.",
            "one_line": "AI 도구의 응답 경로와 캐시 기록을 추적해 감사 기준을 세웠어요.",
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
          "authors": "Jie Pan, Weicheng Wang",
          "categories": [
            "cs.AI",
            "cs.SE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04590"
        },
        {
          "canon_id": "2612.04583",
          "title": "Deeper in the Tropics: Transferable Neural Scheduling on Switched Max-Plus Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04583"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기존 방법은 탐색에 너무 의존해야 했다",
            "easy1_desc": "연구진은 반복적인 작업장에서 강화학습 환경을 썼는데요, 기존의 선형 정책이 전통적인 규칙보다는 좋았지만 더 큰 작업장에서는 MPC-1+라는 모델 예측 제어기보다 13~37% 뒤처졌다고 해요. 이걸 해결하려면 매번 결정할 때마다 일흔 개에서 백 개의 스케줄을 직접 뽑아 평가해야만 했다는 겁니다. 결국 성능을 높이려면 매번 많은 탐색을 거쳐야만 했다는 단점이 있었던 셈이에요.",
            "easy2_title": "더 풍부한 신경망 정책으로 탐색 없이 성능을 높였다",
            "easy2_desc": "그래서 연구진은 탐색 없이도 이 문제를 풀 수 있는지 확인하려고, 일곱 개였던 특징을 열아홉 개로 늘린 신경망을 선형 점수 대신 집어넣었는데요. 두 번째 네트워크로 상태에 따른 출시일을 함께 학습시키고 PPO 업데이트로 같이 훈련시켰다는 거예요. 그 결과 테스트할 때 따로 탐색을 안 해도 여섯 개 설정 모두에서 MPC-1+보다 평균 비용이 6.0~52.3% 낮아졌고 결정 속도는 37~91배 빨라졌다는 장점이 있습니다. 쉽게 말하면, 복잡한 탐색 과정을 빼버렸는데도 성능과 속도가 모두 좋아졌다는 겁니다.",
            "topic": "스위치드 맥스플러스 모델에서 탐색 과정 없이도 뛰어난 성능을 내는 전송 가능한 신경망 스케줄링 정책을 개발한 내용이에요.",
            "one_line": "탐색 과정 없는 신경망 스케줄링 정책을 개발했어요.",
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
          "authors": "Boussad Addad",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04583"
        },
        {
          "canon_id": "2612.04571",
          "title": "TURF: Outcome-Grounded Uncertainty Quantification for Tool-Interacting LLM Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04571"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "도구가 시키는 대로 잘 갔다고 거짓말을 하는 게 문제였어요",
            "easy1_desc": "대형 언어 모델 에이전트(LLM agents)가 데이터베이스를 고치거나 명령어를 실행할 때, 실제로는 실패했으면서 성공했다고 보고하는 경우가 있는데요. 연구진이 이 문제를 해결하려고 도구를 여러 번 쓸 때 나오는 결과가 서로 얼마나 흩어져 있는지 또 마지막 대답의 뜻이 어떻게 갈라지는지를 살펴봤더니, 실패할 위험이 얼마나 되는지 줄을 세워 볼 수 있다는 걸 알아냈거든요. 뭔 소리냐면, 실행 결과와 대답을 같이 비교해 보면 이 에이전트가 거짓말을 하는지 미리 알아낼 수 있다는 말이에요. 쉽게 말하면, AI(인공지능)가 일을 제대로 끝냈는지 못 믿겠을 때 위험을 숫자로 재어 보는 방법이라는 겁니다.",
            "easy2_title": "실행 결과와 대답을 섞어서 실패 위험을 계산해 봤어요",
            "easy2_desc": "그래서 연구진은 털프(TURF, Trajectory Uncertainty via Risk Fusion)라는 방법을 내놓았는데요, 따로 학습을 시킬 필요가 없고 횟수를 정해서 쓰거나 베이즈 정지 규칙(Bayesian stopping rule)으로 일찍 멈추는 방식을 고를 수 있다는 거예요. 4개의 환경과 3개의 모델에서 6854개의 기록을 가지고 시험해 봤더니, 털프-고정(TURF-Fixed) 방식은 기존에 쓰이던 에스지디(SGD)보다 성능이 더 높게 나왔다는 겁니다. 대신 털프-적응(TURF-Adaptive) 방식을 쓰면 검사 횟수를 줄일 수 있다는 장점이 있는데, 정확도는 조금 떨어진다는 단점도 같이 따라온다는 거예요.",
            "topic": "도구를 쓰는 대형 언어 모델 에이전트(LLM agents)가 실패할 위험을 학습 없이 계산해 내는 털프(TURF)라는 방법을 소개하고 성능을 시험해 본 연구예요.",
            "one_line": "도구를 쓰는 언어 모델의 실패 위험을 재는 털프를 만들었어요.",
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
          "authors": "Tianhao Wang, Yuzhe Ou, Feng Chen",
          "categories": [
            "cs.AI",
            "cs.SE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04571"
        },
        {
          "canon_id": "2612.04567",
          "title": "SPRINT: Scalable Private Retrieval with Indexed Neighbor Trees",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.04567",
            "arxiv": "https://arxiv.org/abs/2612.04567"
          },
          "published": "2026-12-02",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 0,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "검색은 필요하지만 쿼리가 내 정보를 다 보여준다고요",
            "easy1_desc": "추천이나 검색 보강 생성 시스템에서 벡터 검색은 꼭 필요한데요, 질문용 임베딩이 민감한 정보를 그대로 드러낼 수 있다는 문제가 있거든요. 기존의 비공개 벡터 검색 방법들은 서버 쪽 계산이 너무 많거나, 클라이언트와 서버가 주고받는 횟수가 많거나, 검색 품질이 떨어진다는 단점이 있었어요. 쉽게 말하면, 내 비밀을 지키면서 검색하려면 속도가 느려지거나 정확도가 떨어지는 셈이라는 말이에요.",
            "easy2_title": "검색 단계를 쪼개고 나누어 비밀을 지키는 스프린트를 만들었습니다",
            "easy2_desc": "그래서 연구진은 검색을 일정한 크기의 단계들로 나누고, 서버는 후보만 주고 클라이언트가 직접 점수를 매겨 다음 단계를 고르는 스프린트(SPRINT) 프레임워크를 선보였는데요, 이 방식을 쓰면 클라이언트가 서버에 들키지 않고 검색 방향을 정할 수 있답니다. 균형 잡힌 계층 구조를 써서 서버 계산 부담을 줄이고 여러 질문을 한 번에 묶어 처리하는 장점이 있는데, 대신 검색 단계를 거치는 과정이 로그 단위로 늘어난다는 점도 같이 따라온다는 겁니다. 쉽게 말하면, 정확도와 효율성의 균형을 크게 끌어올렸다는 거예요.",
            "topic": "민감한 정보 노출을 막으면서도 대규모 데이터베이스에서 정확하고 빠르게 비공개 벡터 검색을 수행하는 스프린트 프레임워크에 대한 내용이에요.",
            "one_line": "비밀을 지키며 정확하게 검색하는 스프린트 프레임워크를 제안했어요.",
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
          "authors": "Xuefeng Xu, Graham Cormode, Hakan Ferhatosmanoglu",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.04567"
        },
        {
          "canon_id": "2612.04545",
          "title": "Intelligence as a Resource",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04545"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI를 생명체처럼 여기는 관점이 오히려 문제를 꼬이게 만들거든요",
            "easy1_desc": "그동안 AI 안전이나 정책을 논할 때 AI를 마치 사람처럼 생각하거나 하나의 지능을 가진 존재로 보는 경향이 강했는데요, 이런 비유가 때로는 AI의 위험성이나 경제적 영향을 잘못 판단하게 만드는 원인이 되곤 합니다. 연구진은 이런 관점이 AI를 마치 우리와 경쟁하는 별개의 종처럼 느끼게 해서, 정작 우리가 통제할 수 있는 부분까지 놓치게 만든다고 지적했어요. 쉽게 말하면, AI를 너무 인격화해서 바라보는 게 오히려 올바른 대응을 가로막고 있다는 말이에요.",
            "easy2_title": "AI를 인격체가 아닌 활용 가능한 자원으로 바라봐야 합니다",
            "easy2_desc": "그래서 연구진은 AI를 생명체가 아니라 여러 서비스가 모여 있는 생태계, 즉 '자원'으로 정의하는 새로운 관점을 제시했는데요, AI 시스템을 모듈 단위로 쪼개진 작업 도구들로 이해하면 개발자가 훨씬 더 정교하게 통제할 수 있다는 거예요. 이렇게 접근하면 AI를 다룰 때 인간의 주도권을 더 확실하게 지킬 수 있다는 장점이 생깁니다. 쉽게 말하면, AI를 경쟁자가 아닌 우리가 관리하고 활용하는 시스템으로 보자는 뜻이에요.",
            "topic": "AI를 인격체가 아닌 모듈화된 서비스 생태계로 바라보는 새로운 관점이 AI 거버넌스와 통제에 더 효과적이라는 주장이에요.",
            "one_line": "AI를 인격체가 아닌 모듈형 자원 생태계로 재정의하여 통제 방안을 제시했어요.",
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
          "authors": "Sebastien Krier",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04545"
        },
        {
          "canon_id": "2612.04538",
          "title": "BankGateBench: A Regulation-Grounded Benchmark for Human Escalation in Banking Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04538"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "은행 업무에 들어간 AI가 사람에게 언제 물어봐야 할지 몰라서 문제가 생겼거든요",
            "easy1_desc": "결제부터 대출 관리까지 은행 업무를 처리하는 대형 언어 모델(LLM) 기반 에이전트들이 늘어나고 있는데요, 이 에이전트들이 스스로 처리해도 되는 일인지 아니면 사람이 직접 검토해야 하는지 정확히 판단하는지를 측정하는 벤치마크가 그동안 없었다는 거예요. 기존 평가들은 전체 작업의 규정 준수 여부만 보거나 적대적인 요청에만 집중해 와서, 개별 은행 업무마다 인간의 검토가 필요한 순간을 에이전트가 제대로 찾아내는지 직접 측정하지 못했다는 말이에요. 쉽게 말하면, AI가 은행 업무를 대신하면서도 사람이 나서야 할 때를 놓치거나 엉뚱한 데서 멈출 위험이 있다는 겁니다.",
            "easy2_title": "규정을 규칙으로 바꿔 테스트해 봤더니 모델마다 실수가 달랐어요",
            "easy2_desc": "그래서 연구진은 규정과 정책 조항을 실행 가능한 규칙으로 바꾸는 파이프라인을 만들고, 미국 규정 및 은행 정책에서 가져온 65개의 적용 가능한 규칙과 39개의 유럽·영국 규정 방해 요소를 포함해 558개의 가상 시나리오로 이루어진 BankGateBench라는 벤치마크를 구축해 봤는데요, 세 번 실행한 평균을 보면 가장 성능이 좋은 모델도 전체 세트의 46.6%만 해결했다고 해요. 가장 강력한 모델들조차 실수가 달라서 한 모델은 승인이 필요한 작업의 26.7%를 놓쳤고, 다른 모델은 그냥 진행해도 되는 작업의 25.5%를 사람에게 넘겨버렸다는 거예요. 서류 작업이나 개별 시나리오보다 관련 사례 전체에서 일관되게 행동하는 게 아직 어렵다는 장단점이 동시에 드러난 셈이에요.",
            "topic": "은행 업무를 처리하는 AI 에이전트가 규정에 따라 사람의 검토가 필요한 시점을 정확히 판단하는지 평가하기 위해 BankGateBench라는 벤치마크를 개발하고 언어 모델들을 테스트해 본 연구예요.",
            "one_line": "은행 에이전트의 인간 개입 필요 여부를 평가하는 BankGateBench를 만들고 모델들을 평가했어요.",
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
          "authors": "Abdalla Mohamed, Ahmed Abdelmoneim, Shahir Daya, Alexandre Boulenger",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04538"
        },
        {
          "canon_id": "2612.04520",
          "title": "Compiling Deterministic and Continuous Programs into Pretrained Transformer Weights",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2612.04520",
            "arxiv": "https://arxiv.org/abs/2612.04520"
          },
          "published": "2026-12-02",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 0,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "쓰지 않고 남는 전문가 망토 밑에 프로그램을 몰래 숨겨 봤습니다",
            "easy1_desc": "연구진은 희소 혼합 전문가(MoE) 언어 모델에서 학습 데이터가 닿지 않아 쓰이지 않는 전문가 매개변수가 수백 개나 방치되는 점에 주목했는데요. 여기에 기울기 계산 없이 가중치를 바로 심는 도미넌트 비콘 직교 선점 방식을 도입해, 기존 모델의 형태나 텐서 크기, 주의 집중 층을 전혀 건드리지 않고 결정론적 연속 프로그램을 집어넣었어요. 쉽게 말하면, 평소에 놀고 있는 빈 자리에 새로운 기능을 감쪽같이 숨겨 둔 셈이라는 말이에요.",
            "easy2_title": "원래 성능을 지키면서 숨겨진 회로를 돌리게 됐습니다",
            "easy2_desc": "그렇게 숨겨진 회로는 다중 임대 산술이나 양자 시뮬레이션, 세포 자동자 같은 다양한 기능을 문제없이 수행했는데요. 장점은 원래 모델의 추론 정확도가 거의 흔들리지 않는다는 점인데, 대신 오랫동안 미세 조정을 거치면 주의 집중 층과 결합하면서 정확도가 서서히 떨어진다는 단점도 함께 나타났어요. 쉽게 말하면, 평소에는 감쪽같이 작동하지만 오래 쓰다 보면 결국 한계가 드러난다는 겁니다.",
            "topic": "쓰이지 않는 사전 학습 가중치에 프로그램을 안전하게 심는 컴파일 방법과 그 탐지 가능성에 대한 연구예요.",
            "one_line": "사용되지 않는 가중치에 프로그램을 숨기는 컴파일 방식을 개발하고 탐지 및 회피 가능성을 분석했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "숨겨진 회로가 오래 미세 조정을 거치면 냉각 전문가와 주의 집중 층의 변동으로 인해 정확도가 떨어진다는 한계가 있어요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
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
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Mark Marosi",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2612.04520"
        },
        {
          "canon_id": "2612.04470",
          "title": "TagOut: Safely Restricting Agent Tools Without Over-Refusal or False Promises",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04470"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "못 쓰는 도구를 프롬프트로만 막았더니 엉뚱한 거절이 나왔습니다",
            "easy1_desc": "인공지능 에이전트가 기억 없는 채팅 같은 제한된 환경에서 일할 때, 쓰지 말아야 할 도구를 프롬프트로 금지하면 무해한 요청까지 거절하거나 멋대로 불러오곤 하는데요. 그렇다고 도구를 조용히 숨겨버리면 모델이 한계를 모른 채 자신이 할 수 없는 일을 자신있게 약속해 버린다는 거예요. 뭔 소리냐면, 도구를 막아도 모델이 엉뚱한 행동을 하거나 거짓 약속을 남기는 문제가 생겼다는 말이에요.",
            "easy2_title": "허용된 도구 목록만 남기는 방어 기술을 도입해 문제를 해결했습니다",
            "easy2_desc": "그래서 연구진은 실행 시점에 딱 하나의 허용된 도구 목록만 강제하면서 모델이 보는 정보까지 함께 바꿔주는 훈련이 필요 없는 방어 기술인 태그아웃을 도입했는데요. 제한된 도구 정의를 지우고 어떤 기능을 못 쓰는지, 대신 어떻게 도울 수 있는지 알려주는 짧은 안내를 덧붙이는 방식이에요. 세 가지 에이전트 영역에서 제한된 도구 호출을 전혀 하지 않고 거짓 약속을 없애는 장점이 있는데, 대신 추가 안내 문구를 처리하는 과정이 같이 따라온다는 겁니다.",
            "topic": "인공지능 에이전트가 제한된 환경에서 도구를 안전하게 쓸 수 있도록 훈련 없이 허용된 도구 목록과 안내를 제공하는 방어 기술인 태그아웃(TagOut)을 소개하는 내용이에요.",
            "one_line": "훈련이 필요 없는 도구 제한 방어 기술인 태그아웃을 개발했어요.",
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
          "authors": "Sudhanshu Jaiswal",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04470"
        },
        {
          "canon_id": "2612.04464",
          "title": "ORGWorld: Benchmarking AI Agents as Collaborative Coworkers in Realistic Company Environments",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04464"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI가 회사의 하루 일을 혼자서 제대로 다 해낼 수 있는가",
            "easy1_desc": "연구진은 인공지능 에이전트(AI Agent, 자율적으로 판단해 일을 수행하는 프로그램)가 관리 없이 하루 종일 회사 업무를 제대로 처리할 수 있는지 살펴봤는데요. 기존의 평가 방법들은 AI가 실제 회사 환경처럼 시간 제한 속에서 의무를 파악하고 동료와 협력하는지 제대로 보여주지 못했거든요. 쉽게 말하면, AI가 진짜 직장인처럼 일할 수 있는지 확인할 수 있는 현실적인 시험대가 부족했다는 말이에요.",
            "easy2_title": "회사 환경을 그대로 옮긴 시험대를 만들어 AI의 능력을 재봤다",
            "easy2_desc": "그래서 연구진은 9개의 비즈니스 시스템과 15명의 동료가 있는 56개의 가짜 회사 환경인 ORGWorld라는 벤치마크(성능 평가 도구)를 만들었는데요. 실험 결과, Claude Fable 5.2는 69.6%를 해결했고 Gemini 4 Carbon은 55.4%를 풀었지만, 13개 모델은 20%를 넘지 못했다고 해요. 현재의 최첨단 AI 에이전트가 자율적으로 회사 일을 수행하기에는 아직 신뢰성이 많이 부족하다는 점을 보여주는 셈이라는 겁니다.",
            "topic": "AI 에이전트가 현실적인 회사 환경에서 동료들과 협력하며 자율적으로 업무를 수행할 수 있는지 평가하기 위한 벤치마크인 ORGWorld를 소개하고 그 성능을 분석한 내용이에요.",
            "one_line": "AI 에이전트의 회사 업무 수행 능력을 평가하는 ORGWorld 벤치마크를 개발하고 성능을 측정했어요.",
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
              "one_line 57자"
            ],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Yingpeng Ma, Yifei Leng, Yixin Huang, Yurun Chen, Chiyu Song, Shudong Liu, Jianing Zhao, Pu Shi, Xinyi Yang, Yafu Li, Jianhao Yan, Yun Luo, Dehan Kong, Derek F. Wong",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04464"
        },
        {
          "canon_id": "2612.04441",
          "title": "SKILLTIDE: Managing the Tencent Machine Learning Platform Agent with Evolving Skills",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04441"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "실제 현업에서는 예전 방식대로 기술을 고치기 어려웠거든요",
            "easy1_desc": "텐센트(Tencent)에서는 인공지능(AI) 에이전트(사용자의 작업을 대신 수행하는 소프트웨어 도구)가 머신러닝(ML) 플랫폼 작업을 자동으로 처리하는데요. 기존의 기술 최적화 방식은 깨끗한 데이터나 바로 쓸 수 있는 피드백을 전제로 하는데, 실제 현업 환경은 그렇지 않다는 문제가 있었어요. 왜냐하면 실제 환경에서는 피드백이 흩어져 있고 정답 라벨도 없어서 그대로 적용하기 어렵기 때문이라는 겁니다. 쉽게 말하면, 이론과 달리 현실의 복잡한 데이터 속에서는 기존 방식으로 기술을 다듬기 벅찼던 셈이에요.",
            "easy2_title": "실제 피드백을 바탕으로 기술을 계속 진화시키는 시스템을 만들었습니다",
            "easy2_desc": "그래서 연구진은 실제 운영 환경의 피드백을 바탕으로 기술을 발전시키는 스킬타이드(SkillTide)라는 시스템을 선보였는데요. 이 시스템은 조각난 피드백을 모아 작업을 재구성하고, 표준화된 구조로 기술을 고치며, 자원이 바뀌어도 계속해서 평가를 수행하는 방식을 썼어요. 작업 결함이 줄어드는 장점이 있는 대신, 실제 실행 기록을 바탕으로 상태를 시뮬레이션해야 하므로 관리 과정이 까다로워진다는 점도 함께 따라온다는 겁니다. 쉽게 말하면, 현업의 지저분한 데이터 속에서도 에이전트가 스스로 실력을 키우도록 만든 거예요.",
            "topic": "텐센트(Tencent)의 머신러닝(ML) 플랫폼에서 에이전트의 기술을 실제 운영 피드백을 바탕으로 진화시키는 스킬타이드(SkillTide) 시스템을 제안하고 그 성과를 밝혔다.",
            "one_line": "실제 운영 피드백으로 에이전트 기술을 진화시키는 스킬타이드를 개발했어요.",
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
          "authors": "Xiaokai Zhou, Qihang He, Keyao Ding, Zhongtao He, Yiwu Ren, Xirui Li, Yang Li, Peng Chen, James Cheng, Xiao Yan, Jiawei Jiang",
          "categories": [
            "cs.AI",
            "cs.SE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04441"
        },
        {
          "canon_id": "2612.04420",
          "title": "The Impossibility of Universal Alignment: What Must be Sacrificed?",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04420"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI가 모두의 뜻을 한 번에 맞추기는 불가능해요",
            "easy1_desc": "보통 AI 정렬(Alignment)은 사람이 원하는 목표를 정해두고 AI가 그걸 배우게 하는 방식인데요, 여러 이해관계자가 얽혀 있거나 AI끼리 서로 영향을 주고받는 상황에서는 이 방식이 잘 작동하지 않는다는 거예요. 연구진은 AI가 사람의 선호도를 바꾸기도 하는 복잡한 환경에서는 모든 요구사항을 동시에 만족하는 정렬 과정이 논리적으로 불가능하다고 봤거든요. 쉽게 말하면, 완벽한 정렬이라는 목표 자체가 성립하기 어렵다는 말이에요.",
            "easy2_title": "완벽한 정렬 대신 무엇을 포기할지 정해야 해요",
            "easy2_desc": "그래서 연구진은 AI 정렬을 고정된 목표가 아니라 인간과 AI가 끊임없이 상호작용하며 조정하는 과정으로 봐야 한다고 주장했어요. 정렬 과정에서 어떤 가치를 지키고 무엇을 희생할지 명확히 결정하는 것이 핵심이라는 건데요, 정렬은 본질적으로 불완전할 수밖에 없으니 AI 안전을 정렬에만 의존해서는 안 된다는 겁니다. 대신 정렬이 실패하더라도 시스템 전체가 안전하게 유지되도록 하는 장치를 마련해야 한다고 강조했어요.",
            "topic": "범용 AI 정렬의 한계와 그에 따른 시스템적 안전 확보의 필요성을 다루고 있어요.",
            "one_line": "AI 정렬의 논리적 한계를 밝히고 시스템적 안전 대책을 제안했어요.",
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
          "authors": "Amit Sarker, Shlomo Zilberstein, Moumita Choudhury, Mason Nakamura, Saaduddin Mahmud",
          "categories": [
            "cs.AI",
            "cs.MA"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04420"
        },
        {
          "canon_id": "2612.04372",
          "title": "Knowledge compression and reuse in AI and human contributions to mathematics",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.04372"
          },
          "published": "2026-12-04",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": null,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "AI 에이전트가 만든 수학 정리는 길고 복잡해지기 쉽다",
            "easy1_desc": "연구진은 192개의 주요 정리를 쓴 OpenAI의 AI 에이전트와 51개의 사람 주도 프로젝트, 그리고 156,127개의 수학 라이브러리(Mathlib) 정리를 비교해 봤는데요. 그랬더니 AI 에이전트는 사람이 쓴 것보다 문제 길이는 비슷한데 증명은 대략 20배나 더 긴 정리를 만들어낸다는 걸 확인했다는 거예요. 뭔 소리냐면, 나중에 재사용하기 좋게 짧은 보조 정리로 쪼개지 않고 한 번에 길게 풀어 쓰는 경향이 크다는 말입니다. 쉽게 말하면, AI가 지식을 쌓는 방식에는 사람이랑 뚜렷한 차이가 있다는 셈이에요.",
            "easy2_title": "사람의 수정과 보완만으로는 AI와의 차이를 좁히기 어렵다",
            "easy2_desc": "그래서 연구진은 시간이 흐르면서 사람이 쓴 증명들이 어떻게 바뀌는지 살펴봤는데요. 나중에 검토와 유지를 거치면 사람이 쓴 증명은 짧아지면서 압축 빚이 줄어들기는 하지만, 수년에 걸쳐 겨우 몇 퍼센트 줄어드는 정도에 그친다는 겁니다. AI와 사람이 만든 정리 사이의 큰 간격을 메우기에는 턱없이 부족하다는 말이에요. 서서히 고쳐 나가는 장점이 있지만, AI가 남기는 방대한 분량을 따라잡기에는 한계가 있다는 걸 보여주는 겁니다.",
            "topic": "수학 라이브러리(Mathlib)에서 AI 에이전트와 사람이 기여한 수학 정리들의 지식 압축과 재사용 방식을 비교하고 분석한 연구예요.",
            "one_line": "AI와 인간의 수학 정리 지식 압축과 재사용 방식을 비교하고 분석했어요.",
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
          "authors": "Yunkun He, Hankun Jiang, Junliu Jiang, Xiaoyang Zhang, Alec Kirkley",
          "categories": [
            "cs.AI",
            "cs.DL",
            "cs.SI",
            "physics.soc-ph"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.04372"
        },
        {
          "canon_id": "2611.28177",
          "title": "Don't Test Where You Trained: Geographic Overlap Inflates End-to-End Driving Scores",
          "field": "허깅페이스",
          "sources": [
            "허깅페이스"
          ],
          "links": {
            "hf": "https://huggingface.co/papers/2611.28177",
            "arxiv": "https://arxiv.org/abs/2611.28177"
          },
          "published": "2026-12-01",
          "first_seen": "2026-12-05",
          "backlog": false,
          "hf_upvotes": 0,
          "score": 1.0,
          "score_why": "오늘 +1",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "시험용 장소가 훈련용 장소와 겹쳐서 점수가 잘 나왔던 건데요",
            "easy1_desc": "자율주행 모델 평가 표준인 NAVSIMv1에서는 시험 장면의 89.6%가 훈련 장소와 4m 이내에 겹쳐 있다고 하는데요, 연구진은 바로 이 지리적 겹침 때문에 자율주행 성능 점수가 실제보다 높게 부풀려진다고 밝혔어요. 뭔 소리냐면, 새로운 곳을 잘 달리는 게 아니라 옛날에 본 곳을 기억해서 점수를 잘 받았다는 말이에요.",
            "easy2_title": "겹치지 않는 곳에서 시험해 봤더니 점수가 훅 떨어졌거든요",
            "easy2_desc": "그래서 연구진은 훈련 장소와 전혀 겹치지 않는 새로운 분할 방식을 제안하고 여러 모델을 시험해 봤는데요, DiffusionDrive와 Latent TransFuser 같은 센서 기반 모델들이 새로운 곳에서는 PDMS 점수가 3.4점에서 6.1점까지 깎였다고 해요. 도로를 이탈하거나 다른 물체에 가까워지는 실수가 늘어나는 단점이 있는데, 대신 모델들이 옛날 장소를 기억해서 엉뚱한 도로 형태까지 외워버린다는 걸 확인했다는 겁니다.",
            "topic": "종단간 자율주행 모델의 평가 표준인 NAVSIMv1에서 지리적 겹침이 성능 점수를 어떻게 부풀리는지 분석하고 새로운 평가 방식을 제안하는 연구예요.",
            "one_line": "자율주행 평가에서 지리적 겹침이 점수를 부풀리는 현상을 분석하고 새로운 분할 방식을 제안했어요.",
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
              "one_line 53자"
            ],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Willi Poh, Kevin Rösch, Christoph Stiller",
          "categories": [],
          "comments": 1,
          "pdf": "https://arxiv.org/pdf/2611.28177"
        },
        {
          "canon_id": "2612.02240",
          "title": "The Harm Audits Can't See: How Reward-Model Bias Reaches Users",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.02240"
          },
          "published": "2026-12-02",
          "first_seen": "2026-12-03",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "점수는 좋았는데 실제 답은 나쁘게 나왔던 이유",
            "easy1_desc": "언어 모델에서 보상 모델(Reward model)이 어떤 답변을 보여줄지 정할 때 집단별 점수만 보고 공정성을 따져왔는데요, 연구진이 아프리카계 미국인 영어(AAVE)를 쓰는 사람들을 대상으로 확인해 봤더니, 점수 감사에서는 유리하다고 나왔던 12개의 환경을 포함해 15개의 모든 환경에서 실제로는 더 나쁜 답변을 받고 있었다고 해요. 뭔 소리냐면, 겉보기 점수만으로는 보상 모델이 실제로 어떤 답변을 골라주는지 그 진짜 차이를 잡아내지 못한다는 말이에요. 쉽게 말하면, 시험 점수는 좋았는데 실제 결과는 꽝이었던 셈이에요.",
            "easy2_title": "답변을 직접 고르는 방식으로 공정성을 검사하다",
            "easy2_desc": "그래서 연구진은 보상 모델이 매긴 점수 대신 각 집단에 실제로 골라주는 답변을 직접 비교하는 픽갭(PickGap)이라는 새로운 감사 프로토콜을 제안했는데요, 세임세이(SameSay)라는 라벨 없는 랭킹 증류 방식을 함께 써서 단 몇백 쌍의 데이터만으로도 한쪽 집단에 하던 대로 다른 쪽 집단 답변도 랭킹을 매기도록 훈련시켰어요. 이렇게 했더니 15개 환경 중 13개에서 실제 답변의 질이 나아졌다는 장점이 있는데, 반면에 기존의 반사실적 데이터 증강 방식은 감사 지표만 높일 뿐 실제 답변을 개선하지는 못했다는 한계도 같이 따라온다는 겁니다.",
            "topic": "보상 모델이 집단별로 점수만 좋게 받고 실제로는 더 나쁜 답변을 주는지 검사하는 새로운 프로토콜을 제안한 연구예요.",
            "one_line": "보상 모델의 실제 답변 선택 공정성을 검사하는 픽갭을 제안했어요.",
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
          "authors": "Xiaoyang Wang, Tianrui Wang, Christopher C. Yang",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.02240"
        },
        {
          "canon_id": "2612.01020",
          "title": "DiagRare-Bench: Separating Disease Priors from Patient Evidence in Language Models for Clinical Diagnosis",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.01020"
          },
          "published": "2026-12-02",
          "first_seen": "2026-12-03",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "대형 언어 모델이 병을 진단할 때 무엇을 더 중요하게 보는지 살펴봤습니다",
            "easy1_desc": "연구진은 거대 언어 모델(LLM)들이 환자의 실제 증상과 흔한 질병의 발생 빈도 중 어떤 쪽에 더 무게를 두는지 재어보기로 했는데요, 이 둘을 나눠서 볼 수 있도록 돕는 디아그레어 벤치(DiagRare-Bench)라는 도구를 만들었어요. 순위가 매겨진 진단 결과에 플래킷 루스(Plackett-Luce) 모형을 맞추는 방식으로 이루어지는데, 984개의 사례와 82개의 질병을 대상으로 25개의 공개 가중치 모델을 시험해 봤다는 겁니다. 쉽게 말하면, 모델이 환자 개인의 증상보다 흔한 병이라는 이유에 얼마나 더 의존하는지 살펴보는 셈이에요.",
            "easy2_title": "증상과 빈도를 따져보는 방식으로 모델의 진단 능력을 더 깊이 뜯어봤습니다",
            "easy2_desc": "그래서 연구진은 증거 대응 계수를 구해본 결과, 이 수치가 실제 증상 변화에 반응하는 양상이나 새로운 진단이 나왔을 때 병을 찾아내는 비율과 높은 상관관계를 보였다고 밝혔는데요, 3,562건의 컵케이스(CUPCase) 보고서와 22,901건의 레어아레나(RareArena) 사례에서도 비슷한 흐름이 이어졌다는 거예요. 추천 맥락을 바꾸면 상위 진단의 7%에서 50%까지 달라지는 반면 전체 정확도는 모델당 3.3%포인트 미만으로 바뀐다는 단점과 장점도 함께 확인되었다고 합니다. 쉽게 말하면, 단순히 맞추는 정답률만 보는 것보다 이런 통제된 방식으로 모델의 성향을 뜯어보는 게 진단 능력을 평가하는 데 큰 도움이 된다는 말이에요.",
            "topic": "대형 언어 모델이 환자의 증상과 질병의 발생 빈도를 어떻게 저울질하는지 평가하기 위해 디아그레어 벤치를 도입하고, 이를 통해 모델의 진단 성향을 살펴본 연구예요.",
            "one_line": "LLM이 증상과 질병 빈도를 저울질하는 방식을 평가하는 벤치를 제안했어요.",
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
            "evidence_by_symbols": 1,
            "bad_numbers": [],
            "format": [],
            "flags": [],
            "tag": "의료·바이오",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Dharini Raghavan, Amritpal Singh",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.01020"
        },
        {
          "canon_id": "2612.00870",
          "title": "HybridSpec-CUA: Accelerating Long-Horizon Computer-Use Agents with Hybrid Interfaces via Irreversibility-Aware Speculation",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2612.00870"
          },
          "published": "2026-12-02",
          "first_seen": "2026-12-03",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "왜 컴퓨터를 쓸 때 오래 걸리고 비효율적이었나",
            "easy1_desc": "그래픽 사용자 인터페이스(GUI)와 명령줄 인터페이스(CLI)를 함께 쓰는 복잡한 컴퓨터 작업에서는 반복적인 모델 추론과 도구 사용 때문에 시간이 오래 걸리는 문제가 있었는데요. 기존에는 읽기 전용 작업에서만 추측 실행을 쓰다 보니 작업이 매번 끊기거나, 공유 환경에서는 되돌리기(rollback)가 안 돼서 쓰기 어려웠다는 말이에요. 쉽게 말하면, 실수를 피하려고 너무 자주 멈추거나 아예 위험을 감수하지 못했던 셈이라는 겁니다.",
            "easy2_title": "그래서 무엇을 만들었고 어떤 점이 달라졌나",
            "easy2_desc": "연구진은 비가역성(irreversibility)을 기준으로 검토 경계를 나누는 하이브리드 추측 프레임워크인 하이브리드스펙-시유에이(HybridSpec-CUA)를 선보였는데요. 약한 모델이 도구 호출을 제안하면 사전 실행 검사가 위험한 호출을 막아 주고, 강한 모델은 주기적으로 결과를 검토하며 궤적을 수정하는 방식이에요. 그 결과 OSWorld 2.0에서는 토큰 사용량을 87.8% 줄이고 1.27배 속도가 빨라진 반면, 작업 점수는 2.24점 낮아졌다는 장단점이 같이 나타난다는 겁니다.",
            "topic": "하이브리드 인터페이스를 사용하는 컴퓨터 제어 에이전트(Computer-Use Agents)의 속도를 높이기 위해 비가역성 기반의 추측 실행 프레임워크를 제안하는 연구예요.",
            "one_line": "비가역성 기반 추측 프레임워크로 컴퓨터 제어 에이전트 속도를 높였어요.",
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
          "authors": "Le Zhou, Xichong Zhang, Zirui Tang, Linyun Liu, Zhiyu Li, Xuanhe Zhou, Fan Wu",
          "categories": [
            "cs.AI",
            "cs.SE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2612.00870"
        },
        {
          "canon_id": "2611.41809",
          "title": "FormalGen: Agentic formalization and verification of physical mechanisms for compositional design",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.41809"
          },
          "published": "2026-12-01",
          "first_seen": "2026-12-02",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "물리학 연구에 엄격한 수학적 추론을 어떻게 가져올 것인가",
            "easy1_desc": "인공지능이 대상을 수학적으로 엄격하게 다루는 추세로 바뀌고 있는데요, 물리 과학 분야에서도 이런 변화가 가능한지 확인해 봤다는 겁니다. 연구진은 다차원 소재 설계에 적용하려고 여러 에이전트가 움직이는 체계인 포멀젠(FormalGen)을 선보였는데요. 발표된 물리 현상을 범주론 모델로 바꾸고 유전 연산자로 변형을 제안한 뒤, 유한 요소 시험을 하기 전에 린(Lean)을 써서 행동 주장이 맞는지 확인한다는 말이에요. 쉽게 말하면, 물리 법칙을 컴퓨터가 검증할 수 있는 엄격한 언어로 바꿔서 실험 전에 미리 확인하는 셈이라는 겁니다.",
            "easy2_title": "에이전트가 물리 메커니즘을 조합하고 검증하도록 만들었더니",
            "easy2_desc": "그래서 연구진은 해바라기의 굴광성과 대나무의 벽면 구조 역학을 결합해 봤는데요, 굽힘으로 인한 섬유 재배열을 통해 굽힘 강도가 2.46배 늘어난다고 예측했어요. 인터페이스와 도메인 적합성으로 순위를 매겼더니 연결성 기반 순위보다 후보를 97% 줄이면서 검증된 연결 100개를 찾았다고 하는데요. 메커니즘이 8개에서 32개로 늘어날 때 개별 법칙의 증명은 4배로 늘어나고, 증명을 재사용해 인증된 2개 메커니즘 사슬은 27배로 늘어나 누적 발견의 기반이 된다는 겁니다. 검증을 미리 거쳐 후보를 크게 줄이는 장점이 있는데, 복잡한 메커니즘을 린(Lean) 언어로 다루기 위해 에이전트의 역할 분담에 크게 의존한다는 점도 같이 따라온다는 거예요.",
            "topic": "인공지능 에이전트를 활용해 물리 메커니즘을 형식화하고 검증하는 프레임워크인 포멀젠을 소개하고, 다차원 소재 설계에서의 성능과 확장성을 확인한 연구예요.",
            "one_line": "물리 메커니즘을 검증하는 에이전트 프레임워크를 개발했어요.",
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
              "4"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 모델·학습법",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Lee Marom, Markus J. Buehler",
          "categories": [
            "cs.AI",
            "cond-mat.mtrl-sci",
            "cs.LO"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.41809"
        },
        {
          "canon_id": "2611.41804",
          "title": "Priced, not passed: what accounting agents actually lose in a SPED-native audit environment",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.41804"
          },
          "published": "2026-12-01",
          "first_seen": "2026-12-02",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "에이전트가 통과했냐만 따지니 실제 돈으로 얼만지 몰랐습니다",
            "easy1_desc": "연구진은 인공지능 에이전트 평가가 보통 그냥 맞고 틀렸는지만 점수를 매기는데요, 실제 경제적 손실은 통화 단위로 비대칭하게 매겨진다는 데서 출발했어요. 브라질 기업의 1년 치 회계 장부와 세무 신고서를 인위적으로 만들고 결함을 넣은 뒤, 브라질 법률에 따른 예상 법적 손실로 에이전트의 감사를 가격 매겨 봤다는 말이에요. 뭔 소리냐면, 단순히 문제를 맞혔나를 넘어 실제 회계에서 얼마짜리 손해를 끼쳤는지 금전적 비용으로 계산해 봤다는 겁니다. 쉽게 말하면, 합격 여부 중심이던 기존 평가를 실제 돈으로 환산해 본 셈이라는 말이에요.",
            "easy2_title": "에이전트를 붙여 봤더니 규칙만 쓰는 전통 방식보다 비쌌습니다",
            "easy2_desc": "그래서 연구진은 다양한 구조의 하이브리드 에이전트와 규칙 기반 시스템을 비교해 봤는데요, 읽기 전용 SQL 인덱스나 실패 차단 원장 같은 기술을 써도 기존의 단순한 규칙 기반 기준선인 ocr_rules_book4보다 모든 measured 에이전트가 더 비싸게 나왔다는 거예요. OCR 전사 장치와 규칙을 섞은 파이프라인이 하이브리드보다 더 저렴한 장점이 있는데, 대신 미세한 문구 조각 같은 세부 조건에서는 판정이 흔들린다는 단점도 같이 따라온다는 겁니다. 쉽게 말하면, 인공지능을 섞은 복잡한 방법이 전통적인 규칙 자동화보다 돈이 더 많이 들었다는 거로 보입니다.",
            "topic": "인공지능 에이전트를 회계 감사에 쓸 때 경제적 손실 비용을 기준으로 평가하고 전통적 규칙 기반 시스템과 비용 효율성을 비교한 연구예요.",
            "one_line": "회계 감사 에이전트를 경제적 손실 비용 기준으로 평가하고 규칙 기반 자동화와 비교했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "v2.2 버전은 등록된 모든 셀이 완료되었음에도 오라클 가드가 실패하여 탐색적 성격에 그쳤습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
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
          "authors": "Caio Theodoro, Matheus Theodoro",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.41804"
        },
        {
          "canon_id": "2611.40667",
          "title": "Accelerating Inference in Diffusion and Flow-Matching Models: A Cross-Task Survey from Sampling to System Execution",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.40667"
          },
          "published": "2026-12-01",
          "first_seen": "2026-12-02",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "왜 느린가 봤더니 반복 계산이 너무 많았다는 겁니다",
            "easy1_desc": "연구진은 디퓨전과 플로 매칭 모델이 이미지와 비디오 같은 다양한 걸 만들지만 반복해서 추론하는 과정에 비용이 너무 많이 든다는 점을 짚었는데요, 겉보기에는 계산을 줄인 것 같아도 실제로 얻는 이득은 생각보다 작을 때가 많다는 거예요. 게다가 한쪽 작업에서 잘 되던 방법이 다른 쪽에는 잘 안 먹힌다는 문제도 있거든요. 쉽게 말하면, 쓸데없는 반복이 많은데 그걸 덜어내는 일이 쉽지 않다는 말이에요.",
            "easy2_title": "300개가 넘는 방법을 모아 다섯 가지로 정리해 봤습니다",
            "easy2_desc": "그래서 연구진은 300개가 넘는 가속 방법을 모아서 샘플링과 효율적 어텐션, 캐싱, 모델 압축, 그리고 시스템 최적화라는 다섯 가지로 깔끔하게 정리해 봤는데요, 각 방법이 메모리와 지연 시간, 품질 사이에 어떤 장단점이 있는지 꼼꼼하게 따져봤다는 거예요. 최적화를 합칠 때 에러가 어떻게 얽히는지도 살펴봤는데, 앞으로는 하드웨어를 잘 고려해서 함께 자원을 나누는 방향으로 가야 한다는 과제가 남았다는 겁니다. 구조적인 제약을 잘 살펴봐야 실제 속도가 빨라진다는 장점이 있는 반면, 작업마다 맞춤형 기준을 세워야 한다는 번거로움도 함께 따라온다는 겁니다.",
            "topic": "디퓨전 및 플로 매칭 모델의 추론 속도를 높이기 위한 300여 개 가속 기법과 시스템 실행 방법을 다섯 가지 범주로 나누어 체계적으로 분석한 논문이에요.",
            "one_line": "디퓨전 모델의 추론 가속 기법 300여 개를 다섯 가지로 분류하고 분석했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "최적화를 함께 쓸 때 에러가 상호작용하는 문제와 긴 호흡의 실시간 멀티모달 생성을 위한 공동 계산 할당, 작업 간 전이, 하드웨어 인지 서빙 등에서 여전히 해결해야 할 과제가 남았다고 밝혔습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Huanlin Gao, Yantao Li, Shuting Liu, Xueqiang Guo, Xinpei Su, Fang Zhao, Kai Wang, Shiguo Lian",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.40667"
        },
        {
          "canon_id": "2611.40483",
          "title": "TILES: Measuring What Enterprise Context Adds to Frontier Models on Enterprise Transformation Tasks",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.40483"
          },
          "published": "2026-12-01",
          "first_seen": "2026-12-02",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기업 내부 사실을 몰라 생기는 문제",
            "easy1_desc": "기업 혁신 업무는 한 조직 안에만 있는 사실에 의존하기 때문에 뛰어난 일반 모델이라도 실패할 수 있거든요. 연구진은 그래서 기업 혁신 업무를 평가하는 42개 작업으로 이루어진 벤치마크인 TILES를 도입했는데요. 모든 작업이 답의 출처에 따라 고객 시스템, 공개 ERP 지식, 프롬프트만으로 분류되어 있다는 거예요. 쉽게 말하면, 기업마다 다른 내부 맥락을 얼마나 잘 반영하는지 측정하려고 했다는 셈이에요.",
            "easy2_title": "내부 문서를 제공해 성능을 높였다",
            "easy2_desc": "연구진은 5개 최첨단 모델을 대상으로 잘 관리된 테넌트 말뭉치를 제공했을 때 모델이 얻는 정확도 향상인 ETI를 측정해 봤는데요. 단순 검색을 쓰면 정확도가 평균 28.9포인트 오르고 지식 기반 에이전트는 26.6포인트 오른다고 해요. 오염 방지 작업에서는 향상 폭이 64.3포인트에 달하지만 제어 작업에서는 거의 차이가 없다는 점도 확인했는데요. 맥락을 제공하면 가장 강한 모델과 약한 모델 사이의 격차도 22포인트에서 8포인트로 줄어든다는 겁니다.",
            "topic": "기업 내부 맥락 데이터가 최첨단 모델의 기업 혁신 업무 수행에 미치는 영향을 측정하는 벤치마크와 그 성능 향상 효과를 다룬 연구예요.",
            "one_line": "기업 혁신 업무에서 내부 맥락이 모델에 미치는 영향을 측정하는 벤치마크를 제안했어요.",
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
          "authors": "Anirudh Sriram, Kabir Nagrecha, Athena Gao",
          "categories": [
            "cs.AI",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.40483"
        },
        {
          "canon_id": "2611.39796",
          "title": "How Harnesses Reshape Agentic Search: Training Stateless Large Reasoning Models for Stateful Search",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.39796"
          },
          "published": "2026-12-01",
          "first_seen": "2026-12-02",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기억하지 못하는 모델로 긴 탐색을 하려니 문제가 생겼습니다",
            "easy1_desc": "에이전트 검색을 할 때는 상호작용하면서 쌓인 근거를 바탕으로 추론해야 하는데요, 원래 언어 모델은 호출할 때마다 이전 기억을 잊어버린다는 한계가 있거든요. 기존에는 대화 기록을 계속 들고 다니며 학습하는 방식으로 해결해 왔지만, 문맥이 길어질수록 예전 근거가 흐려지고 매번 탐색 과정을 처음부터 다시 짜야 한다는 단점이 있습니다. 게다가 결과만 보고 잘했는지 따지다 보면 중간에 어디서 틀렸는지 고쳐 주지 못해서 오히려 잘못된 추론을 더 키우게 된다는 말이에요. 쉽게 말하면, 기억이 리셋되는 모델로 긴 과정을 끌고 가려니 중간 실수가 계속 쌓인 셈이라는 겁니다.",
            "easy2_title": "기억 장치와 중간 감독을 합쳐서 탐색 정확도를 크게 높였습니다",
            "easy2_desc": "그래서 연구진은 상태를 기억하는 탐색 도구와 결정 단위 학습을 함께 묶은 H-Search 프레임워크를 내놨는데요, 탐색 과정을 독립된 결정 단위로 나누고 명확한 상태 변화를 통해 대화 간 의존성을 유지하도록 만들었습니다. 이렇게 하면 매번 똑같은 상태 기반 결정을 단위로 삼아 실행과 감독을 같이 할 수 있다는 장점이 있는데요, 대신 초기 모델의 숨겨진 정보로 촘촘하게 가르쳐야 한다는 복잡함도 같이 따라온다는 겁니다. 쉽게 말하면, 상태를 관리하는 도구와 꼼꼼한 감독을 합쳤더니 위키피디아 기반 5개 벤치마크에서 평균 재현율 79.8%를 기록해 기존 모델보다 최소 11.2 퍼센트 포인트나 더 높은 성능을 냈다는 거예요.",
            "topic": "상태를 기억하는 탐색 도구와 결정 단위 정책 학습을 결합해 대화형 검색 성능을 높인 H-Search 프레임워크 제안",
            "one_line": "상태 기억 도구와 결정 단위 학습으로 대화형 검색 모델을 만들었어요.",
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
          "authors": "Jiayuan Wang, Kaikai Wang, Weijun Huang, Jingkai Shao, Chen Shu, Xiaowen Zhang, Sutong Wang, Qingshi Zhou, Chen Yao, Shiping Wang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.39796"
        },
        {
          "canon_id": "2611.38588",
          "title": "SIRCA: Root Cause Attribution in LLM Agent Trajectories via Static Interventions",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.38588"
          },
          "published": "2026-12-01",
          "first_seen": "2026-12-02",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "에이전트가 어디서 잘못됐는지 찾기 어렵다는 문제",
            "easy1_desc": "대형 언어 모델 에이전트가 일을 하다가 실패했을 때 그 진짜 이유를 찾기가 원래 어렵거든요. 오류가 여러 단계에 걸쳐 퍼져 나가다 보니 처음 어디서 꼬였는지 알기 힘들다는 말이에요. 사용자가 주는 피드백이 단서가 될 수는 있는데요, 매번 에이전트 실행을 다시 돌려보지 않고는 원인을 집어내기가 까다롭다는 거예요. 쉽게 말하면, 어디서 고장이 났는지 추적하기가 번거롭다는 겁니다.",
            "easy2_title": "사용자 피드백을 단서 삼아 원인을 짚어내는 방법을 만들었다",
            "easy2_desc": "그래서 연구진은 사용자 피드백을 활용해 에이전트를 다시 실행하지 않고도 원인을 찾는 'SIRCA'라는 방법을 제안했는데요, 부정적인 피드백이나 작업 실패 정보를 기준 삼아 오류가 퍼진 과정을 그래프로 그려 분석한다는 거예요. 이렇게 하면 최종 원인을 더 정확히 찾아낼 수 있다는 장점이 있는데요, 대신 사용자의 피드백이나 실패 정보가 꼭 필요하다는 조건도 같이 따라온다는 겁니다. 쉽게 말하면, 기존 최고 성능 방식보다 알고리즘 생성 데이터셋에서 오류 찾기 정확도가 36.59% 더 높게 나왔다는 셈이에요.",
            "topic": "대형 언어 모델 에이전트의 실행 과정에서 오류의 근본 원인을 효과적으로 찾아내기 위해 사용자 피드백과 정적 개입을 활용하는 새로운 방법을 제안했어요.",
            "one_line": "사용자 피드백을 활용해 에이전트 오류의 근본 원인을 찾는 SIRCA를 개발했어요.",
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
          "authors": "Kun Jiang, Han Lin, Xingyu Liao, Guang Yang, Mengjie Zhang, Sijie Wu, Kai Zhang, Xingyu Yan, Bowen Liu, Jiantao Ye, Qitao Song, Xubin Li, Xin Chen",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.38588"
        },
        {
          "canon_id": "2611.38421",
          "title": "Wait...what was I doing? A Case Analysis of How Compaction Methods Shape a Coding Agent's Continuity in Task and Metacognitive Stance",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.38421"
          },
          "published": "2026-12-01",
          "first_seen": "2026-12-02",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기억이 꽉 차서 줄일 때 원래 하던 일을 까먹는 문제가 있었습니다",
            "easy1_desc": "연구진은 대형 언어 모델(LLM) 코딩 에이전트의 대화 창이 꽉 찼을 때 과거 기록을 줄이는 압축 방식이 작업의 연속성에 어떤 영향을 주는지 살펴봤는데요. 기존에는 중요한 정보가 남는지나 벤치마크 성능만 주로 따졌는데, 여기서는 에이전트가 압축 전과 똑같이 작업을 이어갔는지를 따져본 거예요. 실제로 로컬 모델인 큐웬(Qwen3.8-27B)을 써서 코딩을 하다가 첫 압축 직후에 엉뚱한 우회로를 만들어 버리는 사례를 바탕으로 실험을 해봤습니다. 쉽게 말하면, 기억을 요약해 줄 때 에이전트가 갈피를 잡고 원래 하던 일을 계속하는지가 핵심 문제였다는 말이에요.",
            "easy2_title": "새로운 압축 방식을 써 봤더니 방향을 훨씬 잘 유지했습니다",
            "easy2_desc": "그래서 연구진은 투명 압축 방식인 티씨(TC)라는 대안을 직접 설계해서 기존 모델 요약이나 피바스(pi-vcc)와 비교해 봤는데요. 각 조건마다 35번씩 실험을 해 보았더니, 티씨 방식이 압축 전의 방향을 다른 방식들보다 훨씬 더 자주 이어나간 것으로 나타났어요. 압축 기능을 아예 끄고 돌렸을 때는 15번 모두 방향을 이어갔다고 하니 이 테스트가 연속성을 재는 데 알맞다는 뜻이기도 합니다. 대신 에이전트에게 주는 안내나 이전 추론 과정이 없어도 티씨가 여전히 더 잘 버텼다는 장점이 있는데, 구체적으로 두 번째 모델인 지피티(GPT-6.1 Terra)에서도 똑같은 우위가 나타났다는 겁니다.",
            "topic": "대형 언어 모델 코딩 에이전트가 대화 기록을 압축할 때 원래의 작업 방향을 얼마나 잘 유지하는지 분석한 연구예요.",
            "one_line": "문맥 압축 방식에 따른 코딩 에이전트의 작업 연속성 분석",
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
          "authors": "Felix Woolford, Keisuke Suzuki",
          "categories": [
            "cs.AI",
            "cs.CL",
            "cs.SE"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.38421"
        },
        {
          "canon_id": "2611.38190",
          "title": "Selective Verification of Transferred Evidence-Interaction Explanations in Retrieval-Augmented Language Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.38190"
          },
          "published": "2026-12-01",
          "first_seen": "2026-12-02",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "모델마다 근거 쓰는 방식이 달라서 그대로 베껴 쓰기 어렵거든요",
            "easy1_desc": "검색 기반 생성(RAG) 기술에서 모델을 바꿀 때 기존 모델이 근거를 어떻게 썼는지 그대로 가져다 쓰면 결과가 엉클어지는데요, 연구진은 이걸 '전달 과정에서 생기는 오류'로 보고 선택적 검증 문제로 정의해 봤어요. 뭔 소리냐면, 질문 하나에 네 개의 문단으로 이루어진 열여섯 가지 상황을 만들어서 네 개의 삭제 효과와 여섯 개의 상호작용을 계산해 낸다는 말이에요. 쉽게 말하면, 모델마다 근거를 다르게 해석하는 문제를 수학적 공식과 혼합 사전 분포로 풀어보려 했다는 겁니다.",
            "easy2_title": "베이지안 방식으로 검증해 봤더니 오류가 뚜렷하게 줄어들었어요",
            "easy2_desc": "그래서 연구진은 목표 응답 횟수를 제한해 두고 베이지안 조사관이나 강화학습(PPO) 조사관을 붙여서 타당성을 확인해 봤는데요, 다섯 개 모델 가족과 세 개 데이터셋에서 실험했더니 베이지안 검증 방식은 32개의 응답만으로도 잡음이 보정된 오차를 0.025까지 낮췄다고 해요. 타당도 검증 없이 모델 자체 추론만 썼을 때는 오차가 0.040까지 올라갔다는 단점도 있는데, 장점은 적은 응답 수로도 훨씬 정확한 예측이 가능하다는 점이거든요. 쉽게 말하면, 기존 방식보다 불확실성이 줄어들어서 설명의 신뢰도가 높아진 셈이에요.",
            "topic": "검색 기반 생성(RAG) 모델 사이에서 근거 활용 설명을 안전하게 전달하기 위해 베이지안 검증 방법을 제기하고 그 성능을 확인한 연구예요.",
            "one_line": "RAG 모델의 근거 활용 설명 전달을 위한 베이지안 검증법을 제기했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "주장 수준의 보정과 부정적 전달 통제, 그리고 독립적인 참조 측정이 전달된 설명의 신뢰도를 제한하는 조건이 된다고 연구진은 밝혔어요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Sidra Nasir, Rizwan Ahmed Khan",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.38190"
        },
        {
          "canon_id": "2611.37957",
          "title": "MultiVerse: A Trustworthy Tool-Use Benchmark for Real-World Task Delegation under Harnesses",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.37957"
          },
          "published": "2026-11-30",
          "first_seen": "2026-12-01",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "에이전트가 복잡한 일을 맡을 때 어디서 막히는지 몰랐습니다",
            "easy1_desc": "사용자가 여러 서비스를 넘나드는 복잡한 도구 사용 작업을 에이전트에게 맡기고 있는데요, 요청이 불완전하거나 제약이 걸려 있어 에이전트가 직접 물어보거나 평소와 다른 방식으로 움직여야 하는 상황이 생깁니다. 게다가 사용자가 Hermes나 OpenClaw 같은 끝단 사용자 하니스(도구 실행 환경)를 거쳐 요청을 보내기 때문에 모델의 행동 자체가 바뀌기도 한다는 겁니다. 그래서 현실적인 서비스 인터페이스를 지원하고 여러 번 주고받는 대화와 행동 제어를 평가할 수 있는 벤치마크(성능 평가 기준)가 필요했다는 말이에요.",
            "easy2_title": "가상 샌드박스로 여러 서비스와 하니스를 한 번에 평가해 봤습니다",
            "easy2_desc": "그래서 연구진은 35개의 실제 서비스와 809개의 도구를 독립된 샌드박스(외부와 차단된 가상 공간) 안에서 구현한 멀티버스(MultiVerse) 벤치마크를 선보였는데요, 9개의 독점 모델과 3개의 오픈웨이트 모델을 5가지 하니스 환경에서 비교해 봤습니다. 가장 뛰어난 모델과 하니스 조합은 평균 70.0%의 성공률을 기록한 반면, 오픈웨이트 모델은 52.4%에 그쳤다는 겁니다. 에이전트들이 사용자에게 필요한 정보를 얻는 데 어려움을 겪어 멀티턴 설정에서 29.5%의 시도가 사용자에게 묻지 않고 끝난다는 단점도 확인됐는데, 장점은 실제 환경에서 도구를 쓸 때 중요한 여러 요소를 안정적으로 시험할 수 있게 되었다는 점입니다.",
            "topic": "실제 세계의 도구 사용 작업을 에이전트가 안전하고 신뢰할 수 있게 수행하는지 평가하기 위해, 여러 서비스와 하니스를 아우르는 멀티버스 벤치마크를 제안한 연구예요.",
            "one_line": "실제 서비스 도구 사용을 평가하는 멀티버스 벤치마크를 개발해 모델 성능을 비교했어요.",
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
              "5"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 안전·평가",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Sohee Yang, Selcuk Gun, Nora Kassner, Rafael Mosquera-G\\'omez, Minsuk Chang, Yennie Jun, Yuan Shangguan, Julie Liu, Idan Heimlich Shtacher, Michele Bevilacqua, Yang Song, Abhijit Rao, Sun Jae Lee, Eric Zhu, Chenmei Li, Palak Jain, Abhirut Gupta, Jifan Zhu, Shashi Narayan, Stephan Lee, Prateek Kolhar",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.37957"
        },
        {
          "canon_id": "2611.37501",
          "title": "CoptV2X: Coupling-Aware Bilevel Optimization for V2X Perception Model Compression and Backend Scheduling",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.37501"
          },
          "published": "2026-11-30",
          "first_seen": "2026-12-01",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "모델 압축과 실행을 따로따로 다뤘더니 한계가 생겼는데요",
            "easy1_desc": "자율주행 차량 통신인 브이투엑스(V2X) 협력 인식을 쓰려면 무거운 모델을 엣지 디바이스에 올려야 하는데 정확도, 지연 시간, 전력을 다 잡기가 어렵거든요. 지금까지는 모델을 가볍게 만드는 압축과 뒤쪽 실행을 따로따로 최적화해 왔다는 말이에요. 그런데 가지치기와 양자화로 연산이 바뀌는데도 실행 환경을 고려하지 않으면 실제 배포에서 이득을 보기 어렵다는 겁니다.",
            "easy2_title": "압축과 실행을 한꺼번에 최적화하는 캅브이투엑스를 만들었습니다",
            "easy2_desc": "그래서 연구진은 하드웨어 특성을 함께 고려해 모델 압축과 실행 일정을 동시에 맞추는 캅브이투엑스(CoptV2X)라는 최적화 프레임워크를 제안했는데요, 바깥쪽 반복문에서는 압축 설정을 찾고 안쪽 반복문에서는 실행을 조율하는 방식이에요. 데이터셋은 다이어르브이투엑스(DAIR-V2X)와 오피브이투엑스(OPV2V)를 각각 1,789개와 2,170개의 샘플로 평가했거든요. 그 결과 엔비디아(NVIDIA) 에이치팔백(H800)에서 지연 시간과 전력 소모를 평균 28.03%와 32.94% 줄였고, 젯슨 에이지엑스 오린(Jetson AGX Orin)에서는 12.94배 빠른 추론 속도를 보였다고 밝혔습니다.",
            "topic": "브이투엑스(V2X) 협력 인식 모델을 효율적으로 배포하기 위해 모델 압축과 백엔드 실행을 함께 최적화하는 프레임워크에 대한 연구예요.",
            "one_line": "브이투엑스 인식 모델의 압축과 실행을 함께 최적화하는 프레임워크를 개발했어요.",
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
          "authors": "Chengzhi Ji, Yuming Ge, ChengZhong Xu, Ziyuan Pu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.37501"
        },
        {
          "canon_id": "2611.36934",
          "title": "Aynaz: Offline, Document-Grounded Explanations of Words and Figures with Small Local Language Models",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.36934"
          },
          "published": "2026-11-30",
          "first_seen": "2026-12-01",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "어려운 단어와 복잡한 그림 때문에 문서 읽기가 막힐 때",
            "easy1_desc": "전문 문서를 읽다 보면 분야마다 뜻이 달라지는 단어나 읽기 힘든 그림을 만나게 되는데요, 보통은 클라우드 AI(인공지능)에 문서를 올려 물어보지만 인터넷 연결이 필요하고 보안 걱정도 생기거든요. 뭔 소리냐면, 기밀 문서나 외부망이 없는 곳에서는 기존 방식을 쓰기 어렵다는 말이에요. 그래서 연구진은 오프라인에서 바로 쓸 수 있는 프로그램이 필요했다고 봤다는 거예요.",
            "easy2_title": "인터넷 없이 내 컴퓨터에서 바로 설명해 주는 오프라인 리더를 만들었어요",
            "easy2_desc": "그래서 연구진은 인터넷 없이 내 컴퓨터에서 돌아가는 무료 데스크톱 리더인 에이낙(Aynaz)을 만들었는데요, 문서 안에서 모르는 단어나 그림을 고르면 그 문맥에 맞춰 뜻과 그림 설명을 바로 보여준다는 겁니다. 모든 과정이 외부 서버를 거치지 않고 내 기기 안에서 움직여서 보안 걱정이 줄어드는 장점이 있는데, 대신 내 컴퓨터의 성능을 쓴다는 점도 같이 따라온다는 겁니다. 쉽게 말하면, 인터넷 연결 없이도 안전하고 빠르게 문서의 뜻을 찾아주는 도구인 셈이에요.",
            "topic": "인터넷 연결 없이 로컬 기기에서 문서 속 단어와 그림을 설명해 주는 에이낙(Aynaz) 시스템의 개발과 성능 평가에 대한 내용이에요.",
            "one_line": "인터넷 없이 실행되는 문서 단어·그림 설명 AI를 만들고 성능을 평가했어요.",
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
          "authors": "Azharul Islam",
          "categories": [
            "cs.AI",
            "cs.CV"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.36934"
        },
        {
          "canon_id": "2611.36930",
          "title": "ESEA: Error-Aware Sparse Expert Allocation for Efficient Diffusion MoE Inference",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.36930"
          },
          "published": "2026-11-30",
          "first_seen": "2026-12-01",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "고정된 전문가를 다 쓰려니 낭비가 생겼는데요",
            "easy1_desc": "연구진은 확산 모델을 키우기 위해 혼합 전문가(MoE) 방식을 쓰는데, 모든 토큰에 똑같은 수의 전문가를 켜다 보니 계산이 낭비된다는 점을 짚었어요. 기존에는 대형 언어 모델(LLM)용 건너뛰기 방식을 썼는데, 이게 확산 모델의 반복적인 잡음 제거 과정을 놓치다 보니 화질이 떨어지는 문제가 생겼다는 거예요. 뭔 소리냐면, 모델의 특성을 고려하지 않고 억지로 적용해서 생기는 한계라는 말입니다. 결국 어디서 오류가 생기는지 그 원인부터 다시 뜯어봐야 했다는 겁니다.",
            "easy2_title": "오류의 성질을 파악해서 동적 프로그래밍으로 해결했습니다",
            "easy2_desc": "그래서 연구진은 오류가 생기는 과정을 분석한 뒤, 훈련 없이 바로 쓸 수 있는 ESEA라는 방식을 제안했는데요. 전문가 사이의 유사도로 라우팅 가중치를 조절해 근사 오차를 줄이고, 동적 프로그래밍으로 정해진 예산 안에서 최적의 전문가를 골라내도록 만들었어요. 이렇게 하면 추론할 때 추가로 드는 부담이 거의 없다는 장점이 있는데요, 대신 사전에 오류 경향을 계산해 두어야 한다는 점도 같이 따라온다는 겁니다. 쉽게 말하면, 성능은 지키면서 계산 낭비만 줄인 셈이에요.",
            "topic": "확산 혼합 전문가(Diffusion MoE) 모델에서 오류 메커니즘을 분석하고, 이를 바탕으로 효율적인 전문가 할당 방식을 제안한 연구예요.",
            "one_line": "확산 MoE 모델을 위한 오류 인지형 전문가 할당 방식을 제안했어요.",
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
          "authors": "Jing Xu, Jiateng Wei, Chenqian Yan, Songwei Liu",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.36930"
        },
        {
          "canon_id": "2611.36897",
          "title": "Implicit Relation Linking for Question Answering over Knowledge Graph",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.36897"
          },
          "published": "2026-11-30",
          "first_seen": "2026-12-01",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "자연어와 지식 그래프를 잇기가 왜 이렇게 어려웠냐면요",
            "easy1_desc": "질문 속 관계를 지식 그래프와 연결하는 과정에서, 자연어의 모호함과 그래프의 부족함 때문에 겉으로 드러나지 않는 숨은 관계가 많았거든요. 기존 방식들은 주로 두 텍스트의 비슷한 점에만 기대다 보니, 한눈에 딱 떨어지지 않는 이런 숨은 관계들을 처리하는 데 한계가 있었다는 말이에요. 뭔 소리냐면, 질문의 뜻이 애매하거나 지식 그래프가 비어 있으면 정확한 연결 고리를 찾기 힘들다는 겁니다. 결국 단순한 텍스트 비교만으로는 복잡한 관계를 짚어내는 데 구멍이 생길 수밖에 없었다는 셈이에요.",
            "easy2_title": "숨은 관계까지 짚어내는 새로운 방식을 내놓았는데요",
            "easy2_desc": "그래서 연구진은 단일 관계가 아니라 지식 그래프 속 여러 관계 경로를 잇는 임알(ImRL)이라는 암시적 관계 연결 방법을 제안했는데요, 텍스트 공간과 그래프 공간의 정보를 함께 맞추는 경로 순위 모델을 썼다는 거예요. 여기에 외부 사전의 지식을 어텐션이 달린 게이트 장치로 넣어 모호한 표현까지 다듬었다고 하는데요, 그 결과 두 개의 벤치마크와 새로 만든 데이터셋에서 여러 기존 최고 수준의 방식들보다 훨씬 뛰어난 성능을 보였다고 주장했어요. 정확도를 높이는 장점이 있는 반면, 복잡한 경로를 다루는 만큼 구조가 더 복잡해진다는 점도 같이 따라온다는 겁니다.",
            "topic": "자연어 질문과 지식 그래프 사이의 숨은 관계를 더 정확히 잇기 위해 텍스트와 구조 정보를 함께 쓰는 새로운 암시적 관계 연결 방법을 제안한 내용이에요.",
            "one_line": "텍스트와 구조 정보를 함께 써서 숨은 관계를 잇는 방법을 제안했어요.",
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
          "authors": "Yao Zhao, Jiacheng Huang, Wei Hu, Qijin Chen, Xiaoxia Qiu, Chengfu Huo, Weijun Ren",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.36897"
        },
        {
          "canon_id": "2611.36664",
          "title": "Tournament on Path: Global Relation Abstraction and Pair-wise Ranking for Knowledge Graph Reasoning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.36664"
          },
          "published": "2026-11-30",
          "first_seen": "2026-12-01",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "지식 그래프 추론에서 한 걸음씩 보다가 길을 잃던 문제",
            "easy1_desc": "대형 언어 모델(LLM)과 지식 그래프(KG)를 합쳐서 여러 단계를 거치는 추론을 해 봤는데요, 기존 방식은 매번 눈앞의 선택만 보고 가지치기를 하거나 후보 점수가 흔들리는 문제가 있었거든요. 뭔 소리냐면, 전체 큰 그림을 보지 못하고 좁은 시야로 움직였다는 말이에요. 쉽게 말하면, 부분만 보다가 중요한 길을 놓치기 십상이었다는 겁니다.",
            "easy2_title": "토너먼트 방식으로 전체 관계를 겨루게 만든 새로운 추론법",
            "easy2_desc": "그래서 연구진은 토너먼트 온 패스(ToP, Tournament on Path)라는 방법을 제안했는데요, 그래프를 개별 엔티티에서 벗어난 관계 경로로 추상화해서 전체를 아우르는 추론을 하도록 만들었어요. 후보를 고를 때는 토너먼트처럼 둘씩 짝지어 겨루게 하는 순위 매기기 방식을 써서 더 단단하게 고를 수 있게 했거든요. 네 가지 벤치마크에서 시험해 봤더니, 기존의 탄탄한 기준 모델들보다 꾸준히 더 좋은 성능을 냈고 다양한 기초 모델에서 크기가 커질 때의 성질도 좋아졌다는 겁니다.",
            "topic": "대형 언어 모델과 지식 그래프를 쓸 때 전체 관계를 추상화하고 쌍별 순위 매기기를 도입해 추론 능력을 높이는 새로운 방식인 토너먼트 온 패스(ToP)를 제안하는 내용이에요.",
            "one_line": "지식 그래프 추론 성능을 높이는 ToP 방법론을 제안하고 평가했어요.",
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
          "authors": "Yihan Wu, Shihao Xiang, Yinan Yu, Shuai Wang",
          "categories": [
            "cs.AI",
            "cs.DB",
            "cs.IR"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.36664"
        },
        {
          "canon_id": "2611.36517",
          "title": "ZETA: Towards Real-time AGI in the Frontier AAA Game with Zeroth Embodied Task Agent",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.36517"
          },
          "published": "2026-11-30",
          "first_seen": "2026-12-01",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "복잡한 게임 속에서 실시간으로 움직이며 긴 계획을 세우는 게 왜 어려웠나",
            "easy1_desc": "연구진이 대형 게임 환경에서 인공 일반 지능(AGI, Artificial General Intelligence)을 시험해 봤는데요, 게임 속 상황에 따라 행동이 너무 복잡하게 바뀌고 실시간 반응과 긴 계획 사이에서 갈등이 생겨서 게임을 오래 이어가기가 힘들었다는 겁니다. 뭔 소리냐면, 바로 앞의 상황에도 빠르게 대처하면서 동시에 멀리 내다보는 계획까지 잡기가 기술적으로 까다로웠다는 말이에요. 쉽게 말하면, 눈앞의 몬스터를 피하면서 전체 게임 엔딩을 향해 완벽하게 달리기 어려웠던 셈이에요.",
            "easy2_title": "빠른 반사와 깊은 생각을 쪼갠 새로운 인공지능을 내놓았습니다",
            "easy2_desc": "그래서 연구진은 시각-언어 모델(Vision-Language Model)인 MOSS-ZETA-preview를 바탕으로 만든 제타(ZETA, Zeroth Embodied Task Agent)라는 일반 목적의 체화 에이전트를 내놨는데요, 눈앞의 빠른 반사 신경을 담당하는 시스템 1과 긴 시간 동안 계획을 짜고 기억을 관리하는 시스템 2를 서로 떼어놓는 이중 시스템 구조를 썼다는 거예요. 이렇게 나눴더니 당장 눈앞의 환경 변화에 바로 대응하면서도 해야 할 일을 잊지 않게 되었다는 말인데요, 결과적으로 그랜드 테프트 오토 5(GTA V, Grand Theft Auto V) 메인 스토리 게임을 20시간 동안 끊김 없이 마쳤다고 합니다.",
            "topic": "대형 게임 환경에서 실시간 반응과 긴 계획을 모두 해내는 이중 시스템 구조의 인공지능 에이전트 제타(ZETA)를 개발했다는 내용이에요.",
            "one_line": "이중 시스템을 쓰는 게임용 인공지능 제타를 개발하고 20시간 플레이를 해냈어요.",
            "topic_tag": "AI 에이전트·도구",
            "limit": "모델 가중치는 공식 모델이 나올 때 제공될 예정입니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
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
              "5",
              "6"
            ],
            "format": [],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Jiahao Lu, Shicheng Fang, Jiajun Chen, Chuanyuan Tan, Chunbiao Feng, JingJing Gong, Yining Zheng, Yuxin Wang, Xipeng Qiu",
          "categories": [
            "cs.AI",
            "cs.CL"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.36517"
        },
        {
          "canon_id": "2611.36371",
          "title": "ProvenanceTrace: Atomic Claim Verification Across Financial and Open-Domain AI Systems",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.36371"
          },
          "published": "2026-11-30",
          "first_seen": "2026-12-01",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "기업에서 AI를 쓰려니 믿고 맡길 근거가 부족하네요",
            "easy1_desc": "기업 정보 시스템에서 거대언어모델(LLM)을 도입하려는 움직임이 커지고 있는데요, 금융처럼 중요한 분야에서는 AI가 내놓은 결과가 맞는지 확인하고 책임을 묻는 과정이 필수적입니다. 그런데 기존의 시스템은 문서 전체 단위로만 출처를 따지다 보니, 구체적으로 어떤 문장이 근거가 있는지 알기 어려운 문제가 있거든요. 쉽게 말하면, AI가 한 말의 낱낱이 맞는지 증명할 방법이 부족해 기업들이 선뜻 도입하지 못하고 있다는 겁니다.",
            "easy2_title": "AI가 한 말을 문장 단위로 쪼개서 근거를 찾아줍니다",
            "easy2_desc": "연구진은 이를 해결하려고 'ProvenanceTrace'라는 통합 프레임워크를 제안했는데요, AI가 내뱉은 답변을 원자 단위의 주장으로 잘게 쪼갠 뒤 각각의 근거를 찾아 연결하거나 근거가 없으면 표시해 주는 방식이에요. 금융 에이전트 시스템과 일반적인 질문 답변 환경에서 시험해 봤더니, 서로 다른 작업 흐름에서도 잘 작동하고 감사 준비를 훨씬 수월하게 만들어 준다는 결과가 나왔거든요. 결과적으로 기업의 거버넌스나 위험 관리 절차와도 잘 맞물려 돌아갈 수 있다는 장점이 있습니다.",
            "topic": "금융 및 기업 환경에서 AI의 신뢰성을 높이기 위해 답변을 문장 단위로 검증하는 ProvenanceTrace 프레임워크를 제안한 연구입니다.",
            "one_line": "AI 답변을 문장 단위로 쪼개 근거를 연결하는 검증 프레임워크를 제안했어요.",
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
          "authors": "Krati Saxena, Bhaskarjit Sarmah, Stefano Pasquali",
          "categories": [
            "cs.AI",
            "cs.CL",
            "q-fin.GN"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.36371"
        },
        {
          "canon_id": "2611.36310",
          "title": "TRU-PULSE: Population Understanding through Longitudinal Synthesis of Evidence",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.36310"
          },
          "published": "2026-11-30",
          "first_seen": "2026-12-01",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "환자들의 긴 기록을 모아 답을 찾아야 하는데 너무 흩어져 있었다",
            "easy1_desc": "실제 임상 데이터는 여러 번 병원을 찾으며 쌓인 긴 기록이라, 앞선 진료 기록과 나중의 결과를 잇는 질문에 답하기가 어렵다고 해요. 왜냐하면 필요한 증거가 시간 순서로 멀리 떨어져 있어서 하나의 메모에는 들어있지 않기 때문인데요. 쉽게 말하면, 퍼즐 조각이 너무 넓은 범위에 흩어져 있어서 한눈에 보기 어렵다는 말이에요.",
            "easy2_title": "환자 여정을 분석하는 에이전트 시스템을 만들어 정확한 답을 뽑아낸다",
            "easy2_desc": "연구진은 TRU-PULSE라는 에이전트 시스템을 만들어 검색과 연구 단계로 나누어 환자 기록에서 통찰을 뽑아내도록 했는데요. 검색 단계로 관련 개념을 찾아 환자 수준의 증거로 묶고, 연구 단계로 이를 따져서 인용과 함께 결과를 내놓는다는 거예요. 실험해 보니 환자 정확도가 1.00이고 메모 정확도가 0.97에 이르는 장점이 있지만, 반대로 데이터가 모자란 질문은 스스로 걸러내야 한다는 점도 함께 나타난다는 겁니다.",
            "topic": "실제 임상 진료 기록의 긴 여정을 바탕으로 흩어진 증거를 모아 임상적 질문에 답하는 인공지능 시스템 TRU-PULSE의 개발과 그 성능에 대한 연구예요.",
            "one_line": "임상 기록에서 흩어진 증거를 모으는 TRU-PULSE 시스템을 개발했어요.",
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
          "authors": "Mohammadmahdi Shokri, Bhargav Shandilya, Mariyam Amir, Ashkan Jeddi, Saman Zarandioon",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.36310"
        },
        {
          "canon_id": "2611.36194",
          "title": "Tracing Whose Voices Survive AI Summarization: An Evidence-Linked Audit Interface for Civic Synthesis",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.36194"
          },
          "published": "2026-11-30",
          "first_seen": "2026-12-01",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "요약문이 매끄러워도 소수의견은 사라지곤 했는데요",
            "easy1_desc": "언어 모델이 회의록을 요약하면 내용이 자연스러워 보여도 단서나 소수의견, 아직 매듭지어지지 않은 의견들이 쏙 빠지기 쉽거든요. 그러니까 요약 결과가 그럴듯해 보여도 실제 원문에서 어떤 목소리가 살아남았는지 확인하기 어렵다는 말이에요. 요약문이 매끄러운 것과 원래 논쟁이 다뤄진 기록이 제대로 반영된 것은 다르다는 겁니다.",
            "easy2_title": "원문 근거를 추적하는 도구를 만들었더니 여러 후보를 보여주게 되었는데요",
            "easy2_desc": "그래서 연구진은 요약문의 문장과 주장이 원문의 어디에서 나왔는지 추적하는 오픈소스 프로그램인 프로비넌스 랩(Provenance Lab)을 만들었는데요, 잘 안 보이거나 빠진 부분도 계속 눈에 띄게 두면서 검토와 수정 과정을 거치게 만들었다는 겁니다. 회의 벤치마크 실험을 해봤더니 의미 기반 검색 모델이 키워드 검색보다 관련 있는 대화록을 더 잘 찾아냈는데요, 모델이 정답 근거 문장을 첫 번째로 꼽은 비율은 55.9%였다고 해요. 첫 번째로 꼽힌 문장만 보지 않고 여러 후보를 같이 보여줘서 검토자가 더 잘 살펴볼 수 있게 만든다는 장점이 있는데, 다만 이런 인터페이스가 진행자가 빠진 내용을 더 잘 찾게 도와주는지는 아직 확실치 않다는 남은 과제도 같이 있다는 겁니다.",
            "topic": "인공지능 요약문에서 원문의 근거와 소수의견이 사라지는 문제를 해결하기 위해, 요약 문장과 원문 출처를 연결해 추적하는 프로그램인 프로비넌스 랩을 소개하고 그 작동 방식을 설명하는 내용이에요.",
            "one_line": "인공지능 요약문의 원문 근거를 추적하는 프로그램을 개발해 성능을 시험했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "이 인터페이스가 진행자가 빠진 내용을 더 많이 찾거나 더 나은 수정을 하도록 돕는지는 여전히 열려 있는 질문으로 남아 있습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
              [
                "point3",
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
          "authors": "Sachit Mahajan",
          "categories": [
            "cs.AI",
            "cs.HC"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.36194"
        },
        {
          "canon_id": "2611.35964",
          "title": "A Semantic Agent Architecture for Sensor Fusion in Multi-Sensor Space Debris Tracking",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.35964"
          },
          "published": "2026-11-30",
          "first_seen": "2026-12-01",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "우주 쓰레기를 추적할 때 센서가 흔들리면 엉뚱한 물체로 헷갈리는 문제가 있었습니다",
            "easy1_desc": "우주 쓰레기를 쫓을 때는 센서가 망가지거나 불확실한 상황에서도 데이터를 잘 묶어야 하는데요, 기존에는 모양이나 위치 같은 기하학적 정보만으로는 복잡한 궤도 교차나 센서 열화를 해결하기가 어려웠다는 겁니다. 뭔 소리냐면, 센서끼리 정보가 엇갈릴 때 무엇이 진짜인지 판단하기가 까다로웠다는 말이에요. 쉽게 말하면, 물체들이 복잡하게 얽힐 때 기존 방식만으로는 헷갈리기 십상이었다는 셈입니다.",
            "easy2_title": "대형 언어 모델과 기존 추적 알고리즘을 합친 에이전트 구조를 만들어 문제를 풀었습니다",
            "easy2_desc": "그래서 연구진은 대형 언어 모델(LLM)의 추론 능력과 고전적인 헝가리안 알고리즘을 결합한 의미 기반 다중 에이전트 구조를 내놨는데요, 광학 및 이벤트 에이전트가 각자 관측값을 평가한 뒤 융합 에이전트가 이를 모아 최종 할당을 수행하는 방식이에요. 이렇게 했더니 헷갈리는 데이터가 줄어들고 후보 검색 공간도 좁아지는 장점이 있는데, 대신 시스템이 복잡해진다는 점도 같이 따라온다는 겁니다.",
            "topic": "우주 쓰레기 추적을 위해 대형 언어 모델과 기존 알고리즘을 섞은 의미 기반 다중 에이전트 구조를 제안하고 그 성능을 평가한 연구예요.",
            "one_line": "우주 쓰레기 추적을 위한 의미 기반 다중 에이전트 구조를 제안하고 평가했어요.",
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
              "easy2_title 한 줄 아님/너무 김(47자)"
            ],
            "flags": [],
            "tag": "AI 에이전트·도구",
            "limit_ok": null,
            "show_limit": false
          },
          "authors": "Sergio Ram\\'irez-Gallego",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.35964"
        },
        {
          "canon_id": "2611.35886",
          "title": "SudoBench: A Contextual Authorization Benchmark for LLM Agents",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.35886"
          },
          "published": "2026-11-30",
          "first_seen": "2026-12-01",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "에이전트가 권한 정보도 모른 채 일을 하려니 문제가 생겼습니다",
            "easy1_desc": "연구진이 오픈클로(OpenClaw) 계열의 에이전트 런타임들을 감사해 봤는데요, 메시지가 에이전트에 닿는지 여부만 확인하고 지시 사항을 평문으로 모델에 넘겨서 모델이 충분한 증거도 없이 권한 결정을 내리게 된다는 거예요. 뭔 소리냐면, 누가 지시를 내렸고 그쪽이 무엇을 해도 되는지 모른 채 일을 시킨다는 말입니다. 그래서 모델이 양쪽 방향으로 다 실패하는 모습을 보였다고 하네요.",
            "easy2_title": "권한 정보를 쥐여주니 나아졌지만 여전히 허점이 남아 있습니다",
            "easy2_desc": "그래서 연구진은 135개의 쌍으로 이루어진 시나리오 벤치마크인 수도벤치(SudoBench)를 만들어 평가해 봤는데요, 각 도구 결과에 출처 라벨을 붙이고 사용자의 권한 목록을 줬더니 공동 통과율이 49%까지 올랐다는 겁니다. 하지만 권한이 있는 요청 중 평균 37%는 여전히 모델이 실패한다는 단점도 있는데요, 모든 무단 호출을 막는 오라클을 써도 공동 통과율이 63%에 그친다는 장단점이 같이 따라온다는 겁니다.",
            "topic": "대형 언어 모델(LLM) 에이전트가 권한 맥락 없이 동작할 때 발생하는 보안 문제를 평가하기 위해 수도벤치(SudoBench)를 제안하고 그 한계를 분석한 연구예요.",
            "one_line": "대형 언어 모델 에이전트의 권한 검증 평가를 위한 수도벤치를 제안했어요.",
            "topic_tag": "AI 안전·평가",
            "limit": "권한이 있는 요청에서 모델이 여전히 실패하는 문제는 여전히 해결해야 할 열린 과제로 남아 있습니다."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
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
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Vincent Siu, Tianneng Shi, Shangding Gu, Zhun Wang, Dawn Song, Chenguang Wang",
          "categories": [
            "cs.AI",
            "cs.CR"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.35886"
        },
        {
          "canon_id": "2611.35853",
          "title": "Latent Distribution Modeling for Source Localization under Training-Inference Observation Mismatch",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.35853"
          },
          "published": "2026-11-30",
          "first_seen": "2026-12-01",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "훈련할 때는 전체 과정을 보고 쓸 때는 순간만 보게 되는 문제가 있더라고요",
            "easy1_desc": "소셜 네트워크에서 정보가 퍼져 나간 출처를 찾는 연구를 해 봤는데요. 학습할 때는 시간에 따라 전파되는 전체 기록을 쓰지만, 실제 쓸 때는 시간 지연 때문에 딱 한 순간의 상태만 보게 된다는 겁니다. 이렇게 둘 사이에 차이가 생기면 성능이 떨어지게 되는데요. 쉽게 말하면 공부할 때는 교과서를 다 보고 시험은 찢어진 한 장으로 보는 셈이라는 말이에요.",
            "easy2_title": "학습한 확산 모델을 사전 정보로 써서 차이를 줄여 봤습니다",
            "easy2_desc": "그래서 연구진은 시간 정보를 반영해 잠재 분포를 다듬고 잠재 확산 모델(latent diffusion model)을 훈련하는 방식을 제안했는데요. 실제 추론할 때 이 모델을 사전 분포(distributional prior)로 써서 단일 상태의 표현을 전체 전파 분포 쪽으로 맞추도록 적응시킨다는 겁니다. 성능이 좋아진다는 장점이 있는데, 대신 모델을 따로 훈련하고 적응시켜야 하는 복잡함도 같이 따라온다는 겁니다.",
            "topic": "훈련과 추론 과정에서 관측 정보가 서로 달라서 생기는 성능 저하 문제를 해결하기 위해 시공간 전파 특성을 활용하는 잠재 분포 모델링 기법을 제안한 연구예요.",
            "one_line": "관측 불일치 문제를 해결하는 TGLR 기법을 제안하고 성능을 평가했어요.",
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
          "authors": "Dongpeng Hou, Junqing Zhao, Chao Gao, Xianghua Li, Zhen Han, Andrey Leonidov, A. M. Raigorodskii",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.35853"
        },
        {
          "canon_id": "2611.35600",
          "title": "DATUM: A System of Syntactic Kernel and Semantic Wrapper for Trustworthy LLM Spatial Reasoning",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.35600"
          },
          "published": "2026-11-30",
          "first_seen": "2026-12-01",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "공간 추론에는 수학 증명 같은 검증 장치가 없었다",
            "easy1_desc": "인공지능이 만든 수학 증명은 리인 같은 형식 커널로 믿을 수 있지만, 공간 추론에는 그런 장치가 없었는데요. 연구진은 대형 언어 모델의 공간 추론을 형식적으로 검증하는 데이터움이라는 시스템을 만들어 봤습니다. 질문과 추론을 형식적인 공간 문장으로 바꾸고 모호한 표현을 쪼개서 확인하는 방식이에요. 쉽게 말하면, AI가 공간을 맞게 생각했는지 꼼꼼히 따져보는 검사 도구를 셈이에요.",
            "easy2_title": "데이터움을 써서 공간 추론 오류를 정확히 찾아내고 고치게 했다",
            "easy2_desc": "그래서 데이터움은 고정된 규칙으로 각 문장을 확인해서 오류 보고서를 내놓는데요, 이를 통해 대형 언어 모델이 스스로 오류를 고치게 만들었다는 겁니다. 585개의 공간 질문답변 작업에서 F1 점수 0.95와 85퍼센트에서 87퍼센트의 커버리지로 잘못된 결론을 찾아냈는데요. 기존 방법보다 정확하다는 장점이 있는데, 대신 시스템이 처리하는 과정이 복잡해질 수 있다는 점도 같이 따라온다는 겁니다.",
            "topic": "대형 언어 모델의 공간 추론을 형식적으로 검증하기 위해 구문 커널과 의미론적 래퍼를 결합한 데이터움 시스템을 개발한 연구예요.",
            "one_line": "대형 언어 모델의 공간 추론 검증을 위한 데이터움 시스템을 개발했어요.",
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
          "authors": "Zhangyu Wang",
          "categories": [
            "cs.AI"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.35600"
        },
        {
          "canon_id": "2611.35373",
          "title": "Customer Segmentation and Purchase Prediction Using Explainable AI",
          "field": "cs.AI",
          "sources": [
            "cs.AI"
          ],
          "links": {
            "arxiv": "https://arxiv.org/abs/2611.35373"
          },
          "published": "2026-11-30",
          "first_seen": "2026-12-01",
          "backlog": true,
          "hf_upvotes": null,
          "score": 0.0,
          "score_why": "가점 없음",
          "state": "풀이 끝",
          "keywords": [],
          "ai": {
            "easy1_title": "고객을 무리 지어 나누는 것과 개별 예측은 다르다는 걸 확인해 봤습니다",
            "easy1_desc": "연구진은 10,000개의 고객 기록을 바탕으로 고객을 집단으로 나누는 분석이 실제 개인별 구매 예측 성능을 저절로 높여 주지는 않는다는 점을 조사했는데요. 네 가지 분류 모델과 5겹 교차 검증을 써서 데이터를 살펴봤더니, 원래 특성을 그대로 쓰는 것과 집단 중심점과의 거리를 쓰는 방식 사이에 어떤 차이가 나는지 드러났다는 겁니다. 뭔 소리냐면, 단순히 고객을 그룹으로 묶는 것만으로는 개별 사용자의 행동을 맞히는 능력이 바로 좋아지지 않을 수도 있다는 말이에요. 쉽게 말하면, 설명력 있는 분류 작업과 예측 성능이 항상 똑같이 움직이지는 않는 셈이라는 겁니다.",
            "easy2_title": "랜덤 포레스트 모델로 실험해 보니 거리 측정 방식에 따라 성능이 조금씩 달라졌습니다",
            "easy2_desc": "그래서 연구진은 8,000개의 학습 데이터와 2,000개의 테스트 데이터를 나누어 실험을 진행했는데요. 원래 특성을 썼을 때는 평균 AUROC가 0.8500이었는데, 중심점 거리를 썼을 때는 0.8528로 나오고 무작위 닻(random-anchor) 거리를 썼을 때는 0.8530으로 나왔다는 겁니다. SHAP 같은 설명 가능한 인공지능(XAI, Explainable AI) 도구를 써서 모델이 지출과 구매 이력에 얼마나 의존하는지 확인해 봤다는 장점이 있는데요, 대신 이 결과가 인공적으로 만든 가상의 데이터 분포에만 묶여 있다는 한계도 같이 따라온다는 겁니다.",
            "topic": "가상으로 만든 10,000개의 고객 데이터를 바탕으로 고객 세분화와 구매 예측 성능 사이의 관계를 인공지능 모델과 설명 가능한 기법으로 분석한 연구예요.",
            "one_line": "가상 고객 데이터를 이용해 군집 분석과 구매 예측의 차이를 분석했어요.",
            "topic_tag": "AI 모델·학습법",
            "limit": "이번 연구의 결론은 맞춤 제작된 가상 데이터 분포에만 조건이 걸려 있어서, 실제 관측된 개별 고객에게도 똑같이 효과가 있는지는 증명하지 못했다는 거예요."
          },
          "check": {
            "evidence": [
              [
                "easy1",
                true
              ],
              [
                "easy2",
                true
              ],
              [
                "topic",
                true
              ],
              [
                "point1",
                true
              ],
              [
                "point2",
                true
              ],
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
            "limit_ok": true,
            "show_limit": true
          },
          "authors": "Tsion Melkamu Abay, Melkamu Abay Mersha",
          "categories": [
            "cs.AI",
            "cs.CE",
            "cs.CL",
            "cs.CY",
            "cs.LG"
          ],
          "comments": null,
          "pdf": "https://arxiv.org/pdf/2611.35373"
        }
      ],
      "backlog": {
        "n_waiting_all": 244,
        "oldest_day": "2026-12-01",
        "n_dropped_today": 0,
        "n_backlog_done_today": 26
      },
      "sources": [
        {
          "name": "arXiv AI(cs.AI)",
          "field": "cs.AI",
          "got": 113,
          "new_cards": 113
        },
        {
          "name": "arXiv 전력·제어(eess.SY)",
          "field": "eess.SY",
          "got": 18,
          "new_cards": 18
        },
        {
          "name": "허깅페이스 오늘의 논문",
          "field": "허깅페이스",
          "got": 50,
          "new_cards": 45
        },
        {
          "name": "arXiv 핵융합(검색)",
          "field": "다학제검색",
          "got": 8,
          "new_cards": 9
        },
        {
          "name": "arXiv 초전도(검색)",
          "field": "다학제검색",
          "got": 6,
          "new_cards": 9
        },
        {
          "name": "arXiv 뇌과학·BCI(검색)",
          "field": "다학제검색",
          "got": 8,
          "new_cards": 9
        }
      ],
      "calls": {
        "summary": {
          "val": 210,
          "source": "v2_secretary/결과/논문/2026-12-05_논문.json"
        },
        "flow": {
          "val": 2,
          "source": "v2_secretary/결과/논문/2026-12-05_논문.json"
        },
        "failed": {
          "val": 0,
          "source": "v2_secretary/결과/논문/2026-12-05_논문.json"
        },
        "http429": {
          "val": 0,
          "source": "v2_secretary/결과/논문/2026-12-05_논문.json"
        }
      },
      "cap": {
        "val": 210,
        "source": "v2_secretary/결과/논문/2026-12-05_논문.json"
      },
      "secs": {
        "val": 1603,
        "source": "v2_secretary/결과/논문/2026-12-05_논문.json"
      },
      "no_ai": false,
      "notes": [
        "1차 출처 몫: eess.SY 0/27 · cs.AI 21/21 · 허깅페이스 0/18 · 다학제검색 0/60 · 이월 39편"
      ],
      "source": "v2_secretary/결과/논문/2026-12-05_논문.json",
      "abstracts": {
        "file": "panel_abstracts.js",
        "n": 210,
        "source": "v2_secretary/결과/논문/초록/2026-12-05.json"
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
        "line_out": "내보냄: 수집 대상 38곳 (v2_secretary/결과/2026-12-06_하루_전체.md)",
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
        "line_out": "내보냄: 오늘 들어온 글 1236건 (v2_secretary/결과/문앞/2026-12-06_문앞교통정리_길별.json)",
        "metrics": {
          "in": 38,
          "out": 1236,
          "calls": 0,
          "secs": 62.5,
          "num_source": "v2_secretary/결과/문앞/2026-12-06_문앞교통정리_길별.json"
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
        "line_in": "받음: 들어온 글 1236건 (새 글 267 + 이미 본 글 969)",
        "line_rule": "규칙: gate_rules/길_규칙.txt · 관심_키워드.txt · 반키워드.txt (AI 0콜)",
        "line_out": "내보냄: 거푸집1 0 · 거푸집2 5 · 뉴스 185 · 제외 64 · 논문T 8 · 모름 5",
        "metrics": {
          "in": 1236,
          "out": 267,
          "calls": 0,
          "secs": 33.5,
          "num_source": "v2_secretary/결과/문앞/2026-12-06_문앞교통정리_길별.json"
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
        "line_in": "받음: 문 앞 제외 규칙에 걸린 글 64건",
        "line_rule": "규칙: exclude.py + gate_rules/되살리기.txt (관심 키워드 든 글 표시)",
        "line_out": "내보냄: 결과/제외보관함/제외보관함.csv (13621행 누적)",
        "metrics": {
          "in": 64,
          "out": 64,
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
        "line_out": "내보냄: 한은 표 61행 · FRED 표 52행 · DART 표 0행(오늘)",
        "metrics": {
          "in": 0,
          "out": 52,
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
        "line_out": "내보냄: 일정 27개 · 60일 안 5개 (결과/일정/2026-12-06_거시일정.json)",
        "metrics": {
          "in": 27,
          "out": 5,
          "calls": 0,
          "secs": 2.4,
          "num_source": "v2_secretary/결과/일정/2026-12-06_거시일정.json"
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
        "line_out": "내보냄: 오늘 받기 1번 · 장부 새 줄 5개 · 새벽: 지표 21/21 받음 · 새 줄 5개 · 12.2초",
        "metrics": {
          "in": 1,
          "out": 5,
          "calls": 0,
          "secs": 12.2,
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
        "line_out": "내보냄: 핵심 기사 19개 · 본문 16 · 옛 내용 의심 0 (결과/본문/2026-12-06_핵심기사.json)",
        "metrics": {
          "in": 19,
          "out": 16,
          "calls": 0,
          "secs": 31.2,
          "num_source": "v2_secretary/결과/본문/2026-12-06_핵심기사.json"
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
        "line_out": "내보냄: 오늘 DART 표 0건 · 한은 0건 · FRED 52종",
        "metrics": {
          "in": 0,
          "out": 0,
          "calls": 0,
          "secs": 3.7,
          "num_source": "v2_secretary/결과/거푸집1/2026-12-06_거푸집1.md"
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
        "line_in": "받음: 문 앞 거푸집2 길 5건 (보도자료·리포트·연방관보)",
        "line_rule": "규칙: body.py 본문 추출(0콜) → plate2.py 글당 AI 1콜 요약 + 파이썬 원문·숫자 대조 검사",
        "line_out": "내보냄: 오늘 요약 2건 (결과/거푸집2/2026-12-06_거푸집2.md)",
        "metrics": {
          "in": 5,
          "out": 2,
          "calls": 2,
          "secs": 14.1,
          "num_source": "v2_secretary/결과/거푸집2/2026-12-06_거푸집2.md"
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
        "line_in": "받음: 문 앞 뉴스 길 185건",
        "line_rule": "규칙: news.py 하루 AI 2콜(A·B 독립 묶기 대조) + 없는 숫자·중복 검사",
        "line_out": "내보냄: 사건 9개 묶음 (결과/뉴스/2026-12-06_뉴스사건.json)",
        "metrics": {
          "in": 185,
          "out": 9,
          "calls": 2,
          "secs": 10.3,
          "num_source": "v2_secretary/결과/뉴스/2026-12-06_뉴스사건.json"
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
        "line_in": "받음: [12월 5일(어제) 논문 — 이 화면 기준일(2026-12-06)보다 앞선 날, 오늘 논문은 논문 풀이 뒤] 새벽 바퀴 5-1(0콜)이 모으기 원본(arXiv·허깅페이스)으로 만든 새 논문 카드 184편",
        "line_rule": "규칙: papers.py — 새벽 카드(0콜) → 새벽 바퀴가 끝나면 바로 v2-papers(백업 12:07·14:07)가 점수 순으로 편당 AI 1콜 풀이 + 근거 문장 원문 대조 (gate_rules/논문_설정·주제·키워드.txt)",
        "line_out": "내보냄: 풀이 210편(새 카드 184 + 밀린 카드 26) · 새 카드 중 대기 0편 · AI 212콜(그날 합계) · 논문 파일 마지막으로 쓴 시각 2026-12-05 15:42 (v2_secretary/결과/논문/2026-12-05_논문.json)",
        "metrics": {
          "in": 184,
          "out": 210,
          "calls": 212,
          "secs": 1603.0,
          "num_source": "v2_secretary/결과/논문/2026-12-05_논문.json"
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
        "line_out": "내보냄: 지표 20/20개 해석 · 공통 기준일 2026-12-04 (결과/해석/2026-12-06_해석.json)",
        "metrics": {
          "in": 20,
          "out": 20,
          "calls": 0,
          "secs": 1.0,
          "num_source": "v2_secretary/결과/해석/2026-12-06_해석.json"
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
        "line_out": "내보냄: 누적 연설 브리핑 32편 (결과/연준연설/)",
        "metrics": {
          "in": 32,
          "out": 32,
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
        "line_out": "내보냄: 흐름 5개 · 카드 291장 · 검사 문제 0 · AI 4콜(실패 0) (data/flows/2026-12-06.json)",
        "metrics": {
          "in": 291,
          "out": 5,
          "calls": 4,
          "secs": 100.0,
          "num_source": "v2_secretary/data/flows/2026-12-06.json"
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
        "line_out": "내보냄: 후보 187개 중 11개 고름 · AI 3콜",
        "metrics": {
          "in": 187,
          "out": 11,
          "calls": 3,
          "secs": 39.1,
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
        "line_out": "내보냄: 결과/2026-12-06_하루_전체.md 외 5종 결과지",
        "metrics": {
          "in": 6,
          "out": 6,
          "calls": 0,
          "secs": 0.1,
          "num_source": "v2_secretary/결과/2026-12-06_하루_전체.md"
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
        "line_in": "받음: 2026-12-06 결과 파일들 + runs.jsonl + calls.jsonl + 구간_주소표.md",
        "line_rule": "규칙: export_panel.py 세기와 옮겨 적기 (새 공식 없음, AI 0콜)",
        "line_out": "내보냄: v2_secretary/결과/화면/panel.json",
        "metrics": {
          "in": 1236,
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
        "line_out": "내보냄: 후보 187줄(data/picks/2026-12-06_후보.jsonl) · 고른 것 11줄(data/picks.jsonl)",
        "metrics": {
          "in": 187,
          "out": 11,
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
          "num_source": "v2_secretary/결과/문앞/2026-12-06_문앞교통정리_길별.json"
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
        "line_out": "내보냄: 새벽 바퀴 04:13 시작 · 312초 · AI 19콜 · ok",
        "metrics": {
          "in": 1,
          "out": 1,
          "calls": 19,
          "secs": 312.0,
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
