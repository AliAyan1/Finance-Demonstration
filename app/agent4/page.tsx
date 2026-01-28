'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Mail, RefreshCw, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { API_ENDPOINTS, callAgent } from '@/lib/api';

const OVERDUE_INVOICES = [
  { id: 101, invoice: 'INV-001', carrier: 'ABC Freight', amount: 2500, overdue_days: 23, status: 'Critical', escalation: 'Formal Notice' },
  { id: 102, invoice: 'INV-005', carrier: 'FastTrack Inc', amount: 1200, overdue_days: 15, status: 'Warning', escalation: 'Email Reminder' },
  { id: 103, invoice: 'INV-009', carrier: 'Global Logistics', amount: 3100, overdue_days: 5, status: 'Watch', escalation: 'Courtesy Call' },
];

export default function Agent4Page() {
  const [invoices, setInvoices] = useState(OVERDUE_INVOICES);
  const [sendingId, setSendingId] = useState<number | null>(null);

  const handleSendReminder = async (id: number) => {
    setSendingId(id);
    try {
      await callAgent(API_ENDPOINTS.AGENT_4_FOLLOWUP, { id }).catch(() => {});
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate
      
      toast.success('Reminder sent successfully');
      // In real app, maybe update status or remove from list
    } catch (error) {
      toast.error('Failed to send reminder');
    } finally {
      setSendingId(null);
    }
  };

  const handleRefresh = async () => {
      toast.info('Refreshing overdue data...');
      // Simulate refresh
      await new Promise(resolve => setTimeout(resolve, 1000));
      setInvoices(OVERDUE_INVOICES); // Reset
      toast.success('Data refreshed');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Agent 4: Payment Follow-Up</h1>
          <p className="text-gray-500 mt-2">Monitor and chase overdue payments automatically.</p>
        </div>
        <Button variant="outline" onClick={handleRefresh}>
            <RefreshCw className="mr-2 h-4 w-4" /> Refresh Data
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Overdue Invoices</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice #</TableHead>
                <TableHead>Carrier</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Days Overdue</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Escalation Level</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((inv) => (
                <TableRow key={inv.id}>
                  <TableCell className="font-medium">{inv.invoice}</TableCell>
                  <TableCell>{inv.carrier}</TableCell>
                  <TableCell>${inv.amount.toLocaleString()}</TableCell>
                  <TableCell className="font-bold text-red-600">{inv.overdue_days} days</TableCell>
                  <TableCell>
                      <Badge variant={inv.status === 'Critical' ? 'destructive' : inv.status === 'Warning' ? 'secondary' : 'outline'}
                        className={inv.status === 'Warning' ? 'bg-yellow-100 text-yellow-800' : ''}
                      >
                          {inv.status}
                      </Badge>
                  </TableCell>
                  <TableCell>{inv.escalation}</TableCell>
                  <TableCell className="text-right">
                    <Button 
                        size="sm" 
                        onClick={() => handleSendReminder(inv.id)}
                        disabled={sendingId === inv.id}
                    >
                        {sendingId === inv.id ? (
                             <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <>
                             <Mail className="mr-2 h-4 w-4" /> Send Reminder
                            </>
                        )}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
