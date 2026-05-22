// ── BUSCA MODEL ───────────────────────────────────────────────────────────────
// Dados de veículo simulado, categorias e equivalências de peças
// ─────────────────────────────────────────────────────────────────────────────

const BuscaModel = {

  veiculo: {
    modelo:  'Volkswagen Gol 1.0',
    ano:     '2019 / 2020',
    motor:   '1.0 MPI Flex 82cv',
    cambio:  'Manual 5 marchas',
    chassis: '9BWZZZ377VT004251'
  },

  categorias: [
    { id: 'acc-pastilha', nome: 'Pastilha de Freio Dianteira', icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>', sub: 'Dianteira / Traseira', count: 12 },
    { id: 'acc-disco',    nome: 'Disco de Freio Dianteiro',    icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>', sub: 'Dianteiro / Traseiro', count: 8  },
    { id: 'acc-vela',     nome: 'Vela de Ignição',             icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"/></svg>', sub: 'Simples / Iridium',   count: 9  },
    { id: 'acc-cabo',     nome: 'Cabo de Vela — Kit Completo', icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"/></svg>', sub: 'Kit completo',         count: 6  },
    { id: 'acc-filtro',   nome: 'Filtro de Óleo',              icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z"/></svg>', sub: 'Original / Premium',  count: 7  },
    { id: 'acc-comb',     nome: 'Filtro de Combustível',       icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5"/></svg>', sub: 'Flex',                count: 4  },
    { id: 'acc-ar',       nome: 'Filtro de Ar',                icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5"/></svg>', sub: 'Painel / Cabine',     count: 5  },
    { id: 'acc-amor',     nome: 'Amortecedor Dianteiro',       icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077l1.41-.513m14.095-5.13l1.41-.513M5.106 17.785l1.15-.964m11.49-9.642l1.149-.964M7.501 19.795l.75-1.3m7.5-12.99l.75-1.3m-6.063 16.658l.26-1.477m2.605-14.772l.26-1.477m0 17.726l-.26-1.477M10.698 4.614l-.26-1.477M16.5 19.794l-.75-1.299M7.5 4.205L12 12m6.894 5.785l-1.149-.964M6.256 7.178l-1.15-.964m15.352 8.864l-1.41-.513M4.954 9.435l-1.41-.514M12.002 12l-3.75 6.495"/></svg>', sub: 'Dianteiro / Traseiro',count: 6  },
  ],

  equivalencias: {
    'acc-pastilha': [
      { marca: 'TRW',    desc: 'Pastilha de Freio Dianteira', ref: 'GDB 1497',      badges: ['original','compat','destaque'], destaque: 'Mais vendida',      estoque: 'ok',  preco: 'R$ 87,50'  },
      { marca: 'Bosch',  desc: 'Pastilha de Freio Dianteira', ref: 'BP 714',         badges: ['premium','compat','destaque'],  destaque: 'Alta durabilidade', estoque: 'ok',  preco: 'R$ 112,00' },
      { marca: 'Ferodo', desc: 'Pastilha de Freio Dianteira', ref: 'FDB 1678',       badges: ['original','compat'],            destaque: '',                     estoque: 'ok',  preco: 'R$ 94,90'  },
      { marca: 'Jurid',  desc: 'Pastilha de Freio Dianteira', ref: '573 107 J',      badges: ['economico','compat'],           destaque: '',                     estoque: 'low', preco: 'R$ 62,00'  },
      { marca: 'ATE',    desc: 'Pastilha de Freio Dianteira', ref: '13.0460-2891',   badges: ['premium','compat','destaque'],  destaque: 'OEM',                estoque: 'ok',  preco: 'R$ 128,00' },
      { marca: 'Cofap',  desc: 'Pastilha de Freio Dianteira', ref: 'MPF20345',       badges: ['economico','compat'],           destaque: '',                     estoque: 'ok',  preco: 'R$ 54,90'  },
    ],
    'acc-disco': [
      { marca: 'Bosch',  desc: 'Disco de Freio Dianteiro', ref: 'BD 1072',    badges: ['premium','compat'],           destaque: '',               estoque: 'ok', preco: 'R$ 198,00' },
      { marca: 'Fremax', desc: 'Disco de Freio Dianteiro', ref: 'BD-3701',    badges: ['original','compat','destaque'],destaque: 'Mais vendido', estoque: 'ok', preco: 'R$ 142,00' },
      { marca: 'Brembo', desc: 'Disco de Freio Dianteiro', ref: '08.9450.21', badges: ['premium','compat','destaque'], destaque: 'Performance', estoque: 'ok', preco: 'R$ 264,00' },
    ],
    'acc-vela': [
      { marca: 'NGK',   desc: 'Vela de Ignição Iridium — Kit 4 peças',  ref: 'ILFR6B',       badges: ['premium','compat','destaque'], destaque: 'Mais vendida', estoque: 'ok', preco: 'R$ 196,00', label: 'kit com 4' },
      { marca: 'Bosch', desc: 'Vela de Ignição Platina — Kit 4 peças',  ref: 'FR 7 KPP 33+', badges: ['premium','compat'],            destaque: '',               estoque: 'ok', preco: 'R$ 168,00', label: 'kit com 4' },
      { marca: 'Denso', desc: 'Vela de Ignição Simples — Kit 4 peças',  ref: 'W20EP-U',      badges: ['original','compat'],           destaque: '',               estoque: 'ok', preco: 'R$ 98,00',  label: 'kit com 4' },
    ],
    'acc-cabo': [
      { marca: 'Labo',  desc: 'Cabo de Vela — Kit 4 cabos',        ref: 'LB-GN001', badges: ['original','compat','destaque'], destaque: 'Mais vendido', estoque: 'ok', preco: 'R$ 78,00',  label: 'kit com 4' },
      { marca: 'Bosch', desc: 'Cabo de Vela Premium — Kit 4 cabos', ref: 'B 915',    badges: ['premium','compat'],             destaque: '',               estoque: 'ok', preco: 'R$ 112,00', label: 'kit com 4' },
    ]
  }
};
