import {Endereco} from "./Endereco/Endereco"

export abstract class Pessoa{
    protected nome: string;
    protected telefone: string;
    protected email: string;
    protected endereco: Endereco;

    constructor(nome: string, telefone: string, email:string, endereco: Endereco){
        this.nome = nome;
        this.telefone = telefone;
        this.email = email;
        this.endereco = endereco;
    }

    public toString(): string{
        return `Nome: ${this.nome}
                Telefone: ${this.telefone}
                Email: ${this.email}
                Endereço: ${this.endereco}`
    }
}