import Cl_Bodega from "./Cl_Bodega.js";
import Cl_Reporte from "./Cl_Reporte.js";

const bodega1: Cl_Bodega = new Cl_Bodega("La Esquina ", 500, 150);
const bodega2: Cl_Bodega = new Cl_Bodega("La Viejita ", 400, 132);
const bodega3: Cl_Bodega = new Cl_Bodega("Mini Market ", 800, 400);
const bodega4: Cl_Bodega = new Cl_Bodega("Al Frente ", 200, 120);

const reporte: Cl_Reporte = new Cl_Reporte();
reporte.procesarBodega(bodega1);
reporte.procesarBodega(bodega2);
reporte.procesarBodega(bodega3);
reporte.procesarBodega(bodega4);

const salida: HTMLElement | null = document.getElementById("salida");
if (salida !== null) {
    salida.innerHTML = `<h1>Pruebas de Carne</h1> <br>
                        La bodega ${bodega1.nombreBodega} tiene un precio por Kg de carne de: ${bodega1.precioKgCarne()}$ <br>
                        La bodega ${bodega2.nombreBodega} tiene un precio por Kg de carne de: ${bodega2.precioKgCarne()}$ <br>
                        La bodega ${bodega3.nombreBodega} tiene un precio por Kg de carne de: ${bodega3.precioKgCarne()}$ <br>
                        La bodega ${bodega4.nombreBodega} tiene un precio por Kg de carne de: ${bodega4.precioKgCarne()}$ <br> <br>
                        La bodega con mejor precio es: ${reporte.mejorPrecioBodega()} <br>
                        El precio total de las bodegas es: ${reporte.precioTotal()}$ <br>`;
}
else {
    console.error("La información ingresada no es valida.");
}