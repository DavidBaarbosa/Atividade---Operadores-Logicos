// Escreva um algoritmo que leia 3 palavras (string), que definem as características de um tipo de animal, segundo o diagrama abaixo, que deve ser lido da esquerda para a direita.
const leia = require("readline-sync");

let palavra1 = leia.question("Informe a primeira palavra? ");
let palavra2 = leia.question("Informe a segunda palavra? ");
let palavra3 = leia.question("Informe a terceira palavra? ");
let animal

if (palavra1 == "vertebrado") {
    if (palavra2 == "ave") {
        if (palavra3 == "carnivoro") {
            animal = "Aguia";
        } else if (palavra3 == "onivoro") {
            animal = "Pomba";
        }
    }else if (palavra2 == "mamifero"){
        if (palavra3 == "onivero"){
            animal = "Homem";
        }else if (palavra3 == "herbivoro") {
            animal = "Vaca";
        }            
    }
}else if (palavra1 == "invertebrado"){
    if (palavra2 == "inseto"){
        if (palavra3 == "hematofago"){
            animal = "Pulga";
        }
    }else if (palavra3 == "herbiforo"){
            animal = "Lagarta";
        }
    }else if (palavra2 == "anelideo"){
        if (palavra3 == "hematofago"){
            animal = "Sanguessuga";
        }else if (palavra3 == "onivoro"){
            animal = "Minhoca;"
        }
    }

    console.log("O animal escolhido é: " + animal);


