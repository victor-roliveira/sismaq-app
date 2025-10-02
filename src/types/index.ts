export const TipoMaquinaOptions = [
  "Escavadeira",
  "Retroescavadeira",
  "Carregadeira",
  "Motoniveladora",
  "Rolo Compactador",
  "Caminhão Basculante",
  "Caminhão Pipa",
  "Caminhão Espargidor",
  "Vibrocabadora",
  "Outro",
] as const;

export type TipoMaquina = (typeof TipoMaquinaOptions)[number];

export const StatusMaquinaOptions = [
  "ativa",
  "em manutenção",
  "parada",
  "alugada",
  "vendida",
] as const;

export type StatusMaquina = (typeof StatusMaquinaOptions)[number];

export interface Maquina {
  id: string;
  numero_serie: string;
  marca: string;
  modelo: string;
  ano: number;
  tipo_maquina: TipoMaquina;
  status: StatusMaquina;
  horimetro: number;
  foto_url?: string; // Novo campo
  created_at?: string;
  updated_at?: string;
}

export const TipoManutencaoOptions = [
  "Preventiva",
  "Corretiva",
  "Preditiva",
] as const;

export type TipoManutencao = (typeof TipoManutencaoOptions)[number];

export const StatusManutencaoOptions = [
  "agendada",
  "em andamento",
  "concluida",
  "cancelada",
] as const;

export type StatusManutencao = (typeof StatusManutencaoOptions)[number];

export interface Manutencao {
  id: string;
  maquina_id: string;
  usuario_responsavel_id: string;
  plano_manutencao_id?: string;
  tipo: TipoManutencao;
  status: StatusManutencao;
  data_agendada: string;
  data_inicio?: string;
  data_fim?: string;
  custo_total?: number;
  horimetro_atual?: number;
  observacoes?: string;
  tipo_servico?: string; // Novo campo
  proxima_manutencao_horimetro?: number; // Novo campo
  responsavel_execucao?: string; // Novo campo
  pecas_utilizadas?: string; // Novo campo
  created_at?: string;
  updated_at?: string;
}

export const TipoAbastecimentoOptions = [
  "Diesel",
  "Gasolina",
  "Etanol",
  "Outro",
] as const;

export type TipoAbastecimento = (typeof TipoAbastecimentoOptions)[number];

export interface Abastecimento {
  id: string;
  maquina_id: string;
  data: string;
  litros: number;
  valor_litro: number;
  valor_total: number;
  posto?: string;
  tipo_combustivel?: TipoAbastecimento;
  observacoes?: string;
  fornecedor?: string; // Novo campo
  nome_projeto?: string; // Novo campo
  horimetro_abastecimento?: number; // Novo campo
  created_at?: string;
  updated_at?: string;
}

export const TipoAluguelOptions = [
  "Aluguel Recebido",
  "Aluguel Pago",
] as const;

export type TipoAluguel = (typeof TipoAluguelOptions)[number];

export const StatusAlocacaoMaquinaOptions = [
  "ativa",
  "finalizada",
  "cancelada",
] as const;

export type StatusAlocacaoMaquina = (typeof StatusAlocacaoMaquinaOptions)[number];

export interface AlocacaoMaquina {
  id: string;
  maquina_id: string;
  operador_id: string;
  projeto_id: string;
  data_inicio: string;
  data_fim?: string;
  horas_trabalho?: number;
  status: StatusAlocacaoMaquina;
  tipo_aluguel?: TipoAluguel; // Novo campo
  cliente_nome?: string; // Novo campo
  valor_diario?: number; // Novo campo
  valor_total?: number; // Novo campo
  numero_contrato?: string; // Novo campo
  observacoes?: string; // Novo campo
  created_at?: string;
  updated_at?: string;
}

// Novas interfaces para Operadores, Projetos e Usuários
export interface Operador {
  id: string;
  cpf: string;
  nome: string;
  telefone?: string;
  data_admissao: string;
  ativo?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Projeto {
  id: string;
  nome: string;
  cliente: string;
  endereco?: string;
  data_inicio: string;
  data_fim?: string;
  status?: string;
  orcamento?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Usuario {
  id: string;
  email: string;
  nome: string;
  perfil?: string;
  ativo?: boolean;
  created_at?: string;
  updated_at?: string;
  operador_id?: string;
}