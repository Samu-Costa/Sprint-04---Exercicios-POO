import {Divisao} from "./Divisao"
import {Subtracao} from "./Subtracao"
import {Multiplicacao} from "./Multiplicacao"
import {Soma} from "./Soma"
import { OperacaoMatematica } from "./OperacaoMatematica"

let adicao = new Soma();
let mult = new Multiplicacao();
let div = new Divisao();
let sub = new Subtracao();


const a = 20;
const b = 10;

console.log(adicao.calcular(a,b))
console.log(sub.calcular(a,b))
console.log(div.calcular(a,b))
console.log(mult.calcular(a,b))