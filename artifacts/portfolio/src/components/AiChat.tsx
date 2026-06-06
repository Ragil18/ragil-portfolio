import { useState, useEffect, useRef } from "react";
import { Send, Terminal, Loader2, User } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { Card } from "./ui/card";
import { cn } from "@/lib/utils";
type ChatMessage = { role: "user" | "assistant"; content: string };

export function AiChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "I am Ragil's AI assistant. Ask me anything about his experience, projects, or skills.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage: ChatMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Add empty assistant message to append chunks to
    setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage.content,
          history: messages,
        }),
      });

      if (!response.ok || !response.body) {
        throw new Error("Failed to send message");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let done = false;

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n").filter((line) => line.trim().startsWith("data: "));
          
          for (const line of lines) {
            const dataStr = line.replace(/^data:\s*/, "");
            if (dataStr === "[DONE]") {
              continue;
            }
            try {
              const data = JSON.parse(dataStr);
              if (data.content) {
                setMessages((prev) => {
                  const newMessages = [...prev];
                  const lastMessage = newMessages[newMessages.length - 1];
                  lastMessage.content += data.content;
                  return newMessages;
                });
              }
            } catch (err) {
              console.error("Failed to parse SSE data", err);
            }
          }
        }
      }
    } catch (error) {
      console.error(error);
      setMessages((prev) => {
        const newMessages = [...prev];
        newMessages[newMessages.length - 1].content = "Connection to Command Center lost. Please try again.";
        return newMessages;
      });
    } finally {
      setIsTyping(false);
    }
  };

  const suggestions = [
    "Tell me about Ragil",
    "Show SQL projects",
    "What healthcare experience does he have?",
  ];

  return (
    <Card className="flex flex-col h-[600px] border-primary/20 bg-background/50 backdrop-blur-md rounded-xl overflow-hidden shadow-xl shadow-primary/5">
      <div className="flex items-center gap-3 p-4 border-b border-primary/20 bg-primary/5">
        <Terminal className="w-5 h-5 text-primary" />
        <h3 className="font-mono font-bold text-sm tracking-wider text-primary">RAGIL_OS // TERMINAL</h3>
      </div>
      
      <ScrollArea className="flex-1 p-4">
        <div className="flex flex-col gap-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={cn(
                "flex gap-3 max-w-[80%]",
                msg.role === "user" ? "ml-auto flex-row-reverse" : ""
              )}
            >
              <div className="mt-1 flex-shrink-0">
                {msg.role === "user" ? (
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center border border-primary/20">
                    <User className="w-4 h-4 text-foreground" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50">
                    <Terminal className="w-4 h-4 text-primary" />
                  </div>
                )}
              </div>
              <div
                className={cn(
                  "p-3 rounded-lg text-sm",
                  msg.role === "user"
                    ? "bg-secondary text-secondary-foreground"
                    : "bg-primary/10 text-primary-foreground border border-primary/20 font-mono"
                )}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {isTyping && messages[messages.length - 1].content === "" && (
            <div className="flex gap-3 max-w-[80%]">
              <div className="mt-1 flex-shrink-0">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50">
                  <Terminal className="w-4 h-4 text-primary" />
                </div>
              </div>
              <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 flex items-center">
                <Loader2 className="w-4 h-4 text-primary animate-spin" />
              </div>
            </div>
          )}
          <div ref={scrollRef} />
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-primary/20 bg-background/80">
        <div className="flex flex-wrap gap-2 mb-3">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => setInput(s)}
              className="text-xs font-mono px-2 py-1 rounded border border-primary/30 text-primary/70 hover:text-primary hover:bg-primary/10 transition-colors"
            >
              &gt; {s}
            </button>
          ))}
        </div>
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter query..."
            className="font-mono bg-background/50 border-primary/30 focus-visible:ring-primary/50"
            disabled={isTyping}
          />
          <Button 
            type="submit" 
            disabled={isTyping || !input.trim()}
            className="bg-primary/20 hover:bg-primary/30 text-primary border border-primary/50 font-mono"
          >
            <Send className="w-4 h-4 mr-2" />
            EXEC
          </Button>
        </form>
      </div>
    </Card>
  );
}
