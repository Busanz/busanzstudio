import { z } from 'zod';

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name.')
    .max(80, 'Name must be 80 characters or fewer.')
    .regex(/^[^\r\n]+$/, 'Name cannot contain line breaks.'),
  email: z
    .string()
    .trim()
    .max(120, 'Email must be 120 characters or fewer.')
    .pipe(z.email('Please enter a valid email address.')),
  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters.')
    .max(2000, 'Message must be 2000 characters or fewer.'),
  website: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export type FieldErrors = Partial<Record<'name' | 'email' | 'message', string>>;

export const getFieldErrors = (error: z.ZodError): FieldErrors => {
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (
      (key === 'name' || key === 'email' || key === 'message') &&
      !errors[key]
    ) {
      errors[key] = issue.message;
    }
  }
  return errors;
};
