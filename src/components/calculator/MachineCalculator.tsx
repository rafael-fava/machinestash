
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Product } from "../products/ProductCard"
import { useState } from "react"

interface MachineCalculatorProps {
  products: Product[]
}

const MachineCalculator = ({ products }: MachineCalculatorProps) => {
  const [machineCount, setMachineCount] = useState(1)

  const calculateMachines = () => {
    // This will be implemented in the next iteration
    console.log("Calculating machines for:", machineCount)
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
        <Button onClick={calculateMachines} className="w-full">
          Calculate Production
        </Button>
      </CardContent>
    </Card>
  )
}

export default MachineCalculator
