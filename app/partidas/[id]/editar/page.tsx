"use client"

import type React from "react"

import { useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { AppLayout } from "@/components/layout/app-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function EditarPartidaPage() {
  const router = useRouter()
  const params = useParams()
  const [formData, setFormData] = useState({
    descripcion: "Instalación eléctrica",
    cantidad: "15",
    unidad: "pza",
    precioUnitario: "$150.00",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Updating partida:", params.id, formData)
    alert("Partida actualizada exitosamente")
    router.push("/partidas")
  }

  const handleDelete = () => {
    if (confirm("¿Estás seguro de que deseas eliminar esta partida?")) {
      console.log("[v0] Deleting partida:", params.id)
      alert("Partida eliminada")
      router.push("/partidas")
    }
  }

  return (
    <AppLayout title="Editar Partida" showBackButton backHref="/partidas">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Editar Partida</CardTitle>
            <CardDescription>Modifica los datos de la partida</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="descripcion">Descripción</Label>
                <Input
                  id="descripcion"
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cantidad">Cantidad</Label>
                  <Input
                    id="cantidad"
                    type="number"
                    value={formData.cantidad}
                    onChange={(e) => setFormData({ ...formData, cantidad: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="unidad">Unidad</Label>
                  <Select
                    value={formData.unidad}
                    onValueChange={(value) => setFormData({ ...formData, unidad: value })}
                  >
                    <SelectTrigger id="unidad">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pza">Pieza</SelectItem>
                      <SelectItem value="kg">Kilogramo</SelectItem>
                      <SelectItem value="m">Metro</SelectItem>
                      <SelectItem value="lts">Litros</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="precio">Precio Unitario</Label>
                <Input
                  id="precio"
                  value={formData.precioUnitario}
                  onChange={(e) => setFormData({ ...formData, precioUnitario: e.target.value })}
                  required
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button type="submit" className="flex-1">
                  Guardar Cambios
                </Button>
                <Button type="button" variant="outline" className="flex-1 bg-transparent" onClick={() => router.back()}>
                  Volver Atrás
                </Button>
              </div>

              <Button type="button" variant="destructive" className="w-full" onClick={handleDelete}>
                Eliminar Partida
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
