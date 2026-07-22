import { useState, useEffect } from "react"

const Formulario = () => {
    // Para criar um estado no React, utilizamos uma função chamada useState
    // Abaixo não estamos apenas criando uma variável que recebe um valor
    // O use state ele vai retornar um valor e uma função para alterar esse valor.
    //Com isso a gente coloca uma desestruturação de Array, utilizando os colchetes []
    const [materiaA, setmateriaA] = useState(0);
    const [materiaB, setmateriaB] = useState(0);
    const [materiaC, setmateriaC] = useState(0);
    const [nome, setNome] = useState('');

    // Aqui basicamente estamos dizendo:
        // Executa o "Estado mudou" apenas quando o nome for alterado.

    useEffect(() => {
        console.log("O componente iniciou");

        return () => {
            console.log("O componente finalizou")
        }

    }, []); //Para iniciar o componente na ferramenta, ele não vai se repetir

    useEffect(() => {
        console.log("O estado nome mudou");
    }, [nome]);

    useEffect(() => {
        console.log("Materia A mudou para: " + materiaA)
    }, [materiaA]);

    const alteraNome = (evento) => {
        // console.log(evento.target.value)
        // setNome(evento.target.value);
        setNome( estadoAnterior => {
            // Realizando uma imutabilidade
            console.log(estadoAnterior)
            return evento.target.value;
        })

    }

    const renderizaResultado = () => {
        const soma = materiaA + materiaB + materiaC;
        const media = soma / 3;

        if (media >= 7) {
            return (
                <p>Olá {nome} você foi aprovado</p>
            )
        } else {
            return (
                <p>Olá {nome} você não foi aprovado</p>
            )
        }
    }

    return (
        <form>
            {/* Todo contéudo dentro da chaves {} é um contéudo JS */}
            <ul>
                {[1,2,3,4,5].map(item => (
                    <li key={item}>{item}</li>
                    ))}
            </ul>

            <input type="text" placeholder="Seu nome" onChange={alteraNome} />
            {/* A linha comentada abaixo é para exemplificar a maneira como foi encontrado o valor dentro do input através do console.log */}
            {/* <input type="number" placeholder="Nota matéria A" onChange={evento => console.log(evento)}/> */}
            {/* Fazendo atribuição dos valores para dentro dos inputs através do evento */}
            {/* Passamos o  ({target}) no lugar de evento como uma forma de desestruturação e redução de código
                    logo o código não ficaria: onChange={evento => setmateriaA(parseInt(evento.target.value))}*/}
            <input type="number" placeholder="Nota matéria A" onChange={({target}) => setmateriaA(parseInt(target.value))}/>
            <input type="number" placeholder="Nota matéria B" onChange={({target}) => setmateriaB(parseInt(target.value))}/>
            <input type="number" placeholder="Nota matéria C" onChange={({target}) => setmateriaC(parseInt(target.value))}/>
            {renderizaResultado()}
        </form>
    )
}

export default Formulario