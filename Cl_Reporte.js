export default class Cl_Reporte {
    constructor() {
        this._menorCosto = Infinity;
        this._bodegaMenorCosto = "";
        this._acPrecioTotal = 0;
    }
    procesarBodega(bodega) {
        if (bodega.precioKgCarne() < this._menorCosto) {
            this._menorCosto = bodega.precioKgCarne();
            this._bodegaMenorCosto = bodega.nombreBodega;
        }
        this._acPrecioTotal += bodega.precioKgCarne();
    }
    mejorPrecioBodega() {
        return this._bodegaMenorCosto + " con un precio de " + this._menorCosto + "$ el Kg";
    }
    precioTotal() {
        return this._acPrecioTotal;
    }
}
