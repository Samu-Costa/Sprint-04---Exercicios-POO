import type {OperacaoMatematica} from "./OperacaoMatematica";

export class Subtracao implements OperacaoMatematica{
    constructor(){}

    public calcular (a: number, b: number): number {
        return a - b;
    }
}