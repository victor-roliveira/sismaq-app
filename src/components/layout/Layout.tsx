import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import SidebarContent from './SidebarContent';
import { useIsMobile } from '@/hooks/use-mobile';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const isMobile = useIsMobile();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (isMobile) {
    return (
      <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
        <div className="flex min-h-screen w-full">
          <div className="flex flex-col flex-1">
            <Header
              isMobile={true}
              mobileSidebarTrigger={
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden">
                    <span>
                      <Menu className="h-5 w-5" />
                      <span className="sr-only">Toggle Sidebar</span>
                    </span>
                  </Button>
                </SheetTrigger>
              }
            />
            <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 overflow-auto">
              {children}
            </main>
          </div>
          <SheetContent side="left" className="flex flex-col w-64 p-0 bg-sidebar-background">
            <SidebarContent onLinkClick={() => setIsSidebarOpen(false)} />
          </SheetContent>
        </div>
      </Sheet>
    );
  }

  return (
    <div className="flex min-h-screen w-full">
      <Sidebar isMobile={false} />
      <div className="flex flex-col flex-1">
        <Header isMobile={false} />
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;