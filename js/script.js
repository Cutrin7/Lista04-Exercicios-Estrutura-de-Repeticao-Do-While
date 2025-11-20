const btnEx01 = document.querySelector("#ex01")
const btnEx02 = document.querySelector("#ex02")
const btnEx03 = document.querySelector("#ex03")
const btnEx04 = document.querySelector("#ex04")
const btnEx05 = document.querySelector("#ex05")
const btnEx06 = document.querySelector("#ex06")
const btnEx07 = document.querySelector("#ex07")
const btnEx08 = document.querySelector("#ex08")
const btnEx09 = document.querySelector("#ex09")
const btnEx10 = document.querySelector("#ex10")
const btnEx11 = document.querySelector("#ex11")
const btnEx12 = document.querySelector("#ex12")
const btnEx13 = document.querySelector("#ex13")
const btnEx14 = document.querySelector("#ex14")
const btnEx15 = document.querySelector("#ex15")




function ex01() {
    let i = 1;
    let texto = "";

    do {
        texto += i + " ";
        i++;
    } while (i <= 10);

    alert(texto);
}
btnEx01.addEventListener('click', ex01)



function ex02() {
    let i = 1;
    let soma = 0;

    do {
        soma += i;
        i++;
    } while (i <= 100);

    alert("A soma é: " + soma);
}
btnEx02.addEventListener('click', ex02)



function ex03() {
    let i = 1;
    let texto = "";

    do {
        if (i % 2 === 0) texto += i + " ";
        i++;
    } while (i <= 50);

    alert(texto);
}
btnEx03.addEventListener('click', ex03)




function ex04() {
    let i = 1;
    let soma = 0;

    do {
        let n = parseInt(prompt("Digite o " + i + "º número:"));
        soma += n;
        i++;
    } while (i <= 5);

    alert("A média é: " + soma / 5);
}
btnEx04.addEventListener('click', ex04)



function ex05() {
    let n = parseInt(prompt("Digite um número:"));
    let i = 1;
    let texto = "";

    do {
        texto += `${n} x ${i} = ${n * i}\n`;
        i++;
    } while (i <= 10);

    alert(texto);
}
btnEx05.addEventListener('click', ex05)



function ex06() {
    let n = parseInt(prompt("Digite um número:"));
    let i = 1;
    let texto = "";

    do {
        if (n % i === 0) texto += i + " ";
        i++;
    } while (i <= n);

    alert("Divisores: " + texto);
}
btnEx06.addEventListener('click', ex06)



function ex07() {
    let n = parseInt(prompt("Digite um número:"));
    let i = 2;
    let primo = true;

    if (n < 2) primo = false;

    do {
        if (n % i === 0 && n !== i) {
            primo = false;
            break;
        }
        i++;
    } while (i < n);

    alert(primo ? "É primo" : "Não é primo");
}
btnEx07.addEventListener('click', ex07)



function ex08() {
    let limite = parseInt(prompt("Digite um número:"));

    let a = 0, b = 1;
    let texto = a + " " + b + " ";

    let proximo;

    do {
        proximo = a + b;
        a = b;
        b = proximo;

        if (proximo <= limite) texto += proximo + " ";

    } while (proximo <= limite);

    alert(texto);
}
btnEx08.addEventListener('click', ex08)



function ex09() {
    let i = 1;
    let soma = 0;

    do {
        let nome = prompt("Digite o nome da " + i + "ª pessoa:");
        let idade = parseInt(prompt("Digite a idade de " + nome));
        soma += idade;
        i++;
    } while (i <= 5);

    alert("A média das idades é: " + soma / 5);
}
btnEx09.addEventListener('click', ex09)



function ex10() {
    let a = 0, b = 1;
    let texto = a + " " + b + " ";
    let i = 3;

    do {
        let proximo = a + b;
        texto += proximo + " ";
        a = b;
        b = proximo;
        i++;
    } while (i <= 20);

    alert(texto);
}
btnEx10.addEventListener('click', ex10)



function ex11() {
    let n = parseInt(prompt("Digite um número:"));
    let i = 1;
    let soma = 0;

    do {
        if (i % 2 === 0) soma += i;
        i++;
    } while (i <= n);

    alert("A soma dos pares é: " + soma);
}
btnEx11.addEventListener('click', ex11)



function ex12() {
    let i = 1;
    let texto = "";

    do {
        if (i % 2 !== 0) texto += i + " ";
        i++;
    } while (i <= 50);

    alert(texto);
}
btnEx12.addEventListener('click', ex12)



function ex13() {
    let numero = prompt("Digite um número:");
    let i = 0;
    let texto = "";

    do {
        texto += numero[i] + " ";
        i++;
    } while (i < numero.length);

    alert(texto);
}
btnEx13.addEventListener('click', ex13)



function ex14() {
    let n = parseInt(prompt("Digite um número:"));
    let fat = 1;
    let i = n;

    do {
        fat *= i;
        i--;
    } while (i > 1);

    alert("O fatorial de " + n + " é " + fat);
}
btnEx14.addEventListener('click', ex14)



function ex15() {
    let soma = 0;
    let qtd = 0;
    let nome;

    do {
        nome = prompt("Digite um nome (ou 'fim' para encerrar):");

        if (nome.toLowerCase() !== "fim") {
            let idade = parseInt(prompt("Digite a idade de " + nome + ":"));
            soma += idade;
            qtd++;
        }

    } while (nome.toLowerCase() !== "fim");

    if (qtd > 0) {
        alert("A média das idades é: " + soma / qtd);
    } else {
        alert("Nenhuma idade informada.");
    }
}
btnEx15.addEventListener('click', ex15)
