import React, { useState } from 'react';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Lock,
  ShieldCheck,
  Store,
  Upload,
} from 'lucide-react';
import { OnboardingCampusIllustration } from './MarketVisuals';

interface OnboardingScreenProps {
  onComplete: (studentId: string) => void;
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [authMethod, setAuthMethod] = useState<'webmail' | 'studentId'>('webmail');
  const [portalId, setPortalId] = useState('20241082');
  const [codeSent, setCodeSent] = useState(false);
  const [verifyCode, setVerifyCode] = useState('');
  const [verified, setVerified] = useState(false);
  const [idUploaded, setIdUploaded] = useState(false);

  const stepNumber = verified || idUploaded ? 2 : 1;

  const handleRequestCode = () => {
    if (!portalId.trim()) return;
    setCodeSent(true);
    setVerifyCode('482910');
  };

  const handleVerifyCode = () => {
    if (verifyCode.trim().length >= 4) {
      setVerified(true);
    }
  };

  const handleStart = () => {
    onComplete(portalId.trim() || '20241082');
  };

  return (
    <div className="min-h-screen bg-[#F7F8FC] flex flex-col">
      {/* Top App Bar */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-[#EAEEF6]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-[#4F46E5] flex items-center justify-center text-white shadow-sm shadow-[#4F46E5]/25">
              <Store className="h-5 w-5" />
            </div>
            <span className="text-[18px] font-extrabold tracking-tight text-[#111827] whitespace-nowrap">
              인하공전 마켓
            </span>
          </div>
          <span className="text-sm font-bold text-[#4F46E5] tabular-nums">
            {stepNumber} / 2
          </span>
        </div>
        {/* Progress Indicator */}
        <div className="h-[3px] w-full bg-[#ECEFF8]">
          <div
            className="h-full bg-[#4F46E5] transition-all duration-300"
            style={{ width: stepNumber === 2 ? '100%' : '50%' }}
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-6 pt-5 pb-28 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start lg:items-center lg:min-h-[calc(100vh-120px)]">
          {/* Left Column: Campus Illustration & Hero Copy */}
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#EEF0FF] px-3 py-1.5 text-xs font-semibold text-[#4338CA]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              <span>외부인 0% · 인천 미추홀구 인하공전 캠퍼스 전용</span>
            </div>

            <OnboardingCampusIllustration />

            <div className="space-y-2 pt-1">
              <h1 className="text-[26px] sm:text-[32px] font-extrabold leading-[1.28] tracking-tight text-[#111827] [text-wrap:balance]">
                같은 캠퍼스 학우끼리, 공강 10분 만에 끝내는 안심 직거래
              </h1>
              <p className="text-[15px] leading-relaxed text-[#64748B]">
                전공서적부터 실습 기자재까지 인증된 인하공전 학우와 안전하게 거래하세요.
              </p>
            </div>
          </div>

          {/* Right Column: Verification Card & CTA */}
          <div className="lg:col-span-6 space-y-4">
            <section className="rounded-2xl bg-white p-5 sm:p-6 border border-[#E6EAF4] shadow-sm">
              {/* Segmented Auth Tabs */}
              <div
                className="grid grid-cols-2 gap-1 rounded-xl bg-[#F2F4FA] p-1"
                role="tablist"
                aria-label="재학생 인증 방식 선택"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={authMethod === 'webmail'}
                  onClick={() => setAuthMethod('webmail')}
                  className={`min-h-[44px] rounded-lg px-3 py-2 text-[13px] sm:text-sm font-bold transition-all whitespace-nowrap ${
                    authMethod === 'webmail'
                      ? 'bg-[#4F46E5] text-white shadow-sm shadow-[#4F46E5]/25'
                      : 'text-[#64748B] hover:text-[#1E293B]'
                  }`}
                >
                  웹메일 인증(@itc.ac.kr)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={authMethod === 'studentId'}
                  onClick={() => setAuthMethod('studentId')}
                  className={`min-h-[44px] rounded-lg px-3 py-2 text-[13px] sm:text-sm font-bold transition-all whitespace-nowrap ${
                    authMethod === 'studentId'
                      ? 'bg-[#4F46E5] text-white shadow-sm shadow-[#4F46E5]/25'
                      : 'text-[#64748B] hover:text-[#1E293B]'
                  }`}
                >
                  모바일 학생증 인증
                </button>
              </div>

              {authMethod === 'webmail' ? (
                <div className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="portal-id-input"
                      className="block text-[13px] font-bold text-[#1E293B] mb-2"
                    >
                      인하공전 학번 / 포털 아이디
                    </label>
                    <div className="flex items-stretch gap-2">
                      <div className="flex-1 flex items-center rounded-xl border border-[#DCE2EE] bg-white px-3.5 focus-within:border-[#4F46E5] focus-within:ring-2 focus-within:ring-[#4F46E5]/15">
                        <input
                          id="portal-id-input"
                          type="text"
                          value={portalId}
                          onChange={(e) => {
                            setPortalId(e.target.value);
                            setVerified(false);
                          }}
                          placeholder="20231234"
                          className="w-full min-h-[46px] bg-transparent text-sm font-medium text-[#111827] placeholder:text-[#94A3B8] focus:outline-none tabular-nums"
                        />
                        <span className="text-xs sm:text-sm font-semibold text-[#64748B] shrink-0 pl-1">
                          @itc.ac.kr
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleRequestCode}
                        className="min-h-[46px] shrink-0 rounded-xl bg-[#EEF0FF] px-3.5 text-[13px] font-bold text-[#4F46E5] hover:bg-[#E1E5FF] active:scale-[0.98] transition-all whitespace-nowrap"
                      >
                        {codeSent ? '재전송' : '인증번호 받기'}
                      </button>
                    </div>
                  </div>

                  {codeSent && (
                    <div className="rounded-xl border border-[#DDE2FA] bg-[#F6F7FF] p-3.5 space-y-2.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#4338CA]">
                          {portalId}@itc.ac.kr 로 인증번호를 보냈어요
                        </span>
                        <span className="font-bold text-[#FF5A2C] tabular-nums">02:58</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={verifyCode}
                          onChange={(e) => setVerifyCode(e.target.value)}
                          placeholder="인증번호 6자리 입력"
                          className="flex-1 min-h-[42px] rounded-lg border border-[#D4DBF5] bg-white px-3 text-sm font-semibold tracking-widest text-[#111827] tabular-nums focus:border-[#4F46E5] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleVerifyCode}
                          className="min-h-[42px] rounded-lg bg-[#4F46E5] px-4 text-xs font-bold text-white hover:bg-[#4338CA] transition-colors whitespace-nowrap"
                        >
                          {verified ? '인증 완료' : '확인'}
                        </button>
                      </div>
                      {verified && (
                        <p className="flex items-center gap-1.5 text-xs font-semibold text-[#059669]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          이지은 (항공경영과 24학번) 재학생 인증이 완료되었습니다.
                        </p>
                      )}
                    </div>
                  )}

                  {/* Switch to Mobile Student ID Helper Card */}
                  <button
                    type="button"
                    onClick={() => setAuthMethod('studentId')}
                    className="w-full text-left flex items-center gap-3.5 rounded-xl border border-[#E9EDF5] bg-[#F8FAFD] p-3.5 hover:border-[#CBD5F5] hover:bg-[#F3F5FF] transition-colors"
                  >
                    <div className="h-11 w-11 shrink-0 rounded-xl bg-[#EEF0FF] text-[#4F46E5] flex items-center justify-center">
                      <Camera className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-bold text-[#1E293B]">
                        웹메일 접속이 어렵다면?
                      </p>
                      <p className="text-xs leading-snug text-[#64748B] mt-0.5">
                        모바일 학생증 촬영으로 30초 간편 인증이 가능해요.
                      </p>
                    </div>
                  </button>
                </div>
              ) : (
                <div className="mt-5 space-y-4">
                  <div className="rounded-xl border border-dashed border-[#BFC8EE] bg-[#F6F7FF] p-5 text-center space-y-3">
                    {idUploaded ? (
                      <div className="space-y-2">
                        <div className="mx-auto h-12 w-12 rounded-full bg-[#DCFCE7] text-[#15803D] flex items-center justify-center">
                          <CheckCircle2 className="h-6 w-6" />
                        </div>
                        <p className="text-sm font-bold text-[#111827]">
                          모바일 학생증 확인 완료
                        </p>
                        <p className="text-xs text-[#64748B]">
                          인하공업전문대학 항공경영과 24학번 · 이지은
                        </p>
                      </div>
                    ) : (
                      <>
                        <div className="mx-auto h-12 w-12 rounded-xl bg-[#EEF0FF] text-[#4F46E5] flex items-center justify-center">
                          <Upload className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#1E293B]">
                            인하공전 모바일 학생증 스크린샷 등록
                          </p>
                          <p className="text-xs text-[#64748B] mt-1">
                            학번과 학과가 보이도록 캡처해 업로드하면 즉시 승인돼요.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setIdUploaded(true)}
                          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-4 py-2 text-xs font-bold text-white hover:bg-[#4338CA] transition-colors"
                        >
                          <Camera className="h-4 w-4" />
                          모바일 학생증 불러오기 (데모 즉시 인증)
                        </button>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* Encryption Notice */}
              <div className="mt-4 flex items-start gap-2 pt-3 border-t border-[#F0F2F8] text-xs text-[#64748B]">
                <Lock className="h-3.5 w-3.5 shrink-0 text-[#4F46E5] mt-0.5" />
                <p className="leading-relaxed">
                  재학생 확인 후 즉시 암호화되며 프로필에는 학과·학번만 표시돼요.
                </p>
              </div>
            </section>

            {/* Desktop Inline Primary CTA */}
            <div className="hidden lg:block pt-1">
              <button
                type="button"
                onClick={handleStart}
                className="w-full min-h-[54px] rounded-2xl bg-[#4F46E5] hover:bg-[#4338CA] active:scale-[0.99] text-white font-bold text-[15px] flex items-center justify-center gap-2 shadow-lg shadow-[#4F46E5]/25 transition-all"
              >
                <span>1분 만에 재학생 인증하고 시작하기</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Fixed Bottom CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#EAEEF6] px-4 py-3 pb-safe">
        <button
          type="button"
          onClick={handleStart}
          className="w-full min-h-[52px] rounded-2xl bg-[#4F46E5] hover:bg-[#4338CA] active:scale-[0.99] text-white font-bold text-[15px] flex items-center justify-center gap-2 shadow-md shadow-[#4F46E5]/25 transition-all"
        >
          <span>1분 만에 재학생 인증하고 시작하기</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
