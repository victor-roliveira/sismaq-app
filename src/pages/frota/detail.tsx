import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getMaquina } from '@/integrations/supabase/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Edit, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

const FrotaDetail = () => {
  const { id } = useParams<{ id: string }>();

  const { data: maquina, isLoading, isError } = useQuery({
    queryKey: ['maquinas', id],
    queryFn: () => getMaquina(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-4 bg-card rounded-lg shadow-sm">
        <Loader2 className="h-16 w-16 text-primary animate-spin mb-4" />
        <p className="text-lg text-muted-foreground">Carregando detalhes da máquina...</p>
      </div>
    );
  }

  if (isError || !maquina) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-4 bg-card rounded-lg shadow-sm">
        <p className="text-lg text-destructive">Erro ao carregar máquina ou máquina não encontrada.</p>
        <Button asChild variant="outline" className="mt-4">
          <Link to="/frota">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar para a lista
          </Link>
        </Button>
      </div>
    );
  }

  let statusColorClass = '';
  switch (maquina.status) {
    case 'ativa':
      statusColorClass = 'bg-brand-green/20 text-brand-green';
      break;
    case 'em manutenção':
      statusColorClass = 'bg-brand-amber/20 text-brand-amber';
      break;
    case 'parada':
      statusColorClass = 'bg-destructive/20 text-destructive';
      break;
    case 'alugada':
      statusColorClass = 'bg-brand-blue/20 text-brand-blue';
      break;
    default:
      statusColorClass = 'bg-muted text-muted-foreground';
      break;
  }

  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button asChild variant="outline" size="icon">
            <Link to="/frota">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <h1 className="text-2xl font-bold text-foreground">Detalhes da Máquina</h1>
        </div>
        <Button asChild>
          <Link to={`/frota/${maquina.id}/editar`}>
            <Edit className="mr-2 h-4 w-4" />
            Editar Máquina
          </Link>
        </Button>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-xl text-foreground">{maquina.marca} {maquina.modelo} ({maquina.numero_serie})</CardTitle>
          <CardDescription className="flex items-center gap-2">
            Tipo: {maquina.tipo_maquina}
            <Badge className={cn("ml-2", statusColorClass)}>{maquina.status}</Badge>
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          {maquina.foto_url && (
            <div className="col-span-full md:col-span-1 flex justify-center md:justify-start">
              <img src={maquina.foto_url} alt="Foto da Máquina" className="h-48 w-auto object-cover rounded-md shadow-md" />
            </div>
          )}
          <div className={cn("grid grid-cols-1 gap-4", maquina.foto_url ? "md:col-span-1" : "md:col-span-2")}>
            <div>
              <p className="text-muted-foreground">Número de Série:</p>
              <p className="font-medium text-foreground">{maquina.numero_serie}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Marca:</p>
              <p className="font-medium text-foreground">{maquina.marca}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Modelo:</p>
              <p className="font-medium text-foreground">{maquina.modelo}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Ano:</p>
              <p className="font-medium text-foreground">{maquina.ano}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Horímetro:</p>
              <p className="font-medium text-foreground">{maquina.horimetro} horas</p>
            </div>
          </div>
          <div className="col-span-full">
            <p className="text-muted-foreground">Criado em:</p>
            <p className="font-medium text-foreground">{new Date(maquina.created_at!).toLocaleString()}</p>
          </div>
          <div className="col-span-full">
            <p className="text-muted-foreground">Última atualização:</p>
            <p className="font-medium text-foreground">{new Date(maquina.updated_at!).toLocaleString()}</p>
          </div>
        </CardContent>
      </Card>

      {/* Seções futuras para histórico de abastecimento, manutenção, etc. */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">Histórico de Abastecimento</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Nenhum registro de abastecimento para esta máquina ainda.</p>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg text-foreground">Histórico de Manutenção</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Nenhum registro de manutenção para esta máquina ainda.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default FrotaDetail;