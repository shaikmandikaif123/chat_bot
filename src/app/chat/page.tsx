
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageBubble, type Message } from '@/components/chat/MessageBubble';
import { MessageInput } from '@/components/chat/MessageInput';
import { cn } from "@/lib/utils";
import { format } from 'date-fns';
import { useEffect, useRef, useState } from 'react';
import { generateBotResponse } from "@/ai/flows/generate-bot-response";
import { Bot } from "lucide-react";

const BotWelcome = () => (
  <div className="flex flex-col items-center justify-center h-full text-center p-8">
    <div className="bg-primary/20 rounded-full p-4 mb-4">
      <Bot className="h-10 w-10 text-primary" />
    </div>
    <h2 className="text-3xl font-bold font-headline mb-2 text-foreground">How can I help you today?</h2>
    <p className="text-muted-foreground max-w-md">
      I am a friendly and helpful chatbot assistant. My name is Chatter.
      Start a conversation and I'll do my best to provide you with useful information.
    </p>
  </div>
);


export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isSending, setIsSending] = useState(false);
  const scrollViewportRef = useRef<HTMLDivElement>(null);
  
  const [initialTimestamp] = useState(new Date());

  useEffect(() => {
    // Set initial message timestamp on client-side to avoid hydration mismatch
    setMessages([
      // No initial message, user will see the welcome screen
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

    let updatedMessages;

    // Add bot's welcome message if this is the first message
    if(messages.length === 0) {
      const botWelcomeMessage: Message = {
        id: '1',
        text: "Hello! I'm Chatter, your friendly chatbot assistant. How can I help you today?",
        sender: 'other',
        avatar: 'https://picsum.photos/id/1/100/100',
        name: 'Chatter',
        timestamp: format(new Date(), 'p')
      };
      updatedMessages = [botWelcomeMessage, newMessage];
    } else {
      updatedMessages = [...messages, newMessage];
    }
    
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
      <main className="flex-1 overflow-hidden relative">
        {messages.length === 0 ? (
          <BotWelcome />
        ) : (
          <ScrollArea className="h-full" viewportRef={scrollViewportRef}>
            <div className="p-4 md:p-6 space-y-6 max-w-3xl mx-auto">
              {messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}
            </div>
          </ScrollArea>
        )}
      </main>

      <footer className="border-t p-4 bg-background">
        <div className="max-w-2xl mx-auto">
          <MessageInput onSendMessage={handleSendMessage} isSending={isSending} />
          <p className="text-xs text-muted-foreground text-center mt-2">
            Chatter can make mistakes. Consider checking important information.
          </p>
        </div>
      </footer>
    </div>
  );
}
