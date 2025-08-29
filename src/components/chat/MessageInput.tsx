
'use client';

import { generateMessageSuggestions } from '@/ai/flows/generate-message-suggestions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, SendHorizonal, ArrowUp } from 'lucide-react';
import { FC, useEffect, useState, useRef } from 'react';

interface MessageInputProps {
  onSendMessage: (text: string) => void;
  isSending: boolean;
}

export const MessageInput: FC<MessageInputProps> = ({ onSendMessage, isSending }) => {
  const [input, setInput] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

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
    onSendMessage(suggestion);
    setInput('');
    setSuggestions([]);
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [input]);

  return (
    <div className="flex flex-col gap-3">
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
              className="bg-input/50"
            >
              {s}
            </Button>
          ))}
        </div>
      )}
      <div className="relative flex items-end">
        <Textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message Chatter..."
          className="pr-12 min-h-[48px] max-h-48 resize-none rounded-2xl border-2 border-input bg-input p-3"
          rows={1}
          disabled={isSending}
        />
        <Button
          onClick={handleSend}
          disabled={!input.trim() || isSending}
          size="icon"
          className="absolute right-2 bottom-2 h-8 w-8 bg-foreground hover:bg-foreground/90 rounded-lg"
        >
          {isSending ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowUp className="h-4 w-4" />}
          <span className="sr-only">Send</span>
        </Button>
      </div>
    </div>
  );
};
