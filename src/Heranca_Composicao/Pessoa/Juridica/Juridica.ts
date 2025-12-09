import { Endereco } from "../Endereco/Endereco";
import { Pessoa } from "../Pessoa";
export abstract class Juridica extends Pessoa{
    protected cnpj: string;
    protected inscricaoEstadual: string;

    constructor(nome:string, telefone:string, email:string, endereco: Endereco, cnpj: string, inscricaoEstadual: string){
        super(nome,telefone,email,endereco);
        this.cnpj = cnpj;
        this.inscricaoEstadual = inscricaoEstadual;
    }

     public toString(): string{
        return `Nome: ${this.nome}
                Telefone: ${this.telefone}
                Email: ${this.email}
                Endereço: ${this.endereco}
                CPNJ: ${this.cnpj}
                Inscrição Estaudal ${this.inscricaoEstadual}`
    }
}