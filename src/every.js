function every() {
    console.log("::--------------every--------------::");
    //evert sirve para validar si todos los elementos 
    // de un array cumplen con una condición
    // retorna true si todos cumplen con la condición,
    //  false si al menos uno no cumple


    //validar si todos los numeros son pares
    const numbers = [2, 4, 6, 8, 10];
    const allEven = numbers.every((number) => number % 2 === 0);
    console.log("allEven", allEven);

    //validar si todos los numeros son impares
    const allOdd = numbers.every((number) => number % 2 !== 0);
    console.log("allOdd", allOdd);

    //validar si todos los numeros son mayores a 10
    const allGreater = numbers.every((number) => number > 10);
    console.log("allGreater", allGreater);

    // valida si todos los usuarios son mayores de edad
    const users = [
        { name: "John", age: 25 },
        { name: "Jane", age: 30 },
        { name: "Bob", age: 35 },
    ];
    const allAdult = users.every((user) => user.age >= 18);
    console.log("allAdult", allAdult);
}
export { every };