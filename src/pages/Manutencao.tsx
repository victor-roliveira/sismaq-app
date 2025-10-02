import React from 'react';
import { PlusCircle, Search, MoreVertical, Wrench, CalendarDays, DollarSign, Package, User, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getManutencoes, getMaquinas } from '@/integrations/supabase/api'; // Importar getMaquinas
import { Loader2 } from 'lucide-react';
import type { Manutencao, Maquina } from '@/types'; // Corrigido para import type e adicionado Maquina
import { format } from 'date-fns';

interface MaintenanceCardProps {
  manutencao: Manutencao;
  maquinas: Maquina[]; // Adicionado prop para máquinas
}

const MaintenanceCard: React.FC<MaintenanceCardProps> = ({ manutencao, maquinas }) => {
  const statusClass = manutencao.status === 'em andamento' ? 'bg-brand-amber/20 text-brand-amber' : manutencao.status === 'agendada' ? 'bg-brand-blue/20 text-brand-blue' : manutencao.status === 'concluida' ? 'bg-brand-green/20 text-brand-green' : 'bg-destructive/20 text-destructive';

  const relatedMachine = maquinas.find(m => m.id === manutencao.maquina_id);
  const machineDisplayName = relatedMachine ? `${relatedMachine.marca} ${relatedMachine.modelo} (${relatedMachine.numero_serie})` : `Máquina ID: ${manutencao.maquina_id}`;

  return (
    <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-3">
          <Wrench className="h-6 w-6 text-primary" />
          <div>
            <CardTitle className="text-base font-semibold text-foreground">{machineDisplayName}</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">{manutencao.tipo_servico || 'Serviço não especificado'}</CardDescription>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Ver Detalhes</DropdownMenuItem>
            <DropdownMenuItem>Editar</DropdownMenuItem>
            <DropdownMenuItem>Concluir</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-y-2 text-sm">
        <div className="flex items-center gap-2">
          <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium", statusClass)}>{manutencao.status.charAt(0).toUpperCase() + manutencao.status.slice(1).replace('-', ' ')}</span>
          {manutencao.tipo === 'Corretiva' && <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-destructive/20 text-destructive">Corretiva</span>}
          {manutencao.tipo === 'Preventiva' && <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-brand-green/20 text-brand-green">Preventiva</span>}
        </div>
        <div className="flex items-center gap-1 text-muted-foreground">
          <CalendarDays className="h-4 w-4" />
          <span>{format(new Date(manutencao.data_agendada), 'dd/MM/yyyy')}</span>
        </div>
        {manutencao.custo_total !== undefined && (
          <div className="flex items-center gap-1 text-muted-foreground">
            <DollarSign className="h-4 w-4" />
            <span>R$ {manutencao.custo_total.toFixed(2).replace('.', ',')}</span>
          </div>
        )}
        {manutencao.pecas_utilizadas && (
          <div className="flex items-center gap-1 text-muted-foreground">
            <Package className="h-4 w-4" />
            <span>Peças utilizadas: {manutencao.pecas_utilizadas}</span>
          </div>
        )}
        {manutencao.observacoes && (
          <div className="flex items-start gap-1 text-muted-foreground">
            <FileText className="h-4 w-4 mt-1" />
            <span>Observações: {manutencao.observacoes}</span>
          </div>
        )}
        {manutencao.responsavel_execucao && (
          <div className="flex items-center gap-1 text-muted-foreground">
            <User className="h-4 w-4" />
            <span>Responsável: {manutencao.responsavel_execucao}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const Manutencao = () => {
  const { data: manutencoes, isLoading: isLoadingManutencoes, isError: isErrorManutencoes } = useQuery({
    queryKey: ['manutencoes'],
    queryFn: getManutencoes,
  });

  const { data: maquinas, isLoading: isLoadingMaquinas, isError: isErrorMaquinas } = useQuery({
    queryKey: ['maquinas'],
    queryFn: getMaquinas,
  });

  if (isLoadingManutencoes || isLoadingMaquinas) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-4 bg-card rounded-lg shadow-sm">
        <Loader2 className="h-16 w-16 text-primary animate-spin mb-4" />
        <p className="text-lg text-muted-foreground">Carregando manutenções e máquinas...</p>
      </div>
    );
  }

  if (isErrorManutencoes || isErrorMaquinas || !maquinas) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-4 bg-card rounded-lg shadow-sm">
        <p className="text-lg text-destructive">Erro ao carregar dados de manutenções ou máquinas.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Controle de Manutenções</h1>
          <p className="text-sm text-muted-foreground">Gerencie manutenções preventivas e corretivas</p>
        </div>
        <Button asChild className="bg-brand-amber text-primary-foreground hover:bg-brand-amber/90 w-full sm:w-auto">
          <Link to="/manutencao/nova">
            <PlusCircle className="mr-2 h-4 w-4" />
            Nova Manutenção
          </Link>
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Buscar por máquina, serviço ou responsável..."
            className="w-full rounded-lg bg-card pl-8"
          />
        </div>
        {/* Placeholder for filter dropdowns */}
        <Button variant="outline" className="whitespace-nowrap w-full sm:w-auto">Todos Status</Button>
        <Button variant="outline" className="whitespace-nowrap w-full sm:w-auto">Todos Tipos</Button>
      </div>

      {/* Maintenance Jobs List */}
      {manutencoes && manutencoes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {manutencoes.map((job) => (
            <MaintenanceCard key={job.id} manutencao={job} maquinas={maquinas} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-[300px] bg-card rounded-lg shadow-sm">
          <Wrench className="h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold text-foreground mb-2">Nenhuma manutenção registrada</h2>
          <p className="text-sm text-muted-foreground">Comece registrando a primeira manutenção</p>
        </div>
      )}
    </div>
  );
};

export default Manutencao;