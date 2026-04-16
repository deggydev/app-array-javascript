function find() {
    console.log("::--------------find--------------::");

    //find sirve para encontrar el primer elemento que cumple 
    // con una condición
    // retorna el primer elemento que cumple con la condición, 
    // undefined si ninguno cumple

    //validar si hay numeros pares
    const numbers = [1, 2, 3, 4, 5];
    const firstEven = numbers.find((number) => number % 2 === 0);
    console.log("firstEven", firstEven);

    //validar si hay numeros impares
    const firstOdd = numbers.find((number) => number % 2 !== 0);
    console.log("firstOdd", firstOdd);

    //validar si hay numeros mayores a 10
    const firstGreater = numbers.find((number) => number > 10);
    console.log("firstGreater", firstGreater);

    // valida si hay usuarios entregados
    const users = [
        { name: "John", age: 25, delivered: true },
        { name: "Jane", age: 30, delivered: true },
        { name: "Bob", age: 35, delivered: false },
    ];
    const firstDelivered = users.find((user) => user.delivered);
    console.log("firstDelivered", firstDelivered);


    // validar si hay productos con imagen de arroz
    const products = [
        { name: "carne", price: 100, imagen:"🥩" },
        { name: "ambusguesa", price: 200, imagen:"🍔" },
        { name: "platano", price: 300, imagen:"🍌" },
        { name: "arroz", price: 300, imagen:"🍚" },
    ];
    const firstProduct = products.find((product) => product.imagen === "💩");
    console.log("firstProduct", firstProduct); // undefined
}

export { find }
