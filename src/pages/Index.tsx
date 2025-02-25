
import { useEffect, useState } from "react"
import { Navigate } from "react-router-dom"
import Navbar from "@/components/layout/Navbar"
import MachineCalculator from "@/components/calculator/MachineCalculator"
import ProductList from "@/components/products/ProductList"
import ProductForm from "@/components/products/ProductForm"
import { Product } from "@/components/products/ProductCard"
import { useAuth } from "@/hooks/useAuth"
import { supabase } from "@/integrations/supabase/client"
import { toast } from "sonner"

const Index = () => {
  const { session } = useAuth()
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Redirect to auth if not logged in
  if (!session) {
    return <Navigate to="/auth" />
  }

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('created_at', { ascending: false })

        if (error) throw error
        
        setProducts(data || [])
      } catch (error: any) {
        toast.error(error.message)
      } finally {
        setIsLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const handleProductAdded = (newProduct: Product) => {
    setProducts([newProduct, ...products])
  }

  const handleProductDeleted = (deletedProductId: string) => {
    setProducts(products.filter(p => p.id !== deletedProductId))
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container py-6 space-y-6 animate-fade-in">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">Inventory</h2>
            {isLoading ? (
              <p className="text-muted-foreground">Carregando produtos...</p>
            ) : (
              <ProductList 
                products={products} 
                onProductDeleted={handleProductDeleted}
              />
            )}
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
