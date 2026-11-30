/**
 * OPERAÇÃO REBOOT // Central de Comando
 * Módulo de Equipe e Papéis — Enxuto e Direto
 */

class TeamManager {
  constructor() {
    this.storageKey = 'op_reboot_team_data';
    this.roles = [
      {
        id: 'leader',
        title: 'Líder & Cronômetro',
        icon: '⏱️',
        color: '#00F5D4',
        badge: 'Coordenação',
        description: 'Controla o tempo da sala e lê as instruções em voz alta.',
        responsibilities: [
          'Avisar quando faltar 10 e 5 minutos.',
          'Garantir que todos opinem antes de submeter.',
          'Manter o ritmo da equipe na bancada.'
        ]
      },
      {
        id: 'researcher',
        title: 'Pesquisador de Apostila',
        icon: '📖',
        color: '#3A86FF',
        badge: 'Documentação',
        description: 'Localiza definições e termos técnicos no material.',
        responsibilities: [
          'Consultar a apostila no tópico sugerido.',
          'Validar conceitos de hardware e backup.',
          'Tirar dúvidas conceituais do grupo.'
        ]
      },
      {
        id: 'bench_tech',
        title: 'Técnico de Bancada',
        icon: '🛠️',
        color: '#FFB703',
        badge: 'Prática',
        description: 'Analisa o estado das peças e materiais com segurança.',
        responsibilities: [
          'Inspecionar peças sem tocar nos contatos.',
          'Filtrar itens perigosos (estática e curto).',
          'Simular o diagnóstico físico do computador.'
        ]
      },
      {
        id: 'panel_operator',
        title: 'Operador do Painel',
        icon: '💻',
        color: '#8338EC',
        badge: 'Terminal & Cofre',
        description: 'Digita os dados no site e anota os dígitos do cofre.',
        responsibilities: [
          'Submeter as respostas validadas pelo grupo.',
          'Anotar no papel cada dígito conquistado.',
          'Digitar a senha no Cofre Central.'
        ]
      }
    ];

    this.teamData = this.loadData();
  }

  loadData() {
    const saved = localStorage.getItem(this.storageKey);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.warn(e); }
    }
    return {
      teamName: 'Esquadrão Reboot',
      classGroup: '1º Ano Informática para Internet',
      members: {
        leader: '',
        researcher: '',
        bench_tech: '',
        panel_operator: ''
      }
    };
  }

  saveData() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.teamData));
  }

  setMember(roleId, name) {
    if (this.teamData.members.hasOwnProperty(roleId)) {
      this.teamData.members[roleId] = name.trim();
      this.saveData();
    }
  }

  setTeamName(name) {
    this.teamData.teamName = name.trim() || 'Esquadrão Reboot';
    this.saveData();
  }

  setClassGroup(group) {
    this.teamData.classGroup = group.trim() || '1º Ano Informática para Internet';
    this.saveData();
  }

  getRoles() {
    return this.roles;
  }

  getData() {
    return this.teamData;
  }
}

window.teamManager = new TeamManager();
