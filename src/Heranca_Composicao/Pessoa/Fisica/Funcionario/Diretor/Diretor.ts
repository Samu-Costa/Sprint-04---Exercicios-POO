import { Funcionario } from "../Funcionario";
import { Endereco } from "../../../Endereco/Endereco";
import { Genero } from "../../Genero";
import { EstadoCivil } from "../../EstadoCivil";
import { Setor } from "../Setor";
import { Contratacao } from "./Contratacao";

export class Diretor extends Funcionario implements Contratacao {
    private readonly PREMIO: number = 0.2;

    constructor(nome: string, telefone:string,email:string,endereco: Endereco, genero: Genero, estadoCivil: EstadoCivil, dataNascimento: Date, cpf:string, rg:string, matricula:string, setor: Setor, salario: number){
        super(nome,telefone,email,endereco,genero,estadoCivil,dataNascimento,cpf,rg,matricula,setor,salario);
    }

     public toString():string{
        return `Nome: ${this.nome} Telefone: ${this.telefone} Email: ${this.email} Endereco: ${this.endereco} Genero: ${this.Genero} Estado Civil: ${EstadoCivil} Data de Nascimento: ${this.dataNascimento} CPF: ${this.cpf} RG: ${this.rg} Matricula: ${this.matricula} Setor: ${this.setor} Salario: ${this.salario}`
    }

    public admitir(funcionario: Funcionario): void {
        console.log(`O diretor admitiu o funcionário ${funcionario.getNome()}`);
    }

    public demitir(funcionario: Funcionario): void {
        console.log(`O diretor demitiu o funcionário ${funcionario.getNome()}`);
    }

    public getSalarioFinal(): number {
        return this.salario + (this.salario * this.PREMIO);
    }
}