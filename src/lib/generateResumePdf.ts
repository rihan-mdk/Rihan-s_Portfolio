import { jsPDF } from "jspdf";
import { ResumeData } from "@/data/resume";

/**
 * Generates an ATS-friendly, single-column, selectable-text PDF resume
 * directly from structured ResumeData.
 */
export function generateResumePdf(data: ResumeData): void {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 15;
  const marginTop = 15;
  const marginBottom = 15;
  const contentWidth = pageWidth - marginX * 2;

  let y = marginTop;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - marginBottom) {
      doc.addPage();
      y = marginTop;
    }
  };

  const addSectionHeading = (title: string) => {
    ensureSpace(12);
    y += 3;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(17, 17, 17);
    doc.text(title.toUpperCase(), marginX, y);
    y += 1.6;
    doc.setDrawColor(60, 60, 60);
    doc.setLineWidth(0.35);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 4.5;
  };

  const addWrappedText = (
    text: string,
    opts?: {
      fontSize?: number;
      fontStyle?: "normal" | "bold" | "italic";
      color?: [number, number, number];
      indent?: number;
      lineHeight?: number;
      gapAfter?: number;
    }
  ) => {
    const fontSize = opts?.fontSize ?? 9.5;
    const fontStyle = opts?.fontStyle ?? "normal";
    const color = opts?.color ?? [34, 34, 34];
    const indent = opts?.indent ?? 0;
    const lineHeight = opts?.lineHeight ?? 4.2;
    const gapAfter = opts?.gapAfter ?? 1.2;

    doc.setFont("helvetica", fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);

    const lines: string[] = doc.splitTextToSize(text, contentWidth - indent);
    for (const line of lines) {
      ensureSpace(lineHeight + 1);
      doc.text(line, marginX + indent, y);
      y += lineHeight;
    }
    y += gapAfter;
  };

  const addBullet = (text: string) => {
    const fontSize = 9.3;
    const lineHeight = 4.1;
    const bulletIndent = 4.5;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(fontSize);
    doc.setTextColor(34, 34, 34);

    const lines: string[] = doc.splitTextToSize(text, contentWidth - bulletIndent);
    for (let i = 0; i < lines.length; i++) {
      ensureSpace(lineHeight + 1);
      if (i === 0) {
        doc.text("•", marginX + 1.2, y);
      }
      doc.text(lines[i], marginX + bulletIndent, y);
      y += lineHeight;
    }
    y += 0.8;
  };

  // =========================================================================
  // HEADER (Name & Contact Info)
  // =========================================================================
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(17, 17, 17);
  doc.text(data.name.toUpperCase(), marginX, y);
  y += 5.5;

  const contactLine1 = `${data.location}  |  ${data.phone}  |  ${data.email}`;
  addWrappedText(contactLine1, {
    fontSize: 9,
    color: [65, 65, 65],
    lineHeight: 3.8,
    gapAfter: 0.5,
  });

  const contactLine2 = `LinkedIn: ${data.links.linkedin.label}  |  GitHub: ${data.links.github.label}  |  Portfolio: ${data.links.portfolio.label}`;
  addWrappedText(contactLine2, {
    fontSize: 9,
    color: [65, 65, 65],
    lineHeight: 3.8,
    gapAfter: 2,
  });

  // =========================================================================
  // PROFESSIONAL SUMMARY
  // =========================================================================
  addSectionHeading("Professional Summary");
  addWrappedText(data.summary, {
    fontSize: 9.5,
    color: [34, 34, 34],
    lineHeight: 4.2,
    gapAfter: 1.5,
  });

  // =========================================================================
  // EDUCATION
  // =========================================================================
  addSectionHeading("Education");
  for (const edu of data.education) {
    ensureSpace(14);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(17, 17, 17);
    doc.text(edu.institution, marginX, y);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(75, 75, 75);
    doc.text(`${edu.location}  |  ${edu.period}`, pageWidth - marginX, y, {
      align: "right",
    });
    y += 4.3;

    addWrappedText(`${edu.degree} (${edu.status})`, {
      fontSize: 9.5,
      fontStyle: "italic",
      color: [45, 45, 45],
      lineHeight: 4,
      gapAfter: 1,
    });

    for (const hl of edu.highlights) {
      addBullet(hl);
    }

    if (edu.coursework.length > 0) {
      addBullet(`Relevant Coursework: ${edu.coursework.join(", ")}`);
    }
    y += 1;
  }

  // =========================================================================
  // TECHNICAL SKILLS
  // =========================================================================
  addSectionHeading("Technical Skills");
  for (const group of data.skills) {
    const line = `${group.category}: ${group.items.join(", ")}`;
    ensureSpace(5);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.3);
    doc.setTextColor(20, 20, 20);
    const labelText = `${group.category}: `;
    const labelWidth = doc.getTextWidth(labelText);

    const remainingLines: string[] = doc.splitTextToSize(
      group.items.join(", "),
      contentWidth - labelWidth
    );

    if (remainingLines.length === 1) {
      doc.text(labelText, marginX, y);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(40, 40, 40);
      doc.text(remainingLines[0], marginX + labelWidth, y);
      y += 4.2;
    } else {
      addWrappedText(line, {
        fontSize: 9.3,
        color: [34, 34, 34],
        lineHeight: 4.1,
        gapAfter: 0.8,
      });
    }
  }
  y += 1;

  // =========================================================================
  // PROJECTS
  // =========================================================================
  addSectionHeading("Projects");
  for (const project of data.projects) {
    ensureSpace(14);
    const linksText =
      project.links && project.links.length > 0
        ? project.links.map((l) => l.url.replace(/^https?:\/\//, "")).join("  |  ")
        : "";

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.8);
    doc.setTextColor(17, 17, 17);
    doc.text(`${project.name} — ${project.type}`, marginX, y);

    if (linksText) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.2);
      doc.setTextColor(80, 80, 80);
      doc.text(linksText, pageWidth - marginX, y, { align: "right" });
    }
    y += 4;

    addWrappedText(`Technologies: ${project.technologies.join(", ")}`, {
      fontSize: 8.8,
      fontStyle: "italic",
      color: [75, 75, 75],
      lineHeight: 3.8,
      gapAfter: 0.8,
    });

    for (const bullet of project.bullets) {
      addBullet(bullet);
    }
    y += 1.2;
  }

  // =========================================================================
  // EXPERIENCE & LEADERSHIP
  // =========================================================================
  addSectionHeading("Experience & Leadership");
  for (const exp of data.experience) {
    ensureSpace(12);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.8);
    doc.setTextColor(17, 17, 17);
    doc.text(`${exp.role} — ${exp.organization}`, marginX, y);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.8);
    doc.setTextColor(75, 75, 75);
    doc.text(exp.period, pageWidth - marginX, y, { align: "right" });
    y += 4.2;

    for (const bullet of exp.bullets) {
      addBullet(bullet);
    }
    y += 1;
  }

  // =========================================================================
  // CERTIFICATIONS & ACHIEVEMENTS
  // =========================================================================
  addSectionHeading("Certifications & Achievements");
  for (const item of data.certificationsAndAchievements) {
    addBullet(item);
  }
  y += 1;

  // =========================================================================
  // LANGUAGES
  // =========================================================================
  if (data.languages.length > 0) {
    addSectionHeading("Languages");
    addWrappedText(data.languages.join("  •  "), {
      fontSize: 9.3,
      color: [34, 34, 34],
      lineHeight: 4.1,
      gapAfter: 1,
    });
  }

  doc.save("Mohammad_Rihan_MR_Resume.pdf");
}
