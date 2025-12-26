export async function generateCertificate(userName: string, courseTitle: string) {
  if (typeof window === 'undefined') return
  
  // Dynamic import for client-side only
  const { default: jsPDF } = await import('jspdf')
  
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  })

  // Background gradient effect
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()

  // Background
  doc.setFillColor(10, 14, 39)
  doc.rect(0, 0, pageWidth, pageHeight, 'F')

  // Decorative border
  doc.setDrawColor(59, 130, 246)
  doc.setLineWidth(2)
  doc.rect(10, 10, pageWidth - 20, pageHeight - 20)

  // Title
  doc.setTextColor(59, 130, 246)
  doc.setFontSize(36)
  doc.setFont('helvetica', 'bold')
  doc.text('CERTIFICATE OF COMPLETION', pageWidth / 2, 50, { align: 'center' })

  // Subtitle
  doc.setTextColor(200, 200, 200)
  doc.setFontSize(16)
  doc.setFont('helvetica', 'normal')
  doc.text('This is to certify that', pageWidth / 2, 70, { align: 'center' })

  // Name
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(28)
  doc.setFont('helvetica', 'bold')
  doc.text(userName, pageWidth / 2, 95, { align: 'center' })

  // Course completion text
  doc.setTextColor(200, 200, 200)
  doc.setFontSize(16)
  doc.setFont('helvetica', 'normal')
  doc.text('has successfully completed the course', pageWidth / 2, 115, { align: 'center' })

  // Course title
  doc.setTextColor(139, 92, 246)
  doc.setFontSize(24)
  doc.setFont('helvetica', 'bold')
  doc.text(courseTitle, pageWidth / 2, 140, { align: 'center' })

  // Date
  const date = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
  doc.setTextColor(150, 150, 150)
  doc.setFontSize(12)
  doc.setFont('helvetica', 'normal')
  doc.text(`Date: ${date}`, pageWidth / 2, 170, { align: 'center' })

  // Decorative elements
  doc.setDrawColor(59, 130, 246)
  doc.setLineWidth(0.5)
  doc.line(50, 80, 80, 80)
  doc.line(pageWidth - 80, 80, pageWidth - 50, 80)
  doc.line(50, 105, 80, 105)
  doc.line(pageWidth - 80, 105, pageWidth - 50, 105)

  // Footer
  doc.setTextColor(100, 100, 100)
  doc.setFontSize(10)
  doc.text('CanSat Training Kit', pageWidth / 2, pageHeight - 20, { align: 'center' })

  // Save the PDF
  const fileName = `Certificate_${courseTitle.replace(/\s+/g, '_')}_${userName.replace(/\s+/g, '_')}.pdf`
  doc.save(fileName)
}

