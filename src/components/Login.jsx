import { useContext } from "react";
import { useInput } from "../hooks/useinput";
import { UserContext } from "../context/UserContext";
import styles from "./Login.module.css"


function Login(){
    const nomeDoUsuario = useInput();
    const {setUsuario} = useContext(UserContext)
    const handleLogin = (e) =>{
        e.preventDefault();
        //Validar
        setUsuario({nome: nomeDoUsuario.valor, estaLogado: true})
    }
    return(
        <form className={styles.form} onSubmit={handleLogin}>
            <input className={styles.input} type="text"
            placeholder="Digite seu nome."
            value={nomeDoUsuario.valor}
            onChange={nomeDoUsuario.onChange}/>
            <button className={styles.button} type="submit">Entrar</button>
        </form>
    )
}

export default Login;