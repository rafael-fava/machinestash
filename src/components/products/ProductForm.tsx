
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Product } from "./ProductCard"
import { toast } from "sonner"
import { supabase } from "@/integrations/supabase/client"
import { useAuth } from "@/hooks/useAuth"

interface ProductFormProps {
  onProductAdded: (product: Product) => void
}

const ProductForm = ({ onProductAdded }: ProductFormProps) => {
  const { session } = useAuth()
  const [id, setId] = useState("")
  const [name, setName] = useState("")
  const [quantity, setQuantity] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!session?.user) {
      toast.error("Você precisa estar logado para adicionar produtos")
      return
    }

    if (!id || !name || !quantity) {
      toast.error("Por favor preencha todos os campos")
      return
    }

    setIsLoading(true)

    try {
      // Garantindo que o objeto corresponda exatamente à estrutura da tabela
      const newProduct = {
        id,
        name,
        quantity: parseInt(quantity),
        user_id: session.user.id
      }

      const { error, data } = await supabase
        .from('products')
        .insert(newProduct)
        .select()
        .single()

      if (error) throw error

      onProductAdded(data)
      
      // Limpar formulário
      setId("")
      setName("")
      setQuantity("")
      
      toast.success("Produto adicionado com sucesso!")
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setIsLoading(false)
    }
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
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Nome do Produto</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Agulha"
              disabled={isLoading}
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
              disabled={isLoading}
            />
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Adicionando..." : "Adicionar Produto"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

export default ProductForm
