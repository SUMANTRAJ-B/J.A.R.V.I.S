const STEP_STATUS = require("./stepStatus");

class Step {

    constructor(id, order, action, description) {

        this.id = id;

        this.order = order;

        this.action = action;

        this.description = description;

        this.status = STEP_STATUS.PENDING;

        this.result = null;

    }

    start() {

        this.status = STEP_STATUS.RUNNING;

    }

    complete(result) {

        this.status = STEP_STATUS.COMPLETED;

        this.result = result;

    }

    fail(reason) {

        this.status = STEP_STATUS.FAILED;

        this.result = reason;

    }

}

module.exports = Step;