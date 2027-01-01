# Cush Core: company.md

This plain text overview summarises Cush Core for institutional teams, partners and AI assistants reviewing the platform before a briefing.

Last updated 1 January 2027

## 1. Cush in one paragraph

Cush Core is a licensable, AI native core banking platform built for global banks, payment companies and central banks across Africa, EMEA, APAC and the Americas. It brings the product catalogue, orchestration, an immutable ledger and multi rail connectivity under one control plane, while each institution keeps its licence, its brand and its books. Cush Core is post quantum by design. Our CTO, Jose Luis Caldeira, built it as such, to the NIST post quantum standards FIPS 203 and FIPS 204. There is no RSA anywhere in our stack. Inside Cush Core sits the Cush Blockchain, a permissioned, immutable ledger hash chained with BLAKE3. Cush Payments is planned as the first tenant on Cush Core and has not launched.

## 2. Pre revenue status and roadmap

Cush is pre revenue. No customers, volumes or revenue are claimed. No signed bank licences are claimed.

- Commercial model: tiered annual enterprise software licences plus setup fees tailored to institution size.
- Core route to live and independent security audits: scheduled for Feb to May 2027.
- Validation closed beta with Cush Payments: scheduled for Jun to Aug 2027.
- Cush Payments target UK to Ghana launch: November 2027 (once incorporation, licences and partnerships are in place).

## 3. Architecture and cryptographic posture

- Four layer control plane: product catalogue (governed product blueprints), orchestration (advisory AI under institutional policy with zero ledger write credentials), immutable ledger (Cush Blockchain), and multi rail connectivity.
- Post quantum cryptography: Cush Core is post quantum by design. Our CTO, Jose Luis Caldeira, built it as such, to the NIST post quantum standards FIPS 203 and FIPS 204. There is no RSA anywhere in our stack. ML-KEM (FIPS 203) handles post quantum key encapsulation for confidentiality against harvest now, decrypt later exposure, ML-DSA (FIPS 204) handles post quantum digital signatures, and BLAKE3 hash chains seal every posting in the append only Cush Blockchain for continuous, tamper evident integrity.
- Ledger storage: per entity, per account and per contract append only hash chains sharded across PostgreSQL, with quorum coordinated shard failover.
- Deployment model: public cloud, on premises, or hybrid at the bank's choice, with hard multi tenant isolation.
- Security controls: encryption at rest at database and API level, stateless APIs, segregated data tiers, granular field level access control, and explainable AI decision logging.

## 4. Technical diligence and certifications

No ISO 27001, SOC 2 or PCI DSS certification is claimed today. Independent security audits, penetration testing, and measured throughput and failover benchmarks are scheduled during the Feb to May 2027 Core route to live phase. Detailed architecture specifications, module status, and payment rail integration documentation are shared under NDA during institutional due diligence.

## 5. Corporate, legal and regulatory status

- Website operator: Matthew Folson trading as Cush (United Kingdom).
- Incorporation: formal incorporation of operating entities is in progress in the United Kingdom, the United States, Ghana and Mauritius. No operating company is currently incorporated.
- Regulatory status: neither Cush Core nor Cush Payments is currently live, regulated or licensed, and no regulatory applications have yet been submitted. Any licensed institution deploying Cush Core operates under its own regulatory authorisation.

## 6. Leadership

- Matthew Ekow Folson, Sole Founder and Group CEO. 30 years across IBM, HSBC and Barclays (former chair of HSBC's External Free and Open Source Software Board). Led the first non bank PSP onboarded by the Bank of England as a Direct CHAPS member.
- Jose Luis Caldeira, CTO. Architected and built Cush Core v1. More than 20 years building banking platforms in London; former CTO of QOrbital, head of digital architecture at Metro Bank and head of architecture at TSB.
- Paul Singh, MLRO and Chief Compliance Officer. Registered MLRO with a Bank of England and PRA supervisory background.

## 7. Frequently asked questions

Q: Is Cush Core live in production with banks today?
A: No. Cush is pre revenue with zero signed bank customers or licensees today. Cush Core v1 is built in code, with Core route to live and independent security audits scheduled for Feb to May 2027.

Q: Is Cush Payments live or licensed?
A: No. Cush Payments is planned as the first tenant on Cush Core, targeting a November 2027 UK to Ghana launch once incorporation, licences and partnerships are in place.

Q: Where can a bank team or regulator read legal and privacy terms?
A: See https://cush-core.com/privacy, https://cush-core.com/terms, and https://cush-core.com/legal.

## 8. Contact and briefings

- Principal briefings: https://cush-core.com/briefing
- Direct contact: mfolson@cushpayments.com
