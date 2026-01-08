"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AppLayout } from "@/components/layout/app-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Upload } from "lucide-react"

export default function CargarInformacionPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0])
    }
  }

  const handleUpload = () => {
    if (selectedFile) {
      console.log("[v0] Uploading file:", selectedFile.name)
      // Simular carga
      alert(`Archivo "${selectedFile.name}" cargado exitosamente`)
      setSelectedFile(null)
    }
  }

  return (
    <AppLayout title="Cargar Información" showBackButton backHref="/bienvenida">
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Importar Datos</CardTitle>
            <CardDescription>Carga archivos Excel, CSV o JSON para importar información al sistema</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="file-upload">Seleccionar Archivo</Label>
              <div className="flex items-center gap-4">
                <Input
                  id="file-upload"
                  type="file"
                  onChange={handleFileChange}
                  accept=".xlsx,.xls,.csv,.json"
                  className="flex-1"
                />
              </div>
              {selectedFile && (
                <p className="text-sm text-muted-foreground">Archivo seleccionado: {selectedFile.name}</p>
              )}
            </div>

            <div className="border-2 border-dashed border-border rounded-lg p-12 text-center">
              <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-sm text-muted-foreground mb-2">
                Arrastra y suelta tu archivo aquí, o haz clic para seleccionar
              </p>
              <p className="text-xs text-muted-foreground">Formatos soportados: XLSX, XLS, CSV, JSON</p>
            </div>

            <div className="flex gap-3">
              <Button onClick={handleUpload} disabled={!selectedFile} className="flex-1">
                Cargar Archivo
              </Button>
              <Button variant="outline" onClick={() => setSelectedFile(null)} className="flex-1">
                Cancelar
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
