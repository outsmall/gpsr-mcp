# GPSR listing check

**Find out which of your products are missing the manufacturer or EU responsible person details that GPSR requires in online listings.** Point it at the file you already export from Amazon, Shopify, Etsy or your own system. It runs on your computer. Free and open source, by [Xiaochu Compliance](#about-xiaochu-compliance).

[中文说明](docs/README.zh.md) · [Check one product online](https://xiaochucompliance.com/agent-check?lang=en&utm_source=gpsr-mcp&utm_medium=readme&utm_campaign=gpsr_listing&utm_content=top#own-product-precheck) · [Developer reference](https://github.com/outsmall/gpsr-mcp/blob/main/docs/reference.md)

## Check a CSV locally

You need [Node.js 22 or later](https://nodejs.org/). Open a terminal in the folder with your file and run:

~~~sh
npx -y gpsr-mcp@0.4.0 check products.csv
~~~

CSV, TSV and Excel files (.xlsx, .xlsm) work. No template, account or AI app is needed. You get something like this:

~~~text
GPSR listing check · products.csv
412 rows checked, 80 with blank details. Column names on row 1.

Blank in your file
  Manufacturer postal address: 12 rows, e.g. BAG-07, BAG-08, BAG-11
  EU responsible person name: 80 rows, e.g. MUG-01, MUG-02, MUG-03

Not in this file, so not checked
  EU responsible person email or web address
~~~

Then come the next steps. Useful options:

| Option | What it does |
| --- | --- |
| `--out report.csv` | Saves the result for every row, ready to share with your team or supplier. It never overwrites a file. |
| `--manufacturer outside-eu` | Use when all the makers are outside the EU and the file has no manufacturer country column. |
| `--lang zh` | Chinese report. |
| `--json` | Machine-readable result with row references and field names, without addresses or contact details. |

No export to hand? `npx -y gpsr-mcp@0.4.0 template` prints a blank sheet with one example row.

**Rather not use a terminal?** Download [gpsr-check.html](https://github.com/outsmall/gpsr-mcp/blob/main/web/gpsr-check.html) with the download button on that page and open it in your browser. It does the same check, drafts a message to your supplier and writes the contact text for your label. The page is blocked from sending data anywhere.

### How it reads your file

- It recognises common English and Chinese column names, several German, French, Italian and Spanish ones, and marketplace templates with more than one heading row.
- Shopify variants take shared details from the first row of the product. Image-only rows and marketplace parent rows are skipped.
- **A column that is not in your file is reported separately from a blank cell.** Marketplaces often store responsible person details somewhere else, so check a live listing before you act.
- A column with an unclear name is listed and left out. The tool does not guess.

### What the result means

For online offers, [Article 19 of Regulation (EU) 2023/988](https://eur-lex.europa.eu/eli/reg/2023/988/oj/eng#art_19) asks for the manufacturer's details, a responsible person's details when the manufacturer is outside the EU, product identification with a picture, and any warnings. This tool checks whether those details are **present**. It does not confirm that they are correct, that anyone has agreed to act as responsible person, or that a product complies.

## If you find you have no EU responsible person

First ask whether an EU importer, authorised representative or fulfilment service provider already covers the products, and get that in writing. You may not need to buy anything.

If nobody does, Xiaochu Compliance offers the service for eligible low-risk products. The one-year Standard plan is **US$129**, three years are US$316 and five years are US$396. We review your products before anything is signed.

Not ready to buy? [Start 30 days of free compliance preparation](https://xiaochucompliance.com/plans?lang=en&utm_source=gpsr-mcp&utm_medium=readme&utm_campaign=gpsr_listing&utm_content=free_preparation#free-preparation) for up to 100 product families. There is no payment or automatic renewal. It does not include EU representation.

[See plans and what is covered](https://xiaochucompliance.com/plans?lang=en&utm_source=gpsr-mcp&utm_medium=readme&utm_campaign=gpsr_listing&utm_content=responsible_person) · [Which documents to prepare](https://xiaochucompliance.com/guides/documents?lang=en&utm_source=gpsr-mcp&utm_medium=readme&utm_campaign=gpsr_listing)

## Use it with your AI app

The same package is a local MCP server with one tool, `review_listing_fields`. Your assistant sends field names only, never addresses.

[Add to VS Code](https://vscode.dev/redirect/mcp/install?name=gpsr-mcp&config=%7B%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22gpsr-mcp%400.4.0%22%5D%7D) · [Settings for Cursor and other apps](examples/mcp.json) · [Copilot CLI and Codex CLI](https://github.com/outsmall/gpsr-mcp/blob/main/docs/reference.md#connect-an-ai-assistant-with-npm)

**Claude Code**

~~~sh
claude plugin marketplace add outsmall/gpsr-mcp
claude plugin install gpsr@xiaochu-gpsr
~~~

Then ask: "Check products.csv for missing GPSR details and group the gaps by what my supplier has to send."

**Any agent that supports skills**

~~~sh
npx skills add outsmall/gpsr-mcp --skill gpsr-listing-check
~~~

See a [sample report](examples/report.json), a [worked evidence gap report for one product](examples/sku-evidence-gap-report.md) or the [tool schema](examples/tool.json).

## Optional online GPSR precheck

Only have a product description? The online service looks up which EU rules may apply, what to ask your supplier, and past Safety Gate alerts for similar products.

- **In the browser:** [check a product](https://xiaochucompliance.com/agent-check?lang=en&utm_source=gpsr-mcp&utm_medium=readme&utm_campaign=gpsr_listing&utm_content=precheck#own-product-precheck). No sign-up or upload.
- **In your AI app:** add `https://xiaochucompliance.com/mcp/combined?lang=en` as a Streamable HTTP server. No key is needed. It is also on [Glama](https://glama.ai/mcp/connectors/io.github.outsmall/gpsr) and in the [MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.outsmall%2Fgpsr/versions/latest).
- **In ChatGPT:** [open the plugin](https://chatgpt.com/plugins/plugin_asdk_app_6b070c7ab2888191a8724102b1e7173e).

The online service is separate. The local check never contacts it. Share only general product facts online.

### Online tool reference for AI clients

Which tool fits which customer question, with example arguments, is in the [reference for AI clients](https://github.com/outsmall/gpsr-mcp/blob/main/docs/reference.md#online-tool-reference-for-ai-clients). Mention services, fees or application links only when the customer asks.

## Privacy

The check reads your file on your computer and makes no network calls. Reports contain your row references and the names of missing fields, never the addresses or contact details. `npx` downloads the package from npm the first time. If you use an AI app, its provider may process what you type.

## About Xiaochu Compliance

Xiaochu Compliance provides EU Responsible Person services for manufacturers and online sellers. You can [verify an authorisation](https://xiaochucompliance.com/verify?lang=en&utm_source=gpsr-mcp&utm_medium=readme&utm_campaign=gpsr_listing) online. Xiaochu is independent of EU institutions.

Found a column name we should recognise? [Open an issue](https://github.com/outsmall/gpsr-mcp/issues/new) with the heading only, no customer data.

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-outsmall-gpsr-mcp-03cbb2ad/badge.svg)](https://www.tensorblock.co/mcp/servers/github-outsmall-gpsr-mcp-03cbb2ad)

## License

[MIT](LICENSE) · Copyright © 2026 Xiaochu Compliance. The license covers this software and its documentation. Hosted services and case databases are separate. Dependencies keep their own licenses.
