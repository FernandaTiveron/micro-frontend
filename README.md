# 🧩 Micro Frontend - Sistema de Cardápio e Pedido

Este projeto foi desenvolvido como prática de arquitetura de Micro Frontends utilizando React e Webpack Module Federation, simulando um cenário real de aplicação distribuída e escalável.

---

## 📌 Objetivo

O sistema foi dividido em três aplicações independentes:

- Container App → Aplicação principal (host)
- Micro Cardápio → Lista de pratos disponíveis
- Micro Pedido → Exibe os itens adicionados ao pedido

O objetivo é demonstrar a integração entre aplicações independentes utilizando Module Federation.

---

## 🧱 Estrutura do Projeto

micro-frontend/
├── container/
├── cardapio/
├── pedido/

---

## 🚀 Tecnologias Utilizadas

- React
- JavaScript (ES6+)
- Webpack Module Federation
- CRACO
- React Hooks

---

## ⚙️ Como rodar o projeto

### 1. Instalar dependências

Dentro de cada pasta (container, cardapio, pedido), execute:

npm install

---

### 2. Rodar os micros

### Cardápio
cd cardapio
npm start
Rodando em: http://localhost:3001

---

### Pedido
cd pedido
npm start
Rodando em: http://localhost:3002

---

### Container
cd container
npm start
Rodando em: http://localhost:3000

---

## 🔗 Comunicação entre os micros

Este projeto utiliza Webpack Module Federation, permitindo que aplicações independentes compartilhem componentes em tempo de execução.

- O Container consome os micros remotamente
- O Cardápio fornece os pratos disponíveis
- O Pedido exibe os itens selecionados

A comunicação também pode ocorrer via eventos globais:

window.dispatchEvent(...)
window.addEventListener(...)

---

## 🧠 Conceitos aplicados

- Micro Frontends
- Module Federation
- Componentização
- Comunicação entre aplicações
- React Hooks
- Lazy loading

---

## 📦 Module Federation

Permite que aplicações:

- Compartilhem código
- Sejam independentes
- Sejam integradas dinamicamente

---

## 👩‍💻 Desenvolvido por

Fernanda Tiveron