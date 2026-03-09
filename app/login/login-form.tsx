"use client"

import { useActionState } from "react"
import { login, type LoginState } from "./actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Mail, Lock } from "lucide-react"

export function LoginForm() {
  const [state, formAction, isPending] = useActionState<LoginState, FormData>(login, null)

  return (
    <form action={formAction} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="email" className="text-foreground font-medium">
          Correo electrónico
        </Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="tu@email.com"
            required
            autoComplete="email"
            className="pl-10 h-11 bg-card"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="password" className="text-foreground font-medium">
          Contraseña
        </Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="••••••••"
            required
            autoComplete="current-password"
            className="pl-10 h-11 bg-card"
          />
        </div>
      </div>

      {state?.error && (
        <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-lg">
          {state.error}
        </div>
      )}

      <Button 
        type="submit" 
        className="w-full h-11 font-medium" 
        disabled={isPending}
      >
        {isPending ? "Ingresando..." : "Iniciar Sesión"}
      </Button>
    </form>
  )
}
