import { useState } from 'react';
import styles from './FormUsuario.module.css';

const FormUsuario = ({ aoPesquisar }) => {
    const [usuario, setUsuario] = useState('');

    const pesquisarUsuario = (event) => {
        event.preventDefault();

        if (!usuario.trim()) {
            return;
        }

        aoPesquisar(usuario.trim());
    };

    return (
        <div className={styles.container}>
            <h1>GitHub Explorer</h1>

            <p>
                Digite um usuário do GitHub para visualizar seus repositórios
            </p>

            <form
                className={styles.searchForm}
                onSubmit={pesquisarUsuario}
            >
                <input
                    type="text"
                    placeholder="Ex: facebook, microsoft, octocat..."
                    value={usuario}
                    onChange={(event) => setUsuario(event.target.value)}
                />

                <button type="submit">
                    Buscar
                </button>
            </form>
        </div>
    );
};

export default FormUsuario;