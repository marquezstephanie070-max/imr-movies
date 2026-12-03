"use client";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { useContext } from "react";
import { AuthContext }  from "./AuthProvider";


const Logout = () => {
  const { session } = useContext(AuthContext);
  const router = useRouter();

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error(error.message);
      return;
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