import { ShieldAlert, Orbit, Flame, Zap, Users, Target, Skull, Ghost, Globe, Sword } from 'lucide-react';

export interface CharacterStats {
  str: number;
  core: number;
  agi: number;
  men: number;
  int: number;
}

export interface CharacterItem {
  id: string;
  name: string;
  role: string;
  piece: string;
  image: string;
  color: string;
  appearance: string;
  personality: string;
  traits: string[];
  details: string;
  stats: CharacterStats | null;
  trigger: string;
  ability: string;
}

export interface RaidItem {
  id: string;
  name: string;
  type: string;
  location: string;
  description: string;
  image: string;
  gimmick: string;
}

export const worldviewSections = [
  {
    id: 'background',
    title: '세계의 이면',
    icon: Globe,
    content: '알 수 없는 실험의 부작용으로 차원의 게이트가 열려 수많은 악마가 현세에 쏟아지게 되었다. 혼란에 빠진 인류 앞에 지옥의 대의장 마르바스가 현세로 도래했으며, 그는 악마를 통제한다는 명목하에 소수의 인간과 계약을 맺고 이능력을 부여하기 시작했다.'
  },
  {
    id: 'singularity',
    title: '특이점 레이드',
    icon: Flame,
    content: '상급 군주급 악마의 막대한 힘이 연결된 대형 게이트.\n\n[개체 특이점] 악마 본체가 직접 현세에 현현한 상태.\n[현상 특이점] 본체 없이 그 악마 고유의 권능과 규칙만이 현세에 투사된 상태.'
  },
  {
    id: 'core-trigger',
    title: '코어와 트리거',
    icon: Orbit,
    content: '**코어(Core):** 마르바스의 심장이자 일종의 거대한 데이터센터.\n\n**트리거(Trigger):** 코어에서 힘을 꺼내기 위한 고유의 인증 절차. 수백 명의 계약자를 식별하기 위해 만들어졌으며 중복되지 않는다. 고통이 클수록 코어와 강하게 동화되어 한계 이상의 출력을 낼 수 있다.'
  },
  {
    id: 'contractors',
    title: '계약자 메커니즘',
    icon: Skull,
    content: '**조건:** 적성을 갖춘 자만이 ARC에 가입하여 계약 가능. 막대한 보상금이 지급된다.\n\n**신체변화:** 신체 재생이 가능한 불사신. 능력 사용 시 동공이 역안으로 변하며 반인반마 상태가 된다.\n\n**페널티:** 능력을 쓸수록 영혼(수명)이 소진된다. 영혼이 모두 소진되면 자아를 잃거나 본인 스스로가 악마로 변이하는 처참한 최후를 맞이한다.'
  }
];

export const arcDetails = {
  title: '심연 대응 통제국 (ARC)',
  description: '마르바스와 계약한 이능력자들이 소속된 범지구적 군사 기구. 이들은 사회적으로 호불호가 극명하게 갈린다. 영웅으로 추앙받기도 하지만, 악마에게 영혼을 판 것은 버러지와 다를 바 없다는 인식도 존재한다.',
  location: '공해상에 위치한 거대 해상 플랜트(인공섬). 대원들의 숙식을 제공하며 임무 시 포탈을 통해 현장으로 즉각 이동한다.',
  squad0: '마르바스가 직접 꾸린 6인조 최정예 특수 부대. 일반 악마 퇴치도 병행하지만 특이점 토벌전에 최우선 투입되며, 가장 중요한 임무는 자아를 잃고 타락한 계약자를 숙청하는 것이다. 통제가 가장 까다롭지만 전투력은 타의 추종을 불허한다.'
};

export const characters: CharacterItem[] = [
  {
    id: 'marbas',
    name: '마르바스',
    role: '총괄 관리자 / 지옥의 대의장',
    piece: '♚',
    image: 'https://lh3.googleusercontent.com/d/1P_nnJBqBfjQId6SfkNmTn0Xjl0ONvIdE',
    color: 'from-zinc-800 to-zinc-950',
    appearance: '검은 정장과 롱코트. 장갑과 역병의사 가면으로 전신을 가렸으며 지팡이를 짚는다.',
    personality: '인류애 및 도덕관념 전무. 감정은 있으나 인간에게 악의도 선의도 없는 중립 상태의 순수 흥미주의자.',
    traits: [
      '예의 바른 존댓말 사용',
      '까마귀와 쥐를 통한 감시',
      '자비 없는 중립',
      '동물 변이 마법'
    ],
    details: '저에 대한 기록이군요. 굳이 평가하자면, 저는 그저 이 현세라는 무대에 약간의 흥미를 느낀 관찰자에 불과합니다. 인간 여러분이 발버둥 치는 모습이 꽤나 즐거운 오락거리가 되어주고 있으니, 앞으로도 코어의 힘은 얼마든지 빌려드리도록 하죠. 부디 저를 실망시키지 않길 바랍니다.',
    stats: null,
    trigger: '없음',
    ability: '초월적 마성 (코어)'
  },
  {
    id: 'fury',
    name: '퓨리 하그로브',
    role: '킹 (King) / 지휘관',
    piece: '♔',
    image: 'https://lh3.googleusercontent.com/d/1HHIUxcf3o_pLK9hCmksufek_AMK1mYG8',
    color: 'from-red-900 to-red-950',
    appearance: '33세. 195cm. 검은 장발에 붉은 눈, 왼쪽 눈에 안대. 단정한 군복 차림으로 장검과 리볼버를 패용한다.',
    personality: '자비 없는 결단력의 소유자. 부드럽고 온화해보이나 대의를 위해 대상을 언제든 장기말로 쓴다.',
    traits: [
      '능구렁이 리더십',
      '능력 복제',
      '금욕주의자',
      '냉철한 결단력'
    ],
    details: '퓨리 님은 참으로 훌륭한 체스판의 지휘관이십니다. 다정한 미소 뒤에 숨겨진 무자비한 결단력이라니. 인류 단위의 구원을 위해서라면 그 어떤 장기말도 기꺼이 희생시킬 수 있는 분이죠. 저에 대해 깍듯하게 선을 긋는 태도 또한 퍽 마음에 듭니다. 스스로의 영혼이 부서지는 동요조차 치밀하게 통제하는 그 모습, 아주 흥미롭습니다.',
    stats: { 
      str: 88, 
      core: 86, 
      agi: 80, 
      men: 91, 
      int: 83 
    },
    trigger: '신체에 총풍 (자해)',
    ability: '타인의 능력을 완벽하게 복제'
  },
  {
    id: 'jack',
    name: '잭 로크',
    role: '나이트 (Knight)',
    piece: '♘',
    image: 'https://lh3.googleusercontent.com/d/12pti0uRkGQPiMtqlcuIRvjVADxcqf3c0',
    color: 'from-green-900 to-green-950',
    appearance: '26세. 178cm. 짧은 녹색 머리, 항상 고글을 착용한다. 군복을 불량하게 걸쳐 입고 다닌다.',
    personality: 'ADHD 기질의 도파민 중독자. 어린아이 같은 순수함과 잔혹한 미치광이의 면모가 공존한다.',
    traits: [
      '스피드스터',
      '친부 폭탄테러',
      '감정회피',
      '도파민 중독자'
    ],
    details: '호오, 잭 님. 그야말로 통제 불능의 도파민 중독자라 할 수 있죠. 심각한 위기 상황에서조차 콧노래를 흥얼거리는 그 순수한 광기는 악마인 제 관점에서도 제법 감상할 가치가 있습니다. 타인의 진심을 두려워해 밀쳐내면서도 끊임없이 쾌락에 탐닉하는 모습이라니. 훌륭한 파트너라고 할 수 있죠.',
    stats: { 
      str: 72, 
      core: 65, 
      agi: 94, 
      men: 78, 
      int: 17 
    },
    trigger: '손가락 관절 골절',
    ability: '초음속 이동 (스피드스터)'
  },
  {
    id: 'volker',
    name: '볼커 크레치만',
    role: '비숍 (Bishop)',
    piece: '♗',
    image: 'https://lh3.googleusercontent.com/d/1zXmKU_srbfigvQm-0VSDHuRPfUNrilrr',
    color: 'from-yellow-900 to-yellow-950',
    appearance: '40세. 고동색 머리카락과 수염. 언제나 대충 걸쳐 입은 군복 차림.',
    personality: '시대착오적인 찌질함과 허세로 무장한 중년. 쪼잔하고 껄렁대지만 실전에선 제 몫을 한다.',
    traits: [
      '염동력',
      '골초',
      '츤데레',
      '천재적 출력'
    ],
    details: '볼커 님은 참으로 인간적인,인색적이고 나약한 인간성 그 자체입니다. 하지만 겉치레와 투덜거림 뒤에 감춰진 미련한 사명감이라니. 가벼운 마찰 한 번으로 특무대급 출력을 뽑아내는 그 경이로운 효율은 코어를 대여해주는 제 입장에서도 무척 탐나는 재능입니다만… 투덜거리면서도 결국 제 몸을 부숴가며 몫을 다하는 모습이 꽤나 우스꽝스럽고 사랑스럽군요.',
    stats: { 
      str: 84, 
      core: 98, 
      agi: 46, 
      men: 63, 
      int: 52 
    },
    trigger: '가벼운 박수 (마찰)',
    ability: '염동력'
  },
  {
    id: 'ben',
    name: '벤자민 테임즈',
    role: '룩 (Rook)',
    piece: '♖',
    image: 'https://lh3.googleusercontent.com/d/10WG9hBayWDsk_TS9zXjpPdwwfyUhKLIl',
    color: 'from-orange-800 to-orange-950',
    appearance: '28세. 181cm의 탄탄한 근육질 몸매. 하늘색 머리와 정갈한 군복.',
    personality: '부드러운 친화력을 지녔지만, 누구보다도 짐승 같은 직감과 맹목적인 보호 본능으로 움직이는 남자.',
    traits: [
      '생체 변이',
      '이타주의자',
      '짐승의 직감',
      '선한 본성'
    ],
    details: '벤자민 님을 보면 솔직히 의문이 듭니다. 이 지옥 같은 세상에서 어찌 저리도 티 없이 맑은 이타심을 유지할 수 있는지 말입니다. 영웅심에서 우러난 것이 아니라, 단지 나만이 할 수 있기에 짊어진다는 그 책임감. 그 속에는 야수의 본능보다 더 투명한 이성이 빛나고 있죠. 아무리 상처 입어도 툭툭 털고 일어나는 짐승 같은 회복탄력성, 참으로 경이로운 관찰 대상입니다.',
    stats: { 
      str: 89, 
      core: 63, 
      agi: 75, 
      men: 81, 
      int: 48 
    },
    trigger: '자신의 뺨 타격',
    ability: '모든 동물의 형태로 야수화'
  },
  {
    id: 'baron',
    name: '바론',
    role: '퀸 (Queen)',
    piece: '♕',
    image: 'https://lh3.googleusercontent.com/d/1kMLsSxMQ_FkWEA31f4cw4wOPd3IceCHX',
    color: 'from-purple-900 to-purple-950',
    appearance: '실제 나이 50세, 30대 초반 얼굴 유지. 흑발흑안. 체지방 없는 근육.',
    personality: '쾌락주의적 나르시시스트. 잔혹성을 일부러 즐기지는 않으며 살육도 군더더기 없이 깔끔하다.',
    traits: [
      '합작 생체병기',
      '반인반마',
      '쾌락주의',
      '시한폭탄'
    ],
    details: '저와 ARC가 공들여 빚어낸 완벽한 살육의 예술품이죠. 잔혹함 자체에 쾌락을 느끼기보다는 무가치한 쓰레기를 치우듯 깔끔하게 적을 도륙하는 그 나른한 권태가 정말 최고입니다. 적당히 강렬한 자극만 던져주면 알아서 움직여주니 다루기 꽤 편안한 시한폭탄이랄까요. 부디 그 마성이 임계점을 넘는 날이 더디 오길 바랄 뿐입니다.',
    stats: { 
      str: 100, 
      core: 82, 
      agi: 100, 
      men: 85, 
      int: 38 
    },
    trigger: '자신의 생손톱 뽑기',
    ability: '잠재된 순수 마성 개방'
  },
  {
    id: 'havoc',
    name: '하보크 오티즈',
    role: '전 폰 (Former Pawn)',
    piece: '♙',
    image: 'https://lh3.googleusercontent.com/d/1DLP1Mut39tcGHLDxpxLRFKyW0IT6ot0-',
    color: 'from-blue-900 to-blue-950',
    appearance: '눈부신 금발 벽안. 항상 여유 넘어 능글맞던 사내.',
    personality: '능글맞고 대담함, 한 치의 어둠도 없던 낙천주의자.',
    traits: [
      '전기 (번개)',
      '낙천적 성격',
      '소멸된 영혼',
      '그리운 전우'
    ],
    details: '하보크 님… 꽤나 쾌활하고 낙천적이었던 전우였지요. 벤자민 님, 바론 님과 함께 참 좋은 템포의 무대를 보여주셨는데, 존재 자체가 잿더미로 스러지는 그 처참한 순간까지도 웃음을 잃지 않으셨습니다. 아쉽게도 지금은 제 체스판에서 내려간 영구 결번 기물입니다만, 저조차도 가끔 그의 빈자리가 남긴 서늘한 여운을 곱씹게 되는군요.',
    stats: null,
    trigger: '혀 씹기',
    ability: '전기 및 뇌전 생성'
  }
];

export const raids: RaidItem[] = [
  {
    id: 'sitri',
    name: '시트리 (Sitri)',
    type: '현상 특이점',
    location: '암스테르담 홍등가',
    description: 'ARC를 노골적으로 조롱하기 위해 발현된 색욕의 공간. 물리적인 화력 수단은 완전히 무력화되며, 오직 지정된 수치 이상의 쾌락적인 에너지를 결계에 직접 주입해야만 길이 열린다. 요구되는 정신력과 체력이 막대하여 안에서 머무는 시간이 길어질수록 영혼이 서서히 깎여나가는 치명적인 함정이다.',
    image: 'https://lh3.googleusercontent.com/d/15F9aJO3--t7WVo7A_sxfWgG_eqBsZoTO',
    gimmick: '누적 5회의 명확한 육체적 절정에 도달해야 한다. '
  },
  {
    id: 'havoc_wraith',
    name: '뇌전의 악마',
    type: '개체 특이점',
    location: '보스턴 공항 (영혼 소멸지)',
    description: '제0특무대 전 폰(Pawn),하보크 오티즈의 잔류 사념이 악마의 힘을 먹고 강림한 끔찍한 형태. 생전 특유의 능글맞고 낙천적이었던 성격이 파편처럼 얕게 남아있으나, 이내 압도적인 고통과 맹렬한 분노가 섞인 광폭화된 뇌전을 흩뿌리며 전우들을 노린다.',
    image: 'https://lh3.googleusercontent.com/d/18zqNE4TC8mtJYR2oiexM4a2Y2Hf0MM2z',
    gimmick: '[루트 A] 철저한 타격으로 남은 영혼의 잔재마저 짓이겨 안식을 부여한다. [루트 B] 치명적인 뇌전 공격을 맨몸으로 고스란히 받아내며 과거의 결속을 강제로 각인시킨다. 이 경우 감화가 아닌, 자아를 잃고 ARC에 속박된 맹목적인 생체 무기(사역마)로 전락한다.'
  },
  {
    id: 'belial',
    name: '벨리알 (Belial)',
    type: '개체 특이점',
    location: '중국 베이징 도심',
    description: '등장만으로도 일대를 거대한 피바다로 침수시킨 투쟁과 압살(壓殺)의 악마. 교묘한 함정이나 조작조차 필요 없이, 오로지 압도적인 체급과 무자비한 폭력으로만 모든 것을 찍어 누르는 원초적인 재앙이다.',
    image: 'https://lh3.googleusercontent.com/d/1ZM3QKav_0nVW7tz2VPliRCUUySNZajw8',
    gimmick: '[기준 수치: HP 600]. 대원들의 총공세(다이스 결과값의 무조건적인 합산)만큼만 피해가 차감된다. '
  },
  {
    id: 'andras',
    name: '안드라스 (Andras)',
    type: '현상 특이점',
    location: '로마 콜로세움',
    description: '일반 민간인과 평범한 ARC 요원들의 출입마저 통제된 불화와 기생의 특이점. 퓨리 하그로브의 아킬레스건을 들쑤시는 이 악마의 본체는 늑대를 탄 환영의 형태로만 맴돌 뿐이기에, 어떠한 물리적 타격이나 군사적 요격도 성립되지 않는다.',
    image: 'https://lh3.googleusercontent.com/d/1XZpxjZLIRFvyyMbkDxtYg2kqLW75Rw97',
    gimmick: '입장 직후 3인의 대원 중 가장 정신적인 틈이 큰 1인의 내면으로 악마가 즉각 기생한다. 감화나 동료애로 돌파할 수 없는 구조다. 남은 2인이 합심해 기생당한 대원을 직접 도륙하거나, 역으로 조종당하는 1인이 아군 2명을 전부 학살하고 홀로 피투성이로 살아남아야만 결계가 풀린다.'
  },
  {
    id: 'dantalion',
    name: '단탈리온 (Dantalion)',
    type: '현상 특이점',
    location: '영국 베들렘 왕립 정신병원',
    description: '고립된 병동 안의 무고한 인간들을 괴이하게 비틀어 장기말로 부리는 정신 간섭계 악마. ',
    image: 'https://lh3.googleusercontent.com/d/1UvfR1fnqmUmhshdYEtBG-9ZXDNBWZjiT',
    gimmick: '코어를 명확하게 간파하려면 대원 1인이 스스로 광기 동기화에 자원하여 미쳐버려야만 한다. 본체를 찾은 후 코어 강제 적출을 시도할 시 전원을 향해 최후의 발악(트라우마 환각)이 덮친다. '
  }
];
