//BLOQUE 1: Ejercicios con Cadenas 
//1. Contar caracteres de una frase publicitaria Entrada: "La tecnología avanza" Salida: "La frase tiene 19 caracteres."
function contarFrase(){
    let f=prompt("Ingresa una frase publicitaria:");
    let c=0;
    for (let i=0; i < f.length; i++){
        if (f[i] !== " ") {
            c=c+1;
        }
    }
    alert(`La palabra tiene ${c} caracteres.`);
}
contarFrase()

//2. Contar apariciones de una vocal en un título Entrada: "Programación avanzada"Salida: "La vocal 'a' aparece 5 veces."
function contarVocales() {
    let t=prompt("Ingrese un titulo:");
    let v=prompt("Ingrese una vocal a buscar:");
    let c=0;
    for (let i=0; i < t.length; i++) {
        if (t[i] === v) {
            c=c+1;
        }
    }
    alert(`La vocal ${v} aparece ${c} veces.`);
}
contarVocales()

//3. Invertir un nombre de producto Entrada: "Laptop" Salida: "potpaL"
function invertirFrase(){
let p= prompt("Ingrese el nombre de un producto: ");
let inv="";
for (let i=p.length; i >=0; i++){
    inv=inv+p[i];
}
alert(`La palabra invertida es: ${inv}.`);
}
invertirFrase()

//4. Comparar nombres de ciudades por longitud Entrada: "Milagro" y "Guayaquil" Salida: "La palabra 'Guayaquil' tiene más letras."
function compararNombre(){
    let c1= prompt("Ingrese el nombre de una ciudad: ");
    let c2= prompt("Ingrese el nombre de otra ciudad: ");
    if (c1.length > c2.length){
        alert(`La palabra ${c1} tiene más letras.`);
    } else if (c2.length > c1.length){
        alert(`La palabra ${c2} tiene más letras.`);
    } else {
        alert(`Tienen el mismo numeo de letras.`);
    }
}
compararNombre()

//5. Obtener iniciales de un cargo profesional Entrada: "Director General Académico" Salida: "D.G.A."
function obtenerIncial(){
    let cpro= prompt("Ingrese un cargo profesional: ");
    let iniciales="";
for (let i=0; i < cpro.length; i++) {
  if (i === 0 || cpro[i - 1] === " ") {
    iniciales = iniciales + cpro[i]+".";
  }
}
    alert(`Iniciales: ${iniciales}`);
}
obtenerIncial()


//BLOQUE 2 (versión con Arreglos del bloque1)
//1. Contar caracteres de varias frases publicitarias Dado un arreglo con frases publicitarias, contar cuántos caracteres tiene cada una.
//Entrada: ["La tecnología avanza", "Innovar para crecer", "Calidad garantizada"]
//Salida: "La tecnología avanza" → 19 caracteres  "Innovar para crecer" → 20 caracteres  "Calidad garantizada" → 21 caracteres
function arregloFrase(){
    let F=["La tecnología avanza", "Innovar para crecer", "Calidad garantizada"]
    for (let i=0; i < F.length; i++){
        let frase= F[i];
        let c=0;
        for (let j=0; j < frase.length; j++){
            if(frase[j] !== " "){
                c=c+1;
            }
        }
        alert(`"${F[i]}" tiene ${c} caracteres`);
    }
}
arregloFrase()

//2. 2. Contar apariciones de una vocal en cada título Dado un arreglo de títulos y una vocal específica, contar cuántas veces aparece esa vocal en cada título.
//Entrada:["Programación avanzada", "Desarrollo web", "Análisis de datos"] vocal = 'a'
//Salida:"Programación avanzada" → 5 veces la 'a'  "Desarrollo web" → 1 vez la 'a'  "Análisis de datos" → 4 veces la 'a'
function arregloContar(){
   let T=["Programación avanzada", "Desarrollo web", "Análisis de datos"];
 let vocal= prompt("Ingrese una vocal:");
for (let i=0; i < T.length; i++) {
    let tt= T[i];
  let c=0;
  for (let j = 0; j < tt.length; j++) {
    if (tt[j].toLowerCase() === vocal.toLowerCase()) {
      c=c+1;
    }
  }
  alert(`"${T[i]}" -> ${c} veces la ${vocal}`);
}
}
arregloContar()

//3.  Invertir los nombres de varios productos Dado un arreglo con nombres de productos, mostrar cada uno invertido.
//Entrada:["Laptop", "Celular", "Tablet"]
//Salida:"Laptop" → "potpaL"  "Celular" → "raluleC"  "Tablet" → "telbaT"
function arregloInvertir(){
    let P= ["Laptop", "Celular", "Tablet"];
    for (let i=0; i < P.length; i++) {
        let produc= P[i];
        let invertido= "";
        for (let j=produc.length-1; j >= 0; j--){
            invertido=invertido+produc[j];
        }
        alert (`${P[i]} -> ${invertido}`);
    }
        
}
arregloInvertir()

//4. 4. Comparar longitudes de nombres de ciudades Dado un arreglo con nombres de ciudades, identificar cuál tiene más letras.
//Entrada:["Milagro", "Guayaquil", "Quito", "Cuenca"]
//Salida:"La ciudad con más letras es 'Guayaquil' (9 letras)."
function arregloNombre(){
    let NC= ["Milagro", "Guayaquil", "Quito", "Cuenca"];
    let mayor= NC[0];
    for (let i=1; i < NC.length; i++){
        let nombrec= NC[i];
        if (nombrec.length > mayor.length){
            mayor=nombrec;
        }
    }
    alert (`La ciudad con más letras es '${mayor}' (${mayor.length} letras).`);
}
arregloNombre()

//5. Obtener iniciales de varios cargos profesionales Dado un arreglo con nombres de cargos profesionales, obtener las iniciales de cada uno.
//Entrada: ["Director General Académico", "Jefe de Laboratorio", "Asistente Administrativo"]
//Salida:"Director General Académico" → D.G.A.  "Jefe de Laboratorio" → J.D.L.  "Asistente Administrativo" → A.A.
function arregloObtener(){
    let cargos= ["Director General Académico", "Jefe de Laboratorio", "Asistente Administrativo"];
for (let i=0; i < cargos.length; i++) {
  let cargo= cargos[i];
  let iniciales= cargo[0]; 
  for (let j=0; j < cargo.length; j++) {
    if (cargo[j] === " " && j + 1 < cargo.length) {
      iniciales = iniciales + "." + cargo[j + 1]; 
    }
  }
  alert(`${cargo} → ${iniciales}`);
}
}
arregloObtener()

//BLOQUE 3: Ejercicios Individuales con Ciclos
//1. Promedio de calificaciones mayores a 70
//Descripción: Dadas n calificaciones de estudiantes, calcular el promedio solo de aquellas que sean mayores o iguales a 70.
//Entrada / Proceso: Ingresar la cantidad de calificaciones n.
//Leer n notas dentro de un ciclo for. Acumular y contar solo las notas ≥ 70. Calcular el promedio correspondiente.
//Salida esperada: Ingrese número de calificaciones: 5  
//Notas: 65, 80, 90, 50, 75  
//Promedio de notas ≥ 70: 81.67
function calificacionesEstu(){
    let suma=0;
    let c=0;
    let n=parseInt(prompt("Ingrese la cantidad de calificaciones: "));
    for (let i=1; i <= n; i++) {
        let nota = parseFloat(prompt("Ingrese nota:"));
        if (nota >= 70) {
            suma= suma+nota;
            c=c+1;
        }
    }
    let promedio= suma/c;
    alert(`Promedio de notas mayor igual a 70: ${promedio.toFixed(2)}`);
}
calificacionesEstu()

//2. Contar cuántos números negativos se ingresan
//Descripción: Ingresar n números y contar cuántos son negativos.
//Entrada / Proceso: Leer n. Usar un ciclo for o while para pedir los números. Contar los valores menores a 0.
//Salida esperada: Ingrese cuántos números desea ingresar: 6  Valores: 3, -5, 0, 7, -1, -8  Cantidad de negativos: 3
function numerosn(){
    let n= parseInt(prompt("¿Cuántos números desea ingresar?"));
    let negativos=0;
    for (let i=1; i <= n; i++) {
        let num= parseInt(prompt("Ingrese un numero: "));
        if (num < 0){
            negativos=negativos+1;
        }
    }
    alert (`Cantidad de negativos: ${negativos}`)
}
numerosn()

//3. Promedio de edades: mayores vs menores de edad
//Descripción: Dadas las edades de un grupo de personas, obtener el promedio de los mayores de edad (≥ 18 años) y de los menores de edad (< 18 años).
//Entrada / Proceso: Ingresar el número de personas n. Leer las edades una por una con un ciclo. Mantener contadores y acumuladores separados para mayores y menores. Calcular los promedios respectivos.
//Salida esperada: Ingrese número de personas: 5  Edades: 17, 20, 35, 15, 18  Promedio de mayores de edad: 24.33  Promedio de menores de edad: 16.00
function promEd(){
   let n= parseInt(prompt("Ingrese el numero de personas: "));
   let sumamay=0, sumamen=0, contmay=0, contmen=0;
   for (let i=1; i <= n; i++){
    let edad= parseInt(prompt("Ingrese edad: "));
    if (edad >= 18){
        sumamay= sumamay+edad;
        contmay= contmay+1;
    } else {
        sumamen= sumamen+edad;
        contmen= contmen+1;
    }
   }
   let prommay= sumamay/contmay;
   let prommen= sumamen/contmen;
   alert (`Promedio de Mayores de edad: ${prommay.toFixed(2)} \nPromedio de Menores de edad: ${prommen.toFixed(2)}`)
}
promEd()

//4. Mostrar la tabla de multiplicar de un número
//Descripción: Dado un solo número, mostrar su tabla de multiplicar del 1 al 10.
//Entrada / Proceso: Ingresar el número. Usar un ciclo for desde 1 hasta 10. Mostrar el producto en cada iteración.
//Salida esperada: Ingrese un número: 4  Tabla del 4: 4 × 1 = 4  4 × 2 = 8  4 × 3 = 12  …  4 × 10 = 40
function tablamult(){
    let num= parseInt(prompt("Ingrese un numero: ")); 
    let texto= `Tabla del ${num}:\n`;
    for (let i=1; i <=10; i++){
        texto= texto+`${num}×${i}=${num*i}\n`;
    }
    alert(texto);
}
tablamult()

//5. Promedio de números pares e impares
//Descripción: Ingresar n números y calcular el promedio de los números pares y de los números impares por separado.
//Entrada / Proceso: Ingresar n. Leer cada número dentro de un ciclo for. Acumular por separado los pares (n % 2 == 0) y los impares (n % 2 != 0). Calcular los promedios respectivos.
//Salida esperada: Ingrese cantidad de números: 6  Valores: 2, 5, 8, 9, 4, 7  Promedio de pares: 4.67  Promedio de impares: 7.00
function prompar(){
    let n= parseInt(prompt("Ingrese cantidad de numeros: "));
   let sumap=0, sumai=0, contp=0, conti=0;
   for (let i=1; i <= n; i++){
    let num= parseInt(prompt("Ingrese un numero: "));
    if (num % 2 == 0){
        sumap= sumap+num;
        contp= contp+1;
    } else {
        sumai= sumai+num;
        conti= conti+1;
    }
   }
   let promp= sumap/contp;
   let promi= sumai/conti;
   alert (`Promedio Pares: ${promp.toFixed(2)} \nPromedio Impares: ${promi.toFixed(2)}`)
}
prompar()

//BLOQUE 4: Versión con Arreglos (versión con arreglos del bloque 3)
//1. Promedio de calificaciones mayores a 70
//Descripción: Dada una lista de calificaciones, calcular el promedio solo de aquellas que sean mayores o iguales a 70.
//Entrada: calificaciones = [65, 80, 90, 50, 75]
//Proceso: Recorrer la lista con un ciclo for. Sumar y contar solo las calificaciones ≥ 70. Calcular el promedio correspondiente.
//Salida esperada: Promedio de calificaciones ≥ 70: 81.67
function arreglocalificacionesEstu(){
    let calificaciones= [65, 80, 90, 50, 75];
    let suma=0, c=0;
    for (let i=0; i < calificaciones.length; i++){
        if (calificaciones[i] >= 70){
            suma=suma+calificaciones[i];
            c=c+1
        }
    }
    let prom= suma/c;
    alert (`Promedio de calificaciones mayor igual a 70: ${prom.toFixed(2)}`);
}
arreglocalificacionesEstu()

//2. Contar números negativos en una lista
//Descripción: Dada una lista de números, contar cuántos son negativos.
//Entrada: numeros = [3, -5, 0, 7, -1, -8]
//Proceso: Usar un ciclo for para recorrer la lista. Contar los valores menores a 0.
//Salida esperada: Cantidad de números negativos: 3
function arreglonumerosn(){
    let numeros= [3, -5, 0, 7, -1, -8];
    let ngt=0;
    for (let i=0; i <= numeros.length; i++) {
        if (numeros[i] < 0){
            ngt= ngt+1;
        }
    }
    alert (`Cantidad de negativos: ${ngt}`)
}
arreglonumerosn()

//3. Promedio de edades: mayores vs menores de edad
//Descripción: Dada una lista con edades de personas, obtener el promedio de los mayores de edad (≥ 18) y de los menores de edad (< 18).
//Entrada: edades = [17, 20, 35, 15, 18]
//Proceso: Recorrer la lista con un ciclo for. Separar acumuladores y contadores para mayores y menores. Calcular los promedios correspondientes.
//Salida esperada: Promedio de mayores de edad: 24.33  Promedio de menores de edad: 16.00
function arreglopromEd(){
   let edades= [17, 20, 35, 15, 18];
   let sumamay=0, sumamen=0, contmay=0, contmen=0;
   for (let i=0; i < edades.length; i++){
    if (edades[i] >= 18){
        sumamay= sumamay+edades[i];
        contmay= contmay+1;
    } else {
        sumamen= sumamen+edades[i];
        contmen= contmen+1;
    }
   }
   let prommay= sumamay/contmay;
   let prommen= sumamen/contmen;
   alert (`Promedio de Mayores de edad: ${prommay.toFixed(2)} \nPromedio de Menores de edad: ${prommen.toFixed(2)}`)
}
arreglopromEd()

//4. Mostrar tablas de multiplicar de varios números
//Descripción: Dada una lista de números, mostrar la tabla de multiplicar del 1 al 10 para cada uno.
//Entrada: numeros = [3, 5]
//Proceso: Ciclo externo: recorrer cada número. Ciclo interno: multiplicar del 1 al 10.
//Salida esperada: Tabla del 3: 3, 6, 9, 12, 15, 18, 21, 24, 27, 30 Tabla del 5: 5, 10, 15, 20, 25, 30, 35, 40, 45, 50
function arreglotablamult(){
    let numeros= [3, 5]; 
    for (let i=0; i < numeros.length; i++){
        let texto= `Tabla del ${numeros[i]}:\n`;
        for (let j=1; j <=10; j++){
            texto= texto+`${numeros[i]}×${j}=${numeros[i]*j}\n`;
        }
        alert(texto);
    }
}
arreglotablamult()

//5. Promedio de números pares e impares
//Descripción: Dada una lista de números, calcular el promedio de los pares y de los impares.
//Entrada: numeros = [2, 5, 8, 9, 4, 7]
//Proceso: Recorrer el arreglo con un ciclo for. Sumar y contar pares e impares por separado. Calcular los promedios respectivos.
//Salida esperada: Promedio de pares: 4.67  Promedio de impares: 7.00
function arregloprompar(){
    let numeros= [2, 5, 8, 9, 4, 7];
   let sumap=0, sumai=0, contp=0, conti=0;
   for (let i=0; i < numeros.length; i++){
    if (numeros[i] % 2 == 0){
        sumap= sumap+numeros[i];
        contp= contp+1;
    } else {
        sumai= sumai+numeros[i];
        conti= conti+1;
    }
   }
   let promp= sumap/contp;
   let promi= sumai/conti;
   alert (`Promedio Pares: ${promp.toFixed(2)} \nPromedio Impares: ${promi.toFixed(2)}`)
}
arregloprompar()