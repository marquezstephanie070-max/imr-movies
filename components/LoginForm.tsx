"use client";
import { useState } from "react";
import { LoginInput, loginSchema } from "@/schemas/login";
import { supabase } from "@/lib/supabase";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

const labelClass = "text-lg";
const fieldClass = "w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none";
const errorClass = "text-red-900";

const LoginForm = () => {
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<LoginInput> ({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onSubmit",
  });
  

  const onSubmit = async ({email, password}: LoginInput) => {
    setError(null);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
      });
      if (error) {
        setError("Please check your email and password.");
        return;
      }
      router.push("/");
    } catch {
      setError("Could not reach the server. Check your connection and try again.");
    }
  };
  
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-sm px-8 py-2">
      <div className="flex flex-col gap-6 mb-2">
          <h1 className="text-3xl font-bold text-slate-900">Sign In</h1> 
        <div>
          <label className={labelClass}>Email</label>
          <input type="email" {...register("email")} className={fieldClass} />
          <p className={errorClass}>{errors.email?.message}</p>
        </div>
        <div>
          <label className={labelClass}>Password</label>
          <input type="password" {...register("password")} className={fieldClass}/>
          <p className={errorClass}>{errors.password?.message}</p>
        </div>
        {error && <p className={errorClass}>{error}</p>}
        <button type="submit" className="w-full rounded-lg bg-red-600 px-4 py-2 font-semibold text-white" disabled={isSubmitting}>
          Log In
        </button>
      </div>
    </form>
  );
};

export default LoginForm;