
import ProductCard, { Product } from "./ProductCard"

interface ProductListProps {
  products: Product[]
  onProductDeleted: (productId: string) => void
}

const ProductList = ({ products, onProductDeleted }: ProductListProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {products.map((product) => (
        <ProductCard 
          key={product.id} 
          product={product} 
          onDelete={() => onProductDeleted(product.id)}
        />
      ))}
    </div>
  )
}

export default ProductList
