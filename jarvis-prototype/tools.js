const path = require("path");
const os = require("os");
const fs = require("fs");
const screenshot = require("screenshot-desktop");
const { exec } = require("child_process");

function runCommand(command) {

    return new Promise((resolve) => {

        exec(
            command,
            (error, stdout, stderr) => {

                if (error) {

                    resolve(
                        `Error: ${error.message}`
                    );

                    return;
                }

                if (stderr) {

                    resolve(
                        stderr
                    );

                    return;
                }

                resolve(
                    stdout
                );
            }
        );
    });
}

/* =========================
   OPEN APPLICATIONS
========================= */

async function openNotepad() {

    exec("notepad");

    return "Opening Notepad.";
}

async function openCalculator() {

    exec("calc");

    return "Opening Calculator.";
}

async function openChrome() {

    exec("start chrome");

    return "Opening Chrome.";
}

async function openVSCode() {

    exec("code");

    return "Opening VS Code.";
}

/* =========================
   CLOSE APPLICATIONS
========================= */

async function closeNotepad() {

    await runCommand(
        "taskkill /IM notepad.exe /F"
    );

    return "Closing Notepad.";
}

async function closeCalculator() {

    await runCommand(
        "taskkill /IM CalculatorApp.exe /F"
    );

    return "Closing Calculator.";
}

async function closeChrome() {

    await runCommand(
        "taskkill /IM chrome.exe /F"
    );

    return "Closing Chrome.";
}

async function closeVSCode() {

    await runCommand(
        "taskkill /IM Code.exe /F"
    );

    return "Closing VS Code.";
}

/* =========================
   SYSTEM TOOLS
========================= */

async function listRunningApps() {

    const output =
        await runCommand(
            "tasklist"
        );

    const importantApps = [];

    const appMap = {

        "chrome.exe":
            "Google Chrome",

        "Code.exe":
            "VS Code",

        "notepad.exe":
            "Notepad",

        "CalculatorApp.exe":
            "Calculator",

        "msedge.exe":
            "Microsoft Edge",

        "Spotify.exe":
            "Spotify",

        "Discord.exe":
            "Discord",

        "explorer.exe":
            "Windows Explorer"

    };

    Object.keys(appMap)
        .forEach((process) => {

            if (
                output
                    .toLowerCase()
                    .includes(
                        process.toLowerCase()
                    )
            ) {

                importantApps.push(
                    appMap[process]
                );
            }
        });

    if (
        importantApps.length === 0
    ) {

        return (
            "No tracked applications are currently running."
        );
    }

    return (
        "Currently running:\n\n" +
        importantApps.join("\n")
    );
}

async function takeScreenshot() {

    const screenshotPath =
        "screenshot.png";

    await screenshot({
        filename:
            screenshotPath
    });

    return screenshotPath;
}

/* =========================
   FILE TOOLS
========================= */

async function findFile(searchTerm) {

    const homeDir =
        os.homedir();

    const searchFolders = [

    path.join(homeDir, "Desktop"),
    path.join(homeDir, "Documents"),
    path.join(homeDir, "Downloads"),

    path.join(homeDir, "OneDrive", "Desktop"),
    path.join(homeDir, "OneDrive", "Documents")

];

    const matches = [];
    console.log("\nSearch Term:", searchTerm);
console.log("\nHome Directory:", homeDir);
console.log("\nFolders:", searchFolders);
	
    for (
        const folder of searchFolders
    ) {

        try {

            const files =
                fs.readdirSync(
                    folder
                );

            for (
                const file of files
            ) {

                if (
                    file
                        .toLowerCase()
                        .includes(
                            searchTerm.toLowerCase()
                        )
                ) {

                    matches.push({

                        name: file,

                        path:
                            path.join(
                                folder,
                                file
                            )

                    });
                }
            }
        }
        catch {

            continue;
        }
    }

    return matches;
}

async function sendFile(searchTerm) {

    const matches =
        await findFile(
            searchTerm
        );

    if (
        matches.length === 0
    ) {

        return {
            success: false,
            message:
                "No matching file found."
        };
    }

    if (
        matches.length === 1
    ) {

        return {
            success: true,
            file: matches[0]
        };
    }

    return {
        success: false,
        multiple: true,
        files: matches
    };
}

/* =========================
   EXPORTS
========================= */

module.exports = {

    openNotepad,
    closeNotepad,

    openCalculator,
    closeCalculator,

    openChrome,
    closeChrome,

    openVSCode,
    closeVSCode,

    listRunningApps,

    takeScreenshot,

    findFile,
    sendFile

};