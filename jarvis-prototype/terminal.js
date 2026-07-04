const readline = require("readline");

const { askJarvis } = require("./jarvis");

const tools = require("./tools");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function executeTool(result) {

    const toolRegistry = {

        open_notepad:
            tools.openNotepad,

        close_notepad:
            tools.closeNotepad,

        open_calculator:
            tools.openCalculator,

        close_calculator:
            tools.closeCalculator,

        open_chrome:
            tools.openChrome,

        close_chrome:
            tools.closeChrome,

        open_vscode:
            tools.openVSCode,

        close_vscode:
            tools.closeVSCode,

        list_running_apps:
            tools.listRunningApps,

        take_screenshot:
            tools.takeScreenshot,

        find_file:
            () => tools.findFile(
                result.filename
            ),

        send_file:
            () => tools.sendFile(
                result.filename
            )
    };

    if (
        !toolRegistry[result.tool]
    ) {
        return null;
    }

    return await toolRegistry[
        result.tool
    ]();
}

async function askLoop() {

    rl.question(
        "\nYou: ",
        async (input) => {

            try {

                const rawReply =
                    await askJarvis(
                        input
                    );

                console.log(
                    "\nRAW QWEN RESPONSE:"
                );

                console.log(
                    rawReply
                );

                let result;

try {

    result =
        JSON.parse(rawReply);

}
catch {

    result = {

        tool: "none",

        response:
            rawReply

    };
}

                const toolOutput =
                    await executeTool(
                        result
                    );

                console.log(
                    "\nJarvis:",
                    result.response ||
                    "Tool request received."
                );

                if (
                    toolOutput
                ) {

                    console.log(
                        "\nTool Output:"
                    );

                    console.log(
                        toolOutput
                    );
                }
            }
            catch (error) {

                console.log(
                    error
                );
            }

            askLoop();
        }
    );
}

console.log(
    "🤖 Jarvis Terminal Mode"
);

askLoop();