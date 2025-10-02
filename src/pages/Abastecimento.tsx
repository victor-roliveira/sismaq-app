import React from 'react';
import { PlusCircle, Fuel, Download, Search, CalendarDays, Truck, DollarSign, Gauge } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getAbastecimentos, getMaquinas } from '@/integrations/supabase/api'; // Importar getMaquinas
import { Loader2 } from 'lucide-react';
import type { Abastecimento, Maquina } from '@/types'; // Corrigido para import type e adicionado Maquina
import { format } from 'date-fns';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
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

interface AbastecimentoCardProps {
  abastecimento: Abastecimento;
  maquinas: Maquina[]; // Adicionado prop para máquinas
}

const AbastecimentoCard: React.FC<AbastecimentoCardProps> = ({ abastecimento, maquinas }) => {
  const relatedMachine = maquinas.find(m => m.id === abastecimento.maquina_id);
  const machineDisplayName = relatedMachine ? `${relatedMachine.marca} ${relatedMachine.modelo} (${relatedMachine.numero_serie})` : `Máquina ID: ${abastecimento.maquina_id}`;

  return (
    <Card className="p-4 shadow-sm">
      <CardTitle className="text-base font-semibold text-foreground">Abastecimento em {format(new Date(abastecimento.data), 'dd/MM/yyyy')}</CardTitle>
      <CardDescription className="text-sm text-muted-foreground mb-2">{machineDisplayName}</CardDescription>
      <div className="grid grid-cols-2 gap-y-1 text-sm">
        <p className="text-muted-foreground">Litros:</p>
        <p className="font-medium text-foreground text-right">{abastecimento.litros.toFixed(2).replace('.', ',')} L</p>
        <p className="text-muted-foreground">Preço/Litro:</p>
        <p className="font-medium text-foreground text-right">R$ {abastecimento.valor_litro.toFixed(2).replace('.', ',')}</p>
        <p className="text-muted-foreground">Total:</p>
        <p className="font-bold text-brand-green text-right">R$ {abastecimento.valor_total.toFixed(2).replace('.', ',')}</p>
        {abastecimento.posto && (
          <>
            <p className="text-muted-foreground">Local:</p>
            <p className="font-medium text-foreground text-right">{abastecimento.posto}</p>
          </>
        )}
        {abastecimento.fornecedor && (
          <>
            <p className="text-muted-foreground">Fornecedor:</p>
            <p className="font-medium text-foreground text-right">{abastecimento.fornecedor}</p>
          </>
        )}
        {abastecimento.nome_projeto && (
          <>
            <p className="text-muted-foreground">Projeto:</p>
            <p className="font-medium text-foreground text-right">{abastecimento.nome_projeto}</p>
          </>
        )}
        {abastecimento.horimetro_abastecimento !== undefined && (
          <>
            <p className="text-muted-foreground">Horímetro:</p>
            <p className="font-medium text-foreground text-right">{abastecimento.horimetro_abastecimento}h</p>
          </>
        )}
      </div>
    </Card>
  );
};

const Abastecimento = () => {
  const { data: abastecimentos, isLoading: isLoadingAbastecimentos, isError: isErrorAbastecimentos } = useQuery({
    queryKey: ['abastecimentos'],
    queryFn: getAbastecimentos,
  });

  const { data: maquinas, isLoading: isLoadingMaquinas, isError: isErrorMaquinas } = useQuery({
    queryKey: ['maquinas'],
    queryFn: getMaquinas,
  });

  const totalLitros = abastecimentos?.reduce((sum, item) => sum + item.litros, 0) || 0;
  const custoTotal = abastecimentos?.reduce((sum, item) => sum + item.valor_total, 0) || 0;
  const precoMedioLitro = totalLitros > 0 ? custoTotal / totalLitros : 0;

  const handleExport = (format: string) => {
    console.log(`Exportando abastecimentos no formato: ${format}`);
    showSuccess(`Abastecimentos exportados como ${format} (simulado)!`);
  };

  if (isLoadingAbastecimentos || isLoadingMaquinas) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-4 bg-card rounded-lg shadow-sm">
        <Loader2 className="h-16 w-16 text-primary animate-spin mb-4" />
        <p className="text-lg text-muted-foreground">Carregando abastecimentos e máquinas...</p>
      </div>
    );
  }

  if (isErrorAbastecimentos || isErrorMaquinas || !maquinas) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-4 bg-card rounded-lg shadow-sm">
        <p className="text-lg text-destructive">Erro ao carregar dados de abastecimentos ou máquinas.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Controle de Abastecimento</h1>
          <p className="text-sm text-muted-foreground">Monitore o consumo de combustível da sua frota</p>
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
          <Button asChild className="bg-brand-green text-primary-foreground hover:bg-brand-green/90 w-full sm:w-auto">
            <Link to="/abastecimento/novo">
              <span> {/* Adicionado span para encapsular o ícone e o texto */}
                <PlusCircle className="mr-2 h-4 w-4" />
                Novo Abastecimento
              </span>
            </Link>
          </Button>
        </div>
      </div>

      {/* KPIs Section */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Total de Litros"
          value={`${totalLitros.toFixed(2).replace('.', ',')}L`}
          description={`${abastecimentos?.length || 0} abastecimentos`}
          icon={Fuel}
          iconBgClass="bg-brand-blue/20"
          iconColorClass="text-brand-blue"
        />
        <KpiCard
          title="Custo Total"
          value={`R$ ${custoTotal.toFixed(2).replace('.', ',')}`}
          description={`${abastecimentos?.length || 0} abastecimentos`}
          icon={DollarSign}
          iconBgClass="bg-brand-green/20"
          iconColorClass="text-brand-green"
        />
        <KpiCard
          title="Preço Médio/L"
          value={`R$ ${precoMedioLitro.toFixed(2).replace('.', ',')}`}
          description={`${abastecimentos?.length || 0} abastecimentos`}
          icon={DollarSign}
          iconBgClass="bg-brand-amber/20"
          iconColorClass="text-brand-amber"
        />
        <KpiCard
          title="Eficiência Média"
          value="N/A" // TODO: Implementar cálculo de eficiência
          description={`${abastecimentos?.length || 0} abastecimentos`}
          icon={Gauge}
          iconBgClass="bg-primary/20"
          iconColorClass="text-primary"
        />
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Buscar por máquina, local ou projeto..."
            className="w-full rounded-lg bg-card pl-8"
          />
        </div>
        {/* Placeholder for filter dropdowns */}
        <Button variant="outline" className="whitespace-nowrap w-full sm:w-auto">Todas as Máquinas</Button>
        <Button variant="outline" className="whitespace-nowrap w-full sm:w-auto">Todo Período</Button>
      </div>

      {/* Empty State or Data List */}
      {abastecimentos && abastecimentos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {abastecimentos.map((abastecimento) => (
            <AbastecimentoCard key={abastecimento.id} abastecimento={abastecimento} maquinas={maquinas} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-[300px] bg-card rounded-lg shadow-sm">
          <Fuel className="h-16 w-16 text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold text-foreground mb-2">Nenhum abastecimento registrado</h2>
          <p className="text-sm text-muted-foreground">Comece registrando o primeiro abastecimento</p>
        </div>
      )}
    </div>
  );
};

export default Abastecimento;