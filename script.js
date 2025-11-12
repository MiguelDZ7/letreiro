// ======== CONTROLE DO LETREIRO ========

const texto = document.getElementById('letreiro');
const container = document.querySelector('.container');

let posicao = 0;                
const velocidade = 2;           // controle da velocidade (px por frame)

function animarLetreiro() {
  const larguraTexto = texto.offsetWidth;
  const larguraContainer = container.offsetWidth;

  posicao += velocidade;

  // Quando o texto sai completamente pela direita, volta do lado esquerdo
  if (posicao > larguraContainer) {
    posicao = -larguraTexto;
  }

  texto.style.left = posicao + "px";
  requestAnimationFrame(animarLetreiro);
}

// iniciar a animação
animarLetreiro();
