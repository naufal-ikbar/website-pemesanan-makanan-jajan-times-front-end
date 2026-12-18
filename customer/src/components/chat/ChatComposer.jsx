import { LoaderCircle, Send } from 'lucide-react';

export default function ChatComposer({ value, onChange, onSubmit, isSending }) {
  return (
    <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-[#eee2d2] p-3">
      <label className="sr-only" htmlFor="chat-message">
        Tulis pesan
      </label>
      <input
        id="chat-message"
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Tulis pertanyaan Anda..."
        autoComplete="off"
        disabled={isSending}
        className="min-w-0 flex-1 rounded-full border border-[#e8daca] bg-[#fffdf9] px-4 py-2.5 text-sm text-[#3d2116] outline-none transition placeholder:text-[#9b8979] focus:border-[#b32624] focus:ring-2 focus:ring-[#b32624]/15 disabled:opacity-60"
      />
      <button
        type="submit"
        aria-label="Kirim pesan"
        disabled={isSending || !value.trim()}
        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#b32624] text-white transition hover:bg-[#8f211f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9a62e] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSending ? (
          <LoaderCircle aria-hidden="true" className="animate-spin" size={18} />
        ) : (
          <Send aria-hidden="true" size={17} />
        )}
      </button>
    </form>
  );
}
