"use client";
import { useState } from "react";
import { LoginInput, loginSchema } from "@/schemas/login";
import { supabase } from "@/lib/supabase";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const labelClass = "text-lg";
const fieldClass = "w-full rounded-lg border border-slate-300 px-4 py-2 text-slate-900 focus:border-blue-500 focus:outline-none";
const errorClass = "text-red-900";

const LoginForm = () => {
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState("");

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
    setNotice("");
    try {

    } catch {
      setError("Could not reach the server. Check your connection and try again");
    }
  };

  return (
    <div className="flex h-screen items-center">
      <form onSubmit={handleSubmit(onSubmit)} className="max-w-7xl mx-auto px-8 py-12">
        <div className="flex flex-col gap-6 mb-2">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Sign In</h1>
          </div>
          <div>
            <label className={labelClass}>Email</label>
            <input {...register("email")} className={fieldClass}/>
            <p className={errorClass}>{errors.email?.message}</p>
          </div>
          <div>
            <label className={labelClass}>Password</label>
            <input {...register("password")} className={fieldClass}/>
            <p className={errorClass}>{errors.password?.message}</p>
          </div>
          
          <button type="submit" className="w-full rounded-lg bg-red-400 px-4 py-2 font-semibold text-white">
            Log In
          </button>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;