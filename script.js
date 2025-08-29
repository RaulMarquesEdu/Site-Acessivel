// ========= SCROLLREVEAL =========
ScrollReveal().reveal('#inicio', {
    duration: 1200,
    origin: 'left',
    distance: '50px',
    reset: true
  });
  
  ScrollReveal().reveal('#sobre', {
    duration: 1200,
    origin: 'right',
    distance: '50px',
    reset: true
  });
  
  ScrollReveal().reveal('#galeria img', {
    duration: 1000,
    scale: 0.9,
    interval: 200,
    reset: true
  });
  
  ScrollReveal().reveal('#contato', {
    duration: 1200,
    origin: 'bottom',
    distance: '60px',
    reset: true
  });
  
  
  // ========= ACESSIBILIDADE =========
  const btnAumentar = document.getElementById("aumentar-fonte");
  const btnDiminuir = document.getElementById("diminuir-fonte");
  const btnContraste = document.getElementById("alterna-contraste");
  
  let tamanhoFonte = 100; // tamanho inicial em %
  
  btnAumentar.addEventListener("click", () => {
    tamanhoFonte += 10;
    document.body.style.fontSize = tamanhoFonte + "%";
  });
  
  btnDiminuir.addEventListener("click", () => {
    if (tamanhoFonte > 70) {
      tamanhoFonte -= 10;
      document.body.style.fontSize = tamanhoFonte + "%";
    }
  });
  
  btnContraste.addEventListener("click", () => {
    document.body.classList.toggle("alto-contraste");
  });
  
  // ========= CONTRASTE EXTRA NO CSS =========
  /* 
  No seu CSS adicione isso:
  
  .alto-contraste {
    background-color: #000 !important;
    color: #fff !important;
  }
  
  .alto-contraste a,
  .alto-contraste h1,
  .alto-contraste h2,
  .alto-contraste p,
  .alto-contraste label {
    color: #fff !important;
  }
  */
  
  
  // ========= FORMULÁRIO =========
  const form = document.querySelector("form");
  
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // Evita envio direto
  
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
  
    if (!nome || !email || !mensagem) {
      alert("Por favor, preencha todos os campos!");
      return;
    }
  
    if (!email.includes("@") || !email.includes(".")) {
      alert("Digite um e-mail válido!");
      return;
    }
  
    alert("Mensagem enviada com sucesso! 🚀");
    form.reset();
  });
  