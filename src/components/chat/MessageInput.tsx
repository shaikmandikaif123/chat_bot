
'use client';

import { generateMessageSuggestions } from '@/ai/flows/generate-message-suggestions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, SendHorizonal } from 'lucide-react';
import { FC, useEffect, useState } from 'react';

interface MessageInputProps {
  onSendMessage: (text: string) => void;
  isSending: boolean;
}

export const MessageInput: FC<MessageInputProps> = ({ onSendMessage, isSending }) => {
  const [input, setInput] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);

  useEffect(() => {
    if (input.trim().length > 3) {
      const handler = setTimeout(async () => {
        setIsLoadingSuggestions(true);
        try {
          const result = await generateMessageSuggestions({ currentInput: input });
          setSuggestions(result.suggestions || []);
        } catch (error) {
          console.error("Failed to get suggestions:", error);
          setSuggestions([]);
        } finally {
          setIsLoadingSuggestions(false);
        }
      }, 500);

      return () => clearTimeout(handler);
    } else {
      setSuggestions([]);
    }
  }, [input]);

  const handleSend = () => {
    if (input.trim()) {
      onSendMessage(input.trim());
      setInput('');
      setSuggestions([]);
    }
  };
  
  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };
  
  const handleSuggestionClick = (suggestion: string) => {
    setInput(prev => (prev.endsWith(' ') ? prev + suggestion : `${prev} ${suggestion}`));
  };

  return (
    <div className="flex flex-col gap-2">
       {(isLoadingSuggestions || suggestions.length > 0) && (
        <div className="flex flex-wrap items-center gap-2 min-h-[32px]">
          {isLoadingSuggestions && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Thinking...</span>
            </div>
          )}
          {!isLoadingSuggestions && suggestions.map((s, i) => (
            <Button
              key={i}
              variant="outline"
              size="sm"
              onClick={() => handleSuggestionClick(s)}
              className="bg-background/50 backdrop-blur-sm"
            >
              {s}
            </Button>
          ))}
        </div>
      )}
      <div className="relative">
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          className="pr-20 min-h-[40px] resize-none"
          rows={1}
          disabled={isSending}
        />
        <Button
          onClick={handleSend}
          disabled={!input.trim() || isSending}
          size="icon"
          className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-12 bg-accent hover:bg-accent/90"
        >
          {isSending ? <Loader2 className="h-4 w-4 animate-spin" /> : <SendHorizonal className="h-4 w-4" />}
          <span className="sr-only">Send</span>
        </Button>
      </div>
    </div>
  );
};
