'use client';
import { Sidebar } from './Sidebar';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#f9fafb]">
      {/* Desktop Sidebar */}
      <div className="hidden md:block w-[250px] flex-shrink-0">
        <Sidebar />
      </div>

      {/* Mobile Header & Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="md:hidden flex items-center p-4 bg-white border-b border-gray-200">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-[250px]">
              <span className="sr-only">
                <SheetTitle>Navigation Menu</SheetTitle>
              </span>
              <Sidebar />
            </SheetContent>
          </Sheet>
          <h1 className="ml-4 text-lg font-bold text-blue-600">FinanceAuto</h1>
        </header>

        <main className="flex-1 overflow-auto p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
