# GPSR listing worksheet

Local MCP tool for spotting missing product listing data before human EU GPSR review.

Use this when a catalog team needs to know which fields to collect next. Submit field names only. Never send actual contact details, product files, or personal data. Every item gets a list of missing worksheet fields and separate human review prompts.

For example, a brand adding a second factory can run a batch with one row per supplier. A missing responsible person field means the worksheet lacks information. It does not establish a need to buy a new appointment. The tool cannot determine product scope, warnings, conformity or authorization.

Reference for human review: [Regulation (EU) 2023/988, Article 19](https://eur-lex.europa.eu/eli/reg/2023/988/oj/eng). This worksheet is intentionally incomplete as a legal assessment.

## Run from source

Install Node.js 22 or later and Git. Inspect the files before running them.

```sh
git clone https://github.com/outsmall/gpsr-mcp.git
cd gpsr-mcp
npm ci --ignore-scripts
npm test
```

The test connects a real MCP SDK client over stdio, lists tools, runs two synthetic requests and checks invalid input. Installation downloads dependencies. The running tool does not send requests, write files or store input. Your host application may handle data separately.

## Connect a local client

Replace the path with the absolute path to the cloned server. Use forward slashes on Windows, for example `C:/tools/gpsr-mcp/server.mjs`. Restart the client after editing its configuration.

```json
{
  "mcpServers": {
    "gpsr-mcp": {
      "command": "node",
      "args": ["/absolute/path/gpsr-mcp/server.mjs"]
    }
  }
}
```

Call `review_listing_fields` with the following arguments. Use 1–100 rows per call.

```json
{
  "items": [
    {
      "ref": "demo-A",
      "manufacturerOutsideEU": true,
      "provided": [
        "manufacturerName",
        "productImage",
        "productIdentifier"
      ],
      "safetyInfo": "unknown"
    }
  ]
}
```

The example flags missing manufacturer contact fields, product type and responsible person information. For `manufacturerOutsideEU` pass `true`, `false` or `null` if unknown. For `safetyInfo` use `needed`, `reviewed_not_needed` or `unknown`. The `tools/list` schema enumerates every accepted field.

Independent software by [Xiaochu Compliance](https://xiaochucompliance.com/). Not an EU institution or official validation service.
