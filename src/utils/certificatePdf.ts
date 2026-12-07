import { jsPDF } from 'jspdf';

export interface CertificatePdfPayload {
  studentName: string;
  animalName: string;
  completedDateLabel: string;
  completedMissionsCount: number;
  rubricScore: number;
  wordCount: number;
  sentenceCount: number;
  challengeAchieved: boolean;
}

/**
 * Draws a clean decorative paw print motif using jsPDF vector primitives.
 */
function drawPawMotif(doc: jsPDF, cx: number, cy: number, scale: number, fillRgb: [number, number, number]) {
  doc.setFillColor(fillRgb[0], fillRgb[1], fillRgb[2]);
  // Main pad
  doc.ellipse(cx, cy + 2.2 * scale, 3.2 * scale, 2.6 * scale, 'F');
  // Four toes
  doc.circle(cx - 3.6 * scale, cy - 1.2 * scale, 1.25 * scale, 'F');
  doc.circle(cx - 1.3 * scale, cy - 3.1 * scale, 1.3 * scale, 'F');
  doc.circle(cx + 1.3 * scale, cy - 3.1 * scale, 1.3 * scale, 'F');
  doc.circle(cx + 3.6 * scale, cy - 1.2 * scale, 1.25 * scale, 'F');
}

/**
 * Draws a decorative 5-point star using polygon lines.
 */
function drawStar(
  doc: jsPDF,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  fillRgb: [number, number, number]
) {
  doc.setFillColor(fillRgb[0], fillRgb[1], fillRgb[2]);
  const pts: Array<[number, number]> = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    pts.push([cx + Math.cos(angle) * r, cy + Math.sin(angle) * r]);
  }
  // Draw via triangles fan from center for crisp solid fill across all PDF viewers
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % pts.length];
    doc.triangle(cx, cy, x1, y1, x2, y2, 'F');
  }
}

/**
 * Generates and triggers download of an elegant A4 landscape PDF certificate
 * in Navy (#0F2942), Teal (#0F766E), and Gold (#C59326).
 * Refuses to generate if studentName is blank or placeholder.
 */
export function generateCertificatePdf(payload: CertificatePdfPayload): boolean {
  const cleanName = payload.studentName.trim();
  if (cleanName.length < 2 || cleanName.toLowerCase() === 'writing explorer') {
    return false;
  }

  // A4 Landscape: 297mm x 210mm
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const pageW = 297;
  const pageH = 210;
  const cx = pageW / 2;

  // Brand Palette
  const NAVY: [number, number, number] = [15, 41, 66]; // #0F2942
  const TEAL: [number, number, number] = [15, 118, 110]; // #0F766E
  const TEAL_LIGHT: [number, number, number] = [235, 248, 246]; // #EBF8F6
  const GOLD: [number, number, number] = [197, 147, 38]; // #C59326
  const GOLD_SOFT: [number, number, number] = [243, 224, 174]; // #F3E0AE
  const CREAM_BG: [number, number, number] = [252, 253, 254];
  const SLATE_TEXT: [number, number, number] = [51, 65, 85];

  // Background subtle parchment-white fill
  doc.setFillColor(...CREAM_BG);
  doc.rect(0, 0, pageW, pageH, 'F');

  // Deep Navy Outer Border Band
  doc.setDrawColor(...NAVY);
  doc.setLineWidth(4.5);
  doc.rect(8, 8, pageW - 16, pageH - 16, 'S');

  // Gold Double Filigree Inner Border
  doc.setDrawColor(...GOLD);
  doc.setLineWidth(1.1);
  doc.rect(13.5, 13.5, pageW - 27, pageH - 27, 'S');

  doc.setDrawColor(...TEAL);
  doc.setLineWidth(0.5);
  doc.rect(16.5, 16.5, pageW - 33, pageH - 33, 'S');

  // Corner Geometric Navy + Gold Accents
  const cornerOffsets = [
    [16.5, 16.5, 1, 1],
    [pageW - 16.5, 16.5, -1, 1],
    [16.5, pageH - 16.5, 1, -1],
    [pageW - 16.5, pageH - 16.5, -1, -1],
  ];
  cornerOffsets.forEach(([x, y, dx, dy]) => {
    doc.setFillColor(...NAVY);
    doc.triangle(x, y, x + dx * 16, y, x, y + dy * 16, 'F');
    doc.setFillColor(...GOLD);
    doc.triangle(x + dx * 2, y + dy * 2, x + dx * 10, y + dy * 2, x + dx * 2, y + dy * 10, 'F');
  });

  // Subtle Decorative Animal-Themed Paw Motifs in soft teal near upper corners
  drawPawMotif(doc, 36, 36, 1.15, [214, 237, 234]);
  drawPawMotif(doc, pageW - 36, 36, 1.15, [214, 237, 234]);
  drawPawMotif(doc, 36, pageH - 36, 1.0, [214, 237, 234]);
  drawPawMotif(doc, pageW - 36, pageH - 36, 1.0, [214, 237, 234]);

  // Top Header Ribbon (Navy bar with gold accent)
  doc.setFillColor(...NAVY);
  doc.roundedRect(cx - 64, 23, 128, 10.5, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(255, 255, 255);
  doc.text('MY FAVOURITE ANIMAL LAB', cx, 29.8, { align: 'center' });

  // Gold Stars Flanking the Header Ribbon
  drawStar(doc, cx - 72, 28.2, 3.2, 1.4, GOLD);
  drawStar(doc, cx + 72, 28.2, 3.2, 1.4, GOLD);

  // Main Certificate Title
  doc.setFont('times', 'bold');
  doc.setFontSize(31);
  doc.setTextColor(...NAVY);
  doc.text('Certificate of Achievement', cx, 50, { align: 'center' });

  // Achievement Subtitle
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...TEAL);
  doc.text('GRADE 6 ENGLISH WRITING ACHIEVEMENT', cx, 59, { align: 'center' });

  // Gold Ornamental Divider Line
  doc.setDrawColor(...GOLD);
  doc.setLineWidth(0.9);
  doc.line(cx - 56, 63.5, cx + 56, 63.5);
  drawStar(doc, cx, 63.5, 2.4, 1.1, GOLD);

  // Presentation Line
  doc.setFont('times', 'italic');
  doc.setFontSize(13);
  doc.setTextColor(...SLATE_TEXT);
  doc.text('This certificate is proudly presented to', cx, 75, { align: 'center' });

  // Student Full Name (Large, crisp, dynamic font scaling for long names)
  const nameFontSize = cleanName.length > 28 ? 22 : cleanName.length > 20 ? 26 : 30;
  doc.setFont('times', 'bold');
  doc.setFontSize(nameFontSize);
  doc.setTextColor(...NAVY);
  doc.text(cleanName, cx, 92, { align: 'center' });

  // Elegant Teal & Gold Name Underline
  doc.setDrawColor(...TEAL);
  doc.setLineWidth(0.7);
  doc.line(cx - 72, 96.5, cx + 72, 96.5);

  // Achievement Description
  const resolvedAnimal = payload.animalName.trim() || 'favourite animal';
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.setTextColor(...SLATE_TEXT);
  doc.text(
    'for successfully completing all seven interactive English writing missions, planning, drafting,',
    cx,
    108,
    { align: 'center' }
  );
  doc.text(
    `and revising an original Grade 6 descriptive paragraph about the ${resolvedAnimal}.`,
    cx,
    115.5,
    { align: 'center' }
  );

  // Achievement Metrics Band (3 clean cards inside a light teal bar)
  doc.setFillColor(...TEAL_LIGHT);
  doc.setDrawColor(180, 224, 218);
  doc.setLineWidth(0.5);
  doc.roundedRect(36, 125, pageW - 72, 26, 3, 3, 'FD');

  // Vertical Hairline Dividers inside Metrics Band
  doc.setDrawColor(190, 222, 218);
  doc.line(111, 129, 111, 147);
  doc.line(186, 129, 186, 147);

  // Metric 1: Missions & Stars
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.5);
  doc.setTextColor(...NAVY);
  doc.text(`${payload.completedMissionsCount} / 7 Missions & Stars`, 73.5, 136, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...TEAL);
  doc.text('ALL LAB MISSIONS COMPLETED', 73.5, 143.5, { align: 'center' });

  // Metric 2: Featured Animal & Writing Rubric
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.5);
  doc.setTextColor(...NAVY);
  doc.text(`${resolvedAnimal}`, 148.5, 136, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...TEAL);
  doc.text(
    `RUBRIC SCORE: ${payload.rubricScore.toFixed(1)} / 4.0  ·  ${payload.wordCount} WORDS`,
    148.5,
    143.5,
    { align: 'center' }
  );

  // Metric 3: Completion Date
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.5);
  doc.setTextColor(...NAVY);
  doc.text(payload.completedDateLabel, 223.5, 136, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...TEAL);
  doc.text('DATE OF COMPLETION', 223.5, 143.5, { align: 'center' });

  // Bottom Row: Signature Left, Official Gold Seal Center, Achievement Level Right
  // Left Signature Block
  doc.setDrawColor(...NAVY);
  doc.setLineWidth(0.5);
  doc.line(44, 175, 112, 175);
  doc.setFont('times', 'italic');
  doc.setFontSize(12);
  doc.setTextColor(...TEAL);
  doc.text('My Favourite Animal Lab', 78, 172, { align: 'center' });
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...SLATE_TEXT);
  doc.text('GRADE 6 EFL WRITING PLATFORM', 78, 181, { align: 'center' });

  // Center Official Gold Seal Emblem
  // Ribbon tails
  doc.setFillColor(...TEAL);
  doc.triangle(cx - 8, 174, cx - 14, 191, cx - 3, 185, 'F');
  doc.triangle(cx + 8, 174, cx + 14, 191, cx + 3, 185, 'F');
  // Outer gold seal ring
  doc.setFillColor(...GOLD);
  doc.circle(cx, 171, 13.5, 'F');
  doc.setFillColor(...GOLD_SOFT);
  doc.circle(cx, 171, 11.2, 'F');
  doc.setFillColor(...NAVY);
  doc.circle(cx, 171, 9.5, 'F');
  drawStar(doc, cx, 169.2, 4.2, 1.9, GOLD);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.5);
  doc.setTextColor(255, 255, 255);
  doc.text('WRITING EXPLORER', cx, 176.2, { align: 'center' });

  // Right Recognition Block
  doc.setDrawColor(...NAVY);
  doc.setLineWidth(0.5);
  doc.line(185, 175, 253, 175);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...NAVY);
  doc.text(
    payload.challengeAchieved ? 'Honours Writing Explorer' : 'Certified Writing Explorer',
    219,
    172,
    { align: 'center' }
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...SLATE_TEXT);
  doc.text(`${payload.sentenceCount} Sentences · Descriptive Paragraph`, 219, 181, {
    align: 'center',
  });

  // Safe filename
  const safeFileName = cleanName
    .replace(/[^a-zA-Z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '_');
  const fileName = `My_Favourite_Animal_Lab_Certificate_${safeFileName || 'Student'}.pdf`;

  doc.save(fileName);
  return true;
}
