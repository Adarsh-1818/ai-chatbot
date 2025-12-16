import { useState } from "react";

export default function ChatInput({ onSend }) {
  const [text, setText] = useState("");

  const submit = () => {
    if (!text) return;
    onSend(text);
    setText("");
  };

  return (
    <div className="flex gap-2">
      <input
        className="flex-1 px-4 py-2 rounded-xl bg-zinc-800 border border-zinc-600 focus:outline-none focus:ring-2 focus:ring-primary text-white"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Type your message..."
        onKeyDown={e => e.key === "Enter" && submit()}
      />
      <button
        className="px-5 py-2 bg-primary rounded-xl hover:bg-indigo-600 transition-colors font-semibold"
        onClick={submit}
      >
        Send
      </button>
    </div>
  );
}
