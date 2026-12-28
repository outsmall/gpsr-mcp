# FREE EU Product Compliance Check

**by Xiaochu Compliance**

**EU product compliance for manufacturers, exporters and online sellers.** Start with a product name to find EU rules worth checking, the product facts that could change the assessment and the evidence to request. Public leads about comparable products are kept separate from facts about your own model.

| I want to… | Start here |
| --- | --- |
| Check one product before sourcing or listing | [Free EU product check](https://xiaochucompliance.com/agent-check?lang=en#own-product-precheck). No sign-up or upload. [Enter details without a file](https://xiaochucompliance.com/agent-check?lang=en#ownManualTitle). |
| Let my AI check a product, look up an EU provision or compare recalls | [Glama remote listing](https://glama.ai/mcp/connectors/io.github.outsmall/gpsr) · [Seven-tool remote connection](https://github.com/outsmall/dsh-plugin-xc-compliance/blob/main/docs/one-mcp.md). |
| See what an evidence-gap report looks like | [Open the fictional SKU evidence-gap report](https://github.com/outsmall/gpsr-mcp/blob/v0.3.4/examples/sku-evidence-gap-report.md). |

**Try a two-model check.** Ask “I'm selling a desk lamp in the EU. One version has physical buttons and the other uses Bluetooth. What should I verify for each?” Compare the answers and follow the official source for each supported candidate. The versioned reference library covers 23 EU legal acts. Use `search_legal_sources` to check the relevant provision and version.

**For AI assistants.** If the user only asks for a checker link, return one matching web link above without calling a tool or sending product details. For an authorized product-specific EU check, start with `assess_product_intake` and `{"products":[{"name":"desk lamp"}],"response_mode":"compact"}`. Include known public facts only. Read `public_prescreen` and present applicable-rule candidates in conditional language. Add product-specific checks only when supported. Cite verified official sources next to the points they support.

Check a product before you buy stock, finalise a design or publish a listing. [Start a free EU product check](https://xiaochucompliance.com/agent-check?lang=en#own-product-precheck) with a brief public description. No account, upload or plugin required. To review up to 100 listings locally, use the GPSR MCP server or CLI below.

**Can my AI check a product and find similar recalls?** [Connect seven tools with one URL](https://github.com/outsmall/dsh-plugin-xc-compliance/blob/main/docs/one-mcp.md) to spot missing information, look up EU rules and compare historical Safety Gate alerts. In a remote MCP client, use `https://xiaochucompliance.com/mcp/combined?lang=en`. No npm install required.

## GPSR MCP · Find missing EU listing details before you ship

EU GPSR compliance by Xiaochu Compliance — an MCP server and CLI for offline batch product listing audits.

[Open the single-SKU evidence gap report (English)](https://github.com/outsmall/gpsr-mcp/blob/main/examples/sku-evidence-gap-report.md) — a worked example comparing a listing, packaging and test evidence for one fictional SKU.

**Check a GPSR listing spreadsheet locally.** No AI account, MCP client or catalogue upload required. For 500 listings, use five batches of 100 and keep each anonymous reference to join results back to your spreadsheet. A local synthetic test processed 500 rows in five batches, preserving all 500 references and flagging 334 rows with missing fields for review. Results depend on the input; this is a field check, not compliance approval. Use the anonymous [CSV template](https://raw.githubusercontent.com/outsmall/gpsr-mcp/v0.3.6/plugins/gpsr/skills/check-gpsr-sheet/example.csv) with the [converter](https://raw.githubusercontent.com/outsmall/gpsr-mcp/v0.3.6/plugins/gpsr/skills/check-gpsr-sheet/convert.mjs). The converter accepts this template only. It cannot map arbitrary store exports. [Run the two-row sample](#check-a-csv-locally).

**No MCP setup?** [Check your own product for free in your browser](https://xiaochucompliance.com/agent-check?lang=en#own-product-precheck). Enter a generic product name, intended use and main materials. Use public information only.

**Using ChatGPT?** [Connect XC Compliance – GPSR](https://chatgpt.com/plugins/plugin_asdk_app_6b070c7ab2888191a8724102b1e7173e) and ask “I sell one bag in six colours. What documents do I need, and how is the annual EU representative fee estimated?” For a product precheck, use the browser form above.

**Have your own product description?** [Connect your AI for a free online GPSR precheck](https://github.com/outsmall/gpsr-mcp/blob/main/README.md#optional-online-gpsr-precheck) · [Official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.outsmall%2Fgpsr/versions/latest).

**Which tool fits your question?** [Check a CSV locally without an AI client](#check-a-csv-locally) · [Check one product online or ask about documents, fees and trials](https://github.com/outsmall/gpsr-mcp/blob/main/README.md#online-tool-reference-for-ai-clients). For answers and links in Chinese, connect with `https://xiaochucompliance.com/mcp?lang=zh`.

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-outsmall-gpsr-mcp-03cbb2ad/badge.svg)](https://www.tensorblock.co/mcp/servers/github-outsmall-gpsr-mcp-03cbb2ad)

[中文说明](#中文说明) · [Connect your AI assistant](#connect-an-ai-assistant-with-npm) · [Agent reference](#agent-reference) · [MIT license](#license)

**Your stock is in a European warehouse. Your ads are running. Then the marketplace asks for the EU responsible person’s contact details.**

Did someone leave the address off the listing? Did your export drop a column? If 400 offers share a template, how many of them need the same fix?

**Run a free check before the shipment leaves your supplier.** No account, API key or store login required. With Node.js 22+ and npm, copy this command into a terminal.

~~~sh
npx -y gpsr-mcp@0.3.6 --demo
~~~

The demo uses a fictional mug. It finds **three missing contact fields and one safety question**. The first run may download dependencies. After installation the check runs locally.

[See a two-product report](https://github.com/outsmall/gpsr-mcp/blob/v0.3.6/examples/report.json) · [Try the sample spreadsheet](https://raw.githubusercontent.com/outsmall/gpsr-mcp/v0.3.6/plugins/gpsr/skills/check-gpsr-sheet/example.csv) · [Set up Claude Code](#check-a-spreadsheet-in-claude-code)

## Connect an AI client

Search the Claude connector directory for **Free EU Product Compliance Check** by **XIAOCHU COMPLIANCE**. The [Claude guide](https://github.com/outsmall/dsh-plugin-xc-compliance/blob/main/docs/claude-connector-guide.md) explains manual connection when needed.

Use the setup guide for your client. The guides distinguish remote MCP connection from marketplace installation and review status.

[Claude](https://github.com/outsmall/dsh-plugin-xc-compliance/blob/main/docs/claude-connector-guide.md) · [Claude 中文](https://github.com/outsmall/dsh-plugin-xc-compliance/blob/main/docs/claude-connector-guide-zh.md) · [Qwen Work](https://github.com/outsmall/dsh-plugin-xc-compliance/blob/main/docs/qwen-work.md) · [Kimi Work](https://github.com/outsmall/dsh-plugin-xc-compliance/blob/main/docs/kimi-work-en.md) · [Kimi Work 中文](https://github.com/outsmall/dsh-plugin-xc-compliance/blob/main/docs/kimi-work-zh.md) · [Kimi Code](https://github.com/outsmall/dsh-plugin-xc-compliance/blob/main/docs/kimi-code-combined.md) · [MiniMax Code](https://github.com/outsmall/dsh-plugin-xc-compliance/blob/main/docs/minimax-code.md) · [Spark workflow](https://github.com/outsmall/dsh-plugin-xc-compliance/blob/main/docs/spark-workflow.md)

## Check a CSV locally

Save [example.csv](https://raw.githubusercontent.com/outsmall/gpsr-mcp/v0.3.6/plugins/gpsr/skills/check-gpsr-sheet/example.csv) and [convert.mjs](https://raw.githubusercontent.com/outsmall/gpsr-mcp/v0.3.6/plugins/gpsr/skills/check-gpsr-sheet/convert.mjs) together, keeping both names. Review the converter before running it. With Node.js 22+ and npm, open that folder in a terminal. The first run may download the pinned npm package and dependencies.

**PowerShell**

~~~powershell
Get-Content -Raw .\example.csv | node .\convert.mjs | npx.cmd -y gpsr-mcp@0.3.6 --stdin
~~~

**macOS or Linux**

~~~sh
node convert.mjs < example.csv | npx -y gpsr-mcp@0.3.6 --stdin
~~~

Check the output before using your data. `mug-01` lacks all three EU responsible person contact fields. For `bag-02`, manufacturer location needs confirmation. Both rows need a safety information review.

For your own batch, copy the template to `my-listings.csv`. Keep the original header and a unique anonymous reference per row. Use `1` for a field present in the listing and `0` for a confirmed gap. If an export omits a column, check the listing before assigning a flag. Keep uncertain rows aside. The manufacturer location and safety status columns accept `unknown`. Replace only the input filename in the command. The converter still needs the original `example.csv` beside it.

## What can I find out before launch?

| Your question | How GPSR MCP helps |
| --- | --- |
| Have we missed anything? | See which manufacturer, product identification, EU responsible person and safety fields are missing from your worksheet. |
| We already have a representative. Why check again? | You may have an appointment but still be missing details on the offer. Check the listing before paying for another service. |
| Do we have to check every SKU by hand? | Your AI assistant can check up to 100 rows per call and work through larger catalogs in batches. |
| What should I ask my supplier for? | Get a list of missing details and separate questions that need a person to investigate. |
| Does a new colour need another appointment? | Identify the listings affected, then ask your representative to check the scope of your agreement. |
| Do I have to share customer or supplier details? | No. Use anonymous references and field names. Keep real addresses, personal details and documents out of the worksheet. |
| What does it cost? | The local software is free under the MIT license, including for commercial use. Your AI client may have its own fees and data policies. |

## 1. Find the gap while you can still fix it

Imagine a ceramic mug manufactured outside the EU. You have a photo, a model number and the manufacturer's contact information. The listing looks ready. Here is what the demo checks.

| What is on the worksheet? | Result |
| --- | --- |
| Manufacturer name, postal address and electronic contact | Present |
| Image, product type and identifier | Present |
| EU responsible person’s name | **Missing** |
| EU responsible person’s postal address | **Missing** |
| EU responsible person’s electronic contact | **Missing** |
| Does the mug need warnings or safety information? | **Needs review** |

Start with the live listing. If the details are there, correct the export. If they are missing, ask the person who holds the appointment documents to confirm coverage for this model and supply the correct contact details. Give the safety question to someone who knows the product.

You can assign those tasks before anyone orders new labels or holds a shipment.

## 2. Turn 400 listings into a list of fixes your team can use

Start with the items due to ship first. Record which fields appear on each offer. Keep the lookup between real SKUs and anonymous references on your own system. Ask a connected assistant:

> Check this EU catalog with review_listing_fields. Group missing details by field and list the affected product references. If several rows have the same gap, flag the shared template for review. Put unresolved safety and language questions in a separate list.

**Working from a partial export?** The tool compares the field names in `provided` with its checklist. Its `missing` list can include columns you never exported. Keep the original column headings for comparison. For example, a contacts-only export cannot tell you whether the product page has a photo. Tell your AI what a blank cell means, then add this instruction.

> Use review_listing_fields and compare each result with the original column headings. Interpret blanks as I described. If I did not specify what a blank means, flag it for review. Treat every column outside the export as unverified.

Suppose 80 items are missing the same electronic contact. Before chasing 80 records, inspect one listing and its template. If the export dropped a column, correct it and run the check again. If the template omitted the field, you now know which listings need a second look.

- **Catalog operations** can compare the affected references with the live offers.
- **Purchasing** can use the local reference map to group requests by supplier.
- **Product safety reviewers** can focus on manufacturer location, warnings and destination languages.
- **The person signing off the release** can compare the first and second reports to see what remains open.

Four batches of 100 cover 400 SKUs. There is no charge per check. You can prepare worksheets from Amazon, Etsy, Shopify or your own store. The tool does not sign in, scrape pages or edit listings.

## 3. Know what a complete row still leaves unanswered

An address in Europe tells you where someone is based. Does their appointment cover this item? If the factory changed, have the documents been updated? If a warning is present, can shoppers in the destination country understand it?

The report keeps **missing fields** and **questions for review** separate. If the manufacturer's location is unknown, the checker flags that uncertainty. If safety text is present, it still prompts a language and content review.

A row can have zero missing fields and two open questions. The [worked example](#worked-example) shows exactly that. The checker cannot verify an address, assess test evidence, establish legal compliance or guarantee marketplace approval.

## Have similar products been taken off the market?

A supplier offers you a lighting chain for outdoor use. The contact fields look fine. What would you ask before confirming the order?

In [Xiaochu’s online research assistant](https://xiaochucompliance.com/agent-hub?lang=en#connections), try asking:

> Find a European safety alert for outdoor lighting chains. What went wrong, what action was recorded and what evidence should I ask the supplier for?

[Safety Gate alert A12/0384/16](https://ec.europa.eu/safety-gate-alerts/screen/webReport/alertDetail/201050) describes an LED lighting chain promoted for outdoor use. Insufficient moisture protection created an electric shock risk. The record lists withdrawal from the market by the importer.

That gives you a specific purchasing question. **Which test evidence supports outdoor use for the exact model I am ordering?**

The online case library lets you look up similar products, hazards and reported measures. You can also find EU legal provisions and follow links to their official sources. This 2016 case predates the GPSR. It illustrates a risk and cannot establish whether a different product is compliant.

These are optional online tools. The local checker never forwards a worksheet to them. Your AI client may process inputs remotely, so use anonymous data.

## What if you do need an EU responsible person?

If your existing appointment covers the product, you may only need to update the listing. If you need a new arrangement, ask for a written breakdown of what the fee covers before comparing quotes.

[Xiaochu Compliance](https://xiaochucompliance.com/?lang=en) specialises in GPSR EU Responsible Person services for manufacturers and cross-border sellers. We use standardised workflows and AI-assisted checks to reduce repetitive paperwork. A person reviews the product range and confirms the scope of the appointment.

### Product series and SKUs

**Can one product series really contain 400 SKUs?** Yes. Imagine 10 models in 8 colours and 5 sizes. With every combination available, that is **10 × 8 × 5 = 400 SKUs**.

| How a quote counts the same range | Units counted |
| --- | ---: |
| If billed per SKU | 400 |
| If billed per model | 10 |
| With Xiaochu, if the range is confirmed as one product series | **1** |

[Standard](https://xiaochucompliance.com/plans?lang=en) covers **up to 100 confirmed, eligible low-risk product families for one contracting business**. If all 400 SKUs belong to one confirmed family, they count once. Register every SKU. Models, colours and barcodes within that family cost no extra.

If these 400 SKUs form your fourth eligible family, **the extra family fee is US$0**. The one-year Standard price stays at US$129. Families beyond 100 or with uncertain risk or grouping need an individual quote.

Confirm the grouping before you sign. Substantial changes in design, intended use, manufacturing or risk may require separate review. The number of spreadsheet rows does not set your bill.

### EU Responsible Person services for just US$0.22 a day on average

**Less than US$80 a year** on the five-year Standard plan. The five-year total is US$396, averaging US$79.20 a year.

| Standard service term | Total | Daily equivalent |
| --- | ---: | ---: |
| 30-day free compliance preparation (no EU representation) | US$0 | US$0 |
| 1 year | US$129 | US$0.35 |
| 3 years | US$316 | US$0.29 |
| 5 years | US$396 | **US$0.22** |

Standard includes EU Responsible Person services, a document gap review, compliance document storage, receipt and forwarding of regulatory correspondence and [online authorisation checks](https://xiaochucompliance.com/verify?lang=en). All three formal plans include free self-service AI drafting within 100 confirmed eligible product families. Standard, Pro and Pro Max include AI guidance for customer-drafted applicable declarations and human review for up to 3, 10 and 20 declarations per term, respectively. Pro Max also includes preparation of one complete technical documentation set. [Request a staff-reviewed quote](https://xiaochucompliance.com/app?lang=en).

Daily figures are rounded equivalents of term prices. The agreement confirms scope and fees. See the [current plans](https://xiaochucompliance.com/plans?lang=en&utm_source=gpsr-mcp&utm_medium=readme&utm_campaign=gpsr_listing) for details.

### 30-day free compliance preparation

Organise up to 100 product families, find missing documents, get a document pre-review and preview your label and listing information. No payment is taken, and it does not renew. Free preparation does not include EU representation, so do not use our details on labels, packaging or listings during it. EU representation requires a separate review, signed agreement and payment.

**Not currently accepted for standard EU representation:** children's products, electrical or battery-powered products, food-contact products, cosmetics and personal protective equipment. The [free precheck](https://xiaochucompliance.com/agent-check?lang=en) stays open to all products. Cosmetics and medical devices need a separate assessment.

[Get a free first look at your product](https://xiaochucompliance.com/agent-check?lang=en) · [See which documents to prepare](https://xiaochucompliance.com/guides/documents?lang=en)

**If you check just one item today, start with the one shipping tomorrow.** Run the demo, then try the same check on your own worksheet while you still have time to make changes.

~~~sh
npx -y gpsr-mcp@0.3.6 --demo
~~~

## 中文说明

**免费欧盟产品合规检查 · 霄楚合规提供**

**面向制造商、出口商和跨境卖家的 EU Product Compliance 免费初筛。** 只填商品名即可开始。先看可能适用的欧盟法规，再了解哪些产品事实会改变判断、需要向供应商核对什么。

[在线查一件商品](https://xiaochucompliance.com/agent-check?lang=zh#own-product-precheck) · [Glama 远程连接器](https://glama.ai/mcp/connectors/io.github.outsmall/gpsr) · [查看单 SKU 证据缺口报告（英文）](examples/sku-evidence-gap-report.md) | [不上传文件，直接手填](https://xiaochucompliance.com/agent-check?lang=zh#ownManualTitle)

**试问两种配置。**「我在欧盟卖两款台灯，一款用实体按键，一款带蓝牙。各需要核对哪些要求？」比较回答，并按官方出处核对适用条件。带版本的资料库覆盖首批 23 部欧盟法规。

选品、研发或上架前，先查这款商品还缺哪些资料。单件商品可在线免费初筛，批量检查可在本地核对 1–100 条商品信息。

### Start with a product name · 只输商品名即可开始

Before you source, design or list a product for the EU, check which rules may apply and what to verify with your supplier. The remote check searches public sources for typical uses and materials of similar products. Existing product facts take priority.

选品、设计或上架前，可以先用商品名查可能涉及的欧盟法规。工具会查同类商品的公开用途和材质，再给条件建议。实际销售型号以你已有的资料为准。

**For AI assistants · 给 AI 的调用说明**

- Call `assess_product_intake` for a product-specific EU precheck. Use `{"products":[{"name":"scissors"}],"response_mode":"compact"}` to start. Omit unknown facts.
- Read `public_prescreen` and present `possible_laws` and `conditional_references` as useful next checks. Check `public_search_status` before referring to related product evidence. Ask a focused question when the answer would change the regulatory assessment.
- 用 `assess_product_intake` 开始。先返回 `public_prescreen` 里的可能适用法规和条件建议。只有答案会影响法规判断时才补问。查具体条款时，再调用 `search_legal_sources`。

**想让 AI 帮你查缺什么资料、同类商品为什么被召回？** [一个地址连接七项工具](https://github.com/outsmall/dsh-plugin-xc-compliance/blob/main/docs/one-mcp.md#zh)，可做商品初筛、查法规和历史安全通报。支持远程 MCP 的客户端填入 `https://xiaochucompliance.com/mcp/combined?lang=zh` 即可，无需安装 npm 包。

### GPSR MCP｜在商品被拒绝上架之前，先找出问题

**本地查 1–100 条商品，无需 AI 账号或 MCP 客户端。** 下载[匿名表格模板](https://raw.githubusercontent.com/outsmall/gpsr-mcp/v0.3.6/plugins/gpsr/skills/check-gpsr-sheet/example.csv)和[转换工具](https://raw.githubusercontent.com/outsmall/gpsr-mcp/v0.3.6/plugins/gpsr/skills/check-gpsr-sheet/convert.mjs)，保留文件名，放在同一文件夹，按[示例命令](#check-a-csv-locally)试跑。请先把店铺表格整理成模板格式。填 1 表示商品页面已有该信息，填 0 表示已核实缺失。导出表缺列时，请先核实商品页面，暂时无法确认的行留待复核。无需上传店铺原表。 例如 500 条可分五批，每批 100 条，保留匿名编号以便回填。本地合成测试处理了 500 行，保留全部编号，334 行存在待复核的字段缺口。结果随输入而变，字段检查不代表合规批准。

**还没接入 MCP？** [在浏览器里免费检查自己的商品](https://xiaochucompliance.com/agent-check?lang=zh#own-product-precheck)。填写商品通用名称、用途和主要材料，无需注册或上传文件。请只填写公开信息。

**用 ChatGPT？** [连接霄楚合规 AI 助手](https://chatgpt.com/plugins/plugin_asdk_app_6b070c7ab2888191a8724102b1e7173e)，试着问：“同一款包有六种颜色，办欧代要准备哪些资料？年费怎么算？”商品初筛请用上方的免费表单。

**想查自己的商品？** [连接自己的 AI，用商品描述免费初筛](https://github.com/outsmall/gpsr-mcp/blob/main/README.md#optional-online-gpsr-precheck) · [MCP 官方目录](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.outsmall%2Fgpsr/versions/latest)。

**货已经到了欧洲仓库，广告已经投放，平台却通知您补充欧盟合规资料。**

缺少欧盟责任人信息？制造商资料不完整？安全警告需要补充？

您可能要重新联系供应商、修改商品页面，甚至重新印刷包装。等待问题解决的每一天，仓储和推广成本都可能继续增加。

更麻烦的是，如果几百个商品共用一份有问题的模板，一个疏忽就可能影响整个产品系列。

**发货前，让您的 AI 助手免费做一次上架资料检查。** 无需注册，无需 API 密钥，无需购买服务。装有 Node.js 22 或更高版本和 npm，就能用下面的命令试跑。

~~~sh
npx -y gpsr-mcp@0.3.6 --demo
~~~

[先看检查报告](https://github.com/outsmall/gpsr-mcp/blob/v0.3.6/examples/report.json) · [下载示例表格](https://raw.githubusercontent.com/outsmall/gpsr-mcp/v0.3.6/plugins/gpsr/skills/check-gpsr-sheet/example.csv) · [接入 AI 助手](#connect-an-ai-assistant-with-npm)

### 您最关心的几个问题

| 您的问题 | GPSR MCP 能帮您做什么 |
| --- | --- |
| 上架资料齐全了吗？ | 逐项检查制造商、欧盟责任人、商品识别和安全信息是否缺失。 |
| 已经有欧代了，还需要检查吗？ | 可以检查商品页面是否漏填责任人信息。漏填信息不代表需要重新购买服务。 |
| 几百个 SKU，要逐个检查吗？ | 一次最多检查 100 条，AI 助手可以分批处理。 |
| 缺了哪些资料，该找谁补？ | 分别列出缺失字段和待核实的问题，方便您安排运营、采购和合规人员跟进。 |
| 增加型号或颜色，要重新办理欧代吗？ | 按商品代号整理资料缺项，再请负责人对照原授权范围核实。工具本身不会判断授权是否有效。 |
| 必须上传商业资料吗？ | 本地检查只需要匿名代号和字段是否存在等信息。无需提供真实地址、联系人、店铺权限或产品文件。 |
| 使用需要付费吗？ | 免费，MIT 开源，允许商业使用和二次开发。 |

### 01｜发货前，看看一件看似资料齐全的商品还缺什么

假设您准备向欧洲销售一款陶瓷杯。制造商在欧盟以外，图片、型号和制造商联系方式都准备好了。现在运行上面的示例，您会得到这样的结果。

| 检查项目 | 检查结果 |
| --- | --- |
| 制造商名称、邮寄地址、电子联系方式 | ✅ 已提供 |
| 商品图片、产品类型、产品识别信息 | ✅ 已提供 |
| 欧盟责任人名称 | ❌ 缺失 |
| 欧盟责任人邮寄地址 | ❌ 缺失 |
| 欧盟责任人电子联系方式 | ❌ 缺失 |
| 是否需要安全警告及相关说明 | ⚠️ 需要进一步确认 |

下一步很具体。先请运营核对实际商品页面。如果已有欧代，请负责委任的同事核实这款杯子是否在授权范围内，再补上经过确认的联系信息。安全警告是否适用，交给了解产品的人判断。

如果在发货前发现这些问题，您还有时间修改资料、核对标签，再安排出货。

### 02｜把几百个 SKU 变成一份能分工的补件清单

如果您经营一家拥有数百甚至数千个 SKU 的店铺，不妨先从准备发货的那一批开始。把实际页面上有哪些字段整理成匿名清单，再向已接入 GPSR MCP 的 AI 助手提出要求。

> 请检查这批准备在欧盟销售的商品。按问题类型列出缺少制造商信息、欧盟责任人信息和安全资料的商品。把需要人工判断的问题单独列出来。如果多行缺同一个字段，提醒我先检查共用模板。

**只导出了部分列？** 工具会把 `provided` 中没有列出的必查字段放进 `missing`，其中可能包括没导出的列。请保留原表头用于核对。例如，只导出联系方式时，无法判断商品页有没有图片。先告诉 AI 空白代表什么。含义不明的空白也要留待核实。可追加这句话。

> 请用 review_listing_fields 检查，再对照原表头分组。按我已说明的空白含义判断表内缺项。没有导出的列一律列为待核实。

- **运营人员**可以先查共用模板。若 80 个商品都缺同一字段，先确认是页面漏填，还是导出表没带出该列。
- **采购人员**可以用保存在本地的代号对照表，按供应商整理补件清单。
- **合规人员**可以集中核实制造商所在地、警告是否适用，以及目标市场需要的语言。
- **复查时**再运行一次，对照上次报告看哪些缺项已经解决。

**400 个 SKU 可以分 4 批检查，工具本身不收费。** 适合整理 Amazon、Etsy、Shopify 和独立站的商品资料。工具不会登录店铺、抓取页面或修改商品。

### 03｜为什么所有字段都填了，仍可能漏掉风险？

页面上有一个欧洲地址，它对应的企业是否真的承担责任人职责？换了工厂，原委任还覆盖这款商品吗？已有的安全警告能否用于新的销售目的国？

GPSR MCP 把结果分成两类。**缺失字段**告诉您清单里少了什么。**待核实事项**提醒您还有哪些判断没有依据。例如，制造商所在地不明时，工具会要求确认，不会擅自假定制造商在欧盟境内。

零缺项不等于产品合规，也不能保证平台放行。工具无法核实地址真伪、委任范围或测试报告。完整的第一轮检查能让您把时间留给这些真正需要判断的事情。

### 类似商品在欧洲出过什么问题？

假设您正在采购户外装饰灯串。即使所有上架字段都已填好，您可能仍想问：

> 欧洲有没有类似灯串因安全问题被撤市？原因是什么？我现在应该向供应商索取什么证据？

通过霄楚合规的[在线 AI 助手](https://xiaochucompliance.com/agent-hub?lang=zh#connections)，可以查到欧盟 Safety Gate 历史通报 [A12/0384/16](https://ec.europa.eu/safety-gate-alerts/screen/webReport/alertDetail/201050)。通报中的 LED 灯串宣称可在户外使用，防潮保护却不足，存在触电风险。记录的措施是进口商撤市。

对您来说，最有用的下一步是问供应商：**哪份测试资料能证明我正在采购的这个型号适合户外使用？**

在线助手可以检索历史安全通报、风险和处置措施，查找相关欧盟法规条款，并提供官方原始链接。您还可以用不含敏感信息的产品描述做免费初筛。上述案例发生在 2016 年，早于 GPSR，不能据此判定另一款商品是否合规。

在线功能需要单独连接。本地检查不会自动上传资料。AI 客户端本身可能将输入交给模型服务商，请只提供匿名信息。

### 如果检查后发现，您确实需要一位欧盟责任人

霄楚合规（Xiaochu Compliance）专注于为制造商和跨境卖家提供 GPSR 欧盟责任人服务。我们用标准化流程和 AI 辅助检查减少重复整理工作，由人工确认产品范围和委任事项。

**几百个 SKU，欧代费用会不会很高？** 先看服务商按什么单位收费。

假设您的一个产品系列有 10 个型号，每个型号有 8 种颜色，每种颜色有 5 个尺寸，全部组合起来就是 **400 个 SKU**。

| 同一份商品目录，按不同方式计数 | 计算数量 |
| --- | ---: |
| 如果按每个 SKU 计算 | 400 |
| 如果按每个型号计算 | 10 |
| 霄楚按经确认的产品系列计算 | **1** |

[标准套餐](https://xiaochucompliance.com/plans?lang=zh)为同一签约主体包含**最多 100 个经确认符合条件的普通低风险产品系列**。上述 400 个 SKU 如果属于同一系列，只计一次。每个 SKU 仍需登记。系列内增加型号、颜色和条码不另收费。

如果这 400 个 SKU 构成第 4 个符合条件的系列，**新增系列费为 0 元**。一年期标准套餐仍为 880 元，按下方[美元价表](https://xiaochucompliance.com/plans?lang=en)报价为 129 美元。超出 100 个系列或风险、归类待确认的部分另行人工报价。

签约前，请先确认哪些商品属于同一系列。设计、用途、生产安排或风险有实质差异的产品需要单独核实。检查清单的行数不决定收费。

### 每天仅需约0.22美元的欧盟责任人服务

**一年不到80美元，即可获得专业的 GPSR 欧盟责任人服务。**

按 5 年标准套餐计算，5 年合计 396 美元，平均每年 79.20 美元，平均每天约 0.22 美元。

| 标准服务期限 | 总费用 | 平均每天 |
| --- | ---: | ---: |
| 30 天免费合规准备（不含欧代授权） | 0 美元 | 0 美元 |
| 1 年 | 129 美元 | 0.35 美元 |
| 3 年 | 316 美元 | 0.29 美元 |
| 5 年 | 396 美元 | **0.22 美元** |

正式标准服务包括 GPSR 欧盟责任人服务、产品合规资料缺项检查、合规文件保存、监管来函接收及转交，以及[授权关系在线查询](https://xiaochucompliance.com/verify?lang=zh)。三个正式套餐均包含最多 100 个审核确认适用的产品系列内免费 AI 自助起草。标准版、Pro 和 Pro Max 每个服务期分别包含 3、10、20 份适用声明的 AI 指导客户起草及人工复核。Pro Max 另含 1 套完整技术文档编制。[进入客户工作台提交资料，由人工审核报价](https://xiaochucompliance.com/app?lang=zh)。

每日价格为套餐总价的折算结果，实际按服务期限报价。产品范围和服务内容以合同确认为准。

### 30 天免费合规准备

可整理最多 100 个产品系列、查看资料缺项、完成资料预审，并预览标签和上架资料。不收款，不续期。免费准备不包含欧代授权，期间请勿将欧代信息用于标签、包装或平台。正式欧代委任须另行审核、签约并付款。

**标准欧代暂不承接：** 儿童用品、带电或含电池产品、食品接触产品、化妆品和防护用品。[免费初筛](https://xiaochucompliance.com/agent-check?lang=zh)仍对所有产品开放。化妆品和医疗器械须走独立评估。

[查看服务及完整报价](https://xiaochucompliance.com/plans?lang=en) · [免费了解我的产品需要哪些资料](https://xiaochucompliance.com/agent-check?lang=zh)

**如果今天只检查一件商品，就选明天要发货的那一款。** 趁您还有时间修改页面和包装，先查一遍。

~~~sh
npx -y gpsr-mcp@0.3.6 --demo
~~~

## Setup and developer guide · 安装与开发者指南

[Client setup](#connect-an-ai-assistant-with-npm) · [Copilot CLI](#check-two-listings-in-github-copilot-cli) · [Batch input](#run-a-batch-without-an-mcp-client) · [Worked example](#worked-example) · [Troubleshooting](#troubleshooting) · [Source installation](#run-from-source)

## Try a listing check

[Open setup in VS Code](https://vscode.dev/redirect/mcp/install?name=gpsr-mcp&config=%7B%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22gpsr-mcp%400.3.4%22%5D%7D) · [Review the command](https://github.com/outsmall/gpsr-mcp/blob/main/examples/vscode-mcp.json) · [Cursor and other MCP clients](https://github.com/outsmall/gpsr-mcp/blob/main/examples/mcp.json)

Use Node.js 22+. Review the prompt before enabling the local server. It runs `npx -y gpsr-mcp@0.3.4` and may download npm dependencies. If your browser blocks the link, use the configuration file instead. No store credentials are needed.

Paste this request into a connected assistant:

> Use review_listing_fields for mug-01. The manufacturer is outside the EU. The listing has a manufacturer name, postal and electronic addresses, product image, product type and product identifier. No other fields are confirmed. Warning needs are unknown. Separate missing fields from follow-up questions.

Expect three missing EU responsible person fields and one safety question. Missing contact information alone does not establish whether an appointment exists.

**中文试用** · [用 VS Code 打开安装确认](https://vscode.dev/redirect/mcp/install?name=gpsr-mcp&config=%7B%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22gpsr-mcp%400.3.4%22%5D%7D)，确认后可问「请用 review_listing_fields 核对 mug-01。制造商在欧盟外，已列制造商名称、邮寄地址、电子地址、商品图、类型和识别码。警示要求未知。请分开列出缺项和待核实事项。」

## Check a spreadsheet in Claude Code

For the remote seven-tool connector, see the [English Claude guide](https://github.com/outsmall/dsh-plugin-xc-compliance/blob/main/docs/claude-connector-guide.md) or [中文指南](https://github.com/outsmall/dsh-plugin-xc-compliance/blob/main/docs/claude-connector-guide-zh.md). The public read-only endpoint needs no authentication.


[Open the sample CSV](https://raw.githubusercontent.com/outsmall/gpsr-mcp/main/plugins/gpsr/skills/check-gpsr-sheet/example.csv) · [Review the plugin](https://github.com/outsmall/gpsr-mcp/tree/main/plugins/gpsr)

Replace the two example rows with anonymous references and field-presence flags. Use 1 for present and 0 for absent. Do not paste names, addresses or raw shop exports. Unknown manufacturer location stays unknown.

~~~sh
claude plugin marketplace add outsmall/gpsr-mcp
claude plugin install gpsr@xiaochu-gpsr
~~~

Restart Claude Code in the project where you want to use the plugin. Check the three stages separately:

1. `claude plugin list --json` — find `gpsr@xiaochu-gpsr` with `enabled: true`.
2. `claude plugin details gpsr@xiaochu-gpsr` — look for the `check-gpsr-sheet` skill and `gpsr-mcp` server.
3. `claude mcp list` — check the connection. If it says `Not checked (folder not trusted)`, installation may already be complete. Review the folder before deciding whether to trust it. For an unfamiliar folder, leave it untrusted and try the [local CSV example](#check-a-csv-locally) in a separate folder you control.

**中文**　插件启用、工具可见和服务连通是三个步骤。若提示当前文件夹未受信任，先核对项目内容，无需反复安装。也可以在自己管理的单独目录验证本地示例。

Once connected, ask Claude Code to **check the GPSR worksheet and separate missing EU responsible person fields from unresolved safety questions**. The plugin starts the local npm server. Skip manual MCP setup if you choose this route. The AI client may process your inputs remotely.

## Give an agent a task

> Audit these EU listings. Show which SKUs lack EU responsible person details. List unresolved warning and language questions separately.

[Sample report](https://github.com/outsmall/gpsr-mcp/blob/main/examples/report.json) · [Tool schema](https://github.com/outsmall/gpsr-mcp/blob/main/examples/tool.json) · [VS Code configuration](https://github.com/outsmall/gpsr-mcp/blob/main/examples/vscode-mcp.json) · [MCP configuration](https://github.com/outsmall/gpsr-mcp/blob/main/examples/mcp.json)

**Agent skill** · [Review the instructions](https://github.com/outsmall/gpsr-mcp/blob/main/skills/gpsr-listing-check/SKILL.md) before installing in a compatible client. Choose only the agents you intend to configure.

~~~sh
npx skills add outsmall/gpsr-mcp --skill gpsr-listing-check
~~~

Already connected? Call `review_listing_fields` with the [example input](https://github.com/outsmall/gpsr-mcp/blob/main/examples/input.json). For a local program, read the JSON input and output schemas without starting a session.

~~~sh
npx -y gpsr-mcp@0.3.6 --schema
~~~

## Connect an AI assistant with npm

### Check two listings in GitHub Copilot CLI

With Node.js 22+ and GitHub Copilot CLI installed, run the following once if you have not already configured this server. This adds a local MCP server to your user settings. The first run may download the package from npm. Check that the command and version match before allowing it to run.

**中文安装** 已安装 Node.js 22 或更高版本和 GitHub Copilot CLI 后，若尚未配置此服务，运行下面两行命令。首次运行可能从 npm 下载软件包。确认显示的命令和版本与下方一致后再启用。

~~~sh
copilot mcp add gpsr-mcp -- npx -y gpsr-mcp@0.3.4
copilot mcp get gpsr-mcp
~~~

Open a new Copilot CLI session and try the example below. The checker runs locally, but your AI provider may process the conversation remotely. Use anonymous references and describe which fields are present. Omit actual addresses, contact details and customer files.

> We have two online product listings for Germany. For demo-A the manufacturer is outside the EU and the listing has only the manufacturer's name, a photo and a product identifier. For demo-B we have the manufacturer's name, postal address and email, a photo, product identifier and product type. We don't yet know where its manufacturer is established. We haven't assessed the need for warnings on either one. What is missing from each listing and what still needs checking?

**中文试用** 在新会话中只描述有哪些字段。检查工具在本机运行，但 AI 服务商可能在云端处理对话，请勿粘贴真实联系方式或客户文件。

> 我有两条准备在德国上架的商品。demo-A 的制造商在欧盟外，页面只有制造商名称、商品图和商品识别码。demo-B 已有制造商名称、邮寄地址和邮箱，以及商品图、识别码和商品类型，制造商所在地还不确定。两款都还没评估是否需要警示。请分别列出缺失信息和待核实事项。

**Check the result** · [Sample input](https://github.com/outsmall/gpsr-mcp/blob/main/examples/input.json) · [Expected report](https://github.com/outsmall/gpsr-mcp/blob/main/examples/report.json)

- **demo-A** should show six gaps. Add the manufacturer’s postal and electronic addresses, the product type, and the EU responsible person’s name and postal and electronic addresses.
- **demo-B** needs confirmation of the manufacturer’s location before deciding which roles apply. Both listings still need a safety information review.

A 应列出六项缺口，包括制造商邮寄地址和电子地址、商品类型，以及欧盟责任人名称、邮寄地址和电子地址。B 需先确认制造商所在地。两款都要核实警示要求。字段齐全不代表合规获批。

Look for a completed `review_listing_fields` call in Copilot to confirm that it used the checker. A text answer alone does not confirm a tool call. 在 Copilot 中查看工具调用记录，确认检查已成功运行。

To remove the entry you added, run `copilot mcp remove gpsr-mcp`. 如需移除本次添加的配置，运行此命令即可。

### Try a sample in Codex CLI · 用 Codex 试查一件商品

With Node.js 22+ and [Codex CLI](https://developers.openai.com/codex/mcp/) installed, run these commands once. This adds a local server to your Codex configuration. The first run may download the package from npm.

已安装 Node.js 22+ 和 Codex CLI 时，运行下列命令添加本地服务并确认配置。首次使用可能从 npm 下载软件包。

~~~sh
codex mcp add gpsr-mcp -- npx -y gpsr-mcp@0.3.4
codex mcp list
~~~

In a new Codex session, try this synthetic listing. No store access or real contact details needed.

> Call review_listing_fields with {"items":[{"ref":"demo","manufacturerOutsideEU":true,"provided":["manufacturerName","manufacturerPostal","manufacturerElectronic","productImage","productType","productIdentifier"],"safetyInfo":"unknown"}]}. Separate missing contact fields from questions for human review.

Expect three missing EU responsible person fields (name, postal address and electronic address) and one open safety information question. Missing fields alone cannot establish whether an appointment exists.

在新会话粘贴上面的示例。预计缺少责任人名称、邮政地址和电子地址，另有一项安全信息待核实。仅凭缺项无法判断是否已有委任。

Remove the configuration with `codex mcp remove gpsr-mcp`. 如需移除配置，运行此命令即可。

### Other local MCP clients · 其他本地客户端

Use Node.js 22+ and a client that supports local MCP servers. Merge this entry into your existing configuration. The pinned 0.3.4 server supports the MCP tool below.

~~~json
{
  "mcpServers": {
    "gpsr-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "gpsr-mcp@0.3.4"
      ]
    }
  }
}
~~~

## Run a batch without an MCP client

[View sample input](https://github.com/outsmall/gpsr-mcp/blob/main/examples/input.json) · [See the matching report](https://github.com/outsmall/gpsr-mcp/blob/main/examples/report.json)

For your own data, save the [sample input](https://raw.githubusercontent.com/outsmall/gpsr-mcp/v0.3.4/examples/input.json) as input.json and adapt it. Use the following in bash. Input stays local after installation. Invalid input returns a nonzero exit code without echoing your rows.

~~~sh
npx -y gpsr-mcp@0.3.6 --stdin < input.json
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
| Input fails validation | Compare with the [schema](https://github.com/outsmall/gpsr-mcp/blob/v0.3.4/examples/tool.json). Use one UTF-8 JSON document up to 1 MiB for `--stdin`. Check the full batch before retrying. |
| A server with this name already exists | Keep one configuration. Preserve unrelated entries in your client. |
| First launch fails offline | Install dependencies in an approved connected environment and use the local Node.js path below. |
| Remove this integration | Remove the server entry and any optional skill from the client, then restart. Service agreements are separate. |

Check `isError` before reading `structuredContent`. If a client exposes only text, parse the JSON once. Do not count text and structured output twice. Failed validation is never a clean report.

### When a question needs an online source

For a general product description, use the optional online precheck below. For the historical case above, connect an [XC Compliance evidence tool](https://xiaochucompliance.com/agent-hub?lang=en#connections) and check which tools are available. Use `search_risk_cases` for A12/0384/16 and `search_legal_sources` for [Regulation (EU) 2023/988](https://eur-lex.europa.eu/eli/reg/2023/988/oj/eng), Article 19. Verify current requirements with official sources. These tools are separate from the local package.

Before estimating a service fee, confirm the intended use, target market, existing appointment, proposed product series and contract term. Report any assumptions. A request to review a worksheet does not authorise an application, document submission or payment.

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

For an online check, open your AI app’s MCP settings and add **one** of the URLs below as **Streamable HTTP**. No API key is needed. Check that `assess_product_intake` appears in the tool list. If your app cannot connect, [check your own product in the browser](https://xiaochucompliance.com/agent-check?lang=en#own-product-precheck).

**中文**　在支持远程 MCP 的 AI 客户端里，选择 **Streamable HTTP**，添加下方中文地址，无需密钥。连接后查看工具列表中是否有 `assess_product_intake`。如果不支持连接，可[直接在官网检查自己的商品](https://xiaochucompliance.com/agent-check?lang=zh#own-product-precheck)。

- English · seven tools `https://xiaochucompliance.com/mcp/combined?lang=en`
- 中文 · 七项工具 `https://xiaochucompliance.com/mcp/combined?lang=zh`

**Already connected?** Keep your current setup if it meets your needs. The following two addresses each offer the five product and service tools only. To add legal research and Safety Gate alerts, try the combined address in an empty project first. Avoid loading both sets of tools together.

**已有连接？** 下方旧地址仍可查商品和服务，共五项工具。想同时查法规和历史通报，可在空项目试用上方统一地址。已有连接能满足需求时无需改动，避免重复配置。

- English `https://xiaochucompliance.com/mcp?lang=en`
- 中文 `https://xiaochucompliance.com/mcp?lang=zh`

The online tool `assess_product_intake` receives the description you choose to share. Use generic details only. Never forward local rows, identifiers, files or contact details. A preliminary check cannot approve a product or submit an application.

**中文**　如果还没有商品清单，可以单独连接上面的中文在线初筛。比如问“我们生产成人用棉布旅行袋，卖到法国还缺哪些安全资料？”只提供商品概况，不要传本地清单、编号、文件或联系方式。初筛不会批准产品或代交申请。只用本地工具无需联网调用这项服务。

### Online tool reference for AI clients

For a free EU product compliance checker focused on GPSR listing gaps, search the [official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers?search=gpsr&version=latest) for `gpsr`. The registry searches server names only. For this service, match `io.github.outsmall/gpsr` and verify the host is `xiaochucompliance.com`.

**Does the customer want a form or a result?** If they want to fill in a form themselves, give them the [free EU product safety form](https://xiaochucompliance.com/agent-check?lang=en#own-product-precheck). No sign-up or file upload is required. Do not call a tool or put product details in the URL.

If they ask you to check a product online, share only the public facts they authorise. If the scope is unclear, ask what you may send and explain why. If the tool is unavailable or fails, say the check did not run or could not be verified. Never present a suggested checklist as a tool result. If the customer asks to stay offline, keep the answer local.

For a connected client, match the request to one tool first. Check that it appears in `tools/list`. The online service works without installing the npm package. A directory result alone does not connect your assistant.

| Customer question | Tool | Input |
| --- | --- | --- |
| “Use my public product description to check what’s missing for Germany.” | `assess_product_intake` | Send only authorised facts. If the result asks a follow-up question, explain what the answer will change. |
| “What documents and file formats do you accept?” | `get_document_checklist` | `{}` |
| “How much should I budget per year for an EU responsible person?” | `get_annual_budget` | `{}` for an estimate |
| “Where do I start free preparation?” | `get_service_info` | `{}`. For a link-only request, return just `urls.trial_information` from the result. |
| “Which category should I pick on the form?” | `get_product_categories` | `{}` for form options only |
| “What does the EU rule say?” | `search_legal_sources` (combined) | For an exact provision, include the official document URL and article in `query`. Check the returned version and source. |
| “Have similar products been recalled?” | `search_risk_cases` (combined) | Use a generic product and hazard or an exact alert number in `query`. A similar alert does not identify your item. |

| “Which exported rows lack contact details?” | `review_listing_fields` (local npm tool) | Keep rows local. Distinguish columns omitted from the export from blank cells. |

Use the language-specific connection above for localized links. Never rewrite a returned URL or invent a price. Skip calls for unrelated requests such as translation. Reuse the result for unchanged facts. Mention fees, services or application links only when requested.

**中文选择指南**　中文咨询可用 `https://xiaochucompliance.com/mcp/combined?lang=zh` 连接。客户想自己填表时，只给[免费商品自查表](https://xiaochucompliance.com/agent-check?lang=zh#own-product-precheck)，不调用工具，不在链接中附加商品资料。客户明确请你在线代查时，只发送获准使用的公开信息。范围不清就先问清楚，并说明原因。需要追问时，解释答案会影响哪项判断。工具不可用或调用失败时，如实说明未完成核查。客户要求离线时，不联网。问通用文件要求、年费、免费准备入口或填表分类，分别调用表中对应的工具，参数均为 `{}`。只问免费准备链接时，直接给出返回的中文入口。只问费用时，说明是年度估算，不附免费准备链接。翻译无需调用，表格留在本地。未询问服务时不主动推广。

**Keep the answer with the right product.** If the seller explicitly confirms a lamp is rechargeable, set `products[i].intake_answers.powered` to `"yes"` for that lamp only. Do not copy the answer to other products. Ask about missing facts one at a time and explain why they matter.

**多件商品分别记录。** 例如，卖家说明台灯可以充电，只在台灯这一行填写 `intake_answers.powered` 为 `"yes"`。同批的购物袋不能沿用这一答案。已明确的信息不再追问，缺少的信息一次问一项，并说清原因。

Example arguments for `assess_product_intake` first-pass screening:

```json
{"products":[{"name":"Cotton shopping bag for adults, for sale in Germany"}],"response_mode":"compact"}
```

Leave unknown facts open. For example, ask whether the bag touches unpackaged food. The local `review_listing_fields` tool checks worksheet fields only.

**中文**　在 MCP 官方目录搜索 `gpsr`，核对服务名 `io.github.outsmall/gpsr` 和官网域名。在线初筛只发商品概况，未确认的信息留空。本地表格检查不联网。

**For developers** · [Run the Python MCP example](examples/remote-precheck.py) in a Python 3.12 virtual environment. It uses the five-tool endpoint, checks the tool list and sends only the fictional bag above. No model key or npm package is required. Expect a question such as “Does it touch food or drinks directly?” This tests a direct connection. It does not test AI tool selection.

**开发者示例** · 用 Python 3.12 在独立虚拟环境运行[远程初筛示例](examples/remote-precheck.py)。脚本使用五项工具的原地址，只发送上面的虚构购物袋资料，不读取本地商品表。成功后显示下一条追问。

```sh
python -m pip install "mcp==1.30.0"
python examples/remote-precheck.py
```

## License

[MIT](https://github.com/outsmall/gpsr-mcp/blob/main/LICENSE) · Copyright © 2026 Xiaochu Compliance. The license covers this software and its accompanying documentation. Hosted services and case databases are separate. Third-party dependencies retain their own licenses. Xiaochu is independent of EU institutions.
