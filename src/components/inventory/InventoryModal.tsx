
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Product } from "../products/ProductCard"
import { Pencil, Save, Trash2, X } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"
import { supabase } from "@/integrations/supabase/client"

interface InventoryModalProps {
  products: Product[]
  onProductDeleted: (productId: number) => void
  onProductUpdated: (product: Product) => void
}

const InventoryModal = ({ products, onProductDeleted, onProductUpdated }: InventoryModalProps) => {
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editName, setEditName] = useState("")
  const [editQuantity, setEditQuantity] = useState("")

  const startEditing = (product: Product) => {
    setEditingId(product.id)
    setEditName(product.name)
    setEditQuantity(product.quantity.toString())
  }

  const cancelEditing = () => {
    setEditingId(null)
    setEditName("")
    setEditQuantity("")
  }

  const handleUpdate = async (product: Product) => {
    try {
      const updates = {
        name: editName,
        quantity: parseInt(editQuantity)
      }

      const { data, error } = await supabase
        .from('products')
        .update(updates)
        .eq('id', product.id)
        .select()
        .single()

      if (error) throw error

      onProductUpdated(data)
      cancelEditing()
      toast.success("Product updated successfully")
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Inventory</Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Inventory Management</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {products.map(product => (
            <div key={product.id} className="flex items-center justify-between p-2 border rounded-lg">
              {editingId === product.id ? (
                <>
                  <div className="flex gap-2 flex-1">
                    <Input
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      placeholder="Product name"
                    />
                    <Input
                      type="number"
                      value={editQuantity}
                      onChange={(e) => setEditQuantity(e.target.value)}
                      placeholder="Quantity"
                      className="w-24"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button size="icon" onClick={() => handleUpdate(product)}>
                      <Save className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" onClick={cancelEditing}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex-1">
                    <span className="font-medium">{product.name}</span>
                    <span className="ml-4 text-muted-foreground">Qty: {product.quantity}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button size="icon" variant="ghost" onClick={() => startEditing(product)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button 
                      size="icon" 
                      variant="ghost" 
                      className="text-destructive"
                      onClick={() => onProductDeleted(product.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default InventoryModal
