
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Product } from "../products/ProductCard"
import { useState, useEffect } from "react"
import { supabase } from "@/integrations/supabase/client"
import { toast } from "sonner"

interface MachineCalculatorProps {
  products: Product[]
}

interface MachinePart {
  part_id: number
  quantity: number
}

interface CalculationResult {
  possibleMachines: number
  missingParts: Array<{
    name: string
    quantity: number
  }>
}

const MachineCalculator = ({ products }: MachineCalculatorProps) => {
  const [machineCount, setMachineCount] = useState(1)
  const [machineParts, setMachineParts] = useState<MachinePart[]>([])
  const [calculationResult, setCalculationResult] = useState<CalculationResult | null>(null)

  useEffect(() => {
    loadMachineParts()
  }, [])

  const loadMachineParts = async () => {
    try {
      const { data, error } = await supabase
        .from('machine_parts')
        .select('*')

      if (error) throw error
      setMachineParts(data || [])
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  const calculateProduction = () => {
    // Se não há configuração de peças, não podemos calcular
    if (machineParts.length === 0) {
      toast.error("Please configure machine parts first")
      return
    }

    let possibleMachines = Infinity
    const missingParts: Array<{ name: string; quantity: number }> = []

    machineParts.forEach(part => {
      const product = products.find(p => p.id === part.part_id)
      if (!product) return

      const requiredQuantity = part.quantity * machineCount
      const availableQuantity = product.quantity

      // Calcula quantas máquinas podem ser feitas com esta peça
      const machinesPossible = Math.floor(availableQuantity / part.quantity)
      
      // Atualiza o mínimo de máquinas possíveis
      if (machinesPossible < possibleMachines) {
        possibleMachines = machinesPossible
      }

      // Se não temos peças suficientes para o número desejado, adiciona à lista de faltantes
      if (availableQuantity < requiredQuantity) {
        missingParts.push({
          name: product.name,
          quantity: requiredQuantity - availableQuantity
        })
      }
    })

    setCalculationResult({
      possibleMachines: possibleMachines === Infinity ? 0 : possibleMachines,
      missingParts
    })
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Production Calculator</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="count">Number of Machines</Label>
          <Input
            id="count"
            type="number"
            min="1"
            value={machineCount}
            onChange={(e) => setMachineCount(parseInt(e.target.value) || 1)}
            className="font-mono"
          />
        </div>

        <Button onClick={calculateProduction} className="w-full">
          Calculate Production
        </Button>

        {calculationResult && (
          <div className="space-y-4 pt-4 border-t">
            <div>
              <Label>Production Analysis</Label>
              <p className="text-lg font-semibold">
                {calculationResult.missingParts.length === 0
                  ? `You can build ${calculationResult.possibleMachines} machine(s)`
                  : `Building ${machineCount} machine(s) is not possible`}
              </p>
            </div>

            {calculationResult.missingParts.length > 0 && (
              <div className="space-y-2">
                <Label>Missing Parts:</Label>
                {calculationResult.missingParts.map((part, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span>{part.name}</span>
                    <span>{part.quantity} units needed</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default MachineCalculator
