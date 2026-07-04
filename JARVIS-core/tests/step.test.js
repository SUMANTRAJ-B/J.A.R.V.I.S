const Step = require("../src/core/planner/step");

const step = new Step(

    1,

    1,

    "open_chrome",

    "Open Google Chrome"

);

console.log(step);

step.start();

console.log(step);

step.complete("Chrome opened successfully.");

console.log(step);