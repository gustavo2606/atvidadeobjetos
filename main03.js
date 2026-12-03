class jogo{
    constructor(jNome,jGenero,jPlataforma,jhorasJogadas,jNota){
       this.nome = jNome
       this.genero = jGenero
       this.plataforma = jPlataforma
       this.horasJogadas = jhorasJogadas
       this.nota = jNota
    }


    mostrarJogo(){
        return `O apex ${this.nome}  o genero do jogo é ${this.genero} joga na plataforma ${this.plataforma} ele tem ${this.horasJogadas} horas jogadas e tem uma nota de ${this.nota}`
    }

    registrarHoras(){
     let horasJogadas = 10
     console.log(horasJogadas)
    }






}

let jogo01 = new jogo("gustavo","ação","computador",10,10)
let jogo01 = new jogo("gustavo","ação","computador",10,10)

console.log(jogo01.mostrarJogo())
console.log(jogo01.registrarHoras(5))