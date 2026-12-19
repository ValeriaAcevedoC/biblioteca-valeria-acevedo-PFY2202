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

import EstadoConsulta from '../../../components/EstadoConsulta'

describe('Componente EstadoConsulta', () => {
  test('muestra el indicador durante la carga', () => {
    render(
      <EstadoConsulta cargando={true}>
        <p>Contenido de la biblioteca</p>
      </EstadoConsulta>,
    )

    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  test('muestra un mensaje de carga personalizado', () => {
    render(
      <EstadoConsulta
        cargando={true}
        mensajeCarga="Cargando catálogo..."
      />,
    )

    expect(
      screen.getByText('Cargando catálogo...'),
    ).toBeInTheDocument()
  })

  test('oculta el contenido mientras está cargando', () => {
    render(
      <EstadoConsulta cargando={true}>
        <p>Contenido de la biblioteca</p>
      </EstadoConsulta>,
    )

    expect(
      screen.queryByText('Contenido de la biblioteca'),
    ).not.toBeInTheDocument()
  })

  test('muestra el mensaje cuando ocurre un error', () => {
    render(
      <EstadoConsulta
        cargando={false}
        error={new Error('Error de conexión')}
      />,
    )

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Error de conexión',
    )
  })

  test('oculta el contenido cuando existe un error', () => {
    render(
      <EstadoConsulta
        cargando={false}
        error={new Error('Error temporal')}
      >
        <p>Contenido de la biblioteca</p>
      </EstadoConsulta>,
    )

    expect(
      screen.queryByText('Contenido de la biblioteca'),
    ).not.toBeInTheDocument()
  })

  test('permite reintentar una consulta fallida', () => {
    const reintentar = jest.fn()

    render(
      <EstadoConsulta
        cargando={false}
        error={new Error('Error temporal')}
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

  test('muestra el contenido cuando la consulta es exitosa', () => {
    render(
      <EstadoConsulta
        cargando={false}
        error={null}
      >
        <p>Contenido de la biblioteca</p>
      </EstadoConsulta>,
    )

    expect(
      screen.getByText('Contenido de la biblioteca'),
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('status'),
    ).not.toBeInTheDocument()

    expect(
      screen.queryByRole('alert'),
    ).not.toBeInTheDocument()
  })

  test('prioriza el estado de carga sobre el error', () => {
    render(
      <EstadoConsulta
        cargando={true}
        error={new Error('Error anterior')}
      />,
    )

    expect(screen.getByRole('status')).toBeInTheDocument()

    expect(
      screen.queryByRole('alert'),
    ).not.toBeInTheDocument()
  })
})