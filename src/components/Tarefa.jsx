import { memo, useState, useEffect } from "react";
// import './Tarefa.css';
import styles from "./Tarefa.module.css";

function Tarefa({texto}){

    const [concluida, setConcluida] = useState(false);

    const alternarConcluida = () => {
        setConcluida(!concluida);
    }

    return(
        <li className={styles.item}>
            <input type="checkbox" onChange={alternarConcluida} /> 
            <span className={ concluida ? styles.concluida : ''}>{texto}</span>
            <button className={styles.alerta}>Remover</button>
        </li>
    )
}

export default memo(Tarefa);