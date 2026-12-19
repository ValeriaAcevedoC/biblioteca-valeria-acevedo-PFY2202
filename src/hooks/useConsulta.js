import { useCallback, useEffect, useState } from 'react'
import { cacheConsultas } from '../utils/cacheConsultas'
import { gestorPeticiones } from '../utils/peticionesPendientes'
import { ejecutarConsulta } from '../utils/ejecutarConsulta'

export function useConsulta(
  clave,
  consulta,
  opciones = {},
) {
  const {
    cache = cacheConsultas,
    gestor = gestorPeticiones,
  } = opciones

  const [intento, setIntento] = useState(0)

  const [resultado, setResultado] = useState({
    clave: null,
    intento: -1,
    datos: null,
    error: null,
  })

  useEffect(() => {
    let vigente = true

    ejecutarConsulta({
      clave,
      consulta,
      cache,
      gestor,
    })
      .then((datos) => {
        if (vigente) {
          setResultado({
            clave,
            intento,
            datos,
            error: null,
          })
        }
      })
      .catch((error) => {
        if (vigente) {
          setResultado({
            clave,
            intento,
            datos: null,
            error,
          })
        }
      })

    return () => {
      vigente = false
    }
  }, [clave, consulta, cache, gestor, intento])

  const reintentar = useCallback(() => {
    cache.invalidar(clave)
    setIntento((anterior) => anterior + 1)
  }, [cache, clave])

  const cargando =
    resultado.clave !== clave ||
    resultado.intento !== intento

  return {
    datos: cargando ? null : resultado.datos,
    error: cargando ? null : resultado.error,
    cargando,
    reintentar,
  }
}