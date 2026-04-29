/** Control de acceso vehicular. */
export const vehiculos = [
  { id: 'V-001', placa: 'AC-234-AB', tipo: 'Particular', conductor: 'Pedro Ramírez',     entrada: '08:15', salida: '12:30', motivo: 'Visita paciente Hab. 301', estado: 'salió' },
  { id: 'V-002', placa: 'BD-567-CD', tipo: 'Particular', conductor: 'Carmen López',       entrada: '09:00', salida: '—',     motivo: 'Visita paciente Hab. 410', estado: 'dentro' },
  { id: 'V-003', placa: 'AMB-001',   tipo: 'Ambulancia', conductor: 'Operador Ramos',     entrada: '09:45', salida: '10:15', motivo: 'Traslado paciente desde clínica X', estado: 'salió' },
  { id: 'V-004', placa: 'EF-890-GH', tipo: 'Particular', conductor: 'Manuel Vargas',      entrada: '10:20', salida: '—',     motivo: 'Cita externa',             estado: 'dentro' },
  { id: 'V-005', placa: 'PROV-003',  tipo: 'Proveedor',  conductor: 'Distribuidora Sur',  entrada: '11:00', salida: '11:45', motivo: 'Entrega de insumos médicos', estado: 'salió' },
  { id: 'V-006', placa: 'IJ-123-KL', tipo: 'Particular', conductor: 'Lucía Méndez',       entrada: '11:30', salida: '—',     motivo: 'Acompañante paciente',     estado: 'dentro' },
  { id: 'V-007', placa: 'AMB-002',   tipo: 'Ambulancia', conductor: 'Operador Pérez',     entrada: '13:10', salida: '13:45', motivo: 'Traslado a otro centro',   estado: 'salió' },
  { id: 'V-008', placa: 'MN-456-OP', tipo: 'Particular', conductor: 'Roberto Suárez',     entrada: '14:00', salida: '—',     motivo: 'Familiar paciente UCI',    estado: 'dentro' },
  { id: 'V-009', placa: 'PROV-007',  tipo: 'Proveedor',  conductor: 'Lab. Bayer',         entrada: '15:20', salida: '15:50', motivo: 'Entrega medicamentos',     estado: 'salió' },
  { id: 'V-010', placa: 'QR-789-ST', tipo: 'Particular', conductor: 'Patricia Vega',      entrada: '16:00', salida: '—',     motivo: 'Visita paciente',           estado: 'dentro' }
];
