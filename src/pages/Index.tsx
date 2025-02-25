
import Navbar from "@/components/layout/Navbar"
import MachineCalculator from "@/components/calculator/MachineCalculator"
import ProductList from "@/components/products/ProductList"
import { Product } from "@/components/products/ProductCard"

const Index = () => {
  // Sample data - this will be replaced with actual data in the next iteration
  const sampleProducts: Product[] = [
    { id: "001", name: "Parafuso 3/4", quantity: 150 },
    { id: "002", name: "Peça alumínio L direito", quantity: 20 },
    { id: "003", name: "Peça alumínio L esquerdo", quantity: 18 },
    { id: "004", name: "Tweeter", quantity: 30 },
    { id: "005", name: "Cabo XLR", quantity: 45 },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container py-6 space-y-6 animate-fade-in">
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight">Inventory</h2>
          <ProductList products={sampleProducts} />
        </section>
        
        <section className="max-w-xl mx-auto">
          <MachineCalculator products={sampleProducts} />
        </section>
      </main>
    </div>
  )
}

export default Index
