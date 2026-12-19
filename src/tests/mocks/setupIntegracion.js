import {
  beforeAll,
  beforeEach,
  afterEach,
  afterAll,
} from '@jest/globals'

import { server } from '../../mocks/server'
import { cacheConsultas } from '../../utils/cacheConsultas'

beforeAll(() => {
  server.listen({
    onUnhandledRequest: 'error',
  })
})

beforeEach(() => {
  cacheConsultas.limpiar()
})

afterEach(() => {
  server.resetHandlers()
  cacheConsultas.limpiar()
})

afterAll(() => {
  server.close()
})