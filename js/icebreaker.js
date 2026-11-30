/**
 * OPERAÇÃO REBOOT // Central de Comando
 * Módulo de Quebra-Gelo (3 Minigames de Sala)
 * E.E. José Mamede de Aquino — Informática para Internet
 * 
 * Jogos:
 * 1. Kit Seguro vs. Armadilha Mortal (Eliminação em Fila)
 * 2. Arquitetura Relâmpago (Peças de Hardware)
 * 3. Bombeiro vs. Engenheiro (Corretiva vs. Preventiva)
 */

class IcebreakerSystem {
  constructor() {
    this.isOpen = false;
    this.activeGame = 0; // 0: Telinha Inicial, 1, 2, ou 3: Minigames
    this.timerDuration = 5; // segundos
    this.timerSeconds = 5;
    this.timerInterval = null;
    this.isTimerRunning = false;
    this.autoStartTimer = true;

    // --- BANCO DE DADOS: JOGO 01 (KIT SEGURO VS. ARMADILHA MORTAL) ---
    this.game1Data = [
      {
        name: 'Pincel Antiestático',
        safe: true,
        badge: 'KIT SEGURO // HOMOLOGADO',
        reason: 'Cerdas de fibra condutiva dissipam cargas eletrostáticas (ESD) com total segurança para os chips.'
      },
      {
        name: 'Palha de Aço (Bombril)',
        safe: false,
        badge: 'PERIGO // ARMADILHA MORTAL',
        reason: 'Solta micro-fiapos metálicos condutivos que causam curtos-circuitos irreversíveis na placa-mãe!'
      },
      {
        name: 'Álcool Isopropílico 99,8%',
        safe: true,
        badge: 'KIT SEGURO // HOMOLOGADO',
        reason: 'Praticamente anidro (sem água), perfeito para desengordurar contatos e evaporar sem resíduos.'
      },
      {
        name: 'Álcool Comum 70%',
        safe: false,
        badge: 'PERIGO // ARMADILHA MORTAL',
        reason: 'Contém 30% de água: oxida trilhas de cobre e provoca curto-circuito imediato ao religar o PC!'
      },
      {
        name: 'Borracha Branca Macia',
        safe: true,
        badge: 'KIT SEGURO // HOMOLOGADO',
        reason: 'Remove a camada de oxidação superficial dos contatos dourados de memórias sem abrasão excessiva.'
      },
      {
        name: 'Pano de Microfibra',
        safe: true,
        badge: 'KIT SEGURO // HOMOLOGADO',
        reason: 'Não solta fiapos condutivos nem gera eletricidade estática prejudicial ao limpar carcaças e telas.'
      },
      {
        name: 'Pano de Algodão com Fiapos',
        safe: false,
        badge: 'PERIGO // ARMADILHA MORTAL',
        reason: 'Prende fiapos nos slots de memória, pinos do socket e ventoinhas, retendo umidade e poeira.'
      },
      {
        name: 'Pulseira Antiestática com Cabo Aterrado',
        safe: true,
        badge: 'KIT SEGURO // HOMOLOGADO',
        reason: 'Drena a eletricidade estática do corpo do técnico para o terra antes do toque nos circuitos.'
      },
      {
        name: 'Soprador Térmico Quente na Placa',
        safe: false,
        badge: 'PERIGO // ARMADILHA MORTAL',
        reason: 'O calor excessivo descola trilhas do PCB e derrete conectores plásticos de imediato!'
      },
      {
        name: 'Chave Philips de Precisão',
        safe: true,
        badge: 'KIT SEGURO // HOMOLOGADO',
        reason: 'Encaixe exato para parafusos de gabinetes e placas, evitando espanar roscas ou riscar o PCB.'
      },
      {
        name: 'Pincel Sintético Comum',
        safe: false,
        badge: 'PERIGO // ARMADILHA MORTAL',
        reason: 'Cerdas de plástico comum geram alta carga eletrostática (ESD) capaz de queimar memórias e chipsets!'
      },
      {
        name: 'Limpa-Contatos Eletrônico',
        safe: true,
        badge: 'KIT SEGURO // HOMOLOGADO',
        reason: 'Spray solvente de secagem ultrarrápida que remove graxa e poeira sem conduzir eletricidade.'
      },
      {
        name: 'Pasta Térmica de Prata (Arctic Silver)',
        safe: true,
        badge: 'KIT SEGURO // HOMOLOGADO',
        reason: 'Excelente condutividade térmica para transferir calor da CPU ao dissipador com alta eficiência.'
      },
      {
        name: 'Pasta de Dente no Processador',
        safe: false,
        badge: 'PERIGO // ARMADILHA MORTAL',
        reason: 'Resseca em minutos, evapora água, queima com o calor e pode incendiar ou colar a CPU no dissipador!'
      },
      {
        name: 'Pulseira Antiestática Sem Fio (Wireless)',
        safe: false,
        badge: 'PERIGO // ARMADILHA MORTAL',
        reason: 'Fraude técnica comprovada! Não existe drenagem de cargas eletrostáticas para o ar sem fio condutor.'
      },
      {
        name: 'Luvas de Nitrila / Anti-ESD',
        safe: true,
        badge: 'KIT SEGURO // HOMOLOGADO',
        reason: 'Não acumulam estática e protegem os circuitos do suor e da oleosidade ácida natural das mãos.'
      },
      {
        name: 'Chave de Teste com Lâmpada Neon na Placa',
        safe: false,
        badge: 'PERIGO // ARMADILHA MORTAL',
        reason: 'Projetada para 110V/220V de tomadas residenciais; encostar em trilhas da placa-mãe pode queimar portas lógicas!'
      },
      {
        name: 'Lata de Ar Comprimido Seco para Eletrônica',
        safe: true,
        badge: 'KIT SEGURO // HOMOLOGADO',
        reason: 'Gás seco não condutivo sob pressão, perfeito para expulsar poeira densa de aletas e ventoinhas.'
      },
      {
        name: 'Compressor de Ar Industrial sem Filtro de Água',
        safe: false,
        badge: 'PERIGO // ARMADILHA MORTAL',
        reason: 'Dispara gotículas condensadas de água e resíduos de óleo lubrificante diretamente nos circuitos!'
      },
      {
        name: 'Espátula Plástica / Spudger Anti-ESD',
        safe: true,
        badge: 'KIT SEGURO // HOMOLOGADO',
        reason: 'Material rígido não condutivo ideal para destravar carcaças e flat cables sem riscar as placas.'
      },
      {
        name: 'Chave de Fenda Usada como Alavanca no Socket',
        safe: false,
        badge: 'PERIGO // ARMADILHA MORTAL',
        reason: 'Um deslize mínimo da ponta de aço rompe trilhas de cobre microscópicas e inutiliza a placa para sempre!'
      },
      {
        name: 'Bandeja Imantada para Parafusos',
        safe: true,
        badge: 'KIT SEGURO // HOMOLOGADO',
        reason: 'Mantém os parafusos agrupados e organizados por tamanho, evitando que caiam dentro da fonte de alimentação.'
      },
      {
        name: 'Fita Adesiva Comum (Durex / Crepe) em Circuitos',
        safe: false,
        badge: 'PERIGO // ARMADILHA MORTAL',
        reason: 'Gera até 10.000 volts de eletricidade estática ao ser desenrolada e deixa cola isolante gosmenta nos pinos!'
      },
      {
        name: 'Pinça de Precisão com Revestimento ESD',
        safe: true,
        badge: 'KIT SEGURO // HOMOLOGADO',
        reason: 'Ponta de alta precisão para resgatar parafusos em locais apertados e posicionar jumpers com segurança.'
      }
    ];

    // --- BANCO DE DADOS: JOGO 02 (ARQUITETURA RELÂMPAGO) ---
    this.game2Data = [
      {
        clue: '"Sou o cérebro que processa todos os cálculos e instruções!"',
        piece: 'CPU (Processador)',
        subtitle: 'Unidade Central de Processamento',
        detail: 'Executa a lógica, aritmética e o fluxo de instruções de todo o sistema operacional.'
      },
      {
        clue: '"Guardo os dados temporariamente enquanto o PC está ligado; apagou a luz, sumiu tudo!"',
        piece: 'Memória RAM',
        subtitle: 'Memória de Acesso Aleatório',
        detail: 'Memória volátil de alta velocidade onde o sistema operacional e programas abertos residem.'
      },
      {
        clue: '"Interligo todos os componentes para que conversem entre si!"',
        piece: 'Placa-Mãe (Motherboard)',
        subtitle: 'Espinha Dorsal do Hardware',
        detail: 'Conecta processador, memórias, slots de expansão, periféricos e circuitos de alimentação.'
      },
      {
        clue: '"Armazeno o sistema operacional e os arquivos permanentemente, com muita velocidade!"',
        piece: 'SSD / NVMe',
        subtitle: 'Unidade de Estado Sólido',
        detail: 'Armazenamento persistente ultrarrápido baseado em chips flash, sem peças mecânicas móveis.'
      },
      {
        clue: '"Converto a energia da tomada e alimento cada componente na tensão certa!"',
        piece: 'Fonte de Alimentação (PSU)',
        subtitle: 'Conversor AC/DC do Sistema',
        detail: 'Converte 110V/220V alternados em tensões contínuas estáveis (+12V, +5V, +3.3V DC).'
      },
      {
        clue: '"Retiro o calor intenso do processador para evitar desligamento térmico!"',
        piece: 'Cooler / Dissipador',
        subtitle: 'Sistema de Arrefecimento Térmico',
        detail: 'Base metálica com ventoinha que dissipa a carga de calor e mantém a CPU na temperatura ideal.'
      },
      {
        clue: '"Gero todos os gráficos 3D, texturas e imagens que você vê no monitor!"',
        piece: 'Placa de Vídeo (GPU)',
        subtitle: 'Unidade de Processamento Gráfico',
        detail: 'Processa milhares de cálculos geométricos e shaders em paralelo para jogos, vídeos e IA.'
      },
      {
        clue: '"Leio e gravo dados magneticamente em discos de metal que giram a 7200 RPM!"',
        piece: 'Disco Rígido (HD Mecânico)',
        subtitle: 'Hard Disk Drive (HDD)',
        detail: 'Armazenamento magnético tradicional de alta capacidade com discos de alumínio e braço móvel.'
      },
      {
        clue: '"Mantenho o relógio e as configurações da BIOS/UEFI salvas mesmo com o PC fora da tomada!"',
        piece: 'Bateria CR2032 (CMOS)',
        subtitle: 'Pilha de Lítio 3V',
        detail: 'Alimenta a memória volátil CMOS para não zerar a data/hora e o perfil de boot no setup.'
      },
      {
        clue: '"Sou o cabo de dados achatado que conecta discos SSD e HD à placa-mãe a 6 Gbps!"',
        piece: 'Cabo SATA',
        subtitle: 'Serial ATA Cable',
        detail: 'Padrão serial para transmissão rápida de dados entre unidades de armazenamento e o chipset.'
      },
      {
        clue: '"Fico dentro da CPU e sou a memória mais rápida do planeta, dividida em L1, L2 e L3!"',
        piece: 'Memória Cache',
        subtitle: 'SRAM Ultra-Rápida da CPU',
        detail: 'Armazena as instruções mais imediatas que a CPU precisa para não depender da latência da RAM.'
      },
      {
        clue: '"Conecto os botões de Power, Reset e os LEDs de atividade do gabinete aos pinos certos!"',
        piece: 'Painel Frontal (Front Panel)',
        subtitle: 'Conector de Cabeçalho do Gabinete',
        detail: 'Conjunto de pinos na placa-mãe que recebem os sinais físicos dos botões e luzes do gabinete.'
      }
    ];

    // --- BANCO DE DADOS: JOGO 03 (BOMBEIRO VS. ENGENHEIRO) ---
    this.game3Data = [
      {
        scenario: '"Limpar a poeira interna e trocar a pasta térmica antes do verão começar."',
        type: 'preventive',
        role: 'Engenheiro (Preventiva)',
        icon: '🛡️',
        reason: 'Ação planejada e antecipada para evitar falhas e superaquecimento antes do dano ocorrer.'
      },
      {
        scenario: '"O PC apagou no meio da aula porque a fonte queimou — correr para trocar agora."',
        type: 'corrective',
        role: 'Bombeiro (Corretiva)',
        icon: '🚒',
        reason: 'Intervenção emergencial reativa após a quebra do equipamento para restaurar o serviço.'
      },
      {
        scenario: '"Configurar backup automático diário dos arquivos da secretaria."',
        type: 'preventive',
        role: 'Engenheiro (Preventiva)',
        icon: '🛡️',
        reason: 'Proteção proativa de dados para garantir continuidade do setor sem perder dados vitais.'
      },
      {
        scenario: '"Tela azul travando a apresentação do trabalho — reinstalar driver urgente."',
        type: 'corrective',
        role: 'Bombeiro (Corretiva)',
        icon: '🚒',
        reason: 'Correção de falha ativa que paralisou a execução do usuário em momento crítico.'
      },
      {
        scenario: '"Instalar filtro de linha e no-break no laboratório antes do período de chuvas."',
        type: 'preventive',
        role: 'Engenheiro (Preventiva)',
        icon: '🛡️',
        reason: 'Medida preventiva de infraestrutura para conter surtos de tensão e quedas de energia.'
      },
      {
        scenario: '"Tecla Ctrl presa por café derramado fazendo o Word apagar textos — substituir teclado."',
        type: 'corrective',
        role: 'Bombeiro (Corretiva)',
        icon: '🚒',
        reason: 'Manutenção corretiva imediata decorrente de acidente físico com líquido condutivo.'
      },
      {
        scenario: '"Substituir o cooler box que começou a fazer ruído mecânico estranho antes que trave de vez."',
        type: 'preventive',
        role: 'Engenheiro (Preventiva)',
        icon: '🛡️',
        reason: 'Identificação precoce de desgaste mecânico evitando parada súbita por superaquecimento.'
      },
      {
        scenario: '"O monitor começou a piscar e desligou com cheiro forte de queimado — puxar da tomada correndo!"',
        type: 'corrective',
        role: 'Bombeiro (Corretiva)',
        icon: '🚒',
        reason: 'Socorro emergencial imediato para isolar componente em curto e conter risco de fogo.'
      },
      {
        scenario: '"Agendar varredura antivírus periódica todo domingo às 23h em todos os terminais."',
        type: 'preventive',
        role: 'Engenheiro (Preventiva)',
        icon: '🛡️',
        reason: 'Rotina preventiva automatizada para detectar malwares antes que contaminem a rede da escola.'
      },
      {
        scenario: '"O HD mecânico bateu agulha no meio do expediente e travou tudo — acionar laboratório de recuperação."',
        type: 'corrective',
        role: 'Bombeiro (Corretiva)',
        icon: '🚒',
        reason: 'Ação corretiva pós-desastre mecânico tentando resgatar dados de disco avariado.'
      },
      {
        scenario: '"Organizar os cabos com abraçadeiras de velcro e desobstruir as saídas de ar do gabinete."',
        type: 'preventive',
        role: 'Engenheiro (Preventiva)',
        icon: '🛡️',
        reason: 'Melhora o fluxo aerodinâmico interno e previne acidentes com pés e puxões de cabos.'
      },
      {
        scenario: '"Computador reiniciando em loop após queda de raio na quadra da escola — testar fonte e estabilizador."',
        type: 'corrective',
        role: 'Bombeiro (Corretiva)',
        icon: '🚒',
        reason: 'Diagnóstico corretivo de avarias elétricas após evento climático severo.'
      },
      {
        scenario: '"Criar um ponto de restauração do Windows antes de atualizar a versão dos drivers de vídeo."',
        type: 'preventive',
        role: 'Engenheiro (Preventiva)',
        icon: '🛡️',
        reason: 'Medida preventiva de salvaguarda de software para permitir reversão instantânea em caso de bug.'
      },
      {
        scenario: '"Ransomware criptografou a pasta do servidor — desplugar cabo de rede na hora para conter infecção."',
        type: 'corrective',
        role: 'Bombeiro (Corretiva)',
        icon: '🚒',
        reason: 'Contenção emergencial corretiva diante de incidente de segurança em execução.'
      }
    ];

    // Filas ativas embaralhadas
    this.g1List = [];
    this.g1Index = 0;
    this.g1Revealed = false;

    this.g2List = [];
    this.g2Index = 0;
    this.g2Revealed = false;

    this.g3List = [];
    this.g3Index = 0;
    this.g3Revealed = false;
  }

  init() {
    this.shuffleAll();
    this.bindKeyboardShortcuts();
  }

  shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  shuffleAll() {
    this.g1List = this.shuffle(this.game1Data);
    this.g1Index = 0;
    this.g1Revealed = false;

    this.g2List = this.shuffle(this.game2Data);
    this.g2Index = 0;
    this.g2Revealed = false;

    this.g3List = this.shuffle(this.game3Data);
    this.g3Index = 0;
    this.g3Revealed = false;
  }

  open() {
    this.isOpen = true;
    const modal = document.getElementById('icebreaker-modal');
    if (modal) {
      modal.classList.add('active');
    }
    // Sempre abre na Telinha Inicial (Hub de Minigames)
    this.setGame(0);
    if (window.soundSystem) window.soundSystem.playClick();
  }

  close() {
    this.stopTimer();
    this.isOpen = false;
    const modal = document.getElementById('icebreaker-modal');
    if (modal) {
      modal.classList.remove('active');
    }
    if (window.soundSystem) window.soundSystem.playClick();
    if (window.voiceCueSystem) window.voiceCueSystem.stop();
  }

  toggle() {
    if (this.isOpen) this.close();
    else this.open();
  }

  setGame(gameNumber) {
    this.stopTimer();
    this.activeGame = gameNumber;

    // Atualiza botões de aba e painéis (0 = Início, 1, 2, 3 = Minigames)
    for (let i = 0; i <= 3; i++) {
      const tab = document.getElementById(`ib-tab-${i}`);
      const pane = document.getElementById(`ib-pane-${i}`);
      if (tab) {
        if (i === gameNumber) tab.classList.add('active');
        else tab.classList.remove('active');
      }
      if (pane) {
        if (i === gameNumber) pane.classList.add('active');
        else pane.classList.remove('active');
      }
    }

    if (gameNumber === 0) {
      // Telinha Inicial: executa o áudio "sessão brincadeiras"
      if (window.voiceCueSystem) {
        window.voiceCueSystem.playIcebreakerIntroAudio();
      }
    } else {
      // Renderiza o minigame atual
      this.renderCurrentGame();
      // Executa o áudio correspondente "brincadeira X"
      if (window.voiceCueSystem) {
        window.voiceCueSystem.playGameAudio(gameNumber);
      }
    }

    if (window.soundSystem) window.soundSystem.playClick();
  }

  renderCurrentGame() {
    if (this.activeGame === 1) {
      this.renderGame1();
    } else if (this.activeGame === 2) {
      this.renderGame2();
    } else if (this.activeGame === 3) {
      this.renderGame3();
    }
  }

  // ========================================================
  // CONTROLADOR DO TIMER DE 5 SEGUNDOS
  // ========================================================
  startTimer() {
    this.stopTimer();
    this.timerSeconds = this.timerDuration;
    this.isTimerRunning = true;
    this.updateTimerUI(this.timerSeconds);

    if (window.soundSystem) {
      window.soundSystem.playCountdownTick(this.timerSeconds);
    }

    this.timerInterval = setInterval(() => {
      this.timerSeconds--;
      if (this.timerSeconds >= 0) {
        this.updateTimerUI(this.timerSeconds);
        if (window.soundSystem) {
          window.soundSystem.playCountdownTick(this.timerSeconds);
        }
      }

      if (this.timerSeconds <= 0) {
        this.stopTimer();
        this.onTimerExpired();
      }
    }, 1000);
  }

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
    this.isTimerRunning = false;
  }

  onTimerExpired() {
    // Alerta sonoro de encerramento do tempo
    if (window.soundSystem) {
      window.soundSystem.playAlertPulse();
    }
    // Pisca a barra do timer
    const bar = document.getElementById(`ib-timer-bar-${this.activeGame}`);
    if (bar) {
      bar.classList.add('timer-expired-pulse');
    }
  }

  updateTimerUI(seconds) {
    const textEl = document.getElementById(`ib-timer-text-${this.activeGame}`);
    const barEl = document.getElementById(`ib-timer-bar-${this.activeGame}`);

    if (textEl) {
      textEl.textContent = seconds > 0 ? `${seconds}s` : '0s // TEMPO!';
      textEl.className = seconds <= 2 ? 'ib-timer-digit alert' : 'ib-timer-digit';
    }

    if (barEl) {
      barEl.classList.remove('timer-expired-pulse');
      const pct = Math.max(0, (seconds / this.timerDuration) * 100);
      barEl.style.width = `${pct}%`;
      if (seconds <= 2) {
        barEl.style.background = 'var(--color-rose)';
        barEl.style.boxShadow = '0 0 12px var(--color-rose)';
      } else {
        barEl.style.background = 'var(--color-cyan)';
        barEl.style.boxShadow = '0 0 12px var(--color-cyan)';
      }
    }
  }

  // ========================================================
  // JOGO 01: KIT SEGURO VS. ARMADILHA MORTAL
  // ========================================================
  renderGame1() {
    const item = this.g1List[this.g1Index];
    if (!item) return;

    const titleEl = document.getElementById('g1-item-name');
    const badgeEl = document.getElementById('g1-status-badge');
    const cardEl = document.getElementById('g1-main-card');
    const reasonEl = document.getElementById('g1-reason-box');
    const reasonText = document.getElementById('g1-reason-text');
    const counterEl = document.getElementById('g1-counter-tag');
    const btnReveal = document.getElementById('g1-btn-reveal');

    if (titleEl) titleEl.textContent = item.name;
    if (counterEl) counterEl.textContent = `ITEM ${this.g1Index + 1} DE ${this.g1List.length}`;

    if (this.g1Revealed) {
      // Estado Revelado
      cardEl.className = item.safe ? 'ib-card safe-revealed' : 'ib-card danger-revealed';
      badgeEl.textContent = item.badge;
      badgeEl.className = item.safe ? 'tech-badge badge-success' : 'tech-badge badge-alert';
      if (reasonEl) reasonEl.style.display = 'block';
      if (reasonText) reasonText.textContent = item.reason;
      if (btnReveal) {
        btnReveal.disabled = true;
        btnReveal.style.opacity = '0.4';
      }
    } else {
      // Estado Oculto / Decisão da Turma
      cardEl.className = 'ib-card neutral-state';
      badgeEl.textContent = '⏱️ DECISÃO DA FILA // SEGURO OU ARMADILHA?';
      badgeEl.className = 'tech-badge badge-info';
      if (reasonEl) reasonEl.style.display = 'none';
      if (btnReveal) {
        btnReveal.disabled = false;
        btnReveal.style.opacity = '1';
      }
    }

    this.updateTimerUI(this.timerDuration);
    if (this.autoStartTimer && !this.g1Revealed) {
      this.startTimer();
    }
  }

  revealGame1() {
    if (this.g1Revealed) return;
    this.stopTimer();
    this.g1Revealed = true;
    const item = this.g1List[this.g1Index];

    if (item.safe) {
      if (window.soundSystem) window.soundSystem.playRevealSafe();
    } else {
      if (window.soundSystem) window.soundSystem.playRevealDanger();
    }

    this.renderGame1();
  }

  nextGame1() {
    this.stopTimer();
    this.g1Revealed = false;
    this.g1Index++;
    if (this.g1Index >= this.g1List.length) {
      this.g1List = this.shuffle(this.game1Data);
      this.g1Index = 0;
      if (window.slideDeck) window.slideDeck.showToast('Lista de Itens Embaralhada para Nova Rodada!');
    }
    this.renderGame1();
    if (window.soundSystem) window.soundSystem.playClick();
  }

  // ========================================================
  // JOGO 02: ARQUITETURA RELÂMPAGO (PEÇAS DE HARDWARE)
  // ========================================================
  renderGame2() {
    const item = this.g2List[this.g2Index];
    if (!item) return;

    const clueEl = document.getElementById('g2-clue-text');
    const pieceBox = document.getElementById('g2-piece-box');
    const pieceName = document.getElementById('g2-piece-name');
    const pieceSubtitle = document.getElementById('g2-piece-subtitle');
    const pieceDetail = document.getElementById('g2-piece-detail');
    const counterEl = document.getElementById('g2-counter-tag');
    const btnReveal = document.getElementById('g2-btn-reveal');
    const cardEl = document.getElementById('g2-main-card');

    if (clueEl) clueEl.textContent = item.clue;
    if (counterEl) counterEl.textContent = `DESAFIO ${this.g2Index + 1} DE ${this.g2List.length}`;

    if (this.g2Revealed) {
      cardEl.classList.add('hardware-revealed');
      if (pieceBox) pieceBox.style.display = 'flex';
      if (pieceName) pieceName.textContent = item.piece;
      if (pieceSubtitle) pieceSubtitle.textContent = item.subtitle;
      if (pieceDetail) pieceDetail.textContent = item.detail;
      if (btnReveal) {
        btnReveal.disabled = true;
        btnReveal.style.opacity = '0.4';
      }
    } else {
      cardEl.classList.remove('hardware-revealed');
      if (pieceBox) pieceBox.style.display = 'none';
      if (btnReveal) {
        btnReveal.disabled = false;
        btnReveal.style.opacity = '1';
      }
    }

    this.updateTimerUI(this.timerDuration);
    if (this.autoStartTimer && !this.g2Revealed) {
      this.startTimer();
    }
  }

  revealGame2() {
    if (this.g2Revealed) return;
    this.stopTimer();
    this.g2Revealed = true;

    if (window.soundSystem) window.soundSystem.playRevealHardware();
    this.renderGame2();
  }

  nextGame2() {
    this.stopTimer();
    this.g2Revealed = false;
    this.g2Index++;
    if (this.g2Index >= this.g2List.length) {
      this.g2List = this.shuffle(this.game2Data);
      this.g2Index = 0;
      if (window.slideDeck) window.slideDeck.showToast('Funções de Hardware Reembaralhadas!');
    }
    this.renderGame2();
    if (window.soundSystem) window.soundSystem.playClick();
  }

  // ========================================================
  // JOGO 03: BOMBEIRO VS. ENGENHEIRO (CORRETIVA VS. PREVENTIVA)
  // ========================================================
  renderGame3() {
    const item = this.g3List[this.g3Index];
    if (!item) return;

    const scenarioEl = document.getElementById('g3-scenario-text');
    const badgeEl = document.getElementById('g3-status-badge');
    const reasonEl = document.getElementById('g3-reason-box');
    const reasonText = document.getElementById('g3-reason-text');
    const counterEl = document.getElementById('g3-counter-tag');
    const btnReveal = document.getElementById('g3-btn-reveal');
    const cardEl = document.getElementById('g3-main-card');
    const engSide = document.getElementById('g3-side-engineer');
    const fireSide = document.getElementById('g3-side-firefighter');

    if (scenarioEl) scenarioEl.textContent = item.scenario;
    if (counterEl) counterEl.textContent = `CENÁRIO ${this.g3Index + 1} DE ${this.g3List.length}`;

    if (this.g3Revealed) {
      cardEl.className = item.type === 'preventive' ? 'ib-card eng-revealed' : 'ib-card fire-revealed';
      badgeEl.textContent = `${item.icon} ${item.role.toUpperCase()}`;
      badgeEl.className = item.type === 'preventive' ? 'tech-badge badge-success' : 'tech-badge badge-alert';

      if (engSide) {
        if (item.type === 'preventive') engSide.classList.add('side-winner');
        else engSide.classList.remove('side-winner');
      }

      if (fireSide) {
        if (item.type === 'corrective') fireSide.classList.add('side-winner');
        else fireSide.classList.remove('side-winner');
      }

      if (reasonEl) reasonEl.style.display = 'block';
      if (reasonText) reasonText.textContent = item.reason;
      if (btnReveal) {
        btnReveal.disabled = true;
        btnReveal.style.opacity = '0.4';
      }
    } else {
      cardEl.className = 'ib-card neutral-state';
      badgeEl.textContent = '⚖️ QUAL É A POSTURA? PREVENTIVA OU CORRETIVA?';
      badgeEl.className = 'tech-badge badge-info';
      if (engSide) engSide.classList.remove('side-winner');
      if (fireSide) fireSide.classList.remove('side-winner');
      if (reasonEl) reasonEl.style.display = 'none';
      if (btnReveal) {
        btnReveal.disabled = false;
        btnReveal.style.opacity = '1';
      }
    }

    this.updateTimerUI(this.timerDuration);
    if (this.autoStartTimer && !this.g3Revealed) {
      this.startTimer();
    }
  }

  revealGame3() {
    if (this.g3Revealed) return;
    this.stopTimer();
    this.g3Revealed = true;
    const item = this.g3List[this.g3Index];

    if (item.type === 'preventive') {
      if (window.soundSystem) window.soundSystem.playRevealSafe();
    } else {
      if (window.soundSystem) window.soundSystem.playRevealDanger();
    }

    this.renderGame3();
  }

  nextGame3() {
    this.stopTimer();
    this.g3Revealed = false;
    this.g3Index++;
    if (this.g3Index >= this.g3List.length) {
      this.g3List = this.shuffle(this.game3Data);
      this.g3Index = 0;
      if (window.slideDeck) window.slideDeck.showToast('Cenários Reembaralhados!');
    }
    this.renderGame3();
    if (window.soundSystem) window.soundSystem.playClick();
  }

  // ========================================================
  // ATALHOS DE TECLADO NO MODO QUEBRA-GELO
  // ========================================================
  bindKeyboardShortcuts() {
    window.addEventListener('keydown', (e) => {
      if (!this.isOpen) return;

      // Fechar com ESC
      if (e.key === 'Escape') {
        e.preventDefault();
        this.close();
        return;
      }

      // Alternar abas com teclas 0 (Início), 1, 2, 3
      if (e.key === '0' || e.key.toLowerCase() === 'i') {
        e.preventDefault();
        this.setGame(0);
        return;
      } else if (e.key === '1') {
        e.preventDefault();
        this.setGame(1);
        return;
      } else if (e.key === '2') {
        e.preventDefault();
        this.setGame(2);
        return;
      } else if (e.key === '3') {
        e.preventDefault();
        this.setGame(3);
        return;
      }

      // Espaço: Inicia Timer ou Revela Resposta
      if (e.key === ' ') {
        e.preventDefault();
        if (this.activeGame === 1) {
          if (!this.g1Revealed) {
            if (this.isTimerRunning) this.revealGame1();
            else this.startTimer();
          }
        } else if (this.activeGame === 2) {
          if (!this.g2Revealed) {
            if (this.isTimerRunning) this.revealGame2();
            else this.startTimer();
          }
        } else if (this.activeGame === 3) {
          if (!this.g3Revealed) {
            if (this.isTimerRunning) this.revealGame3();
            else this.startTimer();
          }
        }
        return;
      }

      // Seta Direita / Tecla N: Próximo item
      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'n') {
        e.preventDefault();
        if (this.activeGame === 1) this.nextGame1();
        else if (this.activeGame === 2) this.nextGame2();
        else if (this.activeGame === 3) this.nextGame3();
        return;
      }

      // Tecla R: Revelar
      if (e.key.toLowerCase() === 'r') {
        e.preventDefault();
        if (this.activeGame === 1) this.revealGame1();
        else if (this.activeGame === 2) this.revealGame2();
        else if (this.activeGame === 3) this.revealGame3();
        return;
      }
    });
  }
}

// Instância global
window.icebreakerSystem = new IcebreakerSystem();

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.icebreakerSystem.init();
  });
} else {
  window.icebreakerSystem.init();
}
