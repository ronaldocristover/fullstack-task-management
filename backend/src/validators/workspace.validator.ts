import { z } from 'zod';

// Custom validation for backgroundImage - can be URL or CSS gradient
const backgroundImageSchema = z.string().optional().nullable().refine(
  (val) => {
    if (!val) return true; // null or undefined is valid
    // Check if it's a valid URL
    try {
      new URL(val);
      return true;
    } catch {
      // If not a URL, check if it's a CSS gradient or color
      return /^(linear-gradient|radial-gradient|repeating-linear-gradient|repeating-radial-gradient|#[0-9A-Fa-f]{3,6}|rgba?\(|hsla?\(|transparent|inherit|initial|unset)/i.test(val);
    }
  },
  {
    message: 'Background image must be a valid URL or CSS gradient/color',
  }
);

export const createWorkspaceSchema = z.object({
  name: z.string().min(1, 'Workspace name is required').max(255, 'Name is too long'),
  description: z.string().optional().nullable(),
  backgroundImage: backgroundImageSchema,
});

export const updateWorkspaceSchema = z.object({
  name: z.string().min(1).max(255).optional(),
  description: z.string().optional().nullable(),
  backgroundImage: backgroundImageSchema,
});

