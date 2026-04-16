function Filter() {
    //filter basico
    console.log('::--------------filter--------------::');
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    //filter retorna un nuevo array con los elementos que cumplan la condición
    const numbersEven = numbers.filter(number => number % 2 === 0); 
    console.log(numbersEven);



    const products = [
        { name: 'laptop', description: 'laptop gaming', price: 1000 },
        { name: 'mouse', description: 'mouse gaming rgb', price: 50 },
        { name: 'keyboard', description: 'keyboard gaming', price: 100 },
        { name: 'monitor', description: 'monitor', price: 200 }
    ];

    //filter retorna un nuevo array con los elementos que cumplan la condición
    const productsExpensive = products.filter(product => product.price > 100);
    console.log(productsExpensive);

    //filter retorna un nuevo array con los elementos que cumplan la condición
    const productsName = products.filter((product) => {
        return product.name.includes('gaming') || product.description.includes('gaming');
    });
    console.log(productsName);

    
    const users = [
        { name: 'John', age: 20, city: 'New York' },
        { name: 'Jane', age: 25, city: 'Los Angeles' },
        { name: 'Bob', age: 30, city: 'Chicago' },
        { name: 'Alice', age: 35, city: 'Houston' }
    ];

    //filter retorna un nuevo array con los elementos que cumplan la condición
    // retornar usuarios mayores a 25 años
    const usersAge = users.filter((user) => {
        return user.age > 25;
    });
    console.log(usersAge);

    // el mismo pero sin return
    const usersAgeNoReturn = users.filter(user => user.age > 25);
    console.log(usersAgeNoReturn);

    // que la ciudad tengas mas de 5 caracteres
    const usersCity = users.filter(user => user.city.length > 5);
    console.log(usersCity);

    //--------------------------------
    // ejemplos de retorno con return, (), ({})
    //return explicito (return)
    const usersCityReturn = users.filter(user => {
        return user.city.length > 5;
    });
    console.log(usersCityReturn);

    //return implicito ()
    const usersCityReturnImplicit = users.filter(user => user.city.length > 5);
    console.log(usersCityReturnImplicit);

    //return con objeto ({}) pero sin return explixito
    const usersCityReturnObject = users.filter(user => ({
        name: user.name,
        city: user.city
    }));
    console.log(usersCityReturnObject);

    //return con objeto ({}) pero con return explixito
    // primero filtramos usuarios con ciudad > 5 caracteres, luego transformamos
    const usersCityReturnObjectWithReturn = users
        .filter(user => user.city.length > 5)
        .map(user => {
            return {
                nombre: user.name,
                ciudad: user.city,
                edad: user.age,
                email: user.email,
                esActivo : true,
            };
        });
    console.log("array original", users);
    console.log("array modificado con filter y map", usersCityReturnObjectWithReturn);




}

export { Filter };