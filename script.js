
"use strict";

// ========================================
// INTRÍNSECA ATELIER — PRÉ-LANÇAMENTO
// ========================================

// Lançamento: 12/12/2026, meia-noite em Brasília
const dataLancamento = new Date(
  "2026-12-12T00:00:00-03:00"
).getTime();

// Preencher quando o Instagram for confirmado
const instagramUrl = "";

const elementos = {
  dias: document.getElementById("dias"),
  horas: document.getElementById("horas"),
  minutos: document.getElementById("minutos"),
  segundos: document.getElementById("segundos")
};

const contadorArea = document.querySelector(".contador-area");
const mensagem = document.getElementById("mensagem-lancamento");
const botaoInstagram = document.getElementById("instagram");

// ========================================
// CONTAGEM REGRESSIVA
// ========================================

function formatar(numero) {
  return String(numero).padStart(2, "0");
}

function atualizarContagem() {
  const diferenca = Math.max(
    0,
    dataLancamento - Date.now()
  );

  const totalSegundos = Math.floor(diferenca / 1000);

  const dias = Math.floor(totalSegundos / 86400);
  const horas = Math.floor((totalSegundos % 86400) / 3600);
  const minutos = Math.floor((totalSegundos % 3600) / 60);
  const segundos = totalSegundos % 60;

  elementos.dias.textContent = formatar(dias);
  elementos.horas.textContent = formatar(horas);
  elementos.minutos.textContent = formatar(minutos);
  elementos.segundos.textContent = formatar(segundos);

  if (diferenca === 0) {
    contadorArea.hidden = true;
    mensagem.hidden = false;
    return true;
  }

  return false;
}

if (!atualizarContagem()) {
  const intervaloContador = setInterval(() => {
    if (atualizarContagem()) {
      clearInterval(intervaloContador);
    }
  }, 1000);
}

// ========================================
// INSTAGRAM
// ========================================

if (botaoInstagram && instagramUrl) {
  try {
    const url = new URL(instagramUrl);

    if (
      url.protocol === "https:" &&
      ["instagram.com", "www.instagram.com"].includes(
        url.hostname.toLowerCase()
      )
    ) {
      botaoInstagram.href = url.href;
      botaoInstagram.hidden = false;
    }
  } catch {
    console.warn("Link do Instagram inválido.");
  }
}

// ========================================
// ANIMAÇÃO CINEMATOGRÁFICA
// ========================================

const titulo = document.getElementById("texto-digitando");
const cursor = document.querySelector(".cursor-digitacao");

const reduzirMovimento = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (titulo && !reduzirMovimento) {
  const frase = titulo.textContent.trim();

  // Ativa as animações CSS
  document.body.classList.add("animacoes-ativas");

  // Mantém a largura do título enquanto digita
  titulo.style.display = "inline-block";
  titulo.style.minWidth = `${frase.length}ch`;
  titulo.style.textAlign = "left";

  titulo.textContent = "";

  let indice = 0;

  function digitar() {
    if (indice < frase.length) {
      titulo.textContent += frase.charAt(indice);
      indice++;

      setTimeout(digitar, 190);
    } else if (cursor) {
      setTimeout(() => {
        cursor.style.animation = "none";
        cursor.style.opacity = "0";
      }, 1200);
    }
  }

  // Começa após a entrada inicial da fotografia
  setTimeout(digitar, 1300);
}
