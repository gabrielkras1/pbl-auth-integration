import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();

  // Se não houver sessão, redireciona para a home ou login
  if (!session) {
    redirect("/");
  }

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">Área Restrita</h1>
      <p>Bem-vindo ao seu painel, {session.user?.name}!</p>
      <p className="text-sm text-gray-500">Seu ID no banco local é: {session.user?.id}</p>
    </div>
  );
}