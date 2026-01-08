import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AppLayout } from "@/components/layout/app-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const renovaciones = [
  { id: 1, equipo: "Generador A", fecha: "2025-02-15", tipo: "Mantenimiento Preventivo", estado: "Pendiente" },
  { id: 2, equipo: "Morsa C", fecha: "2025-01-28", tipo: "Renovación de Partes", estado: "En Proceso" },
  { id: 3, equipo: "Generador E", fecha: "2025-01-10", tipo: "Inspección", estado: "Completado" },
]

export default function RenovacionesPage() {
  return (
    <AppLayout title="Renovaciones" showBackButton backHref="/bienvenida">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Agregar Renovaciones</h2>
          <Link href="/renovaciones/crear">
            <Button>Nueva Renovación</Button>
          </Link>
        </div>

        <div className="grid gap-4">
          {renovaciones.map((ren) => (
            <Card key={ren.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <CardTitle className="text-lg">{ren.equipo}</CardTitle>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      ren.estado === "Completado"
                        ? "bg-green-100 text-green-700"
                        : ren.estado === "En Proceso"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {ren.estado}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-muted-foreground">Tipo:</p>
                    <p className="font-medium">{ren.tipo}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Fecha:</p>
                    <p className="font-medium">{ren.fecha}</p>
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" className="flex-1 bg-transparent" size="sm">
                    Ver Detalles
                  </Button>
                  <Button variant="secondary" className="flex-1" size="sm">
                    Editar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  )
}
