import z from 'zod';

const getDateYearsBefore = (years: number) => {
    const date = new Date();

    date.setFullYear(date.getFullYear() - years);

    return date;
};

const registerScheme = z
    .object({
        avatarUrl: z.string().optional(),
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
        firstName: z.string().optional(),
        lastName: z.string().optional(),
        password: z.string().min(6, "Password is too short"),
        passwordConfirm: z.string({ required_error: "You must confirm your password" }),
        phone: z.string().regex(/^\+?3?(7|8)?(0\d{7,11})$/, {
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

type RegisterScheme = z.infer<typeof registerScheme>;

export default registerScheme;
export type { RegisterScheme };
