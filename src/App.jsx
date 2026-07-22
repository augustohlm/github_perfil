import { useState } from "react";

import Perfil from "./components/perfil";
import FormUsuario from "./components/FormUsuario";
import ReposList from "./components/ReposList";


function App() {
    // const [formularioEstaVisivel, setFormularioEstaVisivel] = useState(true);
    const [nomeUsuario, setNomeUsuario] = useState('')

    return(
      <>
      {/* Dentro dos componentes "tags (ex: <Perfil  />)" podemos passar propriedades coforme mostrado abaixo por meio de atributos*/}
      <FormUsuario aoPesquisar={setNomeUsuario} />
      {nomeUsuario.length > 4 &&(

        <>
          <Perfil nomeUsuario={nomeUsuario} />
          <ReposList nomeUsuario={nomeUsuario} />
        </>
      )}

      {/* {formularioEstaVisivel && (
        <Formulario />
      )}

      <button onClick={() => setFormularioEstaVisivel(!formularioEstaVisivel)} type="button">toggle form</button> */}
      </>
    )

}

export default App
