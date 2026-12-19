export class ErrorApi extends Error {
  constructor(mensaje, codigo, estado = null) {
    super(mensaje)

    this.name = 'ErrorApi'
    this.codigo = codigo
    this.estado = estado
  }
}