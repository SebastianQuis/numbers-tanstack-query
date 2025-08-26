import { useQuery } from '@tanstack/react-query';

const fetchNumber = async (): Promise<number> => {
    const resp = await fetch('https://www.random.org/integers/?num=1&min=1&max=5&col=1&base=10&format=plain&rnd=new')
        .then(response => response.json())

    return Number(resp);
}

function RandomUser() {
    const {
        data: number,
    } = useQuery<number, string>({
        queryKey: ['number'],
        queryFn: fetchNumber,
    })

    return (
        <>
            <h1>Numero random: {number}</h1>
        </>
    )
}

export default RandomUser
