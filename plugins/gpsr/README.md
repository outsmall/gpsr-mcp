# GPSR listing checks for Claude Code

Review the [server](https://www.npmjs.com/package/gpsr-mcp/v/0.4.0) and this plugin before enabling them. Use Node.js 22+ and npm. A first launch may download npm dependencies. The plugin has no hooks. It configures a local worksheet server and a remote server for public product research, and includes a worksheet converter.

~~~sh
claude plugin marketplace add outsmall/gpsr-mcp
claude plugin install gpsr@xiaochu-gpsr
~~~

Restart Claude Code and check /mcp. Use only one copy of the server if you already configured it manually. Start with the [anonymous worksheet](skills/check-gpsr-sheet/example.csv). Only share anonymous flags. Your AI client may send prompts and tool data to its provider.

> Check this GPSR worksheet. Which listings need EU responsible person details, and which need a human decision?

The sample has two products. The first lacks three responsible person fields. The second has no missing basic fields but still needs a manufacturer location check. Both need a safety review.

To check your own export, ask Claude to check the file by name. The plugin runs the checker on your computer and reads back only row references and field names. You can run it yourself too:

~~~sh
npx -y gpsr-mcp@0.4.0 check products.csv
~~~

Never infer compliance, an appointment or a right to sell from the report. This is an independent plugin by Xiaochu Compliance.

[MIT license](LICENSE) · [Xiaochu Compliance and the optional online case library](https://github.com/outsmall/gpsr-mcp#about-xiaochu-compliance)

The remote `xiaochu-combined` connection exposes seven read-only tools for EU product checks, legal sources, safety alerts, intake, document checklists and annual estimates. Use the local gpsr-mcp server for anonymous worksheet audits; use the remote connection for public product research. Do not upload customer documents or personal data. Check `/mcp` for connection status. See our [privacy policy](https://agent.xiaochucompliance.com/legal/privacy).
