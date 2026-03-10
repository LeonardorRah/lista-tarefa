import { useContext, useEffect, useState } from "react";
import Tarefa from "./Tarefa"
import { useInput } from "../hooks/useinput";
import { UserContext } from "../context/UserContext";
import styles from './ListaTarefas.module.css';


const API_URL = 'https://crudcrud.com/api/e3b4da205eb0423f9c4404bf38ceaa39/tarefas'

function ListaTarefas() {

  const [tarefas, setTarefas] = useState([]);
  const tarefa = useInput();
  const {usuario} = useContext(UserContext);

  useEffect(()=>{
    fetch(API_URL)
    .then(res => res.json())
    .then(dados => setTarefas(dados))
    .catch(error => console.error("Erro ao buscar tarefas:",error))
  },[])

  const handleSubmit = (e) => {
    e.preventDefault();

    if(tarefa === '') return;

    const nova = {usuario: usuario.nome, texto: tarefa.valor}
    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json'},
      body: JSON.stringify(nova)
    })
    .then(res => res.json())
    .then(tarefaCriada => {
      setTarefas([...tarefas, tarefaCriada]);
      tarefa.limpar();
    })
    .catch(error => console.error("Erro ao buscar tarefas:",error))

    

  }

  return (
      <>
        <form className={styles.form} onSubmit={handleSubmit}>
          <input className={styles.input} type="text" placeholder="Digite uma nova tarefa" 
            value={tarefa.valor}
            onChange={tarefa.onChange}
          />
          <button className={styles.button} type="submit">Adicionar Tarefa</button>
        </form>
          <ul className={styles.list}>
            {tarefas
            .filter(tarefa => tarefa.usuario === usuario.nome)
            .map(tarefa => <Tarefa key={tarefa._id} texto={tarefa.texto}/>)}
          </ul>
      </>
  )
}

export default ListaTarefas;