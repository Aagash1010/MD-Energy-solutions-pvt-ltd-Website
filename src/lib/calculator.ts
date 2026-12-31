export type SystemType = "on-grid" | "off-grid" | "hybrid";

export interface CalculatorAssumptions {
  avgSunHoursPerDay: number;
  performanceRatio: number;
  shadingLossPct: number;
  selfConsumptionPct: number;
  avgTariffLkrPerKwh: number;
  exportRateLkrPerKwh: number;
  costPerKwLkr: Record<SystemType, number>;
  batteryCostPerKwhLkr: number;
}

/**
 * Editable default assumptions (placeholder for development until client
 * confirms CEB/LECO tariffs and pricing in admin CalculatorSettings).
 */
export const DEFAULT_ASSUMPTIONS: CalculatorAssumptions = {
  avgSunHoursPerDay: 4.5,
  performanceRatio: 0.8,
  shadingLossPct: 5,
  selfConsumptionPct: 60,
  avgTariffLkrPerKwh: 42,
  exportRateLkrPerKwh: 27,
  costPerKwLkr: {
    "on-grid": 360000,
    hybrid: 460000,
    "off-grid": 520000,
  },
  batteryCostPerKwhLkr: 145000,
};

export interface CalculatorInput {
  monthlyKwh: number;
  rooftopAreaSqFt?: number;
  systemType: SystemType;
  batteryKwh?: number;
}

export interface CalculatorOutput {
  recommendedKw: number;
  monthlyGenerationKwh: number;
  annualGenerationKwh: number;
  estimatedMonthlySavingsLkr: number;
  estimatedAnnualSavingsLkr: number;
  indicativeCostLkr: number;
  estimatedPaybackYears: number | null;
  roofConstrained: boolean;
}

export function calculateSolarEstimate(
  input: CalculatorInput,
  assumptions: CalculatorAssumptions = DEFAULT_ASSUMPTIONS,
): CalculatorOutput {
  const safeMonthlyKwh = Math.max(0, Number.isFinite(input.monthlyKwh) ? input.monthlyKwh : 0);
  const effectiveFactor =
    assumptions.avgSunHoursPerDay *
    assumptions.performanceRatio *
    (1 - assumptions.shadingLossPct / 100) *
    30;

  const rawKw = effectiveFactor > 0 ? safeMonthlyKwh / effectiveFactor : 0;
  // Standard residential/commercial rounding to nearest 0.5 kW, minimum 1 kW when consumption > 0
  let recommendedKw = rawKw > 0 ? Math.max(1, Math.ceil(rawKw * 2) / 2) : 0;

  let roofConstrained = false;
  if (input.rooftopAreaSqFt && input.rooftopAreaSqFt > 0) {
    // Approx. 80 sq.ft per kW indicative spacing
    const maxKwByRoof = Math.floor((input.rooftopAreaSqFt / 80) * 2) / 2;
    if (maxKwByRoof > 0 && recommendedKw > maxKwByRoof) {
      recommendedKw = maxKwByRoof;
      roofConstrained = true;
    }
  }

  const monthlyGenerationKwh = Math.round(recommendedKw * effectiveFactor);
  const annualGenerationKwh = monthlyGenerationKwh * 12;

  const selfRatio = Math.min(1, Math.max(0, assumptions.selfConsumptionPct / 100));
  const selfConsumedKwh = monthlyGenerationKwh * selfRatio;
  const exportedKwh = Math.max(0, monthlyGenerationKwh - selfConsumedKwh);

  const estimatedMonthlySavingsLkr = Math.round(
    selfConsumedKwh * assumptions.avgTariffLkrPerKwh +
      (input.systemType === "off-grid"
        ? 0
        : exportedKwh * assumptions.exportRateLkrPerKwh),
  );
  const estimatedAnnualSavingsLkr = estimatedMonthlySavingsLkr * 12;

  const batteryKwh =
    input.systemType === "on-grid" ? 0 : Math.max(0, input.batteryKwh ?? 0);
  const indicativeCostLkr = Math.round(
    recommendedKw * assumptions.costPerKwLkr[input.systemType] +
      batteryKwh * assumptions.batteryCostPerKwhLkr,
  );

  const estimatedPaybackYears =
    estimatedAnnualSavingsLkr > 0
      ? Number((indicativeCostLkr / estimatedAnnualSavingsLkr).toFixed(1))
      : null;

  return {
    recommendedKw,
    monthlyGenerationKwh,
    annualGenerationKwh,
    estimatedMonthlySavingsLkr,
    estimatedAnnualSavingsLkr,
    indicativeCostLkr,
    estimatedPaybackYears,
    roofConstrained,
  };
}
