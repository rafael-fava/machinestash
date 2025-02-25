
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Product } from "./ProductCard"
import { toast } from "sonner"

interface ProductFormProps {
  onProductAdded: (product: Product) => void
}

const ProductForm = ({ onProductAdded }: ProductFormProps) => {
  const [id, setId] = useState("")
  const [name, setName] = useState("")
  const [quantity, setQuantity] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!id || !name || !quantity) {
      toast.error("Por favor preencha todos os campos")
      return
    }

    const newProduct: Product = {
      id,
      name,
      quantity: parseInt(quantity)
    }

    onProductAdded(newProduct)
    
    // Limpar formulário
    setId("")
    setName("")
    setQuantity("")
    
    toast.success("Produto adicionado com sucesso!")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Adicionar Produto</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="id">ID do Produto</Label>
            <Input
              id="id"
              value={id}
              onChange={(e) => setId(e.target.value)}
              placeholder="Ex: MC-001"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Nome do Produto</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Agulha"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="quantity">Quantidade</Label>
            <Input
              id="quantity"
              type="number"
              min="0"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="Ex: 20"
              className="font-mono"
            />
          </div>

          <Button type="submit" className="w-full">
            Adicionar Produto
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

export default ProductForm
