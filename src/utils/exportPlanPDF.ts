import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import type { TrainingPlan } from "../types/trainingPlan";
import { logoBase64 } from "../assets/logo";

export function exportPlanToPDF(plan: TrainingPlan) {
  const doc = new jsPDF();

  // HEADER
  doc.addImage(logoBase64, "PNG", 140, 10, 30, 30);
  doc.setFontSize(18);
  doc.text("FitLeads Studio", 14, 20);

  doc.setFontSize(12);
  doc.text(`Plano: ${plan.name}`, 14, 30);
  doc.text(`Período: ${plan.startDate} até ${plan.endDate}`, 14, 36);

  // RESUMO
  const totalWorkouts = plan.workouts.length;
  const totalDistance = plan.workouts.reduce(
    (acc, w) => acc + (w.plannedDistance || 0),
    0,
  );

  const avgEffort =
    plan.workouts.reduce((acc, w) => acc + (w.feedback?.effort || 0), 0) /
    (plan.workouts.length || 1);

  doc.text(`Total de treinos: ${totalWorkouts}`, 14, 50);
  doc.text(`Volume total: ${totalDistance} km`, 14, 56);
  doc.text(`Esforço médio: ${avgEffort.toFixed(1)}`, 14, 62);

  // TABELA
  const tableData = plan.workouts.map((w) => [
    w.date,
    w.type,
    w.plannedDistance ?? "-",
    w.plannedDuration ?? "-",
    w.completed ? "OK" : "Pendente",
    w.feedback?.effort ?? "-",
  ]);

  autoTable(doc, {
    startY: 70,
    head: [["Data", "Tipo", "Dist (km)", "Dur (min)", "Status", "Esforço"]],
    body: tableData,
    styles: {
      fontSize: 10,
    },
    headStyles: {
      fillColor: [255, 107, 0], 
    },
  });

  // FOOTER
  doc.text("Gerado por FitLeads Studio", 14, doc.internal.pageSize.height - 10);

  doc.save(`${plan.name}.pdf`);
}
