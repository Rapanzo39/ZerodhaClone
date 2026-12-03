
const {model} = require("mongoose");

const { HoldingSchema } = require("../schemas/HoldingsSchema");
const HoldingsModel = new model("Holding", HoldingsSchema);

module.exports = { HoldingsModel };