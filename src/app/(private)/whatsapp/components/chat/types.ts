export interface EvolutionChat {
  id: string;
  name?: string;
  profilePicUrl?: string;
  lastMsgContent?: string;
  lastMsgTimestamp?: number;
  unreadMessages?: number;
}

export interface EvolutionMessage {
  key: {
    id: string;
    remoteJid: string;
    fromMe: boolean;
  };
  message?: {
    conversation?: string;
    extendedTextMessage?: {
      text?: string;
    };
  };
  messageTimestamp: number;
  status?: string;
}

export interface Conversation {
  id: string;
  name: string;
  phone: string;
  profilePicUrl?: string;
  lastMessage: string;
  timestamp: Date;
  unreadCount: number;
}

export interface ChatMessage {
  id: string;
  content: string;
  timestamp: Date;
  isFromMe: boolean;
  status?: string;
}
