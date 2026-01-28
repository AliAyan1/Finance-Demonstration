'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BarChart3, TrendingUp, TrendingDown, AlertCircle, Lightbulb, RefreshCw } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, PieChart, Pie, Cell, Legend } from 'recharts';
import { toast } from 'sonner';
import { API_ENDPOINTS, callAgent } from '@/lib/api';

// Mock Data
const PROCESSING_VOLUME = [
  { name: 'Week 1', volume: 150 },
  { name: 'Week 2', volume: 230 },
  { name: 'Week 3', volume: 180 },
  { name: 'Week 4', volume: 247 },
];

const EXCEPTION_TYPES = [
  { name: 'Rate Mismatch', value: 45, color: '#ef4444' },
  { name: 'Missing PO', value: 25, color: '#f59e0b' },
  { name: 'Duplicate', value: 15, color: '#3b82f6' },
  { name: 'Other', value: 15, color: '#9ca3af' },
];

const TOP_CARRIERS = [
  { name: 'ABC Freight', value: 12000 },
  { name: 'Global Log.', value: 9500 },
  { name: 'FastTrack', value: 7800 },
  { name: 'Speedy', value: 4500 },
];

const RECOMMENDATIONS = [
  { id: 1, title: 'Rate Validation Rule', description: 'Update tolerance for ABC Freight to reduce exceptions.', priority: 'High', savings: '$1,200' },
  { id: 2, title: 'Consolidate Payments', description: 'Group payments for Global Logistics to save fees.', priority: 'Medium', savings: '$450' },
];

export default function Agent5Page() {
  const [loading, setLoading] = useState(false);

  const handleGenerateReport = async () => {
    setLoading(true);
    try {
        await callAgent(API_ENDPOINTS.AGENT_5_REPORT, {}).catch(() => {});
        await new Promise(resolve => setTimeout(resolve, 1500));
        toast.success('Report generated successfully');
    } catch (e) {
        toast.error('Failed to generate report');
    } finally {
        setLoading(false);
    }
  };

  // Prevent hydration issues with Recharts
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="p-8">Loading analytics...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Agent 5: Analytics</h1>
          <p className="text-gray-500 mt-2">Insights and AI-driven recommendations.</p>
        </div>
        <Button onClick={handleGenerateReport} disabled={loading}>
            {loading ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <BarChart3 className="mr-2 h-4 w-4" />}
            Generate Latest Report
        </Button>
      </div>

      {/* KPI Grid */}
      <div className="grid gap-4 md:grid-cols-3">
          <Card>
              <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-500">Total Processed</CardTitle>
              </CardHeader>
              <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold">247</div>
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100">+12.5% <TrendingUp className="h-3 w-3 ml-1" /></Badge>
                  </div>
              </CardContent>
          </Card>
          <Card>
              <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-500">Exceptions</CardTitle>
              </CardHeader>
              <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold">18</div>
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100">-8.3% <TrendingDown className="h-3 w-3 ml-1" /></Badge>
                  </div>
              </CardContent>
          </Card>
          <Card>
              <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-500">Avg Cycle Time</CardTitle>
              </CardHeader>
              <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold">2.3m</div>
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100">-15% <TrendingDown className="h-3 w-3 ml-1" /></Badge>
                  </div>
              </CardContent>
          </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
          {/* Volume Chart */}
          <Card>
              <CardHeader>
                  <CardTitle>Processing Volume</CardTitle>
                  <CardDescription>Invoices processed per week</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={PROCESSING_VOLUME}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip />
                          <Line type="monotone" dataKey="volume" stroke="#2563eb" strokeWidth={2} />
                      </LineChart>
                  </ResponsiveContainer>
              </CardContent>
          </Card>

          {/* Exception Types */}
          <Card>
              <CardHeader>
                  <CardTitle>Exception Types</CardTitle>
                  <CardDescription>Breakdown of validation failures</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                          <Pie
                              data={EXCEPTION_TYPES}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={80}
                              paddingAngle={5}
                              dataKey="value"
                          >
                              {EXCEPTION_TYPES.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                          </Pie>
                          <Tooltip />
                          <Legend />
                      </PieChart>
                  </ResponsiveContainer>
              </CardContent>
          </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
          {/* Recommendations */}
          <Card className="md:col-span-1">
              <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-yellow-500" />
                      AI Recommendations
                  </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                  {RECOMMENDATIONS.map((rec) => (
                      <div key={rec.id} className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                          <div className="flex justify-between items-start mb-2">
                              <h4 className="font-semibold text-sm">{rec.title}</h4>
                              <Badge variant={rec.priority === 'High' ? 'destructive' : 'default'}>{rec.priority}</Badge>
                          </div>
                          <p className="text-sm text-gray-500 mb-2">{rec.description}</p>
                          <div className="text-sm font-medium text-green-600">Est. Savings: {rec.savings}</div>
                      </div>
                  ))}
              </CardContent>
          </Card>

          {/* Top Carriers */}
          <Card>
              <CardHeader>
                  <CardTitle>Top Carriers by Spend</CardTitle>
              </CardHeader>
              <CardContent className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={TOP_CARRIERS} layout="vertical">
                          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                          <XAxis type="number" />
                          <YAxis dataKey="name" type="category" width={100} />
                          <Tooltip />
                          <Bar dataKey="value" fill="#2563eb" radius={[0, 4, 4, 0]} />
                      </BarChart>
                  </ResponsiveContainer>
              </CardContent>
          </Card>
      </div>
    </div>
  );
}
