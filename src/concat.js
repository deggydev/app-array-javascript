function concat() {
    console.log("::--------------concat--------------::");

    // concat sirve para unir dos o más arrays
    // retorna un nuevo array con los elementos de los arrays unidos

    const numbers = [1, 2, 3, 4, 5];
    const numbers2 = [6, 7, 8, 9, 10];
    const numbers3 = numbers.concat(numbers2);

    console.log("numbers", numbers);
    console.log("numbers2", numbers2);
    console.log("numbers3", numbers3);


    const numbers4 = numbers.concat(numbers2, [11, 12, 13, 14, 15]);
    console.log("numbers4", numbers4);

    // ejemplo con spread operator (emeplo)
    const numbers5 = [...numbers, ...numbers2, 11, 12, 13, 14, 15];
    console.log("numbers5", numbers5);




}

export { concat };