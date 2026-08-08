import { z } from 'zod';

export const proofSubmissionSchema = z.object({
  githubUrl: z
    .string()
    .trim()
    .min(1, { message: 'Please enter your GitHub repository or commit URL.' })
    .refine((val) => val.toLowerCase().includes('github.com'), {
      message: 'Please enter a valid GitHub URL (e.g., https://github.com/username/repository)',
    }),
  linkedinUrl: z
    .string()
    .trim()
    .min(1, { message: 'Please enter your LinkedIn post URL.' })
    .refine((val) => val.toLowerCase().includes('linkedin.com'), {
      message: 'Please enter a valid LinkedIn URL (e.g., https://linkedin.com/posts/...)',
    }),
  autoBragDraft: z.string().optional(),
});
