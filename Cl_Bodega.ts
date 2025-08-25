export default class Cl_Bodega {
    private _nombreBodega: string;
    private _carne: number;
    private _costo: number;

    constructor(nombreBodega: string, carne: number, costo: number) {
        this._nombreBodega = nombreBodega;
        this._carne = carne;
        this._costo = costo;
    }
    set nombreBodega(nombreBodega: string) {
        this._nombreBodega = nombreBodega;
    }
    get nombreBodega(): string {
        return this._nombreBodega;
    }
    set carne(carne: number) {
        this._carne = carne;
    }
    get carne(): number {
        return this._carne;
    }
    set costo(costo: number) {
        this._costo = costo;
    }
    get costo(): number {
        return this._costo;
    }

    precioKgCarne(): number {
        return (1000 * this._costo) / this._carne;
    }
}