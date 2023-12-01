import { z } from 'zod';

const loginScheme = z.object({
    emailOrUsername: z.string().trim(),
    password: z.string().trim()
});

type LoginScheme = z.infer<typeof loginScheme>;

export default loginScheme;
export type { LoginScheme };
