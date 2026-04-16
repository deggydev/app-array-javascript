function includes() {
    console.log("::--------------includes--------------::");

    //includes sirve para verificar si un elemento 
    // existe en un array
    // retorna true si el elemento existe, false si no existe

    //validar si hay numeros pares
    const numbers = [1, 2, 3, 4, 5];
    const hasEven = numbers.includes(2);
    console.log("hasEven", hasEven);

    //validar si hay numeros impares
    const hasOdd = numbers.includes(1);
    console.log("hasOdd", hasOdd);

    //validar si hay numeros mayores a 10
    const hasGreater = numbers.includes(11);
    console.log("hasGreater", hasGreater);

    // valida si hay usuarios entregados
    const users = [
        { name: "John", age: 25, delivered: true },
        { name: "Jane", age: 30, delivered: true },
        { name: "Bob", age: 35, delivered: false },
    ];
    const hasDelivered = users.includes(user => user.delivered);
    console.log("hasDelivered", hasDelivered);

    //valida si hay persona de 30 años
    const hasAge30 = users.includes(user => user.age === 30);
    console.log("hasAge30", hasAge30);


    const animales = ["🐈‍⬛", "🐕‍🦺", "🐎", "🐄"];
    const hasCat = animales.includes("🐈‍⬛");
    console.log("hasCat", hasCat);
    const hasDog = animales.includes("🐕‍🦺");
    console.log("hasDog", hasDog);
    const hasHorse = animales.includes("🐎");
    console.log("hasHorse", hasHorse);
    const hasCow = animales.includes("🐄");
    console.log("hasCow", hasCow);
}

export { includes }