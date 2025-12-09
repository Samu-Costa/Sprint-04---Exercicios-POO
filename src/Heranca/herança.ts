abstract class Pessoa {
    protected nome: string;
    protected telefone: string;
    constructor(nome: string, telefone: string){
        this.nome = nome;
        this.telefone = telefone;
    }
}


class Fisica extends Pessoa {
    private cpf: string;
    private rg: string;
    private data: Date;

    constructor(nome: string, telefone: string, cpf: string, rg: string, data: Date){
        super(nome,telefone);
        this.cpf = cpf;
        this.rg = rg;
        this.data = data;
    }

    public getIdade(): number{
        const dataHoje = new Date();
        let idade = dataHoje.getFullYear() - this.data.getFullYear();
        const mes = dataHoje.getMonth() - this.data.getMonth();

        if (mes < 0 || (mes === 0 && dataHoje.getDate() < this.data.getDate())){
            idade--;
        }

        return idade;
    }

    public toString(): string{
        return `Nome: ${this.nome}
                Telefone: ${this.telefone}
                CPF: ${this.cpf}
                RG: ${this.rg}
                Data de Nascimento: ${this.data}`
    }
}


class Juridica extends Pessoa{
    private CNPJ: string;
    private inscricaoEstadual: string;

    constructor(nome: string, telefone: string, CNPJ: string, inscricaoEstadual: string){
        super(nome,telefone);
        this.CNPJ = CNPJ;
        this.inscricaoEstadual = inscricaoEstadual;
    }

    public toString(): string{
        return `Nome: ${this.nome}
                Telefone: ${this.telefone}
                CNPJ: ${this.CNPJ}
                Inscrição Estadual: ${this.inscricaoEstadual}`
    }
}