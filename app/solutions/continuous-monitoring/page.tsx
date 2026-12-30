import {
  ContinuousMonitoringHero,
  MovingGroundSection,
  BaselineSection,
  MonitoringWorkflowSection,
  ContinuousMonitoringSections,
  ContinuousMonitoringClosingSections,
} from "@/components/continuous-monitoring";

export default function ContinousMonitoringPage() {
  return (
    <main>
      <ContinuousMonitoringHero />
      <MovingGroundSection />
      <BaselineSection />
      <MonitoringWorkflowSection />
      <ContinuousMonitoringSections />
      <ContinuousMonitoringClosingSections />
    </main>
  );
}
