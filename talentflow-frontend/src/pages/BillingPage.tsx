import { useState } from 'react';
import { Card, CardContent, Button, Badge } from '../components/ui';
import { mockPlans, mockCompanies } from '../utils/mocks';
import { Check, CreditCard, FileText, Download } from 'lucide-react';

export function BillingPage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const company = mockCompanies[0];

  const invoices = [
    { id: 'INV-001', date: 'Jun 1, 2026', amount: 49, status: 'paid' },
    { id: 'INV-002', date: 'May 1, 2026', amount: 49, status: 'paid' },
    { id: 'INV-003', date: 'Apr 1, 2026', amount: 49, status: 'paid' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-xl font-bold">Billing</h2>
        <p className="text-sm text-slate-400">Manage your subscription and payment methods.</p>
      </div>

      {/* Current Plan */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <h3 className="font-semibold">Current Plan: Pro</h3>
                <p className="text-sm text-slate-400">$49/month · Renews on July 1, 2026</p>
              </div>
            </div>
            <Badge variant="success">Active</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Plans */}
      <div>
        <h3 className="font-semibold mb-4">Available Plans</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mockPlans.map((plan) => {
            const isCurrent = company.plan === plan.name.toLowerCase();
            return (
              <Card key={plan.id} className={isCurrent ? 'border-indigo-500' : ''}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold">{plan.name}</h4>
                    {isCurrent && <Badge variant="success">Current</Badge>}
                  </div>
                  <div className="mb-4">
                    <span className="text-3xl font-bold">${plan.price}</span>
                    <span className="text-slate-400">/month</span>
                  </div>
                  <ul className="space-y-2 mb-6">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant={isCurrent ? 'secondary' : 'default'}
                    className="w-full"
                    disabled={isCurrent}
                    onClick={() => setSelectedPlan(plan.id)}
                  >
                    {isCurrent ? 'Current Plan' : 'Upgrade'}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Payment Method */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Payment Method</h3>
              <p className="text-sm text-slate-400 mt-1">
                Visa ending in 4242 · Expires 12/2028
              </p>
            </div>
            <Button variant="secondary" size="sm">
              Update
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Invoices */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Invoice History</h3>
          </div>
          <div className="space-y-2">
            {invoices.map((inv) => (
              <div
                key={inv.id}
                className="flex items-center justify-between p-3 rounded-lg bg-[#1e1e2a] border border-[#2d2d3f]"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-slate-400" />
                  <div>
                    <p className="text-sm font-medium">{inv.id}</p>
                    <p className="text-xs text-slate-500">{inv.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium">${inv.amount}.00</span>
                  <Badge variant="success">{inv.status}</Badge>
                  <Button variant="ghost" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
