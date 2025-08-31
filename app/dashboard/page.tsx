import { redirect } from "next/navigation"
import { getSession } from "@/lib/auth"
import DashboardStats from "@/components/dashboard-stats"

export default async function DashboardPage() {
  const user = await getSession()

  if (!user) {
    redirect("/login")
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Panel de Control</h1>
        <p className="text-gray-600">Bienvenido, {user.full_name}</p>
      </div>

      <DashboardStats />

      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Acciones Rápidas</h3>
          <div className="space-y-2">
            <a href="/dashboard/users" className="block text-cyan-600 hover:text-cyan-700 hover:underline">
              Gestionar Usuarios
            </a>
            <a href="/dashboard/users/create" className="block text-cyan-600 hover:text-cyan-700 hover:underline">
              Crear Nuevo Usuario
            </a>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Información del Sistema</h3>
          <p className="text-gray-600">Sistema de gestión de usuarios desarrollado con Next.js y MySQL</p>
          <div className="mt-4 text-sm text-gray-500">
            <p>
              Rol actual: <span className="font-medium text-gray-700">{user.role_name}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
