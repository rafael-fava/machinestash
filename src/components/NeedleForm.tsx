
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Needle {
    id: string;
    blank: number;  // Mudado para number
    shank: number;
    created_at?: string;
}

const NeedleForm = ({ onNeedleAdded }: { onNeedleAdded: () => void }) => {
    const [blank, setBlank] = useState("");
    const [shank, setShank] = useState<number | "">("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!blank || !shank) {
            toast.error("Preencha todos os campos");
            return;
        }

        try {
            const { error } = await supabase
                .from("needles")
                .insert([{ 
                    blank: Number(blank),  // Convertendo para número
                    shank: Number(shank) 
                }]);

            if (error) throw error;

            toast.success("Agulha adicionada com sucesso!");
            setBlank("");
            setShank("");
            onNeedleAdded();
        } catch (error: any) {
            toast.error(error.message);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">Blank</label>
                <input
                    type="number"
                    value={blank}
                    onChange={(e) => setBlank(e.target.value)}
                    className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                    required
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Shank</label>
                <input
                    type="number"
                    value={shank}
                    onChange={(e) => setShank(Number(e.target.value))}
                    className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                    required
                />
            </div>
            <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
                Adicionar Agulha
            </button>
        </form>
    );
};

export default NeedleForm;
