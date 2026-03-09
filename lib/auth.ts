import { cookies } from "next/headers"
import { redirect } from "next/navigation"

const API_URL = "https://rhkcsxwgj8.execute-api.us-east-1.amazonaws.com"
const SESSION_COOKIE_NAME = "session"

export interface User {
  id: string
  email: string
  picture: string
  name: string
}

export interface Session {
  user: User
  accessToken: string
  refreshToken: string
}

export interface ApiLoginResponse {
  user: User
  accessToken: string
  refreshToken: string
}

export interface LoginResult {
  success: boolean
  session?: Session
  message?: string
}

// Llamar al endpoint de login real
export async function loginApi(email: string, password: string): Promise<LoginResult> {
  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    })

    const data: ApiLoginResponse = await response.json()

    if (!response.ok) {
      return { 
        success: false, 
        message: (data as unknown as { message?: string }).message || "Error de autenticación" 
      }
    }

    return { 
      success: true, 
      session: {
        user: data.user,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken
      }
    }
  } catch (error) {
    return { 
      success: false, 
      message: "Error de conexión con el servidor" 
    }
  }
}

// Crear sesión (cookie HTTP-only)
export async function createSession(session: Session) {
  const cookieStore = await cookies()
  const sessionData = Buffer.from(JSON.stringify(session)).toString("base64")
  
  cookieStore.set(SESSION_COOKIE_NAME, sessionData, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 7 días
    path: "/"
  })
}

// Validar que la sesión tenga la estructura correcta
function isValidSession(data: unknown): data is Session {
  if (!data || typeof data !== "object") return false
  const session = data as Record<string, unknown>
  
  if (!session.user || typeof session.user !== "object") return false
  if (!session.accessToken || typeof session.accessToken !== "string") return false
  if (!session.refreshToken || typeof session.refreshToken !== "string") return false
  
  const user = session.user as Record<string, unknown>
  if (typeof user.id !== "string") return false
  if (typeof user.email !== "string") return false
  if (typeof user.name !== "string") return false
  
  return true
}

// Obtener sesión actual
export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)
  
  if (!sessionCookie?.value) return null
  
  try {
    const data = JSON.parse(Buffer.from(sessionCookie.value, "base64").toString())
    
    // Validar estructura de la sesión
    if (!isValidSession(data)) {
      // Sesión con formato antiguo/inválido, eliminarla
      await deleteSession()
      return null
    }
    
    return data
  } catch {
    return null
  }
}

// Eliminar sesión
export async function deleteSession() {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE_NAME)
}

// Proteger página (usar en Server Components)
export async function requireAuth(): Promise<Session> {
  const session = await getSession()
  if (!session) {
    redirect("/login")
  }
  return session
}
