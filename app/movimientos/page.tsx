"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Plus } from "lucide-react"
import Link from "next/link"

export default function MovimientosPage() {
  const movimientos = [
    {
      id: 1,
      detalle: "Pago Mutual",
      descripcion: "Pago mutual para el proyecto...",
      proyecto: "Proyecto A",
      fecha: "12/02/2024",
      monto: "$ 1,200",
      tipo: "gasto",
    },
    {
      id: 2,
      detalle: "Ingreso por venta",
      descripcion: "Venta de materiales",
      proyecto: "Proyecto B",
      fecha: "15/02/2024",
      monto: "$ 2,500",
      tipo: "ingreso",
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
          <h1 className="text-xl font-semibold">Movimientos</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-4">
        {movimientos.map((mov) => (
          <Card key={mov.id} className="p-4">
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{mov.detalle}</h3>
                  <p className="text-sm text-muted-foreground">{mov.descripcion}</p>
                </div>
                <span className={`font-semibold ${mov.tipo === "ingreso" ? "text-green-600" : "text-red-600"}`}>
                  {mov.monto}
                </span>
              </div>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>{mov.proyecto}</span>
                <span>{mov.fecha}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Floating Action Button */}
      <Link href="/movimientos/nuevo">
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
