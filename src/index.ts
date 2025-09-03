// 1) Interface Vehicle
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// 2) Classe Car qui implémente Vehicle
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Moteur de voiture démarré");
  }
}

// 3) Créer une instance
const myCar = new Car("Toyota", "Corolla", 2022);

// 4) Appeler start()
myCar.start();
