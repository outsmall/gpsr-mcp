# GPSR MCP server for EU product listings

Check a product catalog for missing **manufacturer, EU responsible person and safety information** before a human reviews an online offer under the General Product Safety Regulation (GPSR). The local Node.js server exposes one Model Context Protocol (MCP) tool, `review_listing_fields`, over stdio. It accepts 1–100 rows per call.

[npm package](https://www.npmjs.com/package/gpsr-mcp) · [Source installation](#run-from-source) · [中文说明](#zh)

## Check a spreadsheet in Claude Code

[Open the sample CSV](https://raw.githubusercontent.com/outsmall/gpsr-mcp/main/plugins/gpsr/skills/check-gpsr-sheet/example.csv) · [Review the plugin](https://github.com/outsmall/gpsr-mcp/tree/main/plugins/gpsr)

Replace the two example rows with anonymous references and field-presence flags. Use 1 for present and 0 for absent. Do not paste names, addresses or raw shop exports. Unknown manufacturer location stays unknown.

~~~sh
claude plugin marketplace add outsmall/gpsr-mcp
claude plugin install gpsr@xiaochu-gpsr
~~~

Restart Claude Code. Ask it to **check the GPSR worksheet and separate missing EU responsible person fields from unresolved safety questions**. The plugin starts the local npm server. Skip manual MCP setup if you choose this route. The AI client may process your inputs remotely.

## Give an agent a task

> Audit these EU listings. Show which SKUs lack EU responsible person details. List unresolved warning and language questions separately.

[Sample report](https://github.com/outsmall/gpsr-mcp/blob/main/examples/report.json) · [Tool schema](https://github.com/outsmall/gpsr-mcp/blob/main/examples/tool.json) · [VS Code configuration](https://github.com/outsmall/gpsr-mcp/blob/main/examples/vscode-mcp.json) · [MCP configuration](https://github.com/outsmall/gpsr-mcp/blob/main/examples/mcp.json)

**Agent skill** · [Review the instructions](https://github.com/outsmall/gpsr-mcp/blob/main/skills/gpsr-listing-check/SKILL.md) before installing in a compatible client. Choose only the agents you intend to configure.

~~~sh
npx skills add outsmall/gpsr-mcp --skill gpsr-listing-check
~~~

Already connected? Call `review_listing_fields` with the [example input](https://github.com/outsmall/gpsr-mcp/blob/main/examples/input.json). For a local program, read the JSON input and output schemas without starting a session.

~~~sh
npx -y gpsr-mcp@0.3.0 --schema
~~~

## Connect an AI assistant with npm

Use Node.js 22+ and a client that supports local MCP servers. Merge this entry into your existing configuration. The pinned 0.3.0 server supports the MCP tool below.

~~~json
{
  "mcpServers": {
    "gpsr-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "gpsr-mcp@0.3.0"
      ]
    }
  }
}
~~~

## Try a sample without an MCP client

[View sample input](https://github.com/outsmall/gpsr-mcp/blob/main/examples/input.json) · [See the matching report](https://github.com/outsmall/gpsr-mcp/blob/main/examples/report.json)

To try the built-in demo on your computer, run the following.

~~~sh
npx -y gpsr-mcp@0.3.0 --demo
~~~

**What to look for** — The sample mug has all six basic fields. The report flags three missing EU responsible person fields and a separate question about warnings. Confirm an existing appointment before seeking a new one.

[Ask Xiaochu about EU responsible person coverage](https://xiaochucompliance.com/?utm_source=gpsr-mcp&utm_medium=readme&utm_campaign=gpsr_listing) · [EU regulation](https://eur-lex.europa.eu/eli/reg/2023/988/oj/eng)

For your own data, save the sample input below as input.json and adapt it. Use the following in bash. Input stays local after installation. Invalid input returns a nonzero exit code without echoing your rows.

~~~sh
npx -y gpsr-mcp@0.3.0 --stdin < input.json
~~~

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

## Optional online GPSR precheck

Only have a product description? For example, “We make cotton travel pouches for adults. What safety information is missing for France?”

The local checker keeps working offline. To use the separate online service, add **one** Streamable HTTP connection in a compatible MCP client. Choose [English](https://xiaochucompliance.com/agent-hub?lang=en#connections) or [中文](https://xiaochucompliance.com/agent-hub?lang=zh#connections) for setup guidance.

- English `https://xiaochucompliance.com/mcp?lang=en`
- 中文 `https://xiaochucompliance.com/mcp?lang=zh`

The online tool `assess_product_intake` receives the description you choose to share. Use generic details only. Never forward local rows, identifiers, files or contact details. A preliminary check cannot approve a product or submit an application.

**中文**　如果还没有商品清单，可以单独连接上面的中文在线初筛。比如问“我们生产成人用棉布旅行袋，卖到法国还缺哪些安全资料？”只提供商品概况，不要传本地清单、编号、文件或联系方式。初筛不会批准产品或代交申请。只用本地工具无需联网调用这项服务。

Independent software by [Xiaochu Compliance](https://xiaochucompliance.com/). Not an EU institution or official validation service.
