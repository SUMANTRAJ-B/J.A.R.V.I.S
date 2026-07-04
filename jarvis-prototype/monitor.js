/*
==========================================
J.A.R.V.I.S. Prototype Monitor
------------------------------------------
Purpose:
Displays the complete lifecycle of every
request in a clean, readable format.

This module NEVER makes decisions.
It ONLY displays information.
==========================================
*/

// ======================================================
// CONSTANTS
// ======================================================

const DOUBLE_LINE =
    "══════════════════════════════════════════════════════════════════════";

const SECTION_LINE =
    "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━";

const DIVIDER_LINE =
    "──────────────────────────────────────────────────────────────────────";

const LABEL_WIDTH = 16;

// ======================================================
// PRIVATE HELPERS
// ======================================================

function printHeader() {

    console.log(DOUBLE_LINE);
    console.log("⚙️  J.A.R.V.I.S. Prototype Monitor");
    console.log(DOUBLE_LINE);

}

function printFooter() {

    console.log(DOUBLE_LINE);

}

function printDivider() {

    console.log(DIVIDER_LINE);

}

function printSection(title) {

    console.log(SECTION_LINE);
    console.log(title);
    console.log(SECTION_LINE);

}

function printLine(label, value) {

    const text =
        value === undefined ||
        value === null ||
        value === ""
            ? "—"
            : String(value);

    console.log(
        `${label.padEnd(LABEL_WIDTH)} : ${text}`
    );

}

// ======================================================
// PUBLIC API
// (Sprint 3)
// ======================================================

function start(data) {

    printHeader();

    printLine("🕒 Time", data.timestamp);

    printLine("🔢 Request", `#${data.requestId}`);

    console.log();

    printLine("👤 Sender", data.sender);

    printLine("🪪 Role", data.role);

    printLine("💬 Chat", data.chat);

    console.log();

}

function decision(data) {

}

function execution(data) {

}

function response(data) {

}

function summary(data) {

}

function error(data) {

}

// ======================================================

module.exports = {

    start,

    decision,

    execution,

    response,

    summary,

    error

};
