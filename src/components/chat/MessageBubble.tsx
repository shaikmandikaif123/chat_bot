
'use client'

import type { FC } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { Bot, User } from 'lucide-react';

export type Message = {
  id: string;
  text: string;
  sender: 'me' | 'other';
  avatar: string;
  name: string;
  timestamp: string;
};

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: FC<MessageBubbleProps> = ({ message }) => {
  const isMine = message.sender === 'me';
  const avatarInitials = message.name.split(' ').map(n => n[0]).join('').substring(0, 2);

  return (
    <div className={cn(
      "flex items-start gap-4 w-full animate-in fade-in-20 slide-in-from-bottom-4 duration-300"
    )}>
      <Avatar className="h-8 w-8 bg-card p-1.5">
        {isMine ? (
          <User className="text-foreground" />
        ) : (
          <Bot className="text-foreground" />
        )}
      </Avatar>
      
      <div className={cn(
        "flex-1 space-y-1"
      )}>
        <p className="font-bold text-sm">{isMine ? "You" : "Chatter"}</p>
        <div className={cn(
          "max-w-full rounded-lg p-0",
          isMine ? "" : "bg-card"
        )}>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
        </div>
      </div>
    </div>
  );
};
