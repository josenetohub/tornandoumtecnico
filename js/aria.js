/**
 * OPERAÇÃO REBOOT // Central de Comando
 * Módulo da A.R.I.A. — Comando de Etapas Físicas & Narração
 */

class AriaSystem {
  constructor() {
    this.currentTransmission = 1;
    this.isPlaying = false;
    this.isPaused = false;
    this.currentMood = 'idle';
    this.speechRate = 1.05;
    this.synth = window.speechSynthesis || null;
    this.currentUtterance = null;
    this.currentParagraphIndex = 0;
    this.animFrameId = null;

    // Transmissões sincronizadas com a dinâmica física da sala
    this.transmissions = {
      1: {
        id: 1,
        code: 'TX-01',
        title: 'TX-01 // Convocação da Turma',
        badge: 'ALERTA INICIAL',
        mood: 'alert',
        paragraphs: [
          'Atenção, esquadrão do 1º Ano de Informática para Internet do José Mamede!',
          'Aqui é a A.R.I.A. O Servidor de Transição sofreu um bloqueio crítico.',
          'Nas bancadas da sala, cada equipe recebeu pastas com atividades físicas e materiais reais.',
          'Usem a tela como guia de comando, consultem as apostilas e resolvam os desafios práticos!',
          'Cada etapa validada concederá pistas para as duas chaves mestras do Cofre Central. Bom trabalho!'
        ],
        videoPromptAi: `[PROMPT IA - VÍDEO A.R.I.A. TX-01]
Tool: HeyGen / D-ID / Runway Gen-3
Visual: Holographic cyberpunk female AI avatar, dark lab background, glowing cyan circuits, voice wave pulses.
Script: "Atenção estudantes do 1º Ano do Mamede! O servidor foi bloqueado. Abram as pastas físicas nas bancadas, consultem as apostilas e cumpram as 5 etapas para liberar o Cofre Central!"`
      },
      2: {
        id: 2,
        code: 'TX-02',
        title: 'TX-02 // Alerta de Bancada',
        badge: 'MEIO DE MISSÃO',
        mood: 'analyzing',
        paragraphs: [
          'A.R.I.A. na escuta! Acompanhando o progresso das bancadas.',
          'Lembrem-se: técnico de verdade prioriza a prevenção antes da pane.',
          'Confiram a separação física dos materiais seguros e a regra 3-2-1 de backup na folha.',
          'Validem cada etapa com o professor antes de avançar para a próxima bancada!'
        ],
        videoPromptAi: `[PROMPT IA - VÍDEO A.R.I.A. TX-02]
Tool: HeyGen / D-ID / Runway Gen-3
Visual: Holographic AI avatar showing floating schematics of motherboards and backup clouds.
Script: "A.R.I.A. de volta! Confiram com rigor a montagem física da maleta e o plano de backup. O tempo está correndo na bancada!"`
      },
      3: {
        id: 3,
        code: 'TX-03',
        title: 'TX-03 // Protocolo de Desbloqueio',
        badge: 'DESBLOQUEIO',
        mood: 'success',
        paragraphs: [
          'Atenção esquadrão! Todas as 5 bancadas físicas foram concluídas com sucesso!',
          'As pistas reunidas formam duas chaves fundamentais: a palavra de encerramento e o código do próximo ano.',
          'Digitem as chaves no Cofre Central e emitam o Certificado Oficial de Aptidão ao 2º Ano!'
        ],
        videoPromptAi: `[PROMPT IA - VÍDEO A.R.I.A. TX-03]
Tool: HeyGen / D-ID / Runway Gen-3
Visual: Celebratory golden emerald AI avatar, digital sparkles and welcoming smile.
Script: "Parabéns, esquadrão! Com as 5 etapas concluídas, destravem o Cofre com as duas chaves da missão e recebam o Certificado de Aptidão ao 2º Ano!"`
      }
    };

    this.customVideos = this.loadCustomVideos();
    this.activeMode = 'speech';
  }

  loadCustomVideos() {
    const saved = localStorage.getItem('op_reboot_custom_videos');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.warn(e); }
    }
    return { 1: '', 2: '', 3: '' };
  }

  saveCustomVideos(videos) {
    this.customVideos = { ...this.customVideos, ...videos };
    localStorage.setItem('op_reboot_custom_videos', JSON.stringify(this.customVideos));
  }

  selectTransmission(index) {
    if (!this.transmissions[index]) return;
    this.stop();
    this.currentTransmission = index;
    this.currentParagraphIndex = 0;
    this.currentMood = this.transmissions[index].mood;
    this.updateUI();
  }

  play() {
    if (window.soundSystem) window.soundSystem.playTransmissionChirp();
    if (window.soundtrackSystem) window.soundtrackSystem.duck();

    if (!this.synth) {
      this.simulateSpeechWithoutApi();
      return;
    }

    if (this.isPaused) {
      this.synth.resume();
      this.isPlaying = true;
      this.isPaused = false;
      this.updateUI();
      return;
    }

    this.synth.cancel();
    this.isPlaying = true;
    this.isPaused = false;
    this.speakParagraph(this.currentParagraphIndex);
    this.startVisualizer();
    this.updateUI();
  }

  pause() {
    if (this.synth && this.isPlaying) {
      this.synth.pause();
      this.isPaused = true;
      this.isPlaying = false;
      this.stopVisualizer();
      this.updateUI();
    }
    if (window.soundtrackSystem) window.soundtrackSystem.unduck();
  }

  stop() {
    if (this.synth) this.synth.cancel();
    if (this.fallbackTimer) {
      clearInterval(this.fallbackTimer);
      this.fallbackTimer = null;
    }
    this.isPlaying = false;
    this.isPaused = false;
    this.currentParagraphIndex = 0;
    this.stopVisualizer();
    this.updateUI();
    if (window.soundtrackSystem) window.soundtrackSystem.unduck();
  }

  speakParagraph(index) {
    const tx = this.transmissions[this.currentTransmission];
    if (!tx || index >= tx.paragraphs.length) {
      this.stop();
      return;
    }

    this.currentParagraphIndex = index;
    this.updateSubtitleText(tx.paragraphs[index], index, tx.paragraphs.length);

    const text = tx.paragraphs[index];
    const utterance = new SpeechSynthesisUtterance(text);
    this.currentUtterance = utterance;

    utterance.lang = 'pt-BR';
    utterance.rate = this.speechRate;
    utterance.pitch = 1.05;

    const voices = this.synth.getVoices ? this.synth.getVoices() : [];
    const ptVoices = voices.filter(v => v.lang.startsWith('pt') || v.lang.startsWith('PT'));
    if (ptVoices.length > 0) {
      const preferred = ptVoices.find(v => /maria|francisca|google|luciana|helena/i.test(v.name)) || ptVoices[0];
      utterance.voice = preferred;
    }

    utterance.onend = () => {
      if (this.isPlaying) {
        if (index + 1 < tx.paragraphs.length) {
          setTimeout(() => {
            if (this.isPlaying) this.speakParagraph(index + 1);
          }, 350);
        } else {
          this.stop();
          if (window.soundSystem) window.soundSystem.playSuccess();
        }
      }
    };

    utterance.onerror = () => {
      if (this.isPlaying && index + 1 < tx.paragraphs.length) {
        setTimeout(() => this.speakParagraph(index + 1), 1500);
      } else {
        this.stop();
      }
    };

    this.synth.speak(utterance);
  }

  simulateSpeechWithoutApi() {
    const tx = this.transmissions[this.currentTransmission];
    this.isPlaying = true;
    this.startVisualizer();
    let idx = this.currentParagraphIndex;

    const advance = () => {
      if (!this.isPlaying) return;
      if (idx < tx.paragraphs.length) {
        this.currentParagraphIndex = idx;
        this.updateSubtitleText(tx.paragraphs[idx], idx, tx.paragraphs.length);
        idx++;
        this.fallbackTimer = setTimeout(advance, 4000);
      } else {
        this.stop();
      }
    };
    advance();
  }

  updateSubtitleText(text) {
    const subElem = document.getElementById('aria-subtitle-text');
    if (subElem) {
      subElem.innerHTML = `<span class="highlight-pulse">${text}</span>`;
    }
  }

  startVisualizer() {
    const canvas = document.getElementById('aria-audio-visualizer');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let phase = 0;

    const render = () => {
      if (!this.isPlaying) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;
      const barCount = 20;
      const barWidth = (width / barCount) - 2;

      for (let i = 0; i < barCount; i++) {
        const factor = Math.sin((i / barCount) * Math.PI) * (0.3 + 0.7 * Math.sin(phase + i * 0.45));
        const barHeight = Math.max(3, factor * (height * 0.85));

        const grad = ctx.createLinearGradient(0, height - barHeight, 0, height);
        grad.addColorStop(0, '#00F5D4');
        grad.addColorStop(1, '#3A86FF');

        ctx.fillStyle = grad;
        ctx.fillRect(i * (barWidth + 2), height - barHeight, barWidth, barHeight);
      }

      phase += 0.18;
      this.animFrameId = requestAnimationFrame(render);
    };

    if (this.animFrameId) cancelAnimationFrame(this.animFrameId);
    this.animFrameId = requestAnimationFrame(render);
  }

  stopVisualizer() {
    if (this.animFrameId) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
    const canvas = document.getElementById('aria-audio-visualizer');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  getAvatarSvg(mood = 'idle') {
    let primaryGlow = '#00F5D4';
    let ringColor = '#3A86FF';
    let eyePulseClass = 'aria-eye-pulse-cyan';

    if (mood === 'alert') {
      primaryGlow = '#FFB703';
      ringColor = '#EF476F';
      eyePulseClass = 'aria-eye-pulse-alert';
    } else if (mood === 'analyzing') {
      primaryGlow = '#8338EC';
      ringColor = '#3A86FF';
      eyePulseClass = 'aria-eye-pulse-purple';
    } else if (mood === 'success') {
      primaryGlow = '#10B981';
      ringColor = '#00F5D4';
      eyePulseClass = 'aria-eye-pulse-green';
    }

    return `
      <svg class="aria-avatar-svg ${this.isPlaying ? 'speaking' : ''} mood-${mood}" viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="glow-aria" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        <circle cx="80" cy="80" r="72" fill="none" stroke="${ringColor}" stroke-width="1.5" stroke-dasharray="6 5" opacity="0.4" class="aria-ring-outer" />
        <circle cx="80" cy="80" r="64" fill="none" stroke="${primaryGlow}" stroke-width="1.2" stroke-dasharray="12 8" opacity="0.6" class="aria-ring-mid" />
        <circle cx="80" cy="80" r="54" fill="#0B0F19" stroke="${primaryGlow}" stroke-width="2.5" filter="url(#glow-aria)" />

        <g class="aria-core-group">
          <circle cx="80" cy="80" r="32" fill="rgba(0, 245, 212, 0.15)" />
          <polygon points="80,54 102,67 102,93 80,106 58,93 58,67" fill="none" stroke="${primaryGlow}" stroke-width="2" class="aria-core-hex" />
          <circle cx="80" cy="80" r="13" fill="#0B0F19" stroke="${primaryGlow}" stroke-width="1.5" />
          <circle cx="80" cy="80" r="7" fill="${primaryGlow}" class="aria-pupil ${eyePulseClass}" />
          <circle cx="77" cy="77" r="2.5" fill="#FFF" />
        </g>

        <g class="aria-voice-waves" opacity="${this.isPlaying ? '1' : '0.25'}">
          <path d="M 68 114 Q 80 120 92 114" fill="none" stroke="${primaryGlow}" stroke-width="2" stroke-linecap="round" class="aria-mouth-wave" />
        </g>
      </svg>
    `;
  }

  updateUI() {
    const tx = this.transmissions[this.currentTransmission];
    if (!tx) return;

    const playBtn = document.getElementById('aria-play-btn');
    const avatarContainer = document.getElementById('aria-avatar-box');
    const badgeElem = document.getElementById('aria-transmission-badge');

    if (badgeElem) {
      badgeElem.textContent = tx.code;
      badgeElem.className = `tech-badge badge-${tx.mood}`;
    }

    if (playBtn) {
      playBtn.innerHTML = this.isPlaying
        ? '⏸ Pausar'
        : '▶ Ouvir A.R.I.A.';
      playBtn.className = this.isPlaying ? 'btn btn-sm btn-warning' : 'btn btn-sm btn-primary';
    }

    if (avatarContainer) {
      avatarContainer.innerHTML = this.getAvatarSvg(tx.mood);
    }

    if (!this.isPlaying && !this.isPaused) {
      this.updateSubtitleText(tx.paragraphs[0]);
    }
  }
}

window.ariaSystem = new AriaSystem();
