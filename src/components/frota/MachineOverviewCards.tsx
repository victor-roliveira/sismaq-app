import React from 'react';
import KpiCard from '@/components/dashboard/KpiCard';
import { Truck, Wrench, CalendarCheck, Package } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { getMachineCountByStatus, getMachinesWithScheduledMaintenanceCount } from '@/integrations/supabase/api';
import { StatusMaquina } from '@/types';

const MachineOverviewCards: React.FC = () => {
  const { data: activeMachines, isLoading: isLoadingActive } = useQuery({
    queryKey: ['machineCount', 'ativa'],
    queryFn: () => getMachineCountByStatus('ativa' as StatusMaquina),
  });

  const { data: rentedMachines, isLoading: isLoadingRented } = useQuery({
    queryKey: ['machineCount', 'alugada'],
    queryFn: () => getMachineCountByStatus('alugada' as StatusMaquina),
  });

  const { data: inMaintenanceMachines, isLoading: isLoadingInMaintenance } = useQuery({
    queryKey: ['machineCount', 'em manutenção'],
    queryFn: () => getMachineCountByStatus('em manutenção' as StatusMaquina),
  });

  const { data: scheduledMaintenanceMachines, isLoading: isLoadingScheduledMaintenance } = useQuery({
    queryKey: ['machinesWithScheduledMaintenance'],
    queryFn: getMachinesWithScheduledMaintenanceCount,
  });

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <KpiCard
        title="Máquinas Ativas"
        value={isLoadingActive ? "..." : (activeMachines ?? 0).toString()}
        description="Em operação"
        icon={Truck}
        iconBgClass="bg-brand-green/20"
        iconColorClass="text-brand-green"
      />
      <KpiCard
        title="Máquinas Alugadas"
        value={isLoadingRented ? "..." : (rentedMachines ?? 0).toString()}
        description="Atualmente alugadas"
        icon={Package}
        iconBgClass="bg-brand-blue/20"
        iconColorClass="text-brand-blue"
      />
      <KpiCard
        title="Em Manutenção"
        value={isLoadingInMaintenance ? "..." : (inMaintenanceMachines ?? 0).toString()}
        description="Atualmente em reparo"
        icon={Wrench}
        iconBgClass="bg-brand-amber/20"
        iconColorClass="text-brand-amber"
      />
      <KpiCard
        title="Manutenção Agendada"
        value={isLoadingScheduledMaintenance ? "..." : (scheduledMaintenanceMachines ?? 0).toString()}
        description="Máquinas com manutenção futura"
        icon={CalendarCheck}
        iconBgClass="bg-primary/20"
        iconColorClass="text-primary"
      />
    </div>
  );
};

export default MachineOverviewCards;