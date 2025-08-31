import mysql from "mysql2/promise"

const dbConfig = {
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "tynolucero",
  database: process.env.DB_NAME || "user_management",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
}

let pool: mysql.Pool | null = null

export function getPool() {
  if (!pool) {
    pool = mysql.createPool(dbConfig)
  }
  return pool
}

export async function query(sql: string, params?: any[]) {
  const connection = getPool()
  const [results] = await connection.execute(sql, params)
  return results
}

export interface User {
  id: number
  username: string
  email: string
  full_name: string
  role_id: number
  role_name?: string
  is_active: boolean
  created_at: Date
  updated_at: Date
}

export interface Role {
  id: number
  name: string
  description: string
  created_at: Date
  updated_at: Date
}

export interface Permission {
  id: number
  name: string
  description: string
  created_at: Date
}
