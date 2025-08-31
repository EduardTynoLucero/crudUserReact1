import { redirect } from "next/navigation"
import { getSession } from "@/lib/auth"
import LoginForm from "@/components/login-form"

export default async function LoginPage() {
  const user = await getSession()

  if (user) {
    redirect("/dashboard")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground">Sistema de Gestión de Usuarios</h2>
          <p className="mt-2 text-muted-foreground">Inicia sesión para acceder al panel administrativo</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
