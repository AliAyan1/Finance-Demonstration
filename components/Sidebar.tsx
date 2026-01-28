'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { FileText, CheckSquare, BarChart3, DollarSign, PieChart, Home } from 'lucide-react';

const agents = [
   {id: 0, icon: Home, name: 'Home', path: '/'},
   {id: 1, icon: FileText, name: 'Invoice Extraction', path: '/agent1'},
   {id: 2, icon: CheckSquare, name: 'Validation', path: '/agent2'},
   {id: 3, icon: BarChart3, name: 'Posting', path: '/agent3'},
   {id: 4, icon: DollarSign, name: 'Payment Follow-Up', path: '/agent4'},
   {id: 5, icon: PieChart, name: 'Analytics', path: '/agent5'}
];

export function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <div className={cn("flex flex-col h-full bg-white border-r border-gray-200", className)}>
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-xl font-bold text-blue-600">FinanceAuto</h1>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {agents.map((agent) => {
          const Icon = agent.icon;
          const isActive = pathname === agent.path;
          return (
            <Link
              key={agent.id}
              href={agent.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <Icon className="w-5 h-5" />
              {agent.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
