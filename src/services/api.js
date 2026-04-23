const BASE_URL = import.meta.env.VITE_API_URL

export const addPerson = async ({ nombre, correo }) => {
  const response = await fetch(`${BASE_URL}/addPerson`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name: nombre, email: correo }),
  })

  if (!response.ok) {
    throw new Error('Error al registrar la persona')
  }

  return response.json()
}

export const getPeople = async () => {
  const response = await fetch(`${BASE_URL}/getPeople`)

  if (!response.ok) {
    throw new Error('Error al obtener la lista')
  }

  return response.json()
}