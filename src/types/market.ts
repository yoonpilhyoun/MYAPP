export type Category =
  | '전체'
  | '전공서적'
  | '실습 기자재/노트북'
  | '자취용품'
  | '학과 잠바/굿즈';

export type EnrollCategory = Exclude<Category, '전체'>;

export type ItemCondition = '새 상품급' | '깔끔한 필기' | '사용감 있음';

export type CampusZone =
  | '7호관/종합관 앞'
  | '도서관 앞'
  | '학생회관 로비'
  | '정문/후문';

export type ScreenId =
  | 'onboarding'
  | 'home'
  | 'safezones'
  | 'details'
  | 'enroll'
  | 'chat'
  | 'myinha';

export interface Listing {
  id: string;
  title: string;
  category: EnrollCategory;
  price_krw: number;
  campus_zone: CampusZone | string;
  seller_name: string;
  seller_dept?: string;
  seller_badge?: string;
  manner_gpa?: number;
  condition?: ItemCondition | string;
  is_escrow?: boolean;
  image_url?: string | null;
  description?: string;
  likes_count?: number;
  views_count?: number;
  chat_count?: number;
  urgency_badge?: string | null;
  is_trending?: boolean;
  trending_label?: string;
  free_slots?: string[];
  created_at: string;
  source?: 'supabase' | 'sample' | 'local';
  is_mine?: boolean;
  reserved?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'other' | 'system';
  text: string;
  time: string;
}

export interface MeetupSlot {
  id: string;
  label: string;
  day: string;
  timeRange: string;
  tag: string;
}

export interface ChatThread {
  id: string;
  listingId: string;
  listingTitle: string;
  listingPrice: number;
  listingImageUrl?: string | null;
  listingCategory: EnrollCategory;
  partnerName: string;
  partnerDept: string;
  partnerGpa: number;
  campusZone: string;
  statusText: string;
  confirmedSlotId?: string | null;
  confirmedZone?: string | null;
  messages: ChatMessage[];
}

export interface CampusZoneInfo {
  id: CampusZone;
  shortName: string;
  spotDetail: string;
  cctvNote: string;
  footTraffic: string;
  x: number;
  y: number;
}

export const CATEGORIES: Category[] = [
  '전체',
  '전공서적',
  '실습 기자재/노트북',
  '자취용품',
  '학과 잠바/굿즈',
];

export const ENROLL_CATEGORIES: EnrollCategory[] = [
  '전공서적',
  '실습 기자재/노트북',
  '자취용품',
  '학과 잠바/굿즈',
];

export const ITEM_CONDITIONS: ItemCondition[] = [
  '새 상품급',
  '깔끔한 필기',
  '사용감 있음',
];

export const CAMPUS_ZONES: CampusZoneInfo[] = [
  {
    id: '7호관/종합관 앞',
    shortName: '7호관 앞',
    spotDetail: '7호관/종합관 앞 벤치 (공식 CCTV 안전구역)',
    cctvNote: 'CCTV 상시 가동 · 공대/컴정과 유동인구 최다',
    footTraffic: '유동인구 매우 많음',
    x: 50,
    y: 54,
  },
  {
    id: '도서관 앞',
    shortName: '도서관 앞',
    spotDetail: '인하공전 도서관 정문 앞 광장 벤치',
    cctvNote: 'CCTV 상시 가동 · 전공서적 거래 추천 구역',
    footTraffic: '유동인구 많음',
    x: 26,
    y: 42,
  },
  {
    id: '학생회관 로비',
    shortName: '학생회관 로비',
    spotDetail: '학생회관 1층 로비 편의점 앞 테이블',
    cctvNote: '실내 CCTV 가동 · 우천 시 쾌적한 직거래',
    footTraffic: '유동인구 매우 많음',
    x: 68,
    y: 66,
  },
  {
    id: '정문/후문',
    shortName: '정문/후문',
    spotDetail: '인하공전 정문 경비실 옆 / 후문 자취촌 입구',
    cctvNote: '경비실 인접 CCTV · 자취용품 픽업 편리',
    footTraffic: '하교 시간대 활발',
    x: 82,
    y: 26,
  },
];

export const FREE_TIME_SLOTS: string[] = [
  '점심 12~13시',
  '오후 공강 14~16시',
  '수업 후 17시~',
];

export const DEFAULT_TIMETABLE_SLOTS: MeetupSlot[] = [
  {
    id: 'slot-tue-lunch',
    label: '오늘(화) 12:20~12:40 점심',
    day: '화',
    timeRange: '12:20~12:40',
    tag: '점심',
  },
  {
    id: 'slot-wed-afternoon',
    label: '내일(수) 14:10~14:30 공강',
    day: '수',
    timeRange: '14:10~14:30',
    tag: '공강',
  },
  {
    id: 'slot-thu-morning',
    label: '목요일 11:00~11:30 공강',
    day: '목',
    timeRange: '11:00~11:30',
    tag: '공강',
  },
];

export const SAMPLE_LISTINGS: Listing[] = [
  {
    id: 'sample-macbook-m2',
    title: '맥북 에어 M2 실습용',
    category: '실습 기자재/노트북',
    price_krw: 890000,
    campus_zone: '7호관/종합관 앞',
    seller_name: '박준혁 · 컴퓨터시스템과 22학번',
    seller_dept: '컴퓨터시스템과 22학번',
    seller_badge: '인증 22학번',
    manner_gpa: 4.5,
    condition: '새 상품급',
    is_escrow: true,
    image_url: null,
    description:
      'Xcode 및 웹개발 실습용으로 한 학기 사용했습니다. 배터리 사이클 32회, 외관 기스 전혀 없고 정품 충전기 및 파우치 함께 드려요. 7호관 앞에서 직접 켜보시고 에스크로 정산하시면 됩니다.',
    likes_count: 14,
    views_count: 124,
    chat_count: 5,
    is_trending: true,
    trending_label: '방금 12명 조회',
    free_slots: ['점심 12~13시', '오후 공강 14~16시'],
    created_at: new Date(Date.now() - 1000 * 60 * 18).toISOString(),
    source: 'sample',
  },
  {
    id: 'sample-calc-fx570',
    title: '공학용 계산기 fx-570EX',
    category: '실습 기자재/노트북',
    price_krw: 18000,
    campus_zone: '도서관 앞',
    seller_name: '정서윤 · 기계공학과 23학번',
    seller_dept: '기계공학과 23학번',
    seller_badge: '인증 23학번',
    manner_gpa: 4.3,
    condition: '새 상품급',
    is_escrow: true,
    image_url: null,
    description:
      '카시오 fx-570EX 정품입니다. 중간고사·기말고사 및 기사 자격증 시험 대비용으로 딱 좋아요. 새 건전지 넣어뒀고 커버도 깨끗합니다.',
    likes_count: 8,
    views_count: 73,
    chat_count: 2,
    is_trending: true,
    trending_label: '단 1개 남음',
    free_slots: ['점심 12~13시'],
    created_at: new Date(Date.now() - 1000 * 60 * 42).toISOString(),
    source: 'sample',
  },
  {
    id: 'sample-java-book',
    title: '[컴퓨터정보과] 자바 프로그래밍 전공서적 (A+ 필기)',
    category: '전공서적',
    price_krw: 14000,
    campus_zone: '7호관/종합관 앞',
    seller_name: '김민수 · 컴퓨터정보과 23학번',
    seller_dept: '컴퓨터정보과 23학번',
    seller_badge: '인증 23학번',
    manner_gpa: 4.4,
    condition: '깔끔한 필기',
    is_escrow: true,
    image_url: null,
    description:
      '이번 학기 A+ 받은 필기 포함입니다. 화/목 공강에 7호관 앞 직거래 선호해요. 시험 출제 포인트가 연필과 형광펜으로 깔끔하게 정리되어 있습니다.',
    likes_count: 9,
    views_count: 48,
    chat_count: 3,
    is_trending: false,
    free_slots: ['점심 12~13시', '오후 공강 14~16시'],
    created_at: new Date(Date.now() - 1000 * 60 * 6).toISOString(),
    source: 'sample',
  },
  {
    id: 'sample-varsity-jacket',
    title: '인하공전 항공운항/기계과 학과 잠바 L (실착 2회)',
    category: '학과 잠바/굿즈',
    price_krw: 38000,
    campus_zone: '학생회관 로비',
    seller_name: '최도현 · 기계공학과 24학번',
    seller_dept: '기계공학과 24학번',
    seller_badge: '인증 24학번',
    manner_gpa: 4.4,
    condition: '새 상품급',
    is_escrow: true,
    image_url: null,
    description:
      '사이즈 미스로 실착 2회만 하고 드라이클리닝 후 보관했습니다. 소매 가죽 부분 하자 없고 자수 상태 최상이에요. 학생회관 로비에서 바로 입어보실 수 있어요.',
    likes_count: 6,
    views_count: 39,
    chat_count: 2,
    is_trending: false,
    free_slots: ['점심 12~13시'],
    created_at: new Date(Date.now() - 1000 * 60 * 14).toISOString(),
    source: 'sample',
  },
  {
    id: 'sample-microwave',
    title: '인하대 후문 자취방 미니 전자레인지 급처',
    category: '자취용품',
    price_krw: 32000,
    campus_zone: '정문/후문',
    seller_name: '한소희 · 실내건축과 23학번',
    seller_dept: '실내건축과 23학번',
    seller_badge: '후문 자취촌',
    manner_gpa: 4.5,
    condition: '사용감 있음',
    is_escrow: false,
    image_url: null,
    description:
      '자취방 이사 때문에 급처합니다! 20L 화이트 미니 전자레인지이고 내부 스팀 청소까지 완료해뒀어요. 인하대 후문 자취촌 앞 직거래 우대합니다.',
    likes_count: 6,
    views_count: 55,
    chat_count: 3,
    is_trending: false,
    free_slots: ['오후 공강 14~16시', '수업 후 17시~'],
    created_at: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    source: 'sample',
  },
  {
    id: 'sample-math-book',
    title: '공학수학 1 전공서적 (필기 깔끔)',
    category: '전공서적',
    price_krw: 14000,
    campus_zone: '도서관 앞',
    seller_name: '이지은 · 항공경영과 24학번',
    seller_dept: '항공경영과 24학번',
    seller_badge: '인증 24학번',
    manner_gpa: 4.4,
    condition: '깔끔한 필기',
    is_escrow: true,
    image_url: null,
    description:
      '과제 풀이 힌트와 공식 요약 포스트잇이 붙어 있어 1학년 전공 기초 수업 듣는 학우분께 추천해요. 도서관 앞이나 7호관 앞에서 직거래 가능합니다.',
    likes_count: 5,
    views_count: 31,
    chat_count: 1,
    is_trending: false,
    free_slots: ['점심 12~13시', '오후 공강 14~16시'],
    created_at: new Date(Date.now() - 1000 * 60 * 95).toISOString(),
    source: 'sample',
    is_mine: true,
  },
];

export const INITIAL_CHAT_THREADS: ChatThread[] = [
  {
    id: 'thread-java-book',
    listingId: 'sample-java-book',
    listingTitle: '자바 프로그래밍 전공서적',
    listingPrice: 14000,
    listingImageUrl: null,
    listingCategory: '전공서적',
    partnerName: '김민수',
    partnerDept: '컴퓨터정보과 23학번',
    partnerGpa: 4.4,
    campusZone: '7호관/종합관 앞',
    statusText: '안전결제 예약중',
    confirmedSlotId: null,
    confirmedZone: null,
    messages: [
      {
        id: 'm1',
        sender: 'other',
        text: '안녕하세요! 오늘 수업 끝나고 7호관 앞에서 바로 거래 가능하세요?',
        time: '11:42',
      },
      {
        id: 'm2',
        sender: 'me',
        text: '네 좋아요! 제 공강 시간표랑 맞춰볼게요',
        time: '11:43',
      },
    ],
  },
  {
    id: 'thread-varsity',
    listingId: 'sample-varsity-jacket',
    listingTitle: '인하공전 학과 잠바 L (실착 2회)',
    listingPrice: 38000,
    listingImageUrl: null,
    listingCategory: '학과 잠바/굿즈',
    partnerName: '최도현',
    partnerDept: '기계공학과 24학번',
    partnerGpa: 4.4,
    campusZone: '학생회관 로비',
    statusText: '거래 조율중',
    confirmedSlotId: null,
    confirmedZone: null,
    messages: [
      {
        id: 'm2-1',
        sender: 'other',
        text: '안녕하세요! 학생회관 로비에서 12시 30분쯤 입어보시고 결정하셔도 돼요.',
        time: '어제',
      },
    ],
  },
];

export function formatKrw(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `${safe.toLocaleString('ko-KR')}원`;
}

export function formatRelativeTime(isoString?: string): string {
  if (!isoString) return '방금 전';
  const diffMs = Date.now() - new Date(isoString).getTime();
  if (Number.isNaN(diffMs) || diffMs < 60_000) return '방금 전';
  const mins = Math.floor(diffMs / 60_000);
  if (mins < 60) return `${mins}분 전`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}시간 전`;
  const days = Math.floor(hours / 24);
  return `${days}일 전`;
}

export function getShortZoneLabel(zone: string): string {
  if (zone.includes('7호관')) return '7호관 앞';
  if (zone.includes('도서관')) return '도서관 앞';
  if (zone.includes('학생회관')) return '학생회관 로비';
  if (zone.includes('정문') || zone.includes('후문')) return '정문/후문';
  return zone;
}
