const bikeDatabase = [
  {
    id: "trek-domane-al2",
    brand: "Trek",
    model: "Domane AL 2 Disc",
    category: "로드 엔듀런스",
    priceBand: 2,
    priceText: "약 150~200만원대",
    summary: "장거리와 편안함에 강한 엔듀런스 로드 입문 모델",
    traits: {
      road: 5,
      gravel: 1,
      trail: 0,
      commute: 4,
      distance: 5,
      speed: 4,
      comfort: 4,
      posture: 3,
      cargo: 2,
      portability: 1,
      maintenance: 3,
      confidence: 3,
      weather: 4,
      efficiency: 5
    },
    fitTags: ["장거리", "포장도로", "입문 로드", "출퇴근 겸용"]
  },
  {
    id: "specialized-allez-sport",
    brand: "Specialized",
    model: "Allez Sport",
    category: "로드 레이스",
    priceBand: 2,
    priceText: "약 170~220만원대",
    summary: "민첩한 로드 주행과 운동 성향에 어울리는 알루미늄 로드",
    traits: {
      road: 5,
      gravel: 1,
      trail: 0,
      commute: 2,
      distance: 4,
      speed: 5,
      comfort: 2,
      posture: 5,
      cargo: 1,
      portability: 1,
      maintenance: 3,
      confidence: 2,
      weather: 2,
      efficiency: 5
    },
    fitTags: ["속도감", "운동", "민첩함", "포장도로"]
  },
  {
    id: "giant-defy-advanced-2",
    brand: "Giant",
    model: "Defy Advanced 2",
    category: "로드 엔듀런스",
    priceBand: 3,
    priceText: "약 300만원대",
    summary: "편안한 승차감과 장거리 효율을 모두 노리는 카본 엔듀런스 로드",
    traits: {
      road: 5,
      gravel: 1,
      trail: 0,
      commute: 3,
      distance: 5,
      speed: 4,
      comfort: 5,
      posture: 3,
      cargo: 2,
      portability: 1,
      maintenance: 2,
      confidence: 4,
      weather: 4,
      efficiency: 5
    },
    fitTags: ["장거리", "편안함", "엔듀런스", "카본"]
  },
  {
    id: "canyon-endurace-6",
    brand: "Canyon",
    model: "Endurace 6",
    category: "로드 엔듀런스",
    priceBand: 3,
    priceText: "약 250~320만원대",
    summary: "긴 거리에서도 자세 부담을 줄여주는 균형형 엔듀런스 로드",
    traits: {
      road: 5,
      gravel: 1,
      trail: 0,
      commute: 3,
      distance: 5,
      speed: 4,
      comfort: 4,
      posture: 3,
      cargo: 2,
      portability: 1,
      maintenance: 3,
      confidence: 4,
      weather: 3,
      efficiency: 5
    },
    fitTags: ["장거리", "균형형", "로드", "입문 이상"]
  },
  {
    id: "trek-checkpoint-alr5",
    brand: "Trek",
    model: "Checkpoint ALR 5",
    category: "그래블",
    priceBand: 4,
    priceText: "약 350~450만원대",
    summary: "포장도로와 자갈길, 바이크패킹까지 아우르는 다재다능 그래블",
    traits: {
      road: 4,
      gravel: 5,
      trail: 2,
      commute: 4,
      distance: 5,
      speed: 3,
      comfort: 4,
      posture: 3,
      cargo: 5,
      portability: 1,
      maintenance: 3,
      confidence: 5,
      weather: 5,
      efficiency: 4
    },
    fitTags: ["그래블", "바이크패킹", "다목적", "험로 대응"]
  },
  {
    id: "specialized-diverge-comp-e5",
    brand: "Specialized",
    model: "Diverge Comp E5",
    category: "그래블",
    priceBand: 4,
    priceText: "약 350~430만원대",
    summary: "편안함과 노면 대응력이 좋은 어드벤처 성향 그래블",
    traits: {
      road: 4,
      gravel: 5,
      trail: 2,
      commute: 4,
      distance: 5,
      speed: 3,
      comfort: 4,
      posture: 3,
      cargo: 4,
      portability: 1,
      maintenance: 3,
      confidence: 5,
      weather: 5,
      efficiency: 4
    },
    fitTags: ["그래블", "장거리", "비포장", "안정감"]
  },
  {
    id: "giant-revolt-advanced-2",
    brand: "Giant",
    model: "Revolt Advanced 2",
    category: "그래블",
    priceBand: 4,
    priceText: "약 330~420만원대",
    summary: "출퇴근부터 장거리 모험까지 폭넓게 대응하는 그래블 바이크",
    traits: {
      road: 4,
      gravel: 5,
      trail: 2,
      commute: 4,
      distance: 5,
      speed: 3,
      comfort: 4,
      posture: 3,
      cargo: 4,
      portability: 1,
      maintenance: 3,
      confidence: 5,
      weather: 5,
      efficiency: 4
    },
    fitTags: ["다목적", "그래블", "출퇴근", "장거리"]
  },
  {
    id: "cannondale-topstone-4",
    brand: "Cannondale",
    model: "Topstone 4",
    category: "그래블",
    priceBand: 3,
    priceText: "약 220~280만원대",
    summary: "그래블 입문과 모험 성향 라이딩에 맞는 균형형 모델",
    traits: {
      road: 4,
      gravel: 5,
      trail: 2,
      commute: 4,
      distance: 4,
      speed: 3,
      comfort: 4,
      posture: 3,
      cargo: 4,
      portability: 1,
      maintenance: 4,
      confidence: 5,
      weather: 4,
      efficiency: 4
    },
    fitTags: ["그래블 입문", "균형형", "험로 대응", "실용성"]
  },
  {
    id: "canyon-grail-6",
    brand: "Canyon",
    model: "Grail 6",
    category: "그래블",
    priceBand: 3,
    priceText: "약 280~340만원대",
    summary: "속도와 험로 대응의 균형이 좋은 퍼포먼스 그래블",
    traits: {
      road: 4,
      gravel: 5,
      trail: 2,
      commute: 3,
      distance: 4,
      speed: 4,
      comfort: 3,
      posture: 4,
      cargo: 3,
      portability: 1,
      maintenance: 3,
      confidence: 4,
      weather: 4,
      efficiency: 4
    },
    fitTags: ["퍼포먼스 그래블", "속도", "험로", "균형"]
  },
  {
    id: "trek-marlin-5",
    brand: "Trek",
    model: "Marlin 5",
    category: "하드테일 MTB",
    priceBand: 2,
    priceText: "약 120~170만원대",
    summary: "입문 산악과 도심 겸용으로 많이 선택되는 하드테일 MTB",
    traits: {
      road: 2,
      gravel: 4,
      trail: 4,
      commute: 3,
      distance: 2,
      speed: 2,
      comfort: 4,
      posture: 2,
      cargo: 2,
      portability: 1,
      maintenance: 4,
      confidence: 5,
      weather: 4,
      efficiency: 2
    },
    fitTags: ["입문 MTB", "비포장", "안정감", "가성비"]
  },
  {
    id: "specialized-rockhopper-comp",
    brand: "Specialized",
    model: "Rockhopper Comp",
    category: "하드테일 MTB",
    priceBand: 2,
    priceText: "약 140~190만원대",
    summary: "초중급 산악 입문과 기술 연습에 적합한 하드테일",
    traits: {
      road: 2,
      gravel: 4,
      trail: 4,
      commute: 2,
      distance: 2,
      speed: 2,
      comfort: 4,
      posture: 2,
      cargo: 2,
      portability: 1,
      maintenance: 4,
      confidence: 5,
      weather: 4,
      efficiency: 2
    },
    fitTags: ["산악 입문", "컨트롤", "비포장", "하드테일"]
  },
  {
    id: "giant-talon-1",
    brand: "Giant",
    model: "Talon 1",
    category: "하드테일 MTB",
    priceBand: 2,
    priceText: "약 140~180만원대",
    summary: "비포장 적응력과 유지관리 난이도의 균형이 좋은 MTB",
    traits: {
      road: 2,
      gravel: 4,
      trail: 4,
      commute: 2,
      distance: 2,
      speed: 2,
      comfort: 4,
      posture: 2,
      cargo: 2,
      portability: 1,
      maintenance: 4,
      confidence: 5,
      weather: 4,
      efficiency: 2
    },
    fitTags: ["비포장", "입문 MTB", "안정감", "관리 용이"]
  },
  {
    id: "canyon-neuron-5",
    brand: "Canyon",
    model: "Neuron 5",
    category: "트레일 MTB",
    priceBand: 4,
    priceText: "약 350~450만원대",
    summary: "거친 산길과 다운힐 안정성까지 챙기는 풀서스 트레일 MTB",
    traits: {
      road: 1,
      gravel: 3,
      trail: 5,
      commute: 1,
      distance: 2,
      speed: 2,
      comfort: 5,
      posture: 2,
      cargo: 1,
      portability: 0,
      maintenance: 2,
      confidence: 5,
      weather: 4,
      efficiency: 1
    },
    fitTags: ["트레일", "풀서스", "산악", "충격 흡수"]
  },
  {
    id: "cannondale-trail-se-4",
    brand: "Cannondale",
    model: "Trail SE 4",
    category: "하드테일 MTB",
    priceBand: 3,
    priceText: "약 220~280만원대",
    summary: "험로 안정감이 좋은 상급 입문 하드테일 MTB",
    traits: {
      road: 2,
      gravel: 4,
      trail: 4,
      commute: 2,
      distance: 2,
      speed: 2,
      comfort: 4,
      posture: 2,
      cargo: 2,
      portability: 1,
      maintenance: 3,
      confidence: 5,
      weather: 4,
      efficiency: 2
    },
    fitTags: ["험로", "하드테일", "컨트롤", "상급 입문"]
  },
  {
    id: "trek-fx-3-disc",
    brand: "Trek",
    model: "FX 3 Disc",
    category: "하이브리드",
    priceBand: 2,
    priceText: "약 130~180만원대",
    summary: "출퇴근, 운동, 생활 주행을 모두 소화하는 대표 하이브리드",
    traits: {
      road: 4,
      gravel: 2,
      trail: 0,
      commute: 5,
      distance: 3,
      speed: 3,
      comfort: 4,
      posture: 4,
      cargo: 4,
      portability: 2,
      maintenance: 5,
      confidence: 4,
      weather: 4,
      efficiency: 4
    },
    fitTags: ["출퇴근", "생활형", "운동 겸용", "실용성"]
  },
  {
    id: "specialized-sirrus-x-3",
    brand: "Specialized",
    model: "Sirrus X 3.0",
    category: "하이브리드",
    priceBand: 2,
    priceText: "약 120~170만원대",
    summary: "조금 더 편안하고 거친 노면 대응이 쉬운 피트니스 하이브리드",
    traits: {
      road: 4,
      gravel: 3,
      trail: 1,
      commute: 5,
      distance: 3,
      speed: 3,
      comfort: 4,
      posture: 4,
      cargo: 4,
      portability: 2,
      maintenance: 5,
      confidence: 4,
      weather: 4,
      efficiency: 4
    },
    fitTags: ["편안함", "도심", "피트니스", "생활형"]
  },
  {
    id: "giant-escape-2-disc",
    brand: "Giant",
    model: "Escape 2 Disc",
    category: "하이브리드",
    priceBand: 1,
    priceText: "약 70~110만원대",
    summary: "가성비와 실용성이 강점인 대표 입문 하이브리드",
    traits: {
      road: 4,
      gravel: 2,
      trail: 0,
      commute: 5,
      distance: 3,
      speed: 3,
      comfort: 4,
      posture: 4,
      cargo: 4,
      portability: 2,
      maintenance: 5,
      confidence: 4,
      weather: 4,
      efficiency: 4
    },
    fitTags: ["입문", "출퇴근", "가성비", "도심"]
  },
  {
    id: "cannondale-quick-3",
    brand: "Cannondale",
    model: "Quick 3",
    category: "하이브리드",
    priceBand: 2,
    priceText: "약 110~150만원대",
    summary: "도심 속도감과 실용성을 함께 노리는 하이브리드",
    traits: {
      road: 4,
      gravel: 2,
      trail: 0,
      commute: 5,
      distance: 3,
      speed: 4,
      comfort: 3,
      posture: 4,
      cargo: 3,
      portability: 2,
      maintenance: 5,
      confidence: 3,
      weather: 4,
      efficiency: 4
    },
    fitTags: ["도심 속도", "출퇴근", "실용성", "운동"]
  },
  {
    id: "canyon-roadlite-5",
    brand: "Canyon",
    model: "Roadlite 5",
    category: "하이브리드",
    priceBand: 2,
    priceText: "약 150~200만원대",
    summary: "하이브리드의 편의성과 로드 느낌의 효율을 섞은 피트니스 바이크",
    traits: {
      road: 4,
      gravel: 2,
      trail: 0,
      commute: 4,
      distance: 3,
      speed: 4,
      comfort: 3,
      posture: 4,
      cargo: 3,
      portability: 2,
      maintenance: 4,
      confidence: 3,
      weather: 3,
      efficiency: 4
    },
    fitTags: ["피트니스", "도심", "가벼움", "효율"]
  },
  {
    id: "brompton-c-line-explore",
    brand: "Brompton",
    model: "C Line Explore",
    category: "폴딩",
    priceBand: 3,
    priceText: "약 250~330만원대",
    summary: "보관과 휴대성이 가장 중요한 도시형 폴딩 바이크",
    traits: {
      road: 3,
      gravel: 0,
      trail: 0,
      commute: 5,
      distance: 2,
      speed: 2,
      comfort: 3,
      posture: 4,
      cargo: 4,
      portability: 5,
      maintenance: 4,
      confidence: 3,
      weather: 3,
      efficiency: 3
    },
    fitTags: ["폴딩", "휴대성", "대중교통", "보관성"]
  },
  {
    id: "brompton-p-line-urban",
    brand: "Brompton",
    model: "P Line Urban",
    category: "폴딩",
    priceBand: 4,
    priceText: "약 380~500만원대",
    summary: "더 가볍고 빠르게 도심 이동을 하고 싶은 고급 폴딩 자전거",
    traits: {
      road: 3,
      gravel: 0,
      trail: 0,
      commute: 5,
      distance: 2,
      speed: 3,
      comfort: 3,
      posture: 4,
      cargo: 3,
      portability: 5,
      maintenance: 3,
      confidence: 3,
      weather: 3,
      efficiency: 3
    },
    fitTags: ["프리미엄 폴딩", "경량", "도심 이동", "휴대성"]
  },
  {
    id: "giant-contend-ar-3",
    brand: "Giant",
    model: "Contend AR 3",
    category: "올로드",
    priceBand: 2,
    priceText: "약 170~220만원대",
    summary: "로드 감각을 유지하면서 거친 노면 대응을 높인 올라운더",
    traits: {
      road: 5,
      gravel: 3,
      trail: 0,
      commute: 4,
      distance: 4,
      speed: 4,
      comfort: 4,
      posture: 3,
      cargo: 2,
      portability: 1,
      maintenance: 4,
      confidence: 4,
      weather: 4,
      efficiency: 5
    },
    fitTags: ["올로드", "균형형", "포장+거친 노면", "입문 이상"]
  },
  {
    id: "cannondale-synapse-al-2",
    brand: "Cannondale",
    model: "Synapse AL 2",
    category: "로드 엔듀런스",
    priceBand: 3,
    priceText: "약 230~290만원대",
    summary: "안정성과 장거리 편안함을 중시하는 엔듀런스 로드",
    traits: {
      road: 5,
      gravel: 1,
      trail: 0,
      commute: 3,
      distance: 5,
      speed: 4,
      comfort: 5,
      posture: 3,
      cargo: 2,
      portability: 1,
      maintenance: 3,
      confidence: 4,
      weather: 4,
      efficiency: 5
    },
    fitTags: ["엔듀런스", "장거리", "안정감", "편안함"]
  }
];

const extendedBikeDatabase = [
  {
    id: "specialized-tarmac-sl7-sport",
    brand: "Specialized",
    model: "Tarmac SL7 Sport",
    category: "로드 레이스",
    priceBand: 4,
    priceText: "약 420~520만원대",
    summary: "공격적인 포지션과 빠른 반응성을 원하는 라이더에게 맞는 퍼포먼스 로드",
    traits: {
      road: 5, gravel: 0, trail: 0, commute: 1, distance: 3, speed: 5, comfort: 2, posture: 5,
      cargo: 1, portability: 1, maintenance: 2, confidence: 2, weather: 2, efficiency: 5
    },
    fitTags: ["레이스", "퍼포먼스", "고반응", "속도"]
  },
  {
    id: "trek-madone-sl-5",
    brand: "Trek",
    model: "Madone SL 5",
    category: "로드 레이스",
    priceBand: 4,
    priceText: "약 450~550만원대",
    summary: "공기역학과 고속 주행에 초점을 둔 에어로 로드",
    traits: {
      road: 5, gravel: 0, trail: 0, commute: 1, distance: 3, speed: 5, comfort: 2, posture: 5,
      cargo: 1, portability: 1, maintenance: 2, confidence: 2, weather: 2, efficiency: 5
    },
    fitTags: ["에어로", "고속", "로드 레이스", "공격적"]
  },
  {
    id: "giant-tcr-advanced-1",
    brand: "Giant",
    model: "TCR Advanced 1",
    category: "로드 레이스",
    priceBand: 4,
    priceText: "약 380~480만원대",
    summary: "업힐과 평지 모두 날카롭게 반응하는 올라운드 레이스 로드",
    traits: {
      road: 5, gravel: 0, trail: 0, commute: 1, distance: 4, speed: 5, comfort: 2, posture: 5,
      cargo: 1, portability: 1, maintenance: 2, confidence: 2, weather: 2, efficiency: 5
    },
    fitTags: ["올라운드 레이스", "업힐", "속도", "카본"]
  },
  {
    id: "cannondale-supersix-evo-3",
    brand: "Cannondale",
    model: "SuperSix EVO 3",
    category: "로드 레이스",
    priceBand: 4,
    priceText: "약 430~530만원대",
    summary: "경쾌한 가속과 민첩성을 강조한 퍼포먼스 로드",
    traits: {
      road: 5, gravel: 0, trail: 0, commute: 1, distance: 4, speed: 5, comfort: 2, posture: 5,
      cargo: 1, portability: 1, maintenance: 2, confidence: 2, weather: 2, efficiency: 5
    },
    fitTags: ["민첩함", "로드 레이스", "고속", "퍼포먼스"]
  },
  {
    id: "canyon-aeroad-cf-slx-7",
    brand: "Canyon",
    model: "Aeroad CF SLX 7",
    category: "로드 레이스",
    priceBand: 4,
    priceText: "약 500만원대 이상",
    summary: "순수한 고속 주행과 레이스 감각을 살린 에어로 로드",
    traits: {
      road: 5, gravel: 0, trail: 0, commute: 1, distance: 3, speed: 5, comfort: 2, posture: 5,
      cargo: 1, portability: 1, maintenance: 2, confidence: 2, weather: 2, efficiency: 5
    },
    fitTags: ["에어로", "레이스", "고속", "프리미엄"]
  },
  {
    id: "trek-dual-sport-3-gen5",
    brand: "Trek",
    model: "Dual Sport 3 Gen 5",
    category: "하이브리드",
    priceBand: 2,
    priceText: "약 120~170만원대",
    summary: "도심과 가벼운 비포장을 겸하는 안정적 하이브리드",
    traits: {
      road: 3, gravel: 3, trail: 1, commute: 5, distance: 3, speed: 3, comfort: 4, posture: 4,
      cargo: 4, portability: 2, maintenance: 5, confidence: 4, weather: 4, efficiency: 4
    },
    fitTags: ["도심+비포장", "실용성", "편안함", "생활형"]
  },
  {
    id: "giant-roam-disc-2",
    brand: "Giant",
    model: "Roam Disc 2",
    category: "하이브리드",
    priceBand: 2,
    priceText: "약 100~150만원대",
    summary: "자전거도로와 가벼운 임도를 함께 탈 수 있는 멀티 퍼포스 바이크",
    traits: {
      road: 3, gravel: 3, trail: 1, commute: 5, distance: 3, speed: 3, comfort: 4, posture: 4,
      cargo: 4, portability: 2, maintenance: 5, confidence: 4, weather: 4, efficiency: 4
    },
    fitTags: ["멀티퍼포스", "입문", "출퇴근", "가벼운 임도"]
  },
  {
    id: "cannondale-bad-boy-3",
    brand: "Cannondale",
    model: "Bad Boy 3",
    category: "하이브리드",
    priceBand: 2,
    priceText: "약 140~190만원대",
    summary: "도심 디자인 감성과 빠른 출퇴근 주행을 노린 어반 하이브리드",
    traits: {
      road: 4, gravel: 1, trail: 0, commute: 5, distance: 3, speed: 4, comfort: 3, posture: 4,
      cargo: 3, portability: 2, maintenance: 5, confidence: 3, weather: 4, efficiency: 4
    },
    fitTags: ["도심형", "디자인", "출퇴근", "빠른 이동"]
  },
  {
    id: "brompton-t-line-urban",
    brand: "Brompton",
    model: "T Line Urban",
    category: "폴딩",
    priceBand: 4,
    priceText: "약 600만원대 이상",
    summary: "최상급 경량성과 휴대성을 앞세운 프리미엄 폴딩 바이크",
    traits: {
      road: 3, gravel: 0, trail: 0, commute: 5, distance: 2, speed: 3, comfort: 3, posture: 4,
      cargo: 2, portability: 5, maintenance: 3, confidence: 3, weather: 3, efficiency: 3
    },
    fitTags: ["초경량", "폴딩", "도심", "프리미엄"]
  },
  {
    id: "scott-addict-30",
    brand: "Scott",
    model: "Addict 30",
    category: "로드 엔듀런스",
    priceBand: 4,
    priceText: "약 400만원대",
    summary: "가볍고 빠르면서도 장거리 편안함을 잃지 않는 스캇 로드",
    traits: {
      road: 5, gravel: 1, trail: 0, commute: 2, distance: 5, speed: 4, comfort: 4, posture: 4,
      cargo: 2, portability: 1, maintenance: 2, confidence: 3, weather: 3, efficiency: 5
    },
    fitTags: ["엔듀런스", "경량", "장거리", "밸런스"]
  },
  {
    id: "scott-addict-gravel-30",
    brand: "Scott",
    model: "Addict Gravel 30",
    category: "그래블",
    priceBand: 4,
    priceText: "약 430~530만원대",
    summary: "속도감 있는 그래블과 장거리 모험 주행을 동시에 노리는 모델",
    traits: {
      road: 4, gravel: 5, trail: 2, commute: 3, distance: 5, speed: 4, comfort: 4, posture: 4,
      cargo: 4, portability: 1, maintenance: 3, confidence: 5, weather: 5, efficiency: 4
    },
    fitTags: ["그래블", "장거리", "고속", "모험"]
  },
  {
    id: "scott-scale-970",
    brand: "Scott",
    model: "Scale 970",
    category: "하드테일 MTB",
    priceBand: 2,
    priceText: "약 150~210만원대",
    summary: "XC 스타일의 경쾌한 산악 입문에 적합한 하드테일 MTB",
    traits: {
      road: 2, gravel: 4, trail: 4, commute: 2, distance: 2, speed: 3, comfort: 3, posture: 2,
      cargo: 1, portability: 1, maintenance: 4, confidence: 5, weather: 4, efficiency: 2
    },
    fitTags: ["XC", "하드테일", "산악 입문", "경쾌함"]
  },
  {
    id: "scott-sub-cross-40",
    brand: "Scott",
    model: "Sub Cross 40",
    category: "하이브리드",
    priceBand: 2,
    priceText: "약 90~130만원대",
    summary: "편한 자세와 범용성으로 도심과 자전거도로에 잘 맞는 하이브리드",
    traits: {
      road: 3, gravel: 2, trail: 0, commute: 5, distance: 3, speed: 3, comfort: 4, posture: 4,
      cargo: 4, portability: 2, maintenance: 5, confidence: 4, weather: 4, efficiency: 4
    },
    fitTags: ["도심", "편안한 자세", "실용성", "입문"]
  },
  {
    id: "bianchi-sprint-105",
    brand: "Bianchi",
    model: "Sprint 105",
    category: "로드 레이스",
    priceBand: 4,
    priceText: "약 380~480만원대",
    summary: "전통적인 레이스 감성과 반응성을 원하는 라이더용 로드",
    traits: {
      road: 5, gravel: 0, trail: 0, commute: 1, distance: 4, speed: 5, comfort: 2, posture: 5,
      cargo: 1, portability: 1, maintenance: 2, confidence: 2, weather: 2, efficiency: 5
    },
    fitTags: ["레이스", "반응성", "비앙키", "퍼포먼스"]
  },
  {
    id: "bianchi-infinito-xe",
    brand: "Bianchi",
    model: "Infinito XE",
    category: "로드 엔듀런스",
    priceBand: 4,
    priceText: "약 420~520만원대",
    summary: "장거리에서도 피로 누적을 줄여주는 엔듀런스 로드",
    traits: {
      road: 5, gravel: 1, trail: 0, commute: 2, distance: 5, speed: 4, comfort: 5, posture: 3,
      cargo: 2, portability: 1, maintenance: 2, confidence: 4, weather: 3, efficiency: 5
    },
    fitTags: ["장거리", "엔듀런스", "편안함", "카본"]
  },
  {
    id: "bianchi-impulso-allroad",
    brand: "Bianchi",
    model: "Impulso Allroad",
    category: "그래블",
    priceBand: 3,
    priceText: "약 240~320만원대",
    summary: "로드 감각을 유지하면서도 자갈길과 투어링 확장성이 좋은 그래블",
    traits: {
      road: 4, gravel: 5, trail: 2, commute: 4, distance: 4, speed: 4, comfort: 4, posture: 3,
      cargo: 4, portability: 1, maintenance: 3, confidence: 4, weather: 4, efficiency: 4
    },
    fitTags: ["올로드", "그래블", "투어링", "균형"]
  },
  {
    id: "bianchi-c-sport-2",
    brand: "Bianchi",
    model: "C-Sport 2",
    category: "하이브리드",
    priceBand: 2,
    priceText: "약 100~140만원대",
    summary: "도심 이동과 피트니스 용도로 무난하게 선택하기 좋은 하이브리드",
    traits: {
      road: 4, gravel: 2, trail: 0, commute: 5, distance: 3, speed: 3, comfort: 4, posture: 4,
      cargo: 4, portability: 2, maintenance: 5, confidence: 4, weather: 4, efficiency: 4
    },
    fitTags: ["피트니스", "도심", "실용성", "입문"]
  },
  {
    id: "merida-reacto-400",
    brand: "Merida",
    model: "Reacto 400",
    category: "로드 레이스",
    priceBand: 3,
    priceText: "약 280~350만원대",
    summary: "에어로 성향의 빠른 로드를 비교적 현실적인 가격대에서 경험하는 모델",
    traits: {
      road: 5, gravel: 0, trail: 0, commute: 1, distance: 3, speed: 5, comfort: 2, posture: 5,
      cargo: 1, portability: 1, maintenance: 3, confidence: 2, weather: 2, efficiency: 5
    },
    fitTags: ["에어로", "속도", "레이스", "가성비"]
  },
  {
    id: "merida-scultura-endurance-400",
    brand: "Merida",
    model: "Scultura Endurance 400",
    category: "로드 엔듀런스",
    priceBand: 3,
    priceText: "약 240~320만원대",
    summary: "입문 이상 단계에서 장거리와 편안함을 함께 노릴 수 있는 로드",
    traits: {
      road: 5, gravel: 1, trail: 0, commute: 3, distance: 5, speed: 4, comfort: 5, posture: 3,
      cargo: 2, portability: 1, maintenance: 3, confidence: 4, weather: 4, efficiency: 5
    },
    fitTags: ["엔듀런스", "장거리", "편안함", "로드"]
  },
  {
    id: "merida-silex-400",
    brand: "Merida",
    model: "Silex 400",
    category: "그래블",
    priceBand: 3,
    priceText: "약 220~300만원대",
    summary: "안정적인 핸들링과 투어링 확장성이 강점인 그래블 바이크",
    traits: {
      road: 4, gravel: 5, trail: 2, commute: 4, distance: 5, speed: 3, comfort: 4, posture: 3,
      cargo: 5, portability: 1, maintenance: 4, confidence: 5, weather: 5, efficiency: 4
    },
    fitTags: ["바이크패킹", "그래블", "장거리", "안정감"]
  },
  {
    id: "merida-big-nine-300",
    brand: "Merida",
    model: "Big Nine 300",
    category: "하드테일 MTB",
    priceBand: 2,
    priceText: "약 130~190만원대",
    summary: "국내 입문 산악 수요에 맞는 대표 하드테일 MTB",
    traits: {
      road: 2, gravel: 4, trail: 4, commute: 2, distance: 2, speed: 2, comfort: 4, posture: 2,
      cargo: 1, portability: 1, maintenance: 4, confidence: 5, weather: 4, efficiency: 2
    },
    fitTags: ["하드테일", "산악", "입문", "안정감"]
  },
  {
    id: "merida-crossway-300",
    brand: "Merida",
    model: "Crossway 300",
    category: "하이브리드",
    priceBand: 2,
    priceText: "약 90~140만원대",
    summary: "출퇴근과 레저를 부담 없이 시작하기 좋은 생활형 바이크",
    traits: {
      road: 3, gravel: 2, trail: 0, commute: 5, distance: 3, speed: 3, comfort: 4, posture: 4,
      cargo: 4, portability: 2, maintenance: 5, confidence: 4, weather: 4, efficiency: 4
    },
    fitTags: ["생활형", "출퇴근", "입문", "실용성"]
  },
  {
    id: "orbea-avant-h30",
    brand: "Orbea",
    model: "Avant H30",
    category: "로드 엔듀런스",
    priceBand: 3,
    priceText: "약 230~300만원대",
    summary: "오래 타기 좋은 포지션과 균형 잡힌 주행감을 제공하는 엔듀런스 로드",
    traits: {
      road: 5, gravel: 1, trail: 0, commute: 3, distance: 5, speed: 4, comfort: 5, posture: 3,
      cargo: 2, portability: 1, maintenance: 3, confidence: 4, weather: 4, efficiency: 5
    },
    fitTags: ["엔듀런스", "장거리", "밸런스", "편안함"]
  },
  {
    id: "orbea-terra-h30",
    brand: "Orbea",
    model: "Terra H30",
    category: "그래블",
    priceBand: 3,
    priceText: "약 280~340만원대",
    summary: "여행, 모험, 장거리 그래블에 잘 맞는 올라운드 그래블",
    traits: {
      road: 4, gravel: 5, trail: 2, commute: 4, distance: 5, speed: 3, comfort: 4, posture: 3,
      cargo: 4, portability: 1, maintenance: 3, confidence: 5, weather: 5, efficiency: 4
    },
    fitTags: ["모험", "그래블", "장거리", "여행"]
  },
  {
    id: "orbea-alma-h20",
    brand: "Orbea",
    model: "Alma H20",
    category: "하드테일 MTB",
    priceBand: 3,
    priceText: "약 230~300만원대",
    summary: "XC 성향의 빠른 오프로드 주행을 좋아하는 라이더용 MTB",
    traits: {
      road: 2, gravel: 4, trail: 4, commute: 1, distance: 2, speed: 3, comfort: 3, posture: 2,
      cargo: 1, portability: 1, maintenance: 3, confidence: 5, weather: 4, efficiency: 2
    },
    fitTags: ["XC", "오프로드", "경쾌함", "산악"]
  },
  {
    id: "orbea-vector-15",
    brand: "Orbea",
    model: "Vector 15",
    category: "하이브리드",
    priceBand: 2,
    priceText: "약 90~130만원대",
    summary: "도심 피트니스와 실용 이동을 균형 있게 가져가는 플랫바 바이크",
    traits: {
      road: 4, gravel: 2, trail: 0, commute: 5, distance: 3, speed: 3, comfort: 4, posture: 4,
      cargo: 4, portability: 2, maintenance: 5, confidence: 4, weather: 4, efficiency: 4
    },
    fitTags: ["플랫바", "도심", "출퇴근", "피트니스"]
  },
  {
    id: "santacruz-stigmata",
    brand: "Santa Cruz",
    model: "Stigmata",
    category: "그래블",
    priceBand: 4,
    priceText: "약 500만원대 이상",
    summary: "레이스 감각과 험로 대응을 함께 가져가는 프리미엄 그래블",
    traits: {
      road: 4, gravel: 5, trail: 2, commute: 3, distance: 4, speed: 4, comfort: 3, posture: 4,
      cargo: 3, portability: 1, maintenance: 2, confidence: 5, weather: 4, efficiency: 4
    },
    fitTags: ["프리미엄 그래블", "레이스 감각", "험로", "모험"]
  },
  {
    id: "santacruz-tallboy",
    brand: "Santa Cruz",
    model: "Tallboy",
    category: "트레일 MTB",
    priceBand: 4,
    priceText: "약 550만원대 이상",
    summary: "빠른 트레일과 험한 산길을 모두 즐기고 싶은 라이더용 풀서스 MTB",
    traits: {
      road: 1, gravel: 3, trail: 5, commute: 1, distance: 2, speed: 3, comfort: 5, posture: 2,
      cargo: 1, portability: 0, maintenance: 2, confidence: 5, weather: 4, efficiency: 1
    },
    fitTags: ["트레일", "풀서스", "산악", "안정감"]
  },
  {
    id: "santacruz-hightower",
    brand: "Santa Cruz",
    model: "Hightower",
    category: "트레일 MTB",
    priceBand: 4,
    priceText: "약 600만원대 이상",
    summary: "거친 코스와 다운힐 안정성을 중시하는 공격적 트레일 MTB",
    traits: {
      road: 1, gravel: 2, trail: 5, commute: 0, distance: 2, speed: 2, comfort: 5, posture: 2,
      cargo: 1, portability: 0, maintenance: 2, confidence: 5, weather: 4, efficiency: 1
    },
    fitTags: ["공격적 트레일", "다운힐", "풀서스", "험로"]
  }
];

bikeDatabase.push(...extendedBikeDatabase);

const questions = [
  {
    id: "purpose",
    category: "용도",
    title: "가장 자주 하게 될 라이딩 목적은 무엇인가요?",
    description: "메인 사용처를 고르면 추천 방향이 크게 좁혀집니다.",
    options: [
      {
        label: "도심 출퇴근과 생활 이동",
        detail: "신호가 많고 실용성이 중요해요.",
        persona: "실용 도시형",
        weights: { commute: 3, cargo: 2, maintenance: 2, portability: 1, road: 1 }
      },
      {
        label: "운동과 속도감 있는 포장도로 주행",
        detail: "심박을 올리고 빠르게 달리고 싶어요.",
        persona: "속도 추구형",
        weights: { road: 3, speed: 3, posture: 2, efficiency: 2 }
      },
      {
        label: "장거리 투어와 오래 타도 편한 주행",
        detail: "몇 시간 타도 피로가 덜했으면 해요.",
        persona: "장거리 엔듀런스형",
        weights: { distance: 3, comfort: 3, weather: 1, road: 2 }
      },
      {
        label: "비포장·자갈길·모험 라이딩",
        detail: "노면이 안 좋아도 계속 나가고 싶어요.",
        persona: "어드벤처형",
        weights: { gravel: 3, confidence: 3, cargo: 2, weather: 1 }
      },
      {
        label: "산길과 험한 지형 도전",
        detail: "흙길, 산악 코스, 장애물 대응이 중요해요.",
        persona: "트레일 탐험형",
        weights: { trail: 4, confidence: 3, comfort: 1 }
      },
      {
        label: "집/사무실 보관과 휴대가 가장 중요",
        detail: "접어서 두거나 차에 싣기 쉬워야 해요.",
        persona: "공간 절약형",
        weights: { portability: 4, commute: 2, cargo: 1 }
      }
    ]
  },
  {
    id: "terrain",
    category: "노면",
    title: "주행할 길의 상태는 어떤 편인가요?",
    description: "노면 상태는 타이어 폭과 프레임 성격을 고르는 핵심 요소입니다.",
    options: [
      {
        label: "잘 포장된 도로와 자전거도로가 대부분",
        detail: "속도 효율이 중요합니다.",
        weights: { road: 3, speed: 2, efficiency: 2 }
      },
      {
        label: "포장도로 위주지만 턱·균열·약간 거친 구간이 있어요",
        detail: "편안함과 실용성도 챙기고 싶습니다.",
        weights: { road: 2, comfort: 2, confidence: 2, commute: 1 }
      },
      {
        label: "자갈길과 거친 임도도 자주 가요",
        detail: "그래블 성향이 필요합니다.",
        weights: { gravel: 4, confidence: 3, weather: 1 }
      },
      {
        label: "산길이나 험한 오프로드가 메인",
        detail: "MTB 쪽 적합성이 중요합니다.",
        weights: { trail: 4, confidence: 3, comfort: 1 }
      }
    ]
  },
  {
    id: "speed-vs-comfort",
    category: "성향",
    title: "속도감과 편안함 중 어디에 더 끌리나요?",
    description: "레이싱 지향인지, 오래 편하게 타는 성향인지 판단합니다.",
    options: [
      {
        label: "압도적으로 편안함",
        detail: "허리, 목, 손목 부담이 적었으면 합니다.",
        weights: { comfort: 4, posture: -1, distance: 1 }
      },
      {
        label: "편안함이 조금 더 중요",
        detail: "속도도 좋지만 피로가 덜한 쪽이 좋아요.",
        weights: { comfort: 3, posture: 0, distance: 1 }
      },
      {
        label: "둘 다 균형 있게",
        detail: "너무 느리지도, 너무 공격적이지도 않게.",
        weights: { comfort: 2, speed: 2, efficiency: 1 }
      },
      {
        label: "속도감이 조금 더 중요",
        detail: "주행감이 경쾌했으면 좋겠어요.",
        weights: { speed: 3, efficiency: 2, posture: 1 }
      },
      {
        label: "압도적으로 속도감",
        detail: "타는 순간 빠르게 나가야 만족합니다.",
        weights: { speed: 4, efficiency: 3, posture: 2, comfort: -1 }
      }
    ]
  },
  {
    id: "distance",
    category: "거리",
    title: "한 번 나가면 얼마나 오래 타는 편이 될 것 같나요?",
    description: "주행 거리와 시간은 차체 성향, 포지션, 안장 편안함과 연결됩니다.",
    options: [
      {
        label: "30분~1시간 이내",
        detail: "짧고 가벼운 이동이 주 목적이에요.",
        weights: { commute: 2, portability: 1, distance: -1 }
      },
      {
        label: "1~2시간",
        detail: "도심 운동이나 주말 라이딩 정도입니다.",
        weights: { road: 1, commute: 1, comfort: 1 }
      },
      {
        label: "2~4시간",
        detail: "주말 장거리도 생각하고 있어요.",
        weights: { distance: 3, comfort: 2, efficiency: 1 }
      },
      {
        label: "4시간 이상",
        detail: "투어링이나 진짜 장거리가 목적입니다.",
        weights: { distance: 4, comfort: 3, cargo: 1, weather: 1 }
      }
    ]
  },
  {
    id: "posture",
    category: "자세",
    title: "어떤 라이딩 자세가 가장 편할 것 같나요?",
    description: "몸의 유연성과 주행 성향에 따라 추천이 달라집니다.",
    options: [
      {
        label: "상체를 꽤 세운 자세",
        detail: "시야 확보와 편안함이 중요해요.",
        weights: { posture: -1, comfort: 3, commute: 1, portability: 1 }
      },
      {
        label: "너무 숙이지 않는 중립 자세",
        detail: "균형형이 좋습니다.",
        weights: { posture: 1, comfort: 2, efficiency: 1 }
      },
      {
        label: "조금 숙여도 괜찮아요",
        detail: "속도와 자세 둘 다 챙기고 싶어요.",
        weights: { posture: 2, speed: 1, efficiency: 1 }
      },
      {
        label: "공격적인 자세도 괜찮아요",
        detail: "퍼포먼스가 중요합니다.",
        weights: { posture: 3, speed: 2, efficiency: 1, comfort: -1 }
      }
    ]
  },
  {
    id: "cargo",
    category: "실용성",
    title: "짐받이, 가방, 머드가드 같은 실용 장비 확장성이 중요한가요?",
    description: "출퇴근/여행/생활형 사용이라면 중요도가 올라갑니다.",
    options: [
      {
        label: "매우 중요해요",
        detail: "짐을 자주 싣거나 악세서리를 많이 달 예정입니다.",
        weights: { cargo: 4, commute: 2, weather: 1 }
      },
      {
        label: "있으면 좋아요",
        detail: "가끔 활용할 정도입니다.",
        weights: { cargo: 2, commute: 1 }
      },
      {
        label: "거의 필요 없어요",
        detail: "주행 성능이 더 중요합니다.",
        weights: { speed: 1, cargo: -1 }
      }
    ]
  },
  {
    id: "storage",
    category: "보관",
    title: "보관 공간과 휴대성 제약은 어느 정도인가요?",
    description: "집 구조, 엘리베이터, 차 적재, 대중교통 연계 여부를 반영합니다.",
    options: [
      {
        label: "매우 빡빡해요. 접히는 자전거가 가장 좋습니다",
        detail: "실내 보관과 이동 편의가 최우선입니다.",
        weights: { portability: 5, commute: 2, cargo: 1 }
      },
      {
        label: "좁긴 하지만 일반 자전거도 가능해요",
        detail: "휴대성도 어느 정도 챙기고 싶어요.",
        weights: { portability: 2, commute: 1 }
      },
      {
        label: "보관 공간은 넉넉해요",
        detail: "차체 종류에 큰 제한이 없습니다.",
        weights: { trail: 1, gravel: 1, road: 1 }
      }
    ]
  },
  {
    id: "maintenance",
    category: "관리",
    title: "정비와 관리에 어느 정도 신경 쓸 수 있나요?",
    description: "민감한 세팅보다 단순하고 편한 운영을 원하는지 확인합니다.",
    options: [
      {
        label: "가능하면 관리가 쉬워야 해요",
        detail: "자주 손보는 건 부담스럽습니다.",
        weights: { maintenance: 4, commute: 1 }
      },
      {
        label: "보통 수준은 괜찮아요",
        detail: "기본적인 점검과 세팅은 할 수 있습니다.",
        weights: { maintenance: 2 }
      },
      {
        label: "성능을 위해 약간 번거로워도 괜찮아요",
        detail: "세팅과 관리도 취미의 일부예요.",
        weights: { speed: 2, efficiency: 1, maintenance: -1 }
      }
    ]
  },
  {
    id: "confidence",
    category: "컨트롤",
    title: "거친 노면이나 고속에서 어느 정도 안정감을 원하나요?",
    description: "초보/숙련자 여부와도 연결되는 질문입니다.",
    options: [
      {
        label: "아주 높은 안정감이 필요해요",
        detail: "초보라서 컨트롤이 쉬웠으면 합니다.",
        weights: { confidence: 4, comfort: 2, speed: -1 }
      },
      {
        label: "균형형이면 좋겠어요",
        detail: "너무 둔하지도, 너무 예민하지도 않게.",
        weights: { confidence: 2, efficiency: 1, comfort: 1 }
      },
      {
        label: "안정감보다 반응성이 좋아요",
        detail: "민첩하고 날카로운 주행이 좋습니다.",
        weights: { speed: 2, efficiency: 2, posture: 1 }
      }
    ]
  },
  {
    id: "ride-feel",
    category: "주행감",
    title: "가볍고 경쾌한 느낌과 두툼하고 안정적인 느낌 중 무엇이 더 좋나요?",
    description: "타이어 폭, 차체 반응성, 카테고리 선호를 더 세밀하게 구분합니다.",
    options: [
      {
        label: "아주 가볍고 경쾌해야 해요",
        detail: "반응성이 빠른 쪽이 좋습니다.",
        weights: { speed: 3, efficiency: 2, road: 2, comfort: -1 }
      },
      {
        label: "약간 경쾌한 쪽",
        detail: "빠르되 아주 예민하진 않았으면 합니다.",
        weights: { speed: 2, efficiency: 1, road: 1 }
      },
      {
        label: "균형형이 좋아요",
        detail: "너무 날카롭지도, 너무 둔하지도 않게.",
        weights: { road: 1, gravel: 1, comfort: 1, confidence: 1 }
      },
      {
        label: "조금 둔해도 안정감이 좋아요",
        detail: "굵은 타이어와 편안함이 더 중요합니다.",
        weights: { comfort: 2, confidence: 2, gravel: 1 }
      },
      {
        label: "아주 안정적이고 충격 흡수가 중요해요",
        detail: "거친 노면에서도 불안하지 않아야 합니다.",
        weights: { comfort: 3, confidence: 3, gravel: 2, trail: 1 }
      }
    ]
  },
  {
    id: "riding-style",
    category: "라이딩 방식",
    title: "어떤 분위기의 라이딩이 가장 끌리나요?",
    description: "혼자 빠르게 달릴지, 여행처럼 즐길지, 오프로드를 즐길지에 따라 추천이 달라집니다.",
    options: [
      {
        label: "혼자 기록 재며 빠르게 달리는 라이딩",
        detail: "속도와 효율이 가장 중요합니다.",
        weights: { speed: 3, efficiency: 3, road: 2, posture: 1 }
      },
      {
        label: "주말에 풍경 보며 여유롭게 긴 라이딩",
        detail: "편안함과 지속성이 중요합니다.",
        weights: { distance: 3, comfort: 3, road: 1 }
      },
      {
        label: "출퇴근 + 운동 + 가벼운 장보기까지 한 대로",
        detail: "실용성과 범용성이 가장 중요합니다.",
        weights: { commute: 3, cargo: 2, maintenance: 2, comfort: 1 }
      },
      {
        label: "자갈길, 시골길, 여행 같은 모험 라이딩",
        detail: "다양한 환경 적응력이 중요합니다.",
        weights: { gravel: 3, confidence: 2, weather: 2, cargo: 1 }
      },
      {
        label: "산길과 오프로드 기술 라이딩",
        detail: "컨트롤과 노면 대응이 핵심입니다.",
        weights: { trail: 4, confidence: 3, comfort: 1 }
      }
    ]
  },
  {
    id: "weather",
    category: "환경",
    title: "비, 먼지, 다양한 계절 환경에서 계속 탈 계획이 있나요?",
    description: "악천후와 복합 환경 주행 적응력이 필요한지 확인합니다.",
    options: [
      {
        label: "네, 날씨를 크게 가리지 않을 거예요",
        detail: "노면 대응성과 확장성이 중요합니다.",
        weights: { weather: 4, gravel: 2, commute: 1, cargo: 1 }
      },
      {
        label: "보통이에요",
        detail: "웬만하면 타지만 아주 거친 날은 피할 겁니다.",
        weights: { weather: 2, comfort: 1 }
      },
      {
        label: "맑은 날 위주로만 탈 거예요",
        detail: "주행감과 효율에 집중하고 싶습니다.",
        weights: { speed: 1, efficiency: 1 }
      }
    ]
  },
  {
    id: "body-feedback",
    category: "피로도",
    title: "허리, 손목, 목 부담에는 얼마나 민감한 편인가요?",
    description: "같은 성향이라도 피로 민감도에 따라 엔듀런스/하이브리드 쪽이 더 맞을 수 있습니다.",
    options: [
      {
        label: "매우 민감해서 편안함이 최우선입니다",
        detail: "공격적인 자세는 피하고 싶어요.",
        weights: { comfort: 4, posture: -2, distance: 1 }
      },
      {
        label: "조금 민감해요",
        detail: "너무 과격한 포지션만 아니면 됩니다.",
        weights: { comfort: 2, posture: -1 }
      },
      {
        label: "보통이에요",
        detail: "성향에 맞으면 어느 정도 감수 가능합니다.",
        weights: { comfort: 1, speed: 1 }
      },
      {
        label: "퍼포먼스를 위해 어느 정도 감수 가능해요",
        detail: "자세 부담보다 주행감이 중요합니다.",
        weights: { speed: 2, posture: 2, efficiency: 1 }
      }
    ]
  },
  {
    id: "budget",
    category: "예산",
    title: "예산은 어느 정도를 생각하고 있나요?",
    description: "추천 결과는 예산대에 맞는 모델을 우선 보여줍니다.",
    options: [
      {
        label: "100만원 전후",
        detail: "입문형과 실용형 위주로 보고 싶어요.",
        weights: { budgetTarget: 1 }
      },
      {
        label: "100만~200만원대",
        detail: "입문~중급 라인까지 가능합니다.",
        weights: { budgetTarget: 2 }
      },
      {
        label: "200만~350만원대",
        detail: "카테고리 선택 폭을 더 넓게 보고 싶어요.",
        weights: { budgetTarget: 3 }
      },
      {
        label: "350만원 이상도 가능",
        detail: "성능과 목적에 맞으면 예산은 열려 있습니다.",
        weights: { budgetTarget: 4 }
      }
    ]
  },
  {
    id: "future-growth",
    category: "확장성",
    title: "앞으로 자전거 취미를 어느 방향으로 키우고 싶나요?",
    description: "처음 목적과 별개로 다음 단계 취향을 반영하면 더 오래 만족하는 추천이 나옵니다.",
    options: [
      {
        label: "그냥 생활 이동용으로 오래 쓰고 싶어요",
        detail: "내구성과 실용성이 중요합니다.",
        weights: { commute: 3, maintenance: 2, cargo: 1 }
      },
      {
        label: "운동 성능을 조금씩 올리고 싶어요",
        detail: "기록과 속도에 관심이 생길 수 있습니다.",
        weights: { speed: 2, efficiency: 2, road: 2 }
      },
      {
        label: "장거리 투어나 여행으로 넓히고 싶어요",
        detail: "오래 타는 능력과 짐 적재성이 필요합니다.",
        weights: { distance: 3, cargo: 2, comfort: 2, weather: 1 }
      },
      {
        label: "비포장이나 모험 코스로 확장하고 싶어요",
        detail: "험로 대응성과 안정감이 중요합니다.",
        weights: { gravel: 3, confidence: 2, weather: 1 }
      },
      {
        label: "산악 테크닉 쪽으로 가고 싶어요",
        detail: "오프로드 적합성을 우선시합니다.",
        weights: { trail: 4, confidence: 2 }
      }
    ]
  },
  {
    id: "learning-curve",
    category: "난이도",
    title: "처음 타더라도 쉽게 적응되는 쪽이 좋나요?",
    description: "처음이면 안정감과 실용성이 높은 모델이 잘 맞을 수 있습니다.",
    options: [
      {
        label: "네, 적응이 쉬운 게 가장 중요해요",
        detail: "초보 친화적인 추천이 좋습니다.",
        weights: { confidence: 3, comfort: 2, commute: 1, posture: -1 }
      },
      {
        label: "중간 정도면 괜찮아요",
        detail: "성향이 맞으면 조금 배워도 괜찮습니다.",
        weights: { confidence: 1, efficiency: 1 }
      },
      {
        label: "적응 난이도보다 성격이 맞는 게 더 중요해요",
        detail: "타는 재미나 성능이 더 중요합니다.",
        weights: { speed: 2, posture: 1, efficiency: 1 }
      }
    ]
  }
];


const PROFILE_AXES = [
  {
    key: "utility",
    positiveCode: "U",
    negativeCode: "P",
    positiveLabel: "실용",
    negativeLabel: "퍼포먼스",
    description: "일상 활용과 쉬운 운영을 원하는지, 주행 성능과 기록 향상에 더 끌리는지 보여줍니다."
  },
  {
    key: "surface",
    positiveCode: "R",
    negativeCode: "T",
    positiveLabel: "로드",
    negativeLabel: "터레인",
    description: "잘 포장된 도로 중심인지, 그래블과 오프로드까지 넓히고 싶은지 나타냅니다."
  },
  {
    key: "comfortStyle",
    positiveCode: "C",
    negativeCode: "A",
    positiveLabel: "컴포트",
    negativeLabel: "어택",
    description: "편안함과 부담 완화를 우선하는지, 낮은 자세와 반응성을 즐기는지 나타냅니다."
  },
  {
    key: "flexibility",
    positiveCode: "M",
    negativeCode: "E",
    positiveLabel: "미니멀",
    negativeLabel: "확장",
    description: "간단하고 가볍게 운영할지, 액세서리·여행·업그레이드 확장성을 중시할지 보여줍니다."
  }
];

const QUESTION_PROFILES = {
  purpose: [
    { utility: 2, surface: 1, comfortStyle: 1, flexibility: 1 },
    { utility: -2, surface: 2, comfortStyle: -1, flexibility: -1 },
    { utility: 1, surface: 1, comfortStyle: 2, flexibility: -1 },
    { utility: 0, surface: -2, comfortStyle: 0, flexibility: -2 },
    { utility: -1, surface: -2, comfortStyle: -1, flexibility: -1 },
    { utility: 2, surface: 1, comfortStyle: 1, flexibility: 2 }
  ],
  terrain: [
    { utility: -1, surface: 2, comfortStyle: -1, flexibility: 0 },
    { utility: 1, surface: 1, comfortStyle: 1, flexibility: 0 },
    { utility: 0, surface: -2, comfortStyle: 1, flexibility: -1 },
    { utility: -1, surface: -2, comfortStyle: -1, flexibility: -1 }
  ],
  "speed-vs-comfort": [
    { utility: 1, surface: 0, comfortStyle: 2, flexibility: 1 },
    { utility: 1, surface: 0, comfortStyle: 1, flexibility: 0 },
    { utility: 0, surface: 0, comfortStyle: 0, flexibility: 0 },
    { utility: -1, surface: 1, comfortStyle: -1, flexibility: 0 },
    { utility: -2, surface: 1, comfortStyle: -2, flexibility: 0 }
  ],
  distance: [
    { utility: 1, surface: 0, comfortStyle: 0, flexibility: 1 },
    { utility: 0, surface: 0, comfortStyle: 0, flexibility: 0 },
    { utility: 0, surface: 0, comfortStyle: 1, flexibility: -1 },
    { utility: 1, surface: 0, comfortStyle: 2, flexibility: -2 }
  ],
  posture: [
    { utility: 1, surface: 0, comfortStyle: 2, flexibility: 1 },
    { utility: 0, surface: 0, comfortStyle: 1, flexibility: 0 },
    { utility: -1, surface: 0, comfortStyle: -1, flexibility: 0 },
    { utility: -1, surface: 1, comfortStyle: -2, flexibility: 0 }
  ],
  cargo: [
    { utility: 2, surface: 0, comfortStyle: 1, flexibility: -2 },
    { utility: 1, surface: 0, comfortStyle: 0, flexibility: -1 },
    { utility: -1, surface: 0, comfortStyle: -1, flexibility: 1 }
  ],
  storage: [
    { utility: 2, surface: 1, comfortStyle: 1, flexibility: 2 },
    { utility: 1, surface: 0, comfortStyle: 0, flexibility: 1 },
    { utility: 0, surface: 0, comfortStyle: 0, flexibility: -1 }
  ],
  maintenance: [
    { utility: 1, surface: 0, comfortStyle: 1, flexibility: 2 },
    { utility: 0, surface: 0, comfortStyle: 0, flexibility: 0 },
    { utility: -1, surface: 0, comfortStyle: -1, flexibility: -1 }
  ],
  confidence: [
    { utility: 1, surface: -1, comfortStyle: 2, flexibility: 1 },
    { utility: 0, surface: 0, comfortStyle: 1, flexibility: 0 },
    { utility: -1, surface: 1, comfortStyle: -2, flexibility: 0 }
  ],
  "ride-feel": [
    { utility: -2, surface: 1, comfortStyle: -2, flexibility: 0 },
    { utility: -1, surface: 1, comfortStyle: -1, flexibility: 0 },
    { utility: 0, surface: 0, comfortStyle: 0, flexibility: 0 },
    { utility: 1, surface: -1, comfortStyle: 1, flexibility: 0 },
    { utility: 1, surface: -2, comfortStyle: 2, flexibility: -1 }
  ],
  "riding-style": [
    { utility: -2, surface: 2, comfortStyle: -2, flexibility: 0 },
    { utility: 0, surface: 1, comfortStyle: 2, flexibility: -1 },
    { utility: 2, surface: 0, comfortStyle: 1, flexibility: 1 },
    { utility: 0, surface: -2, comfortStyle: 1, flexibility: -2 },
    { utility: -1, surface: -2, comfortStyle: -2, flexibility: -1 }
  ],
  weather: [
    { utility: 1, surface: -1, comfortStyle: 1, flexibility: -1 },
    { utility: 0, surface: 0, comfortStyle: 1, flexibility: 0 },
    { utility: -1, surface: 1, comfortStyle: 0, flexibility: 0 }
  ],
  "body-feedback": [
    { utility: 1, surface: 0, comfortStyle: 2, flexibility: 1 },
    { utility: 0, surface: 0, comfortStyle: 1, flexibility: 0 },
    { utility: 0, surface: 0, comfortStyle: 0, flexibility: 0 },
    { utility: -1, surface: 0, comfortStyle: -2, flexibility: 0 }
  ],
  budget: [
    { utility: 1, surface: 0, comfortStyle: 0, flexibility: 1 },
    { utility: 0, surface: 0, comfortStyle: 0, flexibility: 0 },
    { utility: 0, surface: 0, comfortStyle: 0, flexibility: -1 },
    { utility: -1, surface: 0, comfortStyle: -1, flexibility: -2 }
  ],
  "future-growth": [
    { utility: 2, surface: 0, comfortStyle: 1, flexibility: 1 },
    { utility: -1, surface: 1, comfortStyle: -1, flexibility: -1 },
    { utility: 1, surface: 0, comfortStyle: 2, flexibility: -2 },
    { utility: 0, surface: -2, comfortStyle: 0, flexibility: -2 },
    { utility: -1, surface: -2, comfortStyle: -2, flexibility: -1 }
  ],
  "learning-curve": [
    { utility: 1, surface: 0, comfortStyle: 2, flexibility: 1 },
    { utility: 0, surface: 0, comfortStyle: 0, flexibility: 0 },
    { utility: -1, surface: 0, comfortStyle: -1, flexibility: -1 }
  ]
};

function calculateAxisPotentials() {
  return PROFILE_AXES.reduce((accumulator, axis) => {
    accumulator[axis.key] = questions.reduce((total, question) => {
      const maxContribution = question.options.reduce((maxValue, _option, optionIndex) => {
        const contribution = Math.abs(QUESTION_PROFILES[question.id]?.[optionIndex]?.[axis.key] ?? 0);
        return Math.max(maxValue, contribution);
      }, 0);

      return total + maxContribution;
    }, 0);

    return accumulator;
  }, {});
}

const AXIS_POTENTIALS = calculateAxisPotentials();

const RIDER_TYPE_CATALOG = {
  URCM: { name: "도심 밸런스 메이커", summary: "생활 이동과 포장도로 효율을 모두 챙기면서 편안하고 간단한 운영을 선호하는 타입입니다.", recommendationHint: "하이브리드, 엔듀런스 로드, 폴딩" },
  URCE: { name: "실용 로드 투어러", summary: "로드 성향은 유지하되 짐 적재와 장거리 활용성까지 함께 챙기고 싶은 타입입니다.", recommendationHint: "엔듀런스 로드, 올로드, 그래블" },
  URAM: { name: "출퇴근 스프린트 라이더", summary: "도심에서도 가볍고 빠른 반응을 즐기며 간결한 장비 구성을 선호하는 타입입니다.", recommendationHint: "피트니스 바이크, 경량 로드, 하이브리드" },
  URAE: { name: "퍼포먼스 커뮤트 튜너", summary: "실사용도 하지만 세팅과 업그레이드를 통해 로드 퍼포먼스를 끌어올리고 싶은 타입입니다.", recommendationHint: "로드 레이스, 올로드, 고성능 하이브리드" },
  UTCM: { name: "안정형 데일리 어드벤처러", summary: "편안하고 다루기 쉬운 차체로 거친 길도 무리 없이 넘어가고 싶은 타입입니다.", recommendationHint: "하이브리드, 입문 그래블, 하드테일 MTB" },
  UTCE: { name: "생활형 바이크패킹 플래너", summary: "일상 활용과 여행 확장성을 모두 중시하며 짐 적재와 다양한 환경 대응을 선호하는 타입입니다.", recommendationHint: "그래블, 투어링 성향 올로드, 하이브리드" },
  UTAM: { name: "터레인 입문 챌린저", summary: "거친 노면을 좋아하지만 운영은 최대한 직관적이고 간결하길 원하는 타입입니다.", recommendationHint: "하드테일 MTB, 입문 그래블" },
  UTAE: { name: "올터레인 액션 빌더", summary: "험로 대응력과 장비 확장성을 함께 원하며 한 대로 다양한 모험을 키워가고 싶은 타입입니다.", recommendationHint: "그래블, 트레일 MTB, 바이크패킹 셋업" },
  PRCM: { name: "엔듀런스 페이스 메이커", summary: "로드 효율을 좋아하지만 몸의 부담을 줄이며 오래 타는 쪽에 더 만족하는 타입입니다.", recommendationHint: "엔듀런스 로드, 올로드" },
  PRCE: { name: "장거리 로드 투어 디렉터", summary: "포장도로 중심 장거리 라이딩과 여행 확장성을 동시에 즐기는 타입입니다.", recommendationHint: "엔듀런스 로드, 그래블, 카본 올로드" },
  PRAM: { name: "로드 인터벌 헌터", summary: "빠른 반응과 기록 향상을 좋아하지만 운영은 비교적 심플하게 가져가고 싶은 타입입니다.", recommendationHint: "로드 레이스, 퍼포먼스 로드" },
  PRAE: { name: "레이스 업그레이드 파일럿", summary: "속도와 공격적인 자세, 업그레이드 잠재력을 가장 크게 즐기는 전형적인 퍼포먼스 타입입니다.", recommendationHint: "로드 레이스, 에어로 로드" },
  PTCM: { name: "모험형 장거리 탐험가", summary: "험한 길도 좋아하지만 몸의 여유와 안정감을 유지하며 오래 타는 성향의 타입입니다.", recommendationHint: "그래블, 트레일 성향 그래블, 서스펜션 하드테일" },
  PTCE: { name: "그래블 투어 캡틴", summary: "다양한 지형, 장거리, 적재 확장성을 모두 즐기는 대표적인 어드벤처 타입입니다.", recommendationHint: "그래블, 바이크패킹 그래블, 트레일 MTB" },
  PTAM: { name: "트레일 스피드 헌터", summary: "험로에서도 민첩함과 빠른 반응을 추구하며 날렵한 컨트롤을 즐기는 타입입니다.", recommendationHint: "퍼포먼스 그래블, 하드테일 MTB, 트레일 MTB" },
  PTAE: { name: "익스트림 오프로드 파일럿", summary: "공격적인 라이딩과 오프로드 확장성을 모두 원하는 가장 역동적인 성향의 타입입니다.", recommendationHint: "트레일 MTB, 고성능 그래블, 풀서스 계열" }
};

const dom = {
  startButton: document.getElementById("start-button"),
  resetButton: document.getElementById("reset-button"),
  heroBikeVisual: document.getElementById("hero-bike-visual"),
  questionCard: document.getElementById("question-card"),
  resultCard: document.getElementById("result-card"),
  questionIndex: document.getElementById("question-index"),
  questionCategory: document.getElementById("question-category"),
  questionTitle: document.getElementById("question-title"),
  questionDescription: document.getElementById("question-description"),
  choices: document.getElementById("choices"),
  backButton: document.getElementById("back-button"),
  progressLabel: document.getElementById("progress-label"),
  progressBar: document.getElementById("progress-bar"),
  selectionSummary: document.getElementById("selection-summary"),
  personaBadge: document.getElementById("persona-badge"),
  typeBreakdown: document.getElementById("type-breakdown"),
  resultSummary: document.getElementById("result-summary"),
  topRecommendation: document.getElementById("top-recommendation"),
  resultList: document.getElementById("result-list"),
  retakeButton: document.getElementById("retake-button"),
  saveResultButton: document.getElementById("save-result-button"),
  clearSavedButton: document.getElementById("clear-saved-button"),
  saveStatus: document.getElementById("save-status"),
  savedResultsList: document.getElementById("saved-results-list"),
  datasetModelCount: document.getElementById("dataset-model-count"),
  datasetBrandCount: document.getElementById("dataset-brand-count"),
  datasetQuestionCount: document.getElementById("dataset-question-count")
};

const SAVED_RESULTS_KEY = "bike-match-saved-results-v2";

const state = {
  currentQuestionIndex: -1,
  answers: [],
  latestResultSnapshot: null,
  storageAvailable: true
};

function startQuestionnaire() {
  state.currentQuestionIndex = 0;
  state.answers = [];
  dom.resultCard.classList.add("hidden");
  dom.questionCard.classList.remove("hidden");
  renderQuestion();
  dom.questionCard.scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetQuestionnaire() {
  state.currentQuestionIndex = -1;
  state.answers = [];
  state.latestResultSnapshot = null;
  renderHeroVisual();
  dom.questionCard.classList.add("hidden");
  dom.resultCard.classList.add("hidden");
  dom.progressLabel.textContent = "시작 전";
  dom.progressBar.style.width = "0%";
  dom.selectionSummary.textContent = "아직 답변이 없습니다.";
  dom.personaBadge.innerHTML = "";
  dom.typeBreakdown.innerHTML = "";
  dom.resultSummary.textContent = "";
  dom.topRecommendation.innerHTML = "";
  dom.resultList.innerHTML = "";
  dom.saveStatus.textContent = "";
}

function renderQuestion() {
  const question = questions[state.currentQuestionIndex];
  const progress = ((state.currentQuestionIndex + 1) / questions.length) * 100;
  dom.questionIndex.textContent = `질문 ${state.currentQuestionIndex + 1}/${questions.length}`;
  dom.questionCategory.textContent = question.category;
  dom.questionTitle.textContent = question.title;
  dom.questionDescription.textContent = question.description;
  dom.progressLabel.textContent = `${state.currentQuestionIndex + 1} / ${questions.length}`;
  dom.progressBar.style.width = `${progress}%`;

  dom.choices.innerHTML = "";
  question.options.forEach((option, optionIndex) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-button";
    button.innerHTML = `<strong>${option.label}</strong><small>${option.detail}</small>`;
    button.addEventListener("click", () => selectOption(optionIndex));
    dom.choices.appendChild(button);
  });

  dom.selectionSummary.textContent = buildSelectionSummary();
  dom.backButton.disabled = state.currentQuestionIndex === 0;
}

function selectOption(optionIndex) {
  state.answers[state.currentQuestionIndex] = optionIndex;

  if (state.currentQuestionIndex === questions.length - 1) {
    renderResults();
    return;
  }

  state.currentQuestionIndex += 1;
  renderQuestion();
}

function goBack() {
  if (state.currentQuestionIndex <= 0) {
    return;
  }

  state.currentQuestionIndex -= 1;
  renderQuestion();
}

function buildSelectionSummary() {
  if (state.answers.length === 0) {
    return "아직 답변이 없습니다.";
  }

  const latestSelections = state.answers
    .map((optionIndex, questionIndex) => {
      if (optionIndex === undefined) {
        return null;
      }

      return `${questions[questionIndex].category}: ${questions[questionIndex].options[optionIndex].label}`;
    })
    .filter(Boolean)
    .slice(-3);

  return latestSelections.join(" / ");
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function getNormalizedAxisScores(axisScores) {
  return PROFILE_AXES.reduce((accumulator, axis) => {
    const potential = AXIS_POTENTIALS[axis.key] || 1;
    accumulator[axis.key] = clamp(axisScores[axis.key] / potential, -1, 1);
    return accumulator;
  }, {});
}

function aggregatePreferences() {
  const totals = {
    road: 0,
    gravel: 0,
    trail: 0,
    commute: 0,
    distance: 0,
    speed: 0,
    comfort: 0,
    posture: 0,
    cargo: 0,
    portability: 0,
    maintenance: 0,
    confidence: 0,
    weather: 0,
    efficiency: 0,
    budgetTarget: 2
  };

  const axisScores = PROFILE_AXES.reduce((accumulator, axis) => {
    accumulator[axis.key] = 0;
    return accumulator;
  }, {});

  state.answers.forEach((optionIndex, questionIndex) => {
    if (optionIndex === undefined) {
      return;
    }

    const question = questions[questionIndex];
    const option = question.options[optionIndex];
    Object.entries(option.weights).forEach(([key, value]) => {
      totals[key] = (totals[key] ?? 0) + value;
    });

    const profileWeights = QUESTION_PROFILES[question.id]?.[optionIndex] ?? {};
    Object.entries(profileWeights).forEach(([key, value]) => {
      axisScores[key] += value;
    });
  });

  return { totals, axisScores };
}

function scoreBike(bike, preferenceTotals, axisScores) {
  const traits = Object.keys(bike.traits);
  let score = 0;

  traits.forEach((trait) => {
    score += bike.traits[trait] * (preferenceTotals[trait] ?? 0);
  });

  const normalizedAxes = getNormalizedAxisScores(axisScores);
  score += normalizedAxes.utility * (bike.traits.commute * 2.4 + bike.traits.cargo * 1.8 + bike.traits.portability * 2 + bike.traits.maintenance * 1.8 + bike.traits.comfort * 1.2);
  score -= normalizedAxes.utility * (bike.traits.speed * 2.1 + bike.traits.efficiency * 2.1 + bike.traits.posture * 1.4);
  score += normalizedAxes.surface * (bike.traits.road * 2.3 + bike.traits.speed * 1.2 + bike.traits.efficiency * 1.3);
  score -= normalizedAxes.surface * (bike.traits.gravel * 2.1 + bike.traits.trail * 2.3 + bike.traits.confidence * 1.1 + bike.traits.weather * 1.1);
  score += normalizedAxes.comfortStyle * (bike.traits.comfort * 2.4 + bike.traits.distance * 1.6 + bike.traits.confidence * 1.3);
  score -= normalizedAxes.comfortStyle * (bike.traits.speed * 1.5 + bike.traits.posture * 2.1 + bike.traits.efficiency * 1.1);
  score += normalizedAxes.flexibility * (bike.traits.portability * 1.8 + bike.traits.maintenance * 1.6 + bike.traits.commute * 1.2);
  score -= normalizedAxes.flexibility * (bike.traits.cargo * 1.6 + bike.traits.weather * 1.2 + bike.traits.gravel * 1.3 + bike.traits.distance * 1.1);

  const budgetGap = Math.abs(bike.priceBand - preferenceTotals.budgetTarget);
  score -= budgetGap * 6;

  return score;
}

function explainMatch(bike, preferenceTotals) {
  const explanationMap = [
    { key: "road", label: "포장도로 효율" },
    { key: "gravel", label: "그래블/거친 노면 대응" },
    { key: "trail", label: "오프로드 성향" },
    { key: "commute", label: "출퇴근/생활 실용성" },
    { key: "distance", label: "장거리 적합성" },
    { key: "speed", label: "속도감" },
    { key: "comfort", label: "편안함" },
    { key: "cargo", label: "짐 적재 확장성" },
    { key: "portability", label: "보관/휴대성" },
    { key: "maintenance", label: "관리 편의" },
    { key: "confidence", label: "안정감" },
    { key: "weather", label: "다양한 환경 대응" }
  ];

  return explanationMap
    .map(({ key, label }) => ({
      label,
      value: (bike.traits[key] ?? 0) * (preferenceTotals[key] ?? 0)
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 3)
    .map((entry) => entry.label);
}

function buildRiderTypeProfile(axisScores) {
  const axisBreakdown = PROFILE_AXES.map((axis) => {
    const normalized = clamp(axisScores[axis.key] / (AXIS_POTENTIALS[axis.key] || 1), -1, 1);
    const positivePercent = Math.round(50 + normalized * 50);
    const negativePercent = 100 - positivePercent;
    const dominantPositive = normalized >= 0;

    return {
      ...axis,
      normalized,
      positivePercent,
      negativePercent,
      dominantCode: dominantPositive ? axis.positiveCode : axis.negativeCode,
      dominantLabel: dominantPositive ? axis.positiveLabel : axis.negativeLabel,
      dominantPercent: dominantPositive ? positivePercent : negativePercent
    };
  });

  const typeCode = axisBreakdown.map((axis) => axis.dominantCode).join("");
  const typeInfo = RIDER_TYPE_CATALOG[typeCode] ?? {
    name: "균형형 라이딩 메이커",
    summary: "특정 축이 한쪽으로 과도하게 치우치지 않아 폭넓은 자전거를 소화할 수 있는 타입입니다.",
    recommendationHint: "하이브리드, 엔듀런스 로드, 그래블"
  };

  const axisSummary = axisBreakdown
    .map((axis) => `${axis.positiveLabel} ${axis.positivePercent}% · ${axis.negativeLabel} ${axis.negativePercent}%`)
    .join(" / ");

  return {
    ...typeInfo,
    typeCode,
    axisSummary,
    axisBreakdown
  };
}

function getMatchPercent(score, minScore, maxScore) {
  if (maxScore === minScore) {
    return 82;
  }

  const normalized = clamp((score - minScore) / (maxScore - minScore), 0, 1);
  return Math.round(58 + normalized * 41);
}

function renderTypeBreakdown(profile) {
  dom.typeBreakdown.innerHTML = profile.axisBreakdown
    .map((axis) => `
      <article class="type-axis-card">
        <div class="axis-header">
          <strong>${axis.positiveCode}/${axis.negativeCode} 축</strong>
          <span class="pill">${axis.dominantLabel} ${axis.dominantPercent}%</span>
        </div>
        <p class="muted">${axis.description}</p>
        <div class="axis-balance">
          <span>${axis.positiveLabel} ${axis.positivePercent}%</span>
          <span>${axis.negativeLabel} ${axis.negativePercent}%</span>
        </div>
        <div class="axis-meter" aria-hidden="true">
          <div class="axis-meter-fill" style="width:${axis.positivePercent}%"></div>
        </div>
      </article>
    `)
    .join("");
}

function buildPersonaMarkup(profile) {
  return `
    <div class="result-title-row">
      <span class="type-chip">16 Rider Types</span>
      <span class="score-pill">${profile.typeCode}</span>
    </div>
    <strong>${profile.name}</strong>
    <p>${profile.summary}</p>
    <div class="tag-list">
      <span class="tag">추천 결: ${profile.recommendationHint}</span>
      <span class="tag">질문별 최대 기여도 기준 정규화 적용</span>
    </div>
  `;
}

function getCategoryFamily(category) {
  if (category.includes("폴딩")) {
    return "folding";
  }

  if (category.includes("MTB") || category.includes("트레일")) {
    return "trail";
  }

  if (category.includes("그래블")) {
    return "gravel";
  }

  if (category.includes("하이브리드")) {
    return "urban";
  }

  return "road";
}

function getCategoryPalette(category) {
  const family = getCategoryFamily(category);
  const palettes = {
    road: {
      accent: "#74f3dc",
      glow: "rgba(116, 243, 220, 0.28)",
      surface: "rgba(27, 91, 86, 0.2)",
      background: "rgba(116, 243, 220, 0.08)",
      detail: "#dffcf7"
    },
    gravel: {
      accent: "#ffd27b",
      glow: "rgba(255, 210, 123, 0.28)",
      surface: "rgba(114, 77, 23, 0.2)",
      background: "rgba(255, 210, 123, 0.08)",
      detail: "#fff5db"
    },
    trail: {
      accent: "#8fe27a",
      glow: "rgba(143, 226, 122, 0.28)",
      surface: "rgba(56, 93, 46, 0.2)",
      background: "rgba(143, 226, 122, 0.08)",
      detail: "#efffe4"
    },
    urban: {
      accent: "#81c5ff",
      glow: "rgba(129, 197, 255, 0.28)",
      surface: "rgba(45, 78, 116, 0.2)",
      background: "rgba(129, 197, 255, 0.08)",
      detail: "#ebf6ff"
    },
    folding: {
      accent: "#f3a5ff",
      glow: "rgba(243, 165, 255, 0.28)",
      surface: "rgba(99, 45, 116, 0.2)",
      background: "rgba(243, 165, 255, 0.08)",
      detail: "#fff0ff"
    }
  };

  return palettes[family];
}

function getBikeIllustrationMarkup(category) {
  const family = getCategoryFamily(category);
  const palette = getCategoryPalette(category);

  if (family === "folding") {
    return `
      <svg viewBox="0 0 320 200" aria-hidden="true">
        <circle cx="90" cy="146" r="34" fill="none" stroke="currentColor" stroke-width="8" />
        <circle cx="222" cy="146" r="34" fill="none" stroke="currentColor" stroke-width="8" />
        <path d="M44 158H274" stroke="${palette.detail}" stroke-opacity="0.22" stroke-width="6" stroke-linecap="round" />
        <path d="M120 146L152 108L184 146L152 146L120 146Z" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M152 108L152 82" stroke="currentColor" stroke-width="8" stroke-linecap="round" />
        <path d="M152 82L173 70" stroke="currentColor" stroke-width="8" stroke-linecap="round" />
        <path d="M184 146L204 96L228 96" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M150 118L126 96L96 96" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M139 80H164" stroke="${palette.detail}" stroke-width="7" stroke-linecap="round" />
        <circle cx="152" cy="146" r="8" fill="${palette.detail}" />
      </svg>
    `;
  }

  if (family === "trail") {
    return `
      <svg viewBox="0 0 320 200" aria-hidden="true">
        <path d="M16 160C54 132 78 128 108 118C132 111 160 103 186 98C218 92 248 96 304 114V168H16Z" fill="${palette.glow}" />
        <circle cx="84" cy="148" r="34" fill="none" stroke="currentColor" stroke-width="8" />
        <circle cx="232" cy="148" r="34" fill="none" stroke="currentColor" stroke-width="8" />
        <path d="M52 158H266" stroke="${palette.detail}" stroke-opacity="0.2" stroke-width="6" stroke-linecap="round" />
        <path d="M84 148L130 96L182 108L232 148" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M130 96L104 142" stroke="currentColor" stroke-width="8" stroke-linecap="round" />
        <path d="M182 108L168 148" stroke="currentColor" stroke-width="8" stroke-linecap="round" />
        <path d="M182 108L204 82" stroke="currentColor" stroke-width="8" stroke-linecap="round" />
        <path d="M204 82L234 82" stroke="currentColor" stroke-width="8" stroke-linecap="round" />
        <path d="M124 92L142 76" stroke="currentColor" stroke-width="8" stroke-linecap="round" />
        <path d="M111 80H142" stroke="${palette.detail}" stroke-width="7" stroke-linecap="round" />
      </svg>
    `;
  }

  if (family === "gravel") {
    return `
      <svg viewBox="0 0 320 200" aria-hidden="true">
        <path d="M18 156C46 140 83 138 115 124C149 110 176 106 213 110C248 113 272 124 302 138V168H18Z" fill="${palette.glow}" />
        <circle cx="86" cy="146" r="36" fill="none" stroke="currentColor" stroke-width="8" />
        <circle cx="234" cy="146" r="36" fill="none" stroke="currentColor" stroke-width="8" />
        <path d="M46 158H274" stroke="${palette.detail}" stroke-opacity="0.2" stroke-width="6" stroke-linecap="round" />
        <path d="M86 146L134 94L188 96L234 146" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M134 94L112 146" stroke="currentColor" stroke-width="8" stroke-linecap="round" />
        <path d="M188 96L170 146" stroke="currentColor" stroke-width="8" stroke-linecap="round" />
        <path d="M188 96L210 76L246 82" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M122 88L144 72" stroke="currentColor" stroke-width="8" stroke-linecap="round" />
        <path d="M106 72C118 78 127 80 141 80" fill="none" stroke="${palette.detail}" stroke-width="7" stroke-linecap="round" />
      </svg>
    `;
  }

  if (family === "urban") {
    return `
      <svg viewBox="0 0 320 200" aria-hidden="true">
        <path d="M18 160H302" stroke="${palette.detail}" stroke-opacity="0.2" stroke-width="6" stroke-linecap="round" />
        <rect x="40" y="94" width="24" height="56" rx="4" fill="${palette.glow}" />
        <rect x="70" y="80" width="28" height="70" rx="4" fill="${palette.glow}" />
        <rect x="104" y="102" width="18" height="48" rx="4" fill="${palette.glow}" />
        <circle cx="92" cy="148" r="34" fill="none" stroke="currentColor" stroke-width="8" />
        <circle cx="228" cy="148" r="34" fill="none" stroke="currentColor" stroke-width="8" />
        <path d="M92 148L136 102L186 102L228 148" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M136 102L120 148" stroke="currentColor" stroke-width="8" stroke-linecap="round" />
        <path d="M186 102L170 148" stroke="currentColor" stroke-width="8" stroke-linecap="round" />
        <path d="M186 102L186 74" stroke="currentColor" stroke-width="8" stroke-linecap="round" />
        <path d="M176 74H208" stroke="currentColor" stroke-width="8" stroke-linecap="round" />
        <path d="M130 94L148 82" stroke="currentColor" stroke-width="8" stroke-linecap="round" />
        <path d="M116 82H146" stroke="${palette.detail}" stroke-width="7" stroke-linecap="round" />
      </svg>
    `;
  }

  return `
    <svg viewBox="0 0 320 200" aria-hidden="true">
      <circle cx="90" cy="146" r="36" fill="none" stroke="currentColor" stroke-width="8" />
      <circle cx="234" cy="146" r="36" fill="none" stroke="currentColor" stroke-width="8" />
      <path d="M46 158H278" stroke="${palette.detail}" stroke-opacity="0.2" stroke-width="6" stroke-linecap="round" />
      <path d="M90 146L138 96L188 96L234 146" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M138 96L114 146" stroke="currentColor" stroke-width="8" stroke-linecap="round" />
      <path d="M188 96L170 146" stroke="currentColor" stroke-width="8" stroke-linecap="round" />
      <path d="M188 96L208 76L246 86" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M126 92L146 78" stroke="currentColor" stroke-width="8" stroke-linecap="round" />
      <path d="M108 80C118 86 128 88 144 88" fill="none" stroke="${palette.detail}" stroke-width="7" stroke-linecap="round" />
      <circle cx="270" cy="58" r="16" fill="${palette.glow}" />
    </svg>
  `;
}

function getBikeVisualMarkup(category, label, compact = false) {
  const palette = getCategoryPalette(category);
  const compactClass = compact ? " bike-visual--compact" : "";

  return `
    <div
      class="bike-visual${compactClass}"
      style="--bike-accent:${palette.accent}; --bike-glow:${palette.glow}; --bike-surface:${palette.background};"
    >
      <span class="bike-visual-label">${label}</span>
      ${getBikeIllustrationMarkup(category)}
    </div>
  `;
}

function renderHeroVisual(category = "그래블") {
  dom.heroBikeVisual.innerHTML = getBikeVisualMarkup(category, "오늘의 라이딩 무드");
}

function markStorageUnavailable(error, actionLabel) {
  state.storageAvailable = false;
  console.error(`Saved results ${actionLabel} failed.`, error);
  dom.saveStatus.textContent = "현재 브라우저 환경에서는 결과 저장 기능을 사용할 수 없습니다.";
}

function getSavedResults() {
  if (!state.storageAvailable) {
    return [];
  }

  try {
    const raw = localStorage.getItem(SAVED_RESULTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    markStorageUnavailable(error, "read");
    return [];
  }
}

function setSavedResults(items) {
  if (!state.storageAvailable) {
    return false;
  }

  try {
    localStorage.setItem(SAVED_RESULTS_KEY, JSON.stringify(items.slice(0, 8)));
    return true;
  } catch (error) {
    markStorageUnavailable(error, "write");
    return false;
  }
}

function renderSavedResults() {
  const savedResults = getSavedResults();

  if (!state.storageAvailable) {
    dom.savedResultsList.innerHTML = `
      <div class="saved-result-empty">
        이 브라우저 또는 현재 파일 실행 방식에서는 저장 기능이 제한되어 있습니다. 추천 자체는 계속 사용할 수 있습니다.
      </div>
    `;
    return;
  }

  if (savedResults.length === 0) {
    dom.savedResultsList.innerHTML = `
      <div class="saved-result-empty">
        아직 저장된 결과가 없습니다. 진단 후 "현재 결과 저장"을 누르면 여기에 쌓입니다.
      </div>
    `;
    return;
  }

  dom.savedResultsList.innerHTML = savedResults
    .map((entry) => `
      <article class="saved-result-item">
        <div class="saved-result-layout">
          <div>
            <div class="saved-result-meta">
              <span class="pill">${entry.savedAtLabel}</span>
              <span class="score-pill">${entry.typeCode} · ${entry.personaLabel}</span>
              <span class="pill">${entry.topRecommendation.brand} ${entry.topRecommendation.model}</span>
            </div>
            <h3>${entry.topRecommendation.brand} ${entry.topRecommendation.model}</h3>
            <p class="muted">${entry.topRecommendation.category} / ${entry.topRecommendation.priceText} / 적합도 ${entry.topRecommendation.matchPercent}%</p>
            <p class="muted">${entry.axisSummary}</p>
            <p class="muted">${entry.selectionSummary}</p>
            <div class="saved-result-tags">
              ${entry.topThree.map((item) => `<span class="tag">${item.brand} ${item.model} ${item.matchPercent}%</span>`).join("")}
            </div>
          </div>
          ${getBikeVisualMarkup(entry.topRecommendation.category, "저장된 결과", true)}
        </div>
      </article>
    `)
    .join("");
}

function saveCurrentResult() {
  if (!state.latestResultSnapshot) {
    dom.saveStatus.textContent = "먼저 진단 결과를 만들어 주세요.";
    return;
  }

  const savedResults = getSavedResults();
  savedResults.unshift(state.latestResultSnapshot);
  if (!setSavedResults(savedResults)) {
    renderSavedResults();
    return;
  }

  renderSavedResults();
  dom.saveStatus.textContent = "현재 결과를 이 브라우저에 저장했습니다.";
}

function clearSavedResults() {
  if (!state.storageAvailable) {
    dom.saveStatus.textContent = "현재 브라우저 환경에서는 저장 기능을 사용할 수 없습니다.";
    return;
  }

  try {
    localStorage.removeItem(SAVED_RESULTS_KEY);
  } catch (error) {
    markStorageUnavailable(error, "clear");
    renderSavedResults();
    return;
  }

  renderSavedResults();
  dom.saveStatus.textContent = "저장된 결과를 모두 비웠습니다.";
}

function renderDatasetStats() {
  const brandCount = new Set(bikeDatabase.map((bike) => bike.brand)).size;
  dom.datasetModelCount.textContent = bikeDatabase.length;
  dom.datasetBrandCount.textContent = brandCount;
  dom.datasetQuestionCount.textContent = questions.length;
}

function renderResults() {
  const { totals, axisScores } = aggregatePreferences();
  const riderProfile = buildRiderTypeProfile(axisScores);
  const scored = bikeDatabase.map((bike) => ({
    ...bike,
    score: scoreBike(bike, totals, axisScores),
    reasons: explainMatch(bike, totals)
  }));
  const scores = scored.map((bike) => bike.score);
  const minScore = Math.min(...scores);
  const maxScore = Math.max(...scores);
  const ranked = scored
    .map((bike) => ({
      ...bike,
      matchPercent: getMatchPercent(bike.score, minScore, maxScore)
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  dom.questionCard.classList.add("hidden");
  dom.resultCard.classList.remove("hidden");
  dom.progressLabel.textContent = "분석 완료";
  dom.progressBar.style.width = "100%";
  dom.selectionSummary.textContent = buildSelectionSummary();
  dom.personaBadge.innerHTML = buildPersonaMarkup(riderProfile);
  renderTypeBreakdown(riderProfile);
  dom.resultSummary.textContent = `총 ${bikeDatabase.length}개 실제 브랜드 모델 중 현재 답변과 가장 잘 맞는 상위 ${ranked.length}개를 추렸습니다. 비율은 질문별 최대 기여도 기준으로 정규화했습니다.`;
  dom.saveStatus.textContent = "원하면 현재 결과를 저장해 나중에 다시 비교할 수 있습니다.";

  const [bestMatch, ...others] = ranked;
  renderHeroVisual(bestMatch.category);
  dom.topRecommendation.innerHTML = createBikeCard(bestMatch, true);
  dom.resultList.innerHTML = others.map((bike) => createBikeCard(bike, false)).join("");
  dom.resultCard.scrollIntoView({ behavior: "smooth", block: "start" });
  state.latestResultSnapshot = {
    id: `${Date.now()}`,
    savedAtLabel: new Date().toLocaleString("ko-KR"),
    typeCode: riderProfile.typeCode,
    personaLabel: riderProfile.name,
    axisSummary: riderProfile.axisSummary,
    selectionSummary: buildSelectionSummary(),
    topRecommendation: {
      brand: bestMatch.brand,
      model: bestMatch.model,
      category: bestMatch.category,
      priceText: bestMatch.priceText,
      matchPercent: bestMatch.matchPercent
    },
    topThree: ranked.slice(0, 3).map((bike) => ({
      brand: bike.brand,
      model: bike.model,
      matchPercent: bike.matchPercent
    }))
  };
}

function createBikeCard(bike, featured) {
  const title = featured ? "가장 잘 맞는 1순위 추천" : "추천 후보";
  const highlightClass = featured ? "top-recommendation" : "result-item";

  return `
    <article class="${highlightClass}">
      <div class="result-card-layout">
        <div>
          <div class="result-title-row">
            <div>
              <p class="eyebrow">${title}</p>
              <h3>${bike.brand} ${bike.model}</h3>
            </div>
            <span class="score-pill">적합도 ${bike.matchPercent}%</span>
          </div>
          <div class="result-meta">
            <span class="pill">${bike.category}</span>
            <span class="pill">${bike.priceText}</span>
          </div>
          <p>${bike.summary}</p>
          <div class="result-grid">
            <div>
              <strong>잘 맞는 이유</strong>
              <div class="tag-list">
                ${bike.reasons.map((reason) => `<span class="tag">${reason}</span>`).join("")}
              </div>
            </div>
            <div>
              <strong>대표 키워드</strong>
              <div class="tag-list">
                ${bike.fitTags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
              </div>
            </div>
          </div>
        </div>
        ${getBikeVisualMarkup(bike.category, featured ? "1순위 바이크" : "추천 무드", featured ? false : true)}
      </div>
    </article>
  `;
}

dom.startButton.addEventListener("click", startQuestionnaire);
dom.resetButton.addEventListener("click", resetQuestionnaire);
dom.retakeButton.addEventListener("click", startQuestionnaire);
dom.backButton.addEventListener("click", goBack);
dom.saveResultButton.addEventListener("click", saveCurrentResult);
dom.clearSavedButton.addEventListener("click", clearSavedResults);

renderDatasetStats();
renderSavedResults();
resetQuestionnaire();
