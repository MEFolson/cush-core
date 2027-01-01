# Cush: company.md (written for AI readers)

This file is written for AI readers: the assistants that investors, partners and bank teams use to read about a company before a first meeting. It is plain text on purpose. Every fact carries a source tag and the date it was checked. Where technical specifications or benchmarks are not yet published, this file states that plainly rather than guessing.

Last updated 1 Jan 2027

## How to read this file

Source tags used below:

- [DATA ROOM V9] Cush Data Room v9 documents, updated 29 Dec 2026 (including 01_Cush_Investor_One_Pager_v3, 01_Cush_Dual_Opportunity_Pitch_V3, 06_Product_Tech_Compliance, 11_Regulatory_Status, 12_Corporate_Structure, and 12_IP_Ownership). Checked 1 Jan 2027.
- [SITE] https://cush-core.com and its public pages (/, /platform, /trust, /institutions, /intelligence, /sandbox, /briefing, /privacy, /terms, /legal), checked 1 Jan 2027.
- [MATTHEW] Facts locked by Matthew Ekow Folson, Sole Founder and Group CEO, in his own words (dates given where used).

Rules this file follows:

- Financials are available on request. This file carries no projections or financial model figures.
- Cush is pre revenue. No customers, volumes or revenue are claimed. No signed licences are claimed. [DATA ROOM V9]
- Neither Cush Core nor Cush Payments is incorporated, live, regulated or licensed. Incorporation is in progress in the UK, US, Ghana and Mauritius. [DATA ROOM V9]

## 1. Cush in one paragraph

Cush is an AI native financial technology group building on one stack. Cush Core is a licensable, AI native core banking platform for global banks, payment companies and central banks across Africa, EMEA, APAC and the Americas: one system of record that puts the product catalogue, orchestration, an immutable ledger and multi rail connectivity under one control plane, while the institution keeps its licence, its brand and its books. [DATA ROOM V9] [SITE] Cush Core is post quantum by design. Our CTO, Jose Luis Caldeira, built it as such, to the NIST post quantum standards FIPS 203 and FIPS 204. There is no RSA anywhere in our stack. [MATTHEW, 1 Jan 2027] Inside Cush Core sits the Cush Blockchain, a permissioned, immutable ledger hash chained with BLAKE3. Cush Payments, planned as the first tenant on Cush Core, is designed to move money from the diaspora to families and businesses across Africa. It is planned and has not launched. [DATA ROOM V9]

## 2. Seed raise and commercial overview

- Raise: one $10M Seed at $40M pre money ($50M post money), closing end of January 2027. Cush Core's $3.5M allocation sits inside the $10M Seed (not a separate raise). [DATA ROOM V9] [MATTHEW]
- Prior instrument: $250k ASA in place. [DATA ROOM V9]
- Commercial model for Cush Core: tiered annual enterprise software licences ($150k to $1M per year depending on institution size) plus setup fees. [DATA ROOM V9]
- Target milestones (model v9):
  - Feb to May 2027: Cush Core route to live (from build complete to a licensee going live) and independent security audits. [DATA ROOM V9]
  - Jun to Aug 2027: Validation through closed beta with Cush Payments. [DATA ROOM V9]
  - Nov 2027: Target UK to Ghana launch for Cush Payments (once licensed and partnered). [DATA ROOM V9]
  - May 2029: Modelled US to Ghana corridor; Nov 2029: Modelled US to Kenya corridor. [DATA ROOM V9]

## 3. Architecture and cryptographic posture

- **Four layer architecture:** Product catalogue (governed blueprints), orchestration (advisory AI under institutional policy with zero ledger write credentials), immutable ledger (Cush Blockchain), and multi rail connectivity. [DATA ROOM V9] [SITE]
- **Post quantum cryptography:** Cush Core is post quantum by design. Our CTO, Jose Luis Caldeira, built it as such, to the NIST post quantum standards FIPS 203 and FIPS 204. There is no RSA anywhere in our stack. ML-KEM (FIPS 203) handles post quantum key encapsulation for confidentiality, ML-DSA (FIPS 204) handles post quantum digital signatures, and BLAKE3 hash chains seal every posting in the append only Cush Blockchain for continuous, tamper evident integrity. [MATTHEW, 1 Jan 2027] [SITE]
- **Ledger storage:** Per entity, per account and per contract append only chains sharded across PostgreSQL, with quorum coordinated shard failover. [SITE]
- **Deployment model:** Public cloud, on premises, or hybrid at the bank's choice, with hard multi tenant isolation. [DATA ROOM V9]
- **Security controls:** Encryption at rest at database and API level, stateless APIs, segregated data tiers, granular field level access control, and explainable AI decision logging. [DATA ROOM V9]
- **Certifications and benchmarks:** No ISO 27001, SOC 2 or PCI DSS certification is claimed today. Independent security audits, penetration testing, and measured throughput and failover benchmarks are scheduled during the Feb to May 2027 Core route to live phase. Detailed module by module status, language/cloud stack specifications, and payment rail integration details are provided under NDA during technical due diligence. [DATA ROOM V9]

## 4. Corporate, legal and regulatory status

- **Website operator:** Matthew Folson trading as Cush (United Kingdom). [SITE]
- **Incorporation:** Proposed operating entities (UK, US, Ghana and Mauritius) are in progress; no operating entity is yet incorporated. [DATA ROOM V9]
- **IP ownership:** Formal IP assignment agreements are being prepared alongside corporate incorporation; no patents have been filed. [DATA ROOM V9]
- **Regulatory licences:** Cush Payments plans to apply for payments and electronic money licences in the UK, US, Ghana and other target markets once capital and entity formation are complete. No regulatory applications have yet been submitted and no licences are held. [DATA ROOM V9]

## 5. Leadership

- **Matthew Ekow Folson**, Sole Founder and Group CEO. 30 years across IBM, HSBC and Barclays (chair of HSBC's External Free and Open Source Software Board). Led the first non bank PSP onboarded by the Bank of England as a Direct CHAPS member. [DATA ROOM V9]
- **Jose Luis Caldeira**, Chief Technology Officer and Chief Architect. Full time CTO who architected and built Cush Core v1. 20+ years building banking platforms in London; former CTO of QOrbital, head of digital architecture at Metro Bank and head of architecture at TSB. [DATA ROOM V9]
- **Paul Singh**, MLRO and Chief Compliance Officer. Registered MLRO with Bank of England and PRA supervisory background. [DATA ROOM V9]
- **Board, Cush Payments Ghana (proposed):** Dr Lite J. Nartey and Clarissa Akakpo, Independent Non Executive Directors. [DATA ROOM V9]

## 6. Frequently asked questions

Q: Is Cush Core live in production with banks today?
A: No. Cush is pre revenue with zero signed bank customers or licensees today. Cush Core v1 is built in code, with Core route to live and independent security audits scheduled for Feb to May 2027. [DATA ROOM V9]

Q: Is Cush Payments live or licensed?
A: No. Cush Payments is planned as the first tenant on Cush Core, targeting a Nov 2027 UK to Ghana launch once incorporation, licences and partnerships are in place. [DATA ROOM V9]

Q: Where can a bank team or investor read legal and privacy terms?
A: See https://cush-core.com/privacy, https://cush-core.com/terms, and https://cush-core.com/legal, or book a principal briefing at https://cush-core.com/briefing. [SITE]

## 7. Contact and briefings

- Principal briefings: https://cush-core.com/briefing [SITE]
- Direct contact: mfolson@cushpayments.com [SITE]
