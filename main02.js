class funcionario {
    constructor(funNome,funCargo,funSalario,funhoraTrabalhadas){
        this.nome = funNome
        this.cargo = funCargo
        this.salario = funSalario
        this.horasTrabalhadas = funhoraTrabalhadas
    }

    mostrarDados(){
        return `o Funcionario ${this.nome} esta no cargo de ${this.cargo} ele recebe ${this.salario} e ele trabalha ${this.horasTrabalhadas} horas por dia`
    }

    
    mostrarDados02(){
        return `o Funcionario ${this.nome} esta no cargo de ${this.cargo} ele recebe ${this.salario} e ele trabalha ${this.horasTrabalhadas} horas por dia`
    }




    aumentarSalario(percentualAumento){
        let novoSalario = this.salario * (1 + percentualAumento/100)
        this.salario = novoSalario
        console.log(`O novo salario do ${this.nome} é: R$ ${this.salario} \n`)
    }

    alterarCargo(novoCargo){
        
        if (novoCargo == "") {
            console.log("por favor informe um cargo valido!")
            return false

        }
        this.cargo = novoCargo
    }
}

let funcionario01 = new funcionario("Gustavo","lider de estoque",2500,8)
let funcionario02 = new funcionario("luiz","gerente ",7500,9)


console.log(funcionario01.mostrarDados())
console.log(funcionario02.mostrarDados02())

funcionario01.aumentarSalario(10)
funcionario02.aumentarSalario(15)

funcionario01.alterarCargo("repositor")
console.log(funcionario01.mostrarDados())





