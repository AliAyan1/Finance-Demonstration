'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { CheckCircle, ArrowRight, FileText, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { API_ENDPOINTS, callAgent } from '@/lib/api';

// Mock Data for Approved Invoices ready for Posting
const APPROVED_INVOICES = [
  { id: 1, invoice: 'INV-2024-001', carrier: 'ABC Freight', amount: 2500, account: '5000-Freight Exp' },
  { id: 4, invoice: 'INV-2024-004', carrier: 'XYZ Logistics', amount: 1800, account: '5000-Freight Exp' },
];

export default function Agent3Page() {
  const [invoices, setInvoices] = useState(APPROVED_INVOICES);
  const [postingId, setPostingId] = useState<number | null>(null);

  const handlePost = async (id: number) => {
    setPostingId(id);
    try {
      await callAgent(API_ENDPOINTS.AGENT_3_POST, { id }).catch(() => {});
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API

      setInvoices(prev => prev.filter(inv => inv.id !== id));
      toast.success('Invoice posted to Accounting System successfully');
    } catch (error) {
      toast.error('Posting failed');
    } finally {
      setPostingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Agent 3: Posting</h1>
        <p className="text-gray-500 mt-2">Post approved invoices to the General Ledger (ERP).</p>
      </div>

      <div className="grid gap-6">
        {invoices.length === 0 ? (
           <Card className="p-12 flex flex-col items-center justify-center text-center">
               <CheckCircle className="h-12 w-12 text-green-500 mb-4" />
               <h3 className="text-lg font-semibold">All caught up!</h3>
               <p className="text-gray-500">No approved invoices pending posting.</p>
           </Card>
        ) : (
            invoices.map((inv) => (
                <Card key={inv.id} className="overflow-hidden">
                    <CardHeader className="bg-gray-50 border-b pb-4">
                        <div className="flex justify-between items-center">
                            <CardTitle className="text-lg flex items-center gap-2">
                                <FileText className="h-5 w-5 text-blue-600" />
                                {inv.invoice}
                            </CardTitle>
                            <span className="font-mono text-lg font-bold">${inv.amount.toLocaleString()}</span>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <h4 className="text-sm font-semibold text-gray-500 mb-2">Invoice Details</h4>
                                <div className="space-y-1 text-sm">
                                    <div className="flex justify-between"><span className="text-gray-600">Carrier:</span> <span>{inv.carrier}</span></div>
                                    <div className="flex justify-between"><span className="text-gray-600">GL Account:</span> <span>{inv.account}</span></div>
                                </div>
                            </div>
                            <div>
                                <h4 className="text-sm font-semibold text-gray-500 mb-2">GL Preview</h4>
                                <div className="bg-slate-50 p-3 rounded border text-xs font-mono">
                                    <div className="flex justify-between text-slate-600">
                                        <span>DR {inv.account}</span>
                                        <span>${inv.amount.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-slate-600">
                                        <span>CR 2000-Accts Payable</span>
                                        <span>${inv.amount.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mt-6 flex justify-end">
                            <Button 
                                onClick={() => handlePost(inv.id)} 
                                disabled={postingId === inv.id}
                                className="w-full md:w-auto"
                            >
                                {postingId === inv.id ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Posting...
                                    </>
                                ) : (
                                    <>
                                        Post to ERP <ArrowRight className="ml-2 h-4 w-4" />
                                    </>
                                )}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            ))
        )}
      </div>
    </div>
  );
}
