import Sidebar from "@/components/sidebar/Sidebar";
import ChatWindow from "@/components/chat/ChatWindow";

export default function Home() {
  return (
    <main className="flex h-screen bg-[#09090B]">
      <Sidebar />
      <ChatWindow />
    </main>
  );
}