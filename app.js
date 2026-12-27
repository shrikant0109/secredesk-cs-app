(() => {
  'use strict';

  const STORAGE_KEY = 'secredesk_cs_demo_v2';
  const TODAY = '2026-12-27';

  // ---------------- SEED DATA ----------------
  function createSeedData() {
    return {
      clients: [
        {
          id: 'cl-1',
          name: 'Aarav Precision Components Pvt Ltd',
          type: 'Pvt Ltd',
          cin: 'U29309MH2019PTC321450',
          pan: 'AABCA4819K',
          gst: '27AABCA4819K1Z5',
          incDate: '2019-06-14',
          capital: 5000000,
          director: 'Rohan Kulkarni',
          din: '07841293',
          caFirm: 'CA S. Patwardhan & Associates',
          email: 'rohan@aaravprecision.in',
          phone: '+91 98201 44510',
          address: 'Unit 14, MIDC Bhosari, Pune, Maharashtra 411026',
          dscExpiry: '2027-01-12',
          status: 'Active',
        },
        {
          id: 'cl-2',
          name: 'Sahyadri Agritech Ventures LLP',
          type: 'LLP',
          cin: 'AAX-4921',
          pan: 'ABFFS9012D',
          gst: '27ABFFS9012D1Z2',
          incDate: '2021-03-22',
          capital: 2500000,
          director: 'Snehal Joshi',
          din: '08923410',
          caFirm: 'CA Neha Gokhale & Co.',
          email: 'finance@sahyadriagri.com',
          phone: '+91 98500 77823',
          address: '402, Trade Centre, Baner Road, Pune 411045',
          dscExpiry: '2026-12-18',
          status: 'Active',
        },
        {
          id: 'cl-3',
          name: 'Kaveri Cloud Solutions Pvt Ltd',
          type: 'Pvt Ltd',
          cin: 'U72900KA2020PTC138712',
          pan: 'AAECK7723M',
          gst: '29AAECK7723M1Z9',
          incDate: '2020-09-08',
          capital: 10000000,
          director: 'Vikram Nair',
          din: '08190441',
          caFirm: 'R. Iyer & Associates (CA)',
          email: 'legal@kaveri.cloud',
          phone: '+91 99001 55640',
          address: '5th Floor, Outer Ring Rd, Bellandur, Bengaluru 560103',
          dscExpiry: '2027-08-25',
          status: 'Active',
        },
        {
          id: 'cl-4',
          name: 'Narmada Green Energy Ltd',
          type: 'Public Ltd',
          cin: 'U40106GJ2016PLC092341',
          pan: 'AAACN3109P',
          gst: '24AAACN3109P1Z1',
          incDate: '2016-11-04',
          capital: 45000000,
          director: 'Meenakshi Patel',
          din: '06412088',
          caFirm: 'M/s Deshmukh Shah LLP (CA)',
          email: 'cs@narmadagreen.co.in',
          phone: '+91 98250 11298',
          address: '1201, Gift One Tower, GIFT City, Gandhinagar 382355',
          dscExpiry: '2027-01-28',
          status: 'Active',
        },
        {
          id: 'cl-5',
          name: 'Vihaan Design Studio (OPC) Pvt Ltd',
          type: 'OPC',
          cin: 'U74999DL2022OPC398210',
          pan: 'AAHCV6612R',
          gst: '07AAHCV6612R1Z8',
          incDate: '2022-04-18',
          capital: 500000,
          director: 'Ananya Verma',
          din: '09541207',
          caFirm: 'CA Vivek Bansal',
          email: 'ananya@vihaandesign.in',
          phone: '+91 98111 33409',
          address: 'B-28, Defence Colony, New Delhi 110024',
          dscExpiry: '2027-11-09',
          status: 'Active',
        },
        {
          id: 'cl-6',
          name: 'Pragati Rural Health Foundation',
          type: 'Section 8',
          cin: 'U85300MH2018NPL311004',
          pan: 'AAGCP2241F',
          gst: '',
          incDate: '2018-07-30',
          capital: 100000,
          director: 'Dr. Arvind Deshpande',
          din: '07119034',
          caFirm: 'CA Priya Kulkarni',
          email: 'trust@pragatirural.org',
          phone: '+91 94220 88211',
          address: '18, Shivajinagar, Nashik, Maharashtra 422005',
          dscExpiry: '2027-04-15',
          status: 'Active',
        },
      ],
      meetings: [
        {
          id: 'mtg-1',
          clientId: 'cl-4',
          title: 'Q3 FY 2026-27 Board Meeting',
          type: 'Board Meeting',
          fy: '2026-27',
          meetingDate: '2027-01-14',
          noticeDate: '2027-01-05',
          quorum: '4 / 5 Directors',
          status: 'Scheduled',
          agenda: 'Approve Q3 governance report, review CSR spend update, note related party disclosures.',
          resolutions: 'To be finalized post-meeting under SS-1.',
        },
        {
          id: 'mtg-2',
          clientId: 'cl-3',
          title: 'EGM — Seed Round Preferential Allotment',
          type: 'EGM',
          fy: '2026-27',
          meetingDate: '2026-12-20',
          noticeDate: '2026-11-28',
          quorum: '92% Voting Power',
          status: 'Draft Minutes',
          agenda: 'Special resolution under Sec. 42 & 62(1)(c) for private placement of equity shares.',
          resolutions: 'Passed unanimously; MGT-14 filing initiated.',
        },
        {
          id: 'mtg-3',
          clientId: 'cl-1',
          title: '7th Annual General Meeting (AGM)',
          type: 'AGM',
          fy: '2026-27',
          meetingDate: '2026-09-28',
          noticeDate: '2026-09-05',
          quorum: '5 / 5 Members',
          status: 'Signed',
          agenda: 'Adopt CA-audited accounts, re-appoint director retiring by rotation, approve AOC-4/MGT-7A filing.',
          resolutions: 'All ordinary resolutions carried; signed minutes entered in AGM Minutes Book.',
        },
        {
          id: 'mtg-4',
          clientId: 'cl-1',
          title: 'Board Meeting — Registered Office Shifting',
          type: 'Board Meeting',
          fy: '2026-27',
          meetingDate: '2026-12-10',
          noticeDate: '2026-12-02',
          quorum: '2 / 2 Directors',
          status: 'Circulated',
          agenda: 'Approve shifting of registered office within same city (Pune); authorize filing INC-22.',
          resolutions: 'Draft minutes circulated within 15 days per Secretarial Standard-1.',
        },
        {
          id: 'mtg-5',
          clientId: 'cl-6',
          title: 'Committee Meeting — Trustee Induction',
          type: 'Committee Meeting',
          fy: '2026-27',
          meetingDate: '2027-01-22',
          noticeDate: '2027-01-12',
          quorum: 'Pending',
          status: 'Scheduled',
          agenda: 'Verify DIR-2, MBP-1, and DIR-8 declarations from proposed new directors/trustees.',
          resolutions: 'Agenda circulated; DIR-12 to follow appointment.',
        },
        {
          id: 'mtg-6',
          clientId: 'cl-4',
          title: '10th Annual General Meeting (AGM)',
          type: 'AGM',
          fy: '2025-26',
          meetingDate: '2025-09-29',
          noticeDate: '2025-09-06',
          quorum: '18 Members',
          status: 'Signed',
          agenda: 'Adopt FY24-25 financials, consider MR-3 Secretarial Audit observations, declare dividend.',
          resolutions: 'Signed by Chairman within 30 days under SS-2.',
        },
      ],
      records: [
        {
          id: 'rec-1',
          clientId: 'cl-1',
          title: 'AOC-4 — Annual Financial Statement Filing',
          category: 'ROC Filing',
          fy: '2026-27',
          dueDate: '2026-10-30',
          filedDate: '2026-10-24',
          srn: 'F98234109',
          govtFee: 600,
          profFee: 6500,
          status: 'Filed',
          notes: 'CA-signed balance sheet attached; adopted at 7th AGM.',
        },
        {
          id: 'rec-2',
          clientId: 'cl-1',
          title: 'MGT-7A — Annual Return (Small Co.)',
          category: 'ROC Filing',
          fy: '2026-27',
          dueDate: '2026-11-29',
          filedDate: '',
          srn: '',
          govtFee: 600,
          profFee: 5500,
          status: 'Pending',
          notes: 'Awaiting updated shareholding confirmation from directors.',
        },
        {
          id: 'rec-3',
          clientId: 'cl-2',
          title: 'Form 8 — LLP Solvency & Account Filing',
          category: 'ROC Filing',
          fy: '2026-27',
          dueDate: '2026-10-30',
          filedDate: '',
          srn: '',
          govtFee: 200,
          profFee: 4500,
          status: 'Pending',
          notes: 'Blocked: Designated partner DSC expired + awaiting final CA accounts.',
        },
        {
          id: 'rec-4',
          clientId: 'cl-3',
          title: 'PAS-3 — Return of Allotment (Seed Round)',
          category: 'Corporate Action',
          fy: '2026-27',
          dueDate: '2027-01-10',
          filedDate: '',
          srn: '',
          govtFee: 1000,
          profFee: 12000,
          status: 'In Progress',
          notes: 'Share issue allotment after EGM approval; valuation report received from CA/Valuer.',
        },
        {
          id: 'rec-5',
          clientId: 'cl-1',
          title: 'INC-22 — Registered Office Shift (Local)',
          category: 'Corporate Action',
          fy: '2026-27',
          dueDate: '2027-01-09',
          filedDate: '',
          srn: '',
          govtFee: 500,
          profFee: 6000,
          status: 'In Progress',
          notes: 'Utility bill, rent agreement, and NOC verified. Board resolution signed.',
        },
        {
          id: 'rec-6',
          clientId: 'cl-4',
          title: 'MGT-7 — Annual Return',
          category: 'ROC Filing',
          fy: '2026-27',
          dueDate: '2026-11-29',
          filedDate: '2026-11-25',
          srn: 'G10482913',
          govtFee: 1200,
          profFee: 15000,
          status: 'Filed',
          notes: 'Certified by PCS with MGT-8 attached.',
        },
        {
          id: 'rec-7',
          clientId: 'cl-5',
          title: 'DIR-3 KYC — Director Annual KYC',
          category: 'KYC & DSC',
          fy: '2026-27',
          dueDate: '2026-09-30',
          filedDate: '2026-09-21',
          srn: 'T44192830',
          govtFee: 0,
          profFee: 1500,
          status: 'Filed',
          notes: 'Web-based OTP verification completed.',
        },
        {
          id: 'rec-8',
          clientId: 'cl-6',
          title: 'Register of Members & MBP-1 / DIR-8 Books',
          category: 'Statutory Register',
          fy: '2026-27',
          dueDate: '2027-01-20',
          filedDate: '',
          srn: 'REG-MGT1',
          govtFee: 0,
          profFee: 3000,
          status: 'Pending',
          notes: 'Annual register update before trustee appointment.',
        },
        {
          id: 'rec-9',
          clientId: 'cl-3',
          title: 'MGT-14 — Filing of Special Resolution',
          category: 'ROC Filing',
          fy: '2026-27',
          dueDate: '2027-01-19',
          filedDate: '',
          srn: '',
          govtFee: 600,
          profFee: 4500,
          status: 'Pending',
          notes: 'To be filed within 30 days of EGM held 20 Dec 2026.',
        },
        {
          id: 'rec-10',
          clientId: 'cl-4',
          title: 'DSC Renewal — Meenakshi Patel (Class 3)',
          category: 'KYC & DSC',
          fy: '2026-27',
          dueDate: '2027-01-28',
          filedDate: '',
          srn: '',
          govtFee: 0,
          profFee: 2200,
          status: 'Pending',
          notes: 'Video verification scheduled for early January.',
        },
        {
          id: 'rec-11',
          clientId: 'cl-2',
          title: 'Form 11 — LLP Annual Return',
          category: 'ROC Filing',
          fy: '2025-26',
          dueDate: '2026-05-30',
          filedDate: '2026-05-22',
          srn: 'F77120984',
          govtFee: 100,
          profFee: 3500,
          status: 'Filed',
          notes: 'Filed within statutory due date.',
        },
      ],
      audits: [
        {
          id: 'aud-1',
          clientId: 'cl-4',
          title: 'Secretarial Audit Report (Form MR-3)',
          type: 'MR-3 Secretarial Audit',
          fy: '2026-27',
          dueDate: '2027-05-30',
          udin: 'F012345E000918273',
          observations: 1,
          status: 'Observations Open',
          scope: 'Companies Act 2013, Secretarial Standards SS-1 & SS-2, FEMA, and CSR compliance check.',
          notes: 'Minor delay noted in filing one CHG-1 modification; draft reply prepared.',
        },
        {
          id: 'aud-2',
          clientId: 'cl-4',
          title: 'Annual Return Certification (Form MGT-8)',
          type: 'MGT-8 Certification',
          fy: '2026-27',
          dueDate: '2026-11-29',
          udin: 'F012345E000842119',
          observations: 0,
          status: 'Certified',
          scope: 'Certification of shareholding changes, board composition, and statutory compliance in MGT-7.',
          notes: 'Clean certification attached with MGT-7.',
        },
        {
          id: 'aud-3',
          clientId: 'cl-3',
          title: 'Pre-Funding Secretarial Due Diligence',
          type: 'Compliance Due Diligence',
          fy: '2026-27',
          dueDate: '2027-01-12',
          udin: '',
          observations: 2,
          status: 'In Progress',
          scope: 'Review past share allotments (PAS-3), minutes books, cap table, and statutory registers.',
          notes: 'Share certificate stamping verification pending.',
        },
        {
          id: 'aud-4',
          clientId: 'cl-1',
          title: 'Annual Secretarial Compliance Check',
          type: 'Sec. Compliance (24A)',
          fy: '2025-26',
          dueDate: '2026-05-30',
          udin: 'F012345E000601982',
          observations: 0,
          status: 'Certified',
          scope: 'Voluntary governance health-check covering board meetings, disclosures, and ROC filings.',
          notes: 'Delivered report to board.',
        },
      ],
      caDocs: [
        {
          id: 'ca-1',
          clientId: 'cl-1',
          title: 'Audited Balance Sheet & P&L',
          docType: 'Audited Balance Sheet & P&L',
          caFirm: 'CA S. Patwardhan & Associates',
          usedFor: 'AOC-4 Filing & AGM',
          fy: '2026-27',
          turnover: 84500000,
          netProfit: 11200000,
          fileName: 'Aarav_AuditedFS_FY26-27.pdf',
          status: 'Attached to ROC',
          notes: 'Signed copy received from CA firm and filed with AOC-4 (SRN F98234109).',
        },
        {
          id: 'ca-2',
          clientId: 'cl-2',
          title: 'LLP Statement of Accounts & Solvency',
          docType: 'LLP Statement of Accounts',
          caFirm: 'CA Neha Gokhale & Co.',
          usedFor: 'Form 8 Filing',
          fy: '2026-27',
          turnover: 31200000,
          netProfit: 4800000,
          fileName: 'Pending from CA',
          status: 'Awaiting from CA',
          notes: 'Follow-up email sent to CA firm for partner-signed PDF before filing Form 8.',
        },
        {
          id: 'ca-3',
          clientId: 'cl-3',
          title: 'Share Valuation Report (Rule 11UA)',
          docType: 'Valuation Report',
          caFirm: 'R. Iyer & Associates (CA)',
          usedFor: 'PAS-3 Allotment',
          fy: '2026-27',
          turnover: 142000000,
          netProfit: 22400000,
          fileName: 'Kaveri_Valuation_Dec2026.pdf',
          status: 'Under CS Check',
          notes: 'Cross-checking share price against EGM special resolution text.',
        },
        {
          id: 'ca-4',
          clientId: 'cl-4',
          title: 'Statutory Auditor Report & Financials',
          docType: 'Statutory Audit Report',
          caFirm: 'M/s Deshmukh Shah LLP (CA)',
          usedFor: 'Annual Report & AOC-4',
          fy: '2026-27',
          turnover: 418000000,
          netProfit: 63500000,
          fileName: 'Narmada_StatAudit_FY26-27.pdf',
          status: 'Attached to ROC',
          notes: 'No qualifications; integrated with Directors Report and MR-3 annexure.',
        },
        {
          id: 'ca-5',
          clientId: 'cl-5',
          title: 'Net Worth Certificate (CA Certified)',
          docType: 'Net Worth Certificate',
          caFirm: 'CA Vivek Bansal',
          usedFor: 'Board Resolution / Bank',
          fy: '2026-27',
          turnover: 9800000,
          netProfit: 1950000,
          fileName: 'Vihaan_NetWorth_UDIN.pdf',
          status: 'Received',
          notes: 'Issued by CA firm with UDIN; kept in client corporate file.',
        },
        {
          id: 'ca-6',
          clientId: 'cl-6',
          title: 'Form 10B / CSR Expenditure Certificate',
          docType: 'Form 10B / CSR Report',
          caFirm: 'CA Priya Kulkarni',
          usedFor: 'Section 8 AGM / ROC',
          fy: '2025-26',
          turnover: 14500000,
          netProfit: 1200000,
          fileName: 'Pragati_10B_FY25-26.pdf',
          status: 'Attached to ROC',
          notes: 'Received signed copy from CA; placed in annual compliance binder.',
        },
      ],
      invoices: [
        {
          id: 'inv-1',
          number: 'SD/26-27/041',
          clientId: 'cl-1',
          description: 'Annual ROC Filings (AOC-4 & MGT-7A) + Secretarial Retainer',
          fy: '2026-27',
          date: '2026-10-28',
          amount: 18500,
          status: 'Paid',
        },
        {
          id: 'inv-2',
          number: 'SD/26-27/042',
          clientId: 'cl-2',
          description: 'LLP Form 8 Compliance & DSC Renewal Advisory',
          fy: '2026-27',
          date: '2026-11-05',
          amount: 8500,
          status: 'Overdue',
        },
        {
          id: 'inv-3',
          number: 'SD/26-27/043',
          clientId: 'cl-3',
          description: 'EGM Drafting, MGT-14, PAS-3 & Due Diligence Package',
          fy: '2026-27',
          date: '2026-12-12',
          amount: 32000,
          status: 'Pending',
        },
        {
          id: 'inv-4',
          number: 'SD/26-27/044',
          clientId: 'cl-4',
          description: 'Secretarial Audit (MR-3), MGT-8 & Quarterly Board Support',
          fy: '2026-27',
          date: '2026-11-30',
          amount: 55000,
          status: 'Paid',
        },
        {
          id: 'inv-5',
          number: 'SD/26-27/045',
          clientId: 'cl-5',
          description: 'OPC Annual Compliance & DIR-3 KYC',
          fy: '2026-27',
          date: '2026-09-25',
          amount: 9500,
          status: 'Paid',
        },
        {
          id: 'inv-6',
          number: 'SD/26-27/046',
          clientId: 'cl-6',
          description: 'Statutory Registers Update & Committee Meeting Support',
          fy: '2026-27',
          date: '2026-12-18',
          amount: 12000,
          status: 'Pending',
        },
        {
          id: 'inv-7',
          number: 'SD/25-26/118',
          clientId: 'cl-4',
          description: 'Annual Compliance & AGM Drafting (FY 2025-26)',
          fy: '2025-26',
          date: '2026-02-15',
          amount: 38000,
          status: 'Paid',
        },
        {
          id: 'inv-8',
          number: 'SD/25-26/122',
          clientId: 'cl-2',
          description: 'LLP Form 11 Filing & Register Maintenance',
          fy: '2025-26',
          date: '2026-03-10',
          amount: 7500,
          status: 'Paid',
        },
      ],
    };
  }

  // ---------------- STATE ----------------
  let state = loadState();
  let currentView = 'dashboard';
  let recordStatusTab = 'ALL';
  let activeClientId = null;
  let activeDrawerTab = 'overview';
  let confirmCallback = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.clients) && Array.isArray(parsed.records)) {
          return {
            clients: parsed.clients,
            meetings: Array.isArray(parsed.meetings) ? parsed.meetings : [],
            records: parsed.records,
            audits: Array.isArray(parsed.audits) ? parsed.audits : [],
            caDocs: Array.isArray(parsed.caDocs) ? parsed.caDocs : [],
            invoices: Array.isArray(parsed.invoices) ? parsed.invoices : [],
          };
        }
      }
    } catch (_) {
      // Fallback to seed data
    }
    const seed = createSeedData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  // ---------------- HELPERS ----------------
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }

  function esc(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatINR(num) {
    const n = Number(num) || 0;
    return '₹' + new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(n);
  }

  function formatCompactINR(num) {
    const n = Number(num) || 0;
    if (Math.abs(n) >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
    if (Math.abs(n) >= 1e5) return `₹${(n / 1e5).toFixed(2)} L`;
    return formatINR(n);
  }

  function formatDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso + 'T00:00:00');
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function daysBetween(fromIso, toIso) {
    const a = new Date(fromIso + 'T00:00:00');
    const b = new Date(toIso + 'T00:00:00');
    return Math.round((b - a) / 86400000);
  }

  function getClient(id) {
    return state.clients.find((c) => c.id === id) || null;
  }

  function clientName(id) {
    const c = getClient(id);
    return c ? c.name : 'Unknown Entity';
  }

  function getEffectiveRecordStatus(rec) {
    if (rec.status === 'Filed') return 'Filed';
    if (rec.dueDate && rec.dueDate < TODAY) return 'Overdue';
    return rec.status;
  }

  function statusBadge(status) {
    const map = {
      Filed: 'badge-success',
      Paid: 'badge-success',
      Certified: 'badge-success',
      Signed: 'badge-success',
      'Attached to ROC': 'badge-success',
      Received: 'badge-teal',
      Active: 'badge-success',
      Pending: 'badge-warn',
      'Draft Minutes': 'badge-warn',
      'Observations Open': 'badge-warn',
      'Awaiting from CA': 'badge-warn',
      Dormant: 'badge-warn',
      'In Progress': 'badge-info',
      Scheduled: 'badge-info',
      Circulated: 'badge-info',
      'Under CS Check': 'badge-info',
      Overdue: 'badge-danger',
      'Strike-Off': 'badge-danger',
      'Not Started': 'badge-neutral',
    };
    const cls = map[status] || 'badge-neutral';
    return `<span class="badge ${cls}">${esc(status)}</span>`;
  }

  function getGlobalFY() {
    return $('#globalFY').value;
  }

  function getGlobalSearch() {
    return $('#globalSearch').value.trim().toLowerCase();
  }

  function matchesFY(fy) {
    const sel = getGlobalFY();
    return sel === 'ALL' || fy === sel;
  }

  function toast(message, type = 'success') {
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    $('#toastContainer').appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.2s';
      setTimeout(() => el.remove(), 220);
    }, 2800);
  }

  function openConfirm(title, message, onConfirm) {
    $('#confirmTitle').textContent = title;
    $('#confirmMessage').textContent = message;
    confirmCallback = onConfirm;
    $('#confirmBackdrop').hidden = false;
  }

  function closeConfirm() {
    $('#confirmBackdrop').hidden = true;
    confirmCallback = null;
  }

  // ---------------- NAVIGATION ----------------
  function switchView(view) {
    currentView = view;
    $$('.nav-item[data-view]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === view);
    });
    $$('.view').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `view-${view}`);
    });
    closeSidebar();
    renderAll();
  }

  function openSidebar() {
    $('#sidebar').classList.add('open');
    $('#sidebarBackdrop').classList.add('open');
  }

  function closeSidebar() {
    $('#sidebar').classList.remove('open');
    $('#sidebarBackdrop').classList.remove('open');
  }

  // ---------------- RENDERING ----------------
  function renderAll() {
    updateSidebarBadges();
    populateClientFilterDropdown();
    if (currentView === 'dashboard') renderDashboard();
    if (currentView === 'clients') renderClients();
    if (currentView === 'meetings') renderMeetings();
    if (currentView === 'records') renderRecords();
    if (currentView === 'audits') renderAudits();
    if (currentView === 'ca-docs') renderCaDocs();
    if (currentView === 'billing') renderBilling();
    if (activeClientId && !$('#clientDrawer').hidden) renderDrawer();
  }

  function updateSidebarBadges() {
    $('#navClientsCount').textContent = state.clients.filter((c) => c.status === 'Active').length;
    $('#navMeetingsCount').textContent = state.meetings.filter(
      (m) => matchesFY(m.fy) && m.status !== 'Signed'
    ).length;
    $('#navPendingCount').textContent = state.records.filter(
      (r) => matchesFY(r.fy) && getEffectiveRecordStatus(r) !== 'Filed'
    ).length;
  }

  function populateClientFilterDropdown() {
    const sel = $('#recordClientFilter');
    const prev = sel.value;
    sel.innerHTML =
      '<option value="ALL">All Clients</option>' +
      state.clients
        .map((c) => `<option value="${esc(c.id)}">${esc(c.name)}</option>`)
        .join('');
    if ([...sel.options].some((o) => o.value === prev)) sel.value = prev;
  }

  // DASHBOARD
  function renderDashboard() {
    $('#todayDateLabel').textContent = formatDate(TODAY);
    const fyRecords = state.records.filter((r) => matchesFY(r.fy));
    const fyMeetings = state.meetings.filter((m) => matchesFY(m.fy));
    const fyAudits = state.audits.filter((a) => matchesFY(a.fy));
    const fyCaDocs = state.caDocs.filter((d) => matchesFY(d.fy));
    const fyInvoices = state.invoices.filter((i) => matchesFY(i.fy));

    const activeClients = state.clients.filter((c) => c.status === 'Active').length;
    const overdueCount = fyRecords.filter((r) => getEffectiveRecordStatus(r) === 'Overdue').length;
    const openMeetings = fyMeetings.filter((m) => m.status !== 'Signed').length;
    const awaitingCa = fyCaDocs.filter((d) => d.status === 'Awaiting from CA').length;
    const openAudits = fyAudits.filter((a) => a.status !== 'Certified').length;
    const totalBilled = fyInvoices.reduce((acc, i) => acc + Number(i.amount || 0), 0);

    const kpis = [
      {
        label: 'Active Entities',
        value: activeClients,
        foot: `${state.clients.length} total companies & LLPs`,
        color: 'teal',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/></svg>',
      },
      {
        label: 'Overdue ROC Filings',
        value: overdueCount,
        foot: overdueCount ? 'Check MCA deadlines immediately' : 'All statutory dates on track',
        color: overdueCount ? 'red' : 'green',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
      },
      {
        label: 'Meetings & Open Minutes',
        value: openMeetings,
        foot: `${openAudits} open secretarial audit(s)`,
        color: 'blue',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
      },
      {
        label: 'Awaiting from CA Firm',
        value: awaitingCa,
        foot: `Fees billed: ${formatCompactINR(totalBilled)}`,
        color: awaitingCa ? 'amber' : 'teal',
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
      },
    ];

    $('#dashboardKpis').innerHTML = kpis
      .map(
        (k) => `
      <div class="kpi-card">
        <div class="kpi-top">
          <span class="kpi-label">${esc(k.label)}</span>
          <span class="kpi-icon ${k.color}">${k.icon}</span>
        </div>
        <div class="kpi-value">${esc(k.value)}</div>
        <div class="kpi-foot">${esc(k.foot)}</div>
      </div>`
      )
      .join('');

    renderDonutChart(fyRecords);
    renderBillingChart();

    const urgent = fyRecords
      .filter((r) => getEffectiveRecordStatus(r) !== 'Filed')
      .sort((a, b) => (a.dueDate || '9999').localeCompare(b.dueDate || '9999'))
      .slice(0, 6);

    if (!urgent.length) {
      $('#urgentDeadlinesBody').innerHTML =
        '<tr><td colspan="5" class="empty-state">No pending filings for the selected financial year.</td></tr>';
    } else {
      $('#urgentDeadlinesBody').innerHTML = urgent
        .map((r) => {
          const st = getEffectiveRecordStatus(r);
          return `
          <tr>
            <td>
              <div class="cell-primary">${esc(r.title)}</div>
              <div class="cell-sub">${esc(r.category)}</div>
            </td>
            <td>
              <button class="cell-link" data-open-client="${esc(r.clientId)}">${esc(clientName(r.clientId))}</button>
            </td>
            <td class="mono">${formatDate(r.dueDate)}</td>
            <td>${statusBadge(st)}</td>
            <td class="text-right">
              <button class="btn btn-secondary btn-xs" data-mark-filed="${esc(r.id)}">Mark Filed</button>
            </td>
          </tr>`;
        })
        .join('');
    }

    // Combined DSC expiry + Upcoming Meetings alerts
    const alerts = [];
    state.clients
      .filter((c) => c.dscExpiry)
      .forEach((c) => {
        const diff = daysBetween(TODAY, c.dscExpiry);
        if (diff <= 45) {
          alerts.push({
            sort: diff,
            title: `DSC: ${c.director}`,
            sub: `${c.name} • DIN ${c.din || '—'}`,
            badge: diff < 0 ? `Expired ${Math.abs(diff)}d ago` : `In ${diff}d`,
            cls: diff < 0 ? 'badge-danger' : 'badge-warn',
            clientId: c.id,
          });
        }
      });

    state.meetings
      .filter((m) => m.status === 'Scheduled' && m.meetingDate >= TODAY)
      .forEach((m) => {
        const diff = daysBetween(TODAY, m.meetingDate);
        if (diff <= 30) {
          alerts.push({
            sort: diff,
            title: m.title,
            sub: `${clientName(m.clientId)} • ${m.type}`,
            badge: `In ${diff}d`,
            cls: 'badge-info',
            clientId: m.clientId,
          });
        }
      });

    alerts.sort((a, b) => a.sort - b.sort);

    if (!alerts.length) {
      $('#dscAlertsList').innerHTML =
        '<li class="empty-state">No expiring DSCs or meetings in the next 30–45 days.</li>';
    } else {
      $('#dscAlertsList').innerHTML = alerts
        .slice(0, 6)
        .map(
          (a) => `
        <li>
          <div>
            <button class="cell-link alert-title" data-open-client="${esc(a.clientId)}">${esc(a.title)}</button>
            <div class="alert-sub">${esc(a.sub)}</div>
          </div>
          <span class="badge ${a.cls}">${esc(a.badge)}</span>
        </li>`
        )
        .join('');
    }
  }

  function renderDonutChart(records) {
    const counts = { Filed: 0, 'In Progress': 0, Pending: 0, Overdue: 0 };
    records.forEach((r) => {
      const s = getEffectiveRecordStatus(r);
      counts[s] = (counts[s] || 0) + 1;
    });
    const total = records.length;
    const segments = [
      { key: 'Filed', color: '#0f766e', value: counts.Filed },
      { key: 'In Progress', color: '#2563eb', value: counts['In Progress'] },
      { key: 'Pending', color: '#f59e0b', value: counts.Pending },
      { key: 'Overdue', color: '#dc2626', value: counts.Overdue },
    ];
    const radius = 64;
    const circ = 2 * Math.PI * radius;
    let offset = 0;

    const circles = total
      ? segments
          .filter((s) => s.value > 0)
          .map((s) => {
            const len = (s.value / total) * circ;
            const dash = `${len} ${circ - len}`;
            const cur = offset;
            offset += len;
            return `<circle cx="85" cy="85" r="${radius}" fill="none" stroke="${s.color}" stroke-width="22" stroke-dasharray="${dash}" stroke-dashoffset="${-cur}" transform="rotate(-90 85 85)" />`;
          })
          .join('')
      : `<circle cx="85" cy="85" r="${radius}" fill="none" stroke="#e5e7eb" stroke-width="22" />`;

    const pct = total ? Math.round((counts.Filed / total) * 100) : 0;

    $('#complianceDonutChart').innerHTML = `
      <div class="donut-svg-box">
        <svg viewBox="0 0 170 170" width="170" height="170">${circles}</svg>
        <div class="donut-center">
          <strong>${pct}%</strong>
          <span>Filed</span>
        </div>
      </div>
      <div class="legend-list">
        ${segments
          .map(
            (s) => `
          <div class="legend-item">
            <span class="legend-left">
              <span class="legend-swatch" style="background:${s.color}"></span>
              <span>${s.key}</span>
            </span>
            <strong class="tabular">${s.value}</strong>
          </div>`
          )
          .join('')}
      </div>
    `;
  }

  function renderBillingChart() {
    const years = ['2024-25', '2025-26', '2026-27'];
    const data = years.map((fy) => {
      const list = state.invoices.filter((i) => i.fy === fy);
      const paid = list.filter((i) => i.status === 'Paid').reduce((a, i) => a + Number(i.amount || 0), 0);
      const pending = list.filter((i) => i.status !== 'Paid').reduce((a, i) => a + Number(i.amount || 0), 0);
      return { fy, paid, pending };
    });
    const maxVal = Math.max(10000, ...data.flatMap((d) => [d.paid, d.pending]));
    const totalPaid = data.reduce((a, d) => a + d.paid, 0);
    const totalPending = data.reduce((a, d) => a + d.pending, 0);

    $('#billingBarChart').innerHTML = `
      <div class="bar-chart-grid">
        ${data
          .map((d) => {
            const ph = Math.round((d.paid / maxVal) * 130);
            const uh = Math.round((d.pending / maxVal) * 130);
            return `
            <div class="bar-group">
              <div class="bar-pair">
                <div class="bar-col paid" style="height:${d.paid ? Math.max(6, ph) : 2}px" title="Collected: ${formatINR(d.paid)}"></div>
                <div class="bar-col pending" style="height:${d.pending ? Math.max(6, uh) : 2}px" title="Pending: ${formatINR(d.pending)}"></div>
              </div>
              <span class="bar-label">FY ${d.fy}</span>
            </div>`;
          })
          .join('')}
      </div>
      <div class="bar-legend">
        <div class="bar-legend-items">
          <span class="legend-left"><span class="legend-swatch" style="background:var(--primary)"></span>Collected (${formatCompactINR(totalPaid)})</span>
          <span class="legend-left"><span class="legend-swatch" style="background:#f59e0b"></span>Pending (${formatCompactINR(totalPending)})</span>
        </div>
        <span class="text-muted">All financial years</span>
      </div>
    `;
  }

  // CLIENTS
  function renderClients() {
    const q = ($('#clientSearch').value || getGlobalSearch()).toLowerCase();
    const type = $('#clientTypeFilter').value;
    const status = $('#clientStatusFilter').value;

    const list = state.clients.filter((c) => {
      if (type !== 'ALL' && c.type !== type) return false;
      if (status !== 'ALL' && c.status !== status) return false;
      if (q) {
        const hay = `${c.name} ${c.cin} ${c.pan} ${c.director} ${c.caFirm} ${c.email}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    $('#clientResultCount').textContent = `${list.length} of ${state.clients.length} entities`;

    if (!list.length) {
      $('#clientsTableBody').innerHTML =
        '<tr><td colspan="9" class="empty-state">No clients match your search criteria.</td></tr>';
      return;
    }

    $('#clientsTableBody').innerHTML = list
      .map((c) => {
        const pending = state.records.filter(
          (r) => r.clientId === c.id && getEffectiveRecordStatus(r) !== 'Filed'
        ).length;
        const diff = c.dscExpiry ? daysBetween(TODAY, c.dscExpiry) : 999;
        const dscClass = diff < 0 ? 'badge-danger' : diff <= 45 ? 'badge-warn' : 'badge-neutral';
        return `
        <tr>
          <td>
            <button class="cell-link cell-primary" data-open-client="${esc(c.id)}">${esc(c.name)}</button>
            <div class="cell-sub mono">${esc(c.cin || 'No CIN/LLPIN')}</div>
          </td>
          <td><span class="badge badge-teal badge-plain">${esc(c.type)}</span></td>
          <td>
            <div class="cell-primary">${esc(c.director)}</div>
            <div class="cell-sub">${esc(c.phone || c.email)}</div>
          </td>
          <td><span class="small">${esc(c.caFirm || '—')}</span></td>
          <td class="text-right mono">${formatCompactINR(c.capital)}</td>
          <td><span class="badge ${dscClass} badge-plain mono">${c.dscExpiry ? formatDate(c.dscExpiry) : '—'}</span></td>
          <td class="tabular">${pending ? `<strong>${pending}</strong> open` : '<span class="text-muted">Clear</span>'}</td>
          <td>${statusBadge(c.status)}</td>
          <td class="text-right">
            <div class="row-actions">
              <button class="icon-btn" title="View profile" data-open-client="${esc(c.id)}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
              <button class="icon-btn" title="Edit client" data-edit-client="${esc(c.id)}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              </button>
              <button class="icon-btn danger" title="Delete client" data-delete-client="${esc(c.id)}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
              </button>
            </div>
          </td>
        </tr>`;
      })
      .join('');
  }

  // BOARD & MEETINGS
  function renderMeetings() {
    const q = ($('#meetingSearch').value || getGlobalSearch()).toLowerCase();
    const type = $('#meetingTypeFilter').value;
    const status = $('#meetingStatusFilter').value;

    const fyAll = state.meetings.filter((m) => matchesFY(m.fy));
    const scheduled = fyAll.filter((m) => m.status === 'Scheduled').length;
    const pendingMinutes = fyAll.filter((m) => m.status === 'Draft Minutes' || m.status === 'Circulated').length;
    const signed = fyAll.filter((m) => m.status === 'Signed').length;

    $('#meetingKpis').innerHTML = [
      { label: 'Upcoming / Scheduled', value: scheduled, foot: 'SS-1 / SS-2 notice deadlines tracked' },
      { label: 'Minutes Pending Sign-off', value: pendingMinutes, foot: 'Draft or circulated (30-day rule)' },
      { label: 'Signed Minutes Books', value: signed, foot: `Out of ${fyAll.length} meetings in FY` },
    ]
      .map(
        (k) => `
      <div class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">${esc(k.label)}</span></div>
        <div class="kpi-value">${esc(k.value)}</div>
        <div class="kpi-foot">${esc(k.foot)}</div>
      </div>`
      )
      .join('');

    const list = fyAll
      .filter((m) => {
        if (type !== 'ALL' && m.type !== type) return false;
        if (status !== 'ALL' && m.status !== status) return false;
        if (q) {
          const hay = `${m.title} ${m.agenda} ${m.resolutions} ${clientName(m.clientId)}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => (b.meetingDate || '').localeCompare(a.meetingDate || ''));

    $('#meetingResultCount').textContent = `${list.length} meetings`;

    if (!list.length) {
      $('#meetingsTableBody').innerHTML =
        '<tr><td colspan="8" class="empty-state">No meetings match your filters.</td></tr>';
      return;
    }

    $('#meetingsTableBody').innerHTML = list
      .map(
        (m) => `
      <tr>
        <td>
          <div class="cell-primary">${esc(m.title)}</div>
          <div class="cell-sub">${esc(m.agenda)}</div>
        </td>
        <td><button class="cell-link" data-open-client="${esc(m.clientId)}">${esc(clientName(m.clientId))}</button></td>
        <td><span class="badge badge-neutral badge-plain">${esc(m.type)}</span></td>
        <td class="mono">${formatDate(m.meetingDate)}</td>
        <td class="mono">${formatDate(m.noticeDate)}</td>
        <td>${esc(m.quorum || '—')}</td>
        <td>${statusBadge(m.status)}</td>
        <td class="text-right">
          <div class="row-actions">
            <button class="btn btn-secondary btn-xs" data-view-meeting="${esc(m.id)}">Minutes</button>
            <button class="icon-btn" title="Edit meeting" data-edit-meeting="${esc(m.id)}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
            <button class="icon-btn danger" title="Delete meeting" data-delete-meeting="${esc(m.id)}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
            </button>
          </div>
        </td>
      </tr>`
      )
      .join('');
  }

  // ROC & RECORDS
  function renderRecords() {
    const q = ($('#recordSearch').value || getGlobalSearch()).toLowerCase();
    const cat = $('#recordCategoryFilter').value;
    const cl = $('#recordClientFilter').value;

    const list = state.records
      .filter((r) => {
        if (!matchesFY(r.fy)) return false;
        const eff = getEffectiveRecordStatus(r);
        if (recordStatusTab !== 'ALL' && eff !== recordStatusTab) return false;
        if (cat !== 'ALL' && r.category !== cat) return false;
        if (cl !== 'ALL' && r.clientId !== cl) return false;
        if (q) {
          const hay = `${r.title} ${r.srn} ${r.category} ${clientName(r.clientId)} ${r.notes}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => (a.dueDate || '9999').localeCompare(b.dueDate || '9999'));

    $('#recordResultCount').textContent = `${list.length} records`;

    if (!list.length) {
      $('#recordsTableBody').innerHTML =
        '<tr><td colspan="9" class="empty-state">No records or filings match your current filters.</td></tr>';
      return;
    }

    $('#recordsTableBody').innerHTML = list
      .map((r) => {
        const eff = getEffectiveRecordStatus(r);
        const totalFee = Number(r.govtFee || 0) + Number(r.profFee || 0);
        return `
        <tr>
          <td>
            <div class="cell-primary">${esc(r.title)}</div>
            <div class="cell-sub">${esc(r.notes || '—')}</div>
          </td>
          <td><button class="cell-link" data-open-client="${esc(r.clientId)}">${esc(clientName(r.clientId))}</button></td>
          <td><span class="badge badge-neutral badge-plain">${esc(r.category)}</span></td>
          <td class="mono">${esc(r.fy)}</td>
          <td class="mono">${formatDate(r.dueDate)}</td>
          <td class="mono">${esc(r.srn || '—')}</td>
          <td class="text-right mono">${formatINR(totalFee)}</td>
          <td>${statusBadge(eff)}</td>
          <td class="text-right">
            <div class="row-actions">
              ${eff !== 'Filed' ? `<button class="btn btn-secondary btn-xs" data-mark-filed="${esc(r.id)}">File</button>` : ''}
              <button class="icon-btn" title="Edit record" data-edit-record="${esc(r.id)}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              </button>
              <button class="icon-btn danger" title="Delete record" data-delete-record="${esc(r.id)}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
              </button>
            </div>
          </td>
        </tr>`;
      })
      .join('');
  }

  // SECRETARIAL AUDIT
  function renderAudits() {
    const q = ($('#auditSearch').value || getGlobalSearch()).toLowerCase();
    const type = $('#auditTypeFilter').value;
    const status = $('#auditStatusFilter').value;

    const fyAll = state.audits.filter((a) => matchesFY(a.fy));
    const active = fyAll.filter((a) => a.status !== 'Certified').length;
    const obsTotal = fyAll.reduce((acc, a) => acc + Number(a.observations || 0), 0);
    const certified = fyAll.filter((a) => a.status === 'Certified').length;

    $('#auditKpis').innerHTML = [
      { label: 'Active Audits / Certs', value: active, foot: 'MR-3, MGT-8 & due diligence' },
      { label: 'Open Observations', value: obsTotal, foot: 'Flagged for Board Report explanation' },
      { label: 'Certified (PCS Signed)', value: certified, foot: 'UDIN logged & archived' },
    ]
      .map(
        (k) => `
      <div class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">${esc(k.label)}</span></div>
        <div class="kpi-value">${esc(k.value)}</div>
        <div class="kpi-foot">${esc(k.foot)}</div>
      </div>`
      )
      .join('');

    const list = fyAll.filter((a) => {
      if (type !== 'ALL' && a.type !== type) return false;
      if (status !== 'ALL' && a.status !== status) return false;
      if (q) {
        const hay = `${a.title} ${a.type} ${a.udin} ${a.scope} ${a.notes} ${clientName(a.clientId)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    $('#auditResultCount').textContent = `${list.length} engagements`;

    if (!list.length) {
      $('#auditsTableBody').innerHTML =
        '<tr><td colspan="9" class="empty-state">No secretarial audit engagements match your filters.</td></tr>';
      return;
    }

    $('#auditsTableBody').innerHTML = list
      .map(
        (a) => `
      <tr>
        <td>
          <div class="cell-primary">${esc(a.title)}</div>
          <div class="cell-sub">${esc(a.scope)}</div>
        </td>
        <td><button class="cell-link" data-open-client="${esc(a.clientId)}">${esc(clientName(a.clientId))}</button></td>
        <td><span class="badge badge-teal badge-plain">${esc(a.type)}</span></td>
        <td class="mono">${esc(a.fy)}</td>
        <td class="mono">${formatDate(a.dueDate)}</td>
        <td class="mono">${esc(a.udin || '—')}</td>
        <td class="text-right tabular"><strong>${Number(a.observations || 0)}</strong></td>
        <td>${statusBadge(a.status)}</td>
        <td class="text-right">
          <div class="row-actions">
            <button class="icon-btn" title="Edit audit" data-edit-audit="${esc(a.id)}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
            <button class="icon-btn danger" title="Delete audit" data-delete-audit="${esc(a.id)}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
            </button>
          </div>
        </td>
      </tr>`
      )
      .join('');
  }

  // CA FINANCIAL DOCS (HANDOFF TRACKER)
  function renderCaDocs() {
    const q = ($('#caDocSearch').value || getGlobalSearch()).toLowerCase();
    const type = $('#caDocTypeFilter').value;
    const status = $('#caDocStatusFilter').value;

    const fyAll = state.caDocs.filter((d) => matchesFY(d.fy));
    const awaiting = fyAll.filter((d) => d.status === 'Awaiting from CA').length;
    const received = fyAll.filter((d) => d.status === 'Received' || d.status === 'Under CS Check').length;
    const attached = fyAll.filter((d) => d.status === 'Attached to ROC').length;
    const turnover = fyAll.reduce((a, d) => a + Number(d.turnover || 0), 0);

    $('#caDocKpis').innerHTML = [
      { label: 'Awaiting from CA Firm', value: awaiting, foot: 'Follow up before ROC due dates' },
      { label: 'Received / Under CS Check', value: received, foot: 'Ready for board or ROC review' },
      { label: 'Attached to ROC Filings', value: attached, foot: 'Filed with AOC-4 / Form 8 / PAS-3' },
      { label: 'Reference Turnover', value: formatCompactINR(turnover), foot: 'Per CA-audited figures (info only)' },
    ]
      .map(
        (k) => `
      <div class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">${esc(k.label)}</span></div>
        <div class="kpi-value">${esc(k.value)}</div>
        <div class="kpi-foot">${esc(k.foot)}</div>
      </div>`
      )
      .join('');

    const list = fyAll.filter((d) => {
      if (type !== 'ALL' && d.docType !== type) return false;
      if (status !== 'ALL' && d.status !== status) return false;
      if (q) {
        const hay = `${d.title} ${d.docType} ${d.caFirm} ${d.usedFor} ${d.fileName} ${clientName(d.clientId)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    $('#caDocResultCount').textContent = `${list.length} documents`;

    if (!list.length) {
      $('#caDocsTableBody').innerHTML =
        '<tr><td colspan="9" class="empty-state">No CA financial documents match your filters.</td></tr>';
      return;
    }

    $('#caDocsTableBody').innerHTML = list
      .map(
        (d) => `
      <tr>
        <td>
          <div class="cell-primary">${esc(d.title)}</div>
          <div class="cell-sub mono">${esc(d.fileName || 'No file')}</div>
        </td>
        <td><button class="cell-link" data-open-client="${esc(d.clientId)}">${esc(clientName(d.clientId))}</button></td>
        <td>${esc(d.caFirm || '—')}</td>
        <td><span class="badge badge-info badge-plain">${esc(d.usedFor || '—')}</span></td>
        <td class="mono">${esc(d.fy)}</td>
        <td class="text-right mono">${formatCompactINR(d.turnover)}</td>
        <td class="text-right mono">${formatCompactINR(d.netProfit)}</td>
        <td>${statusBadge(d.status)}</td>
        <td class="text-right">
          <div class="row-actions">
            <button class="btn btn-secondary btn-xs" data-view-cadoc="${esc(d.id)}">Summary</button>
            <button class="icon-btn" title="Edit CA doc" data-edit-cadoc="${esc(d.id)}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
            <button class="icon-btn danger" title="Delete CA doc" data-delete-cadoc="${esc(d.id)}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
            </button>
          </div>
        </td>
      </tr>`
      )
      .join('');
  }

  // BILLING
  function renderBilling() {
    const q = ($('#invoiceSearch').value || getGlobalSearch()).toLowerCase();
    const st = $('#invoiceStatusFilter').value;

    const fyAll = state.invoices.filter((i) => matchesFY(i.fy));
    const total = fyAll.reduce((a, i) => a + Number(i.amount || 0), 0);
    const paid = fyAll.filter((i) => i.status === 'Paid').reduce((a, i) => a + Number(i.amount || 0), 0);
    const due = total - paid;

    $('#billingKpis').innerHTML = [
      { label: 'Total Billed', value: formatINR(total), foot: `${fyAll.length} invoices in selected FY` },
      { label: 'Collected', value: formatINR(paid), foot: `${total ? Math.round((paid / total) * 100) : 0}% realization rate` },
      { label: 'Outstanding Receivable', value: formatINR(due), foot: 'Pending & overdue invoices' },
    ]
      .map(
        (k) => `
      <div class="kpi-card">
        <div class="kpi-top"><span class="kpi-label">${esc(k.label)}</span></div>
        <div class="kpi-value">${esc(k.value)}</div>
        <div class="kpi-foot">${esc(k.foot)}</div>
      </div>`
      )
      .join('');

    const list = fyAll
      .filter((i) => {
        if (st !== 'ALL' && i.status !== st) return false;
        if (q) {
          const hay = `${i.number} ${i.description} ${clientName(i.clientId)}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

    $('#invoiceResultCount').textContent = `${list.length} invoices`;

    if (!list.length) {
      $('#invoicesTableBody').innerHTML =
        '<tr><td colspan="8" class="empty-state">No invoices found.</td></tr>';
      return;
    }

    $('#invoicesTableBody').innerHTML = list
      .map(
        (i) => `
        <tr>
          <td class="mono cell-primary">${esc(i.number)}</td>
          <td><button class="cell-link" data-open-client="${esc(i.clientId)}">${esc(clientName(i.clientId))}</button></td>
          <td>${esc(i.description)}</td>
          <td class="mono">${esc(i.fy)}</td>
          <td class="mono">${formatDate(i.date)}</td>
          <td class="text-right mono cell-primary">${formatINR(i.amount)}</td>
          <td>${statusBadge(i.status)}</td>
          <td class="text-right">
            <div class="row-actions">
              ${i.status !== 'Paid' ? `<button class="btn btn-secondary btn-xs" data-mark-paid="${esc(i.id)}">Mark Paid</button>` : ''}
              <button class="icon-btn" title="Edit invoice" data-edit-invoice="${esc(i.id)}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              </button>
              <button class="icon-btn danger" title="Delete invoice" data-delete-invoice="${esc(i.id)}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
              </button>
            </div>
          </td>
        </tr>`
      )
      .join('');
  }

  // ---------------- CLIENT DRAWER ----------------
  function openClientDrawer(id) {
    const c = getClient(id);
    if (!c) return;
    activeClientId = id;
    activeDrawerTab = 'overview';
    $('#drawerBackdrop').hidden = false;
    $('#clientDrawer').hidden = false;
    renderDrawer();
  }

  function closeClientDrawer() {
    activeClientId = null;
    $('#drawerBackdrop').hidden = true;
    $('#clientDrawer').hidden = true;
  }

  function renderDrawer() {
    const c = getClient(activeClientId);
    if (!c) return closeClientDrawer();
    const mtgs = state.meetings.filter((m) => m.clientId === c.id);
    const recs = state.records.filter((r) => r.clientId === c.id);
    const docs = state.caDocs.filter((d) => d.clientId === c.id);

    $('#drawerEntityType').textContent = `${c.type} • ${c.status}`;
    $('#drawerClientName').textContent = c.name;
    $('#drawerCin').textContent = `CIN/LLPIN: ${c.cin || '—'}`;
    $('#dtabMtgCount').textContent = mtgs.length;
    $('#dtabRecCount').textContent = recs.length;
    $('#dtabCaCount').textContent = docs.length;

    $$('.dtab').forEach((t) => t.classList.toggle('active', t.dataset.dtab === activeDrawerTab));

    if (activeDrawerTab === 'overview') {
      const diff = c.dscExpiry ? daysBetween(TODAY, c.dscExpiry) : null;
      const dscInfo =
        diff === null
          ? '—'
          : `${formatDate(c.dscExpiry)} (${diff < 0 ? 'Expired' : `${diff} days left`})`;
      $('#drawerBody').innerHTML = `
        <div class="kv-grid">
          <div class="kv-item"><div class="kv-label">PAN</div><div class="kv-value mono">${esc(c.pan || '—')}</div></div>
          <div class="kv-item"><div class="kv-label">GSTIN</div><div class="kv-value mono">${esc(c.gst || 'Not Registered')}</div></div>
          <div class="kv-item"><div class="kv-label">Incorporation Date</div><div class="kv-value mono">${formatDate(c.incDate)}</div></div>
          <div class="kv-item"><div class="kv-label">Paid-up Capital</div><div class="kv-value mono">${formatINR(c.capital)}</div></div>
          <div class="kv-item"><div class="kv-label">Key Director / Partner</div><div class="kv-value">${esc(c.director)}</div></div>
          <div class="kv-item"><div class="kv-label">DIN / DPIN</div><div class="kv-value mono">${esc(c.din || '—')}</div></div>
          <div class="kv-item"><div class="kv-label">DSC Expiry</div><div class="kv-value">${esc(dscInfo)}</div></div>
          <div class="kv-item"><div class="kv-label">Phone</div><div class="kv-value mono">${esc(c.phone || '—')}</div></div>
          <div class="kv-item full"><div class="kv-label">Assigned CA Firm (Accounts / Tax / Statutory Audit)</div><div class="kv-value">${esc(c.caFirm || '—')}</div></div>
          <div class="kv-item full"><div class="kv-label">Email</div><div class="kv-value">${esc(c.email || '—')}</div></div>
          <div class="kv-item full"><div class="kv-label">Registered Office Address</div><div class="kv-value">${esc(c.address || '—')}</div></div>
        </div>
      `;
    } else if (activeDrawerTab === 'meetings') {
      $('#drawerBody').innerHTML = mtgs.length
        ? `<div class="mini-list">${mtgs
            .map(
              (m) => `
          <div class="mini-card">
            <div>
              <div class="cell-primary">${esc(m.title)}</div>
              <div class="cell-sub">${esc(m.type)} • ${formatDate(m.meetingDate)}</div>
            </div>
            <button class="btn btn-secondary btn-xs" data-view-meeting="${esc(m.id)}">Minutes</button>
          </div>`
            )
            .join('')}</div>`
        : '<div class="empty-state">No meetings scheduled for this client.</div>';
    } else if (activeDrawerTab === 'records') {
      $('#drawerBody').innerHTML = recs.length
        ? `<div class="mini-list">${recs
            .map(
              (r) => `
          <div class="mini-card">
            <div>
              <div class="cell-primary">${esc(r.title)}</div>
              <div class="cell-sub">FY ${esc(r.fy)} • Due ${formatDate(r.dueDate)} • SRN: <span class="mono">${esc(r.srn || '—')}</span></div>
            </div>
            ${statusBadge(getEffectiveRecordStatus(r))}
          </div>`
            )
            .join('')}</div>`
        : '<div class="empty-state">No ROC filings or statutory records yet.</div>';
    } else {
      $('#drawerBody').innerHTML = docs.length
        ? `<div class="mini-list">${docs
            .map(
              (d) => `
          <div class="mini-card">
            <div>
              <div class="cell-primary">${esc(d.title)}</div>
              <div class="cell-sub">${esc(d.caFirm)} • For: ${esc(d.usedFor)}</div>
            </div>
            <button class="btn btn-secondary btn-xs" data-view-cadoc="${esc(d.id)}">Summary</button>
          </div>`
            )
            .join('')}</div>`
        : '<div class="empty-state">No CA financial documents logged yet.</div>';
    }
  }

  // ---------------- MODALS (CRUD) ----------------
  let activeModalSubmit = null;

  function openFormModal(title, html, onSubmit, submitLabel = 'Save') {
    $('#modalTitle').textContent = title;
    $('#modalForm').innerHTML = html;
    $('#modalSubmit').textContent = submitLabel;
    activeModalSubmit = onSubmit;
    $('#modalBackdrop').hidden = false;
  }

  function closeFormModal() {
    $('#modalBackdrop').hidden = true;
    activeModalSubmit = null;
  }

  function clientOptionsHtml(selectedId) {
    return state.clients
      .map(
        (c) =>
          `<option value="${esc(c.id)}" ${c.id === selectedId ? 'selected' : ''}>${esc(c.name)}</option>`
      )
      .join('');
  }

  function openClientModal(existing = null) {
    const c = existing || {
      name: '',
      type: 'Pvt Ltd',
      cin: '',
      pan: '',
      gst: '',
      incDate: TODAY,
      capital: 100000,
      director: '',
      din: '',
      caFirm: '',
      email: '',
      phone: '',
      address: '',
      dscExpiry: '',
      status: 'Active',
    };

    const html = `
      <div class="form-grid">
        <div class="field full">
          <label>Company / LLP Name <span class="req">*</span></label>
          <input class="input" name="name" required value="${esc(c.name)}" />
        </div>
        <div class="field">
          <label>Entity Type</label>
          <select class="select" name="type">
            ${['Pvt Ltd', 'Public Ltd', 'LLP', 'OPC', 'Section 8'].map((t) => `<option ${c.type === t ? 'selected' : ''}>${t}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Status</label>
          <select class="select" name="status">
            ${['Active', 'Dormant', 'Strike-Off'].map((s) => `<option ${c.status === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>CIN / LLPIN</label>
          <input class="input mono" name="cin" value="${esc(c.cin)}" />
        </div>
        <div class="field">
          <label>PAN</label>
          <input class="input mono" name="pan" value="${esc(c.pan)}" />
        </div>
        <div class="field">
          <label>GSTIN</label>
          <input class="input mono" name="gst" value="${esc(c.gst)}" />
        </div>
        <div class="field">
          <label>Incorporation Date</label>
          <input class="input" type="date" name="incDate" value="${esc(c.incDate)}" />
        </div>
        <div class="field">
          <label>Paid-up Capital (₹)</label>
          <input class="input mono" type="number" name="capital" min="0" value="${esc(c.capital)}" />
        </div>
        <div class="field">
          <label>Primary Director / Partner <span class="req">*</span></label>
          <input class="input" name="director" required value="${esc(c.director)}" />
        </div>
        <div class="field">
          <label>DIN / DPIN</label>
          <input class="input mono" name="din" value="${esc(c.din)}" />
        </div>
        <div class="field">
          <label>DSC Expiry Date</label>
          <input class="input" type="date" name="dscExpiry" value="${esc(c.dscExpiry)}" />
        </div>
        <div class="field full">
          <label>Client's Assigned CA Firm</label>
          <input class="input" name="caFirm" value="${esc(c.caFirm)}" placeholder="e.g., CA S. Patwardhan & Associates" />
          <span class="field-hint">Handles accounting, tax filings & statutory audit for this client.</span>
        </div>
        <div class="field">
          <label>Email</label>
          <input class="input" type="email" name="email" value="${esc(c.email)}" />
        </div>
        <div class="field">
          <label>Phone</label>
          <input class="input" name="phone" value="${esc(c.phone)}" />
        </div>
        <div class="field full">
          <label>Registered Office Address</label>
          <textarea class="textarea" name="address">${esc(c.address)}</textarea>
        </div>
      </div>
    `;

    openFormModal(existing ? 'Edit Client Entity' : 'Add New Client Entity', html, (fd) => {
      const payload = {
        id: existing ? existing.id : uid('cl'),
        name: fd.get('name').trim(),
        type: fd.get('type'),
        status: fd.get('status'),
        cin: fd.get('cin').trim().toUpperCase(),
        pan: fd.get('pan').trim().toUpperCase(),
        gst: fd.get('gst').trim().toUpperCase(),
        incDate: fd.get('incDate'),
        capital: Number(fd.get('capital')) || 0,
        director: fd.get('director').trim(),
        din: fd.get('din').trim(),
        caFirm: fd.get('caFirm').trim(),
        dscExpiry: fd.get('dscExpiry'),
        email: fd.get('email').trim(),
        phone: fd.get('phone').trim(),
        address: fd.get('address').trim(),
      };
      if (existing) {
        const idx = state.clients.findIndex((x) => x.id === existing.id);
        state.clients[idx] = payload;
        toast('Client updated.');
      } else {
        state.clients.unshift(payload);
        toast('New client added.');
      }
      saveState();
      renderAll();
    });
  }

  function openMeetingModal(existing = null) {
    if (!state.clients.length) return toast('Please add a client first.', 'error');
    const m = existing || {
      clientId: state.clients[0].id,
      title: '',
      type: 'Board Meeting',
      fy: getGlobalFY() === 'ALL' ? '2026-27' : getGlobalFY(),
      meetingDate: TODAY,
      noticeDate: '',
      quorum: '',
      status: 'Scheduled',
      agenda: '',
      resolutions: '',
    };

    const html = `
      <div class="form-grid">
        <div class="field full">
          <label>Meeting Title <span class="req">*</span></label>
          <input class="input" name="title" required value="${esc(m.title)}" placeholder="e.g., Q4 Board Meeting" />
        </div>
        <div class="field full">
          <label>Client Entity <span class="req">*</span></label>
          <select class="select" name="clientId" required>${clientOptionsHtml(m.clientId)}</select>
        </div>
        <div class="field">
          <label>Meeting Type</label>
          <select class="select" name="type">
            ${['Board Meeting', 'AGM', 'EGM', 'Committee Meeting'].map((t) => `<option ${m.type === t ? 'selected' : ''}>${t}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Financial Year</label>
          <select class="select" name="fy">
            ${['2026-27', '2025-26', '2024-25'].map((y) => `<option ${m.fy === y ? 'selected' : ''}>${y}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Meeting Date <span class="req">*</span></label>
          <input class="input" type="date" name="meetingDate" required value="${esc(m.meetingDate)}" />
        </div>
        <div class="field">
          <label>Notice Sent Date (SS-1/SS-2)</label>
          <input class="input" type="date" name="noticeDate" value="${esc(m.noticeDate)}" />
        </div>
        <div class="field">
          <label>Quorum / Attendance</label>
          <input class="input" name="quorum" value="${esc(m.quorum)}" placeholder="e.g., 3 / 4 Directors" />
        </div>
        <div class="field">
          <label>Minutes Status</label>
          <select class="select" name="status">
            ${['Scheduled', 'Draft Minutes', 'Circulated', 'Signed'].map((s) => `<option ${m.status === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
        <div class="field full">
          <label>Agenda Summary</label>
          <textarea class="textarea" name="agenda">${esc(m.agenda)}</textarea>
        </div>
        <div class="field full">
          <label>Key Resolutions / Minutes Notes</label>
          <textarea class="textarea" name="resolutions">${esc(m.resolutions)}</textarea>
        </div>
      </div>
    `;

    openFormModal(existing ? 'Edit Meeting' : 'Schedule Board / Shareholder Meeting', html, (fd) => {
      const payload = {
        id: existing ? existing.id : uid('mtg'),
        clientId: fd.get('clientId'),
        title: fd.get('title').trim(),
        type: fd.get('type'),
        fy: fd.get('fy'),
        meetingDate: fd.get('meetingDate'),
        noticeDate: fd.get('noticeDate'),
        quorum: fd.get('quorum').trim(),
        status: fd.get('status'),
        agenda: fd.get('agenda').trim(),
        resolutions: fd.get('resolutions').trim(),
      };
      if (existing) {
        state.meetings[state.meetings.findIndex((x) => x.id === existing.id)] = payload;
        toast('Meeting updated.');
      } else {
        state.meetings.unshift(payload);
        toast('Meeting scheduled.');
      }
      saveState();
      renderAll();
    });
  }

  function openRecordModal(existing = null, defaultClientId = null) {
    if (!state.clients.length) return toast('Please add a client first.', 'error');
    const r = existing || {
      clientId: defaultClientId || state.clients[0].id,
      title: '',
      category: 'ROC Filing',
      fy: getGlobalFY() === 'ALL' ? '2026-27' : getGlobalFY(),
      dueDate: TODAY,
      filedDate: '',
      srn: '',
      govtFee: 0,
      profFee: 0,
      status: 'Pending',
      notes: '',
    };

    const html = `
      <div class="form-grid">
        <div class="field full">
          <label>Form / Action Title <span class="req">*</span></label>
          <input class="input" name="title" required value="${esc(r.title)}" placeholder="e.g., INC-22 — Registered Office Shift" />
        </div>
        <div class="field full">
          <label>Client Entity <span class="req">*</span></label>
          <select class="select" name="clientId" required>${clientOptionsHtml(r.clientId)}</select>
        </div>
        <div class="field">
          <label>Category</label>
          <select class="select" name="category">
            ${['ROC Filing', 'Corporate Action', 'Statutory Register', 'KYC & DSC'].map((cat) => `<option ${r.category === cat ? 'selected' : ''}>${cat}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Financial Year</label>
          <select class="select" name="fy">
            ${['2026-27', '2025-26', '2024-25'].map((y) => `<option ${r.fy === y ? 'selected' : ''}>${y}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Due Date <span class="req">*</span></label>
          <input class="input" type="date" name="dueDate" required value="${esc(r.dueDate)}" />
        </div>
        <div class="field">
          <label>Status</label>
          <select class="select" name="status">
            ${['Pending', 'In Progress', 'Filed'].map((s) => `<option ${r.status === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Filing Date</label>
          <input class="input" type="date" name="filedDate" value="${esc(r.filedDate)}" />
        </div>
        <div class="field">
          <label>SRN / Register Ref</label>
          <input class="input mono" name="srn" value="${esc(r.srn)}" />
        </div>
        <div class="field">
          <label>Govt Challan Fee (₹)</label>
          <input class="input mono" type="number" name="govtFee" min="0" value="${esc(r.govtFee)}" />
        </div>
        <div class="field">
          <label>Professional Fee (₹)</label>
          <input class="input mono" type="number" name="profFee" min="0" value="${esc(r.profFee)}" />
        </div>
        <div class="field full">
          <label>Compliance Notes</label>
          <textarea class="textarea" name="notes">${esc(r.notes)}</textarea>
        </div>
      </div>
    `;

    openFormModal(existing ? 'Edit ROC Filing / Action' : 'Add ROC Filing / Corporate Action', html, (fd) => {
      const status = fd.get('status');
      const payload = {
        id: existing ? existing.id : uid('rec'),
        clientId: fd.get('clientId'),
        title: fd.get('title').trim(),
        category: fd.get('category'),
        fy: fd.get('fy'),
        dueDate: fd.get('dueDate'),
        filedDate: fd.get('filedDate') || (status === 'Filed' ? TODAY : ''),
        srn: fd.get('srn').trim().toUpperCase(),
        govtFee: Number(fd.get('govtFee')) || 0,
        profFee: Number(fd.get('profFee')) || 0,
        status,
        notes: fd.get('notes').trim(),
      };
      if (existing) {
        state.records[state.records.findIndex((x) => x.id === existing.id)] = payload;
        toast('Record updated.');
      } else {
        state.records.unshift(payload);
        toast('Record added.');
      }
      saveState();
      renderAll();
    });
  }

  function openAuditModal(existing = null) {
    if (!state.clients.length) return toast('Please add a client first.', 'error');
    const a = existing || {
      clientId: state.clients[0].id,
      title: '',
      type: 'MR-3 Secretarial Audit',
      fy: getGlobalFY() === 'ALL' ? '2026-27' : getGlobalFY(),
      dueDate: TODAY,
      udin: '',
      observations: 0,
      status: 'In Progress',
      scope: '',
      notes: '',
    };

    const html = `
      <div class="form-grid">
        <div class="field full">
          <label>Engagement Title <span class="req">*</span></label>
          <input class="input" name="title" required value="${esc(a.title)}" placeholder="e.g., Secretarial Audit Report (Form MR-3)" />
        </div>
        <div class="field full">
          <label>Client Entity <span class="req">*</span></label>
          <select class="select" name="clientId" required>${clientOptionsHtml(a.clientId)}</select>
        </div>
        <div class="field">
          <label>Audit / Certification Type</label>
          <select class="select" name="type">
            ${['MR-3 Secretarial Audit', 'MGT-8 Certification', 'Sec. Compliance (24A)', 'Compliance Due Diligence'].map((t) => `<option ${a.type === t ? 'selected' : ''}>${t}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Financial Year</label>
          <select class="select" name="fy">
            ${['2026-27', '2025-26', '2024-25'].map((y) => `<option ${a.fy === y ? 'selected' : ''}>${y}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Due Date</label>
          <input class="input" type="date" name="dueDate" value="${esc(a.dueDate)}" />
        </div>
        <div class="field">
          <label>Status</label>
          <select class="select" name="status">
            ${['Not Started', 'In Progress', 'Observations Open', 'Certified'].map((s) => `<option ${a.status === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>ICSI UDIN / Ref</label>
          <input class="input mono" name="udin" value="${esc(a.udin)}" />
        </div>
        <div class="field">
          <label>Observations Count</label>
          <input class="input mono" type="number" name="observations" min="0" value="${esc(a.observations)}" />
        </div>
        <div class="field full">
          <label>Statutory Scope</label>
          <textarea class="textarea" name="scope">${esc(a.scope)}</textarea>
        </div>
        <div class="field full">
          <label>Notes / Qualifications</label>
          <textarea class="textarea" name="notes">${esc(a.notes)}</textarea>
        </div>
      </div>
    `;

    openFormModal(existing ? 'Edit Secretarial Audit' : 'New Secretarial Audit / Certification', html, (fd) => {
      const payload = {
        id: existing ? existing.id : uid('aud'),
        clientId: fd.get('clientId'),
        title: fd.get('title').trim(),
        type: fd.get('type'),
        fy: fd.get('fy'),
        dueDate: fd.get('dueDate'),
        udin: fd.get('udin').trim().toUpperCase(),
        observations: Number(fd.get('observations')) || 0,
        status: fd.get('status'),
        scope: fd.get('scope').trim(),
        notes: fd.get('notes').trim(),
      };
      if (existing) {
        state.audits[state.audits.findIndex((x) => x.id === existing.id)] = payload;
        toast('Audit updated.');
      } else {
        state.audits.unshift(payload);
        toast('Secretarial audit added.');
      }
      saveState();
      renderAll();
    });
  }

  function openCaDocModal(existing = null) {
    if (!state.clients.length) return toast('Please add a client first.', 'error');
    const firstClient = state.clients[0];
    const d = existing || {
      clientId: firstClient.id,
      title: '',
      docType: 'Audited Balance Sheet & P&L',
      caFirm: firstClient.caFirm || '',
      usedFor: 'AOC-4 Filing',
      fy: getGlobalFY() === 'ALL' ? '2026-27' : getGlobalFY(),
      turnover: 0,
      netProfit: 0,
      fileName: '',
      status: 'Awaiting from CA',
      notes: '',
    };

    const html = `
      <div class="form-grid">
        <div class="field full">
          <label>Document Title <span class="req">*</span></label>
          <input class="input" name="title" required value="${esc(d.title)}" placeholder="e.g., Audited Balance Sheet & P&L" />
        </div>
        <div class="field full">
          <label>Client Entity <span class="req">*</span></label>
          <select class="select" name="clientId" required>${clientOptionsHtml(d.clientId)}</select>
        </div>
        <div class="field">
          <label>Document Type (Prepared by CA)</label>
          <select class="select" name="docType">
            ${['Audited Balance Sheet & P&L', 'Statutory Audit Report', 'LLP Statement of Accounts', 'Net Worth Certificate', 'Valuation Report', 'Form 10B / CSR Report'].map((t) => `<option ${d.docType === t ? 'selected' : ''}>${t}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Financial Year</label>
          <select class="select" name="fy">
            ${['2026-27', '2025-26', '2024-25'].map((y) => `<option ${d.fy === y ? 'selected' : ''}>${y}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Prepared By (CA Firm)</label>
          <input class="input" name="caFirm" value="${esc(d.caFirm)}" />
        </div>
        <div class="field">
          <label>Needed For (CS Filing / Purpose)</label>
          <input class="input" name="usedFor" value="${esc(d.usedFor)}" placeholder="e.g., AOC-4, Form 8, PAS-3" />
        </div>
        <div class="field">
          <label>Turnover Reference (₹)</label>
          <input class="input mono" type="number" name="turnover" value="${esc(d.turnover)}" />
        </div>
        <div class="field">
          <label>Net Profit Reference (₹)</label>
          <input class="input mono" type="number" name="netProfit" value="${esc(d.netProfit)}" />
        </div>
        <div class="field">
          <label>Handover Status</label>
          <select class="select" name="status">
            ${['Awaiting from CA', 'Received', 'Under CS Check', 'Attached to ROC'].map((s) => `<option ${d.status === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Signed File Reference</label>
          <input class="input mono" name="fileName" value="${esc(d.fileName)}" placeholder="Client_AuditedFS.pdf" />
        </div>
        <div class="field full">
          <label>Coordination Notes</label>
          <textarea class="textarea" name="notes">${esc(d.notes)}</textarea>
        </div>
      </div>
    `;

    openFormModal(existing ? 'Edit CA Document' : 'Log Financial Document from CA Firm', html, (fd) => {
      const payload = {
        id: existing ? existing.id : uid('ca'),
        clientId: fd.get('clientId'),
        title: fd.get('title').trim(),
        docType: fd.get('docType'),
        caFirm: fd.get('caFirm').trim(),
        usedFor: fd.get('usedFor').trim(),
        fy: fd.get('fy'),
        turnover: Number(fd.get('turnover')) || 0,
        netProfit: Number(fd.get('netProfit')) || 0,
        fileName: fd.get('fileName').trim(),
        status: fd.get('status'),
        notes: fd.get('notes').trim(),
      };
      if (existing) {
        state.caDocs[state.caDocs.findIndex((x) => x.id === existing.id)] = payload;
        toast('CA document updated.');
      } else {
        state.caDocs.unshift(payload);
        toast('CA document logged.');
      }
      saveState();
      renderAll();
    });
  }

  function openInvoiceModal(existing = null) {
    if (!state.clients.length) return toast('Please add a client first.', 'error');
    const nextNum = `SD/26-27/${String(state.invoices.length + 40).padStart(3, '0')}`;
    const inv = existing || {
      number: nextNum,
      clientId: state.clients[0].id,
      description: '',
      fy: getGlobalFY() === 'ALL' ? '2026-27' : getGlobalFY(),
      date: TODAY,
      amount: 0,
      status: 'Pending',
    };

    const html = `
      <div class="form-grid">
        <div class="field">
          <label>Invoice Number <span class="req">*</span></label>
          <input class="input mono" name="number" required value="${esc(inv.number)}" />
        </div>
        <div class="field">
          <label>Issue Date</label>
          <input class="input" type="date" name="date" value="${esc(inv.date)}" />
        </div>
        <div class="field full">
          <label>Client Entity <span class="req">*</span></label>
          <select class="select" name="clientId" required>${clientOptionsHtml(inv.clientId)}</select>
        </div>
        <div class="field full">
          <label>Service Description <span class="req">*</span></label>
          <input class="input" name="description" required value="${esc(inv.description)}" />
        </div>
        <div class="field">
          <label>Financial Year</label>
          <select class="select" name="fy">
            ${['2026-27', '2025-26', '2024-25'].map((y) => `<option ${inv.fy === y ? 'selected' : ''}>${y}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Amount (₹) <span class="req">*</span></label>
          <input class="input mono" type="number" name="amount" min="0" required value="${esc(inv.amount)}" />
        </div>
        <div class="field full">
          <label>Payment Status</label>
          <select class="select" name="status">
            ${['Pending', 'Paid', 'Overdue'].map((s) => `<option ${inv.status === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>
      </div>
    `;

    openFormModal(existing ? 'Edit Fee Invoice' : 'Create Fee Invoice', html, (fd) => {
      const payload = {
        id: existing ? existing.id : uid('inv'),
        number: fd.get('number').trim(),
        clientId: fd.get('clientId'),
        description: fd.get('description').trim(),
        fy: fd.get('fy'),
        date: fd.get('date'),
        amount: Number(fd.get('amount')) || 0,
        status: fd.get('status'),
      };
      if (existing) {
        state.invoices[state.invoices.findIndex((x) => x.id === existing.id)] = payload;
        toast('Invoice updated.');
      } else {
        state.invoices.unshift(payload);
        toast('Invoice created.');
      }
      saveState();
      renderAll();
    });
  }

  // ---------------- PRINTABLE PREVIEWS ----------------
  function openMeetingPreview(meetingId) {
    const m = state.meetings.find((x) => x.id === meetingId);
    if (!m) return;
    const c = getClient(m.clientId);
    $('#reportModalTitle').textContent = 'Meeting Notice & Minutes Summary';
    $('#reportPreviewContent').innerHTML = `
      <div class="report-sheet">
        <div class="report-header">
          <div>
            <div class="drawer-eyebrow">Secretarial Standards (SS-1 / SS-2) • ${esc(m.type)}</div>
            <h2 style="font-size:20px;margin-bottom:4px;">${esc(m.title)}</h2>
            <div class="small text-muted">FY ${esc(m.fy)} • Minutes Status: ${esc(m.status)}</div>
          </div>
          <div class="text-right">
            <div class="cell-primary">${esc(c ? c.name : 'Unknown Entity')}</div>
            <div class="small mono text-muted">CIN/LLPIN: ${esc(c ? c.cin : '—')}</div>
          </div>
        </div>
        <div class="report-metrics">
          <div class="report-metric-box"><span>Meeting Date</span><strong>${formatDate(m.meetingDate)}</strong></div>
          <div class="report-metric-box"><span>Notice Sent Date</span><strong>${formatDate(m.noticeDate)}</strong></div>
          <div class="report-metric-box"><span>Quorum / Attendance</span><strong>${esc(m.quorum || '—')}</strong></div>
        </div>
        <div class="kv-grid">
          <div class="kv-item full"><div class="kv-label">Agenda Items</div><div class="kv-value">${esc(m.agenda || '—')}</div></div>
          <div class="kv-item full"><div class="kv-label">Resolutions &amp; Minutes Notes</div><div class="kv-value">${esc(m.resolutions || '—')}</div></div>
        </div>
        <div class="report-sign">
          <div><strong>Maintained by:</strong><br/>Meera Deshmukh &amp; Co.<br/>Practicing Company Secretaries</div>
          <div class="text-right"><strong>Chairman Signature</strong><br/>_________________________<br/>Entered in Minutes Book</div>
        </div>
      </div>
    `;
    $('#reportBackdrop').hidden = false;
  }

  function openCaDocPreview(docId) {
    const d = state.caDocs.find((x) => x.id === docId);
    if (!d) return;
    const c = getClient(d.clientId);
    const margin = d.turnover ? ((d.netProfit / d.turnover) * 100).toFixed(1) : '0.0';
    $('#reportModalTitle').textContent = 'CA Document Handover & ROC Reference';
    $('#reportPreviewContent').innerHTML = `
      <div class="report-sheet">
        <div class="report-header">
          <div>
            <div class="drawer-eyebrow">CA → CS Handover Summary • ${esc(d.docType)}</div>
            <h2 style="font-size:20px;margin-bottom:4px;">${esc(d.title)}</h2>
            <div class="small text-muted">FY ${esc(d.fy)} • Needed for: ${esc(d.usedFor)}</div>
          </div>
          <div class="text-right">
            <div class="cell-primary">${esc(c ? c.name : 'Unknown Entity')}</div>
            <div class="small mono text-muted">CIN/LLPIN: ${esc(c ? c.cin : '—')}</div>
          </div>
        </div>
        <div class="report-metrics">
          <div class="report-metric-box"><span>Turnover (CA Audited Ref.)</span><strong>${formatINR(d.turnover)}</strong></div>
          <div class="report-metric-box"><span>Net Profit (${margin}%)</span><strong>${formatINR(d.netProfit)}</strong></div>
          <div class="report-metric-box"><span>Handover Status</span><strong>${esc(d.status)}</strong></div>
        </div>
        <div class="kv-grid">
          <div class="kv-item"><div class="kv-label">Prepared By (CA Firm)</div><div class="kv-value">${esc(d.caFirm || '—')}</div></div>
          <div class="kv-item"><div class="kv-label">Signed File Ref</div><div class="kv-value mono">${esc(d.fileName || '—')}</div></div>
          <div class="kv-item full"><div class="kv-label">Coordination Notes</div><div class="kv-value">${esc(d.notes || 'None.')}</div></div>
        </div>
        <div class="role-banner role-banner-ca mt-3" style="margin-bottom:0">
          Note: Accounts, tax returns, and statutory audit figures above are prepared by the client's CA firm and recorded here solely for CS coordination and ROC filing reference.
        </div>
      </div>
    `;
    $('#reportBackdrop').hidden = false;
  }

  // ---------------- EXPORT & BACKUP ----------------
  function toCsvCell(val) {
    const str = String(val ?? '');
    return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function exportCsv(kind) {
    const rows = [];
    if (kind === 'clients') {
      rows.push(['Name', 'Type', 'CIN/LLPIN', 'PAN', 'Director', 'DIN', 'Assigned CA Firm', 'Paid-up Capital', 'DSC Expiry', 'Status']);
      state.clients.forEach((c) => rows.push([c.name, c.type, c.cin, c.pan, c.director, c.din, c.caFirm, c.capital, c.dscExpiry, c.status]));
    } else if (kind === 'meetings') {
      rows.push(['Title', 'Client', 'Type', 'FY', 'Meeting Date', 'Notice Date', 'Quorum', 'Status', 'Agenda', 'Resolutions']);
      state.meetings.forEach((m) => rows.push([m.title, clientName(m.clientId), m.type, m.fy, m.meetingDate, m.noticeDate, m.quorum, m.status, m.agenda, m.resolutions]));
    } else if (kind === 'records') {
      rows.push(['Title', 'Client', 'Category', 'FY', 'Due Date', 'Filed Date', 'SRN', 'Govt Fee', 'Prof Fee', 'Status', 'Notes']);
      state.records.forEach((r) => rows.push([r.title, clientName(r.clientId), r.category, r.fy, r.dueDate, r.filedDate, r.srn, r.govtFee, r.profFee, getEffectiveRecordStatus(r), r.notes]));
    } else if (kind === 'audits') {
      rows.push(['Title', 'Client', 'Type', 'FY', 'Due Date', 'UDIN', 'Observations', 'Status', 'Scope']);
      state.audits.forEach((a) => rows.push([a.title, clientName(a.clientId), a.type, a.fy, a.dueDate, a.udin, a.observations, a.status, a.scope]));
    } else if (kind === 'caDocs') {
      rows.push(['Title', 'Client', 'Doc Type', 'CA Firm', 'Used For', 'FY', 'Turnover Ref', 'Net Profit Ref', 'Status', 'File']);
      state.caDocs.forEach((d) => rows.push([d.title, clientName(d.clientId), d.docType, d.caFirm, d.usedFor, d.fy, d.turnover, d.netProfit, d.status, d.fileName]));
    } else if (kind === 'invoices') {
      rows.push(['Invoice No', 'Client', 'Description', 'FY', 'Issue Date', 'Amount', 'Status']);
      state.invoices.forEach((i) => rows.push([i.number, clientName(i.clientId), i.description, i.fy, i.date, i.amount, i.status]));
    }
    const csv = rows.map((r) => r.map(toCsvCell).join(',')).join('\n');
    downloadFile(`secredesk_${kind}_${TODAY}.csv`, csv, 'text/csv;charset=utf-8;');
    toast(`Exported ${kind} CSV.`);
  }

  // ---------------- EVENT WIRING ----------------
  function bindEvents() {
    $$('.nav-item[data-view]').forEach((btn) =>
      btn.addEventListener('click', () => switchView(btn.dataset.view))
    );
    $('[data-action="open-backup"]').addEventListener('click', () => {
      closeSidebar();
      $('#backupBackdrop').hidden = false;
    });

    $('#menuToggle').addEventListener('click', openSidebar);
    $('#sidebarClose').addEventListener('click', closeSidebar);
    $('#sidebarBackdrop').addEventListener('click', closeSidebar);

    const qaMenu = $('#quickAddMenu');
    $('#quickAddBtn').addEventListener('click', (e) => {
      e.stopPropagation();
      qaMenu.hidden = !qaMenu.hidden;
    });
    qaMenu.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-quick]');
      if (!btn) return;
      qaMenu.hidden = true;
      const map = {
        client: openClientModal,
        meeting: openMeetingModal,
        record: openRecordModal,
        audit: openAuditModal,
        cadoc: openCaDocModal,
        invoice: openInvoiceModal,
      };
      if (map[btn.dataset.quick]) map[btn.dataset.quick]();
    });
    document.addEventListener('click', () => {
      qaMenu.hidden = true;
    });

    $('#globalFY').addEventListener('change', renderAll);
    $('#globalSearch').addEventListener('input', () => {
      if (currentView === 'dashboard') switchView('clients');
      else renderAll();
    });

    $('#addClientBtn').addEventListener('click', () => openClientModal());
    $('#addMeetingBtn').addEventListener('click', () => openMeetingModal());
    $('#addRecordBtn').addEventListener('click', () => openRecordModal());
    $('#addAuditBtn').addEventListener('click', () => openAuditModal());
    $('#addCaDocBtn').addEventListener('click', () => openCaDocModal());
    $('#addInvoiceBtn').addEventListener('click', () => openInvoiceModal());

    $('#recordStatusTabs').addEventListener('click', (e) => {
      const tab = e.target.closest('.tab[data-status]');
      if (!tab) return;
      recordStatusTab = tab.dataset.status;
      $$('#recordStatusTabs .tab').forEach((t) => t.classList.toggle('active', t === tab));
      renderRecords();
    });

    // Filters
    $('#clientSearch').addEventListener('input', renderClients);
    $('#clientTypeFilter').addEventListener('change', renderClients);
    $('#clientStatusFilter').addEventListener('change', renderClients);
    $('#meetingSearch').addEventListener('input', renderMeetings);
    $('#meetingTypeFilter').addEventListener('change', renderMeetings);
    $('#meetingStatusFilter').addEventListener('change', renderMeetings);
    $('#recordSearch').addEventListener('input', renderRecords);
    $('#recordCategoryFilter').addEventListener('change', renderRecords);
    $('#recordClientFilter').addEventListener('change', renderRecords);
    $('#auditSearch').addEventListener('input', renderAudits);
    $('#auditTypeFilter').addEventListener('change', renderAudits);
    $('#auditStatusFilter').addEventListener('change', renderAudits);
    $('#caDocSearch').addEventListener('input', renderCaDocs);
    $('#caDocTypeFilter').addEventListener('change', renderCaDocs);
    $('#caDocStatusFilter').addEventListener('change', renderCaDocs);
    $('#invoiceSearch').addEventListener('input', renderBilling);
    $('#invoiceStatusFilter').addEventListener('change', renderBilling);

    // Drawer
    $('#drawerClose').addEventListener('click', closeClientDrawer);
    $('#drawerBackdrop').addEventListener('click', closeClientDrawer);
    $$('.dtab').forEach((tab) =>
      tab.addEventListener('click', () => {
        activeDrawerTab = tab.dataset.dtab;
        renderDrawer();
      })
    );
    $('#drawerEditBtn').addEventListener('click', () => {
      const c = getClient(activeClientId);
      if (c) openClientModal(c);
    });
    $('#drawerAddRecordBtn').addEventListener('click', () => {
      if (activeClientId) openRecordModal(null, activeClientId);
    });

    // Form Modal
    $('#modalClose').addEventListener('click', closeFormModal);
    $('#modalCancel').addEventListener('click', closeFormModal);
    $('#modalBackdrop').addEventListener('click', (e) => {
      if (e.target === $('#modalBackdrop')) closeFormModal();
    });
    $('#modalForm').addEventListener('submit', (e) => {
      e.preventDefault();
      if (activeModalSubmit) {
        activeModalSubmit(new FormData(e.target));
        closeFormModal();
      }
    });

    // Preview Modal
    $('#reportClose').addEventListener('click', () => ($('#reportBackdrop').hidden = true));
    $('#reportBackdrop').addEventListener('click', (e) => {
      if (e.target === $('#reportBackdrop')) $('#reportBackdrop').hidden = true;
    });
    $('#printReportBtn').addEventListener('click', () => window.print());

    // Backup Modal
    $('#backupClose').addEventListener('click', () => ($('#backupBackdrop').hidden = true));
    $('#backupBackdrop').addEventListener('click', (e) => {
      if (e.target === $('#backupBackdrop')) $('#backupBackdrop').hidden = true;
    });
    $('#downloadJsonBtn').addEventListener('click', () => {
      downloadFile(`secredesk_backup_${TODAY}.json`, JSON.stringify(state, null, 2), 'application/json');
      toast('Full JSON backup downloaded.');
    });
    $('#importJsonInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!Array.isArray(parsed.clients) || !Array.isArray(parsed.records)) throw new Error('Invalid');
          state = {
            clients: parsed.clients,
            meetings: Array.isArray(parsed.meetings) ? parsed.meetings : [],
            records: parsed.records,
            audits: Array.isArray(parsed.audits) ? parsed.audits : [],
            caDocs: Array.isArray(parsed.caDocs) ? parsed.caDocs : [],
            invoices: Array.isArray(parsed.invoices) ? parsed.invoices : [],
          };
          saveState();
          renderAll();
          $('#backupBackdrop').hidden = true;
          toast('Backup imported successfully.');
        } catch (_) {
          toast('Invalid JSON backup file.', 'error');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });
    $('#resetDemoBtn').addEventListener('click', () => {
      openConfirm(
        'Reset Demo Data?',
        'Replace your current browser data with the default CS practice sample dataset?',
        () => {
          state = createSeedData();
          saveState();
          renderAll();
          $('#backupBackdrop').hidden = true;
          toast('Demo data restored.');
        }
      );
    });

    // Confirm Modal
    $('#confirmCancel').addEventListener('click', closeConfirm);
    $('#confirmOk').addEventListener('click', () => {
      const cb = confirmCallback;
      closeConfirm();
      if (cb) cb();
    });

    // Delegated Actions
    document.addEventListener('click', (e) => {
      const goto = e.target.closest('[data-goto]');
      if (goto) return switchView(goto.dataset.goto);

      const exp = e.target.closest('[data-export]');
      if (exp) return exportCsv(exp.dataset.export);

      const openCl = e.target.closest('[data-open-client]');
      if (openCl) return openClientDrawer(openCl.dataset.openClient);

      const editCl = e.target.closest('[data-edit-client]');
      if (editCl) return openClientModal(getClient(editCl.dataset.editClient));

      const delCl = e.target.closest('[data-delete-client]');
      if (delCl) {
        const c = getClient(delCl.dataset.deleteClient);
        if (!c) return;
        return openConfirm('Delete Client?', `Delete "${c.name}" and all linked meetings, filings, audits, CA docs, and invoices?`, () => {
          state.clients = state.clients.filter((x) => x.id !== c.id);
          state.meetings = state.meetings.filter((x) => x.clientId !== c.id);
          state.records = state.records.filter((x) => x.clientId !== c.id);
          state.audits = state.audits.filter((x) => x.clientId !== c.id);
          state.caDocs = state.caDocs.filter((x) => x.clientId !== c.id);
          state.invoices = state.invoices.filter((x) => x.clientId !== c.id);
          if (activeClientId === c.id) closeClientDrawer();
          saveState();
          renderAll();
          toast('Client deleted.', 'info');
        });
      }

      const viewMtg = e.target.closest('[data-view-meeting]');
      if (viewMtg) return openMeetingPreview(viewMtg.dataset.viewMeeting);

      const editMtg = e.target.closest('[data-edit-meeting]');
      if (editMtg) {
        const m = state.meetings.find((x) => x.id === editMtg.dataset.editMeeting);
        if (m) openMeetingModal(m);
        return;
      }

      const delMtg = e.target.closest('[data-delete-meeting]');
      if (delMtg) {
        const m = state.meetings.find((x) => x.id === delMtg.dataset.deleteMeeting);
        if (!m) return;
        return openConfirm('Delete Meeting?', `Delete "${m.title}"?`, () => {
          state.meetings = state.meetings.filter((x) => x.id !== m.id);
          saveState();
          renderAll();
          toast('Meeting deleted.', 'info');
        });
      }

      const markFiled = e.target.closest('[data-mark-filed]');
      if (markFiled) {
        const rec = state.records.find((x) => x.id === markFiled.dataset.markFiled);
        if (!rec) return;
        return openConfirm('Mark as Filed?', `Mark "${rec.title}" as Filed today (${formatDate(TODAY)})?`, () => {
          rec.status = 'Filed';
          rec.filedDate = TODAY;
          if (!rec.srn) rec.srn = `G${Math.floor(10000000 + Math.random() * 89999999)}`;
          saveState();
          renderAll();
          toast('Filing marked as Filed.');
        });
      }

      const editRec = e.target.closest('[data-edit-record]');
      if (editRec) {
        const rec = state.records.find((x) => x.id === editRec.dataset.editRecord);
        if (rec) openRecordModal(rec);
        return;
      }

      const delRec = e.target.closest('[data-delete-record]');
      if (delRec) {
        const rec = state.records.find((x) => x.id === delRec.dataset.deleteRecord);
        if (!rec) return;
        return openConfirm('Delete Record?', `Delete "${rec.title}"?`, () => {
          state.records = state.records.filter((x) => x.id !== rec.id);
          saveState();
          renderAll();
          toast('Record deleted.', 'info');
        });
      }

      const editAud = e.target.closest('[data-edit-audit]');
      if (editAud) {
        const a = state.audits.find((x) => x.id === editAud.dataset.editAudit);
        if (a) openAuditModal(a);
        return;
      }

      const delAud = e.target.closest('[data-delete-audit]');
      if (delAud) {
        const a = state.audits.find((x) => x.id === delAud.dataset.deleteAudit);
        if (!a) return;
        return openConfirm('Delete Audit?', `Delete "${a.title}"?`, () => {
          state.audits = state.audits.filter((x) => x.id !== a.id);
          saveState();
          renderAll();
          toast('Audit deleted.', 'info');
        });
      }

      const viewCa = e.target.closest('[data-view-cadoc]');
      if (viewCa) return openCaDocPreview(viewCa.dataset.viewCadoc);

      const editCa = e.target.closest('[data-edit-cadoc]');
      if (editCa) {
        const d = state.caDocs.find((x) => x.id === editCa.dataset.editCadoc);
        if (d) openCaDocModal(d);
        return;
      }

      const delCa = e.target.closest('[data-delete-cadoc]');
      if (delCa) {
        const d = state.caDocs.find((x) => x.id === delCa.dataset.deleteCadoc);
        if (!d) return;
        return openConfirm('Delete CA Document?', `Delete "${d.title}"?`, () => {
          state.caDocs = state.caDocs.filter((x) => x.id !== d.id);
          saveState();
          renderAll();
          toast('CA document deleted.', 'info');
        });
      }

      const markPaid = e.target.closest('[data-mark-paid]');
      if (markPaid) {
        const inv = state.invoices.find((x) => x.id === markPaid.dataset.markPaid);
        if (!inv) return;
        inv.status = 'Paid';
        saveState();
        renderAll();
        toast(`Invoice ${inv.number} marked as Paid.`);
        return;
      }

      const editInv = e.target.closest('[data-edit-invoice]');
      if (editInv) {
        const inv = state.invoices.find((x) => x.id === editInv.dataset.editInvoice);
        if (inv) openInvoiceModal(inv);
        return;
      }

      const delInv = e.target.closest('[data-delete-invoice]');
      if (delInv) {
        const inv = state.invoices.find((x) => x.id === delInv.dataset.deleteInvoice);
        if (!inv) return;
        openConfirm('Delete Invoice?', `Delete invoice "${inv.number}"?`, () => {
          state.invoices = state.invoices.filter((x) => x.id !== inv.id);
          saveState();
          renderAll();
          toast('Invoice deleted.', 'info');
        });
      }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeFormModal();
        closeConfirm();
        closeClientDrawer();
        $('#reportBackdrop').hidden = true;
        $('#backupBackdrop').hidden = true;
        qaMenu.hidden = true;
      }
      if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
        e.preventDefault();
        $('#globalSearch').focus();
      }
    });
  }

  bindEvents();
  renderAll();
})();
