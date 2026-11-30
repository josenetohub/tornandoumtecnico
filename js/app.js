/**
 * OPERAÇÃO REBOOT // Central de Comando
 * Controlador da Apresentação em Slides — Tela de Apoio e Comando de Etapas
 * E.E. José Mamede de Aquino — Informática para Internet
 */

class SlideDeckController {
  constructor() {
    this.totalSlides = 8;
    this.currentSlide = 1;
    this.storageKey = 'op_reboot_current_slide';
    this.showHintMap = {};
  }

  init() {
    this.bindKeyboardShortcuts();
    this.bindTopBarTools();
    this.bindSlideButtons();
    this.updateHeaderProgress();

    // 1. Inicializa subsistemas de áudio e trilha sonora PRIMEIRO
    if (window.soundSystem) window.soundSystem.init();
    if (window.soundtrackSystem) window.soundtrackSystem.init();
    if (window.vaultSystem) window.vaultSystem.init();
    if (window.teacherPanel) window.teacherPanel.init();
    if (window.ariaSystem) window.ariaSystem.updateUI();

    // 2. Restaura slide salvo ou inicia no slide 1
    const saved = localStorage.getItem(this.storageKey);
    const initialSlide = saved ? parseInt(saved, 10) : 1;
    this.goToSlide(isNaN(initialSlide) ? 1 : initialSlide, false);

    // Inicia cronômetro (padrão 75 min) se ainda não estiver rodando
    if (window.missionTimer && !window.missionTimer.isRunning && window.missionTimer.remainingSeconds > 0) {
      window.missionTimer.start();
    }
  }

  bindKeyboardShortcuts() {
    window.addEventListener('keydown', (e) => {
      // Não aciona navegação se estiver em modal ou digitando
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
      if (window.icebreakerSystem && window.icebreakerSystem.isOpen) return;
      if (window.teacherPanel && window.teacherPanel.isOpen) return;
      if (window.stanceSystem && window.stanceSystem.isOpen()) return;
      if (window.digitRevealSystem && window.digitRevealSystem.isOpen()) return;

      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        this.nextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        this.prevSlide();
      } else if (e.key >= '1' && e.key <= '8' && (e.altKey || e.ctrlKey)) {
        e.preventDefault();
        this.goToSlide(parseInt(e.key, 10));
      }
    });
  }

  bindSlideButtons() {
    const btnPrev = document.getElementById('btn-slide-prev');
    const btnNext = document.getElementById('btn-slide-next');

    if (btnPrev) btnPrev.addEventListener('click', () => this.prevSlide());
    if (btnNext) btnNext.addEventListener('click', () => this.nextSlide());
  }

  bindTopBarTools() {
    // Timer
    if (window.missionTimer) {
      const timerDisplay = document.getElementById('topbar-timer-display');
      const pauseBtn = document.getElementById('topbar-timer-pause');

      window.missionTimer.subscribe(state => {
        if (timerDisplay) {
          timerDisplay.textContent = state.formatted;
          timerDisplay.className = `timer-clock status-${state.status}`;
        }
        if (pauseBtn) {
          pauseBtn.innerHTML = state.isRunning ? '⏸' : '▶';
          pauseBtn.title = state.isRunning ? 'Pausar Cronômetro' : 'Retomar Cronômetro';
        }
      });

      if (pauseBtn) {
        pauseBtn.addEventListener('click', () => {
          window.missionTimer.toggle();
          if (window.soundSystem) window.soundSystem.playClick();
        });
      }
    }

    // Áudio
    const audioBtn = document.getElementById('topbar-audio-toggle');
    if (audioBtn) {
      const updateAudioIcon = () => {
        const isMuted = window.soundSystem ? window.soundSystem.isMuted() : false;
        audioBtn.innerHTML = isMuted ? '🔇' : '🔊';
        audioBtn.title = isMuted ? 'Ativar Efeitos Sonoros' : 'Mutar Efeitos';
        audioBtn.className = isMuted ? 'icon-btn muted' : 'icon-btn active';
      };
      updateAudioIcon();
      audioBtn.addEventListener('click', () => {
        if (window.soundSystem) {
          window.soundSystem.toggleMute();
          updateAudioIcon();
          if (!window.soundSystem.isMuted()) window.soundSystem.playClick();
        }
      });
    }

    // Trilha Sonora
    const musicBtn = document.getElementById('topbar-music-toggle');
    if (musicBtn) {
      musicBtn.addEventListener('click', () => {
        if (window.soundtrackSystem) {
          window.soundtrackSystem.togglePlay();
        }
      });
    }
  }

  goToSlide(slideNumber, playAudio = true) {
    if (slideNumber < 1 || slideNumber > this.totalSlides) return;

    this.currentSlide = slideNumber;
    localStorage.setItem(this.storageKey, this.currentSlide);

    // Alterna slides visíveis
    for (let i = 1; i <= this.totalSlides; i++) {
      const slide = document.getElementById(`slide-${i}`);
      const dot = document.getElementById(`slide-dot-${i}`);
      if (slide) {
        if (i === this.currentSlide) slide.classList.add('active-slide');
        else slide.classList.remove('active-slide');
      }
      if (dot) {
        if (i === this.currentSlide) dot.classList.add('active');
        else dot.classList.remove('active');
      }
    }

    // Atualiza contador e botões
    const indicator = document.getElementById('slide-counter-label');
    const btnPrev = document.getElementById('btn-slide-prev');
    const btnNext = document.getElementById('btn-slide-next');

    if (indicator) {
      indicator.textContent = `${this.currentSlide} / ${this.totalSlides}`;
    }

    if (btnPrev) {
      btnPrev.disabled = this.currentSlide === 1;
      btnPrev.style.opacity = this.currentSlide === 1 ? '0.4' : '1';
    }

    if (btnNext) {
      if (this.currentSlide === this.totalSlides) {
        btnNext.innerHTML = 'Fim da Missão ✓';
        btnNext.disabled = true;
        btnNext.style.opacity = '0.4';
      } else {
        btnNext.innerHTML = 'Próximo ▶';
        btnNext.disabled = false;
        btnNext.style.opacity = '1';
      }
    }

    if (this.currentSlide === 1 && window.ariaSystem) {
      window.ariaSystem.updateUI();
    }

    if (this.currentSlide === 2 && window.voiceCueSystem) {
      window.voiceCueSystem.playGeneralOrientationsAudio();
    }

    if (window.soundtrackSystem) {
      window.soundtrackSystem.onSlideChange(this.currentSlide);
    }

    if (this.currentSlide >= 3 && this.currentSlide <= 7) {
      const stationId = this.currentSlide - 2;
      if (window.stationsManager) {
        window.stationsManager.setActiveStation(stationId);
      }
      // Exibe a Postura da Rodada automaticamente assim que a tela da estação carregar
      if (window.stanceSystem) {
        setTimeout(() => {
          if (this.currentSlide === stationId + 2) {
            window.stanceSystem.openStance(stationId);
          }
        }, 350);
      }
    }

    if (window.cyberWallpaper) {
      window.cyberWallpaper.pulseActivity();
    }

    if (playAudio && window.soundSystem) {
      window.soundSystem.playClick();
    }

    this.updateHeaderProgress();
  }

  nextSlide() {
    if (this.currentSlide < this.totalSlides) {
      this.goToSlide(this.currentSlide + 1);
    }
  }

  prevSlide() {
    if (this.currentSlide > 1) {
      this.goToSlide(this.currentSlide - 1);
    }
  }

  toggleHint(slideId) {
    this.showHintMap[slideId] = !this.showHintMap[slideId];
    const hintBox = document.getElementById(`hint-drawer-${slideId}`);
    const btn = document.getElementById(`hint-btn-${slideId}`);
    if (hintBox) {
      hintBox.style.display = this.showHintMap[slideId] ? 'block' : 'none';
    }
    if (btn) {
      btn.innerHTML = this.showHintMap[slideId] ? '📖 Ocultar Dica da Apostila ▲' : '📖 Dica de Consulta na Apostila ▼';
    }
    if (window.soundSystem) window.soundSystem.playClick();
  }

  // Marcar etapa como concluída ou reabrir tela de revelação dos dígitos
  handleStageButtonClick(stationId) {
    if (!window.stationsManager) return;
    if (window.stationsManager.isStationCompleted(stationId)) {
      if (window.digitRevealSystem) {
        window.digitRevealSystem.showReveal(stationId);
      }
    } else {
      this.toggleStageCompletion(stationId);
    }
  }

  // Alterna conclusão da etapa
  toggleStageCompletion(stationId) {
    if (!window.stationsManager) return;

    const isDone = window.stationsManager.toggleStationCompleted(stationId);
    this.updateStationCardUI(stationId, isDone);
    this.updateHeaderProgress();

    if (isDone) {
      if (window.soundSystem) window.soundSystem.playStationUnlock();
      this.showToast(`Bancada 0${stationId} Concluída! Decodificando pista...`);
      if (window.digitRevealSystem) {
        window.digitRevealSystem.showReveal(stationId);
      }
    } else {
      if (window.soundSystem) window.soundSystem.playClick();
    }
  }

  updateStationCardUI(stationId, isDone) {
    const btn = document.getElementById(`btn-stage-${stationId}`);
    const badge = document.getElementById(`stage-badge-${stationId}`);

    if (btn) {
      if (isDone) {
        btn.innerHTML = '✓ Etapa Validada (Ver Dígitos Revelados 👁️)';
        btn.className = 'btn btn-success btn-lg';
      } else {
        btn.innerHTML = 'Validar Conclusão da Etapa na Bancada';
        btn.className = 'btn btn-primary btn-lg';
      }
    }

    if (badge) {
      badge.textContent = isDone ? 'CONCLUÍDA ✓' : 'EM ANDAMENTO';
      badge.className = isDone ? 'tech-badge badge-success' : 'tech-badge badge-info';
    }
  }

  updateHeaderProgress() {
    if (!window.stationsManager) return;
    for (let i = 1; i <= 5; i++) {
      const isDone = window.stationsManager.isStationCompleted(i);
      const slot = document.getElementById(`topbar-slot-${i}`);
      const dot = document.getElementById(`slide-dot-${i + 2}`); // Slide 3 a 7
      const isCurrentActiveStation = this.currentSlide === i + 2;

      if (slot) {
        if (isDone) {
          slot.innerHTML = '<span class="node-pip pip-done"></span>✓';
          slot.className = 'topbar-digit-box unlocked';
        } else if (isCurrentActiveStation) {
          slot.innerHTML = `<span class="node-pip pip-active"></span>E0${i}`;
          slot.className = 'topbar-digit-box active-node';
        } else {
          slot.innerHTML = `<span class="node-pip"></span>E0${i}`;
          slot.className = 'topbar-digit-box locked';
        }
      }

      if (dot) {
        if (isDone) {
          dot.classList.add('completed');
          dot.textContent = `${i + 2} (E${i} ✓)`;
        } else {
          dot.classList.remove('completed');
          dot.textContent = `${i + 2} (E${i})`;
        }
      }

      // Atualiza botão e pistas caso a tela seja carregada
      this.updateStationCardUI(i, isDone);
    }
  }

  showToast(msg) {
    const toast = document.getElementById('system-toast');
    if (toast) {
      toast.textContent = msg;
      toast.className = 'system-toast show';
      setTimeout(() => {
        toast.className = 'system-toast';
      }, 3000);
    }
  }
}

window.slideDeck = new SlideDeckController();

document.addEventListener('DOMContentLoaded', () => {
  window.slideDeck.init();
});
