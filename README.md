# SecreDesk — Company Secretary Practice Suite (Demo)

Interactive **HTML, CSS, and JavaScript** demo designed for an Indian **Practicing Company Secretary (PCS)** office, with a clear separation between CS statutory work and CA firm accounting/audit/tax work.

## Modules
- **Dashboard:** Active entities, overdue ROC filings, upcoming meetings/audits, CA documents awaiting handover, compliance donut chart, and fee billing chart.
- **Clients Directory:** Companies & LLPs (`Pvt Ltd`, `Public Ltd`, `LLP`, `OPC`, `Section 8`), director DIN/DSC expiry tracking, assigned CA firm contact, and slide-over profile drawer.
- **Board & Meetings:** Board Meetings, AGMs, EGMs, Committee Meetings, SS-1/SS-2 notice dates, quorum, resolutions, minutes sign-off status, and printable summary.
- **ROC & Statutory Records:** MCA filings (`AOC-4`, `MGT-7`, `MGT-7A`, `MGT-14`, `Form 8`, `Form 11`), corporate actions (`PAS-3`, `INC-22`), statutory registers (`MGT-1`, `MBP-1`, `DIR-8`), and KYC/DSC renewals.
- **Secretarial Audit:** Exclusive PCS engagements — `MR-3`, `MGT-8`, `24A`, compliance due diligence, ICSI UDIN tracking, and open observations.
- **CA Financial Docs:** Handover checklist for CA-prepared documents (Balance Sheet & P&L, Audit Report, Net Worth Certificate, Valuation Report, Form 10B) required for ROC filings and board adoption.
- **Fee Billing:** Invoices, payment tracking, CSV exports for every module, and full JSON backup/restore via `localStorage`.

## Run Locally
Open `index.html` directly in any browser — no build step or dependencies required.

Or serve locally with Node.js:
```bash
npx serve .
```

## Notes
- All data in this demo is fictional sample data stored in your browser's `localStorage` (`secredesk_cs_demo_v2`).
- For production use, pair this UI with a backend database (e.g., PostgreSQL/Supabase), role-based auth, encrypted document storage, and automated due-date reminders.
