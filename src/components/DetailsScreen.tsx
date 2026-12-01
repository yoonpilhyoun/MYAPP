import React, { useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  Flame,
  Heart,
  MapPin,
  Share2,
  ShieldCheck,
  Video,
  X,
} from 'lucide-react';
import {
  CAMPUS_ZONES,
  CampusZone,
  Listing,
  formatKrw,
} from '../types/market';
import {
  CampusSafeZoneMap,
  ProductThumbnail,
  StudentAvatar,
} from './MarketVisuals';

interface DetailsScreenProps {
  listing: Listing;
  isLiked: boolean;
  onBack: () => void;
  onToggleLike: (listingId: string) => void;
  onStartChat: (listing: Listing, selectedZone: CampusZone) => void;
  onReserveEscrow: (listing: Listing, selectedZone: CampusZone) => void;
  onNotify: (msg: string) => void;
}

export function DetailsScreen({
  listing,
  isLiked,
  onBack,
  onToggleLike,
  onStartChat,
  onReserveEscrow,
  onNotify,
}: DetailsScreenProps) {
  const initialZone =
    CAMPUS_ZONES.find(
      (z) =>
        z.id === listing.campus_zone ||
        String(listing.campus_zone).includes(z.shortName)
    )?.id || '7호관/종합관 앞';

  const [selectedZone, setSelectedZone] = useState<CampusZone>(initialZone);
  const [photoIdx, setPhotoIdx] = useState(1);
  const [reserveModalOpen, setReserveModalOpen] = useState(false);

  const likesCount = (listing.likes_count || 0) + (isLiked ? 1 : 0);
  const viewsCount = listing.views_count || 48;
  const sellerDisplayName = listing.seller_name || '김민수 · 컴퓨터정보과 23학번';
  const mannerGpa = listing.manner_gpa || 4.4;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    onNotify('매물 링크가 클립보드에 복사되었습니다.');
  };

  const handleConfirmReserve = () => {
    setReserveModalOpen(false);
    onReserveEscrow(listing, selectedZone);
  };

  return (
    <div className="pb-28 lg:pb-12">
      {/* Top Bar (Desktop & Mobile Overlay) */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-[#EAEEF6]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 h-14 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            aria-label="뒤로 가기"
            className="h-10 w-10 rounded-full bg-[#F4F6FB] hover:bg-[#E9EDF7] text-[#111827] flex items-center justify-center transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <span className="text-sm font-bold text-[#111827] truncate max-w-[200px] sm:max-w-md">
            상품 상세
          </span>
          <button
            type="button"
            onClick={handleShare}
            aria-label="공유하기"
            className="h-10 w-10 rounded-full bg-[#F4F6FB] hover:bg-[#E9EDF7] text-[#111827] flex items-center justify-center transition-colors"
          >
            <Share2 className="h-4.5 w-4.5" />
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column: Product Hero Image + Seller + Description */}
          <div className="lg:col-span-7 space-y-4">
            {/* Hero Image Container */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E6EAF4] bg-[#F4F6FC]">
              <ProductThumbnail
                imageUrl={listing.image_url}
                title={listing.title}
                category={listing.category}
                size="lg"
                className="h-full w-full"
              />

              {/* Photo Counter & Live Interest Strip */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setPhotoIdx((p) => (p >= 4 ? 1 : p + 1))}
                  className="rounded-full bg-[#111827]/80 px-3 py-1 text-xs font-bold text-white tabular-nums backdrop-blur-sm"
                >
                  {photoIdx} / 4
                </button>
                <div className="inline-flex items-center gap-1 rounded-full bg-[#FF5A2C] px-3 py-1.5 text-[11px] font-bold text-white shadow-sm">
                  <Flame className="h-3.5 w-3.5 fill-white shrink-0" />
                  <span className="tabular-nums">
                    같은 과 학우 포함 {likesCount}명 찜 · 오늘 {viewsCount}명 조회
                  </span>
                </div>
              </div>
            </div>

            {/* Seller Card */}
            <section className="rounded-2xl bg-white border border-[#E6EAF4] p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <StudentAvatar name={sellerDisplayName} />
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <p className="text-[15px] font-extrabold text-[#111827] truncate">
                      {sellerDisplayName}
                    </p>
                    <BadgeCheck className="h-4 w-4 text-[#4F46E5] fill-[#EEF0FF] shrink-0" />
                  </div>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    인하공전 웹메일 인증 학우
                  </p>
                </div>
              </div>
              <div className="shrink-0 rounded-xl bg-[#EEF0FF] px-3 py-1.5 text-xs font-bold text-[#4338CA] tabular-nums">
                매너학점 {mannerGpa.toFixed(1)} / 4.5 (A+)
              </div>
            </section>

            {/* Product Details Card */}
            <section className="rounded-2xl bg-white border border-[#E6EAF4] p-5 space-y-3.5">
              <p className="text-xs font-semibold text-[#64748B]">
                {listing.category} · {listing.condition || '깔끔한 필기'}
              </p>
              <h1 className="text-[20px] sm:text-[22px] font-extrabold text-[#111827] leading-snug">
                {listing.title}
              </h1>

              <div className="flex items-center flex-wrap gap-3">
                <span className="text-[24px] font-extrabold text-[#111827] tabular-nums">
                  {formatKrw(listing.price_krw)}
                </span>
                {listing.is_escrow !== false && (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#EEF0FF] px-2.5 py-1 text-xs font-bold text-[#4F46E5]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    에스크로 안전결제
                  </span>
                )}
              </div>

              <div className="pt-3 border-t border-[#F0F2F8] text-[14px] leading-relaxed text-[#334155]">
                {listing.description ||
                  `이번 학기 A+ 받은 필기 포함. 화/목 공강에 ${selectedZone} 직거래 선호합니다.`}
              </div>
            </section>
          </div>

          {/* Right Column: Official Campus Safe Zone Map + Trust Guarantee + Desktop Actions */}
          <div className="lg:col-span-5 space-y-4">
            {/* Official Campus Safe Zone Selector */}
            <section className="rounded-2xl bg-white border border-[#E6EAF4] p-5 space-y-3.5">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4.5 w-4.5 text-[#4F46E5]" />
                <h2 className="text-[15px] font-extrabold text-[#111827]">
                  인하공전 공식 안전거래 구역 선택
                </h2>
              </div>

              <CampusSafeZoneMap
                selectedZone={selectedZone}
                onSelectZone={setSelectedZone}
                heightClass="h-44 sm:h-48"
              />

              <div className="flex flex-wrap gap-2">
                {CAMPUS_ZONES.map((zone) => {
                  const active = selectedZone === zone.id;
                  const isRecommended = zone.id === initialZone;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setSelectedZone(zone.id)}
                      className={`min-h-[40px] rounded-full px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5 transition-all whitespace-nowrap ${
                        active
                          ? 'bg-[#4F46E5] text-white shadow-sm shadow-[#4F46E5]/25'
                          : 'bg-[#F5F7FC] text-[#475569] border border-[#E4E9F2] hover:border-[#C7D2FE]'
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                      <span>
                        {zone.id}
                        {isRecommended ? ' (추천)' : ''}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-[#64748B] pt-1">
                <Video className="h-4 w-4 text-[#4F46E5] shrink-0" />
                <span>CCTV 상시 가동 · 유동인구 많은 안심 구역</span>
              </div>
            </section>

            {/* InhaTC Market Safe Guarantee */}
            <section className="rounded-2xl bg-[#EEF0FF]/70 border border-[#DFE4FF] p-5 space-y-2.5">
              <h3 className="flex items-center gap-1.5 text-sm font-extrabold text-[#3730A3]">
                <ShieldCheck className="h-4.5 w-4.5 text-[#4F46E5]" />
                <span>인하공전 마켓 안심 보장</span>
              </h3>
              <ul className="space-y-2 text-xs font-medium text-[#334155]">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#4F46E5] shrink-0" />
                  <span>직거래 현장 확인 후 정산(에스크로 안전결제)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#4F46E5] shrink-0" />
                  <span>@itc.ac.kr 재학생 100% 실명 인증</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#4F46E5] shrink-0" />
                  <span>노쇼·하자 시 캠퍼스 분쟁 중재 지원</span>
                </li>
              </ul>
            </section>

            {/* Desktop Action Card */}
            <div className="hidden lg:flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onToggleLike(listing.id)}
                aria-label="상품 찜하기"
                className={`min-h-[52px] px-4 rounded-xl border flex flex-col items-center justify-center transition-colors ${
                  isLiked
                    ? 'border-[#FFD4C7] bg-[#FFF4F0] text-[#FF5A2C]'
                    : 'border-[#DCE2F0] bg-white text-[#64748B] hover:border-[#CBD5E1]'
                }`}
              >
                <Heart className={`h-4.5 w-4.5 ${isLiked ? 'fill-[#FF5A2C]' : ''}`} />
                <span className="text-[11px] font-bold tabular-nums">{likesCount}</span>
              </button>
              <button
                type="button"
                onClick={() => onStartChat(listing, selectedZone)}
                className="min-h-[52px] px-5 rounded-xl border border-[#DCE2F0] bg-white hover:bg-[#F8FAFD] text-sm font-bold text-[#111827] transition-colors whitespace-nowrap"
              >
                1:1 채팅
              </button>
              <button
                type="button"
                onClick={() => setReserveModalOpen(true)}
                className="flex-1 min-h-[52px] px-5 rounded-xl bg-[#FF5A2C] hover:bg-[#E84A1E] text-sm font-bold text-white shadow-md shadow-[#FF5A2C]/25 transition-all whitespace-nowrap"
              >
                안전구역 예약·결제하기
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Fixed Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#EAEEF6] px-4 py-3 pb-safe">
        <div className="mx-auto max-w-lg flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onToggleLike(listing.id)}
            aria-label="상품 찜하기"
            className={`h-[50px] w-[54px] shrink-0 rounded-xl border flex flex-col items-center justify-center transition-colors ${
              isLiked
                ? 'border-[#FFD4C7] bg-[#FFF4F0] text-[#FF5A2C]'
                : 'border-[#DCE2F0] bg-white text-[#64748B]'
            }`}
          >
            <Heart className={`h-4.5 w-4.5 ${isLiked ? 'fill-[#FF5A2C]' : ''}`} />
            <span className="text-[11px] font-bold tabular-nums leading-tight">
              {likesCount}
            </span>
          </button>
          <button
            type="button"
            onClick={() => onStartChat(listing, selectedZone)}
            className="h-[50px] px-4 shrink-0 rounded-xl border border-[#DCE2F0] bg-white text-sm font-bold text-[#111827] hover:bg-[#F8FAFD] whitespace-nowrap"
          >
            1:1 채팅
          </button>
          <button
            type="button"
            onClick={() => setReserveModalOpen(true)}
            className="flex-1 h-[50px] rounded-xl bg-[#FF5A2C] hover:bg-[#E84A1E] active:scale-[0.99] text-sm font-bold text-white shadow-md shadow-[#FF5A2C]/25 transition-all whitespace-nowrap"
          >
            안전구역 예약·결제하기
          </button>
        </div>
      </div>

      {/* Escrow Reservation Bottom Sheet / Modal */}
      {reserveModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="안전구역 예약 및 에스크로 결제 확인"
        >
          <div className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-white p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-[#111827]">
                안전구역 예약 · 에스크로 결제
              </h3>
              <button
                type="button"
                onClick={() => setReserveModalOpen(false)}
                className="h-9 w-9 rounded-full bg-[#F4F6FB] text-[#64748B] flex items-center justify-center"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-2xl bg-[#F7F8FC] border border-[#E6EAF4] p-4 space-y-2 text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-[#64748B]">거래 상품</span>
                <span className="font-bold text-[#111827] truncate max-w-[200px]">
                  {listing.title}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#64748B]">선택 안전구역</span>
                <span className="font-bold text-[#4F46E5]">{selectedZone}</span>
              </div>
              <div className="flex justify-between gap-2 pt-2 border-t border-[#E6EAF4]">
                <span className="text-[#64748B]">에스크로 예치 금액</span>
                <span className="text-base font-extrabold text-[#111827] tabular-nums">
                  {formatKrw(listing.price_krw)}
                </span>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#64748B]">
              결제 금액은 인하공전 마켓 에스크로에 안전하게 보관되며, 캠퍼스 안전구역에서 물건을 직접 확인하고 구매 확정을 누를 때 판매자에게 정산됩니다.
            </p>

            <button
              type="button"
              onClick={handleConfirmReserve}
              className="w-full min-h-[52px] rounded-2xl bg-[#FF5A2C] hover:bg-[#E84A1E] text-white font-bold text-sm shadow-md shadow-[#FF5A2C]/25 transition-all"
            >
              {formatKrw(listing.price_krw)} 에스크로 예약하고 채팅하기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
