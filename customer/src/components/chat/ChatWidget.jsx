import { useEffect, useRef, useState } from 'react';
import { Bot, MessageCircle, X } from 'lucide-react';
import { sendChatMessage } from '../../services/chatApi.js';
import ChatComposer from './ChatComposer.jsx';
import ChatMessage from './ChatMessage.jsx';

const welcomeMessage = {
  role: 'assistant',
  content: 'Halo! Ada yang bisa Jajan Times bantu? Tanyakan apa saja tentang jajanan kami.',
};

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([welcomeMessage]);
  const [history, setHistory] = useState([]);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending, error]);

  async function handleSubmit(event) {
    event.preventDefault();
    const query = input.trim();
    if (!query || isSending) return;

    setInput('');
    setError('');
    setIsSending(true);
    setMessages((currentMessages) => [...currentMessages, { role: 'user', content: query }]);

    try {
      const result = await sendChatMessage(query, history);
      setHistory(result.history);
      setMessages((currentMessages) => [
        ...currentMessages,
        { role: 'assistant', content: result.response },
      ]);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Terjadi kesalahan saat menghubungi chatbot. Silakan coba lagi.',
      );
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-4 z-[60] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {isOpen && (
        <section
          id="jajan-times-chat"
          aria-label="Chat dengan Jajan Times"
          className="flex h-[min(34rem,calc(100dvh-7rem))] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-[#eadbc7] bg-[#fffdf9] shadow-2xl shadow-[#542d1d]/20"
        >
          <header className="flex items-center justify-between bg-[#8f211f] px-4 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-white/15">
                <Bot aria-hidden="true" size={21} />
              </span>
              <div>
                <h2 className="text-sm font-bold">Jajan Times</h2>
                <p className="mt-0.5 text-xs text-white/80">Asisten pelanggan</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Tutup chat"
              className="flex size-9 items-center justify-center rounded-full text-white/90 transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X aria-hidden="true" size={19} />
            </button>
          </header>

          <div
            className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4"
            aria-live="polite"
            aria-relevant="additions text"
          >
            {messages.map((message, index) => (
              <ChatMessage key={`${message.role}-${index}`} message={message} />
            ))}
            {isSending && (
              <div className="flex items-end gap-2" aria-label="Asisten sedang mengetik">
                <span className="flex size-8 items-center justify-center rounded-full bg-[#f7ead6] text-[#8f211f]">
                  <Bot aria-hidden="true" size={17} />
                </span>
                <p className="rounded-2xl rounded-bl-md bg-[#f6f1e9] px-3.5 py-2.5 text-sm text-[#765b4b]">
                  Sedang mengetik...
                </p>
              </div>
            )}
            {error && (
              <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-xs leading-5 text-red-800">
                {error}
              </p>
            )}
            <div ref={messagesEndRef} />
          </div>

          <ChatComposer
            value={input}
            onChange={setInput}
            onSubmit={handleSubmit}
            isSending={isSending}
          />
        </section>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? 'Tutup chat Jajan Times' : 'Buka chat Jajan Times'}
        aria-expanded={isOpen}
        aria-controls={isOpen ? 'jajan-times-chat' : undefined}
        className="relative flex size-14 items-center justify-center rounded-full bg-[#b32624] text-white shadow-lg shadow-[#7b211d]/30 transition hover:-translate-y-0.5 hover:bg-[#8f211f] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#d9a62e]/50 sm:size-16"
      >
        {isOpen ? (
          <X aria-hidden="true" size={25} />
        ) : (
          <>
            <MessageCircle aria-hidden="true" size={26} />
            <span className="absolute -right-0.5 -top-0.5 size-3.5 rounded-full border-2 border-[#fffaf2] bg-[#d9a62e]" />
          </>
        )}
      </button>
    </div>
  );
}
