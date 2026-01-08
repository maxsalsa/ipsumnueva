"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Plus } from "lucide-react"
import Link from "next/link"

export default function ProyectosPage() {
  const proyectos = [
    {
      id: 1,
      nombre: "Proyecto A (Precargado)",
      descripcion: "Construcción de edificio",
      presupuesto: "₵ 5,000,000",
      gastado: "₵ 3,200,000",
    },
    {
      id: 2,
      nombre: "Proyecto B",
      descripcion: "Remodelación de oficinas",
      presupuesto: "₵ 2,500,000",
      gastado: "₵ 1,800,000",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-4">
        <div className="flex items-center gap-3 max-w-4xl mx-auto">
          <Link href="/">
            <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-semibold">Proyectos</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-4">
        {proyectos.map((proyecto) => (
          <Card key={proyecto.id} className="p-4">
            <div className="space-y-3">
              <div>
                <h3 className="font-semibold text-lg">{proyecto.nombre}</h3>
                <p className="text-sm text-muted-foreground">{proyecto.descripcion}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-muted-foreground">Presupuesto</div>
                  <div className="font-semibold text-primary">{proyecto.presupuesto}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Gastado</div>
                  <div className="font-semibold text-red-600">{proyecto.gastado}</div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Floating Action Button */}
      <Link href="/proyectos/nuevo">
        <Button
          size="icon"
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg bg-primary hover:bg-primary/90"
        >
          <Plus className="h-6 w-6" />
        </Button>
      </Link>
    </div>
  )
}
