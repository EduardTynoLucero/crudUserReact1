import bcrypt from "bcryptjs"
import { cookies } from "next/headers"
import { query } from "./db"
import type { User } from "./db"

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10)
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

export async function createSession(userId: number): Promise<string> {
  const sessionId = crypto.randomUUID()
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours

  await query("INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)", [sessionId, userId, expiresAt])

  const cookieStore = await cookies()
  cookieStore.set("session", sessionId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: expiresAt,
  })

  return sessionId
}

export async function getSession(): Promise<User | null> {
  const cookieStore = await cookies()
  const sessionId = cookieStore.get("session")?.value

  if (!sessionId) return null

  const sessions = (await query(
    `SELECT s.*, u.*, r.name as role_name 
     FROM sessions s 
     JOIN users u ON s.user_id = u.id 
     JOIN roles r ON u.role_id = r.id 
     WHERE s.id = ? AND s.expires_at > NOW()`,
    [sessionId],
  )) as any[]

  if (sessions.length === 0) return null

  return sessions[0] as User
}

export async function deleteSession(): Promise<void> {
  const cookieStore = await cookies()
  const sessionId = cookieStore.get("session")?.value

  if (sessionId) {
    await query("DELETE FROM sessions WHERE id = ?", [sessionId])
  }

  cookieStore.delete("session")
}

export async function requireAuth(): Promise<User> {
  const user = await getSession()
  if (!user) {
    throw new Error("Authentication required")
  }
  return user
}
