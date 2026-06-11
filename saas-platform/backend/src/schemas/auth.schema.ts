import { z } from 'zod';

export const registerSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(8),
    name: z.string().min(2).optional(),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string(),
  }),
});

export const searchSchema = z.object({
  body: z.object({
    location: z.object({
      lat: z.number(),
      lng: z.number(),
    }),
    radius: z.number().min(100).max(50000).default(5000),
    category: z.string().optional(),
    scoreThreshold: z.number().min(0).max(100).default(30),
  }),
});