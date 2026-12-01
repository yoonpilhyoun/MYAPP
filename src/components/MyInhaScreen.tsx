import React, { useState } from 'react';
import {
  BadgeCheck,
  Bell,
  BookOpen,
  Calendar,
  ChevronRight,
  Clock,
  Heart,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Wallet,
  X,
} from 'lucide-react';
import {
  Listing,
  MeetupSlot,
  formatKrw,
} from '../types/market';
import { ProductThumbnail, StudentAvatar } from './MarketVisuals';

interface MyInhaScreenProps {
  myListings: Listing[];
  likedListings: Listing[];
  timetableSlots: MeetupSlot[];
  onToggleTimetableSlot: (slotId: string) => void;
  onSelectListing: (listing: Listing) => void;
  onNotify: (msg: string) => void;
  onGoOnboarding: () => void;
}

type DrawerType =
  | null
  | 'sales'
  | 'purchases'
  | 'likes'
  | 'timetable'
  | 'escrow'
  | 'settings';

const EXTRA_TIMETABLE_OPTIONS: MeetupSlot[] = [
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
  {
    id: 'slot-fri-lunch',
    label: '금요일 12:30~13:10 점심',
    day: '금',
    timeRange: '12:30~13:10',
    tag: '점심',
  },
];

const SAMPLE_PURCHASES = [
  {
    id: 'p-1',
    title: '항공서비스 영어 회화 교재 (최신판)',
    price: 11000,
    date: '2026.11.24',
    zone: '학생회관 로비',
  },
  {
    id: 'p-2',
    title: '아이패드 에어 5 케이스 + 애플펜슬 펜촉',
    price: 15000,
    date: '2026.11.12',
    zone: '도서관 앞',
  },
  {
    id: 'p-3',
    title: '컴퓨터활용능력 1급 실기 요약집',
    price: 9000,
    date: '2026.10.29',
    zone: '7호관/종합관 앞',
  },
];

export function MyInhaScreen({
  myListings,
  likedListings,
  timetableSlots,
  onToggleTimetableSlot,
  onSelectListing,
  onNotify,
  onGoOnboarding,
}: MyInhaScreenProps) {
  const [activeDrawer, setActiveDrawer] = useState<DrawerType>(null);

  const salesCount = Math.max(6, 5 + myListings.length);
  const likesCount = Math.max(9, 8 + likedListings.length);

  const mannerReviews = [
    { text: '학생회관 로비에서 시간 딱 맞춰 와주셨어요!', count: 11 },
    { text: '실습 장비가 설명 그대로 깨끗해요', count: 7 },
    { text: '답장이 빨라서 공강에 편하게 거래했어요', count: 9 },
  ];

  const menuItems = [
    {
      id: 'sales' as const,
      icon: Tag,
      iconColor: 'text-[#4F46E5]',
      label: `내 판매내역 (${salesCount})`,
    },
    {
      id: 'purchases' as const,
      icon: ShoppingBag,
      iconColor: 'text-[#4F46E5]',
      label: '구매내역 (12)',
    },
    {
      id: 'likes' as const,
      icon: Heart,
      iconColor: 'text-[#FF5A2C]',
      label: `찜한 상품 (${likesCount})`,
    },
    {
      id: 'timetable' as const,
      icon: Calendar,
      iconColor: 'text-[#4F46E5]',
      label: '내 공강 시간표 연동 관리',
    },
    {
      id: 'escrow' as const,
      icon: Wallet,
      iconColor: 'text-[#4F46E5]',
      label: '에스크로 안전결제 정산 계좌',
    },
  ];

  return (
    <div className="pb-24 lg:pb-12">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-[#EAEEF6]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 h-14 flex items-center justify-between">
          <h1 className="text-[18px] font-extrabold text-[#111827]">마이 인하공전</h1>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNotify('새로운 공강 거래 알림 1건이 있습니다.')}
              aria-label="알림"
              className="h-10 w-10 rounded-full bg-[#F4F6FB] hover:bg-[#E9EDF7] text-[#1E293B] flex items-center justify-center transition-colors"
            >
              <Bell className="h-4.5 w-4.5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveDrawer('settings')}
              aria-label="설정"
              className="h-10 w-10 rounded-full bg-[#F4F6FB] hover:bg-[#E9EDF7] text-[#1E293B] flex items-center justify-center transition-colors"
            >
              <Settings className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Left Column: Profile + Campus Manner GPA */}
          <div className="lg:col-span-6 space-y-4">
            {/* Profile Card */}
            <section className="rounded-2xl bg-white border border-[#E6EAF4] p-5 space-y-5 shadow-xs">
              <div className="flex items-center gap-4">
                <StudentAvatar name="이지은" size="lg" />
                <div className="min-w-0 flex-1 space-y-1.5">
                  <h2 className="text-[20px] font-extrabold text-[#111827]">이지은</h2>
                  <div className="inline-flex items-center gap-1.5 rounded-xl bg-[#EEF0FF] px-3 py-1.5 text-xs font-bold text-[#4338CA]">
                    <BadgeCheck className="h-4 w-4 text-[#4F46E5] shrink-0" />
                    <span>항공경영과 24학번 · @itc.ac.kr 재학생 인증</span>
                  </div>
                </div>
              </div>

              {/* 3-Column Metrics */}
              <div className="grid grid-cols-3 divide-x divide-[#EEF1F7] pt-4 border-t border-[#F0F2F8] text-center">
                <div>
                  <p className="text-[18px] font-extrabold text-[#111827] tabular-nums">
                    18회
                  </p>
                  <p className="text-xs font-medium text-[#64748B] mt-0.5">거래 완료</p>
                </div>
                <div>
                  <p className="text-[18px] font-extrabold text-[#111827] tabular-nums">
                    98%
                  </p>
                  <p className="text-xs font-medium text-[#64748B] mt-0.5">응답률</p>
                </div>
                <div>
                  <p className="text-[18px] font-extrabold text-[#111827] tabular-nums">
                    4분
                  </p>
                  <p className="text-xs font-medium text-[#64748B] mt-0.5">평균 응답</p>
                </div>
              </div>
            </section>

            {/* Campus Manner GPA Card */}
            <section className="rounded-2xl bg-white border border-[#E6EAF4] p-5 space-y-4 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-[15px] font-extrabold text-[#111827]">
                  나의 캠퍼스 매너학점
                </h2>
                <span className="rounded-full bg-[#FFF2EE] px-3 py-1 text-xs font-bold text-[#E04319]">
                  캠퍼스 상위 5%
                </span>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-[36px] leading-none font-extrabold text-[#4F46E5] tabular-nums">
                  4.4
                </span>
                <span className="text-sm font-bold text-[#64748B] tabular-nums">
                  / 4.5 (A+ 우수 학우)
                </span>
              </div>

              {/* Gradient GPA Bar */}
              <div className="h-2.5 w-full rounded-full bg-[#EEF1F7] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#4F46E5] via-[#8B5CF6] to-[#FF5A2C]"
                  style={{ width: `${(4.4 / 4.5) * 100}%` }}
                />
              </div>

              {/* Manner Highlights */}
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#EEF0FF] px-3 py-1.5 text-xs font-bold text-[#4338CA]">
                  <Clock className="h-3.5 w-3.5" />
                  공강 칼약속
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#EEF0FF] px-3 py-1.5 text-xs font-bold text-[#4338CA]">
                  <BookOpen className="h-3.5 w-3.5" />
                  전공책 상태 최상
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#EEF0FF] px-3 py-1.5 text-xs font-bold text-[#4338CA]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  안전구역 100% 준수
                </span>
              </div>
            </section>
          </div>

          {/* Right Column: Peer Manner Reviews + Menu Rows */}
          <div className="lg:col-span-6 space-y-4">
            {/* Peer Reviews */}
            <section className="rounded-2xl bg-white border border-[#E6EAF4] p-5 space-y-3 shadow-xs">
              <h2 className="text-[15px] font-extrabold text-[#111827]">
                학우들이 남긴 매너 평가
              </h2>
              <div className="divide-y divide-[#F0F2F8]">
                {mannerReviews.map((review) => (
                  <div
                    key={review.text}
                    className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
                  >
                    <p className="text-[13px] sm:text-sm font-medium text-[#1E293B]">
                      {review.text}
                    </p>
                    <span className="shrink-0 rounded-full bg-[#EEF0FF] px-3 py-1 text-xs font-extrabold text-[#4F46E5] tabular-nums">
                      ×{review.count}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Interactive Menu List */}
            <section className="rounded-2xl bg-white border border-[#E6EAF4] overflow-hidden shadow-xs divide-y divide-[#F0F2F8]">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveDrawer(item.id)}
                    className="w-full min-h-[56px] px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-[#F8FAFD] active:bg-[#F1F4FA] transition-colors text-left"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`h-5 w-5 ${item.iconColor}`} />
                      <span className="text-[14px] font-bold text-[#111827]">
                        {item.label}
                      </span>
                    </div>
                    <ChevronRight className="h-4.5 w-4.5 text-[#94A3B8]" />
                  </button>
                );
              })}
            </section>
          </div>
        </div>
      </div>

      {/* Sub-view Drawer / Modal */}
      {activeDrawer && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full sm:max-w-lg max-h-[82vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[#111827]">
                {activeDrawer === 'sales' && '내 판매내역'}
                {activeDrawer === 'purchases' && '구매내역'}
                {activeDrawer === 'likes' && '찜한 상품'}
                {activeDrawer === 'timetable' && '내 공강 시간표 연동 관리'}
                {activeDrawer === 'escrow' && '에스크로 안전결제 정산 계좌'}
                {activeDrawer === 'settings' && '계정 및 인증 설정'}
              </h3>
              <button
                type="button"
                onClick={() => setActiveDrawer(null)}
                className="h-9 w-9 rounded-full bg-[#F4F6FB] text-[#64748B] flex items-center justify-center"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {activeDrawer === 'sales' && (
              <div className="space-y-3">
                {myListings.length === 0 ? (
                  <p className="text-sm text-[#64748B] py-4 text-center">
                    최근 등록한 내 매물이 없습니다.
                  </p>
                ) : (
                  myListings.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveDrawer(null);
                        onSelectListing(item);
                      }}
                      className="w-full text-left rounded-xl border border-[#E6EAF4] p-3 flex items-center gap-3 hover:border-[#C7D2FE]"
                    >
                      <ProductThumbnail
                        imageUrl={item.image_url}
                        title={item.title}
                        category={item.category}
                        size="sm"
                        className="h-14 w-14 rounded-lg shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-[#111827] truncate">
                          {item.title}
                        </p>
                        <p className="text-xs font-extrabold text-[#4F46E5] tabular-nums mt-0.5">
                          {formatKrw(item.price_krw)} · {item.campus_zone}
                        </p>
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}

            {activeDrawer === 'purchases' && (
              <div className="divide-y divide-[#F0F2F8]">
                {SAMPLE_PURCHASES.map((p) => (
                  <div key={p.id} className="py-3 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#111827] truncate">{p.title}</p>
                      <p className="text-xs text-[#64748B] mt-0.5">
                        {p.date} · {p.zone} 직거래 완료
                      </p>
                    </div>
                    <span className="text-sm font-extrabold text-[#111827] tabular-nums shrink-0">
                      {formatKrw(p.price)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeDrawer === 'likes' && (
              <div className="space-y-3">
                {likedListings.length === 0 ? (
                  <p className="text-sm text-[#64748B] py-4 text-center">
                    아직 찜한 상품이 없어요. 상세 페이지에서 하트를 눌러보세요!
                  </p>
                ) : (
                  likedListings.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveDrawer(null);
                        onSelectListing(item);
                      }}
                      className="w-full text-left rounded-xl border border-[#E6EAF4] p-3 flex items-center gap-3 hover:border-[#C7D2FE]"
                    >
                      <ProductThumbnail
                        imageUrl={item.image_url}
                        title={item.title}
                        category={item.category}
                        size="sm"
                        className="h-14 w-14 rounded-lg shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-[#111827] truncate">
                          {item.title}
                        </p>
                        <p className="text-xs font-extrabold text-[#111827] tabular-nums mt-0.5">
                          {formatKrw(item.price_krw)}
                        </p>
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}

            {activeDrawer === 'timetable' && (
              <div className="space-y-3">
                <p className="text-xs leading-relaxed text-[#64748B]">
                  체크한 공강 시간은 1:1 채팅에서 상대 학우와 겹치는 추천 거래 시간으로 자동 매칭됩니다.
                </p>
                <div className="space-y-2">
                  {EXTRA_TIMETABLE_OPTIONS.map((slot) => {
                    const active = timetableSlots.some((s) => s.id === slot.id);
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => onToggleTimetableSlot(slot.id)}
                        className={`w-full min-h-[46px] rounded-xl px-4 py-2.5 text-sm font-bold flex items-center justify-between transition-all ${
                          active
                            ? 'bg-[#4F46E5] text-white'
                            : 'bg-[#F4F6FA] text-[#475569] hover:bg-[#E9EEF8]'
                        }`}
                      >
                        <span className="tabular-nums">{slot.label}</span>
                        <span className="text-xs">{active ? '연동됨' : '선택'}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {activeDrawer === 'escrow' && (
              <div className="space-y-3">
                <div className="rounded-2xl bg-[#F4F6FF] border border-[#DFE4FF] p-4 space-y-1.5">
                  <p className="text-xs font-bold text-[#4F46E5]">등록된 정산 계좌</p>
                  <p className="text-base font-extrabold text-[#111827] tabular-nums">
                    신한은행 110-482-****** (이지은)
                  </p>
                  <p className="text-xs text-[#64748B]">
                    직거래 현장 확인 완료 시 수수료 0원으로 즉시 입금됩니다.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveDrawer(null);
                    onNotify('에스크로 정산 계좌 인증 상태가 정상입니다.');
                  }}
                  className="w-full min-h-[48px] rounded-xl bg-[#4F46E5] text-white text-sm font-bold"
                >
                  계좌 인증 상태 확인
                </button>
              </div>
            )}

            {activeDrawer === 'settings' && (
              <div className="space-y-3">
                <div className="rounded-xl bg-[#F8FAFD] border border-[#E6EAF4] p-4 text-xs text-[#475569] space-y-1">
                  <p className="font-bold text-[#111827]">인증 완료 계정</p>
                  <p>20241082@itc.ac.kr · 항공경영과 24학번</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActiveDrawer(null);
                    onGoOnboarding();
                  }}
                  className="w-full min-h-[48px] rounded-xl border border-[#DCE2F0] text-sm font-bold text-[#334155] hover:bg-[#F8FAFD]"
                >
                  재학생 인증 화면 다시 보기
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
