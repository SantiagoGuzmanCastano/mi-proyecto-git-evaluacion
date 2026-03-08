class Calculadora {
    suma(a, b) {
        return a + b;
    }
    
    resta(a, b) {
        return a - b;
    }
}

const calc = new Calculadora();
console.log("-".repeat(20));
console.log("    CALCULADORA");
console.log("-".repeat(20));
console.log("Suma:", calc.suma(20, 5));
console.log("Resta:", calc.resta(50, 5));