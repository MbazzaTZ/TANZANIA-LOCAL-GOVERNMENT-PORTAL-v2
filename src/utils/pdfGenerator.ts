import jsPDF from "jspdf";
import QRCode from "qrcode";

/**
 * Generate official Kibali PDF with QR + Digital Signature
 */
export async function generatePermitPDF(permit: any) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });

  // Header
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("SERIKALI YA JAMHURI YA MUUNGANO WA TANZANIA", 105, 20, {
    align: "center",
  });
  doc.setFontSize(13);
  doc.text("E-SERIKALI YA MTAA", 105, 28, { align: "center" });
  doc.setDrawColor(0, 100, 0);
  doc.line(20, 32, 190, 32);

  // Title
  doc.setFontSize(14);
  doc.text("KIBALI RASMI", 105, 45, { align: "center" });

  // Body
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.text(
    `Kwa mujibu wa taratibu za Serikali za Mitaa, ombi la kibali lililotolewa na:`,
    20,
    60,
    { maxWidth: 170 }
  );
  doc.text(`Jina la Mwombaji: ${permit.applicant_name || "—"}`, 20, 70);
  doc.text(`NIDA: ${permit.applicant_nida}`, 20, 78);
  doc.text(`Aina ya Kibali: ${permit.kibali_type}`, 20, 86);
  doc.text(`Tarehe ya Utoaji: ${new Date().toLocaleDateString()}`, 20, 94);
  doc.text(
    `Hali ya Ombi: ${permit.status.toUpperCase()}  (Ada: ${
      permit.payment_amount || 0
    } TZS)`,
    20,
    102
  );

  // Approval Note
  doc.text("Maelezo ya Afisa:", 20, 114);
  doc.text(`${permit.admin_note || "—"}`, 20, 122, { maxWidth: 170 });

  // QR Code
  const qrData = `KIBALI:${permit.id}|NIDA:${permit.applicant_nida}|${permit.kibali_type}`;
  const qrImage = await QRCode.toDataURL(qrData);
  doc.addImage(qrImage, "PNG", 155, 230, 40, 40);

  // Digital Signature
  doc.setFontSize(10);
  doc.text("Sahihi ya Kidigitali:", 20, 250);
  doc.text("_________________________", 20, 255);
  doc.text("Afisa Mtendaji wa Kata", 20, 260);
  doc.text("E-Serikali ya Mtaa", 20, 265);

  // Footer
  doc.setFontSize(9);
  doc.text("Hati hii imetolewa ki-elektroniki na haina haja ya sahihi ya mkono.", 105, 280, { align: "center" });
  doc.text("Thibitisha uhalisia kupitia QR Code ↑", 105, 285, { align: "center" });

  // Save PDF locally (or upload to Supabase Storage)
  const fileName = `permit_${permit.id}.pdf`;
  doc.save(fileName);

  return `/documents/${fileName}`;
}
