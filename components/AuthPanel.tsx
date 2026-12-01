"use client";

import { useState } from "react";
import LoginForm  from "@/components/LoginForm";
import SignUpForm from "@/components/SignUpForm";

const AuthPanel = () => {
  const [isSignIn, setIsSignIn] = useState(true);

  const handleSwap = () => {
    setIsSignIn(!isSignIn);
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center">
      <div className="w-full max-w-sm p-4 pb-8 rounded-lg shadow-sm border border-gray-200">
        {isSignIn ? <LoginForm /> : <SignUpForm />}
        <div className="w-full max-w-sm px-8">
          <button onClick={handleSwap} className="w-full rounded-lg border border-slate-400 px-4 py-2 font-semibold">
                {isSignIn ? "Don't have an account?" : "Already have an account?"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default AuthPanel