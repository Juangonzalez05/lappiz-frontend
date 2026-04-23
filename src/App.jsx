import { useState } from 'react'
import RegisterForm from './components/RegisterForm'
import PeopleList from './components/PeopleList'

function App() {
  
  const [refreshCount, setRefreshCount] = useState(0)

  const handleRegisterSuccess = () => {
    setRefreshCount((prev) => prev + 1)
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <RegisterForm onRegisterSuccess={handleRegisterSuccess} />
      <PeopleList refresh={refreshCount} />
    </div>
  )
}

export default App