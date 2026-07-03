import { api } from "@/api/axiosInstance";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

// [id].tsx é uma rota dinâmica do Next.js: o valor entre colchetes vira um
// parâmetro acessível via useRouter().query.id (ex: /produtos/3 -> id = "3")
export default function EditarProduto() {
  const router = useRouter();
  const { id } = router.query;

  // um useState para cada campo do produto
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [quantidade, setQuantidade] = useState("");

  useEffect(() => {
    if (!id) return;

    const buscarProduto = async () => {
      const response = await api.get(`/produtos/${id}`);
      const produto = response.data;

      setNome(produto.nome);
      setDescricao(produto.descricao);
      setPreco(String(produto.preco));
      setQuantidade(String(produto.quantidade));
    };

    buscarProduto();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    await api.put(`/produtos/${id}`, {
      nome,
      descricao,
      preco: Number(preco),
      quantidade: Number(quantidade),
    });

    router.push("/produtos");
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Editar produto</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nome</label>
          <br />
          <input value={nome} onChange={(e) => setNome(e.target.value)} required />
        </div>

        <div>
          <label>Descrição</label>
          <br />
          <input value={descricao} onChange={(e) => setDescricao(e.target.value)} />
        </div>

        <div>
          <label>Preço</label>
          <br />
          <input
            type="number"
            step="0.01"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Quantidade</label>
          <br />
          <input
            type="number"
            value={quantidade}
            onChange={(e) => setQuantidade(e.target.value)}
            required
          />
        </div>

        <button type="submit" style={{ marginTop: 12 }}>
          Salvar
        </button>
      </form>
    </div>
  );
}
