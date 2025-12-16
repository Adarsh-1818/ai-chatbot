import { useChat } from "../hooks/useChat";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";
import TypingIndicator from "./TypingIndicator";

export default function ChatWindow() {
  const { messages, send, loading } = useChat();

  return (
    <div className="w-full max-w-xl h-[600px] flex flex-col bg-secondary rounded-2xl shadow-2xl overflow-hidden border border-zinc-700">
      <div className="bg-zinc-800 p-4 text-xl font-bold text-center border-b border-zinc-700">
        Mini ChatGPT
      </div>

      <div className="flex-1 p-4 overflow-y-auto space-y-3">
        {messages.map((m, i) => (
          <MessageBubble key={i} {...m} />
        ))}
        {loading && <TypingIndicator />}
      </div>

      <div className="p-4 border-t border-zinc-700">
        <ChatInput onSend={send} />
      </div>
    </div>
  );
}
