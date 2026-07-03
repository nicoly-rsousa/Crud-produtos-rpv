import { api } from "@/api/axiosInstance";
import { useRouter } from "next/router";
import { useState } from "react";

const inputStyle = {
  display: "block",
  width: "100%",
  maxWidth: 300,
  marginBottom: 12,
  padding: 6,
  color: "white",
  backgroundColor: "black",
  border: "1px solid white",
  borderRadius: 4,
};

export default function NovoProduto() {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [quantidade, setQuantidade] = useState("");

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    await api.post("/produtos", {
      nome,
      descricao,
      preco: Number(preco),
      quantidade: Number(quantidade),
    });

    router.push("/produtos");
  };

  return (
    <div style={{ padding: 24, color: "white" }}>
      <h1>Novo produto</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nome</label>
          <input
            style={inputStyle}
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Descrição</label>
          <input
            style={inputStyle}
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
          />
        </div>

        <div>
          <label>Preço</label>
          <input
            style={inputStyle}
            type="number"
            step="0.01"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Quantidade</label>
          <input
            style={inputStyle}
            type="number"
            value={quantidade}
            onChange={(e) => setQuantidade(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          style={{
            marginTop: 12,
            padding: "6px 16px",
            color: "white",
            backgroundColor: "black",
            border: "1px solid white",
            borderRadius: 4,
          }}
        >
          Salvar
        </button>
      </form>
    </div>
  );
}