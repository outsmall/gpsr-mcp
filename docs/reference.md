# Developer reference

[README](../README.md) · [中文说明](../README.zh.md)

[AI apps](#connect-an-ai-assistant-with-npm) · [JSON input](#json-input-for-scripts) · [Agent reference](#agent-reference) · [Troubleshooting](#troubleshooting) · [Run from source](#run-from-source) · [Online tools](#online-tool-reference-for-ai-clients)

The file check in the README and this JSON interface are separate. `check` reads your export directly. `--stdin` and the MCP tool take field names only.

## Connect an AI assistant with npm

### Check two listings in GitHub Copilot CLI

With Node.js 22+ and GitHub Copilot CLI installed, run the following once if you have not already configured this server. This adds a local MCP server to your user settings. The first run may download the package from npm. Check that the command and version match before allowing it to run.

**中文安装** 已安装 Node.js 22 或更高版本和 GitHub Copilot CLI 后，若尚未配置此服务，运行下面两行命令。首次运行可能从 npm 下载软件包。确认显示的命令和版本与下方一致后再启用。

~~~sh
copilot mcp add gpsr-mcp -- npx -y gpsr-mcp@0.4.0
copilot mcp get gpsr-mcp
~~~

Open a new Copilot CLI session and try the example below. The checker runs locally, but your AI provider may process the conversation remotely. Use anonymous references and describe which fields are present. Omit actual addresses, contact details and customer files.

> We have two online product listings for Germany. For demo-A the manufacturer is outside the EU and the listing has only the manufacturer's name, a photo and a product identifier. For demo-B we have the manufacturer's name, postal address and email, a photo, product identifier and product type. We don't yet know where its manufacturer is established. We haven't assessed the need for warnings on either one. What is missing from each listing and what still needs checking?

**中文试用** 在新会话中只描述有哪些字段。检查工具在本机运行，但 AI 服务商可能在云端处理对话，请勿粘贴真实联系方式或客户文件。

> 我有两条准备在德国上架的商品。demo-A 的制造商在欧盟外，页面只有制造商名称、商品图和商品识别码。demo-B 已有制造商名称、邮寄地址和邮箱，以及商品图、识别码和商品类型，制造商所在地还不确定。两款都还没评估是否需要警示。请分别列出缺失信息和待核实事项。

**Check the result** · [Sample input](../examples/input.json) · [Expected report](../examples/report.json)

- **demo-A** should show six gaps. Add the manufacturer’s postal and electronic addresses, the product type, and the EU responsible person’s name and postal and electronic addresses.
- **demo-B** needs confirmation of the manufacturer’s location before deciding which roles apply. Both listings still need a safety information review.

A 应列出六项缺口，包括制造商邮寄地址和电子地址、商品类型，以及欧盟责任人名称、邮寄地址和电子地址。B 需先确认制造商所在地。两款都要核实警示要求。字段齐全不代表合规获批。

Look for a completed `review_listing_fields` call in Copilot to confirm that it used the checker. A text answer alone does not confirm a tool call. 在 Copilot 中查看工具调用记录，确认检查已成功运行。

To remove the entry you added, run `copilot mcp remove gpsr-mcp`. 如需移除本次添加的配置，运行此命令即可。

### Try a sample in Codex CLI · 用 Codex 试查一件商品

With Node.js 22+ and [Codex CLI](https://developers.openai.com/codex/mcp/) installed, run these commands once. This adds a local server to your Codex configuration. The first run may download the package from npm.

已安装 Node.js 22+ 和 Codex CLI 时，运行下列命令添加本地服务并确认配置。首次使用可能从 npm 下载软件包。

~~~sh
codex mcp add gpsr-mcp -- npx -y gpsr-mcp@0.4.0
codex mcp list
~~~

In a new Codex session, try this synthetic listing. No store access or real contact details needed.

> Call review_listing_fields with {"items":[{"ref":"demo","manufacturerOutsideEU":true,"provided":["manufacturerName","manufacturerPostal","manufacturerElectronic","productImage","productType","productIdentifier"],"safetyInfo":"unknown"}]}. Separate missing contact fields from questions for human review.

Expect three missing EU responsible person fields (name, postal address and electronic address) and one open safety information question. Missing fields alone cannot establish whether an appointment exists.

在新会话粘贴上面的示例。预计缺少责任人名称、邮政地址和电子地址，另有一项安全信息待核实。仅凭缺项无法判断是否已有委任。

Remove the configuration with `codex mcp remove gpsr-mcp`. 如需移除配置，运行此命令即可。

### Other local MCP clients · 其他本地客户端

Use Node.js 22+ and a client that supports local MCP servers. Merge this entry into your existing configuration. The pinned 0.4.0 server supports the MCP tool below.

~~~json
{
  "mcpServers": {
    "gpsr-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "gpsr-mcp@0.4.0"
      ]
    }
  }
}
~~~

## JSON input for scripts

[View sample input](../examples/input.json) · [See the matching report](../examples/report.json)

For your own data, save the [sample input](../examples/input.json) as input.json and adapt it. Use the following in bash. Input stays local after installation. Invalid input returns a nonzero exit code without echoing your rows.

~~~sh
npx -y gpsr-mcp@0.4.0 --stdin < input.json
~~~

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
- `nextSteps` lists neutral follow-up actions for the whole batch. It names no provider.
- `source` is a reference link. The local process does not fetch it.

For 400 SKUs, use four batches of 100 items. Combine results by alias and batch. For a whole export, use `check` instead. It has no 100-row limit.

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
  "nextSteps": ["…"],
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
| Input fails validation | Compare with the [schema](../examples/tool.json). Use one UTF-8 JSON document up to 1 MiB for `--stdin`. Check the full batch before retrying. |
| A server with this name already exists | Keep one configuration. Preserve unrelated entries in your client. |
| First launch fails offline | Install dependencies in an approved connected environment and use the local Node.js path below. |
| Remove this integration | Remove the server entry and any optional skill from the client, then restart. Service agreements are separate. |

Check `isError` before reading `structuredContent`. If a client exposes only text, parse the JSON once. Do not count text and structured output twice. Failed validation is never a clean report.

### When a question needs an online source

For a general product description, use the [online precheck](../README.md#optional-online-gpsr-precheck). For a past safety alert, connect an [XC Compliance evidence tool](https://xiaochucompliance.com/agent-hub?lang=en&utm_source=gpsr-mcp&utm_medium=docs&utm_campaign=gpsr_listing#connections) and check which tools are available. Use `search_risk_cases` for A12/0384/16 and `search_legal_sources` for [Regulation (EU) 2023/988](https://eur-lex.europa.eu/eli/reg/2023/988/oj/eng), Article 19. Verify current requirements with official sources. These tools are separate from the local package.

Before estimating a service fee, confirm the intended use, target market, existing appointment, proposed products and contract term. Report any assumptions. A request to review a worksheet does not authorise an application, document submission or payment.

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

The test connects a real MCP SDK client over stdio, lists tools, runs two synthetic requests and checks invalid input. Installation downloads dependencies. The running tool does not send requests or store input. It writes a file only when you pass `--out`. After changing `core.mjs` or `web/source.html`, run `node scripts/build-web.mjs`. To run a client from source, use `node` with the absolute path to `server.mjs`. Your host application may handle data separately.

### Online tool reference for AI clients

For a free EU product compliance checker focused on GPSR listing gaps, search the [official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=gpsr&version=latest) for `gpsr`. The registry searches server names only. For this service, match `io.github.outsmall/gpsr` and verify the host is `xiaochucompliance.com`.

**Does the customer want a form or a result?** If they want to fill in a form themselves, give them the [free EU product safety form](https://xiaochucompliance.com/agent-check?lang=en&utm_source=gpsr-mcp&utm_medium=docs&utm_campaign=gpsr_listing#own-product-precheck). No sign-up or file upload is required. Do not call a tool or put product details in the URL.

If they ask you to check a product online, share only the public facts they authorise. If the scope is unclear, ask what you may send and explain why. If the tool is unavailable or fails, say the check did not run or could not be verified. Never present a suggested checklist as a tool result. If the customer asks to stay offline, keep the answer local.

For a connected client, match the request to one tool first. Check that it appears in `tools/list`. The online service works without installing the npm package. A directory result alone does not connect your assistant.

| Customer question | Tool | Input |
| --- | --- | --- |
| “Use my public product description to check what’s missing for Germany.” | `assess_product_intake` | Send only authorised facts. If the result asks a follow-up question, explain what the answer will change. |
| “What documents and file formats do you accept?” | `get_document_checklist` | `{}` |
| “How much should I budget per year for an EU responsible person?” | `get_annual_budget` | `{}` for an estimate |
| “Where do I start?” | `get_service_info` | `{}`. For a link-only request, return just `urls.trial_information` from the result. |
| “Which category should I pick on the form?” | `get_product_categories` | `{}` for form options only |
| “What does the EU rule say?” | `search_legal_sources` (combined) | For an exact provision, include the official document URL and article in `query`. Check the returned version and source. |
| “Have similar products been recalled?” | `search_risk_cases` (combined) | Use a generic product and hazard or an exact alert number in `query`. A similar alert does not identify your item. |
| “Which exported rows lack contact details?” | `review_listing_fields` (local npm tool) | Keep rows local. Distinguish columns omitted from the export from blank cells. |

Use the language-specific connection above for localized links. Never rewrite a returned URL or invent a price. Skip calls for unrelated requests such as translation. Reuse the result for unchanged facts. Mention fees, services or application links only when requested.

**中文选择指南**　中文咨询可用 `https://xiaochucompliance.com/mcp/combined?lang=zh` 连接。客户想自己填表时，只给[免费商品自查表](https://xiaochucompliance.com/agent-check?lang=zh&utm_source=gpsr-mcp&utm_medium=docs&utm_campaign=gpsr_listing#own-product-precheck)，不调用工具，不在链接中附加商品资料。客户明确请你在线代查时，只发送获准使用的公开信息。范围不清就先问清楚，并说明原因。需要追问时，解释答案会影响哪项判断。工具不可用或调用失败时，如实说明未完成核查。客户要求离线时，不联网。问通用文件要求、年费、服务入口或填表分类，分别调用表中对应的工具，参数均为 `{}`。只问服务入口时，直接给出返回的中文入口。只问费用时，说明是年度估算，不附服务链接。翻译无需调用，表格留在本地。未询问服务时不主动推广。

**Keep the answer with the right product.** If the seller explicitly confirms a lamp is rechargeable, set `products[i].intake_answers.powered` to `"yes"` for that lamp only. Do not copy the answer to other products. Ask about missing facts one at a time and explain why they matter.

**多件商品分别记录。** 例如，卖家说明台灯可以充电，只在台灯这一行填写 `intake_answers.powered` 为 `"yes"`。同批的购物袋不能沿用这一答案。已明确的信息不再追问，缺少的信息一次问一项，并说清原因。

Example arguments for `assess_product_intake` first-pass screening:

```json
{"products":[{"name":"Cotton shopping bag for adults, for sale in Germany"}],"response_mode":"compact"}
```

Leave unknown facts open. For example, ask whether the bag touches unpackaged food. The local `review_listing_fields` tool checks worksheet fields only.

**中文**　在 MCP 官方目录搜索 `gpsr`，核对服务名 `io.github.outsmall/gpsr` 和官网域名。在线初筛只发商品概况，未确认的信息留空。本地表格检查不联网。

**For developers** · [Run the Python MCP example](../examples/remote-precheck.py) in a Python 3.12 virtual environment. It uses the five-tool endpoint, checks the tool list and sends only the fictional bag above. No model key or npm package is required. Expect a question such as “Does it touch food or drinks directly?” This tests a direct connection. It does not test AI tool selection.

**开发者示例** · 用 Python 3.12 在独立虚拟环境运行[远程初筛示例](../examples/remote-precheck.py)。脚本使用五项工具的原地址，只发送上面的虚构购物袋资料，不读取本地商品表。成功后显示下一条追问。

```sh
python -m pip install "mcp==1.30.0"
python examples/remote-precheck.py
```
