// User types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Workspace types
export interface Workspace {
  id: string;
  name: string;
  description?: string;
  ownerId: string;
  members: WorkspaceMember[];
  createdAt: Date;
  updatedAt: Date;
}

export interface WorkspaceMember {
  id: string;
  userId: string;
  workspaceId: string;
  role: 'owner' | 'admin' | 'member' | 'viewer';
  user: User;
}

// Document types
export interface Document {
  id: string;
  title: string;
  content: Block[];
  workspaceId: string;
  authorId: string;
  parentId?: string; // For nested pages
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Block types for content
export type BlockType = 
  | 'paragraph'
  | 'heading1'
  | 'heading2'
  | 'heading3'
  | 'bulletList'
  | 'numberedList'
  | 'quote'
  | 'code'
  | 'divider'
  | 'image'
  | 'embed';

export interface Block {
  id: string;
  type: BlockType;
  content: string;
  properties?: Record<string, any>;
  children?: Block[];
  order: number;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Socket event types
export interface SocketEvents {
  'join-document': (documentId: string) => void;
  'leave-document': (documentId: string) => void;
  'document-update': (data: { documentId: string; content: Block[] }) => void;
  'document-updated': (content: Block[]) => void;
  'user-cursor': (data: { documentId: string; userId: string; position: any }) => void;
}

// Authentication types
export interface AuthPayload {
  user: User;
  token: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}