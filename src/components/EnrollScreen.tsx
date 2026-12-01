import React, { useEffect, useState } from 'react';
import {
  Camera,
  Check,
  Image as ImageIcon,
  Lightbulb,
  Loader2,
  X,
} from 'lucide-react';
import {
  CAMPUS_ZONES,
  CampusZone,
  ENROLL_CATEGORIES,
  EnrollCategory,
  FREE_TIME_SLOTS,
  ITEM_CONDITIONS,
  ItemCondition,
} from '../types/market';
import { ProductThumbnail } from './MarketVisuals';

export interface NewListingPayload {
  title: string;
  category: EnrollCategory;
  condition: ItemCondition;
  price_krw: number;
  is_escrow: boolean;
  campus_zone: CampusZone;
  campus_zones: CampusZone[];
  free_slots: string[];
  image_url: string | null;
  description: string;
}

interface EnrollScreenProps {
  submitting: boolean;
  onClose: () => void;
  onSubmitListing: (payload: NewListingPayload) => Promise<void>;
  onNotify: (msg: string) => void;
}

const DRAFT_KEY = 'inhatc_enroll_draft_v1';
const RECOMMENDED_PRICES = [12000, 14000, 16000];

export function EnrollScreen({
  submitting,
  onClose,
  onSubmitListing,
  onNotify,
}: EnrollScreenProps) {
  const [title, setTitle] = useState('공학수학 1 전공서적 (필기 깔끔)');
  const [category, setCategory] = useState<EnrollCategory>('전공서적');
  const [condition, setCondition] = useState<ItemCondition>('깔끔한 필기');
  const [priceInput, setPriceInput] = useState('14000');
  const [isEscrow, setIsEscrow] = useState(true);
  const [selectedZones, setSelectedZones] = useState<CampusZone[]>([
    '7호관/종합관 앞',
    '도서관 앞',
  ]);
  const [selectedSlots, setSelectedSlots] = useState<string[]>(['점심 12~13시']);
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState(
    '인하공전 전공 수업에서 사용한 교재입니다. 필기가 깔끔하게 정리되어 있어 시험 대비에 좋아요.'
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.title) setTitle(parsed.title);
        if (parsed.category) setCategory(parsed.category);
        if (parsed.condition) setCondition(parsed.condition);
        if (parsed.priceInput) setPriceInput(parsed.priceInput);
        if (typeof parsed.isEscrow === 'boolean') setIsEscrow(parsed.isEscrow);
        if (Array.isArray(parsed.selectedZones) && parsed.selectedZones.length > 0) {
          setSelectedZones(parsed.selectedZones);
        }
        if (Array.isArray(parsed.selectedSlots)) setSelectedSlots(parsed.selectedSlots);
        if (typeof parsed.imageUrl === 'string') setImageUrl(parsed.imageUrl);
        if (typeof parsed.description === 'string') setDescription(parsed.description);
      }
    } catch {
      // Ignore invalid localStorage draft
    }
  }, []);

  const toggleZone = (zone: CampusZone) => {
    setSelectedZones((prev) => {
      if (prev.includes(zone)) {
        return prev.length === 1 ? prev : prev.filter((z) => z !== zone);
      }
      return [...prev, zone];
    });
  };

  const toggleSlot = (slot: string) => {
    setSelectedSlots((prev) =>
      prev.includes(slot) ? prev.filter((s) => s !== slot) : [...prev, slot]
    );
  };

  const handleSaveDraft = () => {
    try {
      localStorage.setItem(
        DRAFT_KEY,
        JSON.stringify({
          title,
          category,
          condition,
          priceInput,
          isEscrow,
          selectedZones,
          selectedSlots,
          imageUrl,
          description,
        })
      );
      onNotify('작성 중인 물품 정보가 임시저장되었습니다.');
    } catch {
      onNotify('임시저장에 실패했습니다.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const numericPrice = Number(priceInput.replace(/[^0-9]/g, ''));

    if (!trimmedTitle) {
      setErrorMsg('상품 제목을 입력해 주세요.');
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setErrorMsg('판매 가격을 올바르게 입력해 주세요.');
      return;
    }

    setErrorMsg(null);
    await onSubmitListing({
      title: trimmedTitle,
      category,
      condition,
      price_krw: numericPrice,
      is_escrow: isEscrow,
      campus_zone: selectedZones[0] || '7호관/종합관 앞',
      campus_zones: selectedZones,
      free_slots: selectedSlots.length > 0 ? selectedSlots : ['점심 12~13시'],
      image_url: imageUrl.trim() ? imageUrl.trim() : null,
      description:
        description.trim() || `${selectedZones.join(', ')} 안전구역 직거래 가능합니다.`,
    });

    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      // Ignore
    }
  };

  const parsedPrice = Number(priceInput.replace(/[^0-9]/g, '')) || 0;
  const photoCount = imageUrl.trim() ? 2 : 1;

  return (
    <div className="pb-28 lg:pb-12">
      {/* Sticky Top App Bar */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-[#EAEEF6]">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 h-14 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="h-10 w-10 rounded-full bg-[#F4F6FB] hover:bg-[#E9EDF7] text-[#111827] flex items-center justify-center transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
          <h1 className="text-[16px] font-extrabold text-[#111827]">내 물건 팔기</h1>
          <button
            type="button"
            onClick={handleSaveDraft}
            className="min-h-[40px] px-2.5 text-[13px] font-semibold text-[#64748B] hover:text-[#111827] transition-colors whitespace-nowrap"
          >
            임시저장
          </button>
        </div>
      </header>

      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-3xl px-4 sm:px-6 pt-4 space-y-4"
      >
        {/* Tip Banner */}
        <section className="rounded-2xl bg-[#EEF0FF] border border-[#DFE4FF] p-4 flex items-start gap-3">
          <div className="h-10 w-10 shrink-0 rounded-full bg-[#4F46E5] text-white flex items-center justify-center">
            <Lightbulb className="h-5 w-5" />
          </div>
          <p className="text-[13px] leading-relaxed font-medium text-[#3730A3]">
            필기 있는 전공책·실습 장비도 잘 팔려요! 인하공전 학우{' '}
            <strong className="font-extrabold">84%</strong>가 가성비 중고 교재를 찾고
            있으며 평균 <strong className="font-extrabold">3시간</strong> 내 거래돼요.
          </p>
        </section>

        {/* Product Photos & Image URL Input */}
        <section className="rounded-2xl bg-white border border-[#E6EAF4] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-[#111827]">상품 사진</h2>
            <span className="text-xs font-medium text-[#64748B]">최대 10장</span>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
            <div className="h-22 w-22 shrink-0 rounded-xl border border-dashed border-[#A5B4FC] bg-[#F6F7FF] flex flex-col items-center justify-center text-[#4F46E5] gap-1">
              <Camera className="h-5 w-5" />
              <span className="text-xs font-bold tabular-nums">{photoCount}/10</span>
            </div>

            <div className="relative h-22 w-22 shrink-0 rounded-xl overflow-hidden border border-[#E2E8F5]">
              <ProductThumbnail
                imageUrl={imageUrl.trim() || null}
                title={title || '상품 미리보기'}
                category={category}
                size="sm"
                className="h-full w-full"
              />
              <span className="absolute bottom-0 inset-x-0 bg-[#4F46E5]/95 py-1 text-center text-[10px] font-bold text-white">
                대표 사진
              </span>
            </div>
          </div>

          {/* Image URL Input Field */}
          <div>
            <label
              htmlFor="enroll-image-url"
              className="flex items-center gap-1.5 text-xs font-bold text-[#475569] mb-1.5"
            >
              <ImageIcon className="h-3.5 w-3.5 text-[#4F46E5]" />
              <span>이미지 URL 입력 (선택)</span>
            </label>
            <input
              id="enroll-image-url"
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://example.com/textbook.jpg (비워두면 기본 상품 일러스트 적용)"
              className="w-full min-h-[44px] rounded-xl border border-[#DCE2F0] bg-[#F8FAFD] px-3.5 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#4F46E5] focus:outline-none"
            />
          </div>
        </section>

        {/* Title, Category, Condition */}
        <section className="rounded-2xl bg-white border border-[#E6EAF4] p-5 space-y-5">
          <div>
            <label
              htmlFor="enroll-title"
              className="block text-sm font-extrabold text-[#111827] mb-2"
            >
              제목
            </label>
            <input
              id="enroll-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="예: 공학수학 1 전공서적 (필기 깔끔)"
              className="w-full min-h-[48px] rounded-xl border border-[#DCE2F0] bg-[#F8FAFD] px-4 text-sm font-medium text-[#111827] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#4F46E5] focus:outline-none"
            />
          </div>

          <div>
            <p className="text-sm font-extrabold text-[#111827] mb-2.5">카테고리</p>
            <div className="flex flex-wrap gap-2">
              {ENROLL_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-bold transition-all whitespace-nowrap ${
                      active
                        ? 'bg-[#4F46E5] text-white shadow-sm shadow-[#4F46E5]/25'
                        : 'bg-white text-[#475569] border border-[#E2E8F2] hover:border-[#C7D2FE]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-sm font-extrabold text-[#111827] mb-2.5">상품 상태</p>
            <div className="flex flex-wrap gap-2">
              {ITEM_CONDITIONS.map((cond) => {
                const active = condition === cond;
                return (
                  <button
                    key={cond}
                    type="button"
                    onClick={() => setCondition(cond)}
                    className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-bold transition-all whitespace-nowrap ${
                      active
                        ? 'bg-[#4F46E5] text-white shadow-sm shadow-[#4F46E5]/25'
                        : 'bg-white text-[#475569] border border-[#E2E8F2] hover:border-[#C7D2FE]'
                    }`}
                  >
                    {cond}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="enroll-desc"
              className="block text-sm font-extrabold text-[#111827] mb-2"
            >
              상세 설명
            </label>
            <textarea
              id="enroll-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="사용 기간, 필기 여부, 희망 직거래 시간 등을 적어주세요."
              className="w-full rounded-xl border border-[#DCE2F0] bg-[#F8FAFD] px-4 py-3 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#4F46E5] focus:outline-none resize-none"
            />
          </div>
        </section>

        {/* Price & Escrow Toggle */}
        <section className="rounded-2xl bg-white border border-[#E6EAF4] p-5 space-y-4">
          <div>
            <label
              htmlFor="enroll-price"
              className="block text-sm font-extrabold text-[#111827] mb-2"
            >
              판매 가격
            </label>
            <div className="flex items-center rounded-xl border border-[#DCE2F0] bg-[#F8FAFD] px-4 focus-within:bg-white focus-within:border-[#4F46E5]">
              <input
                id="enroll-price"
                type="text"
                inputMode="numeric"
                value={parsedPrice ? parsedPrice.toLocaleString('ko-KR') : ''}
                onChange={(e) => setPriceInput(e.target.value.replace(/[^0-9]/g, ''))}
                placeholder="14,000"
                className="w-full min-h-[48px] bg-transparent text-base font-extrabold text-[#111827] tabular-nums focus:outline-none"
              />
              <span className="text-sm font-bold text-[#475569] shrink-0">원</span>
            </div>

            {/* Campus Recommended Price Chips */}
            <div className="mt-3 rounded-xl bg-[#F4F6FF] p-3 space-y-2">
              <p className="text-xs font-semibold text-[#4338CA]">
                인하공전 최근 거래가 추천 (12,000원 ~ 16,000원)
              </p>
              <div className="flex flex-wrap gap-2">
                {RECOMMENDED_PRICES.map((price) => {
                  const active = parsedPrice === price;
                  return (
                    <button
                      key={price}
                      type="button"
                      onClick={() => setPriceInput(String(price))}
                      className={`min-h-[36px] rounded-full px-3.5 py-1.5 text-xs font-bold tabular-nums transition-all ${
                        active
                          ? 'bg-white text-[#4F46E5] border-2 border-[#4F46E5]'
                          : 'bg-white text-[#334155] border border-[#DCE2F0] hover:border-[#A5B4FC]'
                      }`}
                    >
                      {price.toLocaleString('ko-KR')}원
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Escrow Safe Payment Toggle */}
          <div className="pt-3 border-t border-[#F0F2F8] flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-extrabold text-[#111827]">
                에스크로 안전결제 받기
              </p>
              <p className="text-xs font-semibold text-[#4F46E5] mt-0.5">
                거래 성사율 2.1배 상승
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={isEscrow}
              onClick={() => setIsEscrow((v) => !v)}
              className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full transition-colors ${
                isEscrow ? 'bg-[#4F46E5]' : 'bg-[#CBD5E1]'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-sm transition-transform ${
                  isEscrow ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </section>

        {/* Safe Zones & Free-Period Availability */}
        <section className="rounded-2xl bg-white border border-[#E6EAF4] p-5 space-y-4">
          <div>
            <p className="text-sm font-extrabold text-[#111827] mb-2.5">
              희망 안전거래 구역 (복수 선택)
            </p>
            <div className="flex flex-wrap gap-2">
              {CAMPUS_ZONES.map((zone) => {
                const active = selectedZones.includes(zone.id);
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => toggleZone(zone.id)}
                    className={`min-h-[40px] rounded-full px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5 transition-all whitespace-nowrap ${
                      active
                        ? 'bg-[#4F46E5] text-white shadow-sm shadow-[#4F46E5]/25'
                        : 'bg-white text-[#475569] border border-[#E2E8F2] hover:border-[#C7D2FE]'
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5" />}
                    <span>{zone.id}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2">
            <p className="text-sm font-extrabold text-[#111827] mb-2.5">
              거래 가능 공강 시간
            </p>
            <div className="flex flex-wrap gap-2">
              {FREE_TIME_SLOTS.map((slot) => {
                const active = selectedSlots.includes(slot);
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => toggleSlot(slot)}
                    className={`min-h-[40px] rounded-full px-3.5 py-2 text-xs font-bold transition-all whitespace-nowrap ${
                      active
                        ? 'bg-[#EEF0FF] text-[#4F46E5] border border-[#4F46E5]'
                        : 'bg-[#F8FAFD] text-[#475569] border border-[#E2E8F2] hover:border-[#C7D2FE]'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {errorMsg && (
          <p className="rounded-xl bg-[#FFF2EE] border border-[#FFD4C7] px-4 py-3 text-xs font-bold text-[#D93F14]">
            {errorMsg}
          </p>
        )}

        {/* Submit Primary CTA */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full min-h-[54px] rounded-2xl bg-[#FF5A2C] hover:bg-[#E84A1E] disabled:opacity-60 active:scale-[0.99] text-white font-extrabold text-[15px] flex items-center justify-center gap-2 shadow-lg shadow-[#FF5A2C]/25 transition-all"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4.5 w-4.5 animate-spin" />
              <span>캠퍼스 마켓에 등록하는 중...</span>
            </>
          ) : (
            <span>캠퍼스 마켓에 등록하기</span>
          )}
        </button>
      </form>
    </div>
  );
}
