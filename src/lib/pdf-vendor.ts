// jsPDF y su plugin de tablas, empaquetados con la app en vez de cargarlos desde un CDN.
// El código de facturas, recibos y reportes usa `window.jspdf.jsPDF` y `doc.autoTable(...)`,
// así que se exponen con esa misma forma.
import { jsPDF } from 'jspdf';
import { applyPlugin } from 'jspdf-autotable';

applyPlugin(jsPDF);

const w = window as any;
w.jspdf = { jsPDF };
w.jsPDF = jsPDF;
