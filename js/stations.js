/**
 * OPERAÇÃO REBOOT // Central de Comando
 * Módulo das 5 Estações — Tela de Apoio e Comando de Etapa Física
 * E.E. José Mamede de Aquino — Informática para Internet
 */

class StationsManager {
  constructor() {
    this.storageKey = 'op_reboot_stations_state';
    this.stations = [
      {
        id: 1,
        code: 'E01',
        name: 'Bancada de Autópsia',
        theme: 'Hardware: Peças & Funções Vitais',
        keyContents: [
          'CPU (Processador) & Proteção Térmica',
          'Memória Principal (RAM) & Módulos DIMM',
          'Placa-mãe (Motherboard) & Bipes da BIOS',
          'Armazenamento (HDD mecânico vs SSD)',
          'Fonte de Alimentação ATX (+12V, +5V, +3.3V) & GPU'
        ],
        whatToDoNow: [
          'Abram o <strong>Envelope Físico da Estação 01</strong> na bancada.',
          'Consultem na apostila o capítulo de <strong>Arquitetura e Hardware</strong>.',
          'Identifiquem fisicamente as peças e associem as causas aos sintomas da folha.',
          'Apresentem o diagnóstico preenchido ao professor para validação.'
        ],
        conclusionCriteria: 'Folha de Autópsia preenchida com o diagnóstico correto dos 3 computadores e identificação física dos componentes na bancada.',
        clueAwarded: 'Pista Revelada: Letras "A" e "M" para a Chave Final // Selo Hardware OK',
        bookletHint: {
          topic: 'Apostila 1º Ano // Módulo Hardware — Pág. 14 a 22',
          tips: 'Pesquisem a tabela de bipes do POST, o desligamento por Thermal Throttling (~100°C) e por que o SSD elimina 100% de gargalo mecânico.'
        }
      },
      {
        id: 2,
        code: 'E02',
        name: 'Maleta de Sobrevivência',
        theme: 'Prevenção & Kit de Ferramentas Seguro',
        keyContents: [
          'Eletricidade Estática (ESD) & Danos Ocultos',
          'Álcool Isopropílico 99.8% vs Álcool 70% (Água = Oxidação)',
          'Borracha Escolar Branca para Contatos Dourados',
          'Riscos Críticos: Palha de Aço, Aspirador Comum e Ar Quente',
          'Montagem de Kit Técnico Seguro de Baixo Custo'
        ],
        whatToDoNow: [
          'Retirem a <strong>Maleta Física de Materiais</strong> na bancada.',
          'Consultem na apostila as normas de <strong>Manuseio Seguro e ESD</strong>.',
          'Separem fisicamente os materiais recomendados das armadilhas que destroem placas.',
          'Justifiquem em equipe por que cada item de risco foi banido.'
        ],
        conclusionCriteria: 'Maleta Física montada apenas com ferramentas seguras e tabela de triagem anti-ESD assinada pela equipe.',
        clueAwarded: 'Pista Revelada: Letras "O" e "V" para a Chave Final // Selo Ferramental OK',
        bookletHint: {
          topic: 'Apostila 1º Ano // Módulo Manutenção — Pág. 26 a 31',
          tips: 'Atenção aos 30% de água no álcool 70%, aos fiapos condutores de Bombril e aos milhares de volts gerados pelo atrito plástico do aspirador.'
        }
      },
      {
        id: 3,
        code: 'E03',
        name: 'Protocolo Prevenção & Backup',
        theme: 'Planejamento, Manutenção & Regra 3-2-1',
        keyContents: [
          'Manutenção Preventiva (Planejada) vs Corretiva (Emergência)',
          'Custos e Impactos de Paradas de Sistema Não Planejadas',
          'Tipos de Backup: Completo (Full), Incremental e Diferencial',
          'A Internacional Regra 3-2-1 de Cópia de Segurança',
          'Política de Restauração e Teste Periódico de Mídias'
        ],
        whatToDoNow: [
          'Abram a <strong>Prancheta de Planejamento da Estação 03</strong>.',
          'Consultem o capítulo de <strong>Segurança e Políticas de Backup</strong>.',
          'Elaborem a rotina semestral da escola e classifiquem o cronograma.',
          'Calculem a estratégia de restauração do modelo Diferencial vs Incremental.'
        ],
        conclusionCriteria: 'Plano de Manutenção Preventiva anual preenchido e arquitetura da Regra 3-2-1 desenhada no verso da folha.',
        clueAwarded: 'Pista Revelada: Letras "O" e "C" para a Chave Final // Selo Backup 3-2-1 OK',
        bookletHint: {
          topic: 'Apostila 1º Ano // Módulo Segurança — Pág. 40 a 48',
          tips: 'Lembrem-se: Backup Diferencial sempre toma o último Full como referência. A Regra 3-2-1 exige 3 cópias, 2 mídias diferentes e 1 fora do prédio.'
        }
      },
      {
        id: 4,
        code: 'E04',
        name: 'Central de Diagnóstico & Suporte',
        theme: 'Triagem de HW/SW & Atendimento Humanizado',
        keyContents: [
          'Escuta Ativa, Empatia e Postura Profissional sem Jargões',
          'Metodologia Científica: Coleta ➔ Isolamento ➔ Teste ➔ Solução',
          'Diferenciação de Problema Físico (Hardware) vs Lógico (Software/Driver)',
          'Diagnóstico de Telas Azuis (BSOD / DRIVER_IRQL)',
          'Registro Técnico e Documentação de Chamados de Help Desk'
        ],
        whatToDoNow: [
          'Peguem as <strong>3 Fichas de Chamados de Help Desk</strong> na bancada.',
          'Consultem o capítulo de <strong>Suporte Técnico e Atendimento</strong>.',
          'Apliquem a árvore de decisão para isolar a causa mais provável de cada ticket.',
          'Redijam uma resposta acolhedora e orientativa sem culpar o usuário.'
        ],
        conclusionCriteria: 'Os 3 chamados de suporte técnico solucionados com parecer técnico detalhado e roteiro de comunicação empática aprovado.',
        clueAwarded: 'Pista Revelada: Letras "Ê" e "S" para a Chave Final // Selo Help Desk OK',
        bookletHint: {
          topic: 'Apostila 1º Ano // Módulo Suporte Técnico — Pág. 52 a 60',
          tips: 'Nunca culpe o cliente. Teste primeiro a camada física (cabos e LEDs) antes de qualquer intervenção complexa ou formatação.'
        }
      },
      {
        id: 5,
        code: 'E05',
        name: 'Conexão Fantasma',
        theme: 'AnyDesk, Suporte Remoto & Anti-Golpes',
        keyContents: [
          'Arquitetura de Conexão Remota via ID de 9 Dígitos',
          'Controle Granular de Permissões (Mouse, Teclado, Arquivos, Tela)',
          'Ferramentas Remotas (AnyDesk, RustDesk, Chrome Remote Desktop)',
          'Engenharia Social: O Golpe do Falso Suporte Telefônico',
          'Boas Práticas: Revogação de Acesso e Encerramento de Sessão'
        ],
        whatToDoNow: [
          'Abram o <strong>Guia Prático de Acesso Remoto</strong> da Estação 05.',
          'Consultem na apostila o capítulo de <strong>Conectividade e Suporte Remoto</strong>.',
          'Simulem o checklist de permissões seguras para um atendimento escolar.',
          'Identifiquem a falha de segurança no caso de engenharia social descrito.'
        ],
        conclusionCriteria: 'Roteiro de Atendimento AnyDesk validado com as permissões de segurança estritas e relatório anti-golpe assinado.',
        clueAwarded: 'Pista Revelada: Chave de Ciclo "2ANO" para Desbloqueio do Cofre // Selo AnyDesk OK',
        bookletHint: {
          topic: 'Apostila 1º Ano // Módulo Redes & Suporte — Pág. 65 a 72',
          tips: 'AnyDesk opera por ID de 9 dígitos. Jamais conceda permissão de transferência de arquivos sem confirmação prévia nem controle total a desconhecidos.'
        }
      }
    ];

    this.state = this.loadState();
  }

  loadState() {
    const saved = localStorage.getItem(this.storageKey);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.warn('Erro ao restaurar estações:', e);
      }
    }
    return {
      activeStationId: 1,
      completedStations: {}
    };
  }

  saveState() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.state));
  }

  getStation(id) {
    return this.stations.find(s => s.id === parseInt(id, 10));
  }

  getAllStations() {
    return this.stations;
  }

  getActiveStation() {
    return this.getStation(this.state.activeStationId) || this.stations[0];
  }

  setActiveStation(id) {
    const st = this.getStation(id);
    if (st) {
      this.state.activeStationId = st.id;
      this.saveState();
      return st;
    }
    return null;
  }

  isStationCompleted(id) {
    return !!this.state.completedStations[id];
  }

  toggleStationCompleted(id) {
    const current = !!this.state.completedStations[id];
    this.state.completedStations[id] = !current;
    this.saveState();
    return this.state.completedStations[id];
  }

  markCompleted(id) {
    this.state.completedStations[id] = true;
    this.saveState();
    if (window.soundSystem) window.soundSystem.playStationUnlock();
    return true;
  }

  resetAll() {
    this.state = {
      activeStationId: 1,
      completedStations: {}
    };
    this.saveState();
  }

  getProgressionStats() {
    const total = this.stations.length;
    const completed = Object.keys(this.state.completedStations).filter(k => this.state.completedStations[k]).length;
    const percentage = Math.round((completed / total) * 100);
    return {
      total,
      completed,
      percentage,
      isAllCompleted: completed === total
    };
  }
}

window.stationsManager = new StationsManager();
