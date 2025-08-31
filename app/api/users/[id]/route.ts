import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/db"
import bcrypt from "bcryptjs"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const userId = params.id
    const users = await query(
      `
      SELECT u.*, r.name as role_name 
      FROM users u 
      LEFT JOIN roles r ON u.role_id = r.id 
      WHERE u.id = ?
    `,
      [userId],
    )

    if (users.length === 0) {
      return NextResponse.json({ error: "Usuario no encontrado" }, { status: 404 })
    }

    return NextResponse.json({ user: users[0] })
  } catch (error) {
    console.error("Error fetching user:", error)
    return NextResponse.json({ error: "Error al obtener usuario" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const userId = params.id
    const { username, email, password, full_name, role_id, is_active } = await request.json()

    // Validaciones
    if (!username || !email || !full_name || !role_id) {
      return NextResponse.json({ error: "Todos los campos son requeridos" }, { status: 400 })
    }

    // Verificar si el usuario existe
    const existingUsers = await query("SELECT id FROM users WHERE id = ?", [userId])
    if (existingUsers.length === 0) {
      return NextResponse.json({ error: "Usuario no encontrado" }, { status: 404 })
    }

    // Verificar si username/email ya existen en otros usuarios
    const duplicateUsers = await query("SELECT id FROM users WHERE (username = ? OR email = ?) AND id != ?", [
      username,
      email,
      userId,
    ])
    if (duplicateUsers.length > 0) {
      return NextResponse.json({ error: "El usuario o email ya existe" }, { status: 400 })
    }

    let updateQuery = "UPDATE users SET username = ?, email = ?, full_name = ?, role_id = ?, is_active = ? WHERE id = ?"
    let updateParams = [username, email, full_name, role_id, is_active !== undefined ? is_active : true, userId]

    // Si se proporciona nueva contraseña
    if (password && password.trim() !== "") {
      if (password.length < 6) {
        return NextResponse.json({ error: "La contraseña debe tener al menos 6 caracteres" }, { status: 400 })
      }
      const hashedPassword = await bcrypt.hash(password, 10)
      updateQuery =
        "UPDATE users SET username = ?, email = ?, password_hash = ?, full_name = ?, role_id = ?, is_active = ? WHERE id = ?"
      updateParams = [
        username,
        email,
        hashedPassword,
        full_name,
        role_id,
        is_active !== undefined ? is_active : true,
        userId,
      ]
    }

    await query(updateQuery, updateParams)

    return NextResponse.json({ message: "Usuario actualizado exitosamente" })
  } catch (error) {
    console.error("Error updating user:", error)
    return NextResponse.json({ error: "Error al actualizar usuario" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const userId = params.id

    // Verificar si el usuario existe
    const existingUsers = await query("SELECT id FROM users WHERE id = ?", [userId])
    if (existingUsers.length === 0) {
      return NextResponse.json({ error: "Usuario no encontrado" }, { status: 404 })
    }

    // Eliminar usuario
    await query("DELETE FROM users WHERE id = ?", [userId])

    return NextResponse.json({ message: "Usuario eliminado exitosamente" })
  } catch (error) {
    console.error("Error deleting user:", error)
    return NextResponse.json({ error: "Error al eliminar usuario" }, { status: 500 })
  }
}
