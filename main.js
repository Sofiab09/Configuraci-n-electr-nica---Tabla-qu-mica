// Matriz bidimensional con los niveles y subniveles
const niveles = [
["1s²"],
["2s²", "2p⁶"],
["3s²", "3p⁶", "3d¹⁰"],
["4s²", "4p⁶", "4d¹⁰", "4f¹⁴"],
["5s²", "5p⁶", "5d¹⁰", "5f¹⁴"],
["6s²", "6p⁶", "6d¹⁰"],
["7s²", "7p⁶"],
["8s²"]
];


console.log("TABLA DE CONFIGURACIÓN ELECTRÓNICA\n");

// Recorremos la matriz y mostramos cada nivel con sus subniveles
for (let i = 0; i < niveles.length; i++) {  //acá le estoy diciendo: Mientras queden niveles por mostrar, sigue repitiendo el ciclo una vez por cada fila de la tabla
console.log(niveles[i].join("   ")); // Une los subniveles con espacios
}
