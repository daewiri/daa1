/**
 * 동적 자산배분(Dynamic Asset Allocation) 큐레이션 웹 앱 데이터
 * - 별도 빌드 도구 없이 브라우저에서 바로 동작하도록 전역 상수로 제공합니다.
 */

window.DAA_DATA = {
  strategies: [
    { id: 'all', label: '전체 전략' },
    { id: 'VAA', label: 'VAA' },
    { id: 'BAA', label: 'BAA' },
    { id: 'DAA', label: 'DAA' },
    { id: 'HAA', label: 'HAA' },
    { id: 'LAA', label: 'LAA' },
    { id: 'GEM', label: '듀얼모멘텀' },
    { id: 'GENERAL', label: '이론/비교' }
  ],

  curatedVideos: [
    {
      id: 'v1',
      youtubeId: null,
      searchQuery: 'BAA 동적자산배분 카나리아 자산 13612W',
      title: 'BAA(Bold Asset Allocation) 완벽 정리: 카나리아 4개 자산으로 하락장 피하는 법',
      channel: '퀀트투자 연구소',
      publishedAt: '2026-11-28',
      duration: '18:42',
      views: '4.2만',
      strategy: 'BAA',
      sentiment: 'positive',
      positiveCount: 412,
      negativeCount: 38,
      summary: '켈러(Wouter Keller)의 BAA-G4 및 G12 모델을 한국 투자자 관점에서 백테스트하고, 카나리아 자산(SPY, VEA, VWO, BND)의 13612W 모멘텀 계산법을 설명합니다.',
      tags: ['BAA', '카나리아자산', '모멘텀']
    },
    {
      id: 'v2',
      youtubeId: null,
      searchQuery: '동적자산배분 단점 휩쏘 거래비용 횡보장',
      title: '동적 자산배분의 함정? 2022~2026 횡보장에서 잦은 매매와 슬리피지 분석',
      channel: '현실적인 ETF',
      publishedAt: '2026-11-21',
      duration: '14:15',
      views: '2.9만',
      strategy: 'GENERAL',
      sentiment: 'negative',
      positiveCount: 145,
      negativeCount: 289,
      summary: '박스권 및 금리 변동성 구간에서 월간 리밸런싱 전략이 겪는 휩쏘(Whipsaw) 손실, 세금 및 환전 수수료 누적 문제를 실제 계좌 사례로 점검합니다.',
      tags: ['휩쏘', '거래비용', '비판적시각']
    },
    {
      id: 'v3',
      youtubeId: null,
      searchQuery: 'HAA 하이브리드 자산배분 TIP 카나리아',
      title: 'HAA(Hybrid Asset Allocation) 전략 실전 적용기: TIP 카나리아의 위력',
      channel: '월급쟁이 퀀트',
      publishedAt: '2026-11-12',
      duration: '21:08',
      views: '3.7만',
      strategy: 'HAA',
      sentiment: 'positive',
      positiveCount: 368,
      negativeCount: 44,
      summary: '물가연동채(TIP)를 카나리아로 사용하는 HAA 전략의 구조와 TLT, PDBC, VNQ 등 8개 공격자산 분산 효과를 20년 백테스트로 검증합니다.',
      tags: ['HAA', 'TIP', '인플레이션방어']
    },
    {
      id: 'v4',
      youtubeId: null,
      searchQuery: 'VAA 동적자산배분 단점 S&P500 비교',
      title: 'VAA 공격형 vs 방어형 전환 타이밍, 정말 S&P500 단순 보유보다 나을까?',
      channel: '인덱스 마스터',
      publishedAt: '2026-10-30',
      duration: '16:50',
      views: '5.1만',
      strategy: 'VAA',
      sentiment: 'negative',
      positiveCount: 198,
      negativeCount: 310,
      summary: '강세장에서 동적 자산배분이 현금/채권으로 일찍 대피해 수익률을 깎아먹는 기회비용 문제를 S&P500 적립식 투자와 비교 분석합니다.',
      tags: ['VAA', '기회비용', 'S&P500비교']
    },
    {
      id: 'v5',
      youtubeId: null,
      searchQuery: 'LAA 게으른 자산배분 실업률 200일선',
      title: 'LAA(Lethargic Asset Allocation) 초보자용 세팅: 1년에 1~2번만 리밸런싱!',
      channel: '느긋한 자산배분',
      publishedAt: '2026-10-18',
      duration: '12:34',
      views: '2.4만',
      strategy: 'LAA',
      sentiment: 'positive',
      positiveCount: 274,
      negativeCount: 31,
      summary: '고정 자산 75%(IWD, GLD, IEF)와 미국 실업률·S&P500 200일선 기반 타이밍 자산 25%(QQQ vs SHY)로 잦은 매매 스트레스를 줄이는 방법을 소개합니다.',
      tags: ['LAA', '실업률지표', '저빈도매매']
    },
    {
      id: 'v6',
      youtubeId: null,
      searchQuery: 'DAA 방어형 자산배분 VWO BND 카나리아',
      title: 'DAA(Defensive Asset Allocation) 카나리아 2종으로 MDD -12% 이내 방어하기',
      channel: '자산배분 아카데미',
      publishedAt: '2026-10-05',
      duration: '19:27',
      views: '1.9만',
      strategy: 'DAA',
      sentiment: 'positive',
      positiveCount: 221,
      negativeCount: 29,
      summary: 'VWO와 BND 두 카나리아 자산의 상태에 따라 안전자산(SHY, IEF, LQD) 비중을 0%, 50%, 100%로 조절하는 DAA 핵심 로직을 해설합니다.',
      tags: ['DAA', 'MDD방어', 'VWO_BND']
    },
    {
      id: 'v7',
      youtubeId: null,
      searchQuery: '듀얼모멘텀 GEM 게리 안토나치 ETF',
      title: '게리 안토나치 듀얼 모멘텀(GEM) 한국형 ETF(KODEX/TIGER)로 구현하기',
      channel: '연금저축 퀀트',
      publishedAt: '2026-09-22',
      duration: '15:11',
      views: '3.3만',
      strategy: 'GEM',
      sentiment: 'positive',
      positiveCount: 295,
      negativeCount: 41,
      summary: '절대 모멘텀과 상대 모멘텀을 결합한 GEM 전략을 ISA 및 연금저축 계좌에서 국내 상장 미국/선진국/채권 ETF로 운용하는 실전 가이드입니다.',
      tags: ['듀얼모멘텀', '연금저축', '국내ETF']
    },
    {
      id: 'v8',
      youtubeId: null,
      searchQuery: '동적자산배분 과최적화 백테스트 한계',
      title: '카나리아 자산배분 과최적화(Overfitting) 논란: 미래에도 통할까?',
      channel: '통계와 투자',
      publishedAt: '2026-09-10',
      duration: '17:04',
      views: '2.1만',
      strategy: 'GENERAL',
      sentiment: 'negative',
      positiveCount: 112,
      negativeCount: 215,
      summary: '13612W 가중치와 특정 카나리아 ETF 조합이 과거 데이터에 과최적화되었을 가능성을 몬테카를로 시뮬레이션으로 검증합니다.',
      tags: ['과최적화', '백테스트한계', '통계검증']
    },
    {
      id: 'v9',
      youtubeId: null,
      searchQuery: '동적자산배분 VAA BAA HAA 수익률 비교',
      title: '2026년 하반기 동적 자산배분 총결산: VAA vs BAA vs HAA 수익률 비교',
      channel: '퀀트투자 연구소',
      publishedAt: '2026-12-02',
      duration: '24:10',
      views: '1.6만',
      strategy: 'BAA',
      sentiment: 'positive',
      positiveCount: 184,
      negativeCount: 22,
      summary: '2026년 한 해 동안 주요 동적 자산배분 전략들의 월별 전환 시점과 실제 누적 수익률, 최대 낙폭을 한눈에 비교합니다.',
      tags: ['2026결산', '전략비교', '수익률']
    },
    {
      id: 'v10',
      youtubeId: null,
      searchQuery: '주식 채권 동반 하락 동적자산배분 BIL',
      title: '채권과 주식이 같이 빠질 때 동적 자산배분도 위험하다: 현금 비중의 중요성',
      channel: '매크로 인사이트',
      publishedAt: '2026-12-04',
      duration: '13:48',
      views: '1.2만',
      strategy: 'DAA',
      sentiment: 'negative',
      positiveCount: 88,
      negativeCount: 134,
      summary: '금리 급등기에는 안전자산인 중장기 채권(IEF, TLT)도 손실이 발생하므로 초단기채(BIL, SHY) 비중을 확보해야 하는 이유를 짚어봅니다.',
      tags: ['채권동반하락', 'BIL', '리스크관리']
    }
  ],

  /**
   * 주/월/년 단위 동적 자산배분 긍정·부정 반응 비율 시계열
   * (커뮤니티 댓글 + 영상 반응 + 사용자 투표가 합산되어 표시됩니다)
   */
  sentimentSeries: {
    week: [
      { label: '10월 3주', positive: 64, negative: 36, total: 420, note: '하락 변동성 방어 호평' },
      { label: '10월 4주', positive: 58, negative: 42, total: 510, note: '리밸런싱 휩쏘 우려 증가' },
      { label: '11월 1주', positive: 61, negative: 39, total: 485, note: 'BAA 공격 전환 논의 활발' },
      { label: '11월 2주', positive: 69, negative: 31, total: 630, note: 'HAA 분산 효과 재평가' },
      { label: '11월 3주', positive: 54, negative: 46, total: 590, note: '거래비용·세금 논쟁' },
      { label: '11월 4주', positive: 72, negative: 28, total: 740, note: '연말 포트폴리오 안정성' },
      { label: '12월 1주', positive: 68, negative: 32, total: 680, note: '12월 리밸런싱 시그널 주목' }
    ],
    month: [
      { label: '2026.06', positive: 62, negative: 38, total: 1840, note: '상반기 결산: 방어력 긍정적' },
      { label: '2026.07', positive: 57, negative: 43, total: 1920, note: '여름 랠리 소외감(부정 증가)' },
      { label: '2026.08', positive: 66, negative: 34, total: 2150, note: '급락장 회피로 신뢰 회복' },
      { label: '2026.09', positive: 55, negative: 45, total: 2010, note: '과최적화 논쟁 확산' },
      { label: '2026.10', positive: 63, negative: 37, total: 2290, note: 'LAA/DAA 저빈도 전략 관심' },
      { label: '2026.11', positive: 70, negative: 30, total: 2640, note: 'BAA/HAA 월간 성과 호조' },
      { label: '2026.12', positive: 68, negative: 32, total: 1420, note: '연말 리밸런싱 진행 중' }
    ],
    year: [
      { label: '2021', positive: 74, negative: 26, total: 14200, note: '강세장+퀀트 붐' },
      { label: '2022', positive: 79, negative: 21, total: 22800, note: '하락장 방어로 극찬' },
      { label: '2023', positive: 52, negative: 48, total: 18500, note: '빅테크 랠리 소외로 비판 증가' },
      { label: '2024', positive: 60, negative: 40, total: 21300, note: 'BAA/HAA 세대교체' },
      { label: '2025', positive: 65, negative: 35, total: 24100, note: '변동성 장세 속 재조명' },
      { label: '2026', positive: 66, negative: 34, total: 19850, note: '연금계좌 실전 적용 확산' }
    ]
  },

  /**
   * 월별 주요 동적 자산배분 적용 전략 스냅샷
   * - 실제 매매 자문이 아닌 전략 로직 기반의 월간 시그널 요약 데이터입니다.
   */
  monthlyStrategies: {
    '2026-12': {
      monthLabel: '2026년 12월',
      marketContext: '미국 대형주(SPY)와 금(GLD) 모멘텀 양호, 신흥국(VWO) 혼조세, 물가연동채(TIP) 플러스 전환으로 전략별 공격/혼합 시그널 혼재',
      strategies: [
        {
          id: 'VAA-G4',
          name: 'VAA (G4 공격형)',
          fullName: 'Vigilant Asset Allocation',
          regime: 'defensive',
          regimeLabel: '방어 모드 (위험 회피)',
          canaryStatus: [
            { ticker: 'SPY', score: '+2.4%', ok: true },
            { ticker: 'EFA', score: '+0.8%', ok: true },
            { ticker: 'EEM', score: '-1.3%', ok: false },
            { ticker: 'AGG', score: '-0.4%', ok: false }
          ],
          allocations: [
            { ticker: 'IEF', name: '미국 중기국채 (7-10년)', weight: 100 }
          ],
          rationale: '공격자산 4개(SPY, EFA, EEM, AGG) 중 하나라도 13612W 모멘텀이 0 이하이면 즉시 안전자산(LQD, IEF, SHY 중 최고 모멘텀 1종)으로 100% 대피합니다.'
        },
        {
          id: 'BAA-G4',
          name: 'BAA (G4 카나리아)',
          fullName: 'Bold Asset Allocation',
          regime: 'offensive',
          regimeLabel: '공격 모드 (위험 선호)',
          canaryStatus: [
            { ticker: 'SPY', score: '+3.1%', ok: true },
            { ticker: 'VEA', score: '+1.2%', ok: true },
            { ticker: 'VWO', score: '+0.5%', ok: true },
            { ticker: 'BND', score: '+0.3%', ok: true }
          ],
          allocations: [
            { ticker: 'QQQ', name: '나스닥 100 (또는 SPY)', weight: 100 }
          ],
          rationale: '카나리아 4개 자산(SPY, VEA, VWO, BND)이 모두 13612W 플러스(+)를 유지하여 공격 모드 진입. G4 공격자산 중 상대 모멘텀 1위 자산에 100% 배분합니다.'
        },
        {
          id: 'BAA-G12',
          name: 'BAA (G12 분산형)',
          fullName: 'Bold Asset Allocation G12',
          regime: 'offensive',
          regimeLabel: '공격 모드 (상위 6종 분산)',
          canaryStatus: [
            { ticker: 'SPY', score: '+3.1%', ok: true },
            { ticker: 'VEA', score: '+1.2%', ok: true },
            { ticker: 'VWO', score: '+0.5%', ok: true },
            { ticker: 'BND', score: '+0.3%', ok: true }
          ],
          allocations: [
            { ticker: 'QQQ', name: '나스닥 100', weight: 17 },
            { ticker: 'SPY', name: '미국 대형주', weight: 17 },
            { ticker: 'IWM', name: '미국 소형주', weight: 17 },
            { ticker: 'GLD', name: '금 현물', weight: 17 },
            { ticker: 'DBC', name: '원자재', weight: 16 },
            { ticker: 'TLT', name: '미국 장기국채', weight: 16 }
          ],
          rationale: '카나리아 4개 모두 양수일 때 12개 공격자산 중 12개월 단순이동평균(SMA12) 대비 모멘텀 상위 6개 자산에 균등 분산(각 약 16.7%)합니다.'
        },
        {
          id: 'HAA',
          name: 'HAA (하이브리드)',
          fullName: 'Hybrid Asset Allocation',
          regime: 'offensive',
          regimeLabel: '공격 모드 (상위 4종)',
          canaryStatus: [
            { ticker: 'TIP', score: '+1.4%', ok: true }
          ],
          allocations: [
            { ticker: 'SPY', name: '미국 대형주', weight: 25 },
            { ticker: 'IWM', name: '미국 소형주', weight: 25 },
            { ticker: 'PDBC', name: '원자재', weight: 25 },
            { ticker: 'VEA', name: '선진국 주식', weight: 25 }
          ],
          rationale: '유일한 카나리아인 물가연동채(TIP)의 모멘텀(1·3·6·12개월 평균)이 양수(+)이므로 공격자산 8종 중 상위 4종에 각 25% 배분합니다. (음수 자산은 BIL 대체)'
        },
        {
          id: 'DAA',
          name: 'DAA (방어형)',
          fullName: 'Defensive Asset Allocation',
          regime: 'neutral',
          regimeLabel: '혼합 모드 (방어 50% / 공격 50%)',
          canaryStatus: [
            { ticker: 'VWO', score: '+0.5%', ok: true },
            { ticker: 'BND', score: '-0.2%', ok: false }
          ],
          allocations: [
            { ticker: 'SPY', name: '미국 대형주', weight: 25 },
            { ticker: 'GLD', name: '금 현물', weight: 25 },
            { ticker: 'SHY', name: '미국 단기국채', weight: 50 }
          ],
          rationale: '카나리아 2개(VWO, BND) 중 1개만 양수(+)이므로 안전자산 비중을 50%로 설정하고, 나머지 50%를 공격자산 상위 2개에 배분합니다.'
        },
        {
          id: 'LAA',
          name: 'LAA (게으른 배분)',
          fullName: 'Lethargic Asset Allocation',
          regime: 'offensive',
          regimeLabel: '타이밍 자산: QQQ 유지',
          canaryStatus: [
            { ticker: 'SPY>200MA', score: '상회', ok: true },
            { ticker: '실업률추세', score: '안정', ok: true }
          ],
          allocations: [
            { ticker: 'IWD', name: '미국 대형가치주', weight: 25 },
            { ticker: 'GLD', name: '금 현물', weight: 25 },
            { ticker: 'IEF', name: '미국 중기국채', weight: 25 },
            { ticker: 'QQQ', name: '나스닥 100 (타이밍)', weight: 25 }
          ],
          rationale: '고정자산 75%(IWD·GLD·IEF)를 유지하며, S&P500이 200일 이동평균선 위에 있고 실업률 급등 신호가 없어 타이밍 자산 25%를 QQQ로 유지합니다.'
        },
        {
          id: 'GEM',
          name: 'GEM (듀얼 모멘텀)',
          fullName: 'Global Equities Momentum',
          regime: 'offensive',
          regimeLabel: '공격 모드 (미국 주식)',
          canaryStatus: [
            { ticker: 'SPY 12M', score: '+14.2%', ok: true },
            { ticker: 'BIL 12M', score: '+4.1%', ok: true },
            { ticker: 'VEU 12M', score: '+8.6%', ok: true }
          ],
          allocations: [
            { ticker: 'SPY', name: '미국 S&P500', weight: 100 }
          ],
          rationale: 'SPY의 12개월 수익률이 무위험 수익률(BIL)을 상회(절대 모멘텀 통과)하고, 비미국 주식(VEU)보다 높아(상대 모멘텀 우위) SPY 100%를 선택합니다.'
        }
      ]
    },

    '2026-11': {
      monthLabel: '2026년 11월',
      marketContext: '금리 안정세와 기술주 반등으로 대부분 전략이 공격 모드로 전환된 달',
      strategies: [
        {
          id: 'VAA-G4',
          name: 'VAA (G4 공격형)',
          fullName: 'Vigilant Asset Allocation',
          regime: 'offensive',
          regimeLabel: '공격 모드',
          canaryStatus: [
            { ticker: 'SPY', score: '+3.0%', ok: true },
            { ticker: 'EFA', score: '+1.1%', ok: true },
            { ticker: 'EEM', score: '+0.4%', ok: true },
            { ticker: 'AGG', score: '+0.6%', ok: true }
          ],
          allocations: [
            { ticker: 'SPY', name: '미국 대형주', weight: 100 }
          ],
          rationale: '4개 자산이 모두 0을 상회하여 최고 모멘텀 자산인 SPY 100% 투자.'
        },
        {
          id: 'BAA-G4',
          name: 'BAA (G4 카나리아)',
          fullName: 'Bold Asset Allocation',
          regime: 'offensive',
          regimeLabel: '공격 모드',
          canaryStatus: [
            { ticker: 'SPY', score: '+2.8%', ok: true },
            { ticker: 'VEA', score: '+1.0%', ok: true },
            { ticker: 'VWO', score: '+0.7%', ok: true },
            { ticker: 'BND', score: '+0.5%', ok: true }
          ],
          allocations: [
            { ticker: 'QQQ', name: '나스닥 100', weight: 100 }
          ],
          rationale: '카나리아 전원 플러스. QQQ 100% 배분.'
        },
        {
          id: 'HAA',
          name: 'HAA (하이브리드)',
          fullName: 'Hybrid Asset Allocation',
          regime: 'offensive',
          regimeLabel: '공격 모드',
          canaryStatus: [
            { ticker: 'TIP', score: '+1.9%', ok: true }
          ],
          allocations: [
            { ticker: 'SPY', name: '미국 대형주', weight: 25 },
            { ticker: 'VNQ', name: '미국 리츠', weight: 25 },
            { ticker: 'IWM', name: '미국 소형주', weight: 25 },
            { ticker: 'TLT', name: '미국 장기채', weight: 25 }
          ],
          rationale: 'TIP 플러스 유지로 공격자산 상위 4개 균등 배분.'
        },
        {
          id: 'LAA',
          name: 'LAA (게으른 배분)',
          fullName: 'Lethargic Asset Allocation',
          regime: 'offensive',
          regimeLabel: '타이밍 자산: QQQ 유지',
          canaryStatus: [
            { ticker: 'SPY>200MA', score: '상회', ok: true },
            { ticker: '실업률추세', score: '안정', ok: true }
          ],
          allocations: [
            { ticker: 'IWD', name: '미국 대형가치주', weight: 25 },
            { ticker: 'GLD', name: '금 현물', weight: 25 },
            { ticker: 'IEF', name: '미국 중기국채', weight: 25 },
            { ticker: 'QQQ', name: '나스닥 100', weight: 25 }
          ],
          rationale: '거시 지표 안정으로 QQQ 25% 유지.'
        }
      ]
    },

    '2026-10': {
      monthLabel: '2026년 10월',
      marketContext: '가을철 변동성 확대로 신흥국(VWO/EEM)과 채권(BND)이 약세를 보여 다수 전략이 방어 모드로 대피했던 달',
      strategies: [
        {
          id: 'VAA-G4',
          name: 'VAA (G4 공격형)',
          fullName: 'Vigilant Asset Allocation',
          regime: 'defensive',
          regimeLabel: '방어 모드',
          canaryStatus: [
            { ticker: 'SPY', score: '+1.1%', ok: true },
            { ticker: 'EFA', score: '-0.9%', ok: false },
            { ticker: 'EEM', score: '-2.1%', ok: false },
            { ticker: 'AGG', score: '-0.8%', ok: false }
          ],
          allocations: [
            { ticker: 'SHY', name: '미국 단기국채 (1-3년)', weight: 100 }
          ],
          rationale: '다수 공격자산 음수 전환으로 안전자산 중 가장 양호한 SHY로 100% 대피.'
        },
        {
          id: 'BAA-G4',
          name: 'BAA (G4 카나리아)',
          fullName: 'Bold Asset Allocation',
          regime: 'defensive',
          regimeLabel: '방어 모드',
          canaryStatus: [
            { ticker: 'SPY', score: '+1.0%', ok: true },
            { ticker: 'VEA', score: '-0.7%', ok: false },
            { ticker: 'VWO', score: '-1.8%', ok: false },
            { ticker: 'BND', score: '-0.6%', ok: false }
          ],
          allocations: [
            { ticker: 'BIL', name: '초단기 미 국채', weight: 34 },
            { ticker: 'TIP', name: '물가연동채', weight: 33 },
            { ticker: 'IEF', name: '미국 중기국채', weight: 33 }
          ],
          rationale: '카나리아 중 음수 발생으로 방어자산 7종 중 상위 3개에 분산 투자.'
        },
        {
          id: 'HAA',
          name: 'HAA (하이브리드)',
          fullName: 'Hybrid Asset Allocation',
          regime: 'defensive',
          regimeLabel: '방어 모드 (BIL 100%)',
          canaryStatus: [
            { ticker: 'TIP', score: '-0.5%', ok: false }
          ],
          allocations: [
            { ticker: 'BIL', name: '초단기 미 국채', weight: 100 }
          ],
          rationale: 'TIP 모멘텀이 마이너스(-)로 전환되어 안전자산 중 최고 모멘텀인 BIL로 전액 대피.'
        },
        {
          id: 'LAA',
          name: 'LAA (게으른 배분)',
          fullName: 'Lethargic Asset Allocation',
          regime: 'offensive',
          regimeLabel: '타이밍 자산: QQQ 유지',
          canaryStatus: [
            { ticker: 'SPY>200MA', score: '상회', ok: true },
            { ticker: '실업률추세', score: '안정', ok: true }
          ],
          allocations: [
            { ticker: 'IWD', name: '미국 대형가치주', weight: 25 },
            { ticker: 'GLD', name: '금 현물', weight: 25 },
            { ticker: 'IEF', name: '미국 중기국채', weight: 25 },
            { ticker: 'QQQ', name: '나스닥 100', weight: 25 }
          ],
          rationale: '단기 변동성에도 200일선 상회로 잦은 매매를 피하고 기존 비중을 유지.'
        }
      ]
    }
  }
};
