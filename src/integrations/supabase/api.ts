import { Maquina, StatusMaquina, Manutencao, Abastecimento, AlocacaoMaquina, Operador, Projeto, Usuario } from '@/types';
import { MachineApiFormData, MaintenanceApiFormData, FuelingApiFormData, RentalApiFormData } from '@/types/api-forms';
import { mockMaquinas, mockManutencoes, mockAbastecimentos, mockAlocacoes, mockOperadores, mockProjetos, mockUsuarios } from '@/data/mock';

const simulateApiCall = (data: any) => new Promise(resolve => setTimeout(() => resolve(data), 500));

// --- Funções para Máquinas ---
export const getMaquinas = async (): Promise<Maquina[] | null> => {
  return simulateApiCall(mockMaquinas) as Promise<Maquina[] | null>;
};

export const getMaquina = async (id: string): Promise<Maquina | null> => {
  const maquina = mockMaquinas.find(m => m.id === id) || null;
  return simulateApiCall(maquina) as Promise<Maquina | null>;
};

export const createMaquina = async (maquina: MachineApiFormData): Promise<Maquina | null> => {
  console.log('Criando máquina (simulado):', maquina);
  const newMaquina = { ...maquina, id: crypto.randomUUID(), created_at: new Date().toISOString(), updated_at: new Date().toISOString() } as Maquina;
  return simulateApiCall(newMaquina) as Promise<Maquina | null>;
};

export const updateMaquina = async (id: string, maquina: Partial<MachineApiFormData>): Promise<Maquina | null> => {
  console.log(`Atualizando máquina ${id} (simulado):`, maquina);
  const existing = mockMaquinas.find(m => m.id === id);
  if (!existing) return null;
  const updated = { ...existing, ...maquina, updated_at: new Date().toISOString() };
  return simulateApiCall(updated) as Promise<Maquina | null>;
};

export const deleteMaquina = async (id: string): Promise<void> => {
  console.log(`Deletando máquina ${id} (simulado)`);
  await simulateApiCall(null);
};

export const getMachineCountByStatus = async (status: StatusMaquina): Promise<number> => {
  const count = mockMaquinas.filter(m => m.status === status).length;
  return simulateApiCall(count) as Promise<number>;
};

// --- Funções para Manutenções ---
export const getManutencoes = async (): Promise<Manutencao[] | null> => {
  return simulateApiCall(mockManutencoes) as Promise<Manutencao[] | null>;
};

export const createManutencao = async (manutencao: MaintenanceApiFormData): Promise<Manutencao | null> => {
  console.log('Criando manutenção (simulado):', manutencao);
  const newManutencao = { ...manutencao, id: crypto.randomUUID() } as Manutencao;
  return simulateApiCall(newManutencao) as Promise<Manutencao | null>;
};

export const getMachinesWithScheduledMaintenanceCount = async (): Promise<number> => {
  return simulateApiCall(1) as Promise<number>;
};

// --- Funções para Abastecimentos ---
export const getAbastecimentos = async (): Promise<Abastecimento[] | null> => {
  return simulateApiCall(mockAbastecimentos) as Promise<Abastecimento[] | null>;
};

export const createAbastecimento = async (abastecimento: FuelingApiFormData): Promise<Abastecimento | null> => {
  console.log('Criando abastecimento (simulado):', abastecimento);
  const newAbastecimento = { ...abastecimento, id: crypto.randomUUID() } as Abastecimento;
  return simulateApiCall(newAbastecimento) as Promise<Abastecimento | null>;
};

// --- Funções para Aluguéis (AlocacoesMaquina) ---
export const getAlocacoesMaquina = async (): Promise<AlocacaoMaquina[] | null> => {
  return simulateApiCall(mockAlocacoes) as Promise<AlocacaoMaquina[] | null>;
};

export const createAlocacaoMaquina = async (alocacao: RentalApiFormData): Promise<AlocacaoMaquina | null> => {
  console.log('Criando alocação (simulado):', alocacao);
  const newAlocacao = { ...alocacao, id: crypto.randomUUID() } as AlocacaoMaquina;
  return simulateApiCall(newAlocacao) as Promise<AlocacaoMaquina | null>;
};

// --- Funções para Operadores, Projetos e Usuários ---
export const getOperadores = async (): Promise<Operador[] | null> => {
  return simulateApiCall(mockOperadores) as Promise<Operador[] | null>;
};

export const getProjetos = async (): Promise<Projeto[] | null> => {
  return simulateApiCall(mockProjetos) as Promise<Projeto[] | null>;
};

export const getUsuarios = async (): Promise<Usuario[] | null> => {
  return simulateApiCall(mockUsuarios) as Promise<Usuario[] | null>;
};