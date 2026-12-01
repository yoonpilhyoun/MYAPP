import React, { useMemo, useState } from 'react';
import { Check, MapPin, ShieldCheck, Video } from 'lucide-react';
import {
  CAMPUS_ZONES,
  CampusZone,
  Listing,
  formatKrw,
} from '../types/market';
import { CampusSafeZoneMap, ProductThumbnail } from './MarketVisuals';

interface SafeZoneGuideScreenProps {
  listings: Listing[];
  onSelectListing: (listing: Listing) => void;
}

export function SafeZoneGuideScreen({
  listings,
  onSelectListing,
}: SafeZoneGuideScreenProps) {
  const [selectedZone, setSelectedZone] = useState<CampusZone>('7호관/종합관 앞');

  const activeInfo =
    CAMPUS_ZONES.find((z) => z.id === selectedZone) || CAMPUS_ZONES[0];

  const zoneListings = useMemo(() => {
    const keyword = selectedZone.split('/')[0];
    return listings.filter((item) =>
      String(item.campus_zone).includes(keyword)
    );
  }, [listings, selectedZone]);

  return (
    <div className="pb-24 lg:pb-12">
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-[#EAEEF6]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-[#4F46E5]" />
            <h1 className="text-[17px] font-extrabold text-[#111827]">
              인하공전 공식 안전거래 구역
            </h1>
          </div>
          <span className="text-xs font-bold text-[#4F46E5]">CCTV 4개소</span>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-4 space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Interactive Campus Map */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E6EAF4] p-5 space-y-4">
            <CampusSafeZoneMap
              selectedZone={selectedZone}
              onSelectZone={setSelectedZone}
              heightClass="h-56 sm:h-64"
            />

            <div className="flex flex-wrap gap-2">
              {CAMPUS_ZONES.map((zone) => {
                const active = selectedZone === zone.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setSelectedZone(zone.id)}
                    className={`min-h-[40px] rounded-full px-3.5 py-2 text-xs font-bold inline-flex items-center gap-1.5 transition-all whitespace-nowrap ${
                      active
                        ? 'bg-[#4F46E5] text-white shadow-sm shadow-[#4F46E5]/25'
                        : 'bg-[#F5F7FC] text-[#475569] border border-[#E2E8F2] hover:border-[#C7D2FE]'
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5" />}
                    <span>{zone.id}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Zone Details */}
          <div className="lg:col-span-5 space-y-4">
            <section className="rounded-2xl bg-white border border-[#E6EAF4] p-5 space-y-3">
              <div className="flex items-center gap-2 text-[#4F46E5]">
                <MapPin className="h-4.5 w-4.5" />
                <h2 className="text-base font-extrabold text-[#111827]">
                  {activeInfo.id}
                </h2>
              </div>
              <p className="text-sm font-semibold text-[#1E293B]">
                {activeInfo.spotDetail}
              </p>
              <div className="rounded-xl bg-[#F4F6FF] p-3.5 space-y-1.5 text-xs text-[#3730A3]">
                <p className="flex items-center gap-1.5 font-bold">
                  <Video className="h-4 w-4 shrink-0" />
                  <span>{activeInfo.cctvNote}</span>
                </p>
                <p className="text-[#64748B]">활동량: {activeInfo.footTraffic}</p>
              </div>
            </section>

            {/* Active Listings in Selected Zone */}
            <section className="rounded-2xl bg-white border border-[#E6EAF4] p-5 space-y-3">
              <h3 className="text-sm font-extrabold text-[#111827]">
                이 구역 거래 가능 매물 ({zoneListings.length})
              </h3>
              {zoneListings.length === 0 ? (
                <p className="text-xs text-[#64748B] py-4 text-center">
                  현재 선택한 안전구역에 등록된 매물이 없습니다.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {zoneListings.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectListing(item)}
                      className="w-full text-left rounded-xl border border-[#EAEEF6] p-3 flex items-center gap-3 hover:border-[#C7D2FE] transition-colors"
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
                        <p className="text-sm font-extrabold text-[#4F46E5] tabular-nums mt-0.5">
                          {formatKrw(item.price_krw)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
