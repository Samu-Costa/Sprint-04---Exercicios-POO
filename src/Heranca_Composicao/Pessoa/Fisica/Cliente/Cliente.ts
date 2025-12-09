import {Fisica} from "../Fisica"
import { Endereco } from "../../Endereco/Endereco";
import { Genero } from "../Genero";
import { EstadoCivil } from "../EstadoCivil";
export class Cliente extends Fisica{
    private protocoloAtendimento: number;

    constructor(nome: string, telefone:string,email:string,endereco: Endereco, genero: Genero, estadoCivil: EstadoCivil, dataNascimento: Date, protocoloAtendimento:number){
        super(nome,telefone,email,endereco,genero,estadoCivil,dataNascimento);
        this.protocoloAtendimento = protocoloAtendimento;
    }

    public toString():string{
        return `Nome: ${this.nome} Telefone: ${this.telefone} Email: ${this.email} Endereco: ${this.endereco} Genero: ${this.Genero} Estado Civil: ${EstadoCivil} Data de Nascimento: ${this.dataNascimento} Protocolo de Atendimento ${this.protocoloAtendimento}`
    }
}