import jsPDF from 'jspdf';
import { STATUS_LABELS } from './taskHelpers';

export function exportTasksToPDF(tasks) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();

  doc.setFillColor(99, 102, 241);
  doc.rect(0, 0, pageWidth, 30, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.text('TaskFlow — Task Report', 14, 20);

  doc.setTextColor(60, 60, 60);
  doc.setFontSize(10);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 40);
  doc.text(`Total Tasks: ${tasks.length}`, 14, 48);

  let y = 60;
  tasks.forEach((task, i) => {
    if (y > 270) {
      doc.addPage();
      y = 20;
    }

    doc.setFontSize(12);
    doc.setTextColor(30, 30, 30);
    doc.text(`${i + 1}. ${task.title}`, 14, y);
    y += 7;

    doc.setFontSize(9);
    doc.setTextColor(100, 100, 100);
    const details = [
      `Status: ${STATUS_LABELS[task.status] || task.status}`,
      `Priority: ${task.priority}`,
      `Category: ${task.category}`,
      task.dueDate ? `Due: ${task.dueDate}` : null,
      task.tags?.length ? `Tags: ${task.tags.join(', ')}` : null,
    ].filter(Boolean);

    details.forEach((line) => {
      doc.text(line, 20, y);
      y += 5;
    });

    if (task.description) {
      const lines = doc.splitTextToSize(task.description, pageWidth - 40);
      doc.text(lines, 20, y);
      y += lines.length * 5;
    }

    y += 8;
  });

  doc.save(`taskflow-report-${new Date().toISOString().split('T')[0]}.pdf`);
}
