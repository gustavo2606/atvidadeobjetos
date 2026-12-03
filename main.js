class Livro{
    constructor(tituloLivro,autorLivro,anoLivro,generoLivro){
     this.titulo = tituloLivro
     this.autor = autorLivro
     this.ano = anoLivro
     this.genero = generoLivro

    }
    apresentarLivro(){
        return `O livro ${this.titulo} foi escrito pelo autor ${this.autor} foi escrito no ano ${this.ano} o genero do livro é ${this.genero}`
    }
    apresentarLivro2(){
        return `O livro ${this.titulo} foi escrito pelo autor ${this.autor} foi escrito no ano ${this.ano} o genero do livro é ${this.genero}`
    }

    apresentarLivro3(){
        return `O livro ${this.titulo} foi escrito pelo autor ${this.autor} foi escrito no ano ${this.ano} o genero do livro é ${this.genero}`
    }

     atualizargenero(novoGenero) {
        if (novoGenero == "") {
            console.log("por favor informe uma genero valido!")
            return false

        }
        this.genero = novoGenero
    }

    
}


let livro1 = new Livro("Cem Anos de Solidão","Gabriel García Márquez", 1967,"Realismo mágico / Romance")
let livro2 = new Livro("1984","George Orwell", 1949,"Ficção científica / Distopia")
let livro3 = new Livro("O Grande Gatsby","F. Scott Fitzgerald", 1925,"Romance")



console.log(livro1.apresentarLivro())
console.log(livro2.apresentarLivro2())
console.log(livro3.apresentarLivro3())

livro2.atualizargenero("comedia")

console.log(livro2.apresentarLivro2())

