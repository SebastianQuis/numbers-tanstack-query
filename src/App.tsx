import './App.css'
import { useRandom } from './hooks/useRandom';


function App() {
  // aca pueden haber varios hooks de useQuery
  const { randomQuery } = useRandom();

  return (

    <>
      <h1>{randomQuery.isLoading ? 'Cargando...' : `Numero: ${randomQuery.data}`}</h1>

      <p>{randomQuery.error}</p>

      <button disabled={randomQuery.isLoading} onClick={() => randomQuery.refetch()}>
        Nuevo numero
      </button>
    </>
  )
}

export default App
