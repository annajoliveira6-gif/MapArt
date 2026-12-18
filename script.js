Listener("DOMContentLoaded", () => {
  // Troque pelo número de WhatsApp document.addEventreal da loja (DDI + DDD + Número)
  const numeroWhatsApp = "5574999999999";

  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    const titulo = card.querySelector("h3").textContent;
    const descricao = card.querySelector("p").textContent;
    const preco = card.querySelector("span").textContent;

    // 1. Cria botão de encomenda direto para o WhatsApp em cada card
    const botao = document.createElement("a");
    const mensagem = encodeURIComponent(
      `Olá! Gostaria de encomendar a peça *${titulo}* (${preco}) da MapArt.`
    );

    botao.href = `https://wa.me{numeroWhatsApp}?text=${mensagem}`;
    botao.target = "_blank";
    botao.rel = "noopener noreferrer";
    botao.textContent = "Encomendar";

    // Estilização inline para funcionar mesmo sem alterar seu CSS
    Object.assign(botao.style, {
      display: "block",
      margin: "0 16px 16px",
      padding: "10px",
      backgroundColor: "#244a22",
      color: "#ffffff",
      textAlign: "center",
      textDecoration: "none",
      borderRadius: "8px",
      fontWeight: "600",
      fontSize: "0.95rem",
      transition: "background-color 0.2s ease"
    });

    botao.addEventListener("mouseenter", () => {
      botao.style.backgroundColor = "#193518";
    });
    botao.addEventListener("mouseleave", () => {
      botao.style.backgroundColor = "#244a22";
    });

    card.appendChild(botao);

    // 2. Abre detalhes da peça ao clicar na imagem
    const imagem = card.querySelector("img");
    imagem.style.cursor = "pointer";
    imagem.title = "Clique para ampliar";

    imagem.addEventListener("click", () => {
      abrirModal(imagem.src, titulo, descricao, preco);
    });
  });

  // Função para criar a janela ampliada (Modal)
  function abrirModal(src, titulo, descricao, preco) {
    const overlay = document.createElement("div");
    Object.assign(overlay.style, {
      position: "fixed",
      inset: "0",
      backgroundColor: "rgba(0, 0, 0, 0.75)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: "1000",
      padding: "20px"
    });

    const caixa = document.createElement("div");
    Object.assign(caixa.style, {
      backgroundColor: "#f4efe4",
      color: "#1b361a",
      borderRadius: "12px",
      maxWidth: "420px",
      width: "100%",
      overflow: "hidden",
      boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
      textAlign: "center",
      paddingBottom: "20px"
    });

    caixa.innerHTML = `
      <img src="${src}" alt="${titulo}" style="width:100%; height:300px; object-fit:cover;">
      <h3 style="margin: 16px 16px 6px; font-size: 1.4rem;">${titulo}</h3>
      <p style="margin: 0 16px 12px; color: #364d35;">${descricao}</p>
      <strong style="display:block; font-size: 1.3rem; margin-bottom: 16px;">${preco}</strong>
      <button id="fechar-modal" style="background:#1f3b1d; color:#fff; border:none; padding:10px 24px; border-radius:8px; cursor:pointer; font-weight:600;">Fechar</button>
    `;

    overlay.appendChild(caixa);
    document.body.appendChild(overlay);

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay || e.target.id === "fechar-modal") {
        overlay.remove();
      }
    });
  }
});
