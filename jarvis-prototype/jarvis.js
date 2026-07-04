const core = require("../JARVIS-core/src/core");

const { detectIntent } = require("./intent");

const MODEL = "qwen2.5:3b";

const {

    conversationPrompt,

    actionPrompt

} = require("./prompts");

const MAX_EXCHANGES = 20;

let conversationHistory = [];

function needsAction(message) {

    const text = message.toLowerCase();

    const keywords = [

        "open",
        "close",
        "take",
        "capture",
        "show",
        "find",
        "search",
        "send",
        "list",
        "run"

    ];

    return keywords.some(keyword => text.includes(keyword));

}

async function askJarvis(message) {

    try {

        const intent = detectIntent(message);

        console.log("INTENT:", intent.mode);

        const prompt =
            intent.mode === "action"
                ? actionPrompt()
                : conversationPrompt();

        conversationHistory.push({

            role: "user",

            content: message

        });

        console.log("MODE:", intent.mode);

        /*console.log(
            JSON.stringify(conversationHistory, null, 2)
        );*/

        const response = await fetch(
            "http://127.0.0.1:11434/api/chat",
            {
                method: "POST",
                headers: {
                    "Content-Type":
                        "application/json"
                },
                body: JSON.stringify({

                    model: MODEL,

                    messages: [

                        {
                            role: "system",
                            content: prompt
                        },

                        ...conversationHistory

                    ],

                    stream: false
                })
            }
        );

        console.log("STATUS:", response.status);
        console.log("OK:", response.ok);

        const raw = await response.text();

        //console.log(raw);

        const data = JSON.parse(raw);

        const assistantReply = data.message?.content || "";

        conversationHistory.push({

            role: "assistant",

            content: assistantReply

        });

        /*console.log("UPDATED HISTORY:");
        console.log(JSON.stringify(conversationHistory, null, 2));*/

        const MAX_MESSAGES = MAX_EXCHANGES * 2;

        while (conversationHistory.length > MAX_MESSAGES) {

            conversationHistory.splice(0, 2);

        }

        return (
            data.message?.content ||
            JSON.stringify({
                tool: "none",
                response:
                    "No response generated."
            })
        );

    }
    catch (error) {

        console.error(
            "JARVIS ERROR:",
            error
        );

        return JSON.stringify({

            tool: "none",

            response:
                "Sorry, I couldn't reach the local AI model."
        });
    }
}

module.exports = {
    askJarvis
};