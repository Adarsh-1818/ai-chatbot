export default function MessageBubble({ role, text }) {
  return (
    <div
      className={`p-3 rounded-xl max-w-[75%] break-words ${
        role === "user"
          ? "bg-primary ml-auto text-white shadow-md"
          : "bg-zinc-700 text-white shadow-inner"
      }`}
    >
      {text}
    </div>
  );
}
