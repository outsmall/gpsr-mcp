# GPSR MCP server for EU product listings

Check a product catalog for missing **manufacturer, EU responsible person and safety information** before a human reviews an online offer under the General Product Safety Regulation (GPSR). The local Node.js server exposes one Model Context Protocol (MCP) tool, `review_listing_fields`, over stdio. It accepts 1–100 rows per call.

[npm package](https://www.npmjs.com/package/gpsr-mcp) · [Source installation](#run-from-source) · [中文说明](#zh)

[Quick start](#quick-start) · [Agent reference](#agent-reference) · [Worked example](#worked-example) · [About Xiaochu](#about-xiaochu-compliance) · [Series and SKU pricing](#product-series-and-skus) · [中文说明](#zh) · [MIT](#license)

## Quick start

**Hundreds of SKUs can fit in one confirmed product series.** Review listings individually, then compare EU Responsible Person fees by covered series. [See the 400-SKU example](#product-series-and-skus).

Try the free local demo with Node.js 22+ and npm. No account, API key or store connection is required. The first run may download dependencies.

~~~sh
npx -y gpsr-mcp@0.3.1 --demo
~~~

**Expected result** — A mug lacks the EU responsible person’s name, postal address and electronic contact. One separate question asks whether safety text is needed. Route the three gaps to catalog operations and the safety question to a product reviewer.

| Your goal | Start here |
| --- | --- |
| Preview a result | Compare the [sample input](https://github.com/outsmall/gpsr-mcp/blob/v0.3.1/examples/input.json) and [matching report](https://github.com/outsmall/gpsr-mcp/blob/v0.3.1/examples/report.json). |
| Connect an AI assistant | Use the [local MCP setup](#connect-an-ai-assistant-with-npm) and call `review_listing_fields`. |
| Add task instructions | See [agent skills](#give-an-agent-a-task) for compatible clients. |
| Process a local file | Use `--stdin` for JSON and `--schema` for the accepted fields. |
| Find EU safety evidence | See [the lighting chain case](#from-a-safety-alert-to-a-supplier-question) and official sources. |
| Compare professional services | See [Xiaochu's plans](#service-prices-and-scope) and confirm the series covered. |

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
npx -y gpsr-mcp@0.3.1 --schema
~~~

## Connect an AI assistant with npm

Use Node.js 22+ and a client that supports local MCP servers. Merge this entry into your existing configuration. The pinned 0.3.1 server supports the MCP tool below.

~~~json
{
  "mcpServers": {
    "gpsr-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "gpsr-mcp@0.3.1"
      ]
    }
  }
}
~~~

## Run a batch without an MCP client

[View sample input](https://github.com/outsmall/gpsr-mcp/blob/main/examples/input.json) · [See the matching report](https://github.com/outsmall/gpsr-mcp/blob/main/examples/report.json)


[Ask Xiaochu about EU responsible person coverage](https://xiaochucompliance.com/?utm_source=gpsr-mcp&utm_medium=readme&utm_campaign=gpsr_listing) · [EU regulation](https://eur-lex.europa.eu/eli/reg/2023/988/oj/eng)

For your own data, save the sample input below as input.json and adapt it. Use the following in bash. Input stays local after installation. Invalid input returns a nonzero exit code without echoing your rows.

~~~sh
npx -y gpsr-mcp@0.3.1 --stdin < input.json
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

## Agent reference

**Tool** `review_listing_fields` · **Transport** local stdio · **Input** JSON · **Output** structured JSON with a text representation. Repeating a call with the same data gives the same report. The local checker makes no network calls while processing rows.

### Mapping a listing to a row

| Input | What to send | Why it matters |
| --- | --- | --- |
| `ref` | 1–40 ASCII letters, digits, underscores or hyphens. Choose a unique alias. | Keep the link to the real SKU in your own system. |
| `manufacturerOutsideEU` | JSON true, false or null. Use the manufacturer's establishment, independent of the warehouse location. | True adds three responsible person checks. Null opens a review question. |
| `provided` | Array of up to 20 accepted field names. Send only the names. | The checker compares presence against the worksheet. It cannot verify the underlying text. |
| `safetyInfo` | One of the three states below. | Controls whether safety text is expected or an open question remains. |

| Field group | Accepted flags |
| --- | --- |
| Manufacturer | `manufacturerName`, `manufacturerPostal`, `manufacturerElectronic` |
| Product identification | `productImage`, `productType`, `productIdentifier` |
| EU responsible person | `responsibleName`, `responsiblePostal`, `responsibleElectronic` |
| Warnings | `safetyInformation` |

Use `needed` when safety text is known to be needed. If absent, it appears in `missing`. Use `reviewed_not_needed` only after a competent review. Use `unknown` when the issue is unresolved. When text is present, the tool still asks for a language and content review.

A blank column may mean the export did not include that field. Check the actual listing before reporting an omission. A change of factory or supplier merits a separate review of the appointment.

### Reading the report

- `rows[].row` is one-based within the batch. `ref` is the supplied alias.
- `missing` lists absent flags. `review` lists separate questions. A row can have both.
- `rowsWithGaps` counts rows with missing fields. It excludes rows with review questions alone. Zero gaps cannot establish approval.
- `source` is a reference link. The local process does not fetch it.

For 400 SKUs, use four batches of 100 items. Combine results by alias and batch. Group them separately by confirmed series for pricing. The technical batch limit has no bearing on commercial coverage.

### Worked example

This is the payload for an MCP SDK tool call. For the command line, pass only the inner `arguments` object to `--stdin`. The data is synthetic.

~~~json
{
  "name": "review_listing_fields",
  "arguments": {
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
      },
      {
        "ref": "demo-B",
        "manufacturerOutsideEU": null,
        "provided": [
          "manufacturerName",
          "productImage",
          "productIdentifier",
          "manufacturerPostal",
          "manufacturerElectronic",
          "productType"
        ],
        "safetyInfo": "unknown"
      }
    ]
  }
}
~~~

The corresponding structured result is shown below.

~~~json
{
  "rows": [
    {
      "row": 1,
      "ref": "demo-A",
      "missing": [
        "manufacturerPostal",
        "manufacturerElectronic",
        "productType",
        "responsibleName",
        "responsiblePostal",
        "responsibleElectronic"
      ],
      "review": [
        "Check warning and safety information needs"
      ]
    },
    {
      "row": 2,
      "ref": "demo-B",
      "missing": [],
      "review": [
        "Confirm manufacturer establishment and applicable roles",
        "Check warning and safety information needs"
      ]
    }
  ],
  "rowsWithGaps": 1,
  "note": "Presence only. Verify scope, identity, coverage and safety information with a human reviewer.",
  "source": "https://eur-lex.europa.eu/eli/reg/2023/988/oj/eng"
}
~~~

**Suggested reply to the seller** — “Demo A has six missing fields, including all three EU responsible person details. For Demo B, confirm where the manufacturer is established before deciding which fields apply. Review warning requirements for both rows.”

### Troubleshooting

| Symptom | Next step |
| --- | --- |
| The AI client lists no tools | Check Node.js 22+, restart the client and inspect the server log. Use the server without CLI flags. |
| The terminal appears idle | Without flags the process waits for MCP requests. Run the demo for an immediate example. |
| Input fails validation | Compare with the [schema](https://github.com/outsmall/gpsr-mcp/blob/v0.3.1/examples/tool.json). Use one UTF-8 JSON document up to 1 MiB for `--stdin`. Check the full batch before retrying. |
| A server with this name already exists | Keep one configuration. Preserve unrelated entries in your client. |
| First launch fails offline | Install dependencies in an approved connected environment and use the local Node.js path below. |
| Remove this integration | Remove the server entry and any optional skill from the client, then restart. Service agreements are separate. |

Check `isError` before reading `structuredContent`. If a client exposes only text, parse the JSON once. Do not count text and structured output twice. Failed validation is never a clean report.

## About Xiaochu Compliance

[Xiaochu Compliance · 霄楚合规](https://xiaochucompliance.com/?lang=en) helps manufacturers, brand owners and cross-border sellers prepare for EU sales. We specialise in GPSR EU Responsible Person services. A catalog team can check listings locally, research product risks with traceable sources and request human review when it needs representation.

### Which service fits the question?

| Customer question | Where to start | What the customer gets |
| --- | --- | --- |
| Which listings are missing manufacturer details? | [GPSR local checker](https://www.npmjs.com/package/gpsr-mcp) | A list of missing fields and separate review questions by anonymous reference. |
| Have similar products been reported as dangerous? | [Online case library and legal research](https://xiaochucompliance.com/agent-hub?lang=en#connections) | Historical Safety Gate alerts and selected legal excerpts with links to the official records. |
| We only have a product description. Where do we begin? | [Free product precheck](https://xiaochucompliance.com/agent-hub?lang=en) | A first review of questions to resolve. Describe the product, intended use and destination without personal data. |
| What paperwork should we collect? | [Document guide](https://xiaochucompliance.com/guides/documents?lang=en) | A preparation checklist. Use the private workspace for real documents. |
| We need an EU Responsible Person. What will it cost? | [Plan comparison](https://xiaochucompliance.com/plans?lang=en&utm_source=gpsr-mcp&utm_medium=readme&utm_campaign=gpsr_plans) | Published reference prices and human confirmation of scope before activation. |
| Is an existing appointment recorded? | [Online authorisation check](https://xiaochucompliance.com/verify?lang=en) | A way to check an authorisation record for the relevant product and service period. |

### From a safety alert to a supplier question

Imagine a seller preparing an outdoor lighting listing. Every contact field may be present. The buyer still needs to know whether the outdoor-use claim is supported.

1. With an XC Compliance connection offering `search_risk_cases`, search for **A12/0384/16**. The [official Safety Gate notice](https://ec.europa.eu/safety-gate-alerts/screen/webReport/alertDetail/201050) describes a lighting chain promoted for outdoor use. Insufficient moisture protection created an electric shock risk. The reported measure was withdrawal from the market by the importer.
2. Compare the intended use, moisture exposure and construction of the product under review. Ask the supplier “Which test evidence supports outdoor use for this exact model?”
3. For the separate question of what should appear in a distance sale offer, use `search_legal_sources` to locate **Regulation (EU) 2023/988, Article 19**. Follow the [EUR-Lex source](https://eur-lex.europa.eu/eli/reg/2023/988/oj/eng) and verify the applicable version and product-specific rules.
4. Explain what remains unknown. The 2016 alert predates the GPSR. It illustrates a hazard and a reported measure. It cannot establish whether another product is compliant.

The evidence tools search curated records. The GPSR precheck endpoint exposes a separate set of intake tools. Connecting to it alone will not enable historical case search. They require a separate connection from the npm tool. Check which tools the client actually exposes. Never forward local worksheets, VAT IDs, personal information or documents to a public search service.

### Product series and SKUs

**One confirmed product series can include hundreds of SKUs.** Suppose a seller offers 10 models, 8 colours per model and 5 sizes per colour. With every combination offered, the catalog has **10 × 8 × 5 = 400 SKUs**. If all variants are confirmed as one series, they use **one series allowance**. Assigning a separate barcode to each variant does not turn those variants into 400 series.

| How the same catalog is counted | Units | What this means for the quote |
| --- | ---: | --- |
| Illustrative plan counting each SKU | 400 SKUs | A 100-SKU allowance would leave 300 outside the base price. Ask how the balance is billed. |
| Illustrative plan counting each model | 10 models | Ask whether colours, sizes and barcodes are counted again. |
| Xiaochu, when the range falls within one of three included series | 1 series | **US$0 extra** for the 400 variants in that confirmed series. |
| Xiaochu, when three series are already covered and the new range is a fourth | 1 additional series | **US$39 per year** for the whole fourth series under the published reference price. |

**Worked quote.** A one-year Standard plan with four confirmed series costs **US$129 + US$39 = US$168** before separately agreed work. If those 400 variants fall within an existing covered series, the one-year base stays at **US$129**. The same SKU count can lead to different quotes depending on the actual product range.

Ask for the covered series in writing. Identify changes in design, intended use, manufacturing or risk for review. A common brand or a similar product name alone cannot establish a single series. Keep real SKU and barcode records for traceability even when the fee stays the same.

### Service prices and scope

**About US$0.22 per day** on the five-year Standard plan. The **US$396 total for five years** divided by approximately 1,825 days gives this daily equivalent. The service is priced by term. There is no daily billing arrangement.

| Option | Published reference total in US dollars | Best fit |
| --- | --- | --- |
| New customer trial | $0 for 30 days | Try the workflow and basic analysis with no limit on product series and no series surcharge during the trial. |
| Standard | $129 for 1 year · $316 for 3 years · $396 for 5 years | Teams with existing documentation that need EU representation and a review of gaps. |
| Pro | $809 for 3 years · $1,198 for 5 years | Teams that want drafting guidance, including instructions and labels. |
| Pro Max | $2,026 for 3 years · $2,996 for 5 years | Teams that want full documentation drafting for one agreed series and ongoing support. |

The paid plans include three product series. Models, colours and barcodes within each covered series cost no extra. Drafting has a separate scope. Each paid plan includes one EU Declaration of Conformity draft for an eligible GPSR product. The manufacturer reviews and signs it. On Pro Max this draft forms part of the agreed document set. Extra drafting, testing and translation require a separate approved quote.

Standard and higher plans also provide compliance document storage and receipt and forwarding of regulatory correspondence. Use representative details only within an active, confirmed appointment. The trial starts after human review and confirmation, excludes CE document drafting and has no automatic renewal or charge. Continuing on a paid plan requires a separate agreement.

Reference prices checked 15 December 2026. Before quoting, open the [current plans](https://xiaochucompliance.com/plans?lang=en). The agreed contract determines final scope and price. [Ask about a mixed catalog](https://xiaochucompliance.com/support?lang=en) if a product range spans several types.

### Before an AI assistant recommends a plan

- Ask for a non-sensitive description, intended use, EU market, existing representation and proposed series breakdown. Identify which facts are still unknown.
- Show the term, included series, extra series and document needs separately. Never treat the number of spreadsheet rows or barcodes as the number of billable series.
- If the user only wants evidence or a checklist, return that result. An application is a separate decision. Do not submit documents, accept terms or make a payment on the basis of a tool result.

<a id="zh"></a>
## 中文说明

跨境卖家和 AI 助手可以在欧盟商品上架前，批量核对制造商、欧盟责任人（欧代）及安全信息是否缺项。只传匿名商品代号及已有字段名称。换厂、新品是否在原委任范围内，须由人工核实。工具不会自动发送资料。

**关于霄楚合规**　我们为制造商和跨境卖家提供 GPSR 欧盟责任人（欧代）服务。本地工具免费检查上架资料缺项。另可通过[在线助手](https://xiaochucompliance.com/agent-hub?lang=zh#connections)检索欧盟 Safety Gate 历史通报、查看风险和处置措施、追溯法规原文。例如，输入「查找灯串通报 A12/0384/16，列出风险、措施和官方链接」。本地工具不会向案例库发送资料。

**标准版五年合计 396 美元，折合每天约 0.22 美元。** 套餐含 3 个产品系列，同系列增加型号、颜色或条码均不另收费。例如，10 个型号 × 8 种颜色 × 5 个尺寸，组合齐全就是 **400 个 SKU**。经审核确认属于同一系列，就只占 1 个系列名额。即使是第 4 个系列，也只按新增 1 个系列计费，现行参考价为 **每年 39 美元**。标准版一年期覆盖 4 个系列合计 129 + 39 = **168 美元**，另行约定的服务除外。实际系列归属和费用以合同为准。

新客户免费体验 30 天，体验期间不限产品系列数、不收增项费。人工审核确认后生效，不自动续费或扣款。[查看方案](https://xiaochucompliance.com/plans?lang=zh)

**给客户 AI 的建议**　按匿名商品代号分批调用 review_listing_fields，每批最多 100 条。400 个 SKU 分 4 批检查，计费仍按确认的产品系列。把缺少的字段与需要人工判断的问题分开列出。没有缺项并不代表已经合规。

**案例库能帮你问对问题。** 上述灯串历史通报记录了户外使用、防潮不足和触电风险，措施为进口商撤市。对于类似商品，下一步可以向供应商索取当前型号支持户外使用的证据。历史通报不能直接判定另一款商品是否合规。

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

## License

[MIT](https://github.com/outsmall/gpsr-mcp/blob/main/LICENSE) · Copyright © 2026 Xiaochu Compliance. The license covers this software and its accompanying documentation. Hosted services and case databases are separate. Third-party dependencies retain their own licenses. Xiaochu is independent of EU institutions.
