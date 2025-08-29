
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageBubble, type Message } from '@/components/chat/MessageBubble';
import { MessageInput } from '@/components/chat/MessageInput';
import { cn } from "@/lib/utils";
import { format } from 'date-fns';
import { useEffect, useRef, useState } from 'react';
import { generateBotResponse } from "@/ai/flows/generate-bot-response";

const BotStatus = () => (
  <div className="flex items-center gap-3">
    <Avatar>
      <AvatarImage src="https://picsum.photos/id/1/100/100" alt="Chatter" data-ai-hint="avatar robot" />
      <AvatarFallback>C</AvatarFallback>
    </Avatar>
    <div>
      <p className="font-semibold text-foreground">Chatter</p>
      <div className="flex items-center gap-1.5">
        <span className="relative flex h-2.5 w-2.5">
          <span className={cn(
            "absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75",
            "animate-ping"
          )}></span>
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500"></span>
        </span>
        <p className="text-xs text-muted-foreground">Online</p>
      </div>
    </div>
  </div>
);

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isSending, setIsSending] = useState(false);
  const scrollViewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([
      {
        id: '1',
        text: "Hello! I'm Chatter, your friendly chatbot assistant. How can I help you today?",
        sender: 'other',
        avatar: 'https://picsum.photos/id/1/100/100',
        name: 'Chatter',
        timestamp: format(new Date(), 'p')
      }
    ]);
  }, []);

  const scrollToBottom = () => {
    if (scrollViewportRef.current) {
      scrollViewportRef.current.scrollTop = scrollViewportRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    if (messages.length > 0) {
      scrollToBottom();
    }
  }, [messages]);
  
  const handleSendMessage = async (text: string) => {
    setIsSending(true);
    const newMessage: Message = {
      id: String(Date.now()),
      text,
      sender: 'me',
      avatar: 'https://picsum.photos/id/433/100/100',
      name: 'You',
      timestamp: format(new Date(), 'p'),
    };

    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);

    // Auto-scroll after state update
    setTimeout(scrollToBottom, 0);

    const history = updatedMessages.map(m => ({
      role: m.sender === 'me' ? 'user' as const : 'model' as const,
      content: [{text: m.text}],
    }));

    try {
      const botResponse = await generateBotResponse({ history });

      const botMessage: Message = {
        id: String(Date.now() + 1),
        text: botResponse.response,
        sender: 'other',
        avatar: 'https://picsum.photos/id/1/100/100',
        name: 'Chatter',
        timestamp: format(new Date(), 'p'),
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Error getting bot response:", error);
      const errorMessage: Message = {
        id: String(Date.now() + 1),
        text: "Sorry, I'm having a little trouble thinking right now. Please try again in a moment.",
        sender: 'other',
        avatar: 'https://picsum.photos/id/1/100/100',
        name: 'Chatter',
        timestamp: format(new Date(), 'p'),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsSending(false);
      setTimeout(scrollToBottom, 0);
    }
  };
  
  return (
    <div className="flex h-screen w-full flex-col bg-background">
      <header className="flex h-20 items-center justify-between border-b px-4 md:px-6 shrink-0 bg-card">
        <h1 className="font-headline text-2xl font-bold text-primary">Chatterbox</h1>
        <BotStatus />
      </header>

      <main className="flex-1 overflow-hidden">
        <ScrollArea className="h-full" viewportRef={scrollViewportRef}>
          <div className="p-4 md:p-6 space-y-6">
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
          </div>
        </ScrollArea>
      </main>

      <footer className="border-t p-4 bg-card">
        <div className="max-w-3xl mx-auto">
          <MessageInput onSendMessage={handleSendMessage} isSending={isSending} />
        </div>
      </footer>
    </div>
  );
}
