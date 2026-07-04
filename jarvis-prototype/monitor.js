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

    printSection("🧠 DECISION ENGINE");

    printLine(
        "Intent",
        data.intent
    );

    printLine(
        "Mode",
        data.mode
    );

    printLine(
        "Prompt",
        data.prompt
    );

    printLine(
        "Model",
        data.model
    );

    printLine(
        "HTTP",
        `${data.status} ${data.ok ? "OK" : "FAILED"}`
    );

    console.log();

}

function execution(data) {

    printSection("⚡ EXECUTION");

    printLine("Mode", data.mode);

    printLine("Tool", data.tool || "None");

    printLine(
        "Status",
        data.success
            ? "Success"
            : data.reason || "No Action Required"
    );

    console.log();

}

function response(data) {

    printSection("🤖 RESPONSE");

    printLine("User", data.user);

    printLine("Jarvis", data.jarvis);

    console.log();

}

function summary(data) {

    printSection("📊 SUMMARY");

    printLine("Model", data.model);

    printLine("LLM Time", `${data.llmTime} ms`);

    printLine("Total Time", `${data.totalTime} ms`);

    printLine("Status", data.status);

    printFooter();

}

function error(data) {

    printSection("❌ ERROR");

    printLine("Source", data.source);

    printLine("Message", data.message);

    if (data.details) {

        printLine("Details", data.details);

    }

    console.log();

    printFooter();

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

