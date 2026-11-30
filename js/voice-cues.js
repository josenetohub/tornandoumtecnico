/**
 * OPERAÇÃO REBOOT // Central de Comando
 * Módulo de Efeitos de Áudio Narrados & Locuções Oficiais
 * E.E. José Mamede de Aquino — Informática para Internet
 * 
 * Regras:
 * 1. Ao exibir a pose: executa "audio/pose - etapa X.mp3".
 * 2. Ao exibir a missão da bancada: executa "audio/missão - etapa X.mp3".
 * 3. Ao clicar no vídeo: executa "audio/Orientações do vídeo.mp3".
 * 4. Ao liberar parte do código: executa "audio/código desbloqueado.mp3".
 * 5. Na tela do cofre aberto: executa "audio/cofre liberado.mp3".
 * 6. Ao abrir o quebra-gelo: executa "audio/sessão de brincadeiras.mp3".
 * 7. Enquanto vídeos ou locuções tocam, reduz suavemente a música de fundo (ducking).
 */

class VoiceCueSystem {
  constructor() {
    this.currentAudio = null;
    this.currentKey = null;
    this.isPlaying = false;

    // Mapa de arquivos de áudio
    this.audioPaths = {
      codeUnlocked: 'audio/código desbloqueado.mp3',
      vaultUnlocked: 'audio/cofre liberado.mp3',
      videoOrientations: 'audio/Orientações do vídeo.mp3',
      generalOrientations: 'audio/orientações gerais do jogo.mp3',
      icebreakerSession: 'audio/sessão de brincadeiras.mp3',
      game: {
        1: 'audio/brincadeira 1.mp3',
        2: 'audio/brincadeira 2.mp3',
        3: 'audio/brincadeira 3.mp3'
      },
      pose: {
        1: 'audio/pose - etapa 1.mp3',
        2: 'audio/pose - etapa 2.mp3',
        3: 'audio/pose - etapa 3.mp3',
        4: 'audio/pose - etapa 4.mp3',
        5: 'audio/pose - etapa 5.mp3'
      },
      mission: {
        1: 'audio/missão - etapa 1.mp3',
        2: 'audio/missão - etapa 2.mp3',
        3: 'audio/missão - etapa 3.mp3',
        4: 'audio/missão - etapa 4.mp3',
        5: 'audio/missão - etapa 5.mp3'
      }
    };

    // Cache de elementos de áudio para resposta instantânea
    this.audioCache = {};
  }

  init() {
    this.setupVideoEvents();
  }

  // Reproduz um arquivo de áudio com ducking da trilha sonora
  playFile(srcPath, keyIdentifier = '') {
    if (!srcPath) return;

    // Se já estiver tocando o mesmo áudio, não reinicia bruscamente
    if (this.isPlaying && this.currentKey === keyIdentifier && this.currentAudio && !this.currentAudio.paused) {
      return;
    }

    // Interrompe locução anterior
    this.stop();

    let audio = this.audioCache[srcPath];
    if (!audio) {
      audio = new Audio(encodeURI(srcPath));
      audio.preload = 'auto';
      this.audioCache[srcPath] = audio;
    } else {
      try { audio.currentTime = 0; } catch (e) {}
    }

    this.currentAudio = audio;
    this.currentKey = keyIdentifier;
    this.isPlaying = true;

    // Ducking na trilha sonora
    if (window.soundtrackSystem) {
      window.soundtrackSystem.duck();
    }

    const onFinish = () => {
      this.isPlaying = false;
      this.currentAudio = null;
      this.currentKey = null;

      // Restaura o volume da trilha se nenhum vídeo estiver tocando
      if (this.canRestoreSoundtrack()) {
        if (window.soundtrackSystem) {
          window.soundtrackSystem.unduck();
        }
      }
    };

    audio.onended = onFinish;
    audio.onpause = () => {
      if (this.currentAudio === audio) {
        onFinish();
      }
    };
    audio.onerror = (e) => {
      console.warn('Erro ao carregar locução:', srcPath, e);
      onFinish();
    };

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(err => {
        console.warn('Autoplay bloqueado para locução:', err);
        onFinish();
      });
    }
  }

  stop() {
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch (e) {}
      this.currentAudio = null;
    }
    this.isPlaying = false;
    this.currentKey = null;

    if (this.canRestoreSoundtrack()) {
      if (window.soundtrackSystem) {
        window.soundtrackSystem.unduck();
      }
    }
  }

  canRestoreSoundtrack() {
    const inlineVid = document.getElementById('anydesk-demo-video');
    const modalVid = document.getElementById('anydesk-modal-video');
    const isInlinePlaying = inlineVid && !inlineVid.paused && !inlineVid.muted;
    const isModalPlaying = modalVid && !modalVid.paused;
    return !isInlinePlaying && !isModalPlaying && !this.isPlaying;
  }

  // 1. Ao exibir a pose
  playPoseAudio(stageId) {
    const path = this.audioPaths.pose[stageId];
    if (path) {
      this.playFile(path, `pose-${stageId}`);
    }
  }

  // 2. Ao exibir a missão
  playMissionAudio(stageId) {
    const path = this.audioPaths.mission[stageId];
    if (path) {
      this.playFile(path, `mission-${stageId}`);
    }
  }

  // 3. Ao clicar no vídeo
  playVideoOrientationsAudio() {
    this.playFile(this.audioPaths.videoOrientations, 'video-orientations');
  }

  // 3.1. Na tela de grupos (Slide 2): orientações gerais do jogo
  playGeneralOrientationsAudio() {
    this.playFile(this.audioPaths.generalOrientations, 'general-orientations');
  }

  // 4. Ao liberar parte do código
  playCodeUnlockedAudio() {
    this.playFile(this.audioPaths.codeUnlocked, 'code-unlocked');
  }

  // 5. Na tela do cofre aberto
  playVaultUnlockedAudio() {
    this.playFile(this.audioPaths.vaultUnlocked, 'vault-unlocked');
  }

  // 6. Ao abrir a sessão de quebra-gelo
  playIcebreakerIntroAudio() {
    this.playFile(this.audioPaths.icebreakerSession, 'icebreaker-session');
  }

  // 6.1. Ao selecionar cada brincadeira específica (1, 2 ou 3)
  playGameAudio(gameId) {
    const file = this.audioPaths.game ? this.audioPaths.game[gameId] : null;
    if (file) {
      this.playFile(file, `icebreaker-game-${gameId}`);
    }
  }

  // Monitora vídeos para ducking contínuo da música de fundo
  setupVideoEvents() {
    const inlineVid = document.getElementById('anydesk-demo-video');
    const modalVid = document.getElementById('anydesk-modal-video');

    [inlineVid, modalVid].forEach(vid => {
      if (!vid) return;

      vid.addEventListener('play', () => {
        if (window.soundtrackSystem) {
          window.soundtrackSystem.duck();
        }
      });

      vid.addEventListener('pause', () => {
        if (this.canRestoreSoundtrack()) {
          if (window.soundtrackSystem) {
            window.soundtrackSystem.unduck();
          }
        }
      });

      vid.addEventListener('ended', () => {
        if (this.canRestoreSoundtrack()) {
          if (window.soundtrackSystem) {
            window.soundtrackSystem.unduck();
          }
        }
      });
    });
  }
}

// Instância global
window.voiceCueSystem = new VoiceCueSystem();

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.voiceCueSystem.init();
  });
} else {
  window.voiceCueSystem.init();
}
