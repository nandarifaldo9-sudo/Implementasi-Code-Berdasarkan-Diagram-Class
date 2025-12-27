class Guitar {
    constructor(serialNumber, price, builder, model, type, backWood, topWood) {
        this.serialNumber = serialNumber;
        this.price = price;       
        this.builder = builder;   
        this.model = model;       
        this.type = type;         
        this.backWood = backWood; 
        this.topWood = topWood;   
    }

    getSerialNumber() {
        return this.serialNumber;
    }

    getPrice() {
        return this.price;
    }

    setPrice(newPrice) {
        this.price = newPrice;
    }

    getBuilder() {
        return this.builder;
    }

    getModel() {
        return this.model;
    }

    getType() {
        return this.type;
    }

    getBackWood() {
        return this.backWood;
    }

    getTopWood() {
        return this.topWood;
    }
}

class Inventory {
    constructor() {
        this.guitars = [];
    }

    addGuitar(serialNumber, price, builder, model, type, backWood, topWood) {
        const newGuitar = new Guitar(serialNumber, price, builder, model, type, backWood, topWood);
        this.guitars.push(newGuitar);
    }

    getGuitar(serialNumber) {
        for (const guitar of this.guitars) {
            if (guitar.getSerialNumber() === serialNumber) {
                return guitar;
            }
        }
        return null;
    }

    search(searchGuitar) {
        for (const guitar of this.guitars) {
            
            const builder = searchGuitar.getBuilder();
            if (builder && builder !== "" && builder !== guitar.getBuilder()) {
                continue;
            }

            const model = searchGuitar.getModel();
            if (model && model !== "" && model !== guitar.getModel()) {
                continue;
            }

            const type = searchGuitar.getType();
            if (type && type !== "" && type !== guitar.getType()) {
                continue;
            }

            const backWood = searchGuitar.getBackWood();
            if (backWood && backWood !== "" && backWood !== guitar.getBackWood()) {
                continue;
            }

            const topWood = searchGuitar.getTopWood();
            if (topWood && topWood !== "" && topWood !== guitar.getTopWood()) {
                continue;
            }

            return guitar;
        }
        
        return null;
    }
}

const inventory = new Inventory();

inventory.addGuitar("V95693", 1499.95, "Fender", "Stratocaster", "electric", "Alder", "Alder");
inventory.addGuitar("V95123", 1549.95, "Fender", "Stratocaster", "electric", "Alder", "Alder");
inventory.addGuitar("G12345", 2100.00, "Gibson", "Les Paul", "electric", "Mahogany", "Maple");

const whatErinLikes = new Guitar("", 0, "Fender", "Stratocaster", "electric", "Alder", "Alder");

console.log("--- Mulai Pencarian ---");
const guitar = inventory.search(whatErinLikes);

if (guitar) {
    console.log("Erin, you might like this " + 
        guitar.getBuilder() + " " + guitar.getModel() + 
        " type " + guitar.getType() + " guitar:\n   " +
        guitar.getBackWood() + " back and sides,\n   " +
        guitar.getTopWood() + " top.\nYou can have it for only $" +
        guitar.getPrice() + "!");
} else {
    console.log("Sorry, Erin, we have nothing for you.");
}