const fs = require("fs");
const {
    default: makeWASocket,
    useMultiFileAuthState,
    DisconnectReason
} = require("@whiskeysockets/baileys");

const qrcode = require("qrcode-terminal");
const P = require("pino");

const { askJarvis } = require("./jarvis");

const tools = require("./tools");

const monitor = require("./monitor");

const probe = require("./probe");

const botMessages = new Set();

const pendingSelections = {};

const TOOL_REGISTRY = {

    open_notepad: tools.openNotepad,
    close_notepad: tools.closeNotepad,

    open_calculator: tools.openCalculator,
    close_calculator: tools.closeCalculator,

    open_chrome: tools.openChrome,
    close_chrome: tools.closeChrome,

    open_vscode: tools.openVSCode,
    close_vscode: tools.closeVSCode,

    list_running_apps: tools.listRunningApps,

    take_screenshot: tools.takeScreenshot

};

const USERS = {

    "918270343037@s.whatsapp.net": "owner", //ME

    "919677681767@s.whatsapp.net": "trusted", //SHE

    "919361436961@s.whatsapp.net": "trusted", //Kissa

    "919790443719@s.whatsapp.net": "trusted" //Thanos

};

const ID_MAP = {

    "143550759059680@lid":"918270343037@s.whatsapp.net", //ME

    //"143550759059680@lid":"919677681767@s.whatsapp.net", //SHE

    "163711721468002@lid":"919361436961@s.whatsapp.net", //Kissa

    "158372691239040@lid":"919790443719@s.whatsapp.net", //Thanos

};

async function executeTool(result) {

    try {

        const toolName = result.tool;

       
        if (!TOOL_REGISTRY[toolName]) {

    return {

        success: false,

        error:
            `Tool '${toolName}' does not exist.`

    };
}

        const output =
    
    await TOOL_REGISTRY[toolName]();

return {

    success: true,

    output

};

    }
    catch (error) {

        monitor.error({

            source: "Tool Engine",

            message: error.message,

            details: error.stack

        });

        return {

    success: false,

    error:
        error.message

};
    }
}

async function startBot() {

    const {
        state,
        saveCreds
    } =
        await useMultiFileAuthState(
            "auth"
        );

    const sock = makeWASocket({
        auth: state,
        logger: P({
            level: "silent"
        }),
        printQRInTerminal: false
    });

    sock.ev.on(
        "creds.update",
        saveCreds
    );

    sock.ev.on(
        "connection.update",
        (update) => {

            const {
                connection,
                lastDisconnect,
                qr
            } = update;

            if (qr) {

                console.log(
                    "\nScan this QR:\n"
                );

                qrcode.generate(
                    qr,
                    {
                        small: true
                    }
                );
            }

            if (
                connection === "open"
            ) {

                //console.clear();

                console.log(
                    "═══════════════════════════════"
                );

                console.log(
                    "🤖 JARVIS CONNECTED"
                );

                console.log(
                    "═══════════════════════════════"
                );
            }

            if (
    connection === "close"
) {

    console.log(
        "❌ Connection Closed"
    );

    console.log(
        "Disconnect info:",
        lastDisconnect
    );

    const shouldReconnect =
        lastDisconnect
            ?.error
            ?.output
            ?.statusCode !==
        DisconnectReason.loggedOut;

    console.log(
        "Reconnect:",
        shouldReconnect
    );

    if (
        shouldReconnect
    ) {
        startBot();
    }
}
        }
    );

    sock.ev.on(
        "messages.upsert",
	
        async (m) => {

            try {

                const msg =
                    m.messages?.[0];
                
                const messageType =
                    Object.keys(msg.message || {})[0];

                const ALLOWED_MESSAGE_TYPES = [
                    "conversation",
                    "extendedTextMessage"
                ];

                if (!ALLOWED_MESSAGE_TYPES.includes(messageType)) {
                    return;
                }

                probe.inspect(msg);

                if (!msg) return;
                if (!msg.message) return;

                const messageId =
                    msg.key.id;

                if (
                    botMessages.has(
                        messageId
                    )
                ) {
                    return;
                }

                const chatId =
    msg.key.remoteJid;
		if (
    chatId ===
    "status@broadcast"
) {
    return;
}
const rawId =
    msg.key.participant ||
    msg.key.remoteJidAlt ||
    msg.key.remoteJid;

const authId =
    ID_MAP[rawId] ||
    rawId;

const role =
    USERS[authId];

if (!role) {

    console.log(
        `🚫 Blocked user: ${authId}`
    );

    return;
}

monitor.start({

    timestamp: new Date().toLocaleTimeString(),

    requestId: messageId,

    sender: authId,

    role: role,

    chat: chatId

});

/* =========================
   FILE SELECTION FIRST
========================= */

if (
    pendingSelections[chatId]
) {

    const choice =
        parseInt(
            msg.message
                .conversation ||
            msg.message
                .extendedTextMessage
                ?.text ||
            ""
        );

    const files =
        pendingSelections[chatId];

    if (
        !isNaN(choice) &&
        choice >= 1 &&
        choice <= files.length
    ) {

        const selectedFile =
            files[choice - 1];

        await sock.sendMessage(
            chatId,
            {
                document:
                    fs.readFileSync(
                        selectedFile.path
                    ),

                fileName:
                    selectedFile.name
            }
        );

        delete pendingSelections[
            chatId
        ];

        return;
    }
}

/* =========================
   WAKE WORD SYSTEM
========================= */

const isGroup =
    chatId.endsWith("@g.us");

const text =
    msg.message
        .conversation ||
    msg.message
        .extendedTextMessage
        ?.text ||
    "";

let cleanText = text;

/* GROUPS */

if (isGroup) {

    if (
        !text
            .toLowerCase()
            .startsWith("@jarvis ")
    ) {
        return;
    }

    cleanText =
        text.substring(8).trim();
}

/* PRIVATE CHATS */

else {

    if (role !== "owner") {

        if (
            !text
                .toLowerCase()
                .startsWith("jarvis ")
        ) {
            return;
        }

        cleanText =
            text.substring(7).trim();
    }
}

if (
    !cleanText.trim()
) {
    return;
}

                const start =
    Date.now();

const rawReply =
    await askJarvis(
        cleanText
    );

console.log(
    "QWEN TIME:",
    Date.now() - start,
    "ms"
);

let replyText =
    rawReply;

try {

    const result =
        JSON.parse(rawReply);

    // find_file code

    if (
    result.tool ===
    "find_file"
) {

    const matches =
        await tools.findFile(
            result.filename
        );

    if (
        matches.length === 0
    )
    {
        replyText =
            "No matching files found.";
    }
    else
    {
        replyText =
            "Found files:\n\n";

        matches.forEach(
            (file, index) => {

                replyText +=
                    `${index + 1}. ${file.name}\n`;
            }
        );


    }
}

    // send_file code

if (
    result.tool ===
    "send_file"
) {

    const searchTerm =
        result.filename
            .replace(/_/g, " ")
            .trim();

    const matches =
        await tools.findFile(
            searchTerm
        );

    if (
        matches.length === 0
    ) {

        replyText =
            "No matching files found.";

    }
    else if (
        matches.length === 1
    ) {

        await sock.sendMessage(
            chatId,
            {
                document: {
                    url: matches[0].path
                },

                fileName:
                    matches[0].name
            }
        );

        return;

    }
    else {

        pendingSelections[
            chatId
        ] = matches;

        replyText =
            "I found multiple files:\n\n";

        matches.forEach(
            (file, index) => {

                replyText +=
                    `${index + 1}. ${file.name}\n`;

            }
        );

        replyText +=
            "\nReply with the file number.";

    }
}
    let toolOutput = null;

    if (
    result.tool &&
    result.tool !== "none" &&
    result.tool !== "find_file" &&
    result.tool !== "send_file"
) {

    toolOutput =
    await executeTool(result);

    monitor.execution({

        mode: result.tool === "none"
            ? "Conversation"
            : "Action",

        tool: result.tool,

        success: toolOutput
            ? toolOutput.success
            : true,

        reason: toolOutput
            ? toolOutput.error
            : null

    });

}

    if (
        toolOutput &&
        !toolOutput.success
    ) {

        replyText =
            `❌ ${toolOutput.error}`;
    }
    else if (
    result.tool ===
    "take_screenshot" &&
    toolOutput &&
    toolOutput.success
) {

        await sock.sendMessage(
            chatId,
            {
                image: fs.readFileSync(
                    toolOutput.output
                ),
                caption:
                    "📸 Screenshot captured."
            }
        );

        return;
    }
    else if (
        result.tool ===
        "list_running_apps"
    ) {

        replyText =
            toolOutput.output;
    }
    else if (
        toolOutput &&
        toolOutput.success &&
        result.response
    ) {

        replyText =
            result.response;
    }
    else if (
        result.response
    ) {

        replyText =
            result.response;
    }

}
catch {

    // raw text fallback

}

monitor.response({

    user: text,

    jarvis: replyText

});

const sent =
    await sock.sendMessage(
        chatId,
        {
            text: replyText
        }
    );

    monitor.summary({

        model: "qwen2.5:3b",

        llmTime: Date.now() - start,

        totalTime: Date.now() - start,

        status: "Success"

    });


botMessages.add(
    sent.key.id
);

            }
            catch (error) {

                monitor.error({

                    source: "Bot",

                    message: error.message,

                    details: error.stack

                });
            }
        }
    );
}

startBot();