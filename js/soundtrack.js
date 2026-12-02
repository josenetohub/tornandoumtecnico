/**
 * OPERAÇÃO REBOOT // Central de Comando
 * Módulo de Trilha Sonora Oficial
 * E.E. José Mamede de Aquino — Informática para Internet
 * 
 * Regras Obrigatórias:
 * 1. TELA INICIAL (Slide 1): Trilha "Menu Music.mp3" OBRIGATÓRIA.
 * 2. TELAS DE MISSÃO (Slides 2 a 8 bloqueado): Trilha "Techno game mix.mp3" (~61 min) com minutagem aleatória.
 * 3. TELA FINAL DOS CONFETES (Slide 8 desbloqueado / Aula da Saudade): Trilha "Final screen.mp3".
 * 4. Fade In Suave, ducking automático durante locuções/vídeos e volume audível garantido.
 */

class SoundtrackSystem {
  constructor() {
    this.menuTrackPath = 'musicas/Menu Music.mp3';
    this.missionTrackPath = 'musicas/Techno game mix.mp3';
    this.finalTrackPath = 'musicas/Final screen.mp3';

    this.menuAudio = null;
    this.missionAudio = null;
    this.finalAudio = null;
    this.activeAudio = null;
    this.currentTrackType = 'menu'; // 'menu' (Slide 1) | 'mission' (Slides 2..8 bloqueado) | 'final' (Slide 8 desbloqueado)

    this.missionTotalDuration = 3654; // ~01:00:54 em segundos
    this.menuTotalDuration = 220;     // ~03:40 em segundos
    this.finalTotalDuration = 935;    // atualizado via loadedmetadata

    // Volume padrão saudável e audível (0.40 = 40%)
    this.baseVolume = 0.40;
    const savedVol = localStorage.getItem('op_reboot_bgm_vol');
    if (savedVol !== null) {
      const parsed = parseFloat(savedVol);
      if (!isNaN(parsed) && parsed >= 0.05 && parsed <= 1) {
        this.baseVolume = parsed;
      }
    }

    // Ativado por padrão para permitir som imediato
    this.isEnabled = true;
    this.isDucked = false;
    this.fadeTimer = null;
    this.currentRandomSec = 0;
    this.hasUnlockedAutoplay = false;
  }

  init() {
    // 1. Vincula elemento existente no HTML ou cria
    let elMenu = document.getElementById('bgm-menu-audio');
    if (!elMenu) {
      elMenu = new Audio(encodeURI(this.menuTrackPath));
      elMenu.id = 'bgm-menu-audio';
      document.body.appendChild(elMenu);
    }
    elMenu.loop = true;
    elMenu.preload = 'auto';
    this.menuAudio = elMenu;

    // 2. Vincula elemento de missão existente no HTML ou cria
    let elMission = document.getElementById('bgm-mission-audio');
    if (!elMission) {
      elMission = new Audio(encodeURI(this.missionTrackPath));
      elMission.id = 'bgm-mission-audio';
      document.body.appendChild(elMission);
    }
    elMission.loop = true;
    elMission.preload = 'auto';
    this.missionAudio = elMission;

    // 3. Vincula elemento da tela final (confetes / Aula da Saudade) ou cria
    let elFinal = document.getElementById('bgm-final-audio');
    if (!elFinal) {
      elFinal = new Audio(encodeURI(this.finalTrackPath));
      elFinal.id = 'bgm-final-audio';
      document.body.appendChild(elFinal);
    }
    elFinal.loop = true;
    elFinal.preload = 'auto';
    this.finalAudio = elFinal;

    // Metadados de duração
    this.missionAudio.addEventListener('loadedmetadata', () => {
      if (this.missionAudio.duration && !isNaN(this.missionAudio.duration)) {
        this.missionTotalDuration = this.missionAudio.duration;
      }
      this.updateTimestampDisplay();
    });

    this.menuAudio.addEventListener('loadedmetadata', () => {
      if (this.menuAudio.duration && !isNaN(this.menuAudio.duration)) {
        this.menuTotalDuration = this.menuAudio.duration;
      }
      this.updateTimestampDisplay();
    });

    this.finalAudio.addEventListener('loadedmetadata', () => {
      if (this.finalAudio.duration && !isNaN(this.finalAudio.duration)) {
        this.finalTotalDuration = this.finalAudio.duration;
      }
      this.updateTimestampDisplay();
    });

    // Atualização de tempo
    this.menuAudio.addEventListener('timeupdate', () => {
      if (this.currentTrackType === 'menu') this.updateTimestampDisplay();
    });

    this.missionAudio.addEventListener('timeupdate', () => {
      if (this.currentTrackType === 'mission') this.updateTimestampDisplay();
    });

    this.finalAudio.addEventListener('timeupdate', () => {
      if (this.currentTrackType === 'final') this.updateTimestampDisplay();
    });

    [this.menuAudio, this.missionAudio, this.finalAudio].forEach(audio => {
      audio.addEventListener('play', () => this.updateUI());
      audio.addEventListener('pause', () => this.updateUI());
      audio.addEventListener('error', (e) => {
        console.warn('Alerta de áudio da trilha:', e);
      });
    });

    // Determina a faixa conforme o slide atual e estado do cofre
    const curSlide = window.slideDeck ? window.slideDeck.currentSlide : 1;
    const desiredTrack = this.getDesiredTrackType(curSlide);
    if (desiredTrack === 'menu') {
      this.activeAudio = this.menuAudio;
      this.currentTrackType = 'menu';
      this.playMenuTrack(false);
    } else if (desiredTrack === 'final') {
      this.activeAudio = this.finalAudio;
      this.currentTrackType = 'final';
      this.playFinalTrack(false);
    } else {
      this.activeAudio = this.missionAudio;
      this.currentTrackType = 'mission';
      this.playMissionTrack(true);
    }

    this.bindUserGesture();
    this.updateUI();
  }

  getDesiredTrackType(slideNumber) {
    if (slideNumber === 1) return 'menu';
    if (slideNumber === 8 && window.vaultSystem && window.vaultSystem.isUnlocked) return 'final';
    return 'mission';
  }

  getAudioByType(trackType) {
    if (trackType === 'menu') return this.menuAudio;
    if (trackType === 'final') return this.finalAudio;
    return this.missionAudio;
  }

  getEffectiveVolume() {
    if (!this.isEnabled) return 0;
    if (this.isDucked || (window.voiceCueSystem && window.voiceCueSystem.isPlaying)) {
      return Math.min(0.03, this.baseVolume * 0.08);
    }
    return this.baseVolume;
  }

  formatTime(seconds) {
    if (isNaN(seconds) || seconds < 0) return '00:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }

  getRandomTimestamp() {
    const duration = (this.missionAudio && this.missionAudio.duration && !isNaN(this.missionAudio.duration) && this.missionAudio.duration > 120)
      ? this.missionAudio.duration
      : this.missionTotalDuration;
    const maxTime = Math.max(60, duration - 120);
    return Math.floor(Math.random() * maxTime);
  }

  // Define minutagem aleatória de forma segura (sem travar se metadata ainda não carregou)
  applyRandomTimestamp() {
    if (!this.missionAudio) return;
    this.currentRandomSec = this.getRandomTimestamp();
    
    const setTime = () => {
      try {
        this.missionAudio.currentTime = this.currentRandomSec;
      } catch (err) {
        console.warn('Não foi possível definir currentTime da trilha:', err);
      }
      this.updateTimestampDisplay();
    };

    if (this.missionAudio.readyState >= 1) {
      setTime();
    } else {
      this.missionAudio.addEventListener('loadedmetadata', setTime, { once: true });
    }
  }

  // Toca Menu Music (Slide 1) com Fade In
  playMenuTrack(fromStart = false) {
    if (!this.menuAudio) return;

    if (this.missionAudio && !this.missionAudio.paused) {
      this.fadeOutAndPause(this.missionAudio, 400);
    }
    if (this.finalAudio && !this.finalAudio.paused) {
      this.fadeOutAndPause(this.finalAudio, 400);
    }

    this.activeAudio = this.menuAudio;
    this.currentTrackType = 'menu';

    if (fromStart) {
      try { this.menuAudio.currentTime = 0; } catch (e) {}
    }

    const targetVol = this.getEffectiveVolume();
    this.menuAudio.volume = this.isDucked ? targetVol : Math.min(0.15, targetVol);

    const playPromise = this.menuAudio.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        this.hasUnlockedAutoplay = true;
        if (!this.isDucked) {
          this.fadeInVolume(this.menuAudio, 1200);
        } else {
          this.menuAudio.volume = this.getEffectiveVolume();
        }
        this.updateUI();
      }).catch(err => {
        // Autoplay bloqueado pelo navegador até o primeiro clique
        this.updateUI();
      });
    }
  }

  // Toca Techno Game Mix (Slides 2 a 8 bloqueado) com minutagem aleatória e Fade In
  playMissionTrack(jumpRandom = true) {
    if (!this.missionAudio) return;

    if (this.menuAudio && !this.menuAudio.paused) {
      this.fadeOutAndPause(this.menuAudio, 400);
    }
    if (this.finalAudio && !this.finalAudio.paused) {
      this.fadeOutAndPause(this.finalAudio, 400);
    }

    this.activeAudio = this.missionAudio;
    this.currentTrackType = 'mission';

    if (jumpRandom) {
      this.applyRandomTimestamp();
    }

    const targetVol = this.getEffectiveVolume();
    this.missionAudio.volume = this.isDucked ? targetVol : Math.min(0.15, targetVol);

    const playPromise = this.missionAudio.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        this.hasUnlockedAutoplay = true;
        if (!this.isDucked) {
          this.fadeInVolume(this.missionAudio, 1400);
        } else {
          this.missionAudio.volume = this.getEffectiveVolume();
        }
        this.updateUI();
      }).catch(err => {
        // Autoplay bloqueado pelo navegador até o primeiro clique
        this.updateUI();
      });
    }
  }

  // Toca Final Screen (Tela Final dos Confetes / Aula da Saudade) com Fade In
  playFinalTrack(fromStart = false) {
    if (!this.finalAudio) return;

    if (this.menuAudio && !this.menuAudio.paused) {
      this.fadeOutAndPause(this.menuAudio, 400);
    }
    if (this.missionAudio && !this.missionAudio.paused) {
      this.fadeOutAndPause(this.missionAudio, 400);
    }

    this.activeAudio = this.finalAudio;
    this.currentTrackType = 'final';

    if (fromStart) {
      try { this.finalAudio.currentTime = 0; } catch (e) {}
    }

    const isSpeechActive = this.isDucked || (window.voiceCueSystem && window.voiceCueSystem.isPlaying);
    const targetVol = this.getEffectiveVolume();
    this.finalAudio.volume = isSpeechActive ? targetVol : Math.min(0.15, targetVol);

    const playPromise = this.finalAudio.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        this.hasUnlockedAutoplay = true;
        const stillDucked = this.isDucked || (window.voiceCueSystem && window.voiceCueSystem.isPlaying);
        if (!stillDucked) {
          this.fadeInVolume(this.finalAudio, 1400);
        } else {
          this.finalAudio.volume = this.getEffectiveVolume();
        }
        this.updateUI();
      }).catch(err => {
        // Autoplay bloqueado pelo navegador até o primeiro clique
        this.updateUI();
      });
    }
  }

  // Fade In suave
  fadeInVolume(audio, durationMs = 1200) {
    if (this.fadeTimer) clearInterval(this.fadeTimer);
    if (!audio) return;

    const targetVol = this.getEffectiveVolume();
    if (targetVol <= 0) {
      audio.volume = 0;
      return;
    }

    let current = Math.min(audio.volume || 0.04, targetVol);
    audio.volume = current;

    const stepMs = 50;
    const steps = Math.max(1, durationMs / stepMs);
    const increment = (targetVol - current) / steps;

    this.fadeTimer = setInterval(() => {
      if (!audio || audio.paused || this.isDucked) {
        clearInterval(this.fadeTimer);
        return;
      }

      current += increment;
      if (current >= targetVol) {
        current = targetVol;
        clearInterval(this.fadeTimer);
      }
      audio.volume = Math.max(0, Math.min(1, current));
    }, stepMs);
  }

  fadeOutAndPause(audio, durationMs = 400) {
    if (!audio || audio.paused) return;
    const stepMs = 50;
    const steps = Math.max(1, durationMs / stepMs);
    const decrement = (audio.volume || 0.3) / steps;

    const fadeOutTimer = setInterval(() => {
      if (!audio) {
        clearInterval(fadeOutTimer);
        return;
      }
      if (audio.volume > decrement) {
        audio.volume -= decrement;
      } else {
        audio.volume = 0;
        audio.pause();
        clearInterval(fadeOutTimer);
      }
    }, stepMs);
  }

  jumpToRandomTime(andPlay = true) {
    if (!this.missionAudio) return;
    this.applyRandomTimestamp();

    if (andPlay) {
      this.playMissionTrack(false);
      if (window.slideDeck) {
        window.slideDeck.showToast(`🎲 Trilha aos ${this.formatTime(this.currentRandomSec)} (Techno Game Mix)`);
      }
    }
    this.updateTimestampDisplay();
  }

  // Ao trocar de slide
  onSlideChange(slideNumber) {
    if (!this.isEnabled) {
      this.updateUI();
      return;
    }

    const desiredTrack = this.getDesiredTrackType(slideNumber);
    if (desiredTrack === 'menu') {
      if (this.currentTrackType !== 'menu' || (this.menuAudio && this.menuAudio.paused)) {
        this.playMenuTrack(false);
      }
    } else if (desiredTrack === 'final') {
      if (this.currentTrackType !== 'final' || (this.finalAudio && this.finalAudio.paused)) {
        this.playFinalTrack(false);
      }
    } else {
      if (this.currentTrackType !== 'mission' || (this.missionAudio && this.missionAudio.paused)) {
        this.playMissionTrack(true);
      }
    }
    this.updateUI();
  }

  // Alterna Play / Pause manualmente (sem conflito com handlers de toque)
  togglePlay() {
    const curSlide = window.slideDeck ? window.slideDeck.currentSlide : 1;
    const desiredTrack = this.getDesiredTrackType(curSlide);
    const audio = this.getAudioByType(desiredTrack);
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      this.isEnabled = false;
    } else {
      this.isEnabled = true;
      if (desiredTrack === 'menu') {
        this.playMenuTrack(false);
      } else if (desiredTrack === 'final') {
        this.playFinalTrack(false);
      } else {
        this.playMissionTrack(false);
      }
    }
    this.updateUI();
  }

  // Compatibilidade com toggle global do audio.js
  onMuteToggle(muted) {
    if (muted) {
      this.duck();
    } else {
      this.unduck();
    }
    this.updateUI();
  }

  // Ajusta volume global e sincroniza sliders
  setVolume(vol) {
    this.baseVolume = Math.max(0, Math.min(1, parseFloat(vol) || 0.4));
    localStorage.setItem('op_reboot_bgm_vol', this.baseVolume.toString());
    const eff = this.getEffectiveVolume();

    [this.menuAudio, this.missionAudio, this.finalAudio].forEach(audio => {
      if (audio && !audio.paused && !this.isDucked) {
        audio.volume = eff;
      }
    });
    this.updateUI();
  }

  // Ducking enquanto locuções ou vídeos tocam
  duck() {
    this.isDucked = true;
    if (this.fadeTimer) {
      clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    const eff = this.getEffectiveVolume();
    [this.menuAudio, this.missionAudio, this.finalAudio].forEach(audio => {
      if (audio) audio.volume = eff;
    });
  }

  unduck() {
    this.isDucked = false;
    const audio = this.activeAudio;
    if (audio && !audio.paused) {
      this.fadeInVolume(audio, 1000);
    }
  }

  // Desbloqueio seguro no primeiro clique/toque (ignora os botões de toggle para evitar race condition)
  bindUserGesture() {
    const unlockAutoplay = (e) => {
      // Se o clique foi no próprio botão de controle de áudio, deixa o toggle executar normalmente
      if (e && e.target && e.target.closest) {
        if (e.target.closest('#soundtrack-play-toggle') || e.target.closest('#topbar-music-toggle')) {
          return;
        }
      }

      if (this.isEnabled) {
        const curSlide = window.slideDeck ? window.slideDeck.currentSlide : 1;
        const desiredTrack = this.getDesiredTrackType(curSlide);
        const active = this.getAudioByType(desiredTrack);
        if (active && active.paused) {
          if (desiredTrack === 'menu') {
            this.playMenuTrack(false);
          } else if (desiredTrack === 'final') {
            this.playFinalTrack(false);
          } else {
            this.playMissionTrack(false);
          }
        }
      }
    };

    ['pointerdown', 'keydown', 'touchstart'].forEach(evt => {
      window.addEventListener(evt, unlockAutoplay, { passive: true });
    });
  }

  updateTimestampDisplay() {
    const timeBadge = document.getElementById('soundtrack-time-stamp');
    if (!timeBadge) return;

    if (this.currentTrackType === 'menu') {
      const cur = this.formatTime(this.menuAudio ? this.menuAudio.currentTime : 0);
      const tot = this.formatTime(this.menuAudio && this.menuAudio.duration ? this.menuAudio.duration : this.menuTotalDuration);
      timeBadge.textContent = `${cur} / ${tot}`;
    } else if (this.currentTrackType === 'final') {
      const cur = this.formatTime(this.finalAudio ? this.finalAudio.currentTime : 0);
      const tot = this.formatTime(this.finalAudio && this.finalAudio.duration ? this.finalAudio.duration : this.finalTotalDuration);
      timeBadge.textContent = `${cur} / ${tot}`;
    } else {
      const cur = this.formatTime(this.missionAudio ? this.missionAudio.currentTime : 0);
      const tot = this.formatTime(this.missionAudio && this.missionAudio.duration ? this.missionAudio.duration : this.missionTotalDuration);
      timeBadge.textContent = `${cur} / ${tot}`;
    }
  }

  updateUI() {
    const isPlaying = this.activeAudio && !this.activeAudio.paused;

    // Card do Slide 1
    const playBtn = document.getElementById('soundtrack-play-toggle');
    const playIcon = document.getElementById('soundtrack-icon');
    const statusBadge = document.getElementById('soundtrack-status-badge');
    const nameLabel = document.getElementById('soundtrack-name-label');
    const volSlider = document.getElementById('soundtrack-vol-slider');

    if (playBtn && playIcon) {
      if (isPlaying) {
        playIcon.textContent = '⏸';
        playBtn.title = 'Pausar Trilha Sonora';
        playBtn.classList.remove('btn-outline');
        playBtn.classList.add('btn-primary');
      } else {
        playIcon.textContent = '▶';
        playBtn.title = 'Tocar Trilha Sonora';
        playBtn.classList.remove('btn-primary');
        playBtn.classList.add('btn-outline');
      }
    }

    if (statusBadge) {
      if (isPlaying) {
        if (this.currentTrackType === 'menu') {
          statusBadge.textContent = 'MENU MUSIC ATIVA';
          statusBadge.className = 'tech-badge badge-success';
        } else if (this.currentTrackType === 'final') {
          statusBadge.textContent = 'FINAL SCREEN ATIVA';
          statusBadge.className = 'tech-badge badge-warning';
        } else {
          statusBadge.textContent = 'TECHNO GAME MIX ATIVO';
          statusBadge.className = 'tech-badge badge-info';
        }
      } else {
        statusBadge.textContent = 'PAUSADA';
        statusBadge.className = 'tech-badge';
      }
    }

    if (nameLabel) {
      if (this.currentTrackType === 'menu') {
        nameLabel.textContent = 'Menu Music (Trilha Oficial da Tela Inicial)';
      } else if (this.currentTrackType === 'final') {
        nameLabel.textContent = 'Final Screen (Aula da Saudade & Confetes)';
      } else {
        nameLabel.textContent = 'Techno Game Mix (Minutagem Aleatória)';
      }
    }

    if (volSlider && document.activeElement !== volSlider) {
      volSlider.value = this.baseVolume;
    }

    // Sincroniza controles de volume nas telas de desafio
    const stationSliders = document.querySelectorAll('.station-vol-slider');
    stationSliders.forEach(slider => {
      if (document.activeElement !== slider) slider.value = this.baseVolume;
    });

    this.updateTimestampDisplay();

    // Botão na Barra Superior
    const topbarMusicBtn = document.getElementById('topbar-music-toggle');
    if (topbarMusicBtn) {
      if (isPlaying) {
        topbarMusicBtn.className = 'icon-btn active';
        if (this.currentTrackType === 'menu') topbarMusicBtn.title = 'Menu Music Tocando';
        else if (this.currentTrackType === 'final') topbarMusicBtn.title = 'Final Screen Tocando';
        else topbarMusicBtn.title = 'Techno Game Mix Tocando';
        topbarMusicBtn.innerHTML = '🎵';
      } else {
        topbarMusicBtn.className = 'icon-btn muted';
        topbarMusicBtn.title = 'Trilha Pausada (Clique para tocar)';
        topbarMusicBtn.innerHTML = '🎵<span style="font-size: 0.65rem; position: absolute; bottom: 2px; right: 4px; color: var(--color-rose);">✕</span>';
      }
    }

    // Ícone da onda animada
    const waveIcon = document.getElementById('soundtrack-wave-icon');
    if (waveIcon) {
      if (isPlaying) waveIcon.classList.add('wave-active');
      else waveIcon.classList.remove('wave-active');
    }
  }
}

// Instância global
window.soundtrackSystem = new SoundtrackSystem();
