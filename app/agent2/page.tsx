'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, XCircle, AlertTriangle, ArrowRight, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { API_ENDPOINTS, callAgent } from '@/lib/api';
import { useRouter } from 'next/navigation';

// Mock Data
const MOCK_INVOICES = [
  { id: 1, invoice: 'INV-2024-001', carrier: 'ABC Freight', amount: 2500, risk: 'Low', score: 98, checks: 12, failed: 0 },
  { id: 2, invoice: 'INV-2024-002', carrier: 'Global Logistics', amount: 4300, risk: 'Medium', score: 85, checks: 12, failed: 1 },
  { id: 3, invoice: 'INV-2024-003', carrier: 'FastTrack Inc', amount: 1200, risk: 'High', score: 65, checks: 12, failed: 3 },
];

export default function Agent2Page() {
  const [invoices, setInvoices] = useState(MOCK_INVOICES);
  const [processingId, setProcessingId] = useState<number | null>(null);
  const router = useRouter();

  const handleAction = async (id: number, action: 'approve' | 'reject') => {
    setProcessingId(id);
    try {
      // Mock API call
      await callAgent(API_ENDPOINTS.AGENT_2_VALIDATE, { id, action }).catch(() => {});
      
      // Simulate delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setInvoices(prev => prev.filter(inv => inv.id !== id));
      toast.success(`Invoice ${action === 'approve' ? 'Approved' : 'Rejected'}`);
      
      if (action === 'approve') {
          // Optional: redirect to Agent 3 if needed, or just show success
      }
    } catch (error) {
      toast.error('Action failed');
    } finally {
      setProcessingId(null);
    }
  };

  const handleBulkApprove = () => {
    toast.success('Bulk approval initiated');
    // Logic for bulk approval
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Agent 2: Validation</h1>
          <p className="text-gray-500 mt-2">Review and validate extracted invoice data.</p>
        </div>
        <div className="flex gap-2">
            <Button variant="outline" onClick={() => setInvoices(MOCK_INVOICES)}>
                <RefreshCw className="mr-2 h-4 w-4" /> Reset
            </Button>
            <Button onClick={handleBulkApprove}>Bulk Approve Low Risk</Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pending Invoices</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice #</TableHead>
                <TableHead>Carrier</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Risk Score</TableHead>
                <TableHead>Validation</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.length === 0 ? (
                  <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                          No pending invoices.
                      </TableCell>
                  </TableRow>
              ) : (
                  invoices.map((inv) => (
                    <TableRow key={inv.id}>
                      <TableCell className="font-medium">{inv.invoice}</TableCell>
                      <TableCell>{inv.carrier}</TableCell>
                      <TableCell>${inv.amount.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge variant={inv.risk === 'High' ? 'destructive' : inv.risk === 'Medium' ? 'secondary' : 'default'} className={
                            inv.risk === 'Low' ? 'bg-green-100 text-green-800 hover:bg-green-200' : ''
                        }>
                          {inv.risk}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                            <span className="text-green-600">{inv.checks - inv.failed} Pass</span> / <span className="text-red-600">{inv.failed} Fail</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                            <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: `${inv.score}%` }}></div>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            onClick={() => handleAction(inv.id, 'reject')}
                            disabled={processingId === inv.id}
                          >
                            Reject
                          </Button>
                          <Button 
                            size="sm" 
                            className="bg-green-600 hover:bg-green-700"
                            onClick={() => handleAction(inv.id, 'approve')}
                            disabled={processingId === inv.id}
                          >
                            Approve
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
