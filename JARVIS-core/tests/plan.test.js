const Plan = require("../src/core/planner/plan");
const Step = require("../src/core/planner/step");

const plan = new Plan(1, 101);

plan.addStep(

    new Step(
        1,
        1,
        "open_chrome",
        "Open Google Chrome"
    )

);

plan.addStep(

    new Step(
        2,
        2,
        "take_screenshot",
        "Capture the screen"
    )

);

console.log(plan);

plan.start();

console.log(plan);

plan.nextStep();

console.log(plan);

plan.complete();

console.log(plan);