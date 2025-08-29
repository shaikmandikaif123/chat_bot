
'use client'

import type { FC } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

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
      "flex items-start gap-3 w-full animate-in fade-in-20 slide-in-from-bottom-4 duration-300",
      isMine && "justify-end"
    )}>
      {!isMine && (
        <Avatar className="h-8 w-8">
          <AvatarImage src={message.avatar} alt={message.name} data-ai-hint="avatar person" />
          <AvatarFallback>{avatarInitials}</AvatarFallback>
        </Avatar>
      )}
      <div className={cn(
        "max-w-md rounded-lg p-3 shadow-sm",
        isMine
          ? "bg-primary text-primary-foreground"
          : "bg-card"
      )}>
        {!isMine && <p className="text-xs font-semibold mb-1">{message.name}</p>}
        <p className="text-sm">{message.text}</p>
        <p className={cn(
          "text-xs mt-1",
          isMine ? "text-primary-foreground/70" : "text-muted-foreground/80"
        )}>
          {message.timestamp}
        </p>
      </div>
      {isMine && (
        <Avatar className="h-8 w-8">
          <AvatarImage src={message.avatar} alt={message.name} data-ai-hint="avatar person" />
          <AvatarFallback>{avatarInitials}</AvatarFallback>
        </Avatar>
      )}
    </div>
  );
};
