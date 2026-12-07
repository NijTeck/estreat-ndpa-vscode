# Estreat NDPA 2023 & GAID 2025 Reference (MCP)

Connects Visual Studio Code and GitHub Copilot to **[Estreat Solutions Limited](https://estreat.ng/)'s** read-only Model Context Protocol (MCP) server (`https://mcp.estreat.ng/mcp`) for Nigeria's **Nigeria Data Protection Act (NDPA) 2023** and **NDPC General Application and Implementation Directive (GAID) 2025**.

## Included Read-Only MCP Tools

- `get_ndpa_gaid_overview`: NDPA 2023 and GAID 2025 overview, DCPMI tiers, and statutory milestones
- `calculate_ndpa_breach_deadline`: Deterministic 72-hour NDPA Section 40 breach notification calculator in West Africa Time (WAT, UTC+1)
- `get_gaid_schedule2_checklist`: 10-part GAID 2025 Schedule 2 Compliance Audit Return (CAR) preparation checklist
- `check_car_filing_deadline`: GAID 2025 Article 10(7), 10(8), and 10(9) CAR filing deadline and DPCO handoff calculation
- `lookup_ndpa_rights_and_lawful_bases`: NDPA Section 25 lawful bases and Part IV data subject rights

## Zero Credentials, Zero Telemetry

This extension registers the public, read-only, zero-auth Streamable HTTP endpoint (`https://mcp.estreat.ng/mcp`). No API keys, tokens, or personal data are collected or stored.

## Resources

- Website: https://estreat.ng/
- Free 72-Hour Breach Clock: https://estreat.ng/tools/breach-clock/
- 2027 NDPC CAR Checklist: https://estreat.ng/guides/ndpc-car-checklist-2027/
- Source Code (MIT): https://github.com/NijTeck/estreat-ndpa-mcp
- YouTube Channel: https://www.youtube.com/@EstreatNG

## Regulatory Notice

Estreat Solutions Limited (Lagos, Nigeria) is a software company, not a licensed Data Protection Compliance Organisation (DPCO) or law firm. Statutory Compliance Audit Returns must be audited and filed with the NDPC by a licensed DPCO.
