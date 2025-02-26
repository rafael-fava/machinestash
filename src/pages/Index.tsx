import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import MachineCalculator from "@/components/calculator/MachineCalculator";
import ProductList from "@/components/products/ProductList";
import ProductForm from "@/components/products/ProductForm";
import NeedleForm from "@/components/NeedleForm"; // Novo componente
import NeedleList from "@/components/NeedleList"; // Novo componente
import { Product } from "@/components/products/ProductCard";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Needle {
    id: string;
    blank: number;  // Mudado para number
    shank: number;
    created_at: string;
}

const Index = () => {
    const { session } = useAuth();
    const [products, setProducts] = useState<Product[]>([]);
    const [needles, setNeedles] = useState<Needle[]>([]); // Novo estado
    const [isLoading, setIsLoading] = useState(true);

    if (!session) {
        return <Navigate to="/auth" />;
    }

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Buscar produtos
                const { data: productsData, error: productsError } = await supabase
                    .from("products")
                    .select("*")
                    .order("created_at", { ascending: false });

                if (productsError) throw productsError;

                // Buscar agulhas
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

        fetchData();
    }, []);

    const handleProductAdded = (newProduct: Product) => {
        setProducts([newProduct, ...products]);
    };

    const handleProductDeleted = (deletedProductId: string) => {
        setProducts(products.filter((p) => p.id !== deletedProductId));
    };

    const handleNeedleAdded = async () => {
        // Atualiza a lista de agulhas após adicionar uma nova
        const { data, error } = await supabase
            .from("needles")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) throw error;
        setNeedles(data || []);
    };

    const handleNeedleDeleted = async (deletedNeedleId: string) => {
        try {
            const { error } = await supabase
                .from("needles")
                .delete()
                .eq("id", deletedNeedleId);

            if (error) throw error;

            setNeedles(needles.filter((n) => n.id !== deletedNeedleId));
            toast.success("Agulha excluída com sucesso!");
        } catch (error: any) {
            toast.error(error.message);
        }
    };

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

                {/* Nova seção para agulhas */}
                <section className="space-y-4">
                    <h2 className="text-2xl font-semibold tracking-tight">Needles</h2>
                    <NeedleForm onNeedleAdded={handleNeedleAdded} />
                    {isLoading ? (
                        <p className="text-muted-foreground">Carregando agulhas...</p>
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
