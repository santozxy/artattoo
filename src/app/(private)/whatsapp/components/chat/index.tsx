"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { fetchClientEvolutionApi } from "@/lib/evolution/client";
import { cn } from "@/lib/utils";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { useQuery } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  ArrowLeft,
  MessageCircle,
  Phone,
  Search,
  Send,
  User,
  Wifi,
  WifiOff,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { ChatMessage, Conversation, EvolutionChat, EvolutionMessage } from "./types";

interface ChatProps {
  instance: string;
  isConnected: boolean;
}

export function Chat({ instance, isConnected }: ChatProps) {
  const [selectedChat, setSelectedChat] = useState<Conversation | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [messageInput, setMessageInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: chats, isLoading: isLoadingChats } = useQuery({
    queryKey: queryKeys.whatsapp.chats({ instance }),
    queryFn: async () => {
      const response = await fetchClientEvolutionApi<EvolutionChat[]>(
        `/chat/findChats/${instance}`,
        { method: "POST", body: {} }
      );
      return response || [];
    },
    enabled: isConnected,
    refetchInterval: 30000,
  });

  const { data: messages, refetch: refetchMessages } = useQuery({
    queryKey: queryKeys.whatsapp.messages({ instance, chatId: selectedChat?.id || "" }),
    queryFn: async () => {
      if (!selectedChat) return [];
      const response = await fetchClientEvolutionApi<{ messages: EvolutionMessage[] }>(
        `/chat/findMessages/${instance}`,
        {
          method: "POST",
          body: {
            where: {
              key: {
                remoteJid: selectedChat.id,
              },
            },
            limit: 50,
          },
        }
      );
      return response?.messages || [];
    },
    enabled: isConnected && !!selectedChat,
    refetchInterval: 5000,
  });

  const conversations: Conversation[] = (chats || []).map((chat) => ({
    id: chat.id,
    name: chat.name || chat.id.split("@")[0],
    phone: chat.id.split("@")[0],
    profilePicUrl: chat.profilePicUrl,
    lastMessage: chat.lastMsgContent || "",
    timestamp: chat.lastMsgTimestamp ? new Date(chat.lastMsgTimestamp * 1000) : new Date(),
    unreadCount: chat.unreadMessages || 0,
  }));

  const filteredConversations = conversations.filter(
    (conv) =>
      conv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.phone.includes(searchQuery)
  );

  const chatMessages: ChatMessage[] = (messages || []).map((msg) => ({
    id: msg.key.id,
    content: msg.message?.conversation || msg.message?.extendedTextMessage?.text || "",
    timestamp: new Date(msg.messageTimestamp * 1000),
    isFromMe: msg.key.fromMe,
    status: msg.status,
  })).sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const handleSendMessage = async () => {
    if (!messageInput.trim() || !selectedChat || isSending) return;

    setIsSending(true);
    try {
      await fetchClientEvolutionApi(
        `/message/sendText/${instance}`,
        {
          method: "POST",
          body: {
            number: selectedChat.phone,
            text: messageInput,
          },
        }
      );
      setMessageInput("");
      refetchMessages();
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setIsSending(false);
    }
  };

  if (!isConnected) {
    return (
      <Card className="flex h-[600px] items-center justify-center border-border/70">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="rounded-full bg-muted/50 p-4">
            <WifiOff className="h-8 w-8 text-muted-foreground" />
          </div>
          <div>
            <h3 className="font-semibold">WhatsApp Desconectado</h3>
            <p className="text-sm text-muted-foreground">
              Conecte seu WhatsApp na aba de Configurações para visualizar as conversas.
            </p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="flex h-[600px] overflow-hidden border-border/70">
      {/* Sidebar - Lista de Conversas */}
      <div className={cn(
        "flex w-full flex-col border-r border-border/70 md:max-w-xs lg:max-w-sm",
        selectedChat ? "hidden md:flex" : "flex"
      )}>
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border/70 p-4">
          <div className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-primary" />
            <h2 className="font-semibold">Conversas</h2>
          </div>
          <Badge variant="success" className="gap-1">
            <Wifi className="h-3 w-3" />
            Conectado
          </Badge>
        </div>

        {/* Search */}
        <div className="p-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar conversa..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        {/* Conversations List */}
        <ScrollArea className="flex-1">
          {isLoadingChats ? (
            <div className="flex flex-col gap-2 p-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center gap-3 rounded-lg p-3">
                  <div className="h-12 w-12 animate-pulse rounded-full bg-muted" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-24 animate-pulse rounded bg-muted" />
                    <div className="h-3 w-32 animate-pulse rounded bg-muted" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredConversations.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 p-8 text-center">
              <MessageCircle className="h-8 w-8 text-muted-foreground/50" />
              <p className="text-sm text-muted-foreground">
                {searchQuery ? "Nenhuma conversa encontrada" : "Nenhuma conversa ainda"}
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-1 p-2">
              {filteredConversations.map((conversation) => (
                <button
                  key={conversation.id}
                  onClick={() => setSelectedChat(conversation)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors hover:bg-muted/50",
                    selectedChat?.id === conversation.id && "bg-primary/10"
                  )}
                >
                  <Avatar className="h-12 w-12 border border-border/50">
                    <AvatarImage src={conversation.profilePicUrl} />
                    <AvatarFallback className="bg-muted text-muted-foreground">
                      <User className="h-5 w-5" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-medium">{conversation.name}</span>
                      <span className="shrink-0 text-xs text-muted-foreground">
                        {formatDistanceToNow(conversation.timestamp, {
                          addSuffix: false,
                          locale: ptBR,
                        })}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm text-muted-foreground">
                        {conversation.lastMessage || "Sem mensagens"}
                      </p>
                      {conversation.unreadCount > 0 && (
                        <Badge variant="default" className="h-5 min-w-5 shrink-0 justify-center rounded-full px-1.5 text-xs">
                          {conversation.unreadCount}
                        </Badge>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </ScrollArea>
      </div>

      {/* Main Chat Area */}
      <div className={cn(
        "flex flex-1 flex-col",
        selectedChat ? "flex" : "hidden md:flex"
      )}>
        {selectedChat ? (
          <>
            {/* Chat Header */}
            <div className="flex items-center justify-between border-b border-border/70 p-4">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full md:hidden"
                  onClick={() => setSelectedChat(null)}
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <Avatar className="h-10 w-10 border border-border/50">
                  <AvatarImage src={selectedChat.profilePicUrl} />
                  <AvatarFallback className="bg-muted text-muted-foreground">
                    <User className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold">{selectedChat.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    +{selectedChat.phone}
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Phone className="h-4 w-4" />
              </Button>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="flex flex-col gap-3">
                {chatMessages.length === 0 ? (
                  <div className="flex h-full items-center justify-center py-20">
                    <p className="text-sm text-muted-foreground">
                      Nenhuma mensagem ainda
                    </p>
                  </div>
                ) : (
                  chatMessages.map((message) => (
                    <div
                      key={message.id}
                      className={cn(
                        "flex",
                        message.isFromMe ? "justify-end" : "justify-start"
                      )}
                    >
                      <div
                        className={cn(
                          "max-w-[70%] rounded-2xl px-4 py-2.5",
                          message.isFromMe
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        )}
                      >
                        <p className="text-sm leading-relaxed">{message.content}</p>
                        <p
                          className={cn(
                            "mt-1 text-right text-[10px]",
                            message.isFromMe
                              ? "text-primary-foreground/70"
                              : "text-muted-foreground"
                          )}
                        >
                          {message.timestamp.toLocaleTimeString("pt-BR", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  ))
                )}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="border-t border-border/70 p-4">
              <div className="flex items-center gap-2">
                <Input
                  placeholder="Digite uma mensagem..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  className="flex-1"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!messageInput.trim() || isSending}
                  className="shrink-0"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center">
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="rounded-full bg-muted/50 p-6">
                <MessageCircle className="h-12 w-12 text-muted-foreground/50" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Selecione uma conversa</h3>
                <p className="text-sm text-muted-foreground">
                  Escolha uma conversa na lista para visualizar as mensagens
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
