import React from "react";

const pratos = [
  { id: 1, nome: "Pizza", descricao: "Pizza de calabresa" },
  { id: 2, nome: "Hambúrguer", descricao: "Artesanal" },
];

export default function Cardapio() {
  const adicionar = (item) => {
    window.dispatchEvent(
      new CustomEvent("addItem", { detail: item })
    );
  };

  return (
    <div>
      <h2>Cardápio</h2>

      {pratos.map((p) => (
        <div key={p.id}>
          <h4>{p.nome}</h4>
          <p>{p.descricao}</p>

          <button onClick={() => adicionar(p)}>
            Adicionar
          </button>
        </div>
      ))}
    </div>
  );
}