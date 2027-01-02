# GPSR 商品资料检查

**一次找出哪些商品缺少 GPSR 要求在商品页展示的制造商或欧盟责任人信息。** 直接用您从亚马逊、Shopify、Etsy 或自有系统导出的表格，在自己的电脑上检查。免费开源，由[霄楚合规](#关于霄楚合规)提供。

[English](../README.md) · [在线查一件商品](https://xiaochucompliance.com/agent-check?lang=zh&utm_source=gpsr-mcp&utm_medium=readme&utm_campaign=gpsr_listing&utm_content=top#own-product-precheck) · [开发者参考](https://github.com/outsmall/gpsr-mcp/blob/main/docs/reference.md)

## 在本机检查商品表

需要 [Node.js 22 或更高版本](https://nodejs.org/)。在表格所在文件夹打开终端，运行：

~~~sh
npx -y gpsr-mcp@0.4.0 check 商品表.xlsx --lang zh
~~~

支持 CSV、TSV 和 Excel（.xlsx、.xlsm）。不用套模板，不用注册，也不需要 AI 账号。结果类似这样：

~~~text
GPSR 商品资料检查 · 商品表.xlsx · 工作表“商品”
已检查 412 行，其中 80 行有空缺。列名在第 1 行。

文件中为空
  制造商邮寄地址: 12 行，例如 BAG-07, BAG-08, BAG-11
  欧盟责任人名称: 80 行，例如 MUG-01, MUG-02, MUG-03

文件里没有这些列，未检查
  欧盟责任人邮箱或网址
~~~

后面还会列出下一步怎么做。常用选项：

| 选项 | 作用 |
| --- | --- |
| `--out 报告.csv` | 保存每一行的结果，方便分给同事或供应商。不会覆盖已有文件。 |
| `--manufacturer outside-eu` | 制造商全部在欧盟以外，而表里没有制造商国家时使用。 |
| `--json` | 供程序读取，只含商品编号和信息名称，不含地址和联系方式。 |

手头没有表格？运行 `npx -y gpsr-mcp@0.4.0 template --lang zh` 可输出带一行示例的空白模板。

**不想用终端？** 打开 [gpsr-check.html](https://github.com/outsmall/gpsr-mcp/blob/main/web/gpsr-check.html)，点页面上的下载按钮，再用浏览器打开。它能做同样的检查，还能起草发给供应商的消息、生成标签上的联系信息。页面被限制向外发送任何数据。

### 它怎样读您的表格

- 识别常见的中英文列名、部分德法意西语列名，以及有多行表头的平台模板。
- Shopify 的变体会沿用商品首行的共用信息，纯图片行和平台父商品行会跳过。
- **表里没有的列与空白单元格分开列出。** 平台常把责任人信息存在别处，处理前请先看实际商品页。
- 含义不明的列会列出来，不会猜测。

### 结果说明什么

[欧盟第 2023/988 号条例第 19 条](https://eur-lex.europa.eu/eli/reg/2023/988/oj/eng#art_19)要求线上商品展示制造商信息、制造商在欧盟以外时的责任人信息、含图片的商品识别信息，以及适用的警示。本工具只检查这些信息**有没有**，不确认内容是否正确、是否有人同意担任责任人，也不代表商品合规。

## 如果发现还没有欧盟责任人

先问清是否已有欧盟进口商、授权代表或仓储配送服务商覆盖这些商品，并取得书面确认。您可能不需要另外购买服务。

如果确实没有，霄楚合规为符合条件的低风险商品提供这项服务。标准版一年 **880 元**，三年 2,109 元，五年 2,639 元。签约前由人工审核商品。

还没准备好购买？可先[开始 30 天免费合规准备](https://xiaochucompliance.com/plans?lang=zh&utm_source=gpsr-mcp&utm_medium=readme&utm_campaign=gpsr_listing&utm_content=free_preparation#free-preparation)，最多 100 个产品系列，无需付款，不自动续期。免费准备不包含欧代授权。

[查看套餐和服务范围](https://xiaochucompliance.com/plans?lang=zh&utm_source=gpsr-mcp&utm_medium=readme&utm_campaign=gpsr_listing&utm_content=responsible_person) · [需要准备哪些资料](https://xiaochucompliance.com/guides/documents?lang=zh&utm_source=gpsr-mcp&utm_medium=readme&utm_campaign=gpsr_listing)

## 接入 AI 助手

同一个软件包也是本地 MCP 服务，提供 `review_listing_fields` 工具。AI 只发送信息名称，不发送地址。

[添加到 VS Code](https://vscode.dev/redirect/mcp/install?name=gpsr-mcp&config=%7B%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22gpsr-mcp%400.4.0%22%5D%7D) · [Cursor 等客户端的配置](../examples/mcp.json) · [Copilot CLI 与 Codex CLI](https://github.com/outsmall/gpsr-mcp/blob/main/docs/reference.md#connect-an-ai-assistant-with-npm)

**Claude Code**

~~~sh
claude plugin marketplace add outsmall/gpsr-mcp
claude plugin install gpsr@xiaochu-gpsr
~~~

然后可以说：“检查 商品表.xlsx 缺哪些 GPSR 信息，按需要供应商补的内容分组。”

## 在线初筛

只有商品描述？在线服务可以查可能适用的欧盟法规、该向供应商要什么，以及同类商品的历史安全通报。

- **浏览器：** [查一件商品](https://xiaochucompliance.com/agent-check?lang=zh&utm_source=gpsr-mcp&utm_medium=readme&utm_campaign=gpsr_listing&utm_content=precheck#own-product-precheck)，无需注册或上传。
- **AI 客户端：** 以 Streamable HTTP 方式添加 `https://xiaochucompliance.com/mcp/combined?lang=zh`，无需密钥。
- **ChatGPT：** [打开插件](https://chatgpt.com/plugins/plugin_asdk_app_6b070c7ab2888191a8724102b1e7173e)。

在线服务与本地检查相互独立，本地检查不会联系它。在线时请只提供一般商品信息。

## 关于霄楚合规

霄楚合规为制造商和跨境卖家提供欧盟责任人服务，可在线[查询授权关系](https://xiaochucompliance.com/verify?lang=zh&utm_source=gpsr-mcp&utm_medium=readme&utm_campaign=gpsr_listing)。霄楚独立于欧盟机构。

有我们没认出的列名？请[提交反馈](https://github.com/outsmall/gpsr-mcp/issues/new)，只写列名，不要附客户数据。

[MIT 许可证](../LICENSE)
