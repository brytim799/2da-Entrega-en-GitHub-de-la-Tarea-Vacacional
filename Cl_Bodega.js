export default class Cl_Bodega {
    constructor(nombreBodega, carne, costo) {
        this._nombreBodega = nombreBodega;
        this._carne = carne;
        this._costo = costo;
    }
    set nombreBodega(nombreBodega) {
        this._nombreBodega = nombreBodega;
    }
    get nombreBodega() {
        return this._nombreBodega;
    }
    set carne(carne) {
        this._carne = carne;
    }
    get carne() {
        return this._carne;
    }
    set costo(costo) {
        this._costo = costo;
    }
    get costo() {
        return this._costo;
    }
    precioKgCarne() {
        return (1000 * this._costo) / this._carne;
    }
}
