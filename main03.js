class jogo {
    constructor(jNome, jGenero, jPlataforma, jhorasJogadas, jNota) {
        this.nome = jNome
        this.genero = jGenero
        this.plataforma = jPlataforma
        this.horasJogadas = jhorasJogadas
        this.nota = jNota
    }


    mostrarJogo() {
        return `O jogo ${this.nome}  o genero do jogo é ${this.genero} joga na plataforma ${this.plataforma} ele tem ${this.horasJogadas} horas jogadas e tem uma nota de ${this.nota}`
    }

    registrarHoras(horasAtribuidas) {
        this.horasJogadas += horasAtribuidas
        console.log(`ele tem ${this.horasJogadas} horas no jogo${this.nome} \n`)
    }

    avaliarJogo(notaAtribuida) {
       
        if (notaAtribuida < 0 || notaAtribuida > 10) {
            console.log("nota invalida")
            return false
        }
        
        this.nota = notaAtribuida
        console.log(`o jogo ${this.nome} tem uma nota de: ${this.nota} \n`)

    }

     alterarNota(novaNota){
        
        if (novaNota == "") {
            console.log("por favor informe um numero valido")
            return false

        }
        this.nota = novaNota
    }








}

let jogo01 = new jogo("apex", "ação", "computador", 0, 10)
let jogo02 = new jogo("frifreire", "ação", "computador/celular", 0, 10)
let jogo03 = new jogo("pk xd", "simulacao de vida", "computador/celular", 0, 10)


console.log(jogo01.mostrarJogo())
console.log(jogo02.mostrarJogo())
console.log(jogo03.mostrarJogo())


jogo01.registrarHoras(5)
jogo02.registrarHoras(12)
jogo03.registrarHoras(9)

jogo02.alterarNota(5)
console.log(jogo01.mostrarJogo())
console.log(jogo02.mostrarJogo())
console.log(jogo03.mostrarJogo())

jogo03.horasJogadas = 77
console.log(jogo03.mostrarJogo())











