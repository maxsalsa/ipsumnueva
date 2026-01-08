"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { AppLayout } from "@/components/layout/app-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

export default function CrearRenovacionPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    equipo: "",
    fecha: "",
    tipo: "",
    descripcion: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Creating renovation:", formData)
    alert("Renovación creada exitosamente")
    router.push("/renovaciones")
  }

  return (
    <AppLayout title="Nueva Renovación" showBackButton backHref="/renovaciones">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Crear Renovación</CardTitle>
            <CardDescription>Programa un nuevo mantenimiento o renovación</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="equipo">Equipo</Label>
                <Select value={formData.equipo} onValueChange={(value) => setFormData({ ...formData, equipo: value })}>
                  <SelectTrigger id="equipo">
                    <SelectValue placeholder="Seleccionar equipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Generador A">Generador A</SelectItem>
                    <SelectItem value="Generador B">Generador B</SelectItem>
                    <SelectItem value="Morsa C">Morsa C</SelectItem>
                    <SelectItem value="Morsa D">Morsa D</SelectItem>
                    <SelectItem value="Generador E">Generador E</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="fecha">Fecha</Label>
                <Input
                  id="fecha"
                  type="date"
                  value={formData.fecha}
                  onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tipo">Tipo de Renovación</Label>
                <Select value={formData.tipo} onValueChange={(value) => setFormData({ ...formData, tipo: value })}>
                  <SelectTrigger id="tipo">
                    <SelectValue placeholder="Seleccionar tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Mantenimiento Preventivo">Mantenimiento Preventivo</SelectItem>
                    <SelectItem value="Renovación de Partes">Renovación de Partes</SelectItem>
                    <SelectItem value="Inspección">Inspección</SelectItem>
                    <SelectItem value="Reparación">Reparación</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="descripcion">Descripción</Label>
                <Textarea
                  id="descripcion"
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  placeholder="Detalles adicionales del mantenimiento o renovación"
                  rows={4}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="submit" className="flex-1">
                  Guardar
                </Button>
                <Button type="button" variant="destructive" className="flex-1" onClick={() => router.back()}>
                  Cancelar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
