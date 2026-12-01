"use client";
import Link from "next/link";
import {useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Session } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";


const Logout = () => {
  const [session, setSession] = useState<Session | null>(null);
  const router = useRouter();

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => data.subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error(error.message);
    }
    router.push("/");
  }
  if (session) {
    return (
      <button onClick={handleLogout} className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg transition">
        Logout
      </button>
    )
  }
  return (
    <Link href="/login" className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg transition">
      Login
    </Link>
  )
}

export default Logout;