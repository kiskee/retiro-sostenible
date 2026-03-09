"use server"

import { redirect } from "next/navigation"
import { createSession, loginApi, deleteSession } from "@/lib/auth"

export type LoginState = { error?: string } | null

export async function login(_prevState: LoginState, formData: FormData): Promise<LoginState> {
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  // Llamada real al backend
  const result = await loginApi(email, password)

  if (!result.success || !result.session) {
    return { error: result.message || "Credenciales inválidas" }
  }

  // Guardar sesión con los datos del usuario y tokens
  await createSession(result.session)

  redirect("/dashboard")
}

export async function logout() {
  await deleteSession()
  redirect("/login")
}
