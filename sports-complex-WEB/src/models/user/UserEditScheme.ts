import z from 'zod';

const getDateYearsBefore = (years: number) => {
    const date = new Date();

    date.setFullYear(date.getFullYear() - years);

    return date;
};

const userEditScheme = z
    .object({
        administrator: z
            .object({
                address: z.string(),
                bankNumber: z.string(),
                personalCode: z.string()
            })
            .optional(),
        avatarUrl: z.string().trim().optional(),
        client: z
            .object({
                blocked: z.boolean().optional(),
                damageUnpaid: z.number().optional()
            })
            .optional(),
        dateBirth: z.coerce
            .date({
                required_error: "Birth date is required"
            })
            .max(getDateYearsBefore(14), {
                message: "You are too young to use our services"
            }),
        email: z
            .string()
            .email("Email is invalid")
            .min(5, "Email is invalid")
            .max(320, { message: "Email is too long" }),
        firstName: z.string().trim().optional(),
        lastName: z.string().trim().optional(),
        password: z
            .string()
            .trim()
            .refine((data) => data.length == 0 || data.length >= 6, {
                message: "Password is too short",
                path: ["password"]
            }),
        passwordConfirm: z.string({ required_error: "You must confirm your password" }),
        phone: z
            .string()
            .trim()
            .regex(/^\+?3?(7|8)?(0\d{7,11})$/, {
                message: "Phone number is invalid"
            }),
        userName: z
            .string({ required_error: "Username is required" })
            .min(2, "Username is too short")
    })
    .refine((data) => data.password === data.passwordConfirm, {
        message: "Passwords do not match",
        path: ["passwordConfirm"]
    });

type UserEditScheme = z.infer<typeof userEditScheme>;

export { userEditScheme };
export default userEditScheme;
export type { UserEditScheme };
