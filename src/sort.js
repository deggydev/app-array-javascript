function sort() {
    console.log("::--------------sort--------------::");

    //sort sirve para ordenar los elementos de un array
    // retorna un array con los elementos ordenados

    const numbers = [1, 2, 3, 4, 5];
    const numbersSorted = numbers.sort();
    console.log("numbersSorted", numbersSorted);

    const animales = ["🐈‍⬛", "🐕‍🦺", "🐎", "🐄"];
    const animalesSorted = animales.sort();
    console.log("animalesSorted", animalesSorted);

    // sort con numeros
    const numbers2 = [1, 2, 3, 4, 5, 10, 20, 30];
    const numbers2Sorted = numbers2.sort((a, b) => a - b);
    console.log("numbers2Sorted", numbers2Sorted);

    // sort con numeros descendente
    const numbers3 = [1, 2, 3, 4, 5, 10, 20, 30];
    const numbers3Sorted = numbers3.sort((a, b) => b - a);
    console.log("numbers3Sorted", numbers3Sorted);

}

export { sort };