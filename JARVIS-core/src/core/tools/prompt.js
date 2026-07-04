const tools = require("./registry");

function describe() {

    let prompt = `
AVAILABLE TOOLS

The following tools are available.

`;

    for (const tool of tools) {

        prompt += `
----------------------------------------

Tool Name:
${tool.name}

Description:
${tool.description}
`;

        if (tool.parameters.length > 0) {

            prompt += `
Parameters:
`;

            for (const parameter of tool.parameters) {

                prompt += `- ${parameter}
`;
            }
        }
    }

    return prompt;
}

module.exports = {
    describe,
};