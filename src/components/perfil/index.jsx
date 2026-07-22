import styles from './Perfil.module.css';

// para passar as propriedades, precisamos usar o props como argumento e a partir disso vamos ter acesso ao objeto e aos atributos.
 // Usamos essa declaração '({ endereco, nome })' para atribuir props a endereco e nome
//  Assim não é necessário utilizar props.endereco ou props.nome, apenas endereco e nome diretamente.
const Perfil = ({ nomeUsuario }) => {

    return (
        <header className={styles.header}>
            {/* Com o comando abaixo, conseguimos converter um objeto em uma string 
            e com isso os objetos na tela passam a serem exibidos como uma string*/}
            {/* {JSON.stringify(props)} */}
            <img className={styles.avatar} src={`https://github.com/${nomeUsuario}.png`}/>
            <h1 className={styles.name}>
                {nomeUsuario}
            </h1>
        </header>
    )
}

export default Perfil