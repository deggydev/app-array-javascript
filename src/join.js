function join() {
    console.log("::--------------join--------------::");

    //join sirve para unir los elementos de un array en un string
    // retorna un string con los elementos separados por un separador

    const numbers = [1, 2, 3, 4, 5];
    const numbersString = numbers.join("-");
    console.log("numbersString", numbersString);

    const animales = ["🐈‍⬛", "🐕‍🦺", "🐎", "🐄"];
    const animalesString = animales.join(" - ");
    console.log("animalesString", animalesString);

    // split y join juntos
    const nombreCompleto = "Diego Frank Lipa Choque";
    const unidos = nombreCompleto.split(" ").join("-");
    console.log("unidos", unidos);

    const array =  [
    "Beautiful is better than ugly",
    "Explicit is better than implicit",
    "Simple is better than complex",
    "Complex is better than complicated",
    ]
    const arrayJoin = array.join(" ").split(" ").length;
    console.log("arrayJoin: ", arrayJoin);

}

export { join };