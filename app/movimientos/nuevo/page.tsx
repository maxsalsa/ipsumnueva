"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { TurnstileWidget } from "@/components/turnstile-widget"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function NuevoMovimiento() {
  const router = useRouter()
  const [tipo, setTipo] = useState<"gasto" | "ingreso">("gasto")
  const [detalle, setDetalle] = useState("")
  const [descripcion, setDescripcion] = useState("")
  const [proyecto, setProyecto] = useState("")
  const [fecha, setFecha] = useState("")
  const [monto, setMonto] = useState("")
  const [turnstileReset, setTurnstileReset] = useState(0)

  const handleGuardar = () => {
    setTurnstileReset((n) => n + 1)
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-4">
        <div className="flex items-center gap-3 max-w-md mx-auto">
          <Link href="/">
            <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-semibold">Ingresar Movimientos</h1>
        </div>
      </div>

      {/* Form Content */}
      <div className="max-w-md mx-auto p-4 space-y-6">
        {/* Tabs Gasto/Ingreso */}
        <div className="grid grid-cols-2 gap-2 bg-white p-1 rounded-lg shadow-sm">
          <button
            onClick={() => setTipo("gasto")}
            className={`py-3 px-4 rounded-md font-medium transition-colors ${
              tipo === "gasto" ? "bg-gray-100 text-foreground" : "bg-white text-muted-foreground hover:text-foreground"
            }`}
          >
            Gasto
          </button>
          <button
            onClick={() => setTipo("ingreso")}
            className={`py-3 px-4 rounded-md font-medium transition-colors ${
              tipo === "ingreso"
                ? "bg-primary text-primary-foreground"
                : "bg-white text-muted-foreground hover:text-foreground"
            }`}
          >
            Ingreso
          </button>
        </div>

        {/* Form Fields */}
        <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="detalle" className="text-muted-foreground text-sm">
              Detalle
            </Label>
            <Input
              id="detalle"
              placeholder="Pago Mutual"
              value={detalle}
              onChange={(e) => setDetalle(e.target.value)}
              className="bg-gray-50 border-gray-200"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="descripcion" className="text-muted-foreground text-sm">
              Descripción
            </Label>
            <Textarea
              id="descripcion"
              placeholder="Pago mutual para el proyecto..."
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              className="bg-gray-50 border-gray-200 min-h-[80px]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="proyecto" className="text-muted-foreground text-sm">
              Proyecto asignado
            </Label>
            <Input
              id="proyecto"
              placeholder="Proyecto ... (Precargado)"
              value={proyecto}
              onChange={(e) => setProyecto(e.target.value)}
              className="bg-gray-50 border-gray-200"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="fecha" className="text-muted-foreground text-sm">
              Fecha de ingreso
            </Label>
            <Input
              id="fecha"
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              className="bg-gray-50 border-gray-200"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="monto" className="text-muted-foreground text-sm">
              Monto
            </Label>
            <Input
              id="monto"
              type="text"
              placeholder="$ 1,200"
              value={monto}
              onChange={(e) => setMonto(e.target.value)}
              className="bg-gray-50 border-gray-200"
            />
          </div>
          <div className="pt-2">
            <TurnstileWidget action="financial_entry" resetSignal={turnstileReset} />
          </div>
        </div>

        {/* Guardar Button */}
        <Button onClick={handleGuardar} className="w-full h-12 text-lg bg-primary hover:bg-primary/90">
          Guardar
        </Button>
      </div>
    </div>
  )
}
