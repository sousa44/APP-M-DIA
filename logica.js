class Aluno {


    constructor(notas) {
        this.notas = notas
    }


    mediaCalculo() {

        const notasNumeros = this.notas.map(nota => parseFloat(nota.trim()))

             // Verificacao  de notas

        // verifica se algum elemento do array não é número .some()
        if (notasNumeros.some(isNaN)) {

            document.getElementById("revisaoNota").style.color = 'red'
            document.getElementById("revisaoNota").innerText = 'Notas inválidas'

            return false
        }

        if (notasNumeros.length === 0) {

            document.getElementById("revisaoNota").style.color = 'red'
            document.getElementById("revisaoNota").innerText = 'Notas inválidas'

            return false


        }

        // calcular média

        let soma = 0;

        for (const nota of notasNumeros) {

            soma += nota
        }

        let media = parseFloat((soma / notasNumeros.length).toFixed(2))

        // Coleta da media necessaria para a media
        let mediaNecessaria = document.getElementById("mediaNecessaria").value
        let mediaNecessariaConvertida = parseFloat(mediaNecessaria)

        // verifica se a média necessaria está vazia
        if (isNaN(mediaNecessariaConvertida)) {
            document.getElementById("revisaoNota").style.color = 'red'
            document.getElementById("revisaoNota").innerText = 'Digite uma média necessária válida'
            return false
        }

        // Verfica se está aprovado ou não
        if (media >= mediaNecessariaConvertida) {
            document.getElementById("resultado").style.backgroundColor = '#6495ED'
            document.getElementById("resultado").style.color = 'white'
            document.getElementById("revisaoNota").innerText = 'APROVADO'
            document.getElementById("revisaoNota").style.color = 'blue'

        } else {
            document.getElementById("resultado").style.backgroundColor = '#CD5C5C'
            document.getElementById("resultado").style.color = 'white'
            document.getElementById("revisaoNota").innerText = 'REPROVADO'
            document.getElementById("revisaoNota").style.color = 'red'

        }

        document.getElementById("resultadoMedia").value = media




    }



}


// Passa notas para a classe Aluno
function passarNotas() {
    const notasAlunos = document.getElementById("notas").value
    const notasArray = notasAlunos.split(",")


    const notas = new Aluno(notasArray)

    notas.mediaCalculo()


}