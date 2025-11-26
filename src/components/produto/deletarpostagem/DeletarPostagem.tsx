import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import type Produto from "../../../models/Produto";
import { buscar, deletar } from "../../../services/Service";
import { ClipLoader } from "react-spinners";

function DeletarProduto() {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [produto, setProduto] = useState<Produto | null>(null);

  const { id } = useParams<{ id: string }>();

  // Buscar produto pelo ID
  async function buscarPorId(id: string) {
    try {
      await buscar(`/produtos/${id}`, (data: Produto) => setProduto(data));
    } catch (error) {
      console.log("Erro ao buscar produto:", error);
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id);
    }
  }, [id]);

  // Função de deletar
  async function deletarProduto() {
    setIsLoading(true);

    try {
      await deletar(`/produtos/${id}`);
      alert("Produto deletado com sucesso!");
    } catch (error) {
      console.log("Erro ao deletar produto:", error);
      alert("Erro ao deletar o produto.");
    }

    setIsLoading(false);
    retornar();
  }

  function retornar() {
    navigate("/produto");
  }

  return (
    <div className="container w-1/3 mx-auto">
      <h1 className="text-4xl text-center my-4">Deletar Produto</h1>

      <p className="text-center font-semibold mb-4">
        Você tem certeza de que deseja apagar o produto abaixo?
      </p>

      {produto && (
        <div className="border flex flex-col rounded-2xl overflow-hidden justify-between">
          <header className="py-2 px-6 bg-indigo-600 text-white font-bold text-2xl">
            {produto.nome}
          </header>

          <div className="p-4 flex flex-col items-center gap-4">
            {produto.foto && (
              <img
                src={produto.foto}
                alt={produto.nome}
                className="w-40 h-40 object-cover rounded-lg shadow"
              />
            )}

            <p className="text-xl">Preço: R$ {produto.preco}</p>

            <p className="text-sm text-slate-600">
              Categoria:{" "}
              {produto.categoria ? produto.categoria.tipo : "Sem categoria"}
            </p>
          </div>

          <div className="flex">
            {/* cancelar */}
            <button
              className="text-slate-100 bg-red-400 hover:bg-red-600 w-full py-2"
              onClick={retornar}
            >
              Não
            </button>

            {/* confirmar */}
            <button
              className="w-full text-slate-100 bg-indigo-400 hover:bg-indigo-600 flex items-center justify-center"
              onClick={deletarProduto}
            >
              {isLoading ? (
                <ClipLoader color="#ffffff" size={24} />
              ) : (
                <span>Sim</span>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default DeletarProduto;
