# GPSR MCP server for EU product listings

Check a product catalog for missing **manufacturer, EU responsible person and safety information** before a human reviews an online offer under the General Product Safety Regulation (GPSR). The local Node.js server exposes one Model Context Protocol (MCP) tool, `review_listing_fields`, over stdio. It accepts 1–100 rows per call.

[Download v0.1.0](https://github.com/outsmall/gpsr-mcp/releases/tag/v0.1.0) · [Install from source](#run-from-source) · [Client configuration](#connect-a-local-client) · [中文说明](#zh)

## What can an AI agent check?

| Seller question | What to give the tool | What to do with the result |
| --- | --- | --- |
| Which items lack EU responsible person contact details? | Set `manufacturerOutsideEU` to `true` for the relevant rows and list the fields present. | Review missing `responsibleName`, `responsiblePostal` and `responsibleElectronic` fields against your records. |
| We changed suppliers. Can we reuse the existing details? | Use one anonymous reference per supplier. Set the manufacturer location flag to `null` when unknown. | Route coverage questions to a person who can check the appointment documents. |
| Which listings need safety text reviewed? | Set `safetyInfo` to `unknown` when the need for warnings is unresolved. | Use the review prompts to assign a language and safety check. |

For an Amazon or Etsy listing worksheet, or a Shopify product catalog, map field presence to the schema below before calling the tool. It does not sign in to stores, import files or publish listings.

**Example prompt for a connected client**

> Check my sample catalog for missing GPSR fields. Group the gaps by supplier reference and keep unresolved safety questions separate. Do not infer legal compliance from a complete row.

<a id="zh"></a>
## 中文说明

跨境卖家和 AI 助手可以在欧盟商品上架前，批量核对制造商、欧盟责任人（欧代）及安全信息是否缺项。只传匿名商品代号及已有字段名称。换厂、新品是否在原委任范围内，须由人工核实。工具不会自动发送资料。

## Scope and privacy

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
