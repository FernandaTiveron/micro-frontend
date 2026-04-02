# 🍽️ Micro Frontends - Sistema de Pedido

## 📌 Descrição

Este projeto foi desenvolvido com o objetivo de aplicar conceitos de **Micro Frontends**, utilizando **Webpack Module Federation** para dividir uma aplicação em partes independentes que se comunicam entre si.

A aplicação simula um sistema simples de pedidos, dividido em três partes:

* **Container** → aplicação principal
* **Micro Cardápio** → lista de produtos
* **Micro Pedido** → itens adicionados

---

## 🧠 Arquitetura

O sistema segue o padrão de Micro Frontends:

```
micro-frontend/
  ├── container
  ├── cardapio
  └── pedido
```

Cada aplicação roda de forma independente e se integra via Module Federation.

---

## 🚀 Tecnologias utilizadas

* React
* Webpack Module Federation
* JavaScript
* CRACO (para customização do Webpack)

---

## ⚙️ Como rodar o projeto

### 1️⃣ Clonar o repositório

```bash
git clone <seu-repositorio>
cd micro-frontend
```

---

### 2️⃣ Instalar dependências

Execute em cada pasta:

```bash
cd cardapio
npm install

cd ../pedido
npm install

cd ../container
npm install
```

---

### 3️⃣ Rodar as aplicações

⚠️ IMPORTANTE: rodar na ordem

---

#### ▶️ Cardápio

```bash
cd cardapio
npm start
```

Rodará em:
👉 http://localhost:3001

---

#### ▶️ Pedido

```bash
cd pedido
npm start
```

Rodará em:
👉 http://localhost:3002

---

#### ▶️ Container

```bash
cd container
npm start
```

Rodará em:
👉 http://localhost:3000

---

## 🔗 Integração com Module Federation

O container consome os micros utilizando:

```js
const Cardapio = React.lazy(() => import("cardapio/Cardapio"));
const Pedido = React.lazy(() => import("pedido/Pedido"));
```

Cada micro expõe seus componentes via:

```js
exposes: {
  "./Cardapio": "./src/Cardapio"
}
```

---

## 🔄 Comunicação entre Micros

A comunicação entre os micro frontends é feita através de **eventos globais**, utilizando a API do navegador:

### 📤 Envio (Cardápio)

```js
window.dispatchEvent(
  new CustomEvent("addItem", { detail: item })
);
```

---

### 📥 Recebimento (Pedido)

```js
window.addEventListener("addItem", (event) => {
  // adiciona item ao pedido
});
```

---

## ✅ Funcionalidades

* Listagem de pratos
* Adição de itens ao pedido
* Atualização dinâmica do pedido
* Integração entre aplicações independentes

---

## 🧩 Boas práticas aplicadas

* Separação por responsabilidade
* Arquitetura desacoplada
* Uso de lazy loading com React
* Comunicação simples entre micros
* Organização modular

---

## 🎯 Objetivo acadêmico

Este projeto foi desenvolvido para praticar:

* Arquitetura de Micro Frontends
* Integração com Webpack Module Federation
* Comunicação entre aplicações independentes
* Organização de projetos escaláveis

---

## 👩‍💻 Autora

Fernanda Tiveron
UX/UI Designer & Desenvolvedora Frontend
