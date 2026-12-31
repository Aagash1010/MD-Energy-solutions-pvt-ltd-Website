"use client";

import { useState } from "react";
import { z } from "zod";
import { CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const quoteSchema = z.object({
  fullName: z.string().min(2, "Please enter your name"),
  phone: z.string().min(9, "Please enter a valid phone number"),
  whatsapp: z.string().optional(),
  email: z.string().email("Please enter a valid email address"),
  address: z.string().min(5, "Please enter your property address"),
  propertyType: z.enum(["RESIDENTIAL", "COMMERCIAL", "INDUSTRIAL"]),
  monthlyKwh: z.coerce.number().min(0, "Must be 0 or greater"),
  systemType: z.enum(["ON_GRID", "OFF_GRID", "HYBRID", "UNSURE"]),
  notes: z.string().optional(),
});

type QuoteData = z.infer<typeof quoteSchema>;

export function QuoteWizard() {
  const [step, setStep] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const [form, setForm] = useState<QuoteData>({
    fullName: "",
    phone: "",
    whatsapp: "",
    email: "",
    address: "",
    propertyType: "RESIDENTIAL",
    monthlyKwh: 350,
    systemType: "ON_GRID",
    notes: "",
  });

  function update<K extends keyof QuoteData>(key: K, value: QuoteData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError(null);
  }

  function handleNext() {
    if (step === 1 && (form.fullName.trim().length < 2 || form.phone.trim().length < 9 || !form.email.includes("@"))) {
      setError("Please fill in your name, phone number, and a valid email address.");
      return;
    }
    if (step === 2 && form.address.trim().length < 5) {
      setError("Please enter your property address.");
      return;
    }
    setError(null);
    setStep((s) => Math.min(3, s + 1));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = quoteSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please review your inputs.");
      return;
    }
    // Phase 05 connects this directly to POST /api/v1/enquiries
    const previewRef = `PREVIEW-QT-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setReference(previewRef);
  }

  if (reference) {
    return (
      <Card className="mx-auto max-w-2xl p-8 text-center space-y-4">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-secondary-50 text-secondary">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h2 className="text-2xl font-bold text-primary">Quotation Request Validated</h2>
        <p className="text-sm text-ink-body">
          Preview Reference: <span className="font-mono font-bold text-primary">{reference}</span>
        </p>
        <p className="rounded-xl bg-surface-alt p-4 text-xs text-ink-body leading-relaxed">
          Database submission is connected in <strong>Phase 05</strong> (Prisma + MySQL).
          Once connected, this form will store your enquiry, notify authorized staff, and send a confirmation email.
        </p>
        <Button variant="outline" onClick={() => { setReference(null); setStep(1); }}>
          Start Another Request
        </Button>
      </Card>
    );
  }

  const inputCls =
    "w-full rounded-xl border border-primary/25 bg-white px-4 py-3 text-sm text-primary placeholder:text-ink-secondary transition-colors focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/25";

  return (
    <Card className="mx-auto max-w-2xl p-6 sm:p-8">
      <div className="mb-6 flex items-center justify-between text-xs font-semibold text-ink-secondary">
        <span className="tabular-nums">Step {step} of 3</span>
        <div className="flex gap-2">
          {[1, 2, 3].map((s) => (
            <span
              key={s}
              className={`h-2 w-10 rounded-full transition-colors duration-300 ${s <= step ? "bg-secondary" : "bg-surface-alt"}`}
            />
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-primary">Your Contact Details</h2>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-primary">Full Name *</label>
              <input className={inputCls} value={form.fullName} onChange={(e) => update("fullName", e.target.value)} placeholder="e.g., Nimal Perera" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-primary">Phone Number *</label>
                <input className={inputCls} value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+94 77 000 0000" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-primary">WhatsApp Number</label>
                <input className={inputCls} value={form.whatsapp ?? ""} onChange={(e) => update("whatsapp", e.target.value)} placeholder="+94 77 000 0000" />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-primary">Email Address *</label>
              <input type="email" className={inputCls} value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-primary">Property &amp; Usage</h2>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-primary">Property Address *</label>
              <input className={inputCls} value={form.address} onChange={(e) => update("address", e.target.value)} placeholder="Street, Town, District" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-primary">Property Type</label>
                <select className={inputCls} value={form.propertyType} onChange={(e) => update("propertyType", e.target.value as QuoteData["propertyType"])}>
                  <option value="RESIDENTIAL">Residential</option>
                  <option value="COMMERCIAL">Commercial</option>
                  <option value="INDUSTRIAL">Industrial</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-primary">Avg. Monthly Consumption (kWh)</label>
                <input type="number" min={0} className={inputCls} value={form.monthlyKwh} onChange={(e) => update("monthlyKwh", Number(e.target.value))} />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-primary">System Preference &amp; Notes</h2>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-primary">Preferred System Type</label>
              <select className={inputCls} value={form.systemType} onChange={(e) => update("systemType", e.target.value as QuoteData["systemType"])}>
                <option value="ON_GRID">On-Grid (Grid-Tied)</option>
                <option value="HYBRID">Hybrid (Solar + Battery Backup)</option>
                <option value="OFF_GRID">Off-Grid (Independent)</option>
                <option value="UNSURE">Not sure — please advise</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-primary">Additional Requirements</label>
              <textarea rows={4} className={inputCls} value={form.notes ?? ""} onChange={(e) => update("notes", e.target.value)} placeholder="Roof type, shading notes, backup appliance priorities..." />
            </div>
          </div>
        )}

        {error && (
          <p className="rounded-xl border border-accent/40 bg-accent-soft px-4 py-2.5 text-xs font-medium text-primary">
            {error}
          </p>
        )}

        <div className="flex items-center justify-between border-t border-surface-border pt-5">
          {step > 1 ? (
            <Button type="button" variant="outline" onClick={() => setStep((s) => s - 1)}>
              <ArrowLeft className="h-4 w-4" /> Back
            </Button>
          ) : (
            <span />
          )}
          {step < 3 ? (
            <Button type="button" onClick={handleNext}>
              Continue <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button type="submit" variant="primary">
              Submit Request <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
}
