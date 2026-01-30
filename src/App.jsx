import "./App.css"
import {useQuery} from "@tanstack/react-query"
import {buscarTarefas} from "./api"

function App() {
    const {data, isLoading, isError} = useQuery({
        queryKey: ["tarefas"],
        queryFn: buscarTarefas,
    })

    if (isLoading){
        return <h1>Carregando Tarefas. . .</h1>}
    
    if (isError){
        return <h1>Algo deu errado.</h1>
    }

    if (data && !Array.isArray(data)) {
    return (
      <div>
        <h1>Ops! Não recebemos uma lista.</h1>
        <p>Veja o que chegou da API:</p>
        <pre>{JSON.stringify(data, null, 2)}</pre>
      </div>
    )
  }

    return (
        <div class="container">
            <h1> Lista de Tarefas</h1>
            <ul>
                {data?.map?.((tarefa) => (
                    <li key={tarefa.id}>
                        {tarefa.title}
                    </li>
                ))}
            </ul>
        </div>
    )

    }


export default App