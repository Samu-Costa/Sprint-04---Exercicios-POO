import { Endereco } from "../Endereco/Endereco";
import { Pessoa } from "../Pessoa";
import { Genero } from "./Genero";
import { EstadoCivil } from "./EstadoCivil";
export abstract class Fisica extends Pessoa {
    protected Genero: Genero;
    protected EstadoCivil: EstadoCivil;
    protected dataNascimento: Date;

    constructor (nome: string, telefone:string, email: string, endereco: Endereco, Genero:Genero, EstadoCivil: EstadoCivil, dataNascimento: Date){
        super(nome,telefone,email,endereco);
        this.Genero = Genero;
        this.EstadoCivil = EstadoCivil;
        this.dataNascimento = dataNascimento;


    
    }
    public getIdade(): number{
        const dataHoje = new Date();
        let idade = dataHoje.getFullYear() - this.dataNascimento.getFullYear();
        const mes = dataHoje.getMonth() - this.dataNascimento.getMonth();

        if (mes < 0 || (mes === 0 && dataHoje.getDate() < this.dataNascimento.getDate())){
            idade--;
        }

        return idade;
    }
}