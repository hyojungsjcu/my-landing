const content = {
  brand: '한끼반찬',
  accessibility: {
    navigation: '페이지 메뉴',
    backToTop: '페이지 맨 위로',
  },
  navigation: [
    { label: '고민 살펴보기', href: '#concerns' },
    { label: '서비스 소개', href: '#benefits' },
    { label: '이용 방법', href: '#how-it-works' },
    { label: '자주 묻는 질문', href: '#faq' },
  ],
  headerCta: '오픈 소식',
  hero: {
    eyebrow: '혼자 먹는 오늘도, 든든하게',
    title: '퇴근 후, 한 끼는\n가볍게 챙기세요',
    description: '1인분 반찬을 퇴근 시간에 맞춰 받아보세요.',
    cta: '오픈 소식 먼저 보기',
    imageLabel: '따뜻한 집밥 한 상',
    dishLabel: '오늘의 집밥',
    dishNote: '작지만 든든한 한 끼',
    sideDishes: ['오늘의 반찬', '딱 좋은 한 끼'],
  },
  concerns: {
    eyebrow: '혼밥의 작은 고민들',
    title: '혼자 먹을 밥, 매일 고민되니까',
    items: [
      { icon: '🥬', text: '장을 보면 식재료가 남아요.' },
      { icon: '⏰', text: '요리할 시간이 부족해요.' },
      { icon: '🍜', text: '자꾸 라면만 먹게 돼요.' },
    ],
  },
  benefits: {
    eyebrow: '한끼반찬이 돕는 방법',
    title: '혼자 먹을 만큼, 편하게 챙기는 반찬',
    items: [
      {
        icon: '🥣',
        title: '1인분 소포장',
        description: '혼자 먹기 좋은 양으로 준비해요.',
      },
      {
        icon: '🚲',
        title: '퇴근 시간 맞춤 배송',
        description: '퇴근 시간에 맞춰 받아볼 수 있어요.',
      },
      {
        icon: '🗓️',
        title: '주간 메뉴 선택',
        description: '한 주의 메뉴를 직접 골라요.',
      },
    ],
  },
  process: {
    eyebrow: '이용 방법',
    title: '고르고, 받고, 맛있게 챙겨요',
    steps: [
      '주간 메뉴를 골라요.',
      '퇴근 시간에 맞춰 반찬을 받아요.',
      '반찬으로 간편하게 한 끼를 챙겨요.',
    ],
  },
  faq: {
    eyebrow: '궁금한 점을 확인하세요',
    title: '자주 묻는 질문',
    items: [
      {
        question: '반찬은 몇 인분으로 구성되나요?',
        answer: '한끼반찬은 혼자 즐길 수 있는 1인분 소포장으로 구성될 예정이에요.',
      },
      {
        question: '주간 메뉴는 직접 선택할 수 있나요?',
        answer: '네, 한 주의 메뉴 중 원하는 반찬을 직접 골라 담을 수 있도록 준비하고 있어요.',
      },
      {
        question: '배송 시간은 어떻게 선택하나요?',
        answer: '퇴근 시간에 맞춰 반찬을 받아볼 수 있도록 배달 시간대 선택 기능을 제공할 예정이에요.',
      },
    ],
  },
  waitlist: {
    eyebrow: '오픈 소식을 가장 먼저',
    title: '대기자 등록',
    description: '이메일을 등록하고 한끼반찬의 오픈 소식을 받아보세요.',
    emailLabel: '이메일 주소',
    emailPlaceholder: 'name@example.com',
    submit: '등록하기',
    error: '이메일 형식을 확인해 주세요.',
    done: '대기자 등록이 완료됐어요!',
    storageError: '등록 정보를 저장하지 못했어요. 잠시 후 다시 시도해 주세요.',
    count: '이 브라우저에서 등록된 대기자:',
    countUnit: '명',
  },
  launch: {
    eyebrow: '곧 만나요',
    title: '한끼반찬의 오픈 소식을 받아보세요',
    description:
      '오픈 알림 신청 기능은 준비 중이에요. 한끼반찬의 시작을 기대해 주세요.',
    note: '정식 오픈과 함께 다시 찾아올게요.',
  },
  footer: '오늘도 잘 챙겨 먹어요.',
}

export default content
