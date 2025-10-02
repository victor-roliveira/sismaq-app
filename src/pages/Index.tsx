import React from 'react';
import KpiCard from '@/components/dashboard/KpiCard.tsx';
import MachineStatusChart from '@/components/dashboard/MachineStatusChart.tsx';
import MaintenanceAlerts from '@/components/dashboard/MaintenanceAlerts.tsx';
import RecentActivity from '@/components/dashboard/RecentActivity.tsx';
import { Truck, Wrench, Fuel, DollarSign } from 'lucide-react';

const Index = () => {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
      <p className="text-sm text-muted-foreground">Visão geral das operações - segunda-feira, 22 de setembro</p>

      {/* KPIs Section */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Máquinas Ativas"
          value="0 / 0"
          description="0 total"
          icon={Truck}
          iconBgClass="bg-brand-green/20"
          iconColorClass="text-brand-green"
        />
        <KpiCard
          title="Manutenções Pendentes"
          value="0"
          description="0 este mês"
          icon={Wrench}
          iconBgClass="bg-brand-amber/20"
          iconColorClass="text-brand-amber"
        />
        <KpiCard
          title="Combustível (mês)"
          value="0L"
          description="R$ 0.00"
          icon={Fuel}
          iconBgClass="bg-destructive/20"
          iconColorClass="text-destructive"
        />
        <KpiCard
          title="Receita de Aluguéis"
          value="R$ 0,00"
          description="0 este mês"
          icon={DollarSign}
          iconBgClass="bg-brand-blue/20"
          iconColorClass="text-brand-blue"
        />
      </div>

      {/* Charts and Alerts Section */}
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-3">
        <MachineStatusChart />
        <MaintenanceAlerts />
      </div>

      {/* Recent Activity Section */}
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-3">
        <RecentActivity />
      </div>
    </div>
  );
};

export default Index;