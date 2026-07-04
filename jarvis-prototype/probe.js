/*
==========================================
J.A.R.V.I.S. WhatsApp Probe
------------------------------------------
Purpose:
Developer utility for inspecting
incoming WhatsApp messages.

This module NEVER makes decisions.

It ONLY displays information.
==========================================
*/

function divider() {

    console.log(
        "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    );

}

function line(label, value) {

    console.log(
        `${label.padEnd(20)}: ${value ?? "N/A"}`
    );

}

function inspect(msg) {

    if (!msg) return;

    divider();

    console.log("🔍 WHATSAPP MESSAGE PROBE");

    divider();

    console.log();

    console.log("👤 IDENTITY");

    line("Push Name", msg.pushName);

    line("Remote JID", msg.key?.remoteJid);

    line("Participant", msg.key?.participant);

    line("Message ID", msg.key?.id);

    line("From Me", msg.key?.fromMe);

    console.log();

    console.log("💬 MESSAGE");

    const text =
        msg.message?.conversation ||
        msg.message?.extendedTextMessage?.text ||
        msg.message?.imageMessage?.caption ||
        msg.message?.videoMessage?.caption ||
        "[Non-text Message]";

    line("Type", Object.keys(msg.message || {})[0]);

    line("Content", text);

    console.log();

    console.log("📡 METADATA");

    line("Timestamp", msg.messageTimestamp);

    line("Status Broadcast", msg.key?.remoteJid === "status@broadcast");

    line("Group Chat", msg.key?.remoteJid?.endsWith("@g.us"));

    console.log();

    divider();

    console.log();

}

module.exports = {

    inspect

};