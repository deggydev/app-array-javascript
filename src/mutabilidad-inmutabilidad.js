function mutabilidadInmutabilidad() {
    // Mutabilidad
    let array = ["🐛", "🐝", "🐊"];
    array.push(4); //es una operación que modifica el array original
    console.log(array); // [1, 2, 3, 4]

    // Otra operación de mutabilidad
    array.pop(); //elimina el último elemento del array
    console.log(array); // [1, 2, 3]

    // Otra operación de mutabilidad
    array.shift(); //elimina el primer elemento del array
    console.log(array); // [2, 3]

    // Otra operación de mutabilidad
    array.splice(0, 1); //elimina el elemento en la posición 0
    console.log(array); // [3]

    // Otra operación de mutabilidad
    array[0] = "🐦"; //modifica el elemento en la posición 0
    console.log(array); // [5]

    // Otra operación de mutabilidad
    array.length = 0; //elimina todos los elementos del array
    console.log(array); // []
    
    // Inmutabilidad
    let array2 = ["🐧", "🌲", "😎"];
    let array3 = [...array2, "📖"]; //es una operación que crea un nuevo array
    console.log(array2); // [1, 2, 3]
    console.log(array3); // [1, 2, 3, 4]

    // Otra operación de inmutabilidad
    let array4 = ["🐧", "🌲", "😎"];
    let array5 = array4.concat("🎅"); //es una operación que crea un nuevo array
    console.log(array4); // [1, 2, 3]
    console.log(array5); // [1, 2, 3, 4]

    // Otra operación de inmutabilidad
    let array6 = ["🐧", "🌲", "😎"];
    let array7 = array6.slice(0, 2); //es una operación que crea un nuevo array
    console.log(array6); // [1, 2, 3]
    console.log(array7); // [1, 2]

    // Otra operación de inmutabilidad
    let array8 = ["🐧", "🌲", "😎"];
    let array9 = array8.filter(item => item !== "🐧"); //es una operación que crea un nuevo array
    console.log(array8); // [1, 2, 3]
    console.log(array9); // [2, 3]

    // Otra operación de inmutabilidad
    let array10 = ["🐧", "🌲", "😎"];
    let array11 = array10.map(item => item + "✅"); //es una operación que crea un nuevo array
    console.log(array10); // [1, 2, 3]
    console.log(array11); // [1, 2, 3]

}

export { mutabilidadInmutabilidad };