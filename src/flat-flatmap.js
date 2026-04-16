function flatFlatmap() {
    console.log("::--------------flat-flatmap--------------::");

    // flat sirve para aplanar arrays
    // retorna un nuevo array con los elementos de los arrays aplanados

    const numbers = [1, 2, 3, 4, 5];
    const numbers2 = [6, 7, 8, 9, 10, [11, 12, 13, 14, 15]];
    const numbers3 = numbers2.flat();
    console.log("numbers3", numbers3);


    const numbers4 = [1, 2, 3, 4, 5, [6, 7, 8, 9, 10, [11, 12, 13, 14, 15]]];
    const numbers5 = numbers4.flat(2);
    console.log("numbers5", numbers5);

    // flatMap sirve para aplanar arrays y 
    // aplicar una función a cada elemento
    // retorna un nuevo array con los elementos
    //  de los arrays aplanados y aplicados la función

    // ejemplo 
    const numbers6 = [1, 2, 3, 4, 5];
    const numbers7 = numbers6.flatMap(x => [x, x * 2]);
    console.log("numbers7", numbers7);

    const numbers8 = [1, 2, 3, 4, 5];
    const numbers9 = numbers8.flatMap(x => [x, x * 2, x * 3]);
    console.log("numbers9", numbers9);


}

export { flatFlatmap };