import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  Breadcrumb as ShadcnBreadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

const Breadcrumb: React.FC = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  const getDisplayName = (pathSegment: string) => {
    // Simple mapping for common segments, can be expanded
    switch (pathSegment) {
      case 'frota': return 'Frota';
      case 'nova': return 'Nova Máquina';
      case 'editar': return 'Editar Máquina';
      case 'operadores': return 'Operadores';
      case 'manutencao': return 'Manutenção';
      case 'ordens-servico': return 'Ordens de Serviço';
      case 'estoque': return 'Estoque';
      case 'projetos': return 'Projetos';
      case 'relatorios': return 'Relatórios';
      case 'configuracoes': return 'Configurações';
      default: return pathSegment.charAt(0).toUpperCase() + pathSegment.slice(1).replace(/-/g, ' ');
    }
  };

  return (
    <ShadcnBreadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link to="/">Dashboard</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        {pathnames.map((value, index) => {
          const to = `/${pathnames.slice(0, index + 1).join('/')}`;
          const isLast = index === pathnames.length - 1;
          const displayName = getDisplayName(value);

          // Special handling for dynamic IDs in breadcrumbs
          if (value.match(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)) {
            // This is likely an ID, we might want to fetch its name or just display "Detalhes"
            // For now, we'll display a generic "Detalhes" or "Editar" if it's the last segment
            const parentSegment = pathnames[index - 1];
            if (parentSegment === 'frota' && isLast) {
              return (
                <React.Fragment key={to}>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>Detalhes da Máquina</BreadcrumbPage>
                  </BreadcrumbItem>
                </React.Fragment>
              );
            } else if (parentSegment === 'frota' && pathnames[index + 1] === 'editar') {
              return (
                <React.Fragment key={to}>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link to={to}>Detalhes da Máquina</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                </React.Fragment>
              );
            }
            return null; // Don't display raw IDs in breadcrumbs
          }

          return (
            <React.Fragment key={to}>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage>{displayName}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link to={to}>{displayName}</Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </ShadcnBreadcrumb>
  );
};

export default Breadcrumb;