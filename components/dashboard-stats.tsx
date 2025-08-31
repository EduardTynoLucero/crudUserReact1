import { query } from "@/lib/db"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Shield, UserCheck } from "lucide-react"

export default async function DashboardStats() {
  const [userCount, roleCount, activeUserCount] = (await Promise.all([
    query("SELECT COUNT(*) as count FROM users"),
    query("SELECT COUNT(*) as count FROM roles"),
    query("SELECT COUNT(*) as count FROM users WHERE is_active = TRUE"),
  ])) as any[]

  const stats = [
    {
      title: "Total Usuarios",
      value: userCount[0].count,
      icon: Users,
      description: "Usuarios registrados",
    },
    {
      title: "Usuarios Activos",
      value: activeUserCount[0].count,
      icon: UserCheck,
      description: "Usuarios activos",
    },
    {
      title: "Roles",
      value: roleCount[0].count,
      icon: Shield,
      description: "Roles configurados",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
