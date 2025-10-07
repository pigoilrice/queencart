const cartRepository = require("./repository");

class CartsRepository extends cartRepository {}

module.exports = new CartsRepository("carts.json");
