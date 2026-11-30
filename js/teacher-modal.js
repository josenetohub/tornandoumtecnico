/**
 * OPERAÇÃO REBOOT // Central de Comando
 * Painel de Controle do Professor & Gestão da Sala de Aula (Ctrl+Shift+P)
 */

class TeacherPanel {
  constructor() {
    this.isOpen = false;
    this.activeTab = 'controls';
  }

  init() {
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'P' || e.key === 'p')) {
        e.preventDefault();
        this.toggle();
      }
    });
    this.renderCustomVideoInputs();
  }

  toggle() {
    this.isOpen = !this.isOpen;
    const modal = document.getElementById('teacher-modal-overlay');
    if (modal) {
      modal.style.display = this.isOpen ? 'flex' : 'none';
      if (this.isOpen) this.renderCustomVideoInputs();
    }
    if (window.soundSystem) window.soundSystem.playClick();
  }

  setTab(tabName) {
    this.activeTab = tabName;
    ['controls', 'prompts', 'videos'].forEach(t => {
      const pane = document.getElementById(`teacher-tab-${t}`);
      const btn = document.getElementById(`teacher-btn-tab-${t}`);
      if (pane) pane.style.display = (t === tabName) ? 'block' : 'none';
      if (btn) {
        if (t === tabName) btn.classList.add('active');
        else btn.classList.remove('active');
      }
    });
    if (window.soundSystem) window.soundSystem.playClick();
  }

  jumpToSlide(slideNum) {
    if (window.slideDeck) {
      window.slideDeck.goToSlide(slideNum);
      this.toggle();
    }
  }

  unlockStation(id) {
    if (window.stationsManager) {
      window.stationsManager.markCompleted(id);
      if (window.slideDeck) {
        window.slideDeck.updateStationCardUI(id, true);
        window.slideDeck.updateHeaderProgress();
      }
      this.showToast(`Estação 0${id} validada pelo professor!`);
    }
  }

  unlockAllStations() {
    if (window.stationsManager) {
      for (let i = 1; i <= 5; i++) {
        window.stationsManager.markCompleted(i);
        if (window.slideDeck) {
          window.slideDeck.updateStationCardUI(i, true);
        }
      }
      if (window.slideDeck) window.slideDeck.updateHeaderProgress();
      this.showToast('Todas as 5 estações validadas com sucesso!');
    }
  }

  instantUnlockVault() {
    if (window.vaultSystem) {
      const in1 = document.getElementById('vault-key-emotional');
      const in2 = document.getElementById('vault-key-cycle');
      if (in1) in1.value = 'AMO VOCÊS';
      if (in2) in2.value = '2ANO';
      window.vaultSystem.setTumblerCode('2ANO');
      window.vaultSystem.submitCode();
      if (window.slideDeck) window.slideDeck.goToSlide(8);
      this.toggle();
      this.showToast('Cofre desbloqueado com sucesso!');
    }
  }

  adjustTimer(minutes) {
    if (window.missionTimer) {
      window.missionTimer.adjustMinutes(minutes);
      this.showToast(`Tempo ajustado em ${minutes > 0 ? '+' : ''}${minutes} min.`);
    }
  }

  setTimerDirect(mins) {
    if (window.missionTimer) {
      window.missionTimer.setMinutes(mins);
      this.showToast(`Cronômetro redefinido para ${mins} min.`);
    }
  }

  toggleTimer() {
    if (window.missionTimer) {
      const isRunning = window.missionTimer.toggle();
      this.showToast(isRunning ? 'Cronômetro retomado!' : 'Cronômetro pausado!');
    }
  }

  resetEntireMission() {
    if (confirm('Tem certeza que deseja REINICIAR a Operação Reboot? Todos os dados serão zerados para um novo grupo.')) {
      localStorage.clear();
      if (window.stationsManager) window.stationsManager.resetAll();
      if (window.missionTimer) window.missionTimer.reset();
      if (window.vaultSystem) window.vaultSystem.lockAgain();
      window.location.reload();
    }
  }

  renderCustomVideoInputs() {
    if (!window.ariaSystem) return;
    const v = window.ariaSystem.customVideos || {};
    for (let i = 1; i <= 3; i++) {
      const input = document.getElementById(`teacher-video-url-${i}`);
      if (input) input.value = v[i] || '';
    }
  }

  saveCustomVideosFromInputs() {
    if (!window.ariaSystem) return;
    const v = {};
    for (let i = 1; i <= 3; i++) {
      const input = document.getElementById(`teacher-video-url-${i}`);
      if (input) v[i] = input.value.trim();
    }
    window.ariaSystem.saveCustomVideos(v);
    this.showToast('Links salvos!');
    if (window.soundSystem) window.soundSystem.playSuccess();
  }

  copyPrompt(txId) {
    if (!window.ariaSystem) return;
    const tx = window.ariaSystem.transmissions[txId];
    if (tx && tx.videoPromptAi) {
      navigator.clipboard.writeText(tx.videoPromptAi).then(() => {
        this.showToast(`Prompt TX-0${txId} copiado!`);
        if (window.soundSystem) window.soundSystem.playClick();
      }).catch(() => {
        alert(tx.videoPromptAi);
      });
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

window.teacherPanel = new TeacherPanel();
