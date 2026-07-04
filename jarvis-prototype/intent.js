// =========================================
// intent.js
// Prototype Intent Detection V1
// =========================================

function detectIntent(message) {

    message = message.toLowerCase().trim();

    // -----------------------------------------
    // Keywords
    // -----------------------------------------

    const ACTION_WORDS = [
        "open",
        "close",
        "launch",
        "start",
        "run",
        "find",
        "search",
        "send",
        "take",
        "capture",
        "show",
        "list"
    ];

    const RESEARCH_WORDS = [
        "research",
        "analyze",
        "analyse",
        "compare",
        "design",
        "investigate",
        "study",
        "deep research",
        "write report",
        "review"
    ];

    const CONVERSATION_WORDS = [
        "what",
        "why",
        "how",
        "who",
        "where",
        "when",
        "explain",
        "teach",
        "tell",
        "describe"
    ];

    const AMBIGUOUS_WORDS = [
        "it",
        "that",
        "this",
        "them",
        "those",
        "these"
    ];

    // -----------------------------------------
    // Feature Extraction
    // -----------------------------------------

    const hasAction =
        ACTION_WORDS.some(word => message.includes(word));

    const hasResearch =
        RESEARCH_WORDS.some(word => message.includes(word));

    const hasConversation =
        CONVERSATION_WORDS.some(word => message.includes(word));

    const hasAmbiguous =
        AMBIGUOUS_WORDS.some(word => message === word || message.endsWith(" " + word));

    // -----------------------------------------
    // Intent Decision
    // -----------------------------------------

    // Deep Research

    if (hasResearch) {

        console.log("Detected Research Intent");

        return {
            mode: "research"
        };

    }

    // Mixed

    if (hasAction && hasConversation) {

        console.log("Detected Mixed Intent");

        return {
            mode: "mixed"
        };

    }

    // Clarification

    if (hasAction && hasAmbiguous) {

        console.log("Detected Clarification Intent");

        return {
            mode: "clarification"
        };

    }

    // Action

    if (hasAction) {

        console.log("Detected Action Intent");

        return {
            mode: "action"
        };

    }

    // Conversation

    console.log("Detected Conversation Intent");

    return {
        mode: "conversation"
    };

}

module.exports = {

    detectIntent

};