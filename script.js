function registrarCalificaciones() {
    let nombre =prompt("Ingrese el nombre del estudiante:");
    let calificacion = parseFloat(prompt("Ingrese la calificación del estudiante:"));
    if (isNaN(calificacion) || calificacion <0|| calificacion > 20) {
        alert("Calificación inválida. Por favor, ingrese un valor entre 0 y 20.");
        return;
    }
    let resultado = calificacion >= 10 ? "aprobado" : "desaprobado";
    let mensaje = `El estudiante ${nombre} ha ${resultado} con una calificación de ${calificacion}.`;
    
    alert(`El estudiante ${nombre} ha ${resultado} con una calificación de ${calificacion}.`);
const notas =[calificacion];
    let promedio = notas.reduce((a, b) => a + b, 0) / notas.length;
    alert(`El promedio de las calificaciones es: ${promedio.toFixed(2)}`);

    //validacion de notas 
    const notasValidas = notas.filter(nota => !isNaN(nota) && nota >= 0 && nota <= 20);
    if (notasValidas.length === 0) {
        alert("No se ingresaron calificaciones válidas.");
        return
    }

}