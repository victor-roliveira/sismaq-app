import React from 'react';
import SidebarContent from './SidebarContent'; // Import the new component

interface SidebarProps {
  isMobile: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isMobile }) => {
  // Para mobile, o Sheet é gerenciado no Layout.tsx, então este componente não renderiza nada.
  if (isMobile) {
    return null;
  }

  return (
    <div className="hidden border-r border-sidebar-border bg-sidebar-background md:flex flex-col w-64 min-h-screen">
      <SidebarContent />
    </div>
  );
};

export default Sidebar;