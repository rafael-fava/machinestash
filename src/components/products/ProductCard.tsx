import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import { toast } from "sonner"
import { supabase } from "@/integrations/supabase/client"

// Atualizando a interface para corresponder exatamente com a tabela do Supabase
export interface Product {
  id: string
  name: string
  quantity: number
  user_id: string
  created_at?: string | null
}

interface ProductCardProps {
  product: Product
  onDelete: () => void
}

const ProductCard = ({ product, onDelete }: ProductCardProps) => {
  const handleDelete = async () => {
    try {
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', product.id)
      
      if (error) throw error
      
      onDelete()
      toast.success("Produto removido com sucesso")
    } catch (error: any) {
      toast.error(error.message)
    }
  }

  return (
    <Card className="transition-all hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium">{product.name}</CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant={product.quantity > 0 ? "default" : "destructive"}>
              {product.quantity}
            </Badge>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={handleDelete}
              className="h-8 w-8 text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground font-mono">
        ID: {product.id}
      </CardContent>
    </Card>
  )
}

export default ProductCard
