
// ====================== PURE JAVASCRIPT - NO HTML ======================
let engine = null;   // will be loaded once
//                SCRIPT TYPE: MODULE
/**
 * generate_answer(prompt)
 * 
 * Pure function. Call it from anywhere.
 * First call downloads the tiny model (~300 MB), then it's cached forever.
 * No API key, no server, unlimited use, runs 100% in browser.
 */
async function generate_answer(prompt) {
    // Lazy load the engine on first call
    if (!engine) {
        console.log("Loading AI model... (first time only)");
        
        const webllm = await import("https://esm.run/@mlc-ai/web-llm");
        
        engine = await webllm.CreateMLCEngine(
            "SmolLM2-360M-Instruct-q4f16_1-MLC",   // tiny & fast
            {
                initProgressCallback: (report) => {
                    if (report.progress !== undefined) {
                        console.log(`📥 Downloading model... ${Math.round(report.progress)}%`);
                    }
                }
            }
        );
        
        console.log("Model ready! You can now call generate_answer unlimited times.");
    }

    // Generate answer
    const reply = await engine.chat.completions.create({
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
        max_gen_len: 1024,
    });

    return reply.choices[0].message.content.trim();
}

// ====================== EXAMPLE USAGE ======================
// Just paste the whole code above, then use it like this:

// async function test() {
//     const answer = await generate_answer("Who invented the airplane?");
//     console.log(answer);
// }
// test();

