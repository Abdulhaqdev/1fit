import { MessageCircle } from "lucide-react";

export function ChatFab() {
  return (
    <button
      type="button"
      className="fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-[#3d5afe] text-white shadow-lg shadow-blue-500/30 transition hover:bg-[#2d4bff] hover:shadow-xl"
      aria-label="Chat"
    >
      <MessageCircle className="size-7" strokeWidth={1.75} />
    </button>
  );
}
