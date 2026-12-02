class Lvro{
    contructor(tituloLivro,autorLivro,anoLivro,generoLivro){
     this.titulo = tituloLivro
     this.autor = autorLivro
     this.ano = anoLivro
     this.genero = generoLivro

    }

    apresentarLivro(){
        return `O livro ${this.tituloLivro} foi escrito pelo autor ${this.autorLivro} foi escrito no ano ${this.anoLivro} o genero do livro é ${this.generoLivro}`
    }

    
}

let livro1= new livro("Cem Anos de Solidão","Gabriel García Márquez", 1967,"Realismo mágico / Romance")
let livro2= new livro("1984","George Orwell", 1949,"Ficção científica / Distopia")
let livro3= new livro("O Grande Gatsby","F. Scott Fitzgerald", 1925,"Romance")