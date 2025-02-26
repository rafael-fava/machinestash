import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface Needle {
    id: string;
    blank: number;  // Mudado para number
    shank: number;
    created_at: string;
}

interface NeedleListProps {
    needles: Needle[];
    onNeedleDeleted: (id: string) => void;
}

const NeedleList = ({ needles, onNeedleDeleted }: NeedleListProps) => {
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editedBlank, setEditedBlank] = useState<number>(0);
    const [editedShank, setEditedShank] = useState<number>(0);

    const calculateNeedlesPossible = () => {
        const totalBlanks = needles.reduce((sum, needle) => sum + needle.blank, 0);
        const totalShanks = needles.reduce((sum, needle) => sum + needle.shank, 0);

        return Math.min(totalBlanks, totalShanks);
    };

    const startEditing = (needle: Needle) => {
        setEditingId(needle.id);
        setEditedBlank(needle.blank);
        setEditedShank(needle.shank);
    };

    const deleteNeedle = async (id: string) => {
        try {
            const { error } = await supabase
                .from("needles")
                .delete()
                .eq("id", id);

            if (error) throw error;

            toast.success("Agulha excluída com sucesso!");
            onNeedleDeleted(id); // Atualiza a lista de agulhas após a exclusão
        } catch (error: any) {
            toast.error(error.message);
        }
    };

    const saveEditing = async () => {
        if (!editingId || editedBlank === null || editedShank === null) {
            toast.error("Preencha todos os campos");
            return;
        }

        try {
            if (editedBlank === 0 && editedShank === 0) {
                // Se ambos os valores forem 0, exclua a agulha
                await deleteNeedle(editingId);
            } else {
                // Caso contrário, atualize a agulha
                const { error } = await supabase
                    .from("needles")
                    .update({
                        blank: editedBlank,
                        shank: editedShank
                    })
                    .eq("id", editingId);

                if (error) throw error;

                toast.success("Agulha atualizada com sucesso!");
            }

            setEditingId(null);
        } catch (error: any) {
            toast.error(error.message);
        }
    };

    const cancelEditing = () => {
        setEditingId(null);
        setEditedBlank(0);
        setEditedShank(0);
    };

    return (
        <div className="space-y-4">
            <div className="p-4 bg-gray-100 rounded-md">
                <p className="font-medium">
                    Agulhas que podem ser montadas: {calculateNeedlesPossible()}
                </p>
                <p className="text-sm text-gray-600">
                    (Cada agulha precisa de 1 blank e 1 shank)
                </p>
            </div>

            {needles.map((needle) => (
                <div key={needle.id} className="p-4 border border-gray-200 rounded-md">
                    {editingId === needle.id ? (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Blank</label>
                                <input
                                    type="number"
                                    value={editedBlank}
                                    onChange={(e) => setEditedBlank(Number(e.target.value))}
                                    className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Shank</label>
                                <input
                                    type="number"
                                    value={editedShank}
                                    onChange={(e) => setEditedShank(Number(e.target.value))}
                                    className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                                />
                            </div>
                            <div className="flex space-x-2">
                                <button
                                    onClick={saveEditing}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                                >
                                    Salvar
                                </button>
                                <button
                                    onClick={cancelEditing}
                                    className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
                                >
                                    Cancelar
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="font-medium">Blank: {needle.blank}</p>
                                <p className="text-sm text-gray-600">Shank: {needle.shank}</p>
                            </div>
                            <button
                                onClick={() => startEditing(needle)}
                                className="text-blue-600 hover:text-blue-800"
                            >
                                Editar
                            </button>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default NeedleList;