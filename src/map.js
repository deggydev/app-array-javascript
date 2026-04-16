function usoMap() {

    console.log("::--------------map--------------::");
    //map es un metodo que crea un nuevo array con los 
    // resultados de la funcion proporcionada
    //no modifica el array original

    const ordersInitial = [
        { id: 1, product: "Laptop", price: 1000 },
        { id: 2, product: "Mouse", price: 25 },
        { id: 3, product: "Keyboard", price: 75 }
    ];
    
    //ejemplo claro de immutable (inmutabilidad)
    const ordersWithTax = ordersInitial.map(order => ({
        ...order, // copia todos los campos del objeto original 
        tax: order.price * 0.16 // agrega el campo tax
    }));

    console.log(ordersInitial);
    console.log(ordersWithTax);

    // () te ahora el uso de return //clave🐝
    const ordersWithTaxReturn = ordersInitial.map(order => {
        return {
            ...order,
            tax: order.price * 0.16
        };
    });

    console.log(ordersWithTaxReturn);

    
    //otro ejemplo de map con return
    const numbers = [1, 2, 3, 4, 5];
    const numbersDoubled = numbers.map(number => {
        return number * 2;
    });
    console.log(numbersDoubled);

    // lo mismo pero sin return
    const numbersDoubledWithoutReturn = numbers.map(number => number * 2);
    console.log(numbersDoubledWithoutReturn);




}

export { usoMap };