import { Endereco } from "../../Endereco/Endereco";
import { Genero } from "../Genero";
import { EstadoCivil } from "../EstadoCivil";
import { Setor } from "./Setor";
import { Fisica } from "../Fisica";
import { SalarioFinal } from "./SalarioFinal";

export class Funcionario extends Fisica implements SalarioFinal{
    protected cpf: string;
    protected rg: string;
    protected matricula: string;
    protected setor: Setor;
    protected salario: number;

    constructor(nome: string, telefone:string,email:string,endereco: Endereco, genero: Genero, estadoCivil: EstadoCivil, dataNascimento: Date, cpf:string, rg:string, matricula:string, setor: Setor, salario: number){
            super(nome,telefone,email,endereco,genero,estadoCivil,dataNascimento);
            this.cpf = cpf;
            this.rg = rg;
            this.matricula = matricula;
            this.setor = setor;
            this.salario = salario;  
        }

    public getSalarioFinal(): number {
        return this.salario;    
    }

    public getNome(): string{
        return this.nome;
    }
}