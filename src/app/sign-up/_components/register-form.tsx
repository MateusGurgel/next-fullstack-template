"use client"

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import createUserAction from "@/lib/modules/user/resources/create-user.action";
import { toast } from "sonner"

const registerSchema = z
    .object({
        firstName: z.string().min(1, "First Name is required"),
        lastName: z.string().min(1, "Last Name is required"),
        email: z.string().email("Invalid email"),
        password: z.string().min(6, "Password must be at least 6 characters"),
        confirmPassword: z.string().min(6, "Please confirm your password"),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords must match",
        path: ["confirmPassword"],
    });

type RegisterFormData = z.infer<typeof registerSchema>;

export interface RegisterFormProps {
    className?: string;

}

export function RegisterForm(props: RegisterFormProps) {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data: RegisterFormData) => {
        const result = await createUserAction(data)

        if (!result.success){
            toast.error(result.message)
        }

    };

    return (
        <div className={cn("flex flex-col gap-6", props.className)}>
            <Card className="overflow-hidden p-0">
                <CardContent className="grid p-0 md:grid-cols-2">
                    <form className="p-6 md:p-8" onSubmit={handleSubmit(onSubmit)}>
                        <div className="flex flex-col gap-6">
                            <div className="flex flex-col items-center text-center">
                                <h1 className="text-2xl font-bold">Create your account</h1>
                                <p className="text-muted-foreground text-balance">
                                    Register to start using Acme Inc
                                </p>
                            </div>

                            {/* Nome e Sobrenome */}
                            <div className="grid gap-3 md:grid-cols-2">
                                <div className="grid gap-1">
                                    <Label htmlFor="firstName">First Name</Label>
                                    <Input
                                        id="firstName"
                                        type="text"
                                        placeholder="John"
                                        {...register("firstName")}
                                    />
                                    {errors.firstName && (
                                        <span className="text-red-500 text-sm">
                      {errors.firstName.message}
                    </span>
                                    )}
                                </div>
                                <div className="grid gap-1">
                                    <Label htmlFor="lastName">Last Name</Label>
                                    <Input
                                        id="lastName"
                                        type="text"
                                        placeholder="Doe"
                                        {...register("lastName")}
                                    />
                                    {errors.lastName && (
                                        <span className="text-red-500 text-sm">
                      {errors.lastName.message}
                    </span>
                                    )}
                                </div>
                            </div>

                            {/* Email */}
                            <div className="grid gap-3">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="m@example.com"
                                    {...register("email")}
                                />
                                {errors.email && (
                                    <span className="text-red-500 text-sm">{errors.email.message}</span>
                                )}
                            </div>

                            {/* Senha */}
                            <div className="grid gap-3">
                                <Label htmlFor="password">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    {...register("password")}
                                />
                                {errors.password && (
                                    <span className="text-red-500 text-sm">{errors.password.message}</span>
                                )}
                            </div>

                            {/* Confirm Password */}
                            <div className="grid gap-3">
                                <Label htmlFor="confirmPassword">Confirm Password</Label>
                                <Input
                                    id="confirmPassword"
                                    type="password"
                                    {...register("confirmPassword")}
                                />
                                {errors.confirmPassword && (
                                    <span className="text-red-500 text-sm">
                    {errors.confirmPassword.message}
                  </span>
                                )}
                            </div>

                            {/* Botão de criar conta */}
                            <Button type="submit" className="w-full">
                                Create Account
                            </Button>

                            {/* Separador */}
                            <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                <span className="bg-card text-muted-foreground relative z-10 px-2">
                  Or continue with
                </span>
                            </div>

                            {/* Botões sociais */}
                            <div className="grid grid-cols-3 gap-4">
                                <Button variant="outline" type="button" className="w-full">
                                    {/* Apple SVG */}
                                    <span className="sr-only">Sign up with Apple</span>
                                </Button>

                                <Button variant="outline" type="button" className="w-full">
                                    {/* Google SVG */}
                                    <span className="sr-only">Sign up with Google</span>
                                </Button>

                                <Button variant="outline" type="button" className="w-full">
                                    {/* Meta / Facebook SVG */}
                                    <span className="sr-only">Sign up with Meta</span>
                                </Button>
                            </div>

                            {/* Link de login */}
                            <div className="text-center text-sm">
                                Already have an account?{" "}
                                <a href="#" className="underline underline-offset-4">
                                    Log in
                                </a>
                            </div>
                        </div>
                    </form>

                    {/* Imagem */}
                    <div className="bg-muted relative hidden md:block">
                        <img
                            src="/placeholder.svg"
                            alt="Image"
                            className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Termos */}
            <div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
                By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
                and <a href="#">Privacy Policy</a>.
            </div>
        </div>
    );
}
