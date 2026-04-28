import React, { Suspense } from "react";

// 🔥 IMPORTS REMOTOS (isso precisa bater com o expose)
const Cardapio = React.lazy(() => import("cardapio/Cardapio"));
const Pedido = React.lazy(() => import("pedido/Pedido"));

function App() {
  return (
    <div>
      <h1>App Container</h1>

      <Suspense fallback={<div>Carregando...</div>}>
        <Cardapio />
        <Pedido />
      </Suspense>
    </div>
  );
}

export default App;