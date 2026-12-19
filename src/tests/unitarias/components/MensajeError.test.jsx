import {
  describe,
  test,
  expect,
  jest,
} from '@jest/globals'

import {
  render,
  screen,
  fireEvent,
} from '@testing-library/react'

import MensajeError from '../../../components/MensajeError'

describe('Componente MensajeError', () => {
  test('muestra el encabezado del error', () => {
    render(<MensajeError mensaje="Error de conexión" />)

    expect(
      screen.getByRole('heading', {
        name: 'No pudimos cargar la información',
      }),
    ).toBeInTheDocument()
  })

  test('muestra el mensaje recibido', () => {
    render(
      <MensajeError mensaje="No fue posible conectar con el servidor." />,
    )

    expect(
      screen.getByText(
        'No fue posible conectar con el servidor.',
      ),
    ).toBeInTheDocument()
  })

  test('utiliza el rol accesible alert', () => {
    render(<MensajeError mensaje="Error temporal" />)

    expect(screen.getByRole('alert')).toBeInTheDocument()
  })

  test('muestra el botón cuando existe una función de reintento', () => {
    render(
      <MensajeError
        mensaje="Error temporal"
        reintentar={jest.fn()}
      />,
    )

    expect(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    ).toBeInTheDocument()
  })

  test('no muestra el botón si no existe una función de reintento', () => {
    render(<MensajeError mensaje="Error permanente" />)

    expect(
      screen.queryByRole('button', {
        name: 'Reintentar',
      }),
    ).not.toBeInTheDocument()
  })

  test('ejecuta la función al presionar Reintentar', () => {
    const reintentar = jest.fn()

    render(
      <MensajeError
        mensaje="Error temporal"
        reintentar={reintentar}
      />,
    )

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    )

    expect(reintentar).toHaveBeenCalledTimes(1)
  })
})