import { useState } from 'react'
import { addPerson } from '../services/api'  

function RegisterForm({ onRegisterSuccess }) {
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [loading, setLoading] = useState(false)
  const [mensaje, setMensaje] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMensaje(null)

    try {
      await addPerson({ nombre, correo })  

      setNombre('')
      setCorreo('')
      setMensaje({ tipo: 'exito', texto: '✅ Registro exitoso' })
      if (onRegisterSuccess) onRegisterSuccess()

    } catch (error) {
      setMensaje({ tipo: 'error', texto: '❌ Error al registrar. Intenta de nuevo.' })
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-lg p-8 mb-10">
      <h1 className="text-2xl font-extrabold text-center text-blue-900 mb-6 leading-tight tracking-wide ">
        Registro De Interesados En La Demo De Lappiz LowCode
      </h1>

      <form onSubmit={handleSubmit} autoComplete="o3" className="flex flex-col gap-4">

        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-gray-600">Nombre</label>
          <input
            type="text"
            placeholder="Escribe tu nombre completo"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-gray-600">Correo electrónico</label>
          <input
            type="email"
            placeholder="ejemplo@correo.com"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold py-2 rounded-lg transition"
        >
          {loading ? 'Registrando...' : 'Registrar'}
        </button>

        {mensaje && (
          <p className={`text-center text-sm font-medium ${
            mensaje.tipo === 'exito' ? 'text-green-600' : 'text-red-500'
          }`}>
            {mensaje.texto}
          </p>
        )}

      </form>
    </div>
  )
}

export default RegisterForm