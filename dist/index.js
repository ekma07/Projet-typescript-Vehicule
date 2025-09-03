"use strict";
// 2) Classe Car qui implémente Vehicle
class Car {
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Moteur de voiture démarré");
    }
}
// 3) Créer une instance
const myCar = new Car("Toyota", "Corolla", 2022);
// 4) Appeler start()
myCar.start();
