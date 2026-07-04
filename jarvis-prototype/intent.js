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

        return {
            mode: "research"
        };

    }

    // Mixed

    if (hasAction && hasConversation) {

        return {
            mode: "mixed"
        };

    }

    // Clarification

    if (hasAction && hasAmbiguous) {

        return {
            mode: "clarification"
        };

    }

    // Action

    if (hasAction) {

        return {

            mode: "action",

            confidence: 0.94,

            reason: "Detected keyword 'open'"

        };

    }

    // Conversation

    return {
        mode: "conversation"
    };

}

module.exports = {

    detectIntent

};