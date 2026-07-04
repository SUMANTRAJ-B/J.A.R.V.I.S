const PLAN_STATUS = require("./planStatus");

class Plan {

    constructor(id, taskId) {

        this.id = id;

        this.taskId = taskId;

        this.status = PLAN_STATUS.CREATED;

        this.steps = [];

        this.currentStep = 0;

        this.createdAt = new Date();

        this.updatedAt = new Date();

    }

    addStep(step) {

        this.steps.push(step);

        this.updatedAt = new Date();

    }

    start() {

        this.status = PLAN_STATUS.RUNNING;

        this.updatedAt = new Date();

    }

    nextStep() {

        if (this.currentStep < this.steps.length - 1) {

            this.currentStep++;

        }

        this.updatedAt = new Date();

    }

    complete() {

        this.status = PLAN_STATUS.COMPLETED;

        this.updatedAt = new Date();

    }

    fail() {

        this.status = PLAN_STATUS.FAILED;

        this.updatedAt = new Date();

    }

}

module.exports = Plan;