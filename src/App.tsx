import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import ReactMarkdown from "react-markdown";
import { 
  Loader2, 
  Send, 
  Sparkles, 
  Trash2, 
  Copy, 
  Check, 
  Menu,
  X,
  Info,
  FileText,
  MessageSquare
} from "lucide-react";
import { AGENTS, Agent } from "@/src/constants/agents";
import { generateAgentResponse, ChatMessage } from "@/src/services/gemini";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function App() {
  const [selectedAgent, setSelectedAgent] = useState<Agent>(AGENTS[0]);
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [chatHistory, setChatHistory] = useState<Record<string, Message[]>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  const currentMessages = chatHistory[selectedAgent.id] || [];

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [currentMessages, isLoading]);

  useEffect(() => {
    setInputs({});
  }, [selectedAgent]);

  const handleInputChange = (key: string, value: string) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  const handleGenerate = async () => {
    if (isLoading) return;

    let finalPrompt = selectedAgent.prompt;
    const userMessageParts: string[] = [];
    
    for (const input of selectedAgent.inputs) {
      const value = inputs[input.key] || "";
      finalPrompt = finalPrompt.replace(`{${input.key}}`, value);
      userMessageParts.push(selectedAgent.inputs.length > 1 ? `${input.label}: ${value}` : value);
    }

    const userMessage: Message = {
      role: "user",
      content: userMessageParts.join("\n"),
      timestamp: new Date()
    };

    const newHistory = [...currentMessages, userMessage];
    setChatHistory(prev => ({
      ...prev,
      [selectedAgent.id]: newHistory
    }));
    
    setInputs({}); // Clear inputs after sending
    setIsLoading(true);

    try {
      // Convert history to Gemini format
      const geminiHistory: ChatMessage[] = currentMessages.map(msg => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }]
      }));

      const result = await generateAgentResponse(
        "gemini-3-flash-preview",
        finalPrompt,
        selectedAgent.systemInstruction,
        geminiHistory
      );
      
      const assistantMessage: Message = {
        role: "assistant",
        content: result || "No response generated.",
        timestamp: new Date()
      };

      setChatHistory(prev => ({
        ...prev,
        [selectedAgent.id]: [...(prev[selectedAgent.id] || []), userMessage, assistantMessage]
      }));
    } catch (error) {
      const errorMessage: Message = {
        role: "assistant",
        content: "Error: Failed to generate response. Please try again.",
        timestamp: new Date()
      };
      setChatHistory(prev => ({
        ...prev,
        [selectedAgent.id]: [...(prev[selectedAgent.id] || []), userMessage, errorMessage]
      }));
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemo = () => {
    if (selectedAgent.demoData) {
      setInputs(selectedAgent.demoData);
    }
  };

  const handleClear = () => {
    setChatHistory(prev => ({
      ...prev,
      [selectedAgent.id]: []
    }));
    setInputs({});
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="flex h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans overflow-hidden">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isSidebarOpen ? 300 : 0, opacity: isSidebarOpen ? 1 : 0 }}
        className={cn(
          "bg-white border-r border-[#E5E7EB] flex flex-col h-full z-20",
          !isSidebarOpen && "pointer-events-none"
        )}
      >
        <div className="p-6 border-b border-[#E5E7EB] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-bold text-lg tracking-tight">Agent Hub</h1>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(false)} className="lg:hidden">
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        <ScrollArea className="flex-1 px-3 py-4">
          <div className="space-y-1">
            {AGENTS.map((agent) => (
              <button
                key={agent.id}
                onClick={() => {
                  setSelectedAgent(agent);
                  if (window.innerWidth < 1024) setIsSidebarOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                  selectedAgent.id === agent.id
                    ? "bg-black text-white shadow-lg shadow-black/10"
                    : "text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827]"
                )}
              >
                <agent.icon className={cn("w-4 h-4", selectedAgent.id === agent.id ? "text-white" : "text-[#9CA3AF]")} />
                <span className="truncate">{agent.name}</span>
              </button>
            ))}
          </div>
        </ScrollArea>
        
        <div className="p-4 border-t border-[#E5E7EB]">
          <div className="bg-[#F9FAFB] rounded-xl p-3 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#E5E7EB] flex items-center justify-center text-xs font-bold">
              AI
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-xs font-semibold truncate">Gemini 3 Flash</p>
              <p className="text-[10px] text-[#6B7280]">Powered by Google</p>
            </div>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full relative overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-[#E5E7EB] bg-white flex items-center justify-between px-6 z-10 shrink-0">
          <div className="flex items-center gap-4">
            {!isSidebarOpen && (
              <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(true)}>
                <Menu className="w-5 h-5" />
              </Button>
            )}
            <div className="flex items-center gap-2">
              <selectedAgent.icon className="w-5 h-5 text-black" />
              <h2 className="font-semibold text-lg">{selectedAgent.name}</h2>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleDemo} className="rounded-full border-[#E5E7EB] hover:bg-[#F9FAFB]">
              <Sparkles className="w-4 h-4 mr-2 text-amber-500" />
              Try Demo
            </Button>
            <Button variant="outline" size="sm" onClick={handleClear} className="rounded-full border-[#E5E7EB] hover:bg-[#F9FAFB]">
              <Trash2 className="w-4 h-4 mr-2 text-red-500" />
              Clear Chat
            </Button>
          </div>
        </header>

        {/* Chat Area */}
        <div className="flex-1 overflow-hidden flex flex-col bg-[#F9FAFB]">
          <ScrollArea ref={scrollRef} className="flex-1 p-6">
            <div className="max-w-3xl mx-auto space-y-8 pb-10">
              {currentMessages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20 space-y-4">
                  <div className="w-16 h-16 bg-white border border-[#E5E7EB] rounded-2xl flex items-center justify-center shadow-sm">
                    <selectedAgent.icon className="w-8 h-8 text-black" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[#111827] font-bold text-xl">Welcome to {selectedAgent.name}</p>
                    <p className="text-[#6B7280] text-sm max-w-[320px]">
                      {selectedAgent.systemInstruction || "Start a conversation by sending a message below."}
                    </p>
                  </div>
                </div>
              ) : (
                currentMessages.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      "flex flex-col gap-2",
                      msg.role === "user" ? "items-end" : "items-start"
                    )}
                  >
                    <div className={cn(
                      "max-w-[85%] px-4 py-3 rounded-2xl shadow-sm",
                      msg.role === "user" 
                        ? "bg-black text-white rounded-tr-none" 
                        : "bg-white border border-[#E5E7EB] text-[#1A1A1A] rounded-tl-none"
                    )}>
                      <div className={cn("markdown-body", msg.role === "user" && "text-white")}>
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 px-1">
                      <span className="text-[10px] text-[#9CA3AF] font-medium">
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      {msg.role === "assistant" && (
                        <button 
                          onClick={() => handleCopy(msg.content)}
                          className="text-[#9CA3AF] hover:text-black transition-colors"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))
              )}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-start gap-3"
                >
                  <div className="bg-white border border-[#E5E7EB] px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-black" />
                    <span className="text-sm text-[#6B7280] font-medium">Thinking...</span>
                  </div>
                </motion.div>
              )}
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="p-6 bg-white border-t border-[#E5E7EB] shrink-0">
            <div className="max-w-3xl mx-auto">
              <div className="bg-white border border-[#E5E7EB] rounded-2xl p-4 shadow-md focus-within:ring-2 focus-within:ring-black/5 transition-all">
                <div className="space-y-4">
                  {selectedAgent.inputs.map((input) => (
                    <div key={input.key} className="space-y-1.5">
                      <label className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider px-1">
                        {input.label}
                      </label>
                      {input.type === "textarea" ? (
                        <Textarea
                          placeholder={input.placeholder}
                          value={inputs[input.key] || ""}
                          onChange={(e) => handleInputChange(input.key, e.target.value)}
                          className="min-h-[100px] bg-[#F9FAFB] border-[#E5E7EB] focus-visible:ring-1 focus-visible:ring-black rounded-xl p-3 resize-none text-sm"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey && selectedAgent.inputs.length === 1) {
                              e.preventDefault();
                              handleGenerate();
                            }
                          }}
                        />
                      ) : (
                        <Input
                          placeholder={input.placeholder}
                          value={inputs[input.key] || ""}
                          onChange={(e) => handleInputChange(input.key, e.target.value)}
                          className="bg-[#F9FAFB] border-[#E5E7EB] focus-visible:ring-1 focus-visible:ring-black h-10 px-3 rounded-xl text-sm"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && selectedAgent.inputs.length === 1) {
                              e.preventDefault();
                              handleGenerate();
                            }
                          }}
                        />
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#F3F4F6]">
                  <div className="flex items-center gap-2 text-[10px] text-[#9CA3AF]">
                    <kbd className="px-1.5 py-0.5 bg-[#F9FAFB] border border-[#E5E7EB] rounded shadow-sm font-sans">Enter</kbd>
                    <span>to send</span>
                  </div>
                  <Button
                    onClick={handleGenerate}
                    disabled={isLoading || selectedAgent.inputs.some(i => !inputs[i.key])}
                    size="sm"
                    className="rounded-xl bg-black hover:bg-[#1A1A1A] text-white px-6 h-10 shadow-lg shadow-black/10"
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
