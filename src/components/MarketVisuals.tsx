import React, { useState } from 'react';
import { CAMPUS_ZONES, CampusZone, EnrollCategory } from '../types/market';

export function OnboardingCampusIllustration() {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-b from-[#EDF1FF] via-[#F5F7FF] to-[#E9EEF9] border border-[#E2E8F5] aspect-[16/9]">
      <svg
        viewBox="0 0 640 360"
        className="h-full w-full"
        role="img"
        aria-label="인하공전 캠퍼스에서 전공서적을 직거래하는 학우 일러스트"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EEF2FF" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
          <linearGradient id="walkwayGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DDE4F4" />
            <stop offset="100%" stopColor="#CFD8EC" />
          </linearGradient>
        </defs>

        {/* Sky */}
        <rect width="640" height="360" fill="url(#skyGrad)" />

        {/* Campus Buildings Background */}
        <g opacity="0.9">
          {/* Left Engineering Building */}
          <rect x="20" y="68" width="128" height="175" rx="8" fill="#FFFFFF" stroke="#CBD5E8" strokeWidth="2" />
          <rect x="20" y="68" width="128" height="22" rx="4" fill="#4F46E5" opacity="0.14" />
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2].map((col) => (
              <rect
                key={`lb-${row}-${col}`}
                x={36 + col * 36}
                y={104 + row * 28}
                width="24"
                height="16"
                rx="3"
                fill="#E2E8F8"
              />
            ))
          )}
          {/* Right Campus Building */}
          <rect x="498" y="84" width="122" height="160" rx="8" fill="#FFFFFF" stroke="#CBD5E8" strokeWidth="2" />
          <rect x="498" y="84" width="122" height="20" rx="4" fill="#4F46E5" opacity="0.12" />
          {[0, 1, 2].map((row) =>
            [0, 1, 2].map((col) => (
              <rect
                key={`rb-${row}-${col}`}
                x={514 + col * 34}
                y={116 + row * 30}
                width="22"
                height="16"
                rx="3"
                fill="#E2E8F8"
              />
            ))
          )}
          {/* Center Distant Pavilion */}
          <rect x="242" y="138" width="156" height="98" rx="6" fill="#F8FAFF" stroke="#D7E0F2" strokeWidth="1.5" />
          <text x="320" y="160" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6366F1" opacity="0.7">
            INHA TC · 7호관
          </text>
        </g>

        {/* Campus Trees */}
        <g>
          <circle cx="176" cy="170" r="28" fill="#C7D2FE" opacity="0.7" />
          <circle cx="198" cy="182" r="22" fill="#A5B4FC" opacity="0.55" />
          <rect x="174" y="196" width="5" height="44" fill="#94A3B8" />

          <circle cx="466" cy="176" r="26" fill="#C7D2FE" opacity="0.7" />
          <circle cx="445" cy="186" r="20" fill="#A5B4FC" opacity="0.55" />
          <rect x="464" y="200" width="5" height="40" fill="#94A3B8" />
        </g>

        {/* Ground & Walkway */}
        <rect x="0" y="236" width="640" height="124" fill="#E6ECF8" />
        <polygon points="150,236 490,236 600,360 40,360" fill="url(#walkwayGrad)" />
        <line x1="150" y1="236" x2="40" y2="360" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.75" />
        <line x1="490" y1="236" x2="600" y2="360" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.75" />

        {/* Campus Bench on Right */}
        <g transform="translate(515, 250)">
          <rect x="0" y="12" width="106" height="14" rx="4" fill="#FF6B42" />
          <rect x="0" y="30" width="106" height="12" rx="3" fill="#E85329" />
          <rect x="12" y="42" width="8" height="28" fill="#475569" />
          <rect x="86" y="42" width="8" height="28" fill="#475569" />
        </g>

        {/* Student 1 (Left - Male in Inha Indigo Hoodie) */}
        <g transform="translate(178, 80)">
          {/* Shadow */}
          <ellipse cx="46" cy="240" rx="36" ry="8" fill="#94A3B8" opacity="0.32" />
          {/* Legs */}
          <rect x="26" y="162" width="16" height="72" rx="7" fill="#D6CEC2" />
          <rect x="48" y="162" width="16" height="72" rx="7" fill="#C9C0B3" />
          {/* Sneakers */}
          <rect x="22" y="226" width="24" height="12" rx="6" fill="#334155" />
          <rect x="46" y="226" width="24" height="12" rx="6" fill="#334155" />
          {/* Backpack */}
          <rect x="10" y="82" width="26" height="62" rx="10" fill="#1E293B" />
          {/* Indigo Hoodie Body */}
          <path d="M22,82 C22,68 70,68 70,82 L74,166 L18,166 Z" fill="#4F46E5" />
          {/* Arm extending textbook */}
          <path d="M62,92 L114,116 L108,132 L56,112 Z" fill="#4338CA" />
          {/* Hand */}
          <circle cx="114" cy="124" r="8" fill="#FCD5B5" />
          {/* Neck & Head */}
          <rect x="40" y="54" width="12" height="18" rx="5" fill="#FCD5B5" />
          <circle cx="46" cy="40" r="22" fill="#FCD5B5" />
          {/* Hair */}
          <path d="M24,38 C24,18 68,16 68,38 C64,28 54,24 44,26 C34,28 28,32 24,38 Z" fill="#1E293B" />
          {/* Smile */}
          <circle cx="42" cy="40" r="2" fill="#1E293B" />
          <circle cx="54" cy="40" r="2" fill="#1E293B" />
          <path d="M44,48 Q49,53 54,48" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Exchanged Textbook in Center */}
        <g transform="translate(290, 174) rotate(-8)">
          <rect x="0" y="0" width="54" height="66" rx="6" fill="#FF5A2C" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="6" y="6" width="42" height="54" rx="3" fill="#4F46E5" />
          <line x1="14" y1="22" x2="40" y2="22" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <line x1="14" y1="32" x2="34" y2="32" stroke="#C7D2FE" strokeWidth="2.5" strokeLinecap="round" />
          <text x="27" y="50" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FFFFFF">
            JAVA
          </text>
        </g>

        {/* Student 2 (Right - Female in Coral Cardigan) */}
        <g transform="translate(362, 88)">
          {/* Shadow */}
          <ellipse cx="44" cy="232" rx="34" ry="8" fill="#94A3B8" opacity="0.32" />
          {/* Legs */}
          <rect x="30" y="168" width="11" height="58" rx="5" fill="#FCD5B5" />
          <rect x="49" y="168" width="11" height="58" rx="5" fill="#FCD5B5" />
          {/* Shoes */}
          <rect x="24" y="220" width="22" height="11" rx="5" fill="#334155" />
          <rect x="45" y="220" width="22" height="11" rx="5" fill="#334155" />
          {/* Navy Skirt */}
          <polygon points="24,132 66,132 74,174 16,174" fill="#1E293B" />
          {/* Coral Cardigan */}
          <path d="M22,76 C22,64 68,64 68,76 L70,136 L20,136 Z" fill="#FF6B42" />
          <rect x="36" y="74" width="18" height="60" fill="#FFFFFF" />
          {/* Arm receiving textbook */}
          <path d="M26,88 L-20,112 L-14,126 L32,106 Z" fill="#F0562B" />
          <circle cx="-18" cy="118" r="8" fill="#FCD5B5" />
          {/* Head & Bob Hair */}
          <path d="M20,38 C20,12 68,12 68,38 L70,64 L18,64 Z" fill="#1E293B" />
          <circle cx="44" cy="40" r="20" fill="#FCD5B5" />
          <path d="M24,34 C30,22 58,22 64,34" fill="#1E293B" />
          <circle cx="38" cy="41" r="2" fill="#1E293B" />
          <circle cx="49" cy="41" r="2" fill="#1E293B" />
          <path d="M39,49 Q44,54 49,49" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}

interface ProductThumbnailProps {
  imageUrl?: string | null;
  title: string;
  category: EnrollCategory | string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

function detectIllustrationKind(title: string, category: string): string {
  const lower = title.toLowerCase();
  if (lower.includes('맥북') || lower.includes('macbook') || lower.includes('노트북')) return 'laptop';
  if (lower.includes('계산기') || lower.includes('570')) return 'calculator';
  if (lower.includes('잠바') || lower.includes('과잠') || lower.includes('후드') || category.includes('잠바')) return 'jacket';
  if (lower.includes('전자레인지') || lower.includes('자취') || category.includes('자취')) return 'microwave';
  if (lower.includes('자바') || lower.includes('java') || lower.includes('수학') || category.includes('전공서적')) return 'book';
  if (category.includes('실습')) return 'laptop';
  return 'book';
}

export function ProductThumbnail({
  imageUrl,
  title,
  category,
  className = '',
  size = 'md',
}: ProductThumbnailProps) {
  const [imgError, setImgError] = useState(false);
  const validUrl = imageUrl && imageUrl.trim().length > 4 && !imgError;

  if (validUrl) {
    return (
      <div className={`relative overflow-hidden bg-[#F3F5FA] ${className}`}>
        <img
          src={imageUrl}
          alt={title}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  const kind = detectIllustrationKind(title, category);
  const isMath = title.includes('수학');
  const bookAccent = isMath ? '#0F766E' : '#4F46E5';
  const bookSub = isMath ? 'MATH 1' : 'JAVA';

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#F4F6FC] to-[#E9EEF8] ${className}`}
      aria-label={title}
    >
      {kind === 'laptop' && (
        <svg viewBox="0 0 160 120" className={size === 'lg' ? 'w-3/4 h-3/4 max-w-[260px]' : 'w-4/5 h-4/5'}>
          <rect x="26" y="18" width="108" height="70" rx="7" fill="#1E293B" />
          <rect x="32" y="24" width="96" height="58" rx="3" fill="#EEF2FF" />
          <rect x="42" y="34" width="38" height="6" rx="3" fill="#4F46E5" />
          <rect x="42" y="46" width="68" height="4" rx="2" fill="#94A3B8" />
          <rect x="42" y="55" width="54" height="4" rx="2" fill="#CBD5E1" />
          <rect x="42" y="64" width="44" height="4" rx="2" fill="#CBD5E1" />
          <path d="M14,90 L146,90 L138,100 L22,100 Z" fill="#CBD5E1" />
          <rect x="66" y="90" width="28" height="3" rx="1.5" fill="#94A3B8" />
        </svg>
      )}

      {kind === 'calculator' && (
        <svg viewBox="0 0 120 140" className={size === 'lg' ? 'w-2/3 h-3/4 max-w-[200px]' : 'w-3/4 h-4/5'}>
          <rect x="24" y="12" width="72" height="116" rx="10" fill="#1E293B" />
          <rect x="32" y="22" width="56" height="24" rx="4" fill="#D9F99D" />
          <text x="82" y="39" textAnchor="end" fontSize="11" fontWeight="700" fill="#1E293B" fontFamily="monospace">
            sin(π/3)
          </text>
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3].map((col) => (
              <rect
                key={`btn-${row}-${col}`}
                x={33 + col * 14}
                y={56 + row * 15}
                width="10"
                height="10"
                rx="2.5"
                fill={row === 0 && col >= 2 ? '#FF5A2C' : row === 3 && col === 3 ? '#4F46E5' : '#475569'}
              />
            ))
          )}
        </svg>
      )}

      {kind === 'book' && (
        <svg viewBox="0 0 140 140" className={size === 'lg' ? 'w-2/3 h-3/4 max-w-[210px]' : 'w-4/5 h-4/5'}>
          {/* Sticky note tabs */}
          <rect x="102" y="30" width="10" height="14" rx="2" fill="#FF5A2C" />
          <rect x="102" y="50" width="10" height="14" rx="2" fill="#FACC15" />
          <rect x="102" y="70" width="10" height="14" rx="2" fill="#38BDF8" />
          {/* Book shadow & cover */}
          <rect x="30" y="18" width="76" height="104" rx="7" fill={bookAccent} />
          <rect x="30" y="18" width="12" height="104" rx="4" fill="#1E1B4B" opacity="0.28" />
          <rect x="48" y="34" width="48" height="28" rx="4" fill="#FFFFFF" opacity="0.92" />
          <text x="72" y="52" textAnchor="middle" fontSize="11" fontWeight="800" fill={bookAccent}>
            {bookSub}
          </text>
          <rect x="48" y="72" width="44" height="5" rx="2.5" fill="#FFFFFF" opacity="0.85" />
          <rect x="48" y="83" width="32" height="4" rx="2" fill="#C7D2FE" />
          <text x="72" y="109" textAnchor="middle" fontSize="8" fontWeight="700" fill="#E0E7FF">
            INHA TC A+
          </text>
        </svg>
      )}

      {kind === 'jacket' && (
        <svg viewBox="0 0 160 140" className={size === 'lg' ? 'w-3/4 h-3/4 max-w-[230px]' : 'w-4/5 h-4/5'}>
          {/* Sleeves */}
          <path d="M44,32 L18,62 L32,108 L48,104 L46,66 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <path d="M116,32 L142,62 L128,108 L112,104 L114,66 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          {/* Main Navy Body */}
          <path d="M44,28 L116,28 L114,116 L46,116 Z" fill="#1E3A8A" />
          {/* Collar & Ribbing */}
          <path d="M64,28 Q80,44 96,28" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          <rect x="46" y="110" width="68" height="8" rx="2" fill="#0F172A" />
          <line x1="80" y1="38" x2="80" y2="110" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="4 6" />
          {/* Inha Crest Patch */}
          <circle cx="96" cy="58" r="10" fill="#FFFFFF" />
          <text x="96" y="61" textAnchor="middle" fontSize="7" fontWeight="800" fill="#1E3A8A">
            ITC
          </text>
        </svg>
      )}

      {kind === 'microwave' && (
        <svg viewBox="0 0 160 120" className={size === 'lg' ? 'w-3/4 h-3/4 max-w-[240px]' : 'w-4/5 h-4/5'}>
          <rect x="18" y="24" width="124" height="74" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x="28" y="34" width="76" height="54" rx="5" fill="#1E293B" />
          <rect x="34" y="40" width="64" height="42" rx="3" fill="#334155" />
          <rect x="112" y="36" width="22" height="14" rx="3" fill="#E0E7FF" />
          <text x="123" y="46" textAnchor="middle" fontSize="7" fontWeight="700" fill="#4F46E5" fontFamily="monospace">
            02:00
          </text>
          <circle cx="123" cy="64" r="7" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="114" y="78" width="18" height="8" rx="4" fill="#4F46E5" />
          <rect x="26" y="98" width="14" height="5" rx="2" fill="#94A3B8" />
          <rect x="120" y="98" width="14" height="5" rx="2" fill="#94A3B8" />
        </svg>
      )}
    </div>
  );
}

interface StudentAvatarProps {
  name: string;
  size?: 'sm' | 'md' | 'lg';
}

export function StudentAvatar({ name, size = 'md' }: StudentAvatarProps) {
  const initial = (name || '학').trim().slice(0, 1);
  const sizeClass =
    size === 'sm'
      ? 'h-9 w-9 text-xs'
      : size === 'lg'
        ? 'h-14 w-14 text-lg'
        : 'h-11 w-11 text-sm';

  return (
    <div
      className={`${sizeClass} shrink-0 rounded-full bg-gradient-to-br from-[#EEF0FF] to-[#E0E7FF] border border-[#D4DBFA] text-[#4338CA] font-bold flex items-center justify-center select-none`}
      aria-hidden="true"
    >
      {initial}
    </div>
  );
}

interface CampusSafeZoneMapProps {
  selectedZone: CampusZone | string;
  onSelectZone: (zone: CampusZone) => void;
  heightClass?: string;
}

export function CampusSafeZoneMap({
  selectedZone,
  onSelectZone,
  heightClass = 'h-48',
}: CampusSafeZoneMapProps) {
  const activeInfo =
    CAMPUS_ZONES.find((z) => z.id === selectedZone || selectedZone.includes(z.shortName)) ||
    CAMPUS_ZONES[0];

  return (
    <div className={`relative w-full overflow-hidden rounded-xl border border-[#E2E8F4] bg-[#EAF4E8] ${heightClass}`}>
      <svg viewBox="0 0 400 210" className="h-full w-full" role="img" aria-label="인하공전 공식 안전거래 구역 캠퍼스 지도">
        {/* Campus Lawn & Park Zones */}
        <rect width="400" height="210" fill="#E6F3E4" />
        <rect x="16" y="16" width="128" height="178" rx="14" fill="#D5EBD3" />
        <rect x="275" y="20" width="108" height="168" rx="14" fill="#D5EBD3" />

        {/* Campus Roads */}
        <path d="M0,104 L400,104" stroke="#FFFFFF" strokeWidth="14" />
        <path d="M168,0 L168,210" stroke="#FFFFFF" strokeWidth="12" />
        <path d="M268,0 L268,210" stroke="#FFFFFF" strokeWidth="10" />
        <path d="M72,0 L72,210" stroke="#FFFFFF" strokeWidth="8" opacity="0.85" />

        {/* Campus Buildings */}
        {/* 도서관 */}
        <rect x="78" y="54" width="64" height="36" rx="5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="110" y="76" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748B">
          도서관
        </text>

        {/* 7호관/종합관 */}
        <rect x="178" y="54" width="80" height="40" rx="5" fill="#FFFFFF" stroke="#A5B4FC" strokeWidth="1.8" />
        <text x="218" y="77" textAnchor="middle" fontSize="9" fontWeight="700" fill="#4338CA">
          7호관 · 종합관
        </text>

        {/* 본관 / 4호관 */}
        <rect x="180" y="122" width="76" height="34" rx="5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="218" y="143" textAnchor="middle" fontSize="9" fontWeight="600" fill="#64748B">
          본관 · 4호관
        </text>

        {/* 학생회관 */}
        <rect x="278" y="122" width="78" height="38" rx="5" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="317" y="145" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748B">
          학생회관
        </text>

        {/* 운동장 */}
        <rect x="292" y="34" width="82" height="54" rx="22" fill="#CFE7CC" stroke="#A7D3A2" strokeWidth="1.5" />
        <text x="333" y="65" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#4D7C49">
          대운동장
        </text>

        {/* 정문/후문 표시 */}
        <rect x="296" y="170" width="66" height="22" rx="4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
        <text x="329" y="184" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#64748B">
          정문 / 후문
        </text>
      </svg>

      {/* Interactive Zone Pins Overlay */}
      {CAMPUS_ZONES.map((zone) => {
        const isSelected = zone.id === activeInfo.id;
        return (
          <button
            key={zone.id}
            type="button"
            onClick={() => onSelectZone(zone.id)}
            style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus:outline-none group"
            aria-label={`${zone.id} 안전거래 구역 선택`}
          >
            {isSelected && (
              <span className="mb-1 whitespace-nowrap rounded-full bg-[#4F46E5] px-2.5 py-1 text-[11px] font-bold text-white shadow-md shadow-[#4F46E5]/30">
                {zone.id}
              </span>
            )}
            <span
              className={`flex items-center justify-center rounded-full border-2 border-white shadow-md transition-transform duration-150 ${
                isSelected
                  ? 'h-5 w-5 bg-[#4F46E5] scale-110'
                  : 'h-3.5 w-3.5 bg-[#FF5A2C] group-hover:scale-125'
              }`}
            >
              {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
            </span>
          </button>
        );
      })}
    </div>
  );
}
