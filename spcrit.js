
// Get HTML elements
const promptForm = document.getElementById("promptForm");

const roleInput = document.getElementById("role");
const taskInput = document.getElementById("task");
const contextInput = document.getElementById("context");
const constraintsInput = document.getElementById("constraints");
const formatInput = document.getElementById("format");

const output = document.getElementById("output");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");
const sampleBtn = document.getElementById("sampleBtn");

const status = document.getElementById("status");
const wordCount = document.getElementById("wordCount");

let generatedPrompt = "";

// Generate Prompt
promptForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get input values
    const role = roleInput.value.trim();
    const task = taskInput.value.trim();
    const context = contextInput.value.trim();
    const constraints = constraintsInput.value.trim();
    const format = formatInput.value;

    // Validate required fields
    if (role === "" || task === "") {
        alert("Please enter both Role and Task!");
        return;
    }

    // Create prompt
    generatedPrompt = `
ROLE:
${role}

TASK:
${task}

CONTEXT:
${context || "No additional context provided."}

CONSTRAINTS:
${constraints || "No additional constraints."}

OUTPUT FORMAT:
${format || "Choose the most suitable format."}

INSTRUCTIONS:
Please complete the task according to the role,
context, constraints, and output format provided.
Make the response clear, accurate, well-organized,
and suitable for a college student.
    `.trim();

    // Display generated prompt
    output.textContent = generatedPrompt;

    // Update status
    status.textContent = "✓ Generated";
    status.classList.add("active");

    // Calculate word count
    const words = generatedPrompt.split(/\s+/).filter(Boolean);
    wordCount.textContent = words.length + " words";

});

// Load Sample Prompt
sampleBtn.addEventListener("click", function() {

    roleInput.value =
        "Act as an experienced Computer Science teacher";

    taskInput.value =
        "Explain Artificial Intelligence and its applications in everyday life.";

    contextInput.value =
        "I am a first-year college student. I am learning about Artificial Intelligence for the first time.";

    constraintsInput.value =
        "Use simple English, explain technical terms, provide at least five real-life examples, and avoid unnecessary technical jargon.";

    formatInput.value = "Bullet Points";

    // Generate the sample prompt automatically
    promptForm.requestSubmit();

});

// Copy Prompt
copyBtn.addEventListener("click", async function() {

    if (generatedPrompt === "") {
        alert("Please generate a prompt first!");
        return;
    }

    try {
        await navigator.clipboard.writeText(generatedPrompt);

        copyBtn.textContent = "✓ Copied!";

        setTimeout(function() {
            copyBtn.textContent = "📋 Copy Prompt";
        }, 2000);

    } catch (error) {
        alert("Unable to copy. Please copy the prompt manually.");
    }

});

// Clear All Fields
clearBtn.addEventListener("click", function() {

    // Reset form
    promptForm.reset();

    // Clear generated prompt
    generatedPrompt = "";

    // Restore placeholder
    output.innerHTML = `
        <div class="placeholder">
            <div class="placeholder-icon">✧</div>
            <h3>Your prompt will appear here</h3>
            <p>
                Fill in the form and click
                Generate Prompt to get started.
            </p>
        </div>
    `;

    // Reset status and word count
    status.textContent = "Waiting...";
    status.classList.remove("active");

    wordCount.textContent = "0 words";

    // Reset copy button
    copyBtn.textContent = "📋 Copy Prompt";

});
