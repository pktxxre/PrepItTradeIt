import { useEffect, useRef, useState } from "react";
import type { Meal } from "../types";
import { SmartImage } from "./SmartImage";

interface Msg {
  from: "me" | "them" | "system";
  text: string;
}

export function Chat({ meal, onBack }: { meal: Meal; onBack: () => void }) {
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "system", text: `You matched with ${meal.cook}. Say hi 👋` },
  ]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const replyIdx = useRef(0);
  const logRef = useRef<HTMLDivElement>(null);

  const scroll = () => {
    requestAnimationFrame(() => {
      logRef.current?.scrollTo({
        top: logRef.current.scrollHeight,
        behavior: "smooth",
      });
    });
  };

  // The matched cook replies with their scripted lines, one per message you send.
  const cookReplies = () => {
    if (replyIdx.current >= meal.replies.length) return;
    const line = meal.replies[replyIdx.current++];
    setTyping(true);
    scroll();
    window.setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: "them", text: line }]);
      scroll();
    }, 1100);
  };

  // Kick off with a warm opener shortly after the chat opens.
  useEffect(() => {
    const t = window.setTimeout(cookReplies, 700);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setMsgs((m) => [...m, { from: "me", text }]);
    setDraft("");
    scroll();
    window.setTimeout(cookReplies, 500);
  };

  return (
    <div className="chat">
      <div className="chat-head">
        <button className="back" onClick={onBack} aria-label="Back">
          ‹
        </button>
        <SmartImage
          src={meal.photo}
          emoji={meal.emoji}
          className="chat-avatar"
        />
        <div className="chat-who">
          {meal.cook}
          <small>
            trading: {meal.dish} • {meal.distanceMi} mi
          </small>
        </div>
      </div>

      <div className="chat-log" ref={logRef}>
        {msgs.map((m, i) => (
          <div key={i} className={`bubble ${m.from}`}>
            {m.text}
          </div>
        ))}
        {typing && <div className="typing">{meal.cook} is typing…</div>}
      </div>

      <div className="chat-input">
        <input
          className="input"
          placeholder={`Message ${meal.cook}…`}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
        />
        <button className="btn btn-primary send" onClick={send} aria-label="Send">
          ↑
        </button>
      </div>
    </div>
  );
}
