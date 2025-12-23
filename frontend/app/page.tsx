import ChatWidget from "./components/ChatWidget";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar"; 

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <Navbar />
      <Hero />

      {/* Chatbot */}
      <ChatWidget />
    </main>
  );
}
