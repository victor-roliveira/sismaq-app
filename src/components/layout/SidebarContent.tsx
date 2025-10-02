import React from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Truck,
  Wrench,
  Fuel,
  CalendarCheck,
  BarChart3,
  Settings,
} from 'lucide-react';
import SidebarQuickStatus from './SidebarQuickStatus';
import PlansAndBillingButton from './PlansAndBillingButton';
import SidebarUserProfile from './SidebarUserProfile';

interface SidebarContentProps {
  onLinkClick?: () => void;
}

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { name: 'Máquinas', icon: Truck, path: '/frota' },
  { name: 'Manutenções', icon: Wrench, path: '/manutencao' },
  { name: 'Abastecimento', icon: Fuel, path: '/abastecimento' },
  { name: 'Aluguéis', icon: CalendarCheck, path: '/alugueis' },
  { name: 'Relatórios', icon: BarChart3, path: '/relatorios' },
  { name: 'Configurações', icon: Settings, path: '/configuracoes' },
];

const SidebarContent: React.FC<SidebarContentProps> = ({ onLinkClick }) => (
  <div className="flex flex-col h-full bg-sidebar-background">
    <div className="flex h-16 items-center border-b border-sidebar-border px-4 lg:h-[72px] lg:px-6">
      <a href="/" className="flex items-center gap-2 font-semibold text-sidebar-primary">
        <Truck className="h-7 w-7 text-primary" />
        <div className="flex flex-col">
          <span className="text-lg font-bold text-foreground">MachinePro</span>
          <span className="text-xs text-muted-foreground">Exemplo Construção Ltda</span>
        </div>
      </a>
    </div>
    <nav className="flex flex-col space-y-1 p-4 flex-1">
      <h3 className="text-xs font-semibold text-muted-foreground uppercase mb-2 px-3">Navegação</h3>
      {navItems.map((item) => (
        <NavLink
          key={item.name}
          to={item.path}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-sidebar-foreground transition-all hover:bg-sidebar-accent hover:text-sidebar-primary',
              isActive && 'bg-sidebar-accent text-sidebar-primary',
            )
          }
          onClick={onLinkClick}
        >
          <item.icon className="h-5 w-5" />
          {item.name}
        </NavLink>
      ))}
    </nav>
    <SidebarQuickStatus />
    <PlansAndBillingButton />
    <SidebarUserProfile />
  </div>
);

export default SidebarContent;