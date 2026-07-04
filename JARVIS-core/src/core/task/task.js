const STATUS = require("./status");
const PRIORITY = require("./priority");

class Task {

    constructor(id, goal, owner) {

        this.id = id;

        this.goal = goal;

        this.owner = owner;

        this.status = STATUS.CREATED;

        this.priority = PRIORITY.NORMAL;

        this.createdAt = new Date();

        this.updatedAt = new Date();

        this.result = null;
    }

    updateStatus(status) {

        this.status = status;

        this.updatedAt = new Date();
    }

    updatePriority(priority) {

        this.priority = priority;

        this.updatedAt = new Date();
    }

    complete(result) {

        this.result = result;

        this.status = STATUS.COMPLETED;

        this.updatedAt = new Date();
    }

    fail(reason) {

        this.result = reason;

        this.status = STATUS.FAILED;

        this.updatedAt = new Date();
    }

}

module.exports = Task;