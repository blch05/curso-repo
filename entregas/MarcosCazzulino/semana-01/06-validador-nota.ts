const nota: number = 7;

if (nota >= 0 && nota <= 10) {
    if (nota < 7) {
        console.log("Desaprobado");
    };
    
    if (nota === 7 || nota === 8) {
        console.log("Aprobado");
    };
    
    if (nota > 8) {
        console.log("Excelente");
    };
} else {
    console.log("Nota inválida");
};