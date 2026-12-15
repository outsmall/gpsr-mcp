# GPSR listing checks for Claude Code

Review the [server](https://www.npmjs.com/package/gpsr-mcp/v/0.3.1) and this plugin before enabling them. Use Node.js 22+ and npm. A first launch may download npm dependencies. The plugin has no hooks. It runs one local MCP server and includes an optional worksheet converter.

~~~sh
claude plugin marketplace add outsmall/gpsr-mcp
claude plugin install gpsr@xiaochu-gpsr
~~~

Restart Claude Code and check /mcp. Use only one copy of the server if you already configured it manually. Start with the [anonymous worksheet](skills/check-gpsr-sheet/example.csv). Only share anonymous flags. Your AI client may send prompts and tool data to its provider.

> Check this GPSR worksheet. Which listings need EU responsible person details, and which need a human decision?

The sample has two products. The first lacks three responsible person fields. The second has no missing basic fields but still needs a manufacturer location check. Both need a safety review.

If you prefer to work without an AI client, from this plugin directory in bash run

~~~sh
node skills/check-gpsr-sheet/convert.mjs < skills/check-gpsr-sheet/example.csv | npx -y gpsr-mcp@0.3.1 --stdin
~~~

Never infer compliance, an appointment or a right to sell from the report. This is an independent plugin by Xiaochu Compliance.

[MIT license](LICENSE) · [Xiaochu Compliance and the optional online case library](https://github.com/outsmall/gpsr-mcp#about-xiaochu-compliance)
