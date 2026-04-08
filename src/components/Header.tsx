"use client";
import { signIn, signOut, useSession } from "next-auth/react";

export default function Header() {
  const { data: session } = useSession();

  return (
    <header className="flex justify-between items-center p-4 bg-zinc-800 text-white">
      <h1 className="font-bold uppercase tracking-wider">PBL Integration</h1>
      
      {session ? (
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end">
            <span className="text-sm font-bold">{session.user?.name}</span>
            <button 
              onClick={() => signOut()} 
              className="text-xs text-red-400 hover:text-red-300 transition"
            >
              Sair
            </button>
          </div>
          <img 
            src={session.user?.image ?? ""} 
            alt="Avatar" 
            className="w-10 h-10 rounded-full border-2 border-emerald-500"
          />
        </div>
      ) : (
        <button 
          onClick={() => signIn("github")}
          className="bg-emerald-600 px-4 py-2 rounded font-medium hover:bg-emerald-700 transition"
        >
          Entrar com GitHub
        </button>
      )}
    </header>
  );
}