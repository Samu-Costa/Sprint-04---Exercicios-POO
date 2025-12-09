import { UnidadeFederativa } from "./UnidadeFederativa";
export class Endereco{
    private logradouro: string;
    private numero: string;
    private complemento: string;
    private cep: string;
    private cidade: string;
    private uf: UnidadeFederativa;

    constructor (logradouro:string , numero:string, complemento:string, cep:string, cidade:string, uf:UnidadeFederativa){
        this.logradouro = logradouro;
        this.numero = numero;
        this.complemento = complemento;
        this.cep = cep;
        this.cidade = cidade;
        this.uf = uf;
    }

    public toString(): string{
        return `Logradouro: ${this.logradouro}
                Numero: ${this.numero}
                Complemento: ${this.complemento}
                CEP: ${this.cep}
                Cidade: ${this.cidade}
                UF: ${this.uf}`
    }
}