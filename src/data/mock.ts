import { Maquina, Manutencao, Abastecimento, AlocacaoMaquina, Operador, Projeto, Usuario } from '@/types';

export const mockMaquinas: Maquina[] = [
  {
    id: '1',
    numero_serie: 'CAT12345',
    marca: 'Caterpillar',
    modelo: '320D',
    ano: 2021,
    tipo_maquina: 'Escavadeira',
    status: 'ativa',
    horimetro: 1500,
    foto_url: 'https://placehold.co/600x400/cccccc/333333?text=CAT+320D',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    numero_serie: 'VOLVO6789',
    marca: 'Volvo',
    modelo: 'L90H',
    ano: 2020,
    tipo_maquina: 'Carregadeira',
    status: 'em manutenção',
    horimetro: 2200,
    foto_url: 'https://placehold.co/600x400/cccccc/333333?text=Volvo+L90H',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    numero_serie: 'JCB54321',
    marca: 'JCB',
    modelo: '3CX',
    ano: 2022,
    tipo_maquina: 'Retroescavadeira',
    status: 'alugada',
    horimetro: 800,
    foto_url: 'https://placehold.co/600x400/cccccc/333333?text=JCB+3CX',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const mockUsuarios: Usuario[] = [
    { id: 'user1', nome: 'Admin', email: 'admin@machinepro.com' },
    { id: 'user2', nome: 'Gerente de Frota', email: 'gerente@machinepro.com' },
];

export const mockOperadores: Operador[] = [
    { id: 'op1', nome: 'João Silva', cpf: '111.111.111-11', data_admissao: '2022-01-15' },
    { id: 'op2', nome: 'Carlos Pereira', cpf: '222.222.222-22', data_admissao: '2021-05-20' },
];

export const mockProjetos: Projeto[] = [
    { id: 'proj1', nome: 'Construção Edifício Central', cliente: 'Construtora Alfa', data_inicio: new Date().toISOString() },
    { id: 'proj2', nome: 'Terraplanagem Rodovia BR-101', cliente: 'Governo Estadual', data_inicio: new Date().toISOString() },
];

export const mockManutencoes: Manutencao[] = [
  {
    id: 'maint1',
    maquina_id: '2',
    usuario_responsavel_id: 'user2',
    tipo: 'Corretiva',
    status: 'em andamento',
    data_agendada: new Date().toISOString(),
    tipo_servico: 'Reparo no motor',
    responsavel_execucao: 'Oficina Parceira',
  },
];

export const mockAbastecimentos: Abastecimento[] = [
  {
    id: 'fuel1',
    maquina_id: '1',
    data: new Date().toISOString(),
    litros: 150,
    valor_litro: 5.80,
    valor_total: 870.00,
    posto: 'Posto Central',
    tipo_combustivel: 'Diesel',
    horimetro_abastecimento: 1450,
  },
];

export const mockAlocacoes: AlocacaoMaquina[] = [
  {
    id: 'rent1',
    maquina_id: '3',
    operador_id: 'op1',
    projeto_id: 'proj1',
    data_inicio: '2023-10-01T00:00:00Z',
    status: 'ativa',
    tipo_aluguel: 'Aluguel Recebido',
    cliente_nome: 'Construtora Alfa',
    valor_diario: 800,
    valor_total: 24000,
  },
];