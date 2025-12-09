import { Funcionario } from "./Funcionario";
import { Endereco } from "../../Endereco/Endereco";
import { Genero } from "../Genero";
import { EstadoCivil } from "../EstadoCivil";
import { Setor } from "./Setor";

export class Engenheiro extends Funcionario {
    private crea: string;

    constructor(nome: string, telefone:string,email:string,endereco: Endereco, genero: Genero, estadoCivil: EstadoCivil, dataNascimento: Date, cpf:string, rg:string, matricula:string, setor: Setor, salario: number, crea:string){
        super(nome,telefone,email,endereco,genero,estadoCivil,dataNascimento,cpf,rg,matricula,setor,salario);
        this.crea = crea;
    }

     public toString():string{
        return `Nome: ${this.nome} Telefone: ${this.telefone} Email: ${this.email} Endereco: ${this.endereco} Genero: ${this.Genero} Estado Civil: ${EstadoCivil} Data de Nascimento: ${this.dataNascimento} CPF: ${this.cpf} RG: ${this.rg} Matricula: ${this.matricula} Setor: ${this.setor} Salario: ${this.salario} Crea: ${this.crea}`
    }
}