import { Bot, UserRound } from 'lucide-react';

export default function ChatMessage({ message }) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#f7ead6] text-[#8f211f]">
          <Bot aria-hidden="true" size={17} />
        </span>
      )}
      <p
        className={`max-w-[82%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-sm leading-5 ${
          isUser
            ? 'rounded-br-md bg-[#b32624] text-white'
            : 'rounded-bl-md bg-[#f6f1e9] text-[#4c392d]'
        }`}
      >
        {message.content}
      </p>
      {isUser && (
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#f7ead6] text-[#8f211f]">
          <UserRound aria-hidden="true" size={17} />
        </span>
      )}
    </div>
  );
}
