import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, CheckSquare, BarChart3, DollarSign, PieChart, ArrowRight } from "lucide-react";
import Link from "next/link";

const kpiData = [
  { title: "Invoices Processed", value: "247", change: "+12%", icon: FileText, color: "text-blue-600" },
  { title: "Avg. Processing Time", value: "2.3 min", change: "-18%", icon: BarChart3, color: "text-indigo-600" },
  { title: "Auto-Approval Rate", value: "80.4%", change: "+5%", icon: CheckSquare, color: "text-emerald-600" },
  { title: "Est. Cost Savings", value: "$8.2K", change: "+$1.2K", icon: DollarSign, color: "text-amber-600" },
];

const actions = [
  { name: "Upload Invoice", path: "/agent1", icon: FileText, description: "Extract data from PDF/Images" },
  { name: "Validate Pending", path: "/agent2", icon: CheckSquare, description: "Review high-risk invoices" },
  { name: "Post to ERP", path: "/agent3", icon: BarChart3, description: "Sync approved records" },
  { name: "Payment Follow-Up", path: "/agent4", icon: DollarSign, description: "Manage overdue payments" },
  { name: "View Analytics", path: "/agent5", icon: PieChart, description: "System performance reports" },
];

export default function Home() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-2">Overview of your finance automation performance.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {kpi.title}
                </CardTitle>
                <Icon className={`h-4 w-4 ${kpi.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpi.value}</div>
                <p className="text-xs text-muted-foreground">
                  {kpi.change} from last month
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {actions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link key={index} href={action.path}>
                <Card className="hover:bg-gray-50 transition-colors cursor-pointer h-full">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Icon className="h-5 w-5 text-blue-600" />
                      {action.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-500 mb-4">{action.description}</p>
                    <Button variant="outline" className="w-full justify-between group">
                      Open Agent
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
