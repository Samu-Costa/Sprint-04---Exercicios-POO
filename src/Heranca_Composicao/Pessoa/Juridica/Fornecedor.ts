import { Endereco } from "../Endereco/Endereco";
import { SetorFornecedor } from "./SetorFornecedor";
import { Juridica } from "./Juridica";
import { Produto } from "./Produto";

export class Fornecedor extends Juridica{
    private setor: SetorFornecedor;
    private produto: Produto;
    
    constructor(nome:string, telefone:string, email:string, endereco:Endereco, cnpj:string, inscricaoEstadual: string, setor:SetorFornecedor, produto: Produto){
        super(nome,telefone,email,endereco,cnpj,inscricaoEstadual);
        this.setor = setor;
        this.produto = produto;
    }
}