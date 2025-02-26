
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Product } from "../products/ProductCard"
import { ChevronDown, ChevronUp } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"
import { supabase } from "@/integrations/supabase/client"

interface MachineSetupModalProps {
  products: Product[]
  onSetupUpdated: () => void
}

interface PartSetup {
  productId: number
  quantity: number
}

const MachineSetupModal = ({ products, onSetupUpdated }: MachineSetupModalProps) => {
  const [partsSetup, setPartsSetup] = useState<PartSetup[]>([])

  const handleQuantityChange = (productId: number, change: number) => {
    setPartsSetup(prev => {
      const existing = prev.find(p => p.productId === productId)
      if (!existing) {
        if (change > 0) {
          return [...prev, { productId, quantity: 1 }]
        }
        return prev
      }

      const newQuantity = Math.max(0, existing.quantity + change)
      if (newQuantity === 0) {
        return prev.filter(p => p.productId !== productId)
      }

      return prev.map(p => 
        p.productId === productId 
          ? { ...p, quantity: newQuantity }
          : p
      )
    })
  }

  const handleSave = async () => {
    try {
      // First delete all existing machine parts
      await supabase
        .from('machine_parts')
        .delete()
        .neq('id', 0) // Delete all records

      // Then insert the new setup if there are parts
      if (partsSetup.length > 0) {
        const { error } = await supabase
          .from('machine_parts')
          .insert(
            partsSetup.map(part => ({
              part_id: part.productId,
              quantity: part.quantity
            }))
          )

        if (error) throw error
      }

      onSetupUpdated()
      toast.success("Machine setup saved successfully")
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Machine Setup</Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Machine Parts Setup</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {products.map(product => {
            const setup = partsSetup.find(p => p.productId === product.id)
            return (
              <div key={product.id} className="flex items-center justify-between p-2 border rounded-lg">
                <span className="font-medium">{product.name}</span>
                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => handleQuantityChange(product.id, -1)}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                    <span className="w-8 text-center">{setup?.quantity || 0}</span>
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => handleQuantityChange(product.id, 1)}
                    >
                      <ChevronUp className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
          <Button onClick={handleSave} className="w-full">Save Setup</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default MachineSetupModal
