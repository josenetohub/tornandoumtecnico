/**
 * OPERAÇÃO REBOOT // Central de Comando
 * Papel de Parede Animado de Alta Performance (Live Cyber Lab HUD)
 * E.E. José Mamede de Aquino — Informática para Internet
 * 
 * Efeitos Visuais Contínuos:
 * 1. Constelação de 55 nós de telemetria conectados com linhas de laser ciano/azul/roxo brilhantes
 * 2. Streaming nítido de pacotes e códigos de rede/hardware (0x7F, PORT 80, CPU_SYNC, etc.)
 * 3. Anéis de pulso cibernéticos concêntricos em expansão
 * 4. Interatividade ao mover o cursor do mouse (atração/ondulação do campo de partículas)
 * 5. Oscilação contínua dos mini-widgets de telemetria do sistema (CPU / I/O / NET)
 */

class CyberWallpaper {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.particles = [];
    this.particleCount = 52;
    this.dataColumns = [];
    this.columnCount = 18;
    this.expandingRings = [];
    this.animFrame = null;
    this.width = 0;
    this.height = 0;
    this.scanlineY = 0;

    // Interatividade do mouse
    this.mouse = { x: -1000, y: -1000, radius: 140 };

    // Telemetria simulada
    this.telemetryInterval = null;
    this.cpuTarget = 45;
    this.cpuCurrent = 45;
    this.netSpeed = 142;

    // Estado de desempenho: força animações ativas por padrão
    this.isLowMotion = localStorage.getItem('op_reboot_low_motion') === 'true';

    // Dicionário de códigos para a chuva de telemetria
    this.telemetrySamples = [
      '0x7F', 'PORT 80', 'PORT 443', 'TCP_SYN', 'CRC32_OK', 'ETH0_RX',
      'IO_SYNC', 'RAM 100%', 'SYS_BOOT', 'BUS 3.2GHz', 'PING 1ms', '0x4A',
      'TLS_1.3', 'SEC_ZONE', 'PACKET #42', 'CPU_OPT', 'READY', 'REBOOT_OK'
    ];
  }

  init() {
    this.canvas = document.getElementById('cyber-wallpaper-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    if (!this.ctx) return;

    this.resize();
    window.addEventListener('resize', () => this.resize(), { passive: true });

    // Escuta movimento do mouse para ondulação interativa
    window.addEventListener('pointermove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    }, { passive: true });

    window.addEventListener('pointerleave', () => {
      this.mouse.x = -1000;
      this.mouse.y = -1000;
    }, { passive: true });

    // Clique na tela gera anel de pulso cibernético
    window.addEventListener('pointerdown', (e) => {
      this.addPulseRing(e.clientX, e.clientY);
    }, { passive: true });

    // Configura modo de desempenho
    if (this.isLowMotion) {
      document.body.classList.add('low-motion');
      this.updateMotionButtonUI();
    } else {
      document.body.classList.remove('low-motion');
      this.createParticles();
      this.createDataColumns();
      this.render();
    }

    this.startTelemetryLoop();
    this.updateMotionButtonUI();
  }

  resize() {
    if (!this.canvas) return;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;

    if (!this.isLowMotion) {
      this.createParticles();
      this.createDataColumns();
    }
  }

  createParticles() {
    this.particles = [];
    const colors = ['#00F5D4', '#3A86FF', '#8338EC', '#FFB703'];
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        baseRadius: Math.random() * 2.2 + 1.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.45 + 0.35,
        pulseSpeed: Math.random() * 0.03 + 0.015,
        pulsePhase: Math.random() * Math.PI * 2
      });
    }
  }

  createDataColumns() {
    this.dataColumns = [];
    const spacing = Math.max(75, this.width / this.columnCount);
    for (let x = 20; x < this.width; x += spacing) {
      this.dataColumns.push({
        x: x + (Math.random() - 0.5) * 25,
        y: Math.random() * this.height,
        vy: Math.random() * 0.65 + 0.35,
        text: this.telemetrySamples[Math.floor(Math.random() * this.telemetrySamples.length)],
        color: Math.random() > 0.45 ? '#00F5D4' : '#3A86FF',
        alpha: Math.random() * 0.22 + 0.22, // 22% a 44% de opacidade (claramente visível)
        changeCounter: 0
      });
    }
  }

  addPulseRing(x, y) {
    if (this.expandingRings.length > 8) this.expandingRings.shift();
    this.expandingRings.push({
      x: x || this.width / 2,
      y: y || this.height / 2,
      radius: 5,
      maxRadius: Math.random() * 120 + 90,
      alpha: 0.75,
      color: Math.random() > 0.5 ? '#00F5D4' : '#3A86FF'
    });
  }

  render() {
    if (this.isLowMotion || !this.ctx) return;
    this.ctx.clearRect(0, 0, this.width, this.height);

    // 1. Streaming nítido de telemetria vertical
    this.ctx.font = '11px "JetBrains Mono", Consolas, monospace';
    const colLen = this.dataColumns.length;
    for (let i = 0; i < colLen; i++) {
      const col = this.dataColumns[i];
      col.y += col.vy;
      if (col.y > this.height + 20) {
        col.y = -20;
        col.x = col.x + (Math.random() - 0.5) * 15;
        col.text = this.telemetrySamples[Math.floor(Math.random() * this.telemetrySamples.length)];
      }

      col.changeCounter++;
      if (col.changeCounter > 90) {
        col.text = this.telemetrySamples[Math.floor(Math.random() * this.telemetrySamples.length)];
        col.changeCounter = 0;
      }

      this.ctx.fillStyle = col.color;
      this.ctx.globalAlpha = col.alpha;
      this.ctx.fillText(col.text, col.x, col.y);
    }

    // 2. Anéis de pulso concêntricos em expansão
    for (let r = this.expandingRings.length - 1; r >= 0; r--) {
      const ring = this.expandingRings[r];
      ring.radius += 2.8;
      ring.alpha *= 0.94;

      this.ctx.beginPath();
      this.ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
      this.ctx.strokeStyle = ring.color;
      this.ctx.globalAlpha = ring.alpha;
      this.ctx.lineWidth = 1.6;
      this.ctx.stroke();

      if (ring.radius > ring.maxRadius || ring.alpha < 0.03) {
        this.expandingRings.splice(r, 1);
      }
    }

    // 3. Partículas e laser connections
    const pLen = this.particles.length;
    for (let i = 0; i < pLen; i++) {
      const p = this.particles[i];

      p.x += p.vx;
      p.y += p.vy;

      // Rebote suave nas bordas
      if (p.x < 0) p.x = this.width;
      else if (p.x > this.width) p.x = 0;
      if (p.y < 0) p.y = this.height;
      else if (p.y > this.height) p.y = 0;

      // Interação com o mouse: desvio suave
      const mdx = p.x - this.mouse.x;
      const mdy = p.y - this.mouse.y;
      const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
      if (mDist < this.mouse.radius && mDist > 0) {
        const force = (1 - mDist / this.mouse.radius) * 1.5;
        p.x += (mdx / mDist) * force;
        p.y += (mdy / mDist) * force;
      }

      p.pulsePhase += p.pulseSpeed;
      const pulseFactor = 0.7 + 0.3 * Math.sin(p.pulsePhase);
      const currentAlpha = p.alpha * pulseFactor;
      const radius = p.baseRadius * pulseFactor;

      // Ponto de luz da partícula com brilho
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color;
      this.ctx.globalAlpha = currentAlpha;
      this.ctx.shadowBlur = 8;
      this.ctx.shadowColor = p.color;
      this.ctx.fill();

      // Linhas de laser conectando nós próximos
      for (let j = i + 1; j < pLen; j++) {
        const p2 = this.particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 135) {
          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.strokeStyle = '#00F5D4';
          this.ctx.globalAlpha = (1 - dist / 135) * 0.28; // até 28% de opacidade
          this.ctx.lineWidth = 1.1;
          this.ctx.shadowBlur = 4;
          this.ctx.shadowColor = '#00F5D4';
          this.ctx.stroke();
        }
      }
    }

    this.ctx.globalAlpha = 1;
    this.ctx.shadowBlur = 0;
    this.animFrame = requestAnimationFrame(() => this.render());
  }

  // Alterna Modo Desempenho
  toggleMotion() {
    this.isLowMotion = !this.isLowMotion;
    localStorage.setItem('op_reboot_low_motion', this.isLowMotion.toString());

    if (this.isLowMotion) {
      document.body.classList.add('low-motion');
      if (this.animFrame) {
        cancelAnimationFrame(this.animFrame);
        this.animFrame = null;
      }
      if (this.ctx) {
        this.ctx.clearRect(0, 0, this.width, this.height);
      }
      if (window.slideDeck) {
        window.slideDeck.showToast('Modo Desempenho: Animações Reduzidas');
      }
    } else {
      document.body.classList.remove('low-motion');
      this.createParticles();
      this.createDataColumns();
      this.render();
      if (window.slideDeck) {
        window.slideDeck.showToast('Papel de Parede Animado Ativado!');
      }
    }

    this.updateMotionButtonUI();
    if (window.soundSystem) window.soundSystem.playClick();
  }

  updateMotionButtonUI() {
    const btn = document.getElementById('btn-toggle-motion');
    if (btn) {
      if (this.isLowMotion) {
        btn.innerHTML = '💤';
        btn.title = 'Modo Desempenho Ativo (Clique para reativar animações)';
        btn.className = 'icon-btn muted';
      } else {
        btn.innerHTML = '⚡';
        btn.title = 'Efeitos Visuais e Telemetria Ativos (Clique para Desempenho)';
        btn.className = 'icon-btn active';
      }
    }
  }

  // Loop contínuo dos mini-widgets de telemetria do topo (CPU / IO / NET)
  startTelemetryLoop() {
    if (this.telemetryInterval) clearInterval(this.telemetryInterval);

    this.telemetryInterval = setInterval(() => {
      this.cpuTarget = Math.floor(Math.random() * 24) + 38;
      this.cpuCurrent += (this.cpuTarget - this.cpuCurrent) * 0.35;
      const roundedCpu = Math.round(this.cpuCurrent);

      this.netSpeed = Math.floor(Math.random() * 50) + 120;

      const cpuBar = document.getElementById('hud-cpu-bar');
      const cpuVal = document.getElementById('hud-cpu-val');
      const netVal = document.getElementById('hud-net-val');
      const ioDot = document.getElementById('hud-io-dot');

      if (cpuBar) cpuBar.style.width = `${roundedCpu}%`;
      if (cpuVal) cpuVal.textContent = `${roundedCpu}%`;
      if (netVal) netVal.textContent = `${this.netSpeed} kb/s`;

      if (ioDot) {
        ioDot.classList.toggle('active');
      }
    }, 850);
  }

  pulseActivity() {
    this.cpuCurrent = Math.min(92, this.cpuCurrent + 28);
    const ioDot = document.getElementById('hud-io-dot');
    if (ioDot) {
      ioDot.classList.add('active');
      setTimeout(() => ioDot.classList.remove('active'), 400);
    }
    this.addPulseRing(this.width / 2, this.height / 2);
  }
}

// Instância global
window.cyberWallpaper = new CyberWallpaper();
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => window.cyberWallpaper.init());
} else {
  window.cyberWallpaper.init();
}
