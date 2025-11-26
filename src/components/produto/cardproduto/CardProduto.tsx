import { Link } from "react-router-dom";
import type Produto from "../../../models/Produto";

interface CardProdutoProps {
    produto: Produto;
}

function CardProduto({ produto }: CardProdutoProps) {
    return (
        <div className="border-slate-900 border 
            flex flex-col rounded overflow-hidden justify-between">

            {/* Cabeçalho com imagem do produto */}
            <div>
                <div className="flex w-full bg-amber-500 py-2 px-4 items-center gap-4">
                    <img
                        src={produto.foto}
                        className="h-16 w-16 object-cover rounded"
                        alt={produto.nome}
                    />
                    <h3 className="text-lg font-bold uppercase">
                        {produto.nome}
                    </h3>
                </div>

                {/* Corpo */}
                <div className="p-4">
                    <h4 className="text-lg font-semibold uppercase">Preço</h4>
                    <p>R$ {Number(produto.preco).toFixed(2)}</p>


                    <p className="mt-2">
                        <strong>Categorias:</strong>{" "}
                        {produto.categoria?.tipo || "Sem categoria"}
                    </p>

                    <p className="mt-2">
                        <strong>Curtidas:</strong> {produto.curtir}
                    </p>
                </div>
            </div>

            {/* Botões */}
            <div className="flex">
                <Link
                    to={`/editarproduto/${produto.id}`}
                    className="w-full text-white bg-amber-500 
                    hover:bg-amber-800 flex items-center justify-center py-2"
                >
                    <button>Editar</button>
                </Link>

                <Link
                    to={`/deletarproduto/${produto.id}`}
                    className="text-white bg-red-600 
                    hover:bg-red-800 w-full flex items-center justify-center"
                >
                    <button>Deletar</button>
                </Link>
            </div>
        </div>
    );
}

export default CardProduto;
