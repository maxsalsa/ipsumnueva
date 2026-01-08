"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AppLayout } from "@/components/layout/app-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CrearPartidaModal } from "@/components/modals/crear-partida-modal"
import Link from "next/link"

const partidas = [
  { id: 1, descripcion: "Instalación eléctrica", cantidad: 15, unidad: "pza", precio: "$150.00", total: "$2,250.00" },
  { id: 2, descripcion: 'Tubería PVC 2"', cantidad: 50, unidad: "m", precio: "$12.50", total: "$625.00" },
  { id: 3, descripcion: "Pintura vinílica", cantidad: 20, unidad: "lts", precio: "$85.00", total: "$1,700.00" },
]

export default function PartidasPage() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <AppLayout title="Partidas" showBackButton backHref="/bienvenida">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Lista de Partidas</h2>
          <Button onClick={() => setModalOpen(true)}>Crear Partida</Button>
        </div>

        <div className="grid gap-4">
          {partidas.map((partida) => (
            <Card key={partida.id}>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">{partida.descripcion}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div>
                    <p className="text-muted-foreground">Cantidad</p>
                    <p className="font-medium">
                      {partida.cantidad} {partida.unidad}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Precio</p>
                    <p className="font-medium">{partida.precio}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Total</p>
                    <p className="font-semibold text-primary">{partida.total}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Link href={`/partidas/${partida.id}/editar`} className="flex-1">
                    <Button variant="secondary" size="sm" className="w-full">
                      Editar
                    </Button>
                  </Link>
                  <Button variant="destructive" size="sm" className="flex-1">
                    Eliminar
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <CrearPartidaModal open={modalOpen} onOpenChange={setModalOpen} onSuccess={() => console.log("[v0] Success")} />
      </div>
    </AppLayout>
  )
}
