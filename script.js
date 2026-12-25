// --- CABEÇALHO DINÂMICO ---
const tituloCarta = document.getElementById('titulo-carta');
const subtituloCarta = document.getElementById('subtitulo-carta');
const tagTopo = document.getElementById('tag-topo');

function atualizarCabecalho({ tag, titulo, subtitulo }) {
  if (tagTopo && tag !== undefined) tagTopo.textContent = tag;
  if (tituloCarta && titulo !== undefined) tituloCarta.textContent = titulo;
  if (subtituloCarta && subtitulo !== undefined) subtituloCarta.textContent = subtitulo;
}

// --- MÍDIAS DO SPLASH (TROQUE PELOS SEUS ARQUIVOS) ---
const itensSplash = [
  { tipo: 'imagem', src: 'Xauxixa.png', alt: 'Super fofa' },
  { tipo: 'imagem', src: 'Lilica.png', alt: 'Voce' },
  { tipo: 'video', src: 'Nos.mp4', alt: 'Nosso unico registro juntos (até agora)' },
  { tipo: 'video', src: 'eu.mp4', alt: 'Eu fazendo ciume' },
  { tipo: 'imagem', src: 'lili.jpeg', alt: 'Voce de novo' },
  { tipo: 'imagem', src: 'lilinova.jpeg', alt: 'Voce de novo' },
  { tipo: 'imagem', src: 'pastel.jpeg', alt: 'Voce de novo' },
  { tipo: 'imagem', src: 'lilidenatal.jpeg', alt: 'Voce de novo' },
  { tipo: 'imagem', src: 'emo.jpeg', alt: 'Voce de novo' },
  { tipo: 'imagem', src: 'coisamaislinda.jpeg', alt: 'Voce de novo' },
  { tipo: 'imagem', src: 'pitico.jpg', alt: 'eu sendo eu'}
];

const camadaSplash = document.getElementById('camada-splash');
const previewMidia = document.getElementById('preview-midia');
const previewConteudo = document.getElementById('preview-conteudo');
const btnFecharPreview = document.getElementById('btn-fechar-preview');

function abrirPreviewMidia(item) {
  if (!previewMidia || !previewConteudo) return;
  previewConteudo.innerHTML = '';

  if (item.tipo === 'video') {
    const vid = document.createElement('video');
    vid.src = item.src;
    vid.controls = true;
    vid.autoplay = true;
    vid.playsInline = true;
    previewConteudo.appendChild(vid);
  } else {
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt || 'Imagem ampliada';
    previewConteudo.appendChild(img);
  }

  previewMidia.classList.remove('escondida');
}

function fecharPreviewMidia() {
  if (!previewMidia || !previewConteudo) return;
  const videoAtivo = previewConteudo.querySelector('video');
  if (videoAtivo) videoAtivo.pause();
  previewConteudo.innerHTML = '';
  previewMidia.classList.add('escondida');
}

if (btnFecharPreview) {
  btnFecharPreview.addEventListener('click', fecharPreviewMidia);
}

if (previewMidia) {
  previewMidia.addEventListener('click', (e) => {
    if (e.target === previewMidia) fecharPreviewMidia();
  });
}

function dispararSplashLembrancas() {
  if (!camadaSplash || itensSplash.length === 0) return;

  const centroX = window.innerWidth / 2;
  const centroY = window.innerHeight / 2;

  itensSplash.forEach((item, idx) => {
    const el = document.createElement('div');
    el.className = 'item-flutuante';

    const rotInicial = `${(Math.random() * 24 - 12).toFixed(1)}deg`;
    const rotAlvo = `${(Math.random() * 18 - 9).toFixed(1)}deg`;
    el.style.setProperty('--rot-inicial', rotInicial);
    el.style.setProperty('--rot-alvo', rotAlvo);
    el.style.left = `${centroX}px`;
    el.style.top = `${centroY}px`;

    if (item.tipo === 'video') {
      const vid = document.createElement('video');
      vid.src = item.src;
      vid.muted = true;
      vid.loop = true;
      vid.autoplay = true;
      vid.playsInline = true;
      el.appendChild(vid);
    } else {
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.alt || `Lembrança ${idx + 1}`;
      el.appendChild(img);
    }

    el.addEventListener('click', (e) => {
      e.stopPropagation();
      abrirPreviewMidia(item);
    });

    camadaSplash.appendChild(el);

    const margemX = Math.min(120, window.innerWidth * 0.18);
    const margemY = Math.min(120, window.innerHeight * 0.18);
    const destinoX = margemX + Math.random() * Math.max(80, window.innerWidth - margemX * 2);
    const destinoY = margemY + Math.random() * Math.max(80, window.innerHeight - margemY * 2);

    setTimeout(() => {
      el.classList.add('visivel');
      el.style.left = `${destinoX}px`;
      el.style.top = `${destinoY}px`;
    }, 30 + idx * 90);

    setTimeout(() => {
      el.classList.add('flutuando');
    }, 700 + idx * 90);

    setTimeout(() => {
      el.classList.remove('flutuando');
      el.classList.add('saindo');
      setTimeout(() => el.remove(), 650);
    }, 6200 + idx * 120);
  });
}

// --- 2. CONTROLE DE ÁUDIO E FADE IN ---
const player = document.getElementById('player-musica');
const btnMusica = document.getElementById('btn-musica');
const toastMusica = document.getElementById('toast-musica');

function atualizarToastMusica() {
  if (!toastMusica || !player) return;
  if (!player.paused) {
    toastMusica.classList.remove('escondida');
    toastMusica.classList.add('tocando');
  } else {
    toastMusica.classList.remove('tocando');
  }
}

function tocarComFadeIn(audio, volumeFinal = 0.7, duracaoMs = 2500) {
  if (!audio) return;

  audio.pause();
  audio.volume = 0;

  if (audio.readyState === 0) {
    audio.load();
  }

  audio.play().then(() => {
    if (btnMusica) btnMusica.textContent = 'Pausar música';

    const passoTempo = 50;
    const incremento = volumeFinal / (duracaoMs / passoTempo);

    const intervalo = setInterval(() => {
      if (audio.volume + incremento >= volumeFinal) {
        audio.volume = volumeFinal;
        clearInterval(intervalo);
      } else {
        audio.volume += incremento;
      }
    }, passoTempo);
  }).catch(() => {
    audio.volume = volumeFinal;
    audio.play().catch(() => {
      if (btnMusica) btnMusica.textContent = 'Confira musica1.mp3 na pasta';
    });
  });
}

if (btnMusica && player) {
  btnMusica.addEventListener('click', () => {
    if (player.paused) {
      tocarComFadeIn(player, 0.7, 1500);
    } else {
      player.pause();
      btnMusica.textContent = 'Tocar música';
    }
  });
}

if (player) {
  player.addEventListener('play', atualizarToastMusica);
  player.addEventListener('pause', atualizarToastMusica);
  player.addEventListener('ended', () => {
    if (toastMusica) {
      toastMusica.classList.remove('tocando');
      toastMusica.classList.add('escondida');
    }
    if (btnMusica) btnMusica.textContent = 'Tocar / Pausar música';
  });
}

// --- 1. CARTÕES DE LEMBRANÇAS ---
document.querySelectorAll('.card').forEach((card) => {
  card.addEventListener('click', () => {
    const tipo = card.getAttribute('data-tipo');
    const detalhe = card.getAttribute('data-detalhe');
    const textoEl = card.querySelector('.card-texto');
    const tituloCard = card.querySelector('.card-titulo')?.textContent?.trim().toLowerCase();

    if (detalhe && textoEl) {
      textoEl.textContent = detalhe;
    }

    if ((tipo === 'musica' || tituloCard === 'música' || tituloCard === 'musica') && player && player.paused) {
      tocarComFadeIn(player, 0.7, 2500);
    }

    if (tipo === 'loki' && !card.querySelector('.loki-mini')) {
      const srcLoki = card.getAttribute('data-src') || 'loki.webp';
      const box = document.createElement('div');
      box.className = 'loki-box';

      const img = document.createElement('img');
      img.src = srcLoki;
      img.alt = 'Loki';
      img.className = 'loki-mini';
      img.addEventListener('click', (e) => {
        e.stopPropagation();
        abrirPreviewMidia({ tipo: 'imagem', src: srcLoki, alt: 'Loki' });
      });

      box.appendChild(img);
      card.appendChild(box);
    }

    if (tipo === 'splash' || tituloCard === 'lembranças' || tituloCard === 'lembrancas') {
      dispararSplashLembrancas();
    }
  });
});

function normalizarResposta(texto) {
  return texto.trim().toLowerCase();
}

// --- 3. ETAPA 1 -> ETAPA 2 (TROCA NA MESMA CARTA) ---
const etapaBloqueio = document.getElementById('etapa-bloqueio');
const conteudoCarta = document.getElementById('conteudo-carta');
const erroBloqueio = document.getElementById('erro-bloqueio');
const inputSenhaBloqueio = document.getElementById('input-senha-bloqueio');
const btnSenhaBloqueio = document.getElementById('btn-senha-bloqueio');
const senhasBloqueioValidas = ['natal', 'senha1'];

function mostrarConteudoCarta() {
  if (erroBloqueio) erroBloqueio.classList.add('escondida');
  if (etapaBloqueio) etapaBloqueio.classList.add('escondida');
  if (conteudoCarta) conteudoCarta.classList.remove('escondida');

  atualizarCabecalho({
    tag: 'HIHIEIHISEJHISDHJIEJSOIDFJOIESFJ',
    titulo: 'Algumas coisas que me lembram você',
    subtitulo: 'Clica nos bilhetinhos antes de ir pro final.'
  });
}

function validarBloqueio(respostaDigitada) {
  const limpa = normalizarResposta(respostaDigitada);
  if (limpa && senhasBloqueioValidas.includes(limpa)) {
    mostrarConteudoCarta();
  } else if (erroBloqueio) {
    erroBloqueio.classList.remove('escondida');
  }
}

document.querySelectorAll('#opcoes-bloqueio .btn-opcao').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.getAttribute('data-correta') === 'true') {
      mostrarConteudoCarta();
    } else if (erroBloqueio) {
      erroBloqueio.classList.remove('escondida');
    }
  });
});

if (btnSenhaBloqueio && inputSenhaBloqueio) {
  btnSenhaBloqueio.addEventListener('click', () => validarBloqueio(inputSenhaBloqueio.value));
  inputSenhaBloqueio.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') validarBloqueio(inputSenhaBloqueio.value);
  });
}

// --- 4. BOTÃO REVELAR -> QUIZ DO TEXTO -> MENSAGEM + MÚSICA ---
const btnRevelar = document.getElementById('btn-revelar');
const quizTexto = document.getElementById('quiz-texto');
const erroTexto = document.getElementById('erro-texto');
const inputSenhaTexto = document.getElementById('input-senha-texto');
const btnSenhaTexto = document.getElementById('btn-senha-texto');
const mensagemFinal = document.getElementById('mensagem-final');
const senhasTextoValidas = ['carta', 'senha2'];

if (btnRevelar && quizTexto) {
  btnRevelar.addEventListener('click', () => {
    btnRevelar.classList.add('escondida');
    quizTexto.classList.remove('escondida');
    quizTexto.scrollIntoView({ behavior: 'smooth', block: 'center' });

    atualizarCabecalho({
      tag: 'último passo',
      titulo: 'Quase lá...',
      subtitulo: 'Se prove mais uma vez. Não estou convencido.'
    });
  });
}

function revelarTextoEMusica() {
  if (erroTexto) erroTexto.classList.add('escondida');
  if (quizTexto) quizTexto.classList.add('escondida');
  if (mensagemFinal) {
    mensagemFinal.classList.remove('escondida');
    mensagemFinal.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  if (player && player.paused) {
    tocarComFadeIn(player, 0.7, 2500);
  }

  atualizarCabecalho({
    tag: 'feliz natal',
    titulo: 'Para você',
    subtitulo: 'Escrevi isso com calma.'
  });
}

function validarQuizTexto(respostaDigitada) {
  const limpa = normalizarResposta(respostaDigitada);
  if (limpa && senhasTextoValidas.includes(limpa)) {
    revelarTextoEMusica();
  } else if (erroTexto) {
    erroTexto.classList.remove('escondida');
  }
}

document.querySelectorAll('#opcoes-texto .btn-opcao').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.getAttribute('data-correta') === 'true') {
      revelarTextoEMusica();
    } else if (erroTexto) {
      erroTexto.classList.remove('escondida');
    }
  });
});

if (btnSenhaTexto && inputSenhaTexto) {
  btnSenhaTexto.addEventListener('click', () => validarQuizTexto(inputSenhaTexto.value));
  inputSenhaTexto.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') validarQuizTexto(inputSenhaTexto.value);
  });
}

// --- 5. EFEITO DE NEVE ---
function criarFloco() {
  const floco = document.createElement('span');
  floco.className = 'floco';
  floco.textContent = '❄';
  floco.style.left = `${Math.random() * 100}vw`;
  floco.style.fontSize = `${10 + Math.random() * 12}px`;
  const duracao = 5 + Math.random() * 5;
  floco.style.animationDuration = `${duracao}s`;
  document.body.appendChild(floco);

  setTimeout(() => {
    floco.remove();
  }, duracao * 1000);
}

setInterval(criarFloco, 350);
