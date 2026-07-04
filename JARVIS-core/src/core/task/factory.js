const Task = require("./task");

let nextId = 1;

function create(goal, owner) {

    const task = new Task(
        nextId++,
        goal,
        owner
    );

    return task;
}

module.exports = create;