class Calculadora {
    suma(a, b) {
        return a + b;
    }
    
    resta(a, b) {
        return a - b;
    }
    
    multiplicacion(a, b) {
        return a * b;
    }
    
    division(a, b) {
        if (b === 0) {
            return "Error: No se puede dividir entre 0";
        }
        return a / b;
    }
}

const calc = new Calculadora();
console.log("-".repeat(20));
console.log("    CALCULADORA");
console.log("-".repeat(20));
console.log("Suma:", calc.suma(20, 5));
console.log("Resta:", calc.resta(50, 5));
console.log("Multiplicación:", calc.multiplicacion(20, 3));
console.log("División:", calc.division(56, 8));