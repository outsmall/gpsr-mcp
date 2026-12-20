# Single-SKU evidence gap report for a German lighting-chain listing

**Xiaochu Compliance**

**DE-LC-01** · Fictional worked example · Online sale to consumers in Germany

**Hold the current listing for review.** The listing omits three EU responsible person contact fields. The packaging model differs from the test report model, and the outdoor-use claim conflicts with the packaging. Confirm the exact model and intended use, then complete the responsible person details before the listing goes live.

## Materials reviewed

| Material | Fictional evidence |
| --- | --- |
| German listing draft | A plug-in decorative lighting chain, model LC-01B, advertised for outdoor use. A product image and type are shown. The non-EU manufacturer's name, postal address and electronic address are present. EU responsible person details and warning text are absent from the supplied listing. |
| Packaging text | Model LC-01B, marked “Indoor use only”. |
| Test report summary | Tested model LC-01A. The full report, variant table, written confirmation of coverage for LC-01B and evidence for outdoor use were unavailable. |

## Gaps and how to close them

| Priority | Finding | What the evidence establishes | What would close the gap |
| --- | --- | --- | --- |
| High | Outdoor listing claim conflicts with indoor-only packaging | The supplied texts conflict. Evidence supporting outdoor use is outstanding. | If LC-01B is for indoor use only, remove the outdoor claim and align the listing, packaging and German instructions. If outdoor use is intended, obtain evidence covering moisture protection and permitted use for the complete configuration being sold. |
| High | Listing and packaging show LC-01B. The report summary shows LC-01A. | The model references differ. Coverage of LC-01B is unconfirmed. | Obtain the full report, test sample photos, a variant comparison and written confirmation from the lab. Compare the plug, power supply, controller, connectors and other safety-relevant differences. Ask the lab whether supplementary testing is needed if coverage remains unclear. |
| High | Three EU responsible person contact fields are missing from the listing | The local field check flags the name, postal address and electronic address. The applicable operator and any appointment remain unverified. | Confirm the responsible operator, which products it covers and its public contact details. Where applicable, show the verified details clearly on the listing. |
| Review | The supplied listing contains no warning text | The field check leaves the warning requirement open. The final use, applicable rules and actual instructions determine what is needed. | Review the final German warnings, instructions and packaging photos. Display the applicable warnings and safety information clearly on the listing. |

Article 19 of the EU General Product Safety Regulation covers information in distance-sale offers, including manufacturer details, applicable responsible person details, product identification and relevant warnings or safety information. A full product assessment also needs the actual configuration and any applicable sector-specific rules. [Regulation (EU) 2023/988, Article 19](https://eur-lex.europa.eu/eli/reg/2023/988/oj/eng#art_19)

## What similar alerts suggest checking

- The archived excerpt for Safety Gate alert **0567/12** describes a different lighting chain whose unsecured controller could leave live conductors exposed under strain. Check controller fastening and cable strain relief on LC-01B. [Safety Gate alert](https://ec.europa.eu/safety-gate-alerts/screen/webReport/alertDetail/27527)
- Ireland's CCPC published a recall for model **EK-04**. It describes a lighting chain marketed for outdoor use without adequate moisture protection. Use the alert to frame questions about LC-01B's intended use and supporting evidence. Assess LC-01B using its own documentation and test results. [CCPC recall](https://www.ccpc.ie/consumer-advice/product-safety/product-safety-notifications/details/shein-recalls-lighting-chain-sold-on-shein-marketplace)

## Ready-to-send supplier request

> Please confirm whether LC-01B is intended for indoor or outdoor use. Send the final packaging photos, instructions and German warnings for LC-01B. Include the full LC-01A test report, an A/B variant comparison identifying safety-relevant components, and the laboratory's written confirmation of whether the report covers LC-01B. If the product is intended for outdoor use, please include supporting evidence for moisture protection and permitted use of the complete configuration. Please also confirm the EU responsible person, its public contact details and the scope covering this SKU.

## How this sample was checked

Xiaochu Compliance ran **gpsr-mcp 0.3.3** locally with `--stdin`. The fictional input included the manufacturer and product identification fields. It left the responsible person fields absent and marked the warning requirement as unknown. The check returned **three missing fields and one warning review prompt**.

The separate XC Compliance evidence tools retrieved Article 19 and similar historical alerts. The model and use conflicts came from comparing the fictional source materials. Real-world closure requires the supplier evidence and review listed above.
