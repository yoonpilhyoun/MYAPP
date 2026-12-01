import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  BadgeCheck,
  Home,
  MessageSquare,
  Plus,
  ShieldCheck,
  Store,
  User,
} from 'lucide-react';
import {
  CAMPUS_ZONES,
  CampusZone,
  ChatThread,
  DEFAULT_TIMETABLE_SLOTS,
  EnrollCategory,
  INITIAL_CHAT_THREADS,
  Listing,
  MeetupSlot,
  SAMPLE_LISTINGS,
  ScreenId,
  formatKrw,
} from './types/market';
import { OnboardingScreen } from './components/OnboardingScreen';
import { HomeScreen } from './components/HomeScreen';
import { DetailsScreen } from './components/DetailsScreen';
import { EnrollScreen, NewListingPayload } from './components/EnrollScreen';
import { ChatScreen } from './components/ChatScreen';
import { MyInhaScreen } from './components/MyInhaScreen';
import { SafeZoneGuideScreen } from './components/SafeZoneGuideScreen';

const SUPABASE_URL = 'https://ibssfyznvfolhnaixbie.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_-qPnGgmiP_SaPwbvswfdiA_QkUGvPMl';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
  global: {
    fetch: (input: RequestInfo | URL, init?: RequestInit) =>
      globalThis.fetch(input, init),
  },
});

const ALL_TIMETABLE_POOL: MeetupSlot[] = [
  ...DEFAULT_TIMETABLE_SLOTS,
  {
    id: 'slot-fri-lunch',
    label: '금요일 12:30~13:10 점심',
    day: '금',
    timeRange: '12:30~13:10',
    tag: '점심',
  },
];

function normalizeCategory(raw?: unknown): EnrollCategory {
  const val = String(raw || '').trim();
  if (val.includes('실습') || val.includes('노트북') || val.includes('전자')) {
    return '실습 기자재/노트북';
  }
  if (val.includes('자취')) return '자취용품';
  if (val.includes('잠바') || val.includes('굿즈') || val.includes('과잠')) {
    return '학과 잠바/굿즈';
  }
  return '전공서적';
}

function normalizeSupabaseRow(row: Record<string, unknown>, idx: number): Listing {
  const id = String(row.id ?? `sb-${idx}-${Date.now()}`);
  const title = String(row.title ?? '인하공전 캠퍼스 매물');
  const category = normalizeCategory(row.category);
  const price_krw = Number(row.price_krw ?? row.price ?? 0) || 0;
  const campus_zone = String(row.campus_zone ?? '7호관/종합관 앞');
  const seller_name = String(row.seller_name ?? '인하공전 학우');
  const urgency_badge =
    typeof row.urgency_badge === 'string' && row.urgency_badge.trim()
      ? row.urgency_badge.trim()
      : null;
  const created_at =
    typeof row.created_at === 'string' && row.created_at
      ? row.created_at
      : new Date().toISOString();

  const parsedLikesFromBadge = urgency_badge?.match(/(\d+)\s*명\s*찜/)?.[1];
  const parsedViewsFromBadge = urgency_badge?.match(/(\d+)\s*명\s*조회/)?.[1];

  const isTrending =
    Boolean(urgency_badge && (urgency_badge.includes('조회') || urgency_badge.includes('남음'))) ||
    price_krw >= 100000 ||
    idx < 2;

  return {
    id,
    title,
    category,
    price_krw,
    campus_zone,
    seller_name,
    seller_badge: seller_name.includes('24')
      ? '인증 24학번'
      : seller_name.includes('23')
        ? '인증 23학번'
        : seller_name.includes('22')
          ? '인증 22학번'
          : '인증 학우',
    manner_gpa: Number(row.manner_gpa ?? 4.4) || 4.4,
    condition: typeof row.condition === 'string' ? row.condition : '깔끔한 필기',
    is_escrow:
      typeof row.is_escrow === 'boolean'
        ? row.is_escrow
        : urgency_badge !== '직거래 우대',
    image_url:
      typeof row.image_url === 'string' && row.image_url.trim()
        ? row.image_url.trim()
        : null,
    description:
      typeof row.description === 'string' && row.description.trim()
        ? row.description.trim()
        : `${campus_zone} 공식 CCTV 안전구역에서 공강 시간 직거래 가능합니다.`,
    likes_count: Number(row.likes_count ?? parsedLikesFromBadge ?? 6) || 6,
    views_count: Number(row.views_count ?? parsedViewsFromBadge ?? 36) || 36,
    chat_count: Number(row.chat_count ?? 2) || 2,
    urgency_badge,
    is_trending: isTrending,
    trending_label: urgency_badge || '실시간 인기',
    created_at,
    source: 'supabase',
    is_mine: seller_name.includes('이지은'),
  };
}

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('onboarding');
  const [previousScreen, setPreviousScreen] = useState<ScreenId>('home');
  const [listings, setListings] = useState<Listing[]>(SAMPLE_LISTINGS);
  const [loadingListings, setLoadingListings] = useState<boolean>(true);
  const [submittingListing, setSubmittingListing] = useState<boolean>(false);
  const [dbNotice, setDbNotice] = useState<string | null>(null);
  const [selectedListingId, setSelectedListingId] = useState<string>(
    SAMPLE_LISTINGS[2].id
  );
  const [likedIds, setLikedIds] = useState<string[]>([SAMPLE_LISTINGS[2].id]);
  const [chatThreads, setChatThreads] = useState<ChatThread[]>(INITIAL_CHAT_THREADS);
  const [activeThreadId, setActiveThreadId] = useState<string>(
    INITIAL_CHAT_THREADS[0].id
  );
  const [timetableSlots, setTimetableSlots] = useState<MeetupSlot[]>(
    DEFAULT_TIMETABLE_SLOTS
  );
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const fetchListings = useCallback(async () => {
    setLoadingListings(true);
    try {
      let { data, error } = await supabase
        .from('listings')
        .select('*')
        .order('created_at', { ascending: false });

      if (error && (error.code === '42703' || error.message?.includes('created_at'))) {
        const retry = await supabase.from('listings').select('*');
        data = retry.data;
        error = retry.error;
      }

      if (error) {
        if (error.code === '42501') {
          setDbNotice(
            'Supabase listings 테이블 anon 조회 권한이 비활성화되어 기본 캠퍼스 매물로 미리보기 중입니다.'
          );
        } else {
          setDbNotice(`Supabase 연결 안내: ${error.message}`);
        }
        setListings((prev) => (prev.length > 0 ? prev : SAMPLE_LISTINGS));
      } else if (Array.isArray(data) && data.length > 0) {
        setDbNotice(null);
        const normalized = data.map((row, idx) =>
          normalizeSupabaseRow(row as Record<string, unknown>, idx)
        );
        // Preserve trending sample cards if fewer than 2 items exist, otherwise show pure live Supabase data
        setListings(normalized);
      } else {
        setDbNotice(null);
        setListings(SAMPLE_LISTINGS);
      }
    } catch {
      setDbNotice('네트워크 상태를 확인해 주세요. 기본 캠퍼스 매물을 표시하고 있습니다.');
      setListings((prev) => (prev.length > 0 ? prev : SAMPLE_LISTINGS));
    } finally {
      setLoadingListings(false);
    }
  }, []);

  useEffect(() => {
    fetchListings();

    const channel = supabase
      .channel('inhatc-listings-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'listings' },
        () => {
          fetchListings();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchListings]);

  const selectedListing = useMemo(() => {
    return (
      listings.find((item) => item.id === selectedListingId) ||
      listings[0] ||
      SAMPLE_LISTINGS[2]
    );
  }, [listings, selectedListingId]);

  const myListings = useMemo(
    () =>
      listings.filter(
        (item) => item.is_mine || item.seller_name.includes('이지은')
      ),
    [listings]
  );

  const likedListings = useMemo(
    () => listings.filter((item) => likedIds.includes(item.id)),
    [listings, likedIds]
  );

  const handleOpenListing = (listing: Listing) => {
    setPreviousScreen(screen === 'details' ? 'home' : screen);
    setSelectedListingId(listing.id);
    setScreen('details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleLike = (listingId: string) => {
    setLikedIds((prev) => {
      const exists = prev.includes(listingId);
      showToast(exists ? '찜한 상품에서 제거했어요.' : '찜한 상품에 저장했어요.');
      return exists ? prev.filter((id) => id !== listingId) : [...prev, listingId];
    });
  };

  const openOrCreateChatThread = (
    listing: Listing,
    selectedZone: CampusZone,
    reserved: boolean
  ) => {
    const existing = chatThreads.find((t) => t.listingId === listing.id);
    if (existing) {
      if (reserved) {
        setChatThreads((prev) =>
          prev.map((t) =>
            t.id === existing.id
              ? {
                  ...t,
                  campusZone: selectedZone,
                  statusText: '안전결제 예약중',
                  messages: [
                    ...t.messages,
                    {
                      id: `msg-${Date.now()}`,
                      sender: 'me',
                      text: `${selectedZone}에서 ${formatKrw(listing.price_krw)} 에스크로 안전결제 예약 완료했습니다! 공강 시간 맞춰봐요.`,
                      time: '방금',
                    },
                  ],
                }
              : t
          )
        );
      }
      setActiveThreadId(existing.id);
      setScreen('chat');
      return;
    }

    const [partnerName, partnerDept] = listing.seller_name.includes('·')
      ? listing.seller_name.split('·').map((s) => s.trim())
      : [listing.seller_name, listing.seller_dept || '인하공전 재학생'];

    const newThread: ChatThread = {
      id: `thread-${listing.id}-${Date.now()}`,
      listingId: listing.id,
      listingTitle: listing.title,
      listingPrice: listing.price_krw,
      listingImageUrl: listing.image_url,
      listingCategory: listing.category,
      partnerName: partnerName || '인하공전 학우',
      partnerDept: partnerDept || '인하공전 인증 학우',
      partnerGpa: listing.manner_gpa || 4.4,
      campusZone: selectedZone,
      statusText: reserved ? '안전결제 예약중' : '거래 조율중',
      confirmedSlotId: null,
      confirmedZone: null,
      messages: [
        {
          id: `m-init-${Date.now()}`,
          sender: 'other',
          text: `안녕하세요! ${selectedZone}에서 편하신 공강 시간에 바로 거래 가능해요.`,
          time: '방금',
        },
        ...(reserved
          ? [
              {
                id: `m-res-${Date.now() + 1}`,
                sender: 'me' as const,
                text: `${formatKrw(listing.price_krw)} 에스크로 안전결제 예약했습니다! 겹치는 공강 시간으로 약속 잡아볼게요.`,
                time: '방금',
              },
            ]
          : []),
      ],
    };

    setChatThreads((prev) => [newThread, ...prev]);
    setActiveThreadId(newThread.id);
    setScreen('chat');
  };

  const handleSubmitListing = async (payload: NewListingPayload) => {
    setSubmittingListing(true);
    const sellerName = '이지은 · 항공경영과 24학번';
    const urgencyBadge = payload.is_escrow ? '안전결제' : '방금 등록';

    const exactSchemaRow = {
      title: payload.title,
      price_krw: payload.price_krw,
      category: payload.category,
      seller_name: sellerName,
      campus_zone: payload.campus_zone,
      urgency_badge: urgencyBadge,
      image_url: payload.image_url,
    };

    const minimalRow = {
      title: payload.title,
      price_krw: payload.price_krw,
      category: payload.category,
      seller_name: sellerName,
      campus_zone: payload.campus_zone,
    };

    let insertedRow: Record<string, unknown> | null = null;
    let finalError: { code?: string; message?: string } | null = null;

    const attempts = [exactSchemaRow, minimalRow];
    for (const candidate of attempts) {
      const { data, error } = await supabase
        .from('listings')
        .insert([candidate])
        .select();

      if (!error) {
        insertedRow =
          Array.isArray(data) && data[0]
            ? (data[0] as Record<string, unknown>)
            : candidate;
        finalError = null;
        break;
      }

      finalError = error;
      const isMissingColumn =
        error.code === 'PGRST204' ||
        error.code === '42703' ||
        String(error.message || '').toLowerCase().includes('column');
      if (!isMissingColumn) {
        break;
      }
    }

    const optimisticListing: Listing = {
      id: String(insertedRow?.id ?? `local-${Date.now()}`),
      title: payload.title,
      category: payload.category,
      price_krw: payload.price_krw,
      campus_zone: payload.campus_zone,
      seller_name: sellerName,
      seller_dept: '항공경영과 24학번',
      seller_badge: '인증 24학번',
      manner_gpa: 4.4,
      condition: payload.condition,
      is_escrow: payload.is_escrow,
      urgency_badge: urgencyBadge,
      image_url: payload.image_url,
      description: payload.description,
      likes_count: 0,
      views_count: 1,
      chat_count: 0,
      free_slots: payload.free_slots,
      created_at:
        typeof insertedRow?.created_at === 'string'
          ? insertedRow.created_at
          : new Date().toISOString(),
      source: finalError ? 'local' : 'supabase',
      is_mine: true,
    };

    setListings((prev) => [
      optimisticListing,
      ...prev.filter((item) => item.id !== optimisticListing.id),
    ]);

    if (!finalError) {
      showToast('Supabase 캠퍼스 마켓에 매물이 즉시 등록되었습니다!');
      fetchListings();
    } else if (finalError.code === '42501') {
      showToast(
        '로컬 피드에 등록되었습니다 (Supabase anon INSERT 권한 허용 시 DB에 영구 저장됩니다).'
      );
    } else {
      showToast(`로컬 피드에 반영되었습니다 (${finalError.message || 'DB 확인 필요'}).`);
    }

    setSubmittingListing(false);
    setScreen('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSendMessage = (threadId: string, text: string) => {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;

    setChatThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: 'me',
                  text,
                  time: timeStr,
                },
              ],
            }
          : t
      )
    );
  };

  const handleConfirmMeetup = (
    threadId: string,
    slot: MeetupSlot,
    zoneSpot: string
  ) => {
    setChatThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              statusText: '공강 약속 확정',
              confirmedSlotId: slot.id,
              confirmedZone: zoneSpot,
              messages: [
                ...t.messages,
                {
                  id: `sys-${Date.now()}`,
                  sender: 'system',
                  text: `${slot.label} · ${zoneSpot}`,
                  time: '방금',
                },
              ],
            }
          : t
      )
    );
    showToast(`${slot.label} 약속이 확정되었습니다. 30분 전 알림을 보내드릴게요!`);
  };

  const handleToggleTimetableSlot = (slotId: string) => {
    setTimetableSlots((prev) => {
      const exists = prev.some((s) => s.id === slotId);
      if (exists) {
        if (prev.length <= 1) {
          showToast('최소 1개 이상의 공강 시간을 유지해 주세요.');
          return prev;
        }
        return prev.filter((s) => s.id !== slotId);
      }
      const found = ALL_TIMETABLE_POOL.find((s) => s.id === slotId);
      return found ? [...prev, found] : prev;
    });
  };

  if (screen === 'onboarding') {
    return (
      <OnboardingScreen
        onComplete={(studentId) => {
          showToast(`${studentId}@itc.ac.kr 재학생 인증이 완료되었습니다!`);
          setScreen('home');
        }}
      />
    );
  }

  const showMobileBottomNav = screen !== 'details';

  const navTabs = [
    { id: 'home' as const, label: '홈', icon: Home },
    { id: 'safezones' as const, label: '안전구역', icon: ShieldCheck },
    { id: 'chat' as const, label: '채팅', icon: MessageSquare },
    { id: 'myinha' as const, label: '마이', icon: User },
  ];

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#111827] lg:flex">
      {/* Desktop Left Navigation Sidebar */}
      <aside className="hidden lg:flex lg:w-64 xl:w-72 shrink-0 flex-col sticky top-0 h-screen bg-white border-r border-[#EAEEF6] p-5 justify-between">
        <div className="space-y-6">
          {/* Brand */}
          <button
            type="button"
            onClick={() => setScreen('home')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="h-10 w-10 rounded-xl bg-[#4F46E5] text-white flex items-center justify-center shadow-sm shadow-[#4F46E5]/25">
              <Store className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[17px] font-extrabold tracking-tight text-[#111827] leading-tight">
                인하공전 마켓
              </p>
              <p className="text-[11px] font-semibold text-[#64748B]">
                InhaTC Campus Direct
              </p>
            </div>
          </button>

          {/* Primary Sell CTA */}
          <button
            type="button"
            onClick={() => setScreen('enroll')}
            className="w-full min-h-[48px] rounded-xl bg-[#FF5A2C] hover:bg-[#E84A1E] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-[#FF5A2C]/20 transition-all"
          >
            <Plus className="h-4.5 w-4.5 stroke-[2.5]" />
            <span>내 물건 팔기</span>
          </button>

          {/* Navigation Links */}
          <nav className="space-y-1" aria-label="주 메뉴">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const active =
                screen === tab.id || (screen === 'details' && tab.id === 'home');
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setScreen(tab.id)}
                  className={`w-full min-h-[46px] rounded-xl px-3.5 flex items-center gap-3 text-sm font-bold transition-colors ${
                    active
                      ? 'bg-[#EEF0FF] text-[#4F46E5]'
                      : 'text-[#475569] hover:bg-[#F5F7FC] hover:text-[#111827]'
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Verified Student Card */}
        <button
          type="button"
          onClick={() => setScreen('myinha')}
          className="rounded-2xl bg-[#F7F8FC] border border-[#E6EAF4] p-3.5 text-left hover:border-[#C7D2FE] transition-colors space-y-1"
        >
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-extrabold text-[#111827]">이지은</span>
            <BadgeCheck className="h-4 w-4 text-[#4F46E5] fill-[#EEF0FF]" />
          </div>
          <p className="text-xs font-medium text-[#64748B]">
            항공경영과 24학번 · 매너 4.4
          </p>
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0">
        {screen === 'home' && (
          <HomeScreen
            listings={listings}
            loading={loadingListings}
            dbNotice={dbNotice}
            likedIds={likedIds}
            onRefresh={fetchListings}
            onSelectListing={handleOpenListing}
            onOpenEnroll={() => setScreen('enroll')}
          />
        )}

        {screen === 'safezones' && (
          <SafeZoneGuideScreen
            listings={listings}
            onSelectListing={handleOpenListing}
          />
        )}

        {screen === 'details' && (
          <DetailsScreen
            listing={selectedListing}
            isLiked={likedIds.includes(selectedListing.id)}
            onBack={() => setScreen(previousScreen || 'home')}
            onToggleLike={handleToggleLike}
            onStartChat={(listing, zone) =>
              openOrCreateChatThread(listing, zone, false)
            }
            onReserveEscrow={(listing, zone) => {
              showToast(`${zone} 에스크로 예약이 완료되었습니다!`);
              openOrCreateChatThread(listing, zone, true);
            }}
            onNotify={showToast}
          />
        )}

        {screen === 'enroll' && (
          <EnrollScreen
            submitting={submittingListing}
            onClose={() => setScreen('home')}
            onSubmitListing={handleSubmitListing}
            onNotify={showToast}
          />
        )}

        {screen === 'chat' && (
          <ChatScreen
            threads={chatThreads}
            activeThreadId={activeThreadId}
            timetableSlots={timetableSlots}
            onSelectThread={setActiveThreadId}
            onSendMessage={handleSendMessage}
            onConfirmMeetup={handleConfirmMeetup}
            onBack={() => setScreen('home')}
          />
        )}

        {screen === 'myinha' && (
          <MyInhaScreen
            myListings={myListings}
            likedListings={likedListings}
            timetableSlots={timetableSlots}
            onToggleTimetableSlot={handleToggleTimetableSlot}
            onSelectListing={handleOpenListing}
            onNotify={showToast}
            onGoOnboarding={() => setScreen('onboarding')}
          />
        )}
      </main>

      {/* Mobile Fixed 5-Tab Bottom Navigation Bar with Elevated Center FAB */}
      {showMobileBottomNav && (
        <nav
          aria-label="하단 내비게이션"
          className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#EAEEF6] pb-safe"
        >
          <div className="mx-auto max-w-lg grid grid-cols-5 items-end h-16 px-2">
            {/* Tab 1: 홈 */}
            <button
              type="button"
              onClick={() => setScreen('home')}
              className={`min-h-[52px] flex flex-col items-center justify-center gap-1 transition-colors ${
                screen === 'home' ? 'text-[#4F46E5]' : 'text-[#8B95A5]'
              }`}
            >
              <Home className="h-5 w-5" />
              <span className="text-[11px] font-bold">홈</span>
            </button>

            {/* Tab 2: 안전구역 */}
            <button
              type="button"
              onClick={() => setScreen('safezones')}
              className={`min-h-[52px] flex flex-col items-center justify-center gap-1 transition-colors ${
                screen === 'safezones' ? 'text-[#4F46E5]' : 'text-[#8B95A5]'
              }`}
            >
              <ShieldCheck className="h-5 w-5" />
              <span className="text-[11px] font-bold">안전구역</span>
            </button>

            {/* Center Elevated + 등록 FAB */}
            <button
              type="button"
              onClick={() => setScreen('enroll')}
              className="flex flex-col items-center justify-end pb-1.5 -mt-5 group"
              aria-label="물품 등록"
            >
              <span
                className={`h-12 w-12 rounded-full flex items-center justify-center text-white shadow-lg transition-transform active:scale-95 ${
                  screen === 'enroll'
                    ? 'bg-[#4F46E5] shadow-[#4F46E5]/35'
                    : 'bg-[#FF5A2C] shadow-[#FF5A2C]/35'
                }`}
              >
                <Plus className="h-6 w-6 stroke-[2.75]" />
              </span>
              <span
                className={`mt-1 text-[11px] font-bold ${
                  screen === 'enroll' ? 'text-[#4F46E5]' : 'text-[#1E293B]'
                }`}
              >
                등록
              </span>
            </button>

            {/* Tab 4: 채팅 */}
            <button
              type="button"
              onClick={() => setScreen('chat')}
              className={`min-h-[52px] flex flex-col items-center justify-center gap-1 transition-colors ${
                screen === 'chat' ? 'text-[#4F46E5]' : 'text-[#8B95A5]'
              }`}
            >
              <MessageSquare className="h-5 w-5" />
              <span className="text-[11px] font-bold">채팅</span>
            </button>

            {/* Tab 5: 마이 */}
            <button
              type="button"
              onClick={() => setScreen('myinha')}
              className={`min-h-[52px] flex flex-col items-center justify-center gap-1 transition-colors ${
                screen === 'myinha' ? 'text-[#4F46E5]' : 'text-[#8B95A5]'
              }`}
            >
              <User className="h-5 w-5" />
              <span className="text-[11px] font-bold">마이</span>
            </button>
          </div>
        </nav>
      )}

      {/* Toast Feedback Banner */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-16 left-1/2 -translate-x-1/2 z-50 max-w-md w-[calc(100%-2rem)] rounded-2xl bg-[#111827] text-white px-4 py-3 text-xs sm:text-sm font-semibold shadow-xl text-center"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
