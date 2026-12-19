import { describe, test, expect } from '@jest/globals'
import { screen, fireEvent } from '@testing-library/react'
import FiltroGeneros from '../../../../components/libros/FiltroGeneros'
import { renderConStore } from '../../../helpers/renderConStore'

describe('Componente FiltroGeneros', () => {
  const generos = [
    { id: 'fantasia', nombre: 'Fantasía' },
    { id: 'romance', nombre: 'Romance' },
    { id: 'misterio', nombre: 'Misterio' },
    { id: 'ciencia-ficcion', nombre: 'Ciencia ficción' },
  ]

  test('muestra el encabezado de géneros literarios', () => {
    renderConStore(<FiltroGeneros generos={generos} />)

    expect(
      screen.getByRole('heading', {
        name: 'Géneros literarios',
      }),
    ).toBeInTheDocument()
  })

  test('muestra todos los géneros disponibles', () => {
    renderConStore(<FiltroGeneros generos={generos} />)

    expect(screen.getAllByRole('button')).toHaveLength(5)

    generos.forEach(({ nombre }) => {
      expect(
        screen.getByRole('button', { name: nombre }),
      ).toBeInTheDocument()
    })
  })

  test('selecciona Todos de forma predeterminada', () => {
    renderConStore(<FiltroGeneros generos={generos} />)

    expect(
      screen.getByRole('button', { name: 'Todos' }),
    ).toHaveAttribute('aria-pressed', 'true')
  })

  test('actualiza Redux al seleccionar un género', () => {
    const { store } = renderConStore(
      <FiltroGeneros generos={generos} />,
    )

    fireEvent.click(
      screen.getByRole('button', { name: 'Fantasía' }),
    )

    expect(
      store.getState().biblioteca.generoSeleccionado,
    ).toBe('fantasia')
  })

  test('actualiza el estado accesible del filtro seleccionado', () => {
    renderConStore(<FiltroGeneros generos={generos} />)

    fireEvent.click(
      screen.getByRole('button', { name: 'Romance' }),
    )

    expect(
      screen.getByRole('button', { name: 'Romance' }),
    ).toHaveAttribute('aria-pressed', 'true')

    expect(
      screen.getByRole('button', { name: 'Todos' }),
    ).toHaveAttribute('aria-pressed', 'false')
  })

  test('respeta el género inicial almacenado en Redux', () => {
    renderConStore(
      <FiltroGeneros generos={generos} />,
      {
        preloadedState: {
          biblioteca: {
            generoSeleccionado: 'misterio',
          },
        },
      },
    )

    expect(
      screen.getByRole('button', { name: 'Misterio' }),
    ).toHaveAttribute('aria-pressed', 'true')
  })

  test('permite restablecer el filtro seleccionando Todos', () => {
    const { store } = renderConStore(
      <FiltroGeneros generos={generos} />,
    )

    fireEvent.click(
      screen.getByRole('button', { name: 'Fantasía' }),
    )

    fireEvent.click(
      screen.getByRole('button', { name: 'Todos' }),
    )

    expect(
      store.getState().biblioteca.generoSeleccionado,
    ).toBe('Todos')
  })

  test('muestra Todos aunque no existan géneros', () => {
    renderConStore(<FiltroGeneros generos={[]} />)

    expect(screen.getAllByRole('button')).toHaveLength(1)

    expect(
      screen.getByRole('button', { name: 'Todos' }),
    ).toBeInTheDocument()
  })
})