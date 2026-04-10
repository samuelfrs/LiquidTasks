# Liquid Tasks 💧

**Liquid Tasks** é um gerenciador de tarefas pessoal rápido, elegante e focado em alta performance. Desenvolvido com foco total na experiência do usuário (UX) e em uma identidade visual premium, o projeto serve como um excelente caso de uso para desenvolvimento frontend moderno focando na experiência client-side.

## 🎯 Intuito do Projeto

O objetivo do Liquid Tasks é ir muito além de um simples "To-Do List" tradicional. Ele foi arquitetado para ser um **projeto de portfólio de ponta**, demonstrando o domínio aplicado na criação de interfaces dinâmicas, responsividade e estabilidade. O aplicativo não requer servidor e funciona totalmente no navegador, garantindo latência zero para o usuário e custo zero de infraestrutura.

## ✨ Como Funciona & Funcionalidades

A aplicação possui um escopo fechado, porém muito polido:

- **Gestão Ágil (CRUD)**: Adicione rapidamente uma nova tarefa, marque como concluída (visual de risco no texto) ou remova o item da lista limpa e interativa.
- **Persistência Offline Local**: Ao usar a ferramenta, se você precisar fechar ou atualizar a aba, nada se perde. Seu navegador (através da API `LocalStorage`) se encarrega de salvar e carregar tudo em tempo real assim que o site reinicia.
- **Hidratação (Hydration) Inteligente**: Técnicas aplicadas para evitar que telas pisquem ou ocorram bugs comuns ('hydration mismatch') de frameworks reativos que rodam no servidor.

## 🛠️ Stack Tecnológica

- **Framework**: [Next.js](https://nextjs.org/) (App Router, focando em Client Components com a diretiva `"use client"`)
- **Estilização**: Tailwind CSS (Variáveis Tailwind configuradas para estilo *Premium / Dark Mode*)
- **State Management e Lógica**: Hooks customizados de React.
- **Armazenamento**: `window.localStorage`

## 🎨 Identidade Visual e Estilo

Inspirado em abordagens modernas (incluindo estilos agressivos como *Neo-Brutalismo* ou *Minimalismo Fluido e Dark*), a interface aposta na ausência de poluição: cores vibrantes de destaque sobre planos de fundo altamente imersivos e escuros, além de micro-animações (quando itens são completados e removidos) que passam uma forte sensação de responsividade visual.

## 🚀 Como Executar Localmente

Deseja testar na sua máquina? É muito simples!

1. Clone esse repositório com o git;
2. Navegue para a raiz do repositório (`cd liquid-tasks`);
3. Execute a instalação de pacotes:
   ```bash
   npm install
   ```
4. Inicie o ambiente local:
   ```bash
   npm run dev
   ```
5. Abra no navegador: [http://localhost:3000](http://localhost:3000)

---
*Construído para impressionar.*
