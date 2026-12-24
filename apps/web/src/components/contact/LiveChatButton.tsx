"use client";

export function LiveChatButton() {
  const handleOpenChat = () => {
    const chatBubble = document.querySelector('[aria-label="Open AI chat"], [aria-label="Open chat"]') as HTMLButtonElement | null;
    if (chatBubble) {
      chatBubble.click();
    }
  };

  return (
    <button
      onClick={handleOpenChat}
      type="button"
      className="group flex w-full items-center gap-3.5 rounded-2xl border border-(--c-line)/[0.08] bg-(--c-surface) px-3.5 py-3.5 text-left transition-colors hover:border-[#ff6b00]/35"
    >
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-(--c-tint) text-[#ff6b00] transition-colors group-hover:bg-[#ff6b00] group-hover:text-white">
        <span className="material-symbols-outlined !text-[20px]">support_agent</span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold text-(--c-ink)">Live chat</span>
        <span className="mt-0.5 block text-[13px] text-(--c-ink-6)">Ask the assistant instantly</span>
      </span>
      <span className="material-symbols-outlined !text-[18px] text-(--c-ink-8) transition-transform group-hover:translate-x-0.5 group-hover:text-[#ff6b00]">
        arrow_forward
      </span>
    </button>
  );
}
