
import Navbar from "@/components/layout/Navbar"
import MachineCalculator from "@/components/calculator/MachineCalculator"
import ProductList from "@/components/products/ProductList"
import ProductForm from "@/components/products/ProductForm"
import { Product } from "@/components/products/ProductCard"
import { useState } from "react"

const Index = () => {
  const [products, setProducts] = useState<Product[]>([
    { id: "001", name: "Parafuso 3/4", quantity: 150 },
    { id: "002", name: "Peça alumínio L direito", quantity: 20 },
    { id: "003", name: "Peça alumínio L esquerdo", quantity: 18 },
    { id: "004", name: "Tweeter", quantity: 30 },
    { id: "005", name: "Cabo XLR", quantity: 45 },
  ])

  const handleProductAdded = (newProduct: Product) => {
    setProducts([...products, newProduct])
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container py-6 space-y-6 animate-fade-in">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">Inventory</h2>
            <ProductList products={products} />
          </section>
          
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">Add Product</h2>
            <ProductForm onProductAdded={handleProductAdded} />
          </section>
        </div>
        
        <section className="max-w-xl mx-auto">
          <MachineCalculator products={products} />
        </section>
      </main>
    </div>
  )
}

export default Index
