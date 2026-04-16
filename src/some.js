import { areIntervalsOverlapping } from "date-fns";

function some() {
    console.log("::--------------some--------------::");

    //some sirve para validar si al menos un 
    // elemento de un array cumple con una condición
    // retorna true si al menos uno cumple con la
    //  condición, false si ninguno cumple

    //validar si hay numeros pares
    const numbers = [1, 2, 3, 4, 5];
    const hasEven = numbers.some((number) => number % 2 === 0);
    console.log("hasEven", hasEven);

    //validar si hay numeros impares
    const hasOdd = numbers.some((number) => number % 2 !== 0);
    console.log("hasOdd", hasOdd);

    //validar si hay numeros mayores a 10
    const hasGreater = numbers.some((number) => number > 10);
    console.log("hasGreater", hasGreater);

    // valida si hay usuarios entregados
    const users = [
        { name: "John", age: 25, delivered: true },
        { name: "Jane", age: 30, delivered: true },
        { name: "Bob", age: 35, delivered: false },
    ];
    const hasDelivered = users.some((user) => user.delivered);
    console.log("hasDelivered", hasDelivered);

    // ejemplo de citas valida cruces de horarios con fechas y horas usando date-fns
    const appointments = [
        { start: new Date("2025-10-15T09:00:00"), end: new Date("2025-10-15T10:00:00") },
        { start: new Date("2025-10-15T10:30:00"), end: new Date("2025-10-15T11:30:00") },
        { start: new Date("2025-10-15T11:00:00"), end: new Date("2025-10-15T12:00:00") },
        { start: new Date("2025-10-15T12:30:00"), end: new Date("2025-10-15T13:30:00") },
    ];

    // Rango de prueba para verificar si hay conflictos
    const testRange = {
        start: new Date("2025-10-15T10:30:00"),
        end: new Date("2025-10-15T11:00:00")
    };

    // Verificar si el rango de prueba cruza con alguna cita existente
    const hasConflict = appointments.some((appointment) => {
        return areIntervalsOverlapping(
            { start: appointment.start, end: appointment.end },
            { start: testRange.start, end: testRange.end }
        );
    });
    
    console.log("¿Hay conflicto con el rango de prueba?", hasConflict);
    console.log("Rango de prueba:", testRange);
    
    // Probar con un rango que no debería tener conflicto
    const noConflictRange = {
        start: new Date("2025-10-15T13:30:00"),
        end: new Date("2025-10-15T14:30:00")
    };
    
    const hasNoConflict = appointments.some((appointment) => {
        return areIntervalsOverlapping(
            { start: appointment.start, end: appointment.end },
            { start: noConflictRange.start, end: noConflictRange.end }
        );
    });
    
    console.log("¿Hay conflicto con rango sin conflicto?", hasNoConflict);
    console.log("Rango sin conflicto:", noConflictRange);
  
}
export { some };
