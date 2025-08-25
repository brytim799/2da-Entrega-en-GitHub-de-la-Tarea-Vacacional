import Bodega from "./Cl_Bodega";

export default class Cl_Reporte {
    private _menorCosto: number = Infinity;
    private _bodegaMenorCosto: string = "";
    private _acPrecioTotal: number = 0;
    constructor() {}
    procesarBodega(bodega: Bodega): void {
        if (bodega.precioKgCarne() < this._menorCosto) {
            this._menorCosto = bodega.precioKgCarne();
            this._bodegaMenorCosto = bodega.nombreBodega;
        }
        this._acPrecioTotal += bodega.precioKgCarne();
    }

    mejorPrecioBodega(): string {
        return this._bodegaMenorCosto + " con un precio de " + this._menorCosto + "$ el Kg";
    }
    precioTotal(): number {
        return this._acPrecioTotal;
    }
}