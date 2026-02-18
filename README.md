# 🎲 Sorteador de Números

Aplicação web simples para sorteio de números aleatórios dentro de um
intervalo definido pelo usuário.

Desenvolvido com **HTML, CSS e JavaScript puro**, com foco em
simplicidade, organização e boa experiência do usuário.

------------------------------------------------------------------------

## 🚀 Funcionalidades

-   ✅ Definir quantidade de números a serem sorteados\
-   ✅ Definir intervalo inicial e final\
-   ✅ Validação de entradas\
-   ✅ Impede números repetidos\
-   ✅ Botão para reiniciar o sorteio\
-   ✅ Botão para copiar números sorteados para a área de transferência\
-   ✅ Estilização visual destacada para os números sorteados

------------------------------------------------------------------------

## 🖥️ Interface

O usuário informa:

-   Quantidade de números
-   Número inicial (De)
-   Número final (Até)

E o sistema:

1.  Valida os dados
2.  Realiza o sorteio sem repetição
3.  Exibe os números destacados visualmente
4.  Permite copiar com um clique

------------------------------------------------------------------------

## 📁 Estrutura do Projeto

    📦 sorteador
     ┣ 📂 img
     ┃ ┗ ia.png
     ┣ 📄 index.html
     ┣ 📄 style.css
     ┣ 📄 app.js
     ┗ 📄 README.md

------------------------------------------------------------------------

## 🧠 Lógica Utilizada

-   `Math.random()` para geração de números
-   `Set` para evitar repetição
-   Manipulação de DOM para:
    -   Exibir resultados
    -   Controlar botões
    -   Mostrar mensagens
-   `navigator.clipboard.writeText()` para copiar os números sorteados

------------------------------------------------------------------------

## 📌 Tecnologias

-   HTML5
-   CSS3
-   JavaScript (ES6+)

------------------------------------------------------------------------

## 🎯 Objetivo do Projeto

Projeto criado para:

-   Praticar JavaScript
-   Trabalhar manipulação de DOM
-   Aplicar validações
-   Melhorar experiência do usuário (UX)
-   Organizar código de forma clara e reutilizável

------------------------------------------------------------------------

## 🔮 Possíveis Melhorias Futuras

-   Animação no sorteio
-   Tema dark/light
-   Exportar resultado em PDF
-   Histórico de sorteios
-   Responsividade aprimorada
-   Versão PWA
