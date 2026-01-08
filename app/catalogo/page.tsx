import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AppLayout } from "@/components/layout/app-layout"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card } from "@/components/ui/card"

const partes = [
  { id: 1, codigo: "PT-001", nombre: "Tornillo M8", categoria: "Ferretería", stock: 150, precio: "$2.50" },
  { id: 2, codigo: "PT-002", nombre: "Rodamiento 6205", categoria: "Rodamientos", stock: 45, precio: "$15.00" },
  { id: 3, codigo: "PT-003", nombre: "Filtro de Aceite", categoria: "Filtros", stock: 28, precio: "$35.00" },
  { id: 4, codigo: "PT-004", nombre: "Cable 12AWG", categoria: "Eléctrico", stock: 200, precio: "$1.25" },
  { id: 5, codigo: "PT-005", nombre: "Junta Tórica", categoria: "Sellos", stock: 85, precio: "$5.00" },
]

export default function CatalogoPage() {
  return (
    <AppLayout title="Catálogo de Partes" showBackButton backHref="/bienvenida">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-2xl font-bold">Inventario de Partes</h2>
          <Link href="/catalogo/crear">
            <Button>Agregar Parte</Button>
          </Link>
        </div>

        {/* Mobile Card View */}
        <div className="block md:hidden space-y-4">
          {partes.map((parte) => (
            <Card key={parte.id} className="p-4">
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold">{parte.nombre}</p>
                    <p className="text-sm text-muted-foreground">{parte.codigo}</p>
                  </div>
                  <p className="font-bold text-primary">{parte.precio}</p>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{parte.categoria}</span>
                  <span className={parte.stock < 50 ? "text-destructive font-medium" : "text-muted-foreground"}>
                    Stock: {parte.stock}
                  </span>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    Ver
                  </Button>
                  <Button variant="secondary" size="sm" className="flex-1">
                    Editar
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Desktop Table View */}
        <Card className="hidden md:block overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Código</TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Categoría</TableHead>
                <TableHead className="text-right">Stock</TableHead>
                <TableHead className="text-right">Precio</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {partes.map((parte) => (
                <TableRow key={parte.id}>
                  <TableCell className="font-mono text-sm">{parte.codigo}</TableCell>
                  <TableCell className="font-medium">{parte.nombre}</TableCell>
                  <TableCell>{parte.categoria}</TableCell>
                  <TableCell className={`text-right ${parte.stock < 50 ? "text-destructive font-semibold" : ""}`}>
                    {parte.stock}
                  </TableCell>
                  <TableCell className="text-right font-semibold">{parte.precio}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex gap-2 justify-end">
                      <Button variant="outline" size="sm">
                        Ver
                      </Button>
                      <Button variant="secondary" size="sm">
                        Editar
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </AppLayout>
  )
}
