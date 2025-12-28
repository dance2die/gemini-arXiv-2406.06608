export const TECHNIQUES = [
    {
        category: "Prompting Techniques",
        items: [
            { name: "Zero-shot", description: "Prompting the model without any examples.", example: "Translate 'Hello' to Spanish." },
            { name: "Few-shot", description: "Providing a few examples (shots) to guide the model.", example: "Translate these:\nHello -> Hola\nCat -> Gato\nDog -> ?" },
            { name: "Chain-of-Thought", description: "Encouraging the model to reason step-by-step.", example: "Q: If I have 3 apples... A: Start with 3..." },
            { name: "ReAct", description: "Synergizing reasoning and acting in language models.", example: "Thought: I need to search... Action: Search[...]" },
            { name: "Self-Consistency", description: "Sampling multiple reasoning paths and choosing the most consistent answer.", example: "Run CoT 5 times, take majority vote." },
            { name: "RAG", description: "Retrievel-Augmented Generation. Fetching external data to ground the model.", example: "Query -> Search DB -> Add Context -> Prompt" },
            { name: "Tree of Thoughts", description: "Exploring multiple reasoning paths in a tree structure.", example: "Generate 3 possible next steps, evaluate, branch." },
            { name: "APE", description: "Automatic Prompt Engineer. Using LLMs to generate and select the best prompts.", example: "Model generates 10 variations of 'Write a poem', picks best." },
            { name: "Active Prompting", description: "Selecting the most helpful questions for annotation.", example: "Model flags uncertain samples for human labelling." },
            { name: "Instruction Tuning", description: "Fine-tuning models on datasets of instructions.", example: "Dataset: {Instruction: ..., Output: ...}" },
            { name: "Meta-Prompting", description: "Asking the model to think about its own prompting.", example: "Critique your previous answer and improve it." },
            { name: "Reflexion", description: "Using verbal reinforcement to learn from mistakes.", example: "Model fails -> 'I failed because...' -> Retries." },
            { name: "Multimodal", description: "Prompting with inputs other than text (images, audio).", example: "Image of cat + 'Describe this'." },
            { name: "System Prompt", description: "Initial instructions defining the AI's behavior.", example: "You are a helpful coding assistant." },
            { name: "Prompt Chaining", description: "Breaking a task into a sequence of prompts.", example: "Step 1: Outline. Step 2: Write. Step 3: Edit." },
            { name: "Least-to-Most", description: "Decomposing complex problems into subproblems.", example: "1. Identify variables. 2. Solve for X." },
            { name: "Generated Knowledge", description: "Generating knowledge before answering a question.", example: "Gen Knowledge -> Use Knowledge -> Answer." },
            { name: "Directional Stimulus", description: "Providing hints or keywords to guide generation.", example: "Write a story about X using keywords Y, Z." },
            { name: "Program-Aided", description: "Delegating computation steps to a program (e.g., Python).", example: "Write Python code to calculate 324 * 91." },
            { name: "Constitutional AI", description: "Training models to follow a set of principles (constitution).", example: "Critique response based on 'Do no harm'." },
        ]
    },
    {
        category: "Answer Engineering",
        items: [
            { name: "Active Prompting", description: "Selecting the most helpful questions for annotation." }, // Duplicate name handled gracefully usually
            { name: "Directional Stimulus", description: "Providing hints or keywords to guide generation." },
        ]
    }
]

export const TERMS_LIST = [
    "Zero-shot", "Few-shot", "Chain-of-Thought", "ReAct", "RAG",
    "Self-Consistency", "Tree of Thoughts", "APE", "Active Prompting",
    "Instruction Tuning", "Meta-Prompting", "Reflexion", "Multimodal",
    "System Prompt", "Prompt Chaining", "Least-to-Most", "Generated Knowledge",
    "Directional Stimulus", "Program-Aided", "Constitutional AI"
]

export function getTermData(termName) {
    // Search across all categories
    for (const category of TECHNIQUES) {
        const found = category.items.find(item => item.name === termName || item.name.includes(termName))
        if (found) return found
    }
    // Fallback for terms not fully matching
    return { name: termName, description: "Detailed description coming soon.", example: null }
}
