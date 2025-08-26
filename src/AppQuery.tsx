import './App.css'
import { useQuery } from '@tanstack/react-query';

const fetchNumber = async (): Promise<number> => {
  throw 'no se pudo obtener el número';
  const resp = await fetch('https://www.random.org/integers/?num=1&min=1&max=5&col=1&base=10&format=plain&rnd=new')
    .then(response => response.json())

  return Number(resp);
}

function AppQuery() {

  const {
    data: number,
    isLoading,
    error,
    refetch,
    // isFetching //sirve para saber si se esta haciendo fetch, pero no es la primera vez
  } = useQuery<number, string>({
    queryKey: ['number'],
    queryFn: fetchNumber,
    // staleTime: 0, //tiempo que va a estar en cache
    // refetchOnWindowFocus: false, //no hace refetch cuando se enfoca la ventana
    // retry: false, // intenta 3 veces por defecto
  })

  return (
    <>
      <h1>{isLoading ? 'Cargando...' : `Numero: ${number}`}</h1>

      {/* <RandomUser /> */}

      <p>{error}</p>

      <button disabled={isLoading} onClick={() => refetch()}>
        Nuevo numero
      </button>

    </>
  )
}

export default AppQuery
