"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Plus } from "lucide-react"
import Link from "next/link"

export default function AdminHome() {
  const [currentMonth] = useState("Octubre")
  const [currentYear] = useState("2025")

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-4 text-center">
        <h1 className="text-xl font-semibold">Admin(Felipe) Home</h1>
      </div>

      {/* Main Content */}
      <div className="p-4 max-w-md mx-auto space-y-6">
        {/* Date Display */}
        <div className="text-center py-4">
          <div className="text-muted-foreground text-sm">{currentYear}</div>
          <div className="text-3xl font-bold text-foreground">{currentMonth}</div>
        </div>

        {/* Balance Card */}
        <Card className="p-6 space-y-4">
          {/* Income/Expense Summary */}
          <div className="flex justify-between items-center text-lg">
            <div className="text-red-600 font-semibold">₵ -900 780</div>
            <div className="text-green-600 font-semibold">₵ +450 970</div>
          </div>

          {/* Total Balance */}
          <div className="text-center">
            <div className="text-3xl font-bold text-red-600">₵ -449 810</div>
          </div>

          {/* Category Breakdown */}
          <div className="space-y-3 pt-4 border-t">
            <div className="flex justify-between items-center">
              <span className="text-foreground">Administrativos:</span>
              <span className="text-red-600 font-semibold">₵ -560 000</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-foreground">Proyectos:</span>
              <span className="text-green-600 font-semibold">₵ +275 000</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-foreground">Otros:</span>
              <span className="text-red-600 font-semibold">₵ -15 000</span>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Link href="/movimientos" className="block">
            <Button className="w-full h-12 text-lg bg-primary hover:bg-primary/90">Movimientos</Button>
          </Link>
          <Link href="/proyectos" className="block">
            <Button className="w-full h-12 text-lg bg-primary hover:bg-primary/90">Proyectos</Button>
          </Link>
        </div>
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
