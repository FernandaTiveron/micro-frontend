import React, { useEffect, useState } from "react";

export default function Pedido() {
  const [itens, setItens] = useState([]);

  useEffect(() => {
    const handler = (event) => {
      setItens((prev) => [...prev, event.detail]);
    };

    window.addEventListener("addItem", handler);

    return () => {
      window.removeEventListener("addItem", handler);
    };
  }, []);

  return (
    <div>
      <h2>Pedido</h2>

      {itens.map((item, index) => (
        <div key={index}>{item.nome}</div>
      ))}
    </div>
  );
}