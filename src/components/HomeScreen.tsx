import React, { useMemo, useState } from 'react';
import {
  BadgeCheck,
  Bell,
  ChevronDown,
  Flame,
  GraduationCap,
  MapPin,
  RefreshCw,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CAMPUS_ZONES,
  CATEGORIES,
  Category,
  Listing,
  formatKrw,
  formatRelativeTime,
  getShortZoneLabel,
} from '../types/market';
import { ProductThumbnail } from './MarketVisuals';

interface HomeScreenProps {
  listings: Listing[];
  loading: boolean;
  dbNotice: string | null;
  likedIds: string[];
  onRefresh: () => void;
  onSelectListing: (listing: Listing) => void;
  onOpenEnroll: () => void;
}

type SortMode = 'latest' | 'price_asc' | 'likes';

export function HomeScreen({
  listings,
  loading,
  dbNotice,
  likedIds,
  onRefresh,
  onSelectListing,
  onOpenEnroll,
}: HomeScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState<Category>('전체');
  const [selectedZoneFilter, setSelectedZoneFilter] = useState<string>('전체');
  const [zoneDropdownOpen, setZoneDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('latest');
  const [notiOpen, setNotiOpen] = useState(false);

  const trendingListings = useMemo(() => {
    const flagged = listings.filter((item) => item.is_trending);
    if (flagged.length >= 2) return flagged.slice(0, 4);
    return listings.slice(0, 3);
  }, [listings]);

  const filteredListings = useMemo(() => {
    let result = listings.filter((item) => {
      if (selectedCategory !== '전체' && item.category !== selectedCategory) {
        return false;
      }
      if (
        selectedZoneFilter !== '전체' &&
        !String(item.campus_zone).includes(selectedZoneFilter.split('/')[0])
      ) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          String(item.campus_zone).toLowerCase().includes(q) ||
          item.seller_name.toLowerCase().includes(q)
        );
      }
      return true;
    });

    if (sortMode === 'price_asc') {
      result = [...result].sort((a, b) => a.price_krw - b.price_krw);
    } else if (sortMode === 'likes') {
      result = [...result].sort((a, b) => (b.likes_count || 0) - (a.likes_count || 0));
    } else {
      result = [...result].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    }
    return result;
  }, [listings, selectedCategory, selectedZoneFilter, searchQuery, sortMode]);

  const cycleSort = () => {
    setSortMode((prev) =>
      prev === 'latest' ? 'price_asc' : prev === 'price_asc' ? 'likes' : 'latest'
    );
  };

  const sortLabel =
    sortMode === 'latest' ? '최신순' : sortMode === 'price_asc' ? '낮은 가격순' : '찜 많은순';

  const todayCount = 142 + Math.max(0, listings.length - 6);

  return (
    <div className="pb-24 lg:pb-10">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-[#EAEEF6]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          {/* Campus Location Selector */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setZoneDropdownOpen((v) => !v)}
              className="min-h-[44px] flex items-center gap-1.5 text-left group"
              aria-expanded={zoneDropdownOpen}
            >
              <MapPin className="h-4 w-4 text-[#4F46E5] shrink-0" />
              <span className="text-[15px] sm:text-base font-extrabold tracking-tight text-[#111827] whitespace-nowrap">
                {selectedZoneFilter === '전체'
                  ? '인하공전 캠퍼스 · 미추홀구'
                  : `인하공전 · ${selectedZoneFilter}`}
              </span>
              <ChevronDown className="h-4 w-4 text-[#64748B] group-hover:text-[#111827] transition-transform" />
            </button>

            {zoneDropdownOpen && (
              <div className="absolute left-0 top-12 w-56 rounded-2xl bg-white border border-[#E4E9F4] shadow-lg p-1.5 z-30">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedZoneFilter('전체');
                    setZoneDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                    selectedZoneFilter === '전체'
                      ? 'bg-[#EEF0FF] text-[#4F46E5]'
                      : 'text-[#334155] hover:bg-[#F5F7FC]'
                  }`}
                >
                  인하공전 캠퍼스 전체
                </button>
                {CAMPUS_ZONES.map((z) => (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => {
                      setSelectedZoneFilter(z.id);
                      setZoneDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                      selectedZoneFilter === z.id
                        ? 'bg-[#EEF0FF] text-[#4F46E5] font-bold'
                        : 'text-[#334155] hover:bg-[#F5F7FC]'
                    }`}
                  >
                    {z.id}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Search & Notifications Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="매물 검색"
              className="h-10 w-10 rounded-full bg-[#F4F6FB] hover:bg-[#E9EDF7] text-[#1E293B] flex items-center justify-center transition-colors"
            >
              {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setNotiOpen((v) => !v)}
              aria-label="알림 보기"
              className="relative h-10 w-10 rounded-full bg-[#F4F6FB] hover:bg-[#E9EDF7] text-[#1E293B] flex items-center justify-center transition-colors"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-[#FF5A2C] ring-2 ring-white" />
            </button>
          </div>
        </div>

        {/* Expandable Search Input */}
        {searchOpen && (
          <div className="mx-auto max-w-5xl px-4 sm:px-6 pb-3">
            <div className="flex items-center gap-2 rounded-xl border border-[#DCE2F0] bg-[#F8FAFD] px-3.5 focus-within:border-[#4F46E5] focus-within:bg-white">
              <Search className="h-4 w-4 text-[#94A3B8] shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="전공서적, 맥북, 계산기, 학과 잠바 검색..."
                className="w-full min-h-[42px] bg-transparent text-sm text-[#111827] placeholder:text-[#94A3B8] focus:outline-none"
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-semibold text-[#64748B] hover:text-[#111827]"
                >
                  지우기
                </button>
              )}
            </div>
          </div>
        )}

        {/* Notification Popover */}
        {notiOpen && (
          <div className="mx-auto max-w-5xl px-4 sm:px-6 pb-3">
            <div className="rounded-2xl border border-[#E4E9F4] bg-white p-4 shadow-md space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-[#1E293B]">캠퍼스 거래 알림</h3>
                <button
                  type="button"
                  onClick={() => setNotiOpen(false)}
                  className="text-xs font-semibold text-[#64748B] hover:text-[#111827]"
                >
                  닫기
                </button>
              </div>
              <div className="divide-y divide-[#F1F4FA] text-xs">
                <div className="py-2 flex items-center justify-between gap-2">
                  <p className="text-[#334155]">
                    <span className="font-bold text-[#4F46E5]">김민수</span> 학우와 겹치는 화요일 점심 공강 슬롯이 매칭되었어요.
                  </p>
                  <span className="text-[#94A3B8] shrink-0">방금 전</span>
                </div>
                <div className="py-2 flex items-center justify-between gap-2">
                  <p className="text-[#334155]">
                    찜한 <span className="font-bold">자바 프로그래밍 전공서적</span>의 에스크로 안전결제가 활성화되었어요.
                  </p>
                  <span className="text-[#94A3B8] shrink-0">12분 전</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-4 space-y-5">
        {/* Campus Trust Summary Banner */}
        <section className="rounded-2xl bg-[#EEF0FF] border border-[#DFE4FF] px-4 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-10 w-10 shrink-0 rounded-full bg-[#4F46E5] text-white flex items-center justify-center shadow-sm shadow-[#4F46E5]/20">
              <GraduationCap className="h-5 w-5" />
            </div>
            <p className="text-[13px] sm:text-sm font-bold leading-snug text-[#3730A3]">
              오늘 인하공전 <span className="tabular-nums">{todayCount}</span>건 거래 성사 · 28개 학과{' '}
              <span className="tabular-nums">3,840</span>명 인증 완료
            </p>
          </div>
          <button
            type="button"
            onClick={onRefresh}
            aria-label="매물 새로고침"
            className="h-9 w-9 shrink-0 rounded-xl bg-white/80 hover:bg-white text-[#4F46E5] flex items-center justify-center transition-colors"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </section>

        {/* Optional Supabase Permission / Sync Notice */}
        {dbNotice && (
          <div className="rounded-xl border border-[#FDE2D8] bg-[#FFF6F3] px-3.5 py-2.5 text-xs text-[#B4401B] flex items-center justify-between gap-2">
            <span>{dbNotice}</span>
            <button
              type="button"
              onClick={onRefresh}
              className="shrink-0 font-bold underline underline-offset-2"
            >
              다시 연결
            </button>
          </div>
        )}

        {/* Category Filter Bar */}
        <nav
          aria-label="카테고리 필터"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] shrink-0 rounded-full px-4 py-2 text-[13px] font-bold transition-all whitespace-nowrap ${
                  active
                    ? 'bg-[#4F46E5] text-white shadow-sm shadow-[#4F46E5]/25'
                    : 'bg-white text-[#475569] border border-[#E4E9F2] hover:border-[#CBD5E1] hover:text-[#111827]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </nav>

        {/* Section 1: Trending Horizontal Cards */}
        {selectedCategory === '전체' && !searchQuery.trim() && (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-1.5 text-[16px] sm:text-[18px] font-extrabold text-[#111827]">
                <Flame className="h-4.5 w-4.5 text-[#FF5A2C] fill-[#FF5A2C]" />
                <span>개강·실습 시즌 인기 급상승</span>
              </h2>
              <span className="text-xs font-semibold text-[#64748B]">실시간</span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {trendingListings.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectListing(item)}
                  className="group text-left rounded-2xl bg-white border border-[#E8ECF5] overflow-hidden hover:border-[#C7D2FE] hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F7FC]">
                    <ProductThumbnail
                      imageUrl={item.image_url}
                      title={item.title}
                      category={item.category}
                      className="h-full w-full group-hover:scale-[1.03] transition-transform duration-200"
                    />
                    <span
                      className={`absolute top-2.5 left-2.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        idx === 0
                          ? 'bg-[#FF5A2C] text-white shadow-sm'
                          : 'bg-[#FFF1EC] text-[#E04319] border border-[#FFD8CB]'
                      }`}
                    >
                      {item.trending_label || '인기 매물'}
                    </span>
                  </div>
                  <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
                    <p className="text-[14px] font-bold text-[#111827] leading-snug line-clamp-2">
                      {item.title}
                    </p>
                    <p className="text-[16px] font-extrabold text-[#111827] tabular-nums">
                      {formatKrw(item.price_krw)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Section 2: Recent Campus Listings Feed */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[16px] sm:text-[18px] font-extrabold text-[#111827]">
              방금 올라온 캠퍼스 매물
              <span className="ml-2 text-xs font-semibold text-[#64748B] tabular-nums">
                {filteredListings.length}건
              </span>
            </h2>
            <button
              type="button"
              onClick={cycleSort}
              className="min-h-[36px] px-2.5 rounded-lg text-xs font-semibold text-[#64748B] hover:text-[#111827] hover:bg-[#ECEFF7] transition-colors whitespace-nowrap"
            >
              {sortLabel}
            </button>
          </div>

          {loading && listings.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[1, 2, 3, 4].map((skeleton) => (
                <div
                  key={skeleton}
                  className="h-32 rounded-2xl bg-white border border-[#E8ECF5] p-3.5 flex gap-3.5 animate-pulse"
                >
                  <div className="h-24 w-24 rounded-xl bg-[#EEF2FA] shrink-0" />
                  <div className="flex-1 space-y-2.5 py-1">
                    <div className="h-3.5 w-1/3 rounded bg-[#EEF2FA]" />
                    <div className="h-4 w-5/6 rounded bg-[#EEF2FA]" />
                    <div className="h-5 w-1/2 rounded bg-[#EEF2FA]" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredListings.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#E8ECF5] p-10 text-center space-y-3">
              <p className="text-sm font-bold text-[#1E293B]">
                조건에 맞는 캠퍼스 매물이 아직 없어요.
              </p>
              <p className="text-xs text-[#64748B]">
                첫 번째로 전공서적이나 실습 기자재를 등록해보세요!
              </p>
              <button
                type="button"
                onClick={onOpenEnroll}
                className="min-h-[44px] inline-flex items-center justify-center rounded-xl bg-[#FF5A2C] px-5 text-xs font-bold text-white hover:bg-[#E84A1E] transition-colors"
              >
                내 물건 등록하기
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredListings.map((item) => {
                const isLiked = likedIds.includes(item.id);
                const likesDisplay = (item.likes_count || 0) + (isLiked ? 1 : 0);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectListing(item)}
                    className="group w-full text-left rounded-2xl bg-white border border-[#E8ECF5] p-3.5 hover:border-[#C7D2FE] hover:shadow-md transition-all flex items-center gap-3.5"
                  >
                    <ProductThumbnail
                      imageUrl={item.image_url}
                      title={item.title}
                      category={item.category}
                      size="sm"
                      className="h-[92px] w-[92px] shrink-0 rounded-xl border border-[#EEF1F8]"
                    />

                    <div className="min-w-0 flex-1 flex flex-col justify-between min-h-[92px]">
                      {/* Clean Metadata Line */}
                      <div className="flex items-center flex-wrap gap-x-2 gap-y-0.5 text-[11px] font-semibold">
                        {item.urgency_badge === '안전결제' || item.is_escrow ? (
                          <span className="inline-flex items-center gap-1 text-[#4F46E5]">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            안전결제
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[#4F46E5]">
                            <BadgeCheck className="h-3.5 w-3.5" />
                            {item.seller_badge || '인증 학우'}
                          </span>
                        )}
                        <span className="text-[#CBD5E1]" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[#64748B]">
                          {formatRelativeTime(item.created_at)}
                        </span>
                        {item.urgency_badge && item.urgency_badge !== '안전결제' ? (
                          <>
                            <span className="text-[#CBD5E1]" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-[#E04319] tabular-nums">
                              {item.urgency_badge}
                            </span>
                          </>
                        ) : likesDisplay > 0 ? (
                          <>
                            <span className="text-[#CBD5E1]" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-[#E04319] tabular-nums">
                              관심 {likesDisplay}
                            </span>
                          </>
                        ) : null}
                      </div>

                      {/* Title */}
                      <h3 className="text-[14px] sm:text-[15px] font-bold text-[#111827] leading-snug line-clamp-2 group-hover:text-[#4F46E5] transition-colors">
                        {item.title}
                      </h3>

                      {/* Bottom Row: Price + Campus Zone */}
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <span className="text-[16px] font-extrabold text-[#111827] tabular-nums">
                          {formatKrw(item.price_krw)}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#64748B] truncate">
                          <MapPin className="h-3.5 w-3.5 text-[#4F46E5] shrink-0" />
                          <span className="truncate">
                            {getShortZoneLabel(String(item.campus_zone))}
                          </span>
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
