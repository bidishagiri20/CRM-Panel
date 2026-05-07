import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const templateSchema = z.object({
  specialization: z.string().min(1, 'Specialization is required'),
  workStyle: z.enum(['Remote', 'Hybrid', 'On-site']),
  defaultSections: z.string().min(1, 'Default sections are required'),
});

export const clientSchema = z.object({
  name: z.string().min(1, 'Client name is required'),
  projectSummary: z.string().min(1, 'Project summary is required'),
  goals: z.string().min(1, 'Goals are required'),
  status: z.enum(['Active', 'Paused', 'Completed']),
});
