"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { Eye, EyeOff, Loader2, Lock, Mail, User } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useAppDispatch } from "@/hooks/useAppDispatch";
import { useAppSelector } from "@/hooks/useAppSelector";
import { register } from "@/store/slices/authSlice";

const signupSchema = 
  .object({
    firstName: z.string().min(2, "First name must be at least 2 characters"),
    lastName: z.string().min(2, "Last name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Password must be at least 6 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type SignupFormValues = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isLoading, error } = useAppSelector((state) => state.auth);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const form = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const onSubmit = async (data: SignupFormValues) => {
    try {
      await dispatch(register(data)).unwrap();
      toast.success("Account created successfully!");
      router.push("/");
    } catch (err: any) {
      toast.error(err || "Registration failed. Please try again.");
    }
  };

  return (
    // <div className="min-h-screen flex">
    //   {/* Left Side - Branding */}
    //   <div className="hidden lg:flex flex-1 bg-gradient-to-br from-primary/10 via-primary/5 to-background items-center justify-center p-8">
    //     <div className="max-w-md space-y-6 text-center">
    //       <div className="space-y-2">
    //         <h2 className="text-4xl font-bold tracking-tight">
    //           Join Tech Dashboard
    //         </h2>
    //         <p className="text-xl text-muted-foreground">
    //           Start managing your business efficiently today
    //         </p>
    //       </div>
    //       <div className="space-y-4 text-left">
    //         <div className="flex items-start space-x-3">
    //           <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-1">
    //             <div className="w-2 h-2 rounded-full bg-primary" />
    //           </div>
    //           <div>
    //             <h3 className="font-semibold">Quick Setup</h3>
    //             <p className="text-sm text-muted-foreground">
    //               Get started in minutes with our intuitive interface
    //             </p>
    //           </div>
    //         </div>
    //         <div className="flex items-start space-x-3">
    //           <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-1">
    //             <div className="w-2 h-2 rounded-full bg-primary" />
    //           </div>
    //           <div>
    //             <h3 className="font-semibold">Team Collaboration</h3>
    //             <p className="text-sm text-muted-foreground">
    //               Work together seamlessly with your team
    //             </p>
    //           </div>
    //         </div>
    //         <div className="flex items-start space-x-3">
    //           <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-1">
    //             <div className="w-2 h-2 rounded-full bg-primary" />
    //           </div>
    //           <div>
    //             <h3 className="font-semibold">24/7 Support</h3>
    //             <p className="text-sm text-muted-foreground">
    //               Our team is always here to help you succeed
    //             </p>
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   </div>

    //   {/* Right Side - Form */}
    //   <div className="flex-1 flex items-center justify-center p-8 bg-background">
    //     <div className="w-full max-w-md space-y-8">
    //       <div className="text-center space-y-2">
    //         <h1 className="text-3xl font-bold tracking-tight">Create an account</h1>
    //         <p className="text-muted-foreground">
    //           Enter your information to get started
    //         </p>
    //       </div>

    //       <Card>
    //         <CardHeader>
    //           <CardTitle>Sign Up</CardTitle>
    //           <CardDescription>
    //             Create your account and start your journey
    //           </CardDescription>
    //         </CardHeader>
    //         <CardContent>
    //           <Form {...form}>
    //             <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
    //               <div className="grid grid-cols-2 gap-4">
    //                 <FormField
    //                   control={form.control}
    //                   name="firstName"
    //                   render={({ field }) => (
    //                     <FormItem>
    //                       <FormLabel>First Name</FormLabel>
    //                       <FormControl>
    //                         <div className="relative">
    //                           <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
    //                           <Input
    //                             placeholder="John"
    //                             className="pl-10"
    //                             autoComplete="given-name"
    //                             disabled={isLoading}
    //                             {...field}
    //                           />
    //                         </div>
    //                       </FormControl>
    //                       <FormMessage />
    //                     </FormItem>
    //                   )}
    //                 />

    //                 <FormField
    //                   control={form.control}
    //                   name="lastName"
    //                   render={({ field }) => (
    //                     <FormItem>
    //                       <FormLabel>Last Name</FormLabel>
    //                       <FormControl>
    //                         <div className="relative">
    //                           <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
    //                           <Input
    //                             placeholder="Doe"
    //                             className="pl-10"
    //                             autoComplete="family-name"
    //                             disabled={isLoading}
    //                             {...field}
    //                           />
    //                         </div>
    //                       </FormControl>
    //                       <FormMessage />
    //                     </FormItem>
    //                   )}
    //                 />
    //               </div>

    //               <FormField
    //                 control={form.control}
    //                 name="email"
    //                 render={({ field }) => (
    //                   <FormItem>
    //                     <FormLabel>Email</FormLabel>
    //                     <FormControl>
    //                       <div className="relative">
    //                         <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
    //                         <Input
    //                           placeholder="name@example.com"
    //                           className="pl-10"
    //                           type="email"
    //                           autoComplete="email"
    //                           disabled={isLoading}
    //                           {...field}
    //                         />
    //                       </div>
    //                     </FormControl>
    //                     <FormMessage />
    //                   </FormItem>
    //                 )}
    //               />

    //               <FormField
    //                 control={form.control}
    //                 name="password"
    //                 render={({ field }) => (
    //                   <FormItem>
    //                     <FormLabel>Password</FormLabel>
    //                     <FormControl>
    //                       <div className="relative">
    //                         <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
    //                         <Input
    //                           placeholder="Create a password"
    //                           className="pl-10 pr-10"
    //                           type={showPassword ? "text" : "password"}
    //                           autoComplete="new-password"
    //                           disabled={isLoading}
    //                           {...field}
    //                         />
    //                         <button
    //                           type="button"
    //                           onClick={() => setShowPassword(!showPassword)}
    //                           className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
    //                           disabled={isLoading}
    //                         >
    //                           {showPassword ? (
    //                             <EyeOff className="h-4 w-4" />
    //                           ) : (
    //                             <Eye className="h-4 w-4" />
    //                           )}
    //                         </button>
    //                       </div>
    //                     </FormControl>
    //                     <FormMessage />
    //                   </FormItem>
    //                 )}
    //               />

    //               <FormField
    //                 control={form.control}
    //                 name="confirmPassword"
    //                 render={({ field }) => (
    //                   <FormItem>
    //                     <FormLabel>Confirm Password</FormLabel>
    //                     <FormControl>
    //                       <div className="relative">
    //                         <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
    //                         <Input
    //                           placeholder="Confirm your password"
    //                           className="pl-10 pr-10"
    //                           type={showConfirmPassword ? "text" : "password"}
    //                           autoComplete="new-password"
    //                           disabled={isLoading}
    //                           {...field}
    //                         />
    //                         <button
    //                           type="button"
    //                           onClick={() => setShowConfirmPassword(!showConfirmPassword)}
    //                           className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
    //                           disabled={isLoading}
    //                         >
    //                           {showConfirmPassword ? (
    //                             <EyeOff className="h-4 w-4" />
    //                           ) : (
    //                             <Eye className="h-4 w-4" />
    //                           )}
    //                         </button>
    //                       </div>
    //                     </FormControl>
    //                     <FormMessage />
    //                   </FormItem>
    //                 )}
    //               />

    //               <Button
    //                 type="submit"
    //                 className="w-full"
    //                 disabled={isLoading}
    //               >
    //                 {isLoading ? (
    //                   <>
    //                     <Loader2 className="mr-2 h-4 w-4 animate-spin" />
    //                     Creating account...
    //                   </>
    //                 ) : (
    //                   "Create Account"
    //                 )}
    //               </Button>
    //             </form>
    //           </Form>

    //           <div className="mt-6 text-center text-sm">
    //             <span className="text-muted-foreground">
    //               Already have an account?{" "}
    //             </span>
    //             <Link
    //               href="/auth/login"
    //               className="font-medium text-primary hover:underline"
    //             >
    //               Sign in
    //             </Link>
    //           </div>
    //         </CardContent>
    //       </Card>
    //     </div>
    //   </div>
    // </div>
    <></>
  );
}
