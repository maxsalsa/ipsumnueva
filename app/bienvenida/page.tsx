import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AppLayout } from "@/components/layout/app-layout"

export default function BienvenidaPage() {
  return (
    <AppLayout title="Bienvenida" showBackButton backHref="/">
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">¡Bienvenido!</h2>
          <p className="text-xl text-muted-foreground max-w-md mx-auto">Selecciona una opción para continuar</p>
        </div>

        <div className="w-full max-w-sm space-y-4">
          <Link href="/generadores" className="block">
            <Button className="w-full h-14 text-lg" size="lg">
              Generadores / Morsas
            </Button>
          </Link>

          <Link href="/renovaciones" className="block">
            <Button className="w-full h-14 text-lg" size="lg">
              Agregar Renovaciones
            </Button>
          </Link>

          <Link href="/catalogo" className="block">
            <Button className="w-full h-14 text-lg" size="lg">
              Catálogo de Partes
            </Button>
          </Link>

          <Link href="/partidas" className="block">
            <Button className="w-full h-14 text-lg" size="lg">
              Partidas
            </Button>
          </Link>

          <Link href="/cargar-informacion" className="block">
            <Button className="w-full h-14 text-lg" variant="secondary">
              Cargar Información
            </Button>
          </Link>
        </div>
      </div>
    </AppLayout>
  )
}
