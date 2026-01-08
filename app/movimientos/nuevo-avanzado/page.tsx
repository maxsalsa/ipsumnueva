"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { X, ChevronDown, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

type Chip = { id: string; label: string }

export default function NuevoMovimientoAvanzado() {
  const router = useRouter()
  const [tipos, setTipos] = useState<Chip[]>([
    { id: "1", label: "Administrativo" },
    { id: "2", label: "Materiales" },
  ])
  const [asignados, setAsignados] = useState<Chip[]>([
    { id: "1", label: "Felipe Mercedes Torelli" },
    { id: "2", label: "Administrativo IPSUM" },
  ])
  const [plantilla, setPlantilla] = useState("Compra #1 - Plantilla")
  const [monto, setMonto] = useState("₵568 750")
  const [fecha, setFecha] = useState("12/02/2024")
  const [mostrarDetalles, setMostrarDetalles] = useState(false)

  const removeChip = (list: Chip[], setList: (chips: Chip[]) => void, id: string) => {
    setList(list.filter((chip) => chip.id !== id))
  }

  const detallesPlantilla = [
    { cantidad: 1250, medida: "Unidad", articulo: "Block", valor: "₵455", total: "₵568 750" },
    { cantidad: 1250, medida: "Unidad", articulo: "Varilla", valor: "₵455", total: "₵568 750" },
    { cantidad: 1250, medida: "Varas", articulo: "Varas", valor: "₵455", total: "₵568 750" },
    { cantidad: 1250, medida: "Unidad", articulo: "Zinc", valor: "₵455", total: "₵568 750" },
    { cantidad: 1250, medida: "Kilo", articulo: "Clavos", valor: "₵455", total: "₵568 750" },
  ]

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-4">
        <div className="flex items-center gap-3 max-w-6xl mx-auto">
          <Link href="/">
            <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-semibold">Ingresar Movimientos</h1>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4">
        <div className="grid md:grid-cols-2 gap-4">
          {/* Left Column - Form */}
          <div className="space-y-4">
            <Card className="p-6 space-y-6">
              {/* Tipo */}
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Tipo</Label>
                <div className="flex flex-wrap gap-2 p-3 border rounded-lg bg-gray-50">
                  {tipos.map((chip) => (
                    <div
                      key={chip.id}
                      className="flex items-center gap-2 bg-white border border-primary text-primary px-3 py-1 rounded-full text-sm"
                    >
                      <span>{chip.label}</span>
                      <button onClick={() => removeChip(tipos, setTipos, chip.id)}>
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                  <button className="text-primary text-sm">+ Agregar</button>
                </div>
              </div>

              {/* Asignar a */}
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Asignar a</Label>
                <div className="space-y-2">
                  <ChevronDown className="h-4 w-4 absolute right-3 top-3 text-muted-foreground" />
                  {asignados.map((chip) => (
                    <div
                      key={chip.id}
                      className="flex items-center justify-between gap-2 p-3 border rounded-lg bg-gray-50"
                    >
                      <span className="text-sm">{chip.label}</span>
                      <button onClick={() => removeChip(asignados, setAsignados, chip.id)}>
                        <X className="h-4 w-4 text-red-600" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Plantilla */}
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Plantilla</Label>
                <div className="relative">
                  <Input value={plantilla} onChange={(e) => setPlantilla(e.target.value)} className="bg-gray-50 pr-8" />
                  <ChevronDown className="h-4 w-4 absolute right-3 top-3 text-muted-foreground" />
                </div>
              </div>

              {/* Monto */}
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Monto</Label>
                <Input value={monto} onChange={(e) => setMonto(e.target.value)} className="bg-gray-50" />
              </div>

              {/* Fecha */}
              <div className="space-y-2">
                <Label className="text-sm text-muted-foreground">Fecha</Label>
                <Input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} className="bg-gray-50" />
              </div>
            </Card>

            <Button className="w-full h-12 text-lg bg-primary hover:bg-primary/90">Ingresar</Button>
          </div>

          {/* Right Column - Detalles Plantilla */}
          <Card className="p-6 space-y-4">
            <h2 className="text-lg font-semibold text-primary text-center">Detalles Plantilla Compra #1</h2>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b">
                  <tr className="text-primary">
                    <th className="text-left py-2 px-2">Cantidad</th>
                    <th className="text-left py-2 px-2">Medida</th>
                    <th className="text-left py-2 px-2">Artículo</th>
                    <th className="text-right py-2 px-2">Valor</th>
                    <th className="text-right py-2 px-2">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {detallesPlantilla.map((item, idx) => (
                    <tr key={idx} className="border-b">
                      <td className="py-2 px-2">{item.cantidad}</td>
                      <td className="py-2 px-2">{item.medida}</td>
                      <td className="py-2 px-2">{item.articulo}</td>
                      <td className="text-right py-2 px-2">{item.valor}</td>
                      <td className="text-right py-2 px-2">{item.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="space-y-2 pt-4 border-t">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subt Total</span>
                <span className="text-primary">₵5 8987 365</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Flete</span>
                <span className="text-primary">₵8 750</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">I.V.A</span>
                <span className="text-primary">₵56 987</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Ferretería Arias</span>
                <span></span>
              </div>
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span className="text-red-600">₵568 750</span>
              </div>
            </div>

            <Button className="w-full h-12 text-lg bg-primary hover:bg-primary/90">Confirmar Plantilla</Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
