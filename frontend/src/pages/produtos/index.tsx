import { api } from "@/api/axiosInstance";
import Link from "next/link";
import { useEffect, useState } from "react";

type Produto = {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  quantidade: number;
};

export default function Produtos() {

  const [produtos, setProdutos] = useState<Produto[]>([]);

  const buscarProdutos = async () => {
    const response = await api.get("/produtos");
    setProdutos(response.data);
  };

  useEffect(() => {
    buscarProdutos();
  }, []);

  const handleExcluir = async (id: number) => {
    await api.delete(`/produtos/${id}`);
    buscarProdutos();
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Produtos</h1>

      <Link href="/produtos/novo">+ Novo produto</Link>

      <table
  cellPadding={8}
  style={{
    marginTop: 16,
    width: "100%",
    color: "white",
    borderCollapse: "collapse",
    border: "1px solid white",
  }}
>
  <thead>
    <tr>
      <th style={{ border: "1px solid white" }}>Nome</th>
      <th style={{ border: "1px solid white" }}>Preço</th>
      <th style={{ border: "1px solid white" }}>Quantidade</th>
      <th style={{ border: "1px solid white" }}>Ações</th>
    </tr>
  </thead>
  <tbody>
    {produtos.map((produto) => (
      <tr key={produto.id}>
        <td style={{ border: "1px solid white" }}>{produto.nome}</td>
        <td style={{ border: "1px solid white" }}>{produto.preco}</td>
        <td style={{ border: "1px solid white" }}>{produto.quantidade}</td>
        <td style={{ border: "1px solid white" }}>
          <Link href={`/produtos/${produto.id}`}>Editar</Link>
          {" | "}
          <button onClick={() => handleExcluir(produto.id)}>Excluir</button>
        </td>
      </tr>
    ))}
  </tbody>
</table>
    </div>
  );
}
