/**
 * OPERAÇÃO REBOOT // Central de Comando
 * Módulo de Revelação Animada de Dígitos & Desafio das Posturas Corporais
 * E.E. José Mamede de Aquino — Informática para Internet
 */

const STAGES_DATA = {
  1: {
    stationNumber: 1,
    title: 'Bancada de Autópsia (Hardware)',
    clueCode: 'A  M',
    characters: ['A', 'M'],
    type: 'Palavra Afetiva // Letras 1 e 2',
    meaning: 'Letras "A" e "M" conquistadas! Primeira parte da Senha do Cofre.',
    totalLettersSoFar: '2 de 8 letras da palavra reunidas',
    color: '#00F5D4',
    badge: 'HARDWARE HOMOLOGADO',
    stance: {
      title: 'Etapa 1 — Agachamento Técnico (Squat da Apostila)',
      subtitle: 'Postura Física Obrigatória da Bancada 01',
      imageJpg: 'assets/posturas/postura_etapa1_agachamento.jpg',
      imageSvg: 'assets/posturas/postura_etapa1_agachamento.svg',
      desc: 'Um estudante da equipe deve permanecer agachado (posição squat) concentrado lendo e pesquisando a apostila durante a rodada.',
      rule: 'O integrante não pode sentar no chão nem se levantar totalmente enquanto a bancada estiver investigando as peças reais!',
      relayTip: '🔄 Rodízio de Equipe: Se a musculatura da perna queimar, outro integrante da bancada assume o agachamento imediatamente!'
    }
  },
  2: {
    stationNumber: 2,
    title: 'Maleta de Sobrevivência (Ferramental)',
    clueCode: 'O  V',
    characters: ['O', 'V'],
    type: 'Palavra Afetiva // Letras 3 e 4',
    meaning: 'Letras "O" e "V" conquistadas! Metade da Palavra Afetiva liberada.',
    totalLettersSoFar: '4 de 8 letras da palavra reunidas',
    color: '#3A86FF',
    badge: 'FERRAMENTAL APROVADO',
    stance: {
      title: 'Etapa 2 — Modo Estátua / Paraquedas',
      subtitle: 'Postura Física Obrigatória da Bancada 02',
      imageJpg: 'assets/posturas/postura_etapa2_paraquedas.jpg',
      imageSvg: 'assets/posturas/postura_etapa2_paraquedas.svg',
      desc: 'Um integrante deve deitar no chão de barriga para baixo e manter a postura "paraquedas / superman" (peito elevado, braços abertos e pés no ar).',
      rule: 'Nem as mãos nem os pés podem tocar o piso enquanto a equipe estiver separando as ferramentas perigosas das recomendadas!',
      relayTip: '🔄 Rodízio de Equipe: Revezem entre os integrantes para manter o desafio sem sobrecarregar a coluna!'
    }
  },
  3: {
    stationNumber: 3,
    title: 'Protocolo Prevenção & Backup (3-2-1)',
    clueCode: 'O  C',
    characters: ['O', 'C'],
    type: 'Palavra Afetiva // Letras 5 e 6',
    meaning: 'Letras "O" e "C" conquistadas! Falta muito pouco para o Cofre Central.',
    totalLettersSoFar: '6 de 8 letras da palavra reunidas',
    color: '#8338EC',
    badge: 'BACKUP 3-2-1 VALIDADO',
    stance: {
      title: 'Etapa 3 — Equilíbrio de Backup (Livro na Cabeça)',
      subtitle: 'Postura Física Obrigatória da Bancada 03',
      imageJpg: 'assets/posturas/postura_etapa3_equilibrio.jpg',
      imageSvg: 'assets/posturas/postura_etapa3_equilibrio.svg',
      desc: 'Um integrante deve caminhar lentamente em linha reta pelo laboratório equilibrando um livro ou apostila sobre a cabeça sem segurar com as mãos.',
      rule: 'Se o livro escorregar ou cair, o backup falhou! O aluno deve recolocar o livro e recomeçar a caminhada lenta.',
      relayTip: '🔄 Dica de Foco: Olhar fixo em um ponto à frente e passos firmes ajudam na retenção do equilíbrio!'
    }
  },
  4: {
    stationNumber: 4,
    title: 'Central de Diagnóstico & Suporte',
    clueCode: 'Ê  S',
    characters: ['Ê', 'S'],
    type: 'Palavra Afetiva // Letras 7 e 8',
    meaning: 'Letras "Ê" e "S" conquistadas! Todas as 8 letras da Palavra Afetiva foram decodificadas!',
    totalLettersSoFar: '8 de 8 letras completas (A-M-O-V-O-C-Ê-S)',
    color: '#FFB703',
    badge: 'SUPORTE HUMANIZADO OK',
    stance: {
      title: 'Etapa 4 — Suporte com Voz Calma & Polichinelo',
      subtitle: 'Postura Física Obrigatória da Bancada 04',
      imageJpg: 'assets/posturas/postura_etapa4_polichinelo.jpg',
      imageSvg: 'assets/posturas/postura_etapa4_polichinelo.svg',
      desc: 'Um integrante realiza polichinelos em ritmo constante enquanto responde aos chamados de suporte técnico em voz calma, acolhedora e pausada.',
      rule: 'O aluno deve manter o ritmo físico sem demonstrar nervosismo ou irritação com o cliente leigo!',
      relayTip: '🔄 Rodízio de Equipe: Revezem o atendente quando o fôlego diminuir para garantir nota 10 no suporte humanizado.'
    }
  },
  5: {
    stationNumber: 5,
    title: 'Conexão Fantasma (AnyDesk & Remoto)',
    clueCode: '2  A  N  O',
    characters: ['2', 'A', 'N', 'O'],
    type: 'Chave de Ciclo // Avanço ao 2º Ano',
    meaning: 'Código "2ANO" liberado! Todas as chaves mestras estão em mãos da turma.',
    totalLettersSoFar: 'Chave Afetiva AMOVOCÊS + Chave de Ciclo 2ANO prontas para o Cofre!',
    color: '#10B981',
    badge: 'ANYDESK HOMOLOGADO',
    stance: {
      title: 'Etapa 5 — Conexão Espelho (Modo Remoto em Dupla)',
      subtitle: 'Postura Física Obrigatória da Bancada 05',
      imageJpg: 'assets/posturas/postura_etapa5_espelho.jpg',
      imageSvg: 'assets/posturas/postura_etapa5_espelho.svg',
      desc: 'Dois integrantes da equipe ficam em pé frente a frente: um é o Host e o outro é o Client, imitando e espelhando exatamente os mesmos gestos e movimentos em tempo real.',
      rule: 'Se o Host mover o braço esquerdo, o Client deve replicar na mesma hora como um espelho. Latência zero!',
      relayTip: '🔄 Rodízio de Equipe: O restante da bancada preenche o checklist AnyDesk enquanto a dupla mantém a conexão remota espelhada.'
    }
  }
};

class DigitRevealSystem {
  constructor() {
    this.overlay = null;
    this.spinIntervals = [];
  }

  init() {
    this.overlay = document.getElementById('digit-reveal-overlay');
    // Atalho tecla ESC ou Enter para fechar
    window.addEventListener('keydown', (e) => {
      if (this.isOpen()) {
        if (e.key === 'Escape' || e.key === 'Enter') {
          e.preventDefault();
          this.closeReveal();
        }
      }
    });
  }

  isOpen() {
    return this.overlay && this.overlay.classList.contains('active');
  }

  showReveal(stageId) {
    const data = STAGES_DATA[stageId];
    if (!data) return;

    if (!this.overlay) this.init();
    if (!this.overlay) return;

    // Atualiza Textos e Badges
    const badge = document.getElementById('reveal-stage-badge');
    const title = document.getElementById('reveal-stage-title');
    const reelContainer = document.getElementById('reveal-reel-container');
    const meaning = document.getElementById('reveal-meaning-text');
    const progress = document.getElementById('reveal-progress-text');

    if (badge) {
      badge.textContent = `ETAPA 0${stageId} // ${data.badge}`;
      badge.style.color = data.color;
      badge.style.borderColor = data.color;
    }

    if (title) {
      title.textContent = `Decodificação da Bancada 0${stageId}`;
    }

    if (meaning) {
      meaning.innerHTML = `🎁 <strong>Dígitos Revelados:</strong> ${data.meaning}`;
    }

    if (progress) {
      progress.textContent = `📊 Status Geral: ${data.totalLettersSoFar}`;
    }

    // Monta os slots dos dígitos com animação de descramble
    if (reelContainer) {
      reelContainer.innerHTML = '';
      this.spinIntervals.forEach(t => clearInterval(t));
      this.spinIntervals = [];

      const glyphs = ['@', '#', '$', '%', '&', '0', '1', '7', '8', '9', 'X', 'Z', 'F'];

      data.characters.forEach((char, idx) => {
        const card = document.createElement('div');
        card.className = 'reveal-digit-card';
        card.style.borderColor = data.color;
        card.style.boxShadow = `0 0 20px ${data.color}44`;

        const letterSpan = document.createElement('span');
        letterSpan.className = 'reveal-digit-char';
        letterSpan.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
        card.appendChild(letterSpan);
        reelContainer.appendChild(card);

        // Animação de descramble de ~650ms + staggered stop
        const spin = setInterval(() => {
          letterSpan.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
        }, 45);
        this.spinIntervals.push(spin);

        const lockDelay = 650 + (idx * 220);
        setTimeout(() => {
          clearInterval(spin);
          letterSpan.textContent = char;
          card.classList.add('digit-locked');
          card.style.color = data.color;
          card.style.textShadow = `0 0 16px ${data.color}`;
          if (window.soundSystem) window.soundSystem.playClick();
        }, lockDelay);
      });
    }

    this.overlay.classList.add('active');

    if (window.soundSystem) {
      window.soundSystem.playStationUnlock();
    }
    if (window.voiceCueSystem) {
      window.voiceCueSystem.playCodeUnlockedAudio();
    }
  }

  closeReveal() {
    this.spinIntervals.forEach(t => clearInterval(t));
    this.spinIntervals = [];
    if (this.overlay) {
      this.overlay.classList.remove('active');
    }
    if (window.soundSystem) {
      window.soundSystem.playClick();
    }
  }
}

class StanceSystem {
  constructor() {
    this.modal = null;
  }

  init() {
    this.modal = document.getElementById('stance-modal');
    window.addEventListener('keydown', (e) => {
      if (this.isOpen()) {
        if (e.key === 'Escape' || e.key === 'Enter') {
          e.preventDefault();
          this.closeStance();
        }
      }
    });
  }

  isOpen() {
    return this.modal && this.modal.classList.contains('active');
  }

  openStance(stageId) {
    const data = STAGES_DATA[stageId];
    if (!data) return;

    if (!this.modal) this.init();
    if (!this.modal) return;

    const st = data.stance;

    const titleEl = document.getElementById('stance-modal-title');
    const badgeEl = document.getElementById('stance-modal-badge');
    const imgEl = document.getElementById('stance-modal-img');
    const descEl = document.getElementById('stance-modal-desc');
    const ruleEl = document.getElementById('stance-modal-rule');
    const tipEl = document.getElementById('stance-modal-tip');

    if (titleEl) titleEl.textContent = st.title;
    if (badgeEl) {
      badgeEl.textContent = `BANCADA 0${stageId} // REGRA CORPORAL ATIVA`;
      badgeEl.style.color = data.color;
      badgeEl.style.borderColor = data.color;
    }

    if (imgEl) {
      // Carrega imagem JPG e se falhar usa o SVG vetorial
      imgEl.src = st.imageJpg;
      imgEl.onerror = () => { imgEl.src = st.imageSvg; };
      imgEl.alt = st.title;
    }

    if (descEl) descEl.textContent = st.desc;
    if (ruleEl) ruleEl.textContent = st.rule;
    if (tipEl) tipEl.textContent = st.relayTip;

    this.modal.classList.add('active');

    if (window.soundSystem) window.soundSystem.playClick();
    if (window.voiceCueSystem) {
      window.voiceCueSystem.playPoseAudio(stageId);
    }
  }

  closeStance() {
    if (this.modal) {
      this.modal.classList.remove('active');
    }
    if (window.soundSystem) window.soundSystem.playClick();

    // Ao fechar a pose e focar na tela da missão, executa o áudio da missão daquela etapa
    const stId = window.slideDeck ? window.slideDeck.currentSlide - 2 : null;
    if (stId >= 1 && stId <= 5 && window.voiceCueSystem) {
      window.voiceCueSystem.playMissionAudio(stId);
    }
  }
}

// Funções de controle do Modal de Vídeo AnyDesk (Bancada 05)
window.expandAnydeskVideo = function() {
  const modal = document.getElementById('anydesk-video-modal');
  const modalVid = document.getElementById('anydesk-modal-video');
  const inlineVid = document.getElementById('anydesk-demo-video');
  if (modal) modal.classList.add('active');
  if (modalVid) {
    if (inlineVid && inlineVid.currentTime) {
      modalVid.currentTime = inlineVid.currentTime;
    }
    modalVid.play().catch(e => console.warn('Modal video play error:', e));
  }
  // Ao clicar/expandir o vídeo, executa o áudio "Orientações vídeo"
  if (window.voiceCueSystem) {
    window.voiceCueSystem.playVideoOrientationsAudio();
  }
};

window.closeAnydeskVideo = function() {
  const modal = document.getElementById('anydesk-video-modal');
  const modalVid = document.getElementById('anydesk-modal-video');
  if (modal) modal.classList.remove('active');
  if (modalVid) modalVid.pause();
  if (window.voiceCueSystem) window.voiceCueSystem.stop();
};

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const vidModal = document.getElementById('anydesk-video-modal');
    if (vidModal && vidModal.classList.contains('active')) {
      window.closeAnydeskVideo();
    }
  }
});

// Instâncias Globais
window.digitRevealSystem = new DigitRevealSystem();
window.stanceSystem = new StanceSystem();

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.digitRevealSystem.init();
    window.stanceSystem.init();
  });
} else {
  window.digitRevealSystem.init();
  window.stanceSystem.init();
}
