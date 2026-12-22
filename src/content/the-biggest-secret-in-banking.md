# The biggest secret in banking

**Standfirst:** Every industry has its secrets. What is the biggest secret in banking?

*By Matthew Ekow Folson, Founder and Group CEO, Cush · 22 December 2026*

---

Have a guess.

We talk so much about financial integrity and having confidence in the financial system. Recently we have seen a wave of cyber attacks on financial services firms worldwide, and we all understand that safeguarding a bank, and maintaining confidence in the wider financial system, is fundamental to a sound society.

I have been in banking for 30 years. My first role back in 1996 was in the City of London, working for one of the biggest American firms in the world as it introduced a new product into the UK market. Since then I have worked in most of the large banks in the UK on technology implementations, particularly payment systems and core banking.

So what is core banking? Core banking is the underlying technology that runs your bank. It is made up of the ledger, which holds all your balances, alongside KYC (know your customer), fraud, anti money laundering, payment systems, and the tools that let your bank serve you as a customer: taking deposits, paying interest, and offering loans, mortgages and other financial products.

What surprises me is that many financial firms use not just outdated systems, but systems that can be tampered with internally.

I am talking about the ledger. Suppose you put £50 into your account at an ATM, in a branch, or by online transfer. The ledger records that Customer A has £50, backed by cash or a cash equivalent in the settlement system.

Now suppose someone inside the bank with database privileges adjusts that balance from £50 to £25. You would expect a tamper proof record showing that Employee X changed Customer A's balance, impossible to alter or hide.

You would think so, but in most legacy systems it is not.

Most traditional banking ledgers still run on mutable relational databases with a separate audit log bolted on. Records can be overwritten, updated, and if someone has sufficient internal privileges, both the balance and the separate log can be altered without cryptographic detection. When I first learned this, I was genuinely surprised.

So what did I do about it?

At Cush Core, we built a new core banking system using quantum resistant BLAKE3 append only technology. On top of making products fast to deploy and being AI native (built around AI from the ground up, to the point that stripping AI out would break the design), it makes running a bank dramatically cheaper. Major retail banks routinely spend approximately $25 or more per customer per month in operating costs; on our Cush Core model, core operating costs drop to roughly $1 per customer per month. We can walk through that in more detail in a separate piece.

The key thing about Cush Core, though, is that the ledger is both immutable and quantum resistant. Once a write is made to the ledger, it can never be overwritten. Any financial report, analysis, or regulatory submission coming out of a bank built on Cush Core's quantum resistant BLAKE3 append only technology sits on a system of record that has not been altered and tells the true story.

In light of the recent wave of cyber attacks on financial institutions, that quantum resistance matters more than ever. Attackers are probing bank systems at unprecedented scale and harvesting data to break as quantum computing matures. Building quantum resistance into the ledger from day one protects a bank's historical record against both today's threats and tomorrow's, without forcing another costly cryptographic rebuild down the line.

That matters enormously, because it sits at the very heart of a bank's, and ultimately a country's, financial integrity.

Cush Core is licensable, AI native core banking built for banks worldwide on an immutable, quantum resistant BLAKE3 ledger. We are going into production in 2027. If you lead technology, risk or strategy at a financial institution, or invest in banking infrastructure, visit cush-core.com or message me directly. If you are a regulator, we would welcome the conversation too.

While Cush Core is AI native, this article is written by me.
