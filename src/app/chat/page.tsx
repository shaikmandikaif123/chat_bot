
'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageBubble, type Message } from '@/components/chat/MessageBubble';
import { MessageInput } from '@/components/chat/MessageInput';
import { cn } from "@/lib/utils";
import { format } from 'date-fns';
import { useEffect, useRef, useState } from 'react';

const initialMessagesData: Omit<Message, 'timestamp' | 'id'>[] = [
  {
    text: "Hey Alex! Just wanted to check in. How's the project coming along?",
    sender: 'other',
    avatar: 'https://picsum.photos/id/1027/100/100',
    name: 'Jane Smith',
  },
  {
    text: "Hey Jane! It's going well. Just wrapping up the UI for the chat window. The new color scheme looks great.",
    sender: 'me',
    avatar: 'https://picsum.photos/id/433/100/100',
    name: 'Alex Doe',
  },
  {
    text: "Awesome! Can't wait to see it. Let me know if you need another pair of eyes on it.",
    sender: 'other',
    avatar: 'https://picsum.photos/id/1027/100/100',
    name: 'Jane Smith',
  },
  {
    text: "Sounds good. I'll send it over in a bit. I'm having some trouble with the responsive layout on smaller screens. Any ideas?",
    sender: 'me',
    avatar: 'https://picsum.photos/id/433/100/100',
    name: 'Alex Doe',
  },
  {
    text: 'For sure. Maybe we can hop on a quick call to debug it together. I\'m free in about 30 minutes.',
    sender: 'other',
    avatar: 'https://picsum.photos/id/1027/100/100',
    name: 'Jane Smith',
  },
  {
    text: 'Perfect, that works for me. Speak to you then!',
    sender: 'me',
    avatar: 'https://picsum.photos/id/433/100/100',
    name: 'Alex Doe',
  },
  {
    text: 'Great! By the way, have you seen the latest designs for the dashboard?',
    sender: 'other',
    avatar: 'https://picsum.photos/id/1027/100/100',
    name: 'Jane Smith',
  },
  {
    text: 'Not yet, send them over! I\'m excited to see what you\'ve come up with.',
    sender: 'me',
    avatar: 'https://picsum.photos/id/433/100/100',
    name: 'Alex Doe',
  },
  {
    text: 'Just sent them. Let me know what you think. I tried to incorporate the new branding.',
    sender: 'other',
    avatar: 'https://picsum.photos/id/1027/100/100',
    name: 'Jane Smith',
  },
  {
    text: 'Wow, these look amazing! The data visualizations are so much clearer now. Great job!',
    sender: 'me',
    avatar: 'https://picsum.photos/id/433/100/100',
    name: 'Alex Doe',
  },
  {
    text: 'Thanks! I\'m glad you like them. I was a bit worried about the color contrast.',
    sender: 'other',
    avatar: 'https://picsum.photos/id/1027/100/100',
    name: 'Jane Smith',
  },
  {
    text: 'The contrast is perfect. It\'s very accessible. I\'ll start implementing this tomorrow morning.',
    sender: 'me',
    avatar: 'https://picsum.photos/id/433/100/100',
    name: 'Alex Doe',
  },
];

const UserStatus = () => (
  <div className="flex items-center gap-3">
    <Avatar>
      <AvatarImage src="https://picsum.photos/id/433/100/100" alt="Alex Doe" data-ai-hint="profile" />
      <AvatarFallback>AD</AvatarFallback>
    </Avatar>
    <div>
      <p className="font-semibold text-foreground">Alex Doe</p>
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
    const now = new Date();
    const loadedMessages = initialMessagesData.map((message, index) => ({
      ...message,
      id: String(index + 1),
      timestamp: format(new Date(now.getTime() - (initialMessagesData.length - index) * 60000), 'p')
    }));
    setMessages(loadedMessages);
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
  
  const handleSendMessage = (text: string) => {
    setIsSending(true);
    const newMessage: Message = {
      id: String(Date.now()),
      text,
      sender: 'me',
      avatar: 'https://picsum.photos/id/433/100/100',
      name: 'Alex Doe',
      timestamp: format(new Date(), 'p'),
    };
    
    // Simulate API call
    setTimeout(() => {
      setMessages(prev => [...prev, newMessage]);
      setIsSending(false);
      
      // Auto-scroll after state update
      setTimeout(scrollToBottom, 0);
    }, 500);
  };
  
  return (
    <div className="flex h-screen w-full flex-col bg-background">
      <header className="flex h-20 items-center justify-between border-b px-4 md:px-6 shrink-0 bg-card">
        <h1 className="font-headline text-2xl font-bold text-primary">Chatterbox</h1>
        <UserStatus />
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
