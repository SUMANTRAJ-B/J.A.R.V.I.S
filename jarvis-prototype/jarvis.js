const core = require("../JARVIS-core/src/core");

const { detectIntent } = require("./intent");

const monitor = require("./monitor");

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

        const prompt =
            intent.mode === "action"
                ? actionPrompt()
                : conversationPrompt();

        conversationHistory.push({

            role: "user",

            content: message

        });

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

        const raw = await response.text();

        //console.log(raw);

        const data = JSON.parse(raw);

        monitor.decision({

            intent: intent.mode,

            mode: intent.mode,

            prompt:
                intent.mode === "action"
                    ? "Action Prompt"
                    : "Conversation Prompt",

            model: MODEL,

            status: response.status,

            ok: response.ok

        });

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

        monitor.error({

            source: "Jarvis",

            message: error.message,

            details: error.stack

        });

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