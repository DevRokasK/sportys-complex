import { z } from 'zod';

const emailOrUsernameRegex =
    /^[a-zA-Z0-9._-ąčęėįšųūžĄČĘĖĮŠŲŪŽ]+(@[a-zA-Z0-9.-ąčęėįšųūžĄČĘĖĮŠŲŪŽ]+\.[a-zA-Z]{2,6})?$/;

const loginScheme = z.object({
    emailOrUsername: z
        .string()
        .trim()
        .min(2, "Username or email must be at least 2 characters long")
        .max(64, "Username or email must be at most 64 characters long")
        .regex(emailOrUsernameRegex, "Invalid username or email"),
    password: z
        .string()
        .trim()
        .min(6, "Password must be at least 6 characters long")
        .max(255, "Password must be at most 255 characters long")
});

type LoginScheme = z.infer<typeof loginScheme>;

export default loginScheme;
export type { LoginScheme };
