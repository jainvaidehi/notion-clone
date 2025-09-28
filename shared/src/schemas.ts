import { z } from 'zod';

// User schemas
export const userSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string().min(1),
  avatar: z.string().url().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

// Authentication schemas
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(1, 'Name is required'),
});

// Block schemas
export const blockTypeSchema = z.enum([
  'paragraph',
  'heading1',
  'heading2',
  'heading3',
  'bulletList',
  'numberedList',
  'quote',
  'code',
  'divider',
  'image',
  'embed'
]);

export const blockSchema: z.ZodType<any> = z.lazy(() =>
  z.object({
    id: z.string(),
    type: blockTypeSchema,
    content: z.string(),
    properties: z.record(z.any()).optional(),
    children: z.array(blockSchema).optional(),
    order: z.number(),
  })
);

// Document schemas
export const documentSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  content: z.array(blockSchema),
  workspaceId: z.string(),
  authorId: z.string(),
  parentId: z.string().optional(),
  isPublic: z.boolean(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const createDocumentSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  workspaceId: z.string(),
  parentId: z.string().optional(),
  isPublic: z.boolean().default(false),
});

// Workspace schemas
export const workspaceMemberRoleSchema = z.enum(['owner', 'admin', 'member', 'viewer']);

export const workspaceSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  description: z.string().optional(),
  ownerId: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const createWorkspaceSchema = z.object({
  name: z.string().min(1, 'Workspace name is required'),
  description: z.string().optional(),
});

// API response schemas
export const apiResponseSchema = z.object({
  success: z.boolean(),
  data: z.any().optional(),
  error: z.string().optional(),
  message: z.string().optional(),
});

// Export types from schemas
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type CreateDocumentInput = z.infer<typeof createDocumentSchema>;
export type CreateWorkspaceInput = z.infer<typeof createWorkspaceSchema>;