import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AppLayout } from "@/components/layout/app-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const generadores = [
  { id: 1, nombre: "Generador A", modelo: "GAX-100", estado: "Activo" },
  { id: 2, nombre: "Generador B", modelo: "GAX-200", estado: "Mantenimiento" },
  { id: 3, nombre: "Morsa C", modelo: "MOR-150", estado: "Activo" },
  { id: 4, nombre: "Morsa D", modelo: "MOR-250", estado: "Inactivo" },
  { id: 5, nombre: "Generador E", modelo: "GAX-300", estado: "Activo" },
]

export default function GeneradoresPage() {
  return (
    <AppLayout title="Generadores / Morsas" showBackButton backHref="/bienvenida">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Lista de Equipos</h2>
          <Link href="/generadores/crear">
            <Button>Agregar Nuevo</Button>
          </Link>
        </div>

        <div className="grid gap-4">
          {generadores.map((gen) => (
            <Card key={gen.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">{gen.nombre}</CardTitle>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      gen.estado === "Activo"
                        ? "bg-green-100 text-green-700"
                        : gen.estado === "Mantenimiento"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {gen.estado}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">Modelo: {gen.modelo}</p>
                <div className="flex gap-2">
                  <Link href={`/generadores/${gen.id}`} className="flex-1">
                    <Button variant="outline" className="w-full bg-transparent" size="sm">
                      Ver Detalles
                    </Button>
                  </Link>
                  <Link href={`/generadores/${gen.id}/editar`} className="flex-1">
                    <Button variant="secondary" className="w-full" size="sm">
                      Editar
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  )
}
