# 🪟 Projeto Modal Nativo com `<dialog>`

Um projeto front-end simples e elegante demonstrando o uso da tag HTML5 nativa `<dialog>` para criação de modais, com suporte a fechamento ao clicar no backdrop (fundo escuro).

## 🚀 Funcionalidades

- **Semântico e Acessível:** Utiliza a tag `<dialog>` recomendada pela W3C, que já gerencia o foco e a sobreposição de forma nativa.
- **Fechamento Inteligente:** O modal pode ser fechado pelo botão interno ou clicando na área escura externa (backdrop).
- **Visual Moderno:** Interface estilizada com CSS puro, sombras suaves (`box-shadow`), e botões interativos com transições (`hover` e `active`).
- **Leve e Rápido:** Nenhuma dependência de bibliotecas externas (como jQuery ou frameworks CSS).

## 📂 Estrutura de Arquivos

- `index.html`: Estrutura da página, contendo o botão de acionamento e o corpo do modal. O conteúdo interno do modal está isolado em uma `<div>` protetora.
- `style.css`: Estilização completa, reset de margens, responsividade e configuração do escurecimento nativo via pseudo-elemento `::backdrop`.
- `script.js`: Lógica de controle do modal usando os métodos nativos `.showModal()` e `.close()`.

## 🧠 Como funciona o "Clique fora para fechar"?

O comportamento de fechar ao clicar no fundo escuro não usa cálculos complexos de coordenadas, mas sim a verificação de alvo de clique (`e.target`).

Como a tag `<dialog>` expande seu "backdrop" por toda a tela, o próprio elemento `<dialog>` recebe os eventos de clique disparados no fundo escuro.

```javascript
const modalAberto = document.querySelector('#modal-aberto');

modalAberto.addEventListener('click', (e) => {
  // Se o alvo exato do clique for a própria tag <dialog> (o fundo escuro), ele fecha.
  if (e.target === modalAberto) {
    modalAberto.close();
  }
});
```

**O Segredo da Div Interna:**
Para evitar que cliques em áreas vazias *dentro* da caixa do modal acionem o fechamento acidental, o conteúdo do modal é envolvido em uma `<div>` com `width: 100%` e `height: 100%`. Essa div atua como um "escudo", garantindo que cliques internos nunca tenham o `<dialog>` como alvo principal.

---
*Projeto desenvolvido para fins de estudo e aplicação de boas práticas em HTML5 e Vanilla JS.*
