import { z } from "zod";

export const PostSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long"),
  content: z.string().max(5000).optional().default(""),
  tags: z.array(z.string().min(1)).max(5).optional().default([]),
  published: z.boolean().default(false),
});

export const CommentSchema = z.object({
  postId: z.number().int().positive(),
  author: z.string().min(1).max(100),
  text: z.string().min(1).max(1000),
});

export const UserSchema = z.object({
  email: z.string().email("Invalid email"),
  name: z.string().min(2, "Name too short").max(50),
  role: z.enum(["admin", "user", "guest"]).default("user"),
});

export type PostInput = z.infer<typeof PostSchema>;
export type CommentInput = z.infer<typeof CommentSchema>;
export type UserInput = z.infer<typeof UserSchema>;
