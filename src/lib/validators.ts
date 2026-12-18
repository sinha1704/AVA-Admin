import { z } from 'zod';

export const sendOtpSchema = z.object({
  phone: z.string().min(6, 'Valid phone number is required').max(20),
  countryCode: z.string().min(2).max(6),
  market: z.enum(['US', 'EU', 'GCC', 'IN']),
  useCase: z.enum(['saas', 'realestate', 'healthcare', 'bfsi']),
  consentAccepted: z.literal(true, {
    message: 'TCPA / GDPR / TRAI DND consent is required',
  }),
});

export const verifyOtpSchema = z.object({
  sessionId: z.string().min(1),
  otpCode: z.string().length(4, 'Enter the 4-digit OTP code'),
});

export const createLeadSchema = z.object({
  type: z.enum(['DEMO', 'AUTOPILOT', 'PILOT', 'CUSTOM_PROPOSAL']),
  name: z.string().min(2, 'Name is required').max(120),
  email: z.string().email('Valid corporate email is required'),
  phone: z.string().max(30).optional().nullable(),
  company: z.string().max(120).optional().nullable(),
  objective: z.string().max(500).optional().nullable(),
  solutionSlug: z.string().max(100).optional().nullable(),
  currency: z.string().max(10).optional().default('USD'),
  amount: z.number().int().nonnegative().optional().nullable(),
});

export const updateLeadSchema = z.object({
  status: z.enum(['NEW', 'CONTACTED', 'QUALIFIED', 'CLOSED']).optional(),
  notes: z.string().max(2000).optional().nullable(),
});

export const solutionSchema = z.object({
  number: z.number().int().min(1).max(999),
  slug: z.string().min(2).max(100),
  title: z.string().min(3).max(200),
  pillar: z.enum(['p1', 'p2', 'p3', 'p4']),
  pillarLabel: z.string().min(2).max(100),
  category: z.string().min(2).max(100),
  deploymentWindow: z.string().min(2).max(100),
  description: z.string().min(10).max(1000),
  stack: z.string().min(2).max(500),
  compliance: z.string().min(2).max(300).optional(),
  isActive: z.boolean().optional().default(true),
});

export const loginSchema = z.object({
  email: z.string().email('Valid email is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const updateSettingSchema = z.object({
  key: z.string().min(1),
  value: z.string().min(1),
});
