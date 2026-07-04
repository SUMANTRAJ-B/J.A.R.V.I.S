const registry = require("./registry");
const prompt = require("./prompt");

function getRegistry() {
    return registry;
}

module.exports = {
    describe: prompt.describe,
    getRegistry
};