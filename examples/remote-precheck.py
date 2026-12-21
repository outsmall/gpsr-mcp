"""Run one synthetic online GPSR check. No AI account or local product data."""
import asyncio
import json

from httpx import AsyncClient
from mcp import ClientSession
from mcp.client.streamable_http import streamable_http_client

URL = "https://xiaochucompliance.com/mcp?lang=en"
TOOL = "assess_product_intake"
SAMPLE = {
    "products": [{"name": "Cotton shopping bag for adults, for sale in Germany"}],
    "response_mode": "compact",
}


def next_prompt(reply):
    if reply.isError or not reply.content or reply.content[0].type != "text":
        raise ValueError("No usable tool response")
    data = json.loads(reply.content[0].text)
    if not isinstance(data, dict) or data.get("regulatory_approval") is not False:
        raise ValueError("Unexpected assessment format")
    question = data.get("next_question")
    if not isinstance(question, dict) or not isinstance(question.get("prompt"), str):
        raise ValueError("No follow-up question for this example")
    prompt = question["prompt"].strip()
    if not prompt or not prompt.isprintable() or len(prompt) > 300:
        raise ValueError("Invalid prompt")
    return prompt


async def main():
    async with AsyncClient(headers={"User-Agent": "GPSR-MCP-Synthetic-Example/1.0"},
                           timeout=15, follow_redirects=False) as client:
        async with streamable_http_client(URL, http_client=client) as (reader, writer, _):
            async with ClientSession(reader, writer) as session:
                await session.initialize()
                tools = await session.list_tools()
                if TOOL not in {t.name for t in tools.tools}:
                    raise ValueError("Online precheck is unavailable")
                result = await session.call_tool(TOOL, SAMPLE)
                print("Preliminary check only. No approval or application.")
                print("Next question:", next_prompt(result))


if __name__ == "__main__":
    asyncio.run(asyncio.wait_for(main(), timeout=30))
