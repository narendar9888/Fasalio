// frontend/src/Library/MessagesWorkspace.jsx
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare,
  Send,
  Sparkles,
  Search,
  ExternalLink,
  ShieldCheck,
  CheckCheck,
  ArrowLeft,
  X,
  Scale,
  Package
} from 'lucide-react';
import { useFarmStore } from '../store/useFarmStore';
import { formatINR } from '../utils/formatters';
import { UserAvatar } from './UserAvatar';

export const MessagesWorkspace = ({
  role = 'farmer',
  title,
  subtitle,
  actionLabel,
  actionLink,
  secondaryActionLabel,
  secondaryActionLink,
  searchPlaceholder,
  inputPlaceholder,
  presets = []
}) => {
  const { conversations, sendMessage, markConversationRead, currentUser } = useFarmStore();

  const [activeConvId, setActiveConvId] = useState(conversations[0]?.id || null);
  const [mobileShowThread, setMobileShowThread] = useState(false);
  const [inputText, setInputText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef(null);

  const normalizeConv = (conv) => {
    const partnerName =
      conv.partnerName ||
      (role === 'farmer' ? conv.buyerName : conv.farmerName) ||
      conv.buyerName ||
      conv.farmerName ||
      'Verified Trade Partner';

    const partnerCompany =
      conv.partnerCompany ||
      (role === 'farmer' ? 'Commercial Buyer' : 'Verified Grower');

    const cropName = conv.cropName || conv.productName || 'Farm Produce Lot';
    return {
      ...conv,
      displayPartnerName: partnerName,
      displayPartnerCompany: partnerCompany,
      displayCropName: cropName
    };
  };

  const normalizedConversations = useMemo(
    () => (conversations || []).map(normalizeConv),
    [conversations, role]
  );

  const filteredConversations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return normalizedConversations;
    return normalizedConversations.filter(
      (c) =>
        c.displayPartnerName.toLowerCase().includes(q) ||
        c.displayPartnerCompany.toLowerCase().includes(q) ||
        c.displayCropName.toLowerCase().includes(q)
    );
  }, [normalizedConversations, searchQuery]);

  const activeConv =
    normalizedConversations.find((c) => c.id === activeConvId) ||
    normalizedConversations[0] ||
    null;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [activeConv?.id, activeConv?.messages?.length]);

  const handleSelectConversation = (convId) => {
    setActiveConvId(convId);
    setMobileShowThread(true);
    markConversationRead?.(convId);
  };

  const handleSend = (e) => {
    e?.preventDefault();
    if (!inputText.trim() || !activeConv) return;
    sendMessage(activeConv.id, inputText.trim());
    setInputText('');
  };

  const totalUnread = normalizedConversations.reduce((sum, c) => sum + (c.unread || 0), 0);

  return (
    <div className="space-y-4">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-heading text-xl sm:text-2xl font-bold text-[#202820] tracking-tight">
              {title}
            </h1>
            {totalUnread > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-[#EAF3E9] text-[#174D36] text-[11px] font-bold">
                {totalUnread} Unread
              </span>
            )}
          </div>
          <p className="text-xs text-[#747D75] mt-0.5">{subtitle}</p>
        </div>

        {actionLink && (
          <Link
            to={actionLink}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#EAF3E9] text-[#174D36] text-xs font-bold border border-[#65A765]/30 hover:bg-[#EAF3E9]/80 transition shadow-2xs shrink-0"
          >
            <Scale className="w-3.5 h-3.5 text-[#174D36]" />
            <span>{actionLabel}</span>
          </Link>
        )}
      </div>

      {/* Main Split Chat Container */}
      <div className="bg-white rounded-2xl border border-[#E7EAE4] shadow-2xs overflow-hidden grid grid-cols-1 md:grid-cols-12 h-[calc(100vh-205px)] min-h-[560px] max-h-[760px]">
        {/* Left Column: Conversations Inbox */}
        <div
          className={`md:col-span-5 lg:col-span-4 border-r border-[#E7EAE4] flex flex-col min-h-0 h-full bg-[#F8F7F0]/60 ${
            mobileShowThread ? 'hidden md:flex' : 'flex'
          }`}
        >
          {/* Inbox Top Bar & Search */}
          <div className="p-3.5 border-b border-[#E7EAE4] bg-white space-y-2.5 shrink-0">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#747D75]">
                Active Trade Threads ({filteredConversations.length})
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#278451] bg-[#EAF3E9] px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#278451]" />
                Connected
              </span>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#747D75] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={searchPlaceholder || 'Search partner or crop...'}
                className="w-full pl-8 pr-8 py-2 rounded-xl border border-[#E7EAE4] text-xs text-[#202820] placeholder:text-[#747D75] focus:outline-none focus:ring-2 focus:ring-[#174D36] bg-[#F8F7F0]/50 focus:bg-white transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Threads List */}
          <div className="flex-1 min-h-0 overflow-y-auto divide-y divide-slate-100">
            {filteredConversations.length === 0 ? (
              <div className="p-8 text-center space-y-2">
                <MessageSquare className="w-8 h-8 text-slate-300 mx-auto" />
                <p className="text-xs font-bold text-slate-600">No matching conversations</p>
                <p className="text-[11px] text-slate-400">
                  Try clearing your search filter to view all active bids.
                </p>
              </div>
            ) : (
              filteredConversations.map((conv) => {
                const isSelected = activeConv?.id === conv.id;
                const lastMsg = conv.messages?.[conv.messages.length - 1];

                return (
                  <button
                    key={conv.id}
                    type="button"
                    onClick={() => handleSelectConversation(conv.id)}
                    className={`w-full p-3.5 text-left transition-all flex items-start gap-3 relative cursor-pointer ${
                      isSelected
                        ? 'bg-[#EAF3E9]/80 border-l-4 border-[#174D36]'
                        : 'hover:bg-white border-l-4 border-transparent'
                    }`}
                  >
                    <UserAvatar name={conv.displayPartnerName} size="md" online />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-xs text-[#202820] truncate">
                          {conv.displayPartnerName}
                        </span>
                        <span className="text-[10px] font-medium text-[#747D75] shrink-0">
                          {conv.lastUpdated || 'Today'}
                        </span>
                      </div>

                      <div className="text-[11px] font-medium text-[#747D75] truncate">
                        {conv.displayPartnerCompany}
                      </div>

                      <div className="mt-1 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#EAF3E9] text-[#174D36] text-[10px] font-semibold truncate max-w-[180px]">
                          <Package className="w-2.5 h-2.5 shrink-0" />
                          <span className="truncate">{conv.displayCropName}</span>
                        </span>

                        {conv.unread > 0 && (
                          <span className="w-4 h-4 rounded-full bg-[#E9B949] text-[#202820] text-[9px] font-bold flex items-center justify-center shrink-0">
                            {conv.unread}
                          </span>
                        )}
                      </div>

                      <p className="text-[11px] text-[#747D75] truncate mt-1.5">
                        {lastMsg ? lastMsg.text : 'Click to open trade thread...'}
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Active Thread */}
        <div
          className={`md:col-span-7 lg:col-span-8 flex flex-col min-h-0 h-full bg-white ${
            mobileShowThread ? 'flex' : 'hidden md:flex'
          }`}
        >
          {activeConv ? (
            <>
              {/* Pinned Thread Header */}
              <div className="px-4 py-3.5 border-b border-slate-200/80 flex items-center justify-between gap-3 bg-white shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    type="button"
                    onClick={() => setMobileShowThread(false)}
                    className="md:hidden p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                    aria-label="Back to threads"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>

                  <UserAvatar name={activeConv.displayPartnerName} size="md" online />

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-heading font-bold text-sm text-[#202820] truncate">
                        {activeConv.displayPartnerName}
                      </h3>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EAF3E9] text-[#174D36] border border-[#65A765]/30">
                        {role === 'farmer' ? 'Verified Buyer' : 'Verified Grower'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-[#747D75] mt-0.5 flex-wrap">
                      <span className="font-semibold text-[#202820] truncate">
                        {activeConv.displayPartnerCompany}
                      </span>
                      <span>•</span>
                      <span className="truncate">
                        Lot: <strong className="text-[#202820]">{activeConv.displayCropName}</strong>
                      </span>
                      <span className="hidden sm:inline">•</span>
                      <span className="hidden sm:inline-flex items-center gap-1 text-[#278451] font-semibold">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Protected Trade
                      </span>
                    </div>
                  </div>
                </div>

                {secondaryActionLink && (
                  <Link
                    to={secondaryActionLink}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E7EAE4] hover:border-[#65A765] hover:bg-[#EAF3E9]/40 text-xs font-semibold text-[#202820] transition shrink-0"
                  >
                    <span>{secondaryActionLabel}</span>
                    <ExternalLink className="w-3 h-3 text-[#747D75]" />
                  </Link>
                )}
              </div>

              {/* Scrollable Messages Stream */}
              <div className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 py-4 space-y-4 bg-[#F8F7F0]/70">
                <AnimatePresence initial={false}>
                  {activeConv.messages.map((msg) => {
                    const isMe = msg.sender === role;
                    const senderLabel = isMe
                      ? `You (${currentUser?.name || msg.senderName})`
                      : msg.senderName || activeConv.displayPartnerName;

                    return (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-2.5"
                      >
                        {/* Embedded Deal Card when present */}
                        {msg.isOfferSnippet && msg.offerSnippet && (
                          <div className="mx-auto max-w-md p-3.5 rounded-2xl bg-white border border-emerald-200/90 shadow-xs space-y-2">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-extrabold text-slate-800 flex items-center gap-1.5">
                                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                                Active Formal Offer
                              </span>
                              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 font-extrabold text-[10px] border border-emerald-200">
                                Escrow Protected
                              </span>
                            </div>
                            <div className="flex items-baseline justify-between pt-1">
                              <div>
                                <span className="text-xl font-black text-slate-900">
                                  {formatINR(msg.offerSnippet.pricePerKg)}
                                </span>
                                <span className="text-xs text-slate-500"> / kg</span>
                              </div>
                              <div className="text-right">
                                <span className="text-xs font-extrabold text-emerald-900 block">
                                  {msg.offerSnippet.quantityKg.toLocaleString('en-IN')} kg Batch
                                </span>
                                <span className="text-[10px] text-slate-500">
                                  Deal Value: {formatINR(msg.offerSnippet.totalINR)}
                                </span>
                              </div>
                            </div>
                            <div className="text-[11px] text-slate-500 flex justify-between items-center pt-1.5 border-t border-slate-100">
                              <span>{msg.offerSnippet.terms}</span>
                              {actionLink && (
                                <Link
                                  to={actionLink}
                                  className="font-extrabold text-emerald-700 hover:text-emerald-900 hover:underline"
                                >
                                  Compare →
                                </Link>
                              )}
                            </div>
                          </div>
                        )}

                        {/* Message Bubble */}
                        <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                          <div className="flex items-center gap-1.5 mb-1 px-1">
                            <span className="text-[10px] font-bold text-slate-500">
                              {senderLabel}
                            </span>
                            <span className="text-[10px] text-slate-400">{msg.timestamp}</span>
                          </div>

                          <div
                            className={`max-w-[82%] sm:max-w-[75%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed shadow-2xs ${
                              isMe
                                ? 'bg-[#174D36] text-white rounded-br-xs font-medium'
                                : 'bg-white text-[#202820] border border-[#E7EAE4] rounded-bl-xs font-medium'
                            }`}
                          >
                            <p>{msg.text}</p>
                            {isMe && (
                              <div className="flex justify-end mt-1">
                                <CheckCheck className="w-3.5 h-3.5 text-[#EAF3E9]" />
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Negotiation Presets (clean hidden scrollbar) */}
              {presets.length > 0 && (
                <div className="px-4 py-2.5 bg-slate-50/80 border-t border-slate-200/70 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
                  <span className="text-[10px] font-black text-slate-400 shrink-0 uppercase tracking-wider">
                    Quick Reply:
                  </span>
                  {presets.map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setInputText(p)}
                      className="px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-700 hover:border-emerald-500 hover:bg-emerald-50/40 hover:text-emerald-900 text-[11px] font-semibold whitespace-nowrap transition shrink-0 shadow-2xs"
                    >
                      {p.length > 42 ? `${p.slice(0, 42)}…` : p}
                    </button>
                  ))}
                </div>
              )}

              {/* Message Composer */}
              <form
                onSubmit={handleSend}
                className="p-3 bg-white border-t border-[#E7EAE4] flex items-center gap-2.5 shrink-0"
              >
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={inputPlaceholder || 'Type your message...'}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-[#E7EAE4] bg-[#F8F7F0]/60 focus:bg-white text-xs font-medium text-[#202820] placeholder:text-[#747D75] focus:outline-none focus:ring-2 focus:ring-[#174D36] transition"
                />
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  type="submit"
                  disabled={!inputText.trim()}
                  className="px-5 py-2.5 rounded-xl bg-[#174D36] hover:bg-[#123d2b] disabled:bg-[#E7EAE4] disabled:text-[#747D75] text-white font-bold text-xs shadow-xs transition-all flex items-center gap-1.5 shrink-0 cursor-pointer disabled:cursor-not-allowed"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </motion.button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-2 text-slate-400">
              <MessageSquare className="w-10 h-10 text-slate-300" />
              <p className="text-sm font-bold text-slate-600">Select a trade conversation</p>
              <p className="text-xs max-w-xs">
                Choose a thread on the left to negotiate pricing, inspect escrow terms, or schedule pickup.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessagesWorkspace;
