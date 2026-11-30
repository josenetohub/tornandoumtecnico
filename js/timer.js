/**
 * OPERAÇÃO REBOOT // Central de Comando
 * Módulo do Cronômetro Regressivo da Missão
 * Sessões imersivas de bancada: padrão 75 min (configurável: 60 a 90 min).
 */

class MissionTimer {
  constructor(defaultMinutes = 75) {
    this.totalSeconds = defaultMinutes * 60;
    this.remainingSeconds = this.totalSeconds;
    this.isRunning = false;
    this.interval = null;
    this.subscribers = [];
    this.hasWarned15 = false;
    this.hasWarned10 = false;
    this.hasWarned5 = false;

    // Recupera estado salvo se existir
    const saved = localStorage.getItem('op_reboot_timer');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (typeof data.remainingSeconds === 'number' && data.remainingSeconds > 0) {
          this.remainingSeconds = data.remainingSeconds;
          this.totalSeconds = data.totalSeconds || this.totalSeconds;
        }
      } catch (e) {
        console.warn('Erro ao restaurar timer:', e);
      }
    }
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.interval = setInterval(() => this.tick(), 1000);
    this.notify();
    this.save();
  }

  pause() {
    if (!this.isRunning) return;
    this.isRunning = false;
    clearInterval(this.interval);
    this.interval = null;
    this.notify();
    this.save();
  }

  toggle() {
    if (this.isRunning) this.pause();
    else this.start();
    return this.isRunning;
  }

  adjustMinutes(deltaMinutes) {
    this.remainingSeconds = Math.max(0, this.remainingSeconds + deltaMinutes * 60);
    this.totalSeconds = Math.max(this.remainingSeconds, this.totalSeconds);
    this.notify();
    this.save();
  }

  setMinutes(minutes) {
    this.totalSeconds = minutes * 60;
    this.remainingSeconds = this.totalSeconds;
    this.hasWarned15 = false;
    this.hasWarned10 = false;
    this.hasWarned5 = false;
    this.notify();
    this.save();
  }

  reset() {
    this.pause();
    this.remainingSeconds = this.totalSeconds;
    this.hasWarned15 = false;
    this.hasWarned10 = false;
    this.hasWarned5 = false;
    this.notify();
    this.save();
  }

  tick() {
    if (this.remainingSeconds > 0) {
      this.remainingSeconds--;

      if (this.remainingSeconds === 900 && !this.hasWarned15) {
        this.hasWarned15 = true;
        if (window.soundSystem) window.soundSystem.playAlertPulse();
      } else if (this.remainingSeconds === 600 && !this.hasWarned10) {
        this.hasWarned10 = true;
        if (window.soundSystem) window.soundSystem.playAlertPulse();
      } else if (this.remainingSeconds === 300 && !this.hasWarned5) {
        this.hasWarned5 = true;
        if (window.soundSystem) window.soundSystem.playAlertPulse();
      }

      this.notify();
      if (this.remainingSeconds % 5 === 0) {
        this.save();
      }
    } else {
      this.pause();
      if (window.soundSystem) window.soundSystem.playError();
      this.notify();
    }
  }

  subscribe(callback) {
    this.subscribers.push(callback);
    callback(this.getState());
  }

  notify() {
    const state = this.getState();
    this.subscribers.forEach(cb => {
      try { cb(state); } catch (e) { console.error(e); }
    });
  }

  save() {
    localStorage.setItem('op_reboot_timer', JSON.stringify({
      remainingSeconds: this.remainingSeconds,
      totalSeconds: this.totalSeconds,
      isRunning: this.isRunning
    }));
  }

  getState() {
    const mins = Math.floor(this.remainingSeconds / 60);
    const secs = this.remainingSeconds % 60;
    const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    const percentage = Math.max(0, Math.min(100, (this.remainingSeconds / (this.totalSeconds || 1)) * 100));

    let status = 'normal';
    if (this.remainingSeconds <= 300) status = 'critical'; // < 5 min
    else if (this.remainingSeconds <= 900) status = 'warning'; // < 15 min

    return {
      remainingSeconds: this.remainingSeconds,
      totalSeconds: this.totalSeconds,
      formatted,
      minutes: mins,
      seconds: secs,
      percentage,
      isRunning: this.isRunning,
      isExpired: this.remainingSeconds === 0,
      status
    };
  }
}

window.missionTimer = new MissionTimer(75);
