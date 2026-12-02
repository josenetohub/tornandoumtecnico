/**
 * OPERAÇÃO REBOOT // Central de Comando
 * Módulo do Cofre — Chaves da Missão: "AMOVOCÊS" e "2ANO"
 * E.E. José Mamede de Aquino — Informática para Internet
 * Com Dígitos Autênticos de Cofre (Tumblers / Reels) e Sem Spoilers
 */

class VaultSystem {
  constructor() {
    this.key1Target = 'AMOVOCES';
    this.key2Target = '2ANO';
    this.isUnlocked = localStorage.getItem('op_reboot_vault_unlocked') === 'true';
    this.confettiActive = false;
    this.vaultChars = [
      '0','1','2','3','4','5','6','7','8','9',
      'A','B','C','D','E','F','G','H','I','J','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z'
    ];
  }

  init() {
    this.bindEvents();
    this.bindTumblerEvents();

    if (this.isUnlocked) {
      this.showUnlockedView(false);
    }
  }

  bindEvents() {
    // Tecla Enter no campo da Chave 01
    const input1 = document.getElementById('vault-key-emotional');
    if (input1) {
      input1.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const slot0 = document.getElementById('vault-tumbler-0');
          if (slot0) slot0.focus();
          else this.submitCode();
        }
      });
    }
  }

  // Configura a navegação e digitação direta nos 4 dígitos do cofre
  bindTumblerEvents() {
    for (let i = 0; i < 4; i++) {
      const slot = document.getElementById(`vault-tumbler-${i}`);
      if (!slot) continue;

      slot.addEventListener('focus', () => {
        slot.select();
      });

      slot.addEventListener('click', () => {
        slot.select();
      });

      slot.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          this.stepTumbler(i, 1);
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          this.stepTumbler(i, -1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          const next = document.getElementById(`vault-tumbler-${i + 1}`);
          if (next) next.focus();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = document.getElementById(`vault-tumbler-${i - 1}`);
          if (prev) prev.focus();
        } else if (e.key === 'Backspace') {
          e.preventDefault();
          slot.value = '0';
          this.syncCycleInput();
          const prev = document.getElementById(`vault-tumbler-${i - 1}`);
          if (prev) prev.focus();
        } else if (e.key === 'Enter') {
          e.preventDefault();
          this.submitCode();
        }
      });

      slot.addEventListener('input', (e) => {
        let val = (slot.value || '').toUpperCase().trim();
        // Pega o último caractere digitado
        if (val.length > 1) {
          val = val.slice(-1);
        }
        if (!/^[0-9A-Z]$/.test(val)) {
          val = '0';
        }

        slot.value = val;
        this.syncCycleInput();

        if (window.soundSystem) window.soundSystem.playClick();

        // Auto-avanço para o próximo dígito
        if (i < 3) {
          const next = document.getElementById(`vault-tumbler-${i + 1}`);
          if (next) {
            next.focus();
            next.select();
          }
        }
      });
    }
  }

  // Gira o dígito para cima (+1) ou para baixo (-1)
  stepTumbler(index, delta) {
    const slot = document.getElementById(`vault-tumbler-${index}`);
    if (!slot) return;

    let curr = (slot.value || '0').toUpperCase().trim();
    let currIdx = this.vaultChars.indexOf(curr);
    if (currIdx === -1) currIdx = 0;

    let nextIdx = (currIdx + delta + this.vaultChars.length) % this.vaultChars.length;
    slot.value = this.vaultChars[nextIdx];
    this.syncCycleInput();

    if (window.soundSystem) window.soundSystem.playClick();
  }

  // Lê o código atual formado pelos 4 dígitos
  getTumblerCode() {
    let code = '';
    for (let i = 0; i < 4; i++) {
      const slot = document.getElementById(`vault-tumbler-${i}`);
      code += slot ? slot.value.toUpperCase().trim() : '0';
    }
    return code;
  }

  // Seta os 4 dígitos diretamente (usado pelo painel do professor ou restauração)
  setTumblerCode(code) {
    const clean = this.normalizeText(code);
    for (let i = 0; i < 4; i++) {
      const slot = document.getElementById(`vault-tumbler-${i}`);
      if (slot) {
        slot.value = clean[i] || '0';
      }
    }
    this.syncCycleInput();
  }

  // Sincroniza o campo oculto com os dígitos visíveis
  syncCycleInput() {
    const input2 = document.getElementById('vault-key-cycle');
    if (input2) {
      input2.value = this.getTumblerCode();
    }
  }

  normalizeText(str) {
    return (str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // remove acentos
      .replace(/[\s\-_.,;:]/g, '')     // remove espaços e pontuações
      .toUpperCase()
      .trim();
  }

  submitCode() {
    if (this.isUnlocked) return;

    const input1 = document.getElementById('vault-key-emotional');
    const msgBox = document.getElementById('vault-status-message');
    const container = document.getElementById('vault-inputs-card');

    const val1 = this.normalizeText(input1 ? input1.value : '');
    const val2 = this.normalizeText(this.getTumblerCode());

    // Permite também o caso de o aluno digitar ambas no primeiro campo (ex: "AMO VOCES 2ANO")
    const isBothInFirst = val1.includes('AMOVOCES') && val1.includes('2ANO');

    const isKey1Ok = val1.includes(this.key1Target) || isBothInFirst;
    const isKey2Ok = val2 === this.key2Target || isBothInFirst;

    if (isKey1Ok && isKey2Ok) {
      // Sucesso absoluto!
      this.isUnlocked = true;
      localStorage.setItem('op_reboot_vault_unlocked', 'true');

      if (msgBox) {
        msgBox.textContent = 'ACESSO CONCEDIDO! SEGREDO DO COFRE DESTANCADO!';
        msgBox.className = 'vault-status-alert text-emerald';
      }

      if (window.soundSystem) window.soundSystem.playVaultVictory();
      if (window.voiceCueSystem) window.voiceCueSystem.playVaultUnlockedAudio();
      if (window.soundtrackSystem && window.soundtrackSystem.isEnabled) {
        window.soundtrackSystem.playFinalTrack(true);
      }

      this.triggerConfetti();
      this.showUnlockedView(false);

      if (window.ariaSystem) {
        window.ariaSystem.currentMood = 'success';
        window.ariaSystem.selectTransmission(3);
      }
    } else {
      if (container) {
        container.classList.add('shake-error');
        setTimeout(() => container.classList.remove('shake-error'), 500);
      }

      if (window.soundSystem) window.soundSystem.playError();

      // Mensagens de feedback SEM dar a resposta (zero spoilers)
      if (isKey1Ok && !isKey2Ok) {
        if (msgBox) {
          msgBox.innerHTML = `❤️ <strong>Palavra Afetiva correta!</strong> Ajustem a combinação de 4 dígitos do cofre.`;
          msgBox.className = 'vault-status-alert text-amber';
        }
      } else if (!isKey1Ok && isKey2Ok) {
        if (msgBox) {
          msgBox.innerHTML = `⚙️ <strong>Dígitos do cofre corretos!</strong> Qual é a palavra-chave afetiva das bancadas?`;
          msgBox.className = 'vault-status-alert text-amber';
        }
      } else {
        if (msgBox) {
          msgBox.innerHTML = `⚠️ Combinação incorreta. Confiram as pistas e códigos conquistados nas bancadas!`;
          msgBox.className = 'vault-status-alert text-rose';
        }
      }
    }
  }

  showUnlockedView(playAudio = true) {
    const lockedPanel = document.getElementById('vault-locked-section');
    const unlockedPanel = document.getElementById('vault-unlocked-section');

    if (lockedPanel) lockedPanel.style.display = 'none';
    if (unlockedPanel) {
      unlockedPanel.style.display = 'flex';
      unlockedPanel.classList.add('fade-in');
    }

    if (window.slideDeck) {
      window.slideDeck.updateHeaderProgress();
    }

    if (playAudio) {
      if (window.voiceCueSystem) {
        window.voiceCueSystem.playVaultUnlockedAudio();
      }
      if (window.soundtrackSystem && window.soundtrackSystem.isEnabled) {
        window.soundtrackSystem.playFinalTrack(true);
      }
    }
  }

  lockAgain() {
    this.isUnlocked = false;
    localStorage.removeItem('op_reboot_vault_unlocked');
    const input1 = document.getElementById('vault-key-emotional');
    if (input1) input1.value = '';
    
    // Reseta os 4 dígitos para 0
    for (let i = 0; i < 4; i++) {
      const slot = document.getElementById(`vault-tumbler-${i}`);
      if (slot) slot.value = '0';
    }
    this.syncCycleInput();

    const lockedPanel = document.getElementById('vault-locked-section');
    const unlockedPanel = document.getElementById('vault-unlocked-section');

    if (lockedPanel) lockedPanel.style.display = 'flex';
    if (unlockedPanel) unlockedPanel.style.display = 'none';

    if (window.slideDeck) {
      window.slideDeck.updateHeaderProgress();
      if (window.soundtrackSystem) {
        window.soundtrackSystem.onSlideChange(window.slideDeck.currentSlide);
      }
    }
  }

  triggerConfetti() {
    const canvas = document.getElementById('celebration-confetti-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#00F5D4', '#3A86FF', '#8338EC', '#FFB703', '#10B981', '#FFFFFF'];
    const pieces = [];
    const count = 180;

    for (let i = 0; i < count; i++) {
      pieces.push({
        x: canvas.width / 2,
        y: canvas.height * 0.45,
        vx: (Math.random() - 0.5) * 18,
        vy: (Math.random() - 0.7) * 20 - 4,
        size: Math.random() * 9 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 12,
        alpha: 1,
        decay: Math.random() * 0.007 + 0.004
      });
    }

    this.confettiActive = true;
    let animId = null;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let aliveCount = 0;

      pieces.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.38; // gravidade
        p.vx *= 0.985;
        p.rotation += p.rotationSpeed;
        p.alpha -= p.decay;

        if (p.alpha > 0) {
          aliveCount++;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        }
      });

      if (aliveCount > 0) {
        animId = requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        this.confettiActive = false;
        cancelAnimationFrame(animId);
      }
    };

    draw();
  }
}

// Instância global
window.vaultSystem = new VaultSystem();
