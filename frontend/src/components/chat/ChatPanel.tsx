import React, { useState, useEffect, useRef } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send, X, Heart, Smile, Hand, Sparkles, MessageSquare } from 'lucide-react';
import type { Message } from '@/types/chat';
import { cn } from '@/lib/utils';

interface ChatPanelProps {
  messages: Message[];
  onSendMessage: (text: string, action?: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const ChatPanel: React.FC<ChatPanelProps> = ({
  messages,
  onSendMessage,
  isOpen,
  onClose,
}) => {
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  // Action buttons with emojis
  const actions = [
    { id: 'love', emoji: '❤️', label: 'Love', icon: Heart },
    { id: 'kiss', emoji: '💋', label: 'Kiss', icon: Sparkles },
    { id: 'hug', emoji: '🤗', label: 'Hug', icon: Smile },
    { id: 'wave', emoji: '👋', label: 'Wave', icon: Hand },
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSendMessage(inputValue);
      setInputValue('');
    }
  };

  const handleActionClick = (action: typeof actions[0]) => {
    onSendMessage(`${action.emoji} ${action.label}`, action.id);
  };

  if (!isOpen) return null;

  return (
    <div className={cn(
      "fixed inset-y-0 right-0 w-full md:w-96 glass-dark z-50 flex flex-col border-l border-primary/30 transition-transform duration-300 transform translate-x-0 shadow-[0_0_48px_0_rgba(33,150,243,0.2)]",
      !isOpen && "translate-x-full"
    )}>
      <div className="p-5 border-b border-primary/30 flex items-center justify-between bg-card/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-primary" />
          </div>
          <h3 className="text-foreground font-bold text-lg">Live Chat</h3>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose} className="text-muted-foreground hover:text-foreground hover:bg-primary/10 rounded-xl">
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Quick Actions */}
      <div className="p-4 border-b border-primary/20 flex gap-2 flex-wrap bg-card/30">
        {actions.map((action) => (
          <Button
            key={action.id}
            variant="secondary"
            size="sm"
            onClick={() => handleActionClick(action)}
            className="gap-1.5 text-xs bg-primary/10 hover:bg-primary/20 border border-primary/30 rounded-xl font-semibold transition-all hover:scale-105"
          >
            <span className="text-base">{action.emoji}</span>
            <span>{action.label}</span>
          </Button>
        ))}
      </div>

      <ScrollArea className="flex-1 p-5" ref={scrollRef}>
        <div className="space-y-4">
          {messages.length === 0 && (
            <div className="text-center mt-16 space-y-3">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
                <MessageSquare className="w-8 h-8 text-primary" />
              </div>
              <p className="text-muted-foreground text-sm font-medium">
                Say hello to your new friend!
              </p>
            </div>
          )}
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex flex-col max-w-[85%] animate-in fade-in slide-in-from-bottom-2 duration-300",
                msg.sender === 'me' ? "ml-auto items-end" : "items-start"
              )}
            >
              {/* Show sender name and gender for remote messages */}
              {msg.sender !== 'me' && msg.senderName && (
                <span className="text-xs text-muted-foreground mb-1.5 flex items-center gap-1.5 font-medium">
                  <span>{msg.senderGender === 'male' ? '👨' : '👩'}</span>
                  <span>{msg.senderName}</span>
                </span>
              )}
              <div
                className={cn(
                  "px-4 py-3 rounded-2xl text-sm font-medium shadow-lg transition-all hover:scale-[1.02]",
                  msg.action ? "text-3xl py-4" : "",
                  msg.sender === 'me'
                    ? "bg-primary text-primary-foreground rounded-tr-md"
                    : "bg-card text-foreground rounded-tl-md border border-primary/20"
                )}
              >
                {msg.text}
              </div>
              <span className="text-[10px] text-muted-foreground mt-1.5 font-medium">
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          ))}
        </div>
      </ScrollArea>

      <form onSubmit={handleSubmit} className="p-5 border-t border-primary/30 flex gap-3 bg-card/50">
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type a message..."
          className="bg-card/50 border-primary/30 text-foreground placeholder:text-muted-foreground rounded-xl font-medium focus:ring-2 focus:ring-primary/50"
        />
        <Button 
          type="submit" 
          size="icon" 
          disabled={!inputValue.trim()}
          className="rounded-xl w-12 h-12 shadow-lg transition-all hover:scale-105"
        >
          <Send className="w-5 h-5" />
        </Button>
      </form>
    </div>
  );
};

export default ChatPanel;
