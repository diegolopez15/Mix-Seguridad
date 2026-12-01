import jsPDF from 'jspdf';

export function generateQuotationPDF(quotation: any) {
  const doc = new jsPDF();
  doc.setFillColor(30, 58, 138);
  doc.rect(0, 0, 210, 40, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.text('MIX SEGURIDAD', 105, 20, { align: 'center' });
  doc.setFontSize(12);
  doc.text('Seguridad Integral que Protege su Patrimonio', 105, 30, { align: 'center' });
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(18);
  doc.text('COTIZACION DE SERVICIOS', 105, 55, { align: 'center' });
  doc.setFontSize(11);
  const qId = String(quotation.id || 'unknown');
  doc.text('Numero: COT-' + qId.slice(0, 8).toUpperCase(), 14, 70);
  doc.text('Fecha: ' + new Date(quotation.createdAt || Date.now()).toLocaleDateString('es-CO'), 14, 78);
  doc.text('Estado: ' + String(quotation.status || 'PENDING'), 14, 86);
  doc.setFillColor(240, 240, 240);
  doc.rect(14, 95, 182, 8, 'F');
  doc.setFont(undefined, 'bold');
  doc.text('DATOS DEL CLIENTE', 18, 101);
  doc.setFont(undefined, 'normal');
  doc.text('Nombre: ' + String(quotation.prospectName || ''), 14, 112);
  doc.text('Email: ' + String(quotation.prospectEmail || ''), 14, 120);
  doc.text('Telefono: ' + String(quotation.prospectPhone || ''), 14, 128);
  if (quotation.prospectCompany) {
    doc.text('Empresa: ' + String(quotation.prospectCompany), 14, 136);
  }
  doc.setFillColor(240, 240, 240);
  doc.rect(14, 145, 182, 8, 'F');
  doc.setFont(undefined, 'bold');
  doc.text('DETALLES DEL SERVICIO', 18, 151);
  doc.setFont(undefined, 'normal');
  doc.text('Tipo de Servicio: ' + formatServiceType(String(quotation.serviceType || '')), 14, 162);
  doc.text('Tipo de Inmueble: ' + formatPropertyType(String(quotation.propertyType || '')), 14, 170);
  doc.text('Ubicacion: ' + String(quotation.location || ''), 14, 178);
  doc.text('Horario: ' + String(quotation.requiredSchedule || ''), 14, 186);
  if (quotation.estimatedGuards) {
    doc.text('Guardas estimados: ' + String(quotation.estimatedGuards), 14, 194);
  }
  if (quotation.additionalNotes) {
    doc.setFillColor(240, 240, 240);
    doc.rect(14, 203, 182, 8, 'F');
    doc.setFont(undefined, 'bold');
    doc.text('NOTAS ADICIONALES', 18, 209);
    doc.setFont(undefined, 'normal');
    doc.text(String(quotation.additionalNotes), 14, 218, { maxWidth: 180 });
  }
  doc.setFillColor(30, 58, 138);
  doc.rect(0, 270, 210, 27, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.text('Mix Seguridad - info@mixseguridad.com - +57 300 123 4567', 105, 283, { align: 'center' });
  doc.text('Bogota, Colombia', 105, 290, { align: 'center' });
  doc.save('Cotizacion-' + qId.slice(0, 8) + '.pdf');
}

export function generateContractPDF(contract: any) {
  const doc = new jsPDF();
  doc.setFillColor(30, 58, 138);
  doc.rect(0, 0, 210, 40, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.text('MIX SEGURIDAD', 105, 20, { align: 'center' });
  doc.setFontSize(12);
  doc.text('Seguridad Integral que Protege su Patrimonio', 105, 30, { align: 'center' });
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(18);
  doc.text('CONTRATO DE SERVICIOS', 105, 55, { align: 'center' });
  doc.setFontSize(11);
  doc.text('Numero de Contrato: ' + String(contract.contractNumber || 'N/A'), 14, 70);
  doc.text('Fecha de Inicio: ' + new Date(contract.startDate || Date.now()).toLocaleDateString('es-CO'), 14, 78);
  const endDateText = contract.endDate ? new Date(contract.endDate).toLocaleDateString('es-CO') : 'Indefinido';
  doc.text('Fecha de Fin: ' + endDateText, 14, 86);
  doc.text('Estado: ' + String(contract.status || 'ACTIVE'), 14, 94);
  if (contract.company) {
    doc.setFillColor(240, 240, 240);
    doc.rect(14, 103, 182, 8, 'F');
    doc.setFont(undefined, 'bold');
    doc.text('DATOS DE LA EMPRESA', 18, 109);
    doc.setFont(undefined, 'normal');
    doc.text('Empresa: ' + String(contract.company.name || ''), 14, 120);
    doc.text('NIT: ' + String(contract.company.nit || ''), 14, 128);
  }
  doc.setFillColor(240, 240, 240);
  doc.rect(14, 137, 182, 8, 'F');
  doc.setFont(undefined, 'bold');
  doc.text('DESCRIPCION DEL SERVICIO', 18, 143);
  doc.setFont(undefined, 'normal');
  doc.text(String(contract.serviceDescription || ''), 14, 153, { maxWidth: 180 });
  doc.setFillColor(240, 240, 240);
  doc.rect(14, 170, 182, 8, 'F');
  doc.setFont(undefined, 'bold');
  doc.text('VALOR DEL CONTRATO', 18, 176);
  doc.setFont(undefined, 'normal');
  doc.text('Valor Mensual: $' + Number(contract.monthlyValue || 0).toLocaleString('es-CO') + ' COP', 14, 187);
  doc.setFillColor(30, 58, 138);
  doc.rect(0, 270, 210, 27, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.text('Mix Seguridad - info@mixseguridad.com - +57 300 123 4567', 105, 283, { align: 'center' });
  doc.text('Bogota, Colombia', 105, 290, { align: 'center' });
  doc.save('Contrato-' + String(contract.contractNumber || 'N/A') + '.pdf');
}

export function generateReportPDF(report: any) {
  const doc = new jsPDF();
  doc.setFillColor(30, 58, 138);
  doc.rect(0, 0, 210, 40, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.text('MIX SEGURIDAD', 105, 20, { align: 'center' });
  doc.setFontSize(12);
  doc.text('Seguridad Integral que Protege su Patrimonio', 105, 30, { align: 'center' });
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(18);
  doc.text('REPORTE DE SEGURIDAD', 105, 55, { align: 'center' });
  doc.setFontSize(11);
  doc.text('Titulo: ' + String(report.title || ''), 14, 70);
  doc.text('Tipo: ' + formatReportType(String(report.reportType || '')), 14, 78);
  doc.text('Fecha: ' + new Date(report.reportDate || Date.now()).toLocaleDateString('es-CO'), 14, 86);
  doc.text('Estado: ' + String(report.status || 'DRAFT'), 14, 94);
  doc.text('Ubicacion: ' + String(report.location || ''), 14, 102);
  if (report.contract) {
    doc.setFillColor(240, 240, 240);
    doc.rect(14, 111, 182, 8, 'F');
    doc.setFont(undefined, 'bold');
    doc.text('DATOS DEL CONTRATO', 18, 117);
    doc.setFont(undefined, 'normal');
    doc.text('Contrato: ' + String(report.contract.contractNumber || 'N/A'), 14, 128);
    if (report.contract.company) {
      doc.text('Empresa: ' + String(report.contract.company.name || ''), 14, 136);
    }
  }
  doc.setFillColor(240, 240, 240);
  doc.rect(14, 145, 182, 8, 'F');
  doc.setFont(undefined, 'bold');
  doc.text('DESCRIPCION DEL REPORTE', 18, 151);
  doc.setFont(undefined, 'normal');
  doc.text(String(report.description || ''), 14, 161, { maxWidth: 180 });
  doc.setFillColor(30, 58, 138);
  doc.rect(0, 270, 210, 27, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.text('Mix Seguridad - info@mixseguridad.com - +57 300 123 4567', 105, 283, { align: 'center' });
  doc.text('Bogota, Colombia', 105, 290, { align: 'center' });
  const rId = String(report.id || 'unknown');
  doc.save('Reporte-' + rId.slice(0, 8) + '.pdf');
}

export function generateInvoicePDF(invoice: any) {
  const doc = new jsPDF();
  doc.setFillColor(30, 58, 138);
  doc.rect(0, 0, 210, 40, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.text('MIX SEGURIDAD', 105, 20, { align: 'center' });
  doc.setFontSize(12);
  doc.text('Seguridad Integral que Protege su Patrimonio', 105, 30, { align: 'center' });
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(20);
  doc.text('FACTURA', 105, 55, { align: 'center' });
  doc.setFontSize(12);
  doc.text('N ' + String(invoice.invoiceNumber || 'N/A'), 105, 65, { align: 'center' });
  doc.setFontSize(11);
  doc.text('Fecha de Emision: ' + new Date(invoice.issueDate || Date.now()).toLocaleDateString('es-CO'), 14, 80);
  doc.text('Fecha de Vencimiento: ' + new Date(invoice.dueDate || Date.now()).toLocaleDateString('es-CO'), 14, 88);
  doc.text('Estado: ' + String(invoice.status || 'PENDING'), 14, 96);
  if (invoice.contract && invoice.contract.company) {
    doc.setFillColor(240, 240, 240);
    doc.rect(14, 105, 182, 8, 'F');
    doc.setFont(undefined, 'bold');
    doc.text('DATOS DEL CLIENTE', 18, 111);
    doc.setFont(undefined, 'normal');
    doc.text('Empresa: ' + String(invoice.contract.company.name || ''), 14, 122);
    doc.text('NIT: ' + String(invoice.contract.company.nit || ''), 14, 130);
    doc.text('Contrato: ' + String(invoice.contract.contractNumber || 'N/A'), 14, 138);
  }
  doc.setFillColor(240, 240, 240);
  doc.rect(14, 147, 182, 8, 'F');
  doc.setFont(undefined, 'bold');
  doc.text('DETALLE', 18, 153);
  doc.setFont(undefined, 'normal');
  doc.text('Concepto:', 14, 164);
  doc.setFont(undefined, 'bold');
  doc.text('Servicio de seguridad mensual', 14, 172);
  doc.setFillColor(230, 240, 255);
  doc.rect(14, 182, 182, 15, 'F');
  doc.setFont(undefined, 'bold');
  doc.text('VALOR TOTAL:', 14, 192);
  doc.text('$' + Number(invoice.value || 0).toLocaleString('es-CO') + ' COP', 100, 192);
  doc.setFont(undefined, 'normal');
  doc.setFontSize(10);
  doc.text('Informacion para pago:', 14, 210);
  doc.text('Banco: Bancolombia', 14, 218);
  doc.text('Cuenta de Ahorros: 123-456789-00', 14, 226);
  doc.text('Titular: Mix Seguridad SAS', 14, 234);
  doc.setFillColor(30, 58, 138);
  doc.rect(0, 270, 210, 27, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.text('Mix Seguridad - info@mixseguridad.com - +57 300 123 4567', 105, 283, { align: 'center' });
  doc.text('Bogota, Colombia', 105, 290, { align: 'center' });
  doc.save('Factura-' + String(invoice.invoiceNumber || 'N/A') + '.pdf');
}

function formatServiceType(type: string): string {
  const types: Record<string, string> = {
    'PHYSICAL_SURVEILLANCE': 'Vigilancia Fisica',
    'ESCORTS': 'Escoltas',
    'ELECTRONIC_SECURITY': 'Seguridad Electronica',
    'MONITORING': 'Monitoreo 24/7',
    'CONSULTING': 'Consultoria',
    'MIXED': 'Servicio Mixto',
  };
  return types[type] || type;
}

function formatPropertyType(type: string): string {
  const types: Record<string, string> = {
    'RESIDENTIAL_COMPLEX': 'Conjunto Residencial',
    'SHOPPING_CENTER': 'Centro Comercial',
    'OFFICE_BUILDING': 'Edificio de Oficinas',
    'WAREHOUSE': 'Bodega',
    'EVENT': 'Evento Temporal',
    'OTHER': 'Otro',
  };
  return types[type] || type;
}

function formatReportType(type: string): string {
  const types: Record<string, string> = {
    'DAILY_NOVELTY': 'Novedad Diaria',
    'INCIDENT': 'Incidente',
    'MONTHLY_SUMMARY': 'Resumen Mensual',
    'MAINTENANCE': 'Mantenimiento',
  };
  return types[type] || type;
}