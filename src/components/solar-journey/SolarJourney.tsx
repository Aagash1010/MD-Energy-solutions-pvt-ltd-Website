import { SunriseScene } from "./SunriseScene";
import { InstallationScene } from "./InstallationScene";
import { EnergyFlowScene } from "./EnergyFlowScene";
import { SavingsScene } from "./SavingsScene";
import { MaintenanceScene } from "./MaintenanceScene";
import { SustainableFutureScene } from "./SustainableFutureScene";

export function SolarJourney() {
  return (
    <div className="relative">
      <SunriseScene />
      <InstallationScene />
      <EnergyFlowScene />
      <SavingsScene />
      <MaintenanceScene />
      <SustainableFutureScene />
    </div>
  );
}
