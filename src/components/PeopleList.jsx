import { useEffect, useState } from 'react'
import { getPeople } from '../services/api'  // ← importar el servicio

function PeopleList({ refresh }) {
  const [personas, setPersonas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchPersonas = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await getPeople()  // ← una línea limpia
      setPersonas(data)
    } catch (err) {
      setError('No se pudo cargar la lista de interesados.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPersonas()
  }, [refresh])

  return (
    <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-lg p-8">
      <h2 className="text-xl font-bold text-blue-700 mb-4 text-center">
        Interesados Registrados
      </h2>

      {loading && (
        <p className="text-center text-gray-400">Cargando...</p>
      )}

      {error && (
        <p className="text-center text-red-500 text-sm">{error}</p>
      )}

      {!loading && !error && personas.length === 0 && (
        <p className="text-center text-gray-400 text-sm">
          Aún no hay interesados registrados.
        </p>
      )}

      {!loading && !error && personas.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="py-2 px-4 rounded-tl-lg">#</th>
                <th className="py-2 px-4">Nombre</th>
                <th className="py-2 px-4 rounded-tr-lg">Correo</th>
              </tr>
            </thead>
            <tbody>
              {personas.map((persona, index) => (
                <tr
                  key={index}
                  className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}
                >
                  <td className="py-2 px-4 text-gray-500">{index + 1}</td>
                  <td className="py-2 px-4 font-medium text-gray-700">{persona.name}</td>
                  <td className="py-2 px-4 text-gray-500">{persona.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default PeopleList