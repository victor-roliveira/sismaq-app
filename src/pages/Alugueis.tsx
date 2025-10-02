import React from 'react';
import { PlusCircle, FileText, DollarSign, TrendingUp, TrendingDown, Search, MoreVertical, Truck, Download } from 'lucide-react'; // Adicionado Download
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getAlocacoesMaquina, getMaquinas, getOperadores, getProjetos } from '@/integrations/supabase/api'; // Importar getMaquinas, getOperadores, getProjetos
import { Loader2 } from 'lucide-react';
import type { AlocacaoMaquina, Maquina, Operador, Projeto } from '@/types'; // Corrigido para import type e adicionado Maquina, Operador, Projeto
import { format, differenceInDays } from 'date-fns';
import { showSuccess, showError } from '@/utils/toast';

interface KpiCardProps {
  title: string;
  value: string;
  description: string;
  icon: React.ElementType;
  iconBgClass: string;
  iconColorClass: string;
}

const KpiCard: React.FC<KpiCardProps> = ({ title, value, description, icon: Icon, iconBgClass, iconColorClass }) => {
  return (
    <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <div className={cn("p-2 rounded-full", iconBgClass)}>
          <Icon className={cn("h-4 w-4", iconColorClass)} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">{value}</div>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
};

interface RentalCardProps {
  contract: AlocacaoMaquina;
  maquinas: Maquina[];
  operadores: Operador[];
  projetos: Projeto[];
}

const RentalCard: React.FC<RentalCardProps> = ({ contract, maquinas, operadores, projetos }) => {
  const statusClass = contract.status === 'ativa' ? 'bg-brand-green/20 text-brand-green' : contract.status === 'finalizada' ? 'bg-muted text-muted-foreground' : 'bg-destructive/20 text-destructive';
  const startDate = new Date(contract.data_inicio);
  const endDate = contract.data_fim ? new Date(contract.data_fim) : null;
  const durationDays = endDate ? differenceInDays(endDate, startDate) : 'N/A';

  const relatedMachine = maquinas.find(m => m.id === contract.maquina_id);
  const machineDisplayName = relatedMachine ? `${relatedMachine.marca} ${relatedMachine.modelo} (${relatedMachine.numero_serie})` : `Máquina ID: ${contract.maquina_id}`;

  const relatedOperador = operadores.find(o => o.id === contract.operador_id);
  const operadorDisplayName = relatedOperador ? relatedOperador.nome : `Operador ID: ${contract.operador_id}`;

  const relatedProjeto = projetos.find(p => p.id === contract.projeto_id);
  const projetoDisplayName = relatedProjeto ? relatedProjeto.nome : `Projeto ID: ${contract.projeto_id}`;

  return (
    <Card className="shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-3">
          <Truck className="h-6 w-6 text-primary" />
          <div>
            <CardTitle className="text-base font-semibold text-foreground">{machineDisplayName}</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">{contract.cliente_nome || 'Cliente não especificado'}</CardDescription>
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
            <DropdownMenuItem>Finalizar</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-y-2 text-sm">
        <div className="flex items-center gap-2">
          <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium", statusClass)}>{contract.status.charAt(0).toUpperCase() + contract.status.slice(1)}</span>
          {contract.tipo_aluguel && <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-brand-blue/20 text-brand-blue">{contract.tipo_aluguel}</span>}
        </div>
        <div className="text-right text-muted-foreground">{endDate ? format(endDate, 'dd/MM/yyyy') : 'Sem data fim'}</div>
        <div className="text-muted-foreground">{format(startDate, 'dd/MM/yyyy')}</div>
        <div className="text-right text-foreground font-semibold">R$ {contract.valor_diario?.toFixed(2).replace('.', ',')} / dia</div>
        <div className="col-span-2 flex justify-between items-center mt-2">
          <span className="text-muted-foreground">Duração:</span>
          <span className="font-medium text-foreground">{durationDays} dias</span>
        </div>
        <div className="col-span-2 flex justify-between items-center border-t pt-2 mt-2">
          <span className="text-muted-foreground">Total:</span>
          <span className="text-lg font-bold text-brand-green">R$ {contract.valor_total?.toFixed(2).replace('.', ',')}</span>
        </div>
        <div className="col-span-2 flex items-center gap-1 text-muted-foreground">
          <FileText className="h-4 w-4" />
          <span className="text-xs">Projeto: {projetoDisplayName}</span>
        </div>
        <div className="col-span-2 flex items-center gap-1 text-muted-foreground">
          <FileText className="h-4 w-4" />
          <span className="text-xs">Operador: {operadorDisplayName}</span>
        </div>
        {contract.observacoes && (
          <div className="col-span-2 flex items-center gap-1 text-muted-foreground">
            <FileText className="h-4 w-4" />
            <span className="text-xs">Observações: {contract.observacoes}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const Alugueis = () => {
  const { data: rentalContracts, isLoading: isLoadingRentalContracts, isError: isErrorRentalContracts } = useQuery({
    queryKey: ['alocacoes_maquina'],
    queryFn: getAlocacoesMaquina,
  });

  const { data: maquinas, isLoading: isLoadingMaquinas, isError: isErrorMaquinas } = useQuery({
    queryKey: ['maquinas'],
    queryFn: getMaquinas,
  });

  const { data: operadores, isLoading: isLoadingOperadores, isError: isErrorOperadores } = useQuery({
    queryKey: ['operadores'],
    queryFn: getOperadores,
  });

  const { data: projetos, isLoading: isLoadingProjetos, isError: isErrorProjetos } = useQuery({
    queryKey: ['projetos'],
    queryFn: getProjetos,
  });

  const totalRevenue = rentalContracts?.reduce((sum, contract) => sum + (contract.valor_total || 0), 0) || 0;
  // TODO: Implementar gastos e resultado líquido se houver dados de custos de aluguel

  const handleExport = (format: string) => {
    console.log(`Exportando contratos de aluguel no formato: ${format}`);
    showSuccess(`Contratos de aluguel exportados como ${format} (simulado)!`);
  };

  if (isLoadingRentalContracts || isLoadingMaquinas || isLoadingOperadores || isLoadingProjetos) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-4 bg-card rounded-lg shadow-sm">
        <Loader2 className="h-16 w-16 text-primary animate-spin mb-4" />
        <p className="text-lg text-muted-foreground">Carregando contratos de aluguel e dados relacionados...</p>
      </div>
    );
  }

  if (isErrorRentalContracts || isErrorMaquinas || isErrorOperadores || isErrorProjetos || !maquinas || !operadores || !projetos) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-4 bg-card rounded-lg shadow-sm">
        <p className="text-lg text-destructive">Erro ao carregar dados de aluguéis ou dados relacionados.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Controle de Aluguéis</h1>
          <p className="text-sm text-muted-foreground">Gerencie contratos de locação de máquinas</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="w-full sm:w-auto">
                <Download className="mr-2 h-4 w-4" />
                Exportar
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => handleExport('XLS')}>
                Exportar XLS
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleExport('PDF')}>
                Exportar PDF
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleExport('CSV')}>
                Exportar CSV
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto">
            <Link to="/alugueis/novo">
              <PlusCircle className="mr-2 h-4 w-4" />
              Novo Contrato
            </Link>
          </Button>
        </div>
      </div>

      {/* KPIs Section */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Contratos Ativos"
          value={(rentalContracts?.filter(c => c.status === 'ativa').length || 0).toString()}
          description=""
          icon={FileText}
          iconBgClass="bg-brand-blue/20"
          iconColorClass="text-brand-blue"
        />
        <KpiCard
          title="Receita Total"
          value={`R$ ${totalRevenue.toFixed(2).replace('.', ',')}`}
          description=""
          icon={TrendingUp}
          iconBgClass="bg-brand-green/20"
          iconColorClass="text-brand-green"
        />
        <KpiCard
          title="Gastos Total"
          value="R$ 0,00" // Placeholder
          description=""
          icon={TrendingDown}
          iconBgClass="bg-destructive/20"
          iconColorClass="text-destructive"
        />
        <KpiCard
          title="Resultado Líquido"
          value={`R$ ${totalRevenue.toFixed(2).replace('.', ',')}`} // Placeholder
          description=""
          icon={DollarSign}
          iconBgClass="bg-brand-green/20"
          iconColorClass="text-brand-green"
        />
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Buscar por máquina, cliente/fornecedor ou projeto..."
            className="w-full rounded-lg bg-card pl-8"
          />
        </div>
        {/* Placeholder for filter dropdowns */}
        <Button variant="outline" className="whitespace-nowrap w-full sm:w-auto">Todos os Tipos</Button>
        <Button variant="outline" className="whitespace-nowrap w-full sm:w-auto">Todos Status</Button>
        <Button variant="outline" className="whitespace-nowrap w-full sm:w-auto">Todas as Máquinas</Button>
      </div>

      {/* Rental Contracts List */}
      {rentalContracts && rentalContracts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {rentalContracts.map((contract) => (
            <RentalCard
              key={contract.id}
              contract={contract}
              maquinas={maquinas}
              operadores={operadores}
              projetos={projetos}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-[300px] bg-card rounded-lg shadow-sm">
          <FileText className="h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold text-foreground mb-2">Nenhum contrato de aluguel registrado</h2>
          <p className="text-sm text-muted-foreground">Comece registrando o primeiro contrato de aluguel</p>
        </div>
      )}
    </div>
  );
};

export default Alugueis;