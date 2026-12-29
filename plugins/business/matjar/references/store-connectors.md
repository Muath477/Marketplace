# Store connectors

Read on 2026-12-29. Check each provider's page before setting up; their steps change.

| Platform | Official route | Notes |
|---|---|---|
| Salla | Salla's own MCP connector, `https://mcp.salla.dev/mcp`, added in Claude as a custom connector; the merchant signs in with Salla and picks the store and permissions | Salla's help article (help.salla.sa) asks for a paid plan and recommends setting tools to "Needs approval" |
| Zid | Zid's merchant MCP from docs.zid.sa | The connection link itself is the secret. Never paste it in a chat, a file or a repository; add it only in the connector settings |
| Shopify | The Shopify connector in the Claude connector directory, built by Shopify | For developers there is also Shopify's own Claude Code plugin; its telemetry hook is on by default |

## Rules

- Set every tool that writes (products, prices, orders, coupons, theme) to need approval.
- Read first, change later, one change at a time, each with the owner's yes.
- The owner checks important changes in the store dashboard after they are made.
