import React from 'react';
import { cn } from '@/lib/utils';

interface StatusItemProps {
  label: string;
  count: number;
  colorClass: string;
}

const StatusItem: React.FC<StatusItemProps> = ({ label, count, colorClass }) => (
  <div className="flex items-center justify-between py-1 px-3">
    <div className="flex items-center gap-2">
      <span className={cn("h-2.5 w-2.5 rounded-full", colorClass)} />
      <span className="text-sm text-sidebar-foreground">{label}</span>
    </div>
    <span className={cn("text-sm font-medium px-2 py-0.5 rounded-full", colorClass === "bg-brand-green" ? "bg-brand-green/20 text-brand-green" : colorClass === "bg-brand-amber" ? "bg-brand-amber/20 text-brand-amber" : "bg-destructive/20 text-destructive")}>{count}</span>
  </div>
);

const SidebarQuickStatus: React.FC = () => {
  // Mock data for quick status
  const machineStatus = {
    active: 0,
    inMaintenance: 0,
    stopped: 0,
  };

  return (
    <div className="mt-4 p-4 border-t border-sidebar-border">
      <h3 className="text-xs font-semibold text-muted-foreground uppercase mb-2 px-3">Status Rápido</h3>
      <StatusItem label="Máquinas Ativas" count={machineStatus.active} colorClass="bg-brand-green" />
      <StatusItem label="Em Manutenção" count={machineStatus.inMaintenance} colorClass="bg-brand-amber" />
      <StatusItem label="Paradas" count={machineStatus.stopped} colorClass="bg-destructive" />
    </div>
  );
};

export default SidebarQuickStatus;