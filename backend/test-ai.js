const { GoogleGenerativeAI } = require("@google/generative-ai");
console.log("Type:", typeof GoogleGenerativeAI);
const ai = new GoogleGenerativeAI("test");
console.log("Instance created");
