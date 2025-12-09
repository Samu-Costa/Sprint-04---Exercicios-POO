import type {OperacaoMatematica} from "./OperacaoMatematica";

export class Multiplicacao implements OperacaoMatematica{
    constructor(){}

    public calcular (a: number, b: number): number {
        return a * b;
    }
}