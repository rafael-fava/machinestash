
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export interface Product {
  id: string
  name: string
  quantity: number
}

interface ProductCardProps {
  product: Product
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Card className="transition-all hover:shadow-md">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium">{product.name}</CardTitle>
          <Badge variant={product.quantity > 0 ? "default" : "destructive"}>
            {product.quantity}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground font-mono">
        ID: {product.id}
      </CardContent>
    </Card>
  )
}

export default ProductCard
