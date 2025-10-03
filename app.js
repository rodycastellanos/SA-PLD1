// Pedimos 3 números al usuario
let a = parseFloat(prompt("Escribe el primer número:"));
let b = parseFloat(prompt("Escribe el segundo número:"));
let c = parseFloat(prompt("Escribe el tercer número:"));
console.log(`Entrada: \n ${a}, ${b}, ${c}`)

//Comprobar orde de los números
let primero = a >= b; 
let segundo = b >= c;
let tercero = a >= c;

if (primero==true){ //a>b
    if (segundo == true){ //a>b>c
        console.log(`Salida: \n ${a}, ${b}, ${c} \n ${c}, ${b}, ${a}`);
    }else{ //a>c>b
        console.log(`Salida: \n ${a}, ${c}, ${b} \n ${b}, ${c}, ${a}`);
    }
}else{ //b>a
    if (tercero == true){ //b>a>c
        console.log(`Salida: \n ${b}, ${a}, ${c} \n ${c}, ${a}, ${b}`);
    }else{
        if (segundo == true){ //b>c>a
            console.log(`Salida: \n ${b}, ${c}, ${a} \n ${a}, ${c}, ${b}`);
        }else{ //c>b>a
            console.log(`Salida: \n ${c}, ${b}, ${a} \n ${a}, ${b}, ${c}`);
        }
    }
}