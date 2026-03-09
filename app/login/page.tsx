import { getSession } from "@/lib/auth"
import { redirect } from "next/navigation"
import { LoginForm } from "./login-form"
import Image from "next/image"

export default async function LoginPage() {
  const session = await getSession()
  if (session) {
    redirect("/dashboard")
  }

  return (
    <main className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary flex-col justify-between p-12">
        <div className="flex items-center gap-3">
          <div className="w-20 h-20 bg-primary-foreground/20 rounded-lg flex items-center justify-center overflow-hidden p-2">
            <Image src="/logo.png" alt="Logo" width={64} height={64} className="object-contain" />
          </div>
          <span className="text-xl font-semibold text-primary-foreground">
            Tracker Sostenible
          </span>
        </div>
        
        <div className="space-y-6">
          <h1 className="text-4xl font-bold text-primary-foreground leading-tight text-balance">
           Invierte en datos. Construye un futuro sostenible.
          </h1>
          <p className="text-primary-foreground/80 text-lg">
            Monitorea el mercado, analiza tendencias y toma decisiones con impacto real.
          </p>
        </div>
        
        <p className="text-primary-foreground/60 text-sm">
         Cada operación cuenta para el planeta.
        </p>
      </div>
      
      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-sm">
          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center justify-center gap-3 mb-10">
            <div className="w-20 h-20 bg-primary rounded-lg flex items-center justify-center overflow-hidden p-2">
              <Image src="/logo.png" alt="Logo" width={64} height={64} className="object-contain" />
            </div>
            <span className="text-xl font-semibold text-foreground">
              Tracker Sostenible
            </span>
          </div>
          
          <div className="text-center lg:text-left mb-8">
            <h2 className="text-2xl font-bold text-foreground">
              Bienvenido de nuevo
            </h2>
            <p className="text-muted-foreground mt-2">
              Ingresa tus credenciales para continuar
            </p>
          </div>
          
          <LoginForm />
        </div>
      </div>
    </main>
  )
}
