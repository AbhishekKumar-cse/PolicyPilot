import { Header } from "@/components/header";
import { ChatInterface } from "./components/chat-interface";

export default function RecommendationsPage() {
  return (
    <div className="flex h-screen w-full flex-col">
      <Header title="Personalized Recommendations" />
      <main className="flex flex-1 flex-col">
        <ChatInterface />
      </main>
    </div>
  );
}
