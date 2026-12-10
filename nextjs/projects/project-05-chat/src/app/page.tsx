import { getMessages } from "@/lib/messages";
import ChatBox from "./chat-box";

export const dynamic = "force-dynamic";

export default function ChatPage() {
  const messages = getMessages();
  return (
    <div className="chat">
      <div className="chat-header">چت تیمی</div>
      <ChatBox initial={messages} />
    </div>
  );
}
