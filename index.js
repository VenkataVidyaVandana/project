
const fs = require("fs");
const readline = require("readline");

const document = fs.readFileSync("data.txt", "utf-8");

function splitDocument(doc) {
    return doc.split(/\n\d+\.\s+/).filter(section => section.trim() !== "");
}

const sections = splitDocument(document);
console.log("Loaded sections:", sections.length);

// RAG
function retrievalFromDocument(query) {
    query = query.toLowerCase();
    for (let s of sections) {
        const lowerS = s.toLowerCase();
        if (query.includes("leave") && lowerS.includes("leave")) {
            return s;
        }
        if (query.includes("work") && lowerS.includes("work")) {
            return s;
        }
        if (query.includes("hours") && lowerS.includes("hours")) {
            return s;
        }
        if (query.includes("attendance") && lowerS.includes("attendance")) {
            return s;
        }
        if (query.includes("dress") && lowerS.includes("dress")) {
            return s;
        }
        if (query.includes("resignation") && lowerS.includes("resignation")) {
            return s;
        }
        // Add more keywords as needed
    }
    return null;
}

// Generate answer
function generateAnswer(query) {
    const context = retrievalFromDocument(query);
    if (context) {
        return context;
    } else {
        return "Sorry, I don't have information on that topic.";
    }
}

// Chat interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("🤖 HR Chatbot Ready! Ask your question:");

rl.on("line", (input) => {
    if (input.toLowerCase() === 'exit') {
        console.log("Goodbye!");
        rl.close();
        return;
    }
    const response = generateAnswer(input);
    console.log("🤖:", response);
});