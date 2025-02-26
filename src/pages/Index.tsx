
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import MachineCalculator from "@/components/calculator/MachineCalculator";
import ProductForm from "@/components/products/ProductForm";
import NeedleForm from "@/components/NeedleForm";
import NeedleList from "@/components/NeedleList";
import { Product } from "@/components/products/ProductCard";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import InventoryModal from "@/components/inventory/InventoryModal";
import MachineSetupModal from "@/components/machine/MachineSetupModal";

interface Needle {
    id: string;
    blank: number;
    shank: number;
    created_at: string;
}

const Index = () => {
    const { session } = useAuth();
    const [products, setProducts] = useState<Product[]>([]);
    const [needles, setNeedles] = useState<Needle[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    if (!session) {
        return <Navigate to="/auth" />;
    }

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const { data: productsData, error: productsError } = await supabase
                .from("products")
                .select("*")
                .order("created_at", { ascending: false });

            if (productsError) throw productsError;

            const { data: needlesData, error: needlesError } = await supabase
                .from("needles")
                .select("*")
                .order("created_at", { ascending: false });

            if (needlesError) throw needlesError;

            setProducts(productsData || []);
            setNeedles(needlesData || []);
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleProductDeleted = async (deletedProductId: number) => {
        try {
            const { error } = await supabase
                .from('products')
                .delete()
                .eq('id', deletedProductId);

            if (error) throw error;

            setProducts(products.filter((p) => p.id !== deletedProductId));
            toast.success("Product deleted successfully");
        } catch (error: any) {
            toast.error(error.message);
        }
    };

    const handleProductUpdated = (updatedProduct: Product) => {
        setProducts(products.map(p => 
            p.id === updatedProduct.id ? updatedProduct : p
        ));
    };

    const handleProductAdded = (newProduct: Product) => {
        setProducts([newProduct, ...products]);
    };

    const handleNeedleAdded = async () => {
        await fetchData();
    };

    const handleNeedleDeleted = async (deletedNeedleId: string) => {
        try {
            const { error } = await supabase
                .from("needles")
                .delete()
                .eq("id", deletedNeedleId);

            if (error) throw error;

            setNeedles(needles.filter((n) => n.id !== deletedNeedleId));
            toast.success("Needle deleted successfully!");
        } catch (error: any) {
            toast.error(error.message);
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="container py-6 space-y-6 animate-fade-in">
                <div className="flex justify-between items-center">
                    <div className="space-x-4">
                        <InventoryModal 
                            products={products} 
                            onProductDeleted={handleProductDeleted}
                            onProductUpdated={handleProductUpdated}
                        />
                        <MachineSetupModal 
                            products={products}
                            onSetupUpdated={fetchData}
                        />
                    </div>
                    <ProductForm onProductAdded={handleProductAdded} />
                </div>

                <section className="max-w-xl mx-auto">
                    <MachineCalculator products={products} />
                </section>

                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold tracking-tight">Needles</h2>
                    <NeedleForm onNeedleAdded={handleNeedleAdded} />
                    {isLoading ? (
                        <p className="text-muted-foreground">Loading needles...</p>
                    ) : (
                        <NeedleList
                            needles={needles}
                            onNeedleDeleted={handleNeedleDeleted}
                        />
                    )}
                </section>
            </main>
        </div>
    );
};

export default Index;
