function reduce() {
    
    //emeplo de reduce
    console.log("::----------reduce----------::");
    
    const numbers = [1, 2, 3, 4, 5];
    const sum = numbers.reduce((acumulador, numero) => acumulador + numero, 0);
    console.log("suma", sum);


    // mismo ejempolo con for
    let sumFor = 0;
    for (let i = 0; i < numbers.length; i++) {
        sumFor += numbers[i];
    }
    console.log("suma for", sumFor);

    //otro ejempl dereduce verifica cuantos numeros se repiten
    const numbers2 = [1, 2, 3, 4, 5, 4, 3, 2, 1, 1, 1, 1];
    const count = numbers2.reduce((acumulador, numero) => {
        if (acumulador[numero]) {
            acumulador[numero]++;
        } else {
            acumulador[numero] = 1;
        }
        return acumulador;
    }, {});
    console.log("count", count);
    console.log("numeros que se repiten", Object.keys(count).filter(key => count[key] > 1));

    //-------------------------------------------------------------------------------
    //otro ejemplo de reduce con objeto
    const users = [
        { name: "John", age: 25, level: "beginner" },
        { name: "Jane", age: 30, level: "intermediate" },
        { name: "Bob", age: 35, level: "advanced" },
        { name: "Alice", age: 40, level: "expert" },
        { name: "ricardo", age: 45, level: "expert" },
        { name: "Mario", age: 20, level: "intermediate" },
        { name: "Frank", age: 40, level: "beginner" },
        { name: "Diego", age: 51, level: "intermediate" }
    ];
    const userNames = users.reduce((acumulador, user) => {
        acumulador.push(user.name); // agregar el nombre del usuario al array
        return acumulador;
    }, []);
    console.log("userNames", userNames);

    //otro ejemplo de reduce con objeto
    const userLevels = users.reduce((acumulador, user) => {
        if (acumulador[user.level]) {
            acumulador[user.level]++;
        } else {
            acumulador[user.level] = 1;
        }
        return acumulador;
    }, {});
    console.log("userLevels", userLevels);



    //------------------------------------------------------------------
    //otro ejemplo con mumeros validar por rangos de 5 en 5 y contar cuantos numeros se repiten en cada rango
    // de 1-5 => 1:2 2:2 3:2 4:2 5:1
    // de 6-10 => 6:1 7:1 8:1 9:1 10:1
    // de 11-15 => 11:1 12:1 13:1 14:1 15:1
    const numero4 = [1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15,1];

    // Agrupar por rangos y contar repeticiones
    const rangosContados = numero4.reduce((acumulador, numero) => {
        // Determinar el rango (1-5, 6-10, 11-15, etc.)
        const rangoInicio = Math.floor((numero - 1) / 5) * 5 + 1;
        const rangoFin = rangoInicio + 4;
        const claveRango = `${rangoInicio}-${rangoFin}`;
        
        // Si el rango no existe, crearlo
        if (!acumulador[claveRango]) {
            acumulador[claveRango] = {};
        }
        
        // Contar el número específico dentro de su rango
        if (acumulador[claveRango][numero]) {
            acumulador[claveRango][numero]++;
        } else {
            acumulador[claveRango][numero] = 1;
        }
        
        return acumulador;
    }, {});
    
    console.log("Conteo por rangos:", rangosContados);
    
    // Mostrar resultados de forma más legible
    Object.keys(rangosContados).forEach(rango => {
        console.log(`Rango ${rango}:`, rangosContados[rango]);
    });

}
export { reduce };
