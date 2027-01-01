import { jsPDF } from 'jspdf';
import { formatShortDate } from './quizUtils';

/**
 * Generates a clean, browser-only educational participation certificate using jsPDF.
 * Explicitly clarifies that this is NOT a medical qualification or official accreditation.
 */
export function generateAwarenessCertificate({
  participantName,
  level,
  score,
  total,
  percentage,
  completedAt,
}) {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'pt',
    format: 'a4',
  });

  const width = doc.internal.pageSize.getWidth();
  const height = doc.internal.pageSize.getHeight();
  const safeName = (participantName || '').trim() || 'Participant';
  const dateLabel = formatShortDate(completedAt) || formatShortDate(new Date().toISOString());

  // Background
  doc.setFillColor(247, 250, 248);
  doc.rect(0, 0, width, height, 'F');

  // Outer deep forest green frame
  doc.setDrawColor(15, 61, 46);
  doc.setLineWidth(6);
  doc.rect(24, 24, width - 48, height - 48);

  // Inner emerald accent border
  doc.setDrawColor(16, 185, 129);
  doc.setLineWidth(1.5);
  doc.rect(36, 36, width - 72, height - 72);

  // Top header ribbon
  doc.setFillColor(15, 61, 46);
  doc.rect(36, 36, width - 72, 76, 'F');

  // Brand name in ribbon
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('SteroidSafe', width / 2, 70, { align: 'center' });

  doc.setTextColor(110, 231, 183);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text('TRAIN SMART. STAY STRONG. PROTECT YOUR HEALTH.', width / 2, 92, {
    align: 'center',
  });

  // Certificate Title
  doc.setTextColor(15, 61, 46);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(30);
  doc.text('Certificate of Educational Participation', width / 2, 168, { align: 'center' });

  doc.setTextColor(82, 101, 93);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(13);
  doc.text('This confirms that', width / 2, 206, { align: 'center' });

  // Participant Name
  doc.setTextColor(16, 32, 26);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(32);
  doc.text(safeName, width / 2, 252, { align: 'center' });

  // Decorative underline
  doc.setDrawColor(16, 185, 129);
  doc.setLineWidth(1.5);
  doc.line(width / 2 - 180, 266, width / 2 + 180, 266);

  // Body description
  doc.setTextColor(67, 86, 78);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(13);
  doc.text(
    `has completed the SteroidSafe ${level} Awareness Quiz in the browser-based`,
    width / 2,
    302,
    { align: 'center' }
  );
  doc.text(
    'educational learning module focused on steroid misuse awareness and safe fitness.',
    width / 2,
    322,
    { align: 'center' }
  );

  // Score highlight card
  doc.setFillColor(232, 245, 238);
  doc.setDrawColor(16, 185, 129);
  doc.setLineWidth(1);
  doc.roundedRect(width / 2 - 185, 348, 370, 68, 10, 10, 'FD');

  doc.setTextColor(15, 61, 46);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('QUIZ LEVEL', width / 2 - 115, 374, { align: 'center' });
  doc.text('SCORE ACHIEVED', width / 2, 374, { align: 'center' });
  doc.text('COMPLETION DATE', width / 2 + 115, 374, { align: 'center' });

  doc.setTextColor(5, 150, 105);
  doc.setFontSize(16);
  doc.text(String(level), width / 2 - 115, 398, { align: 'center' });
  doc.text(`${score}/${total} (${percentage}%)`, width / 2, 398, { align: 'center' });
  doc.text(dateLabel, width / 2 + 115, 398, { align: 'center' });

  // Educational disclaimer footer inside certificate
  doc.setTextColor(100, 118, 111);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(9.5);
  doc.text(
    'Notice: Generated locally in the web browser solely for educational awareness and self-assessment.',
    width / 2,
    height - 84,
    { align: 'center' }
  );
  doc.text(
    'This certificate is not a medical qualification, clinical endorsement, or official accreditation.',
    width / 2,
    height - 69,
    { align: 'center' }
  );

  doc.setTextColor(15, 61, 46);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('SteroidSafe • Educational Health-Awareness Platform', width / 2, height - 48, {
    align: 'center',
  });

  const fileSlug = safeName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'participant';
  doc.save(`SteroidSafe-Certificate-${fileSlug}.pdf`);
}
