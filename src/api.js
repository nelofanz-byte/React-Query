import axios from "axios";

export const buscarTarefas = async() => {
    const resposta = await axios.get("https://jsonplaceholder.typicode.com/todos")
    return resposta.data;
}
