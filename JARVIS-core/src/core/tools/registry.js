const tools = [
    {
        name: "open_notepad",
        description: "Open Microsoft Notepad",
        parameters: []
    },

    {
        name: "close_notepad",
        description: "Close Microsoft Notepad",
        parameters: []
    },

    {
        name: "open_calculator",
        description: "Open Calculator",
        parameters: []
    },

    {
        name: "close_calculator",
        description: "Close Calculator",
        parameters: []
    },

    {
        name: "open_chrome",
        description: "Open Google Chrome",
        parameters: []
    },

    {
        name: "close_chrome",
        description: "Close Google Chrome",
        parameters: []
    },

    {
        name: "open_vscode",
        description: "Open Visual Studio Code",
        parameters: []
    },

    {
        name: "close_vscode",
        description: "Close Visual Studio Code",
        parameters: []
    },

    {
        name: "list_running_apps",
        description: "List all running applications",
        parameters: []
    },

    {
        name: "take_screenshot",
        description: "Capture the current screen",
        parameters: []
    },

    {
        name: "find_file",
        description: "Search for a file",
        parameters: [
            "filename"
        ]
    },

    {
        name: "send_file",
        description: "Send a file to the user",
        parameters: [
            "filename"
        ]
    }
];

module.exports = tools;