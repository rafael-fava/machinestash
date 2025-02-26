
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Product } from "../products/ProductCard"
import { useState } from "react"
import { supabase } from "@/integrations/supabase/client"
import { toast } from "sonner"

interface MachineCalculatorProps {
  products: Product[]
}

interface MachinePart {
  id: number;
  part_id: number;
  quantity: number;
  created_at?: string;
}

const MachineCalculator = ({ products }: MachineCalculatorProps) => {
  const [machineCount, setMachineCount] = useState(1)
  const [selectedProducts, setSelectedProducts] = useState<{ id: number; quantity: number }[]>([])
  const [totalRequired, setTotalRequired] = useState<{ [key: number]: number }>({})
  const [maxMachines, setMaxMachines] = useState<number | null>(null)

  const handleProductChange = async (productId: number, quantity: number) => {
    try {
      if (quantity > 0) {
        // Add or update machine part requirement
        const { error } = await supabase
          .from('machine_parts')
          .upsert({ 
            part_id: productId, 
            quantity: quantity 
          }, { 
            onConflict: 'part_id' 
          });

        if (error) throw error;
      } else {
        // Remove machine part requirement if quantity is 0
        const { error } = await supabase
          .from('machine_parts')
          .delete()
          .eq('part_id', productId);

        if (error) throw error;
      }

      const updatedSelection = selectedProducts.filter(p => p.id !== productId)
      if (quantity > 0) {
        updatedSelection.push({ id: productId, quantity })
      }
      setSelectedProducts(updatedSelection)
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  const calculateMachines = () => {
    const requiredQuantities: { [key: number]: number } = {}
    let maxMachinesPossible: number | null = null

    selectedProducts.forEach(selected => {
      const product = products.find(p => p.id === selected.id)
      if (product) {
        requiredQuantities[product.id] = selected.quantity * machineCount

        const machinesForThisProduct = Math.floor(product.quantity / selected.quantity)
        if (maxMachinesPossible === null || machinesForThisProduct < maxMachinesPossible) {
          maxMachinesPossible = machinesForThisProduct
        }
      }
    })

    setTotalRequired(requiredQuantities)
    setMaxMachines(maxMachinesPossible)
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

        <div className="space-y-2">
          <Label>Select Parts (per Machine)</Label>
          {products.map(product => (
            <div key={product.id} className="flex items-center justify-between">
              <label className="flex items-center space-x-2">
                <span>{product.name}</span>
                <Input
                  type="number"
                  min="0"
                  className="w-20"
                  onChange={(e) => handleProductChange(product.id, parseInt(e.target.value))}
                />
              </label>
            </div>
          ))}
        </div>

        <Button onClick={calculateMachines} className="w-full">
          Calculate Production
        </Button>

        {Object.keys(totalRequired).length > 0 && (
          <div className="space-y-2">
            <Label>Required Parts</Label>
            {Object.entries(totalRequired).map(([productId, quantity]) => {
              const product = products.find(p => p.id === parseInt(productId))
              return (
                <div key={productId} className="flex justify-between">
                  <span>{product?.name}</span>
                  <span>{quantity} units</span>
                </div>
              )
            })}
          </div>
        )}

        {maxMachines !== null && (
          <div className="space-y-2">
            <Label>Maximum Machines Possible</Label>
            <div className="flex justify-between">
              <span>With current inventory, you can build:</span>
              <span className="font-semibold">{maxMachines} machine(s)</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default MachineCalculator
