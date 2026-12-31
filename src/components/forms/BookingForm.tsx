"use client";

import { useState } from "react";
import { CheckCircle2, CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function BookingForm({
  kind,
}: {
  kind: "inspection" | "maintenance";
}) {
  const isMaint = kind === "maintenance";
  const [submitted, setSubmitted] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [serviceType, setServiceType] = useState(isMaint ? "CLEANING" : "RESIDENTIAL");
  const [notes, setNotes] = useState("");

  const inputCls =
    "w-full rounded-xl border border-primary/25 bg-white px-4 py-3 text-sm text-primary placeholder:text-ink-secondary transition-colors focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/25";

  if (submitted) {
    return (
      <Card className="mx-auto max-w-2xl p-8 text-center space-y-4">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-secondary-50 text-secondary">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h2 className="text-2xl font-bold text-primary">
          {isMaint ? "Maintenance Request Validated" : "Inspection Request Validated"}
        </h2>
        <p className="rounded-xl bg-surface-alt p-4 text-xs text-ink-body leading-relaxed">
          Live slot-conflict checking and technician assignment connect in <strong>Phase 05</strong> (Prisma transactional bookings).
        </p>
        <Button variant="outline" onClick={() => setSubmitted(false)}>
          Submit Another Request
        </Button>
      </Card>
    );
  }

  return (
    <Card className="mx-auto max-w-2xl p-6 sm:p-8">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
        className="space-y-5"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-primary">Full Name *</label>
            <input required className={inputCls} value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your full name" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-primary">Phone Number *</label>
            <input required className={inputCls} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+94 77 000 0000" />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-primary">Preferred Date *</label>
            <input required type="date" className={inputCls} value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-primary">
              {isMaint ? "Maintenance Type" : "Property Type"}
            </label>
            <select className={inputCls} value={serviceType} onChange={(e) => setServiceType(e.target.value)}>
              {isMaint ? (
                <>
                  <option value="CLEANING">Panel Cleaning</option>
                  <option value="INSPECTION">System Inspection</option>
                  <option value="INVERTER">Inverter Troubleshooting</option>
                  <option value="BATTERY">Battery Inspection</option>
                  <option value="PREVENTIVE">Preventive Maintenance</option>
                  <option value="AMC">Annual Maintenance Contract (AMC)</option>
                </>
              ) : (
                <>
                  <option value="RESIDENTIAL">Residential</option>
                  <option value="COMMERCIAL">Commercial</option>
                  <option value="INDUSTRIAL">Industrial</option>
                </>
              )}
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-primary">
            {isMaint ? "Installed System Details & Issue" : "Location & Roof Details"}
          </label>
          <textarea
            rows={4}
            required
            className={inputCls}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={
              isMaint
                ? "System size (kW), inverter brand, observed alerts or cleaning notes..."
                : "Property address, roof type, preferred time window..."
            }
          />
        </div>

        <div className="pt-2">
          <Button type="submit" size="lg" className="w-full sm:w-auto">
            <CalendarCheck className="h-4 w-4" />
            {isMaint ? "Request Maintenance Slot" : "Request Site Inspection"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
