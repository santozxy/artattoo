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
