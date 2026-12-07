const vscode = require("vscode");

const ENDPOINT = "https://mcp.estreat.ng/mcp";

function activate(context) {
  if (!vscode.lm || typeof vscode.lm.registerMcpServerDefinitionProvider !== "function") {
    return;
  }

  const emitter = new vscode.EventEmitter();
  const provider = {
    onDidChangeMcpServerDefinitions: emitter.event,
    provideMcpServerDefinitions: async () => {
      return [
        new vscode.McpHttpServerDefinition(
          "Estreat NDPA 2023 & GAID 2025 Reference",
          vscode.Uri.parse(ENDPOINT),
          undefined,
          "1.0.0"
        ),
      ];
    },
    resolveMcpServerDefinition: async (server) => server,
  };

  context.subscriptions.push(
    emitter,
    vscode.lm.registerMcpServerDefinitionProvider("estreat.ndpaReference", provider)
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
