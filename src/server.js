const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

/**
 * MCP-style tool registry
 */
const tools = {
  add: ({ a, b }) => a + b,
  multiply: ({ a, b }) => a * b,
  greet: ({ name }) => `Hello ${name} 🚀`
};

// List tools (important for MCP concept)
app.get("/tools", (req, res) => {
  const result = Object.entries(tools).map(([name, tool]) => ({
    name,
    description: tool.description
  }));

  res.json(result);
});
// Execute tool
app.post("/run", (req, res) => {
  const { tool, input } = req.body;

  if (!tools[tool]) {
    return res.status(400).json({ error: "Tool not found" });
  }

  try {
    const result = tools[tool].run(input);
    res.json({
      success: true,
      tool,
      result
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: "Execution failed",
      details: err.message
    });
  }
});
app.get("/", (req, res) => {
  res.send("MCP Server is running 🚀");
});
app.listen(3000, () => {
  console.log("MCP Server running on http://localhost:3000");
});
