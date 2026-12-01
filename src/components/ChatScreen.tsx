import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Bell,
  Calendar,
  CheckCircle2,
  MapPin,
  MoreVertical,
  Plus,
  Send,
} from 'lucide-react';
import {
  CAMPUS_ZONES,
  ChatThread,
  MeetupSlot,
  formatKrw,
} from '../types/market';
import { ProductThumbnail, StudentAvatar } from './MarketVisuals';

interface ChatScreenProps {
  threads: ChatThread[];
  activeThreadId: string;
  timetableSlots: MeetupSlot[];
  onSelectThread: (threadId: string) => void;
  onSendMessage: (threadId: string, text: string) => void;
  onConfirmMeetup: (threadId: string, slot: MeetupSlot, zoneSpot: string) => void;
  onBack: () => void;
}

export function ChatScreen({
  threads,
  activeThreadId,
  timetableSlots,
  onSelectThread,
  onSendMessage,
  onConfirmMeetup,
  onBack,
}: ChatScreenProps) {
  const activeThread =
    threads.find((t) => t.id === activeThreadId) || threads[0];

  const availableSlots = timetableSlots.slice(0, 2);
  const [selectedSlotId, setSelectedSlotId] = useState<string>(
    activeThread?.confirmedSlotId || availableSlots[0]?.id || 'slot-tue-lunch'
  );
  const [messageText, setMessageText] = useState('');
  const [quickOpen, setQuickOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [editingMeetup, setEditingMeetup] = useState(
    !activeThread?.confirmedSlotId
  );

  const feedEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activeThread) {
      setSelectedSlotId(
        activeThread.confirmedSlotId || availableSlots[0]?.id || 'slot-tue-lunch'
      );
      setEditingMeetup(!activeThread.confirmedSlotId);
    }
  }, [activeThread?.id]);

  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeThread?.messages.length]);

  if (!activeThread) return null;

  const zoneInfo =
    CAMPUS_ZONES.find(
      (z) =>
        z.id === activeThread.campusZone ||
        activeThread.campusZone.includes(z.shortName)
    ) || CAMPUS_ZONES[0];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;
    onSendMessage(activeThread.id, messageText.trim());
    setMessageText('');
    setQuickOpen(false);
  };

  const handleConfirm = () => {
    const slot =
      timetableSlots.find((s) => s.id === selectedSlotId) || availableSlots[0];
    if (!slot) return;
    onConfirmMeetup(activeThread.id, slot, zoneInfo.spotDetail);
    setEditingMeetup(false);
  };

  const quickReplies = [
    '지금 7호관 앞 벤치 도착했어요!',
    '공강 시간 조금 조정 가능할까요?',
    '물건 상태 확인했습니다. 바로 구매 확정할게요!',
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] lg:min-h-screen flex flex-col lg:flex-row bg-[#F7F8FC]">
      {/* Desktop Chat Thread List Sidebar */}
      <aside className="hidden lg:flex lg:w-80 shrink-0 flex-col border-r border-[#EAEEF6] bg-white">
        <div className="h-14 px-5 border-b border-[#EAEEF6] flex items-center justify-between">
          <h2 className="text-base font-extrabold text-[#111827]">
            캠퍼스 채팅 ({threads.length})
          </h2>
        </div>
        <div className="flex-1 overflow-y-auto divide-y divide-[#F1F4FA]">
          {threads.map((thread) => {
            const active = thread.id === activeThread.id;
            const lastMsg = thread.messages[thread.messages.length - 1];
            return (
              <button
                key={thread.id}
                type="button"
                onClick={() => onSelectThread(thread.id)}
                className={`w-full text-left p-4 flex items-center gap-3 transition-colors ${
                  active ? 'bg-[#F4F6FF]' : 'hover:bg-[#F8FAFD]'
                }`}
              >
                <StudentAvatar name={thread.partnerName} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#111827] truncate">
                      {thread.partnerName}
                    </span>
                    <span className="text-[11px] text-[#94A3B8] shrink-0">
                      {lastMsg?.time || '방금'}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#4F46E5] truncate">
                    {thread.listingTitle}
                  </p>
                  <p className="text-xs text-[#64748B] truncate mt-0.5">
                    {lastMsg?.text}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Active Chat Room */}
      <div className="flex-1 flex flex-col min-w-0 pb-36 lg:pb-0">
        {/* Chat Room Header */}
        <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-[#EAEEF6]">
          <div className="px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={onBack}
                aria-label="뒤로 가기"
                className="lg:hidden h-10 w-10 shrink-0 rounded-full bg-[#F4F6FB] hover:bg-[#E9EDF7] text-[#111827] flex items-center justify-center"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h1 className="text-[15px] font-extrabold text-[#111827] truncate">
                    {activeThread.partnerName} · {activeThread.partnerDept}
                  </h1>
                  <BadgeCheck className="h-4 w-4 text-[#4F46E5] fill-[#EEF0FF] shrink-0" />
                </div>
                <p className="text-xs font-bold text-[#4F46E5] tabular-nums">
                  매너학점 {activeThread.partnerGpa.toFixed(1)} / 4.5
                </p>
              </div>
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-label="채팅방 메뉴"
                className="h-10 w-10 rounded-full hover:bg-[#F4F6FB] text-[#475569] flex items-center justify-center"
              >
                <MoreVertical className="h-5 w-5" />
              </button>
              {menuOpen && (
                <div className="absolute right-0 top-11 w-48 rounded-2xl bg-white border border-[#E4E9F4] shadow-lg p-1.5 z-30">
                  {threads.length > 1 && (
                    <div className="lg:hidden border-b border-[#F1F4FA] pb-1 mb-1">
                      <p className="px-2.5 py-1 text-[10px] font-bold text-[#94A3B8]">
                        다른 채팅방 전환
                      </p>
                      {threads.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            onSelectThread(t.id);
                            setMenuOpen(false);
                          }}
                          className={`w-full text-left px-2.5 py-2 rounded-xl text-xs font-semibold truncate ${
                            t.id === activeThread.id
                              ? 'bg-[#EEF0FF] text-[#4F46E5]'
                              : 'text-[#334155] hover:bg-[#F5F7FC]'
                          }`}
                        >
                          {t.partnerName} · {t.listingTitle}
                        </button>
                      ))}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setEditingMeetup(true);
                      setMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-[#334155] hover:bg-[#F5F7FC]"
                  >
                    공강 약속 다시 선택하기
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Listing Summary Bar */}
          <div className="px-4 sm:px-6 py-2.5 bg-white border-t border-[#F1F4FA] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <ProductThumbnail
                imageUrl={activeThread.listingImageUrl}
                title={activeThread.listingTitle}
                category={activeThread.listingCategory}
                size="sm"
                className="h-11 w-11 shrink-0 rounded-xl border border-[#EAEEF6]"
              />
              <div className="min-w-0">
                <p className="text-[13px] font-extrabold text-[#111827] truncate">
                  {activeThread.listingTitle}
                </p>
                <p className="text-xs font-bold text-[#4F46E5] tabular-nums">
                  {formatKrw(activeThread.listingPrice)} · {activeThread.statusText}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setEditingMeetup((v) => !v)}
              className="min-h-[36px] shrink-0 rounded-full border border-[#DCE2F0] bg-white hover:bg-[#F8FAFD] px-3.5 text-xs font-bold text-[#1E293B] transition-colors whitespace-nowrap"
            >
              약속 수정
            </button>
          </div>
        </header>

        {/* Messages & Timetable Matching Feed */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-4 max-w-3xl w-full mx-auto">
          <div className="flex justify-center">
            <span className="rounded-full bg-white border border-[#E4E9F4] px-3.5 py-1 text-[11px] font-bold text-[#64748B]">
              오늘 (화)
            </span>
          </div>

          {/* Chat Bubbles */}
          {activeThread.messages.map((msg) => {
            if (msg.sender === 'system') {
              return (
                <div
                  key={msg.id}
                  className="mx-auto max-w-md rounded-2xl bg-[#EEF0FF] border border-[#D4DBFA] px-4 py-3 text-center space-y-1"
                >
                  <p className="text-xs font-extrabold text-[#3730A3] flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#4F46E5]" />
                    <span>공강 직거래 약속이 확정되었어요!</span>
                  </p>
                  <p className="text-xs font-medium text-[#475569]">{msg.text}</p>
                </div>
              );
            }

            if (msg.sender === 'other') {
              return (
                <div key={msg.id} className="flex items-end gap-2.5">
                  <StudentAvatar name={activeThread.partnerName} size="sm" />
                  <div className="max-w-[75%] rounded-2xl rounded-tl-md bg-white border border-[#E4E9F4] px-4 py-3 text-[14px] leading-relaxed text-[#111827] shadow-xs">
                    {msg.text}
                  </div>
                  <span className="text-[11px] text-[#94A3B8] tabular-nums shrink-0">
                    {msg.time}
                  </span>
                </div>
              );
            }

            return (
              <div key={msg.id} className="flex items-end justify-end gap-2">
                <span className="text-[11px] text-[#94A3B8] tabular-nums shrink-0">
                  {msg.time}
                </span>
                <div className="max-w-[75%] rounded-2xl rounded-tr-md bg-[#4F46E5] px-4 py-3 text-[14px] leading-relaxed text-white shadow-sm shadow-[#4F46E5]/20">
                  {msg.text}
                </div>
              </div>
            );
          })}

          {/* Overlapping Free-Period Matching Interactive Card */}
          {editingMeetup && (
            <section className="rounded-2xl bg-white border-2 border-[#4F46E5] p-5 shadow-md shadow-[#4F46E5]/10 space-y-4">
              <div className="space-y-1">
                <h2 className="flex items-center gap-2 text-[15px] font-extrabold text-[#111827]">
                  <Calendar className="h-4.5 w-4.5 text-[#4F46E5]" />
                  <span>두 학우의 겹치는 공강 시간을 찾았어요!</span>
                </h2>
                <p className="text-xs font-semibold text-[#64748B]">
                  추천 공강 슬롯 선택
                </p>
              </div>

              <div className="space-y-2.5">
                {timetableSlots.slice(0, 2).map((slot) => {
                  const selected = selectedSlotId === slot.id;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => setSelectedSlotId(slot.id)}
                      className={`w-full min-h-[48px] rounded-xl px-4 py-3 text-sm font-bold flex items-center justify-between transition-all ${
                        selected
                          ? 'bg-[#4F46E5] text-white shadow-sm shadow-[#4F46E5]/25'
                          : 'bg-[#F4F6FA] text-[#475569] hover:bg-[#EBF0FA]'
                      }`}
                    >
                      <span className="tabular-nums">{slot.label}</span>
                      {selected && <CheckCircle2 className="h-4.5 w-4.5 text-white" />}
                    </button>
                  );
                })}
              </div>

              {/* Safe Zone Location Line */}
              <div className="flex items-center gap-2 text-xs font-bold text-[#1E293B]">
                <MapPin className="h-4 w-4 text-[#4F46E5] shrink-0" />
                <span>{zoneInfo.spotDetail}</span>
              </div>

              {/* Push & No-Show Policy Strip */}
              <div className="rounded-xl bg-[#FFF4F0] border border-[#FFE1D6] px-3.5 py-2.5 flex items-center gap-2 text-xs font-bold text-[#B83B17]">
                <Bell className="h-4 w-4 shrink-0 text-[#FF5A2C]" />
                <span>약속 30분 전 푸시 알림 · 노쇼 시 매너학점 0.3점 차감</span>
              </div>

              <button
                type="button"
                onClick={handleConfirm}
                className="w-full min-h-[50px] rounded-xl bg-[#FF5A2C] hover:bg-[#E84A1E] active:scale-[0.99] text-white font-extrabold text-sm shadow-md shadow-[#FF5A2C]/25 transition-all"
              >
                이 시간·장소로 약속 확정하기
              </button>
            </section>
          )}

          <div ref={feedEndRef} />
        </div>

        {/* Message Input Composer */}
        <div className="fixed bottom-[64px] lg:static left-0 right-0 z-20 bg-white border-t border-[#EAEEF6] px-4 sm:px-6 py-3">
          <div className="max-w-3xl mx-auto space-y-2">
            {quickOpen && (
              <div className="flex flex-wrap gap-1.5 pb-1">
                {quickReplies.map((tpl) => (
                  <button
                    key={tpl}
                    type="button"
                    onClick={() => {
                      onSendMessage(activeThread.id, tpl);
                      setQuickOpen(false);
                    }}
                    className="rounded-full bg-[#EEF0FF] hover:bg-[#E0E5FF] px-3 py-1.5 text-xs font-semibold text-[#4338CA] transition-colors"
                  >
                    {tpl}
                  </button>
                ))}
              </div>
            )}

            <form onSubmit={handleSend} className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setQuickOpen((v) => !v)}
                aria-label="빠른 메시지 열기"
                className="h-11 w-11 shrink-0 rounded-full bg-[#EEF0FF] hover:bg-[#E1E5FF] text-[#4F46E5] flex items-center justify-center transition-colors"
              >
                <Plus
                  className={`h-5 w-5 transition-transform ${
                    quickOpen ? 'rotate-45' : ''
                  }`}
                />
              </button>
              <input
                type="text"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="메시지를 입력하세요"
                className="flex-1 min-h-[44px] rounded-full border border-[#DCE2F0] bg-[#F8FAFD] px-4 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:bg-white focus:border-[#4F46E5] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="메시지 전송"
                className="h-11 w-11 shrink-0 rounded-full bg-[#4F46E5] hover:bg-[#4338CA] text-white flex items-center justify-center shadow-sm shadow-[#4F46E5]/25 transition-colors"
              >
                <Send className="h-4.5 w-4.5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
