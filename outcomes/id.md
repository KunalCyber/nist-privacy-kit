[← All outcomes](README.md) &nbsp; / &nbsp; [Bundle](../README.md) &nbsp; / &nbsp; [Mapping](../previews/mapping.md)

# Identify-P

<p align="center">
  <a href="./id.md"><img src="../previews/ui/id.png" alt="Identify-P · 19 outcomes" width="132"></a>
  <a href="./gv.md"><img src="../previews/ui/gv.png" alt="Govern-P · 32 outcomes" width="132"></a>
  <a href="./ct.md"><img src="../previews/ui/ct.png" alt="Control-P · 20 outcomes" width="132"></a>
  <a href="./cm.md"><img src="../previews/ui/cm.png" alt="Communicate-P · 10 outcomes" width="166"></a>
  <a href="./pr.md"><img src="../previews/ui/pr.png" alt="Protect-P · 22 outcomes" width="132"></a>
</p>

Use the suggested steps and tests to plan a review of your service. Each reference below is a starting point. A source omitted from an entry has no selected link in the master matrix. Check the [mapping workbook](../previews/mapping.md) for the scope, grade and limits of each relationship before relying on it.

| Category | Outcomes |
|---|---|
| Inventory and Mapping | [ID.IM-P1](#idim-p1) · [ID.IM-P2](#idim-p2) · [ID.IM-P3](#idim-p3) · [ID.IM-P4](#idim-p4) · [ID.IM-P5](#idim-p5) · [ID.IM-P6](#idim-p6) · [ID.IM-P7](#idim-p7) · [ID.IM-P8](#idim-p8) |
| Business Environment | [ID.BE-P1](#idbe-p1) · [ID.BE-P2](#idbe-p2) · [ID.BE-P3](#idbe-p3) · [ID.BE-P4](#idbe-p4) · [ID.BE-P5](#idbe-p5) · [ID.BE-P6](#idbe-p6) |
| Risk Assessment | [ID.RA-P1](#idra-p1) · [ID.RA-P3](#idra-p3) · [ID.RA-P4](#idra-p4) · [ID.RA-P5](#idra-p5) · [ID.RA-P6](#idra-p6) |

## ID.IM-P1

**Which services actually process data, including tools outside central IT?**

> Systems/products/services that process data are inventoried.

Inventory and Mapping &nbsp; · &nbsp; [NIST CSWP 40, p. 25](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Start with the service catalog. Reconcile it with paid subscriptions, team spreadsheets and recurring exports. Give each live service an ID, name its owner and mark what still needs confirmation. Keep retired services listed until their retained copies are accounted for.

**Lead and evidence**

Service manager · Dated service list, procurement extract and reconciliation notes.

**How to verify**

Follow a recent invoice and a frontline workflow back to the list. Log any unlisted tool and find out what it holds before signing off.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** ID.AM-02, ID.AM-04, ID.AM-01 &nbsp; · &nbsp; **SP 800-53** PM-5, CM-8 &nbsp; · &nbsp; **ISO 27001** A.5.9, A.5.23 &nbsp; · &nbsp; **ISO 27701** A.1.2.9, A.2.2.7 &nbsp; · &nbsp; **AI RMF** GOVERN 1.6, MAP 4.1 &nbsp; · &nbsp; **EU GDPR** 30(1) &nbsp; · &nbsp; **India DPDP** s. 8(1)

</details>

[All questions](README.md#identify-p) &nbsp; · &nbsp; [Back to Identify-P](#identify-p)

## ID.IM-P2

**Who owns and who operates each component that handles data?**

> Owners or operators (e.g., the organization or third parties such as service providers, partners, customers, and developers) and their roles with respect to the systems/products/services and components (e.g., internal or external) that process data are inventoried.

Inventory and Mapping &nbsp; · &nbsp; [NIST CSWP 40, p. 25](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Break each service into components that collect, store, transform or deliver data. For each one name the person who decides its use and the team that operates it. Record subcontractors separately and assign a contact for decisions that cross teams.

**Lead and evidence**

Service owner and vendor manager · Component map, responsibility list and service schedules.

**How to verify**

Choose a component run by a partner. Ask both sides who can approve a change and who carries it out. Resolve differences in the map and agreement.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** GV.RR-02, GV.SC-02 &nbsp; · &nbsp; **SP 800-53** CM-8 &nbsp; · &nbsp; **ISO 27001** A.5.9, A.5.2 &nbsp; · &nbsp; **ISO 27701** A.2.5.7, A.1.2.7 &nbsp; · &nbsp; **AI RMF** GOVERN 2.1 &nbsp; · &nbsp; **EU GDPR** 30(1)(a), 30(2)(a) &nbsp; · &nbsp; **India DPDP** s. 8(2), 11(1)(b), R. 14

</details>

[All questions](README.md#identify-p) &nbsp; · &nbsp; [Back to Identify-P](#identify-p)

## ID.IM-P3

**Whose data are present, including people who never use the service?**

> Categories of individuals (e.g., customers, employees or prospective employees, consumers) whose data are being processed are inventoried.

Inventory and Mapping &nbsp; · &nbsp; [NIST CSWP 40, p. 25](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Walk through each collection point with the people who use it. List everyone the records describe, including people named by others, people without accounts and former users. Record which sources bring each group into scope and how their circumstances differ.

**Lead and evidence**

Process owner · Blank forms, intake scripts and a list of affected groups by source.

**How to verify**

Start with a third-party referral or a free-text field. Confirm the person described there appears in the list even if they never interact with the service.

<details>
<summary>Selected references from the master matrix</summary>

**SP 800-53** RA-8, PM-5(1) &nbsp; · &nbsp; **ISO 27701** A.1.2.6 &nbsp; · &nbsp; **AI RMF** MAP 1.1, MAP 5.1 &nbsp; · &nbsp; **EU GDPR** 30(1)(c), 35(9) &nbsp; · &nbsp; **India DPDP** s. 9(1), R. 10, 11

</details>

[All questions](README.md#identify-p) &nbsp; · &nbsp; [Back to Identify-P](#identify-p)

## ID.IM-P4

**What happens to data between collection and disposal?**

> Data actions of the systems/products/services are inventoried.

Inventory and Mapping &nbsp; · &nbsp; [NIST CSWP 40, p. 25](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Follow one transaction from intake to disposal. Give each collection, use, inference, transfer and deletion a separate entry where the purpose or recipient changes. Include scheduled jobs, manual downloads and handling after a rejected transaction.

**Lead and evidence**

Operations lead · Workflow, job schedule and data action register.

**How to verify**

Reconstruct an ordinary case and a cancellation from dated records. Add any processing step that the operator performed but the register omitted.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** ID.AM-03, ID.AM-08 &nbsp; · &nbsp; **SP 800-53** CM-13, PT-3 &nbsp; · &nbsp; **ISO 27001** A.5.14 &nbsp; · &nbsp; **ISO 27701** A.2.2.7, A.1.2.9 &nbsp; · &nbsp; **AI RMF** MAP 2.1 &nbsp; · &nbsp; **EU GDPR** 30(1)(d), 30(2)(b) &nbsp; · &nbsp; **India DPDP** s. 11(1)(a), R. 14

</details>

[All questions](README.md#identify-p) &nbsp; · &nbsp; [Back to Identify-P](#identify-p)

## ID.IM-P5

**Why does each data action take place?**

> The purposes for the data actions are inventoried.

Inventory and Mapping &nbsp; · &nbsp; [NIST CSWP 40, p. 25](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Ask the business owner what decision or service each data action enables. Write the specific purpose against that action. Separate secondary uses from the original purpose and assign an owner to decide whether unexplained uses should continue.

**Lead and evidence**

Business owner · Purpose register, service specifications and secondary-use approvals.

**How to verify**

Choose one field used for two purposes. Trace both to a named decision and owner. Escalate a reuse that is justified only by the data being available.

<details>
<summary>Selected references from the master matrix</summary>

**SP 800-53** PT-3, PT-2 &nbsp; · &nbsp; **ISO 27701** A.1.2.2, A.2.2.3 &nbsp; · &nbsp; **AI RMF** MAP 1.1, MAP 3.3 &nbsp; · &nbsp; **EU GDPR** 5(1)(b), 6(4)(a)–(e), 13(1)(c), 30(1)(b) &nbsp; · &nbsp; **India DPDP** s. 5(1)(i), 7(a), 7(b), R. 3, 5

</details>

[All questions](README.md#identify-p) &nbsp; · &nbsp; [Back to Identify-P](#identify-p)

## ID.IM-P6

**Which fields does each action read, create or pass on?**

> Data elements within the data actions are inventoried.

Inventory and Mapping &nbsp; · &nbsp; [NIST CSWP 40, p. 25](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Compare the fields on a form with the fields saved, derived and sent onward. Record the field name, meaning, source and destination for each action. Include identifiers added in the background, attachment contents and values calculated from other fields.

**Lead and evidence**

Data steward · Field dictionary, transformation rules and a redacted export layout.

**How to verify**

Match a recent export to the dictionary column by column. Investigate extra fields, renamed values and derived attributes with no recorded source.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** ID.AM-07 &nbsp; · &nbsp; **SP 800-53** PM-5(1), CM-13 &nbsp; · &nbsp; **ISO 27001** A.5.12, A.5.13 &nbsp; · &nbsp; **ISO 27701** A.1.2.9 &nbsp; · &nbsp; **AI RMF** MAP 2.3 &nbsp; · &nbsp; **EU GDPR** 14(1)(d), 30(1)(c) &nbsp; · &nbsp; **India DPDP** s. 5(1)(i), 6(1), R. 3

</details>

[All questions](README.md#identify-p) &nbsp; · &nbsp; [Back to Identify-P](#identify-p)

## ID.IM-P7

**Where and under whose control does processing occur?**

> The data processing environment is identified (e.g., geographic location, internal, cloud, third parties).

Inventory and Mapping &nbsp; · &nbsp; [NIST CSWP 40, p. 25](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

For each service, record where processing takes place, who hosts it and who can operate it from another location. Include backups, support workspaces and temporary copies. Mark unconfirmed locations and give the provider a date to resolve them.

**Lead and evidence**

Platform owner and supplier contact · Hosting schedule, location register and provider confirmation.

**How to verify**

Compare the declared locations with a recent support case and backup report. Keep the entry unresolved if a processing location remains unknown.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** ID.AM-04, ID.AM-03 &nbsp; · &nbsp; **SP 800-53** CM-12, CA-3 &nbsp; · &nbsp; **ISO 27001** A.5.23, A.5.9 &nbsp; · &nbsp; **ISO 27701** A.1.5.3, A.2.5.3 &nbsp; · &nbsp; **EU GDPR** 30(1)(e), 30(2)(c), 44 &nbsp; · &nbsp; **India DPDP** s. 3(a)–(b), 16(1), R. 15

</details>

[All questions](README.md#identify-p) &nbsp; · &nbsp; [Back to Identify-P](#identify-p)

## ID.IM-P8

**Can we trace data, actions and responsible parties across the entire service?**

> Data processing is mapped, illustrating the data actions and associated data elements for systems/products/services, including components; roles of the component owners/operators; and interactions of individuals or third parties with the systems/products/services.

Inventory and Mapping &nbsp; · &nbsp; [NIST CSWP 40, p. 25](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Draw the path from the person or source to each receiving component. Label each connection with the fields, action, purpose and operator. Include return paths for corrections, error queues and disposal. Date the map and assign someone to update it when a connection changes.

**Lead and evidence**

Service architect · Versioned flow map, interface list and owner review.

**How to verify**

Trace a correction through the map and actual handoffs. Each recipient should have an incoming path and an explanation of what happens to its copy.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** ID.AM-03, ID.AM-07 &nbsp; · &nbsp; **SP 800-53** CM-13, CM-12 &nbsp; · &nbsp; **ISO 27001** A.5.14, A.8.12 &nbsp; · &nbsp; **ISO 27701** A.1.5.4, A.1.5.5 &nbsp; · &nbsp; **EU GDPR** 30(1)(d), 30(1)(e), 35(7)(a), 47(2)(b) &nbsp; · &nbsp; **India DPDP** s. 10(2)(c)(iii), 11(1)(b), R. 13, 14

</details>

[All questions](README.md#identify-p) &nbsp; · &nbsp; [Back to Identify-P](#identify-p)

## ID.BE-P1

**Do teams and partners agree on our role in each processing relationship?**

> The organization’s role(s) in the data processing ecosystem are identified, communicated, and understood.

Business Environment &nbsp; · &nbsp; [NIST CSWP 40, p. 25](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

For each service, write down who determines the purpose, who acts on instructions and who deals with individuals. Capture differences between services. Review these roles with operations and partner contacts and publish the agreed accountabilities where teams work.

**Lead and evidence**

Business lead · Service role descriptions, agreements and briefing notes.

**How to verify**

Ask two teams to route a change of purpose. Compare their answers with the agreed authority and resolve any competing claims to the decision.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** GV.OC-02 &nbsp; · &nbsp; **SP 800-53** PM-18 &nbsp; · &nbsp; **ISO 27001** 4.3 &nbsp; · &nbsp; **ISO 27701** 4.3, A.1.2.8, A.2.2.2 &nbsp; · &nbsp; **EU GDPR** 4(7)–(8), 26(1), 28(10) &nbsp; · &nbsp; **India DPDP** s. 2(i), 2(k), 8(1)

</details>

[All questions](README.md#identify-p) &nbsp; · &nbsp; [Back to Identify-P](#identify-p)

## ID.BE-P2

**How does the mission shape privacy risk decisions?**

> The organizational mission is identified, communicated, and understood and informs privacy risk management.

Business Environment &nbsp; · &nbsp; [NIST CSWP 40, p. 25](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Translate a mission commitment into a privacy decision rule. State how the team should respond when a delivery target conflicts with a person's interests. Have the sponsor approve the rule and include it in planning and review meetings.

**Lead and evidence**

Executive sponsor · Mission statement, approved decision rule and meeting record.

**How to verify**

Find a decision where speed or revenue competed with the commitment. Ask the decision maker how the rule affected the outcome.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** GV.OC-01 &nbsp; · &nbsp; **SP 800-53** PM-11 &nbsp; · &nbsp; **ISO 27001** 4.1 &nbsp; · &nbsp; **ISO 27701** 4.1 &nbsp; · &nbsp; **AI RMF** MAP 1.3

</details>

[All questions](README.md#identify-p) &nbsp; · &nbsp; [Back to Identify-P](#identify-p)

## ID.BE-P3

**Which services sustain our priorities and what must they deliver?**

> Systems/products/services that support organizational priorities are identified and key requirements communicated and understood.

Business Environment &nbsp; · &nbsp; [NIST CSWP 40, p. 25](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Link each business priority to the services it depends on. Define the privacy conditions each service must meet to support that priority. Give the conditions to delivery teams and agree who may authorize an exception or delay a release.

**Lead and evidence**

Portfolio lead · Service dependency list, delivery requirements and acceptance records.

**How to verify**

Choose an active project. Follow a privacy requirement from the business priority into the team's acceptance decision and confirm the team can explain it.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** ID.AM-05, GV.OC-04 &nbsp; · &nbsp; **SP 800-53** RA-9, PM-11 &nbsp; · &nbsp; **ISO 27001** A.5.30 &nbsp; · &nbsp; **ISO 27701** 4.3 &nbsp; · &nbsp; **AI RMF** MAP 3.3

</details>

[All questions](README.md#identify-p) &nbsp; · &nbsp; [Back to Identify-P](#identify-p)

## ID.BE-P4

**Which processing partners matter most to people affected by our operations?**

> Data processing ecosystem parties (e.g., service providers, customers, partners, product manufacturers, application developers) are identified and prioritized.

Business Environment &nbsp; · &nbsp; [NIST CSWP 40, p. 26](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

List the parties that provide, receive or influence data, including customers and downstream operators. Rank them by how much harm a processing error could cause people and how dependent the service is on them. Use that ranking to schedule reviews.

**Lead and evidence**

Partner manager · Party register, data flow map and review schedule.

**How to verify**

Compare a small provider handling sensitive records with a high-spend provider handling little data. Confirm their review order follows the exposure.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** GV.SC-04, ID.RA-10 &nbsp; · &nbsp; **SP 800-53** SR-2, RA-9 &nbsp; · &nbsp; **ISO 27001** A.5.19, A.5.21 &nbsp; · &nbsp; **ISO 27701** A.2.5.7, A.2.5.9 &nbsp; · &nbsp; **AI RMF** MANAGE 3.1 &nbsp; · &nbsp; **EU GDPR** 28(1), 28(2) &nbsp; · &nbsp; **India DPDP** s. 8(2)

</details>

[All questions](README.md#identify-p) &nbsp; · &nbsp; [Back to Identify-P](#identify-p)

## ID.BE-P5

**What do people and partners depend on us to provide?**

> Objectives, capabilities, and services that stakeholders depend on or expect from the organization are identified, communicated, and understood.

Business Environment &nbsp; · &nbsp; [NIST CSWP 40, p. 26](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Collect the commitments people and partners rely on from notices, service agreements and support enquiries. State the expected result, timing and remedy if it fails. Give each commitment to a service owner and publish the operating instructions.

**Lead and evidence**

Customer operations lead · Commitments list, service standards and staff guidance.

**How to verify**

Select a promise from a public notice. Ask the service team to demonstrate how it meets that promise when the normal route is unavailable.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** GV.OC-04 &nbsp; · &nbsp; **SP 800-53** PM-11 &nbsp; · &nbsp; **ISO 27001** 4.2 &nbsp; · &nbsp; **ISO 27701** 4.2 &nbsp; · &nbsp; **AI RMF** MAP 1.6

</details>

[All questions](README.md#identify-p) &nbsp; · &nbsp; [Back to Identify-P](#identify-p)

## ID.BE-P6

**What must others deliver for us to meet our commitments?**

> Outcomes, capabilities, and services that the organization depends on are identified, communicated, and understood.

Business Environment &nbsp; · &nbsp; [NIST CSWP 40, p. 26](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Identify the services and decisions the organization needs from others to keep its own promises. Agree on handoff times, confirmation records and fallback procedures. Give operators a contact for a missed handoff and a clear point to escalate.

**Lead and evidence**

Operations manager · Dependency register, service agreements and fallback instructions.

**How to verify**

Trace a delayed response from a provider. Check when the organization noticed it, who acted and whether the dependency owner received an escalation.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** GV.OC-05, ID.AM-04 &nbsp; · &nbsp; **SP 800-53** CP-2 &nbsp; · &nbsp; **ISO 27001** A.5.21 &nbsp; · &nbsp; **ISO 27701** 4.1 &nbsp; · &nbsp; **AI RMF** MAP 4.1, GOVERN 6.2 &nbsp; · &nbsp; **EU GDPR** 28(3)(e), 28(3)(f) &nbsp; · &nbsp; **India DPDP** s. 8(7)(b)

</details>

[All questions](README.md#identify-p) &nbsp; · &nbsp; [Back to Identify-P](#identify-p)

## ID.RA-P1

**Which circumstances change how people experience this processing?**

> Contextual factors related to the systems/products/services and the data actions are identified (e.g., demographic information and privacy interests or perceptions, data sensitivity and/or types, visibility of data processing to individuals and third parties).

Risk Assessment &nbsp; · &nbsp; [NIST CSWP 40, p. 26](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

For each significant use, discuss what people expect, what they can see, whether they have a meaningful alternative and what others could infer. Note sensitivity, power differences and reliance on the service. Record whose perspective is missing and how you will obtain it.

**Lead and evidence**

Privacy analyst and service representative · Research notes, data map and context assessment.

**How to verify**

Compare the same data use for an account holder and a person named by someone else. Explain any difference in exposure, choice or ability to seek help.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** GV.OC-02 &nbsp; · &nbsp; **SP 800-53** RA-8, PM-28 &nbsp; · &nbsp; **ISO 27001** 4.1 &nbsp; · &nbsp; **ISO 27701** A.1.2.6, 4.2 &nbsp; · &nbsp; **AI RMF** MAP 1.1, MAP 3.2 &nbsp; · &nbsp; **EU GDPR** 6(4)(b)–(d), 32(2), 35(1), 35(3)(a)–(c) &nbsp; · &nbsp; **India DPDP** s. 9(2), 10(1)(a)–(b), 17(2)(b), R. 16

</details>

[All questions](README.md#identify-p) &nbsp; · &nbsp; [Back to Identify-P](#identify-p)

## ID.RA-P3

**Which routine data actions could cause problems for people, and how would we notice?**

> Potential problematic data actions and associated problems are identified and monitored.

Risk Assessment &nbsp; · &nbsp; [NIST CSWP 40, p. 26](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Describe the action, the condition that makes it problematic and the problem a person could experience. Pair each scenario with a signal from complaints, exceptions or quality checks. Set an investigation threshold, a review interval and an owner.

**Lead and evidence**

Privacy operations lead · Scenario list, monitoring log and investigation records.

**How to verify**

Start with a recent exception. Check that the signal would capture it, that someone saw it and that crossing the threshold prompted a decision.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** ID.RA-07 &nbsp; · &nbsp; **SP 800-53** RA-3, RA-8 &nbsp; · &nbsp; **ISO 27001** 8.2, 6.1.2 &nbsp; · &nbsp; **ISO 27701** 8.2, A.1.2.6 &nbsp; · &nbsp; **AI RMF** MEASURE 2.10, MEASURE 3.1, MEASURE 2.4 &nbsp; · &nbsp; **EU GDPR** 35(7)(b), 35(7)(c), 35(11) &nbsp; · &nbsp; **India DPDP** s. 9(2), 10(2)(c)(iii), R. 13

</details>

[All questions](README.md#identify-p) &nbsp; · &nbsp; [Back to Identify-P](#identify-p)

## ID.RA-P4

**How do likelihood and impact on people determine the order of risks?**

> Problematic data actions, likelihoods, and impacts are used to determine and prioritize risk.

Risk Assessment &nbsp; · &nbsp; [NIST CSWP 40, p. 26](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Rate how likely the problematic action is within the agreed period and how serious its consequences could be for people. Record the facts and uncertainties behind both judgments. Use the agreed scale, compare cases and explain any change to the suggested priority.

**Lead and evidence**

Risk owner · Case evidence, thresholds, rating rationale and priority decision.

**How to verify**

Give a second reviewer the same facts. Reconcile different ratings and check that low financial cost has not obscured serious consequences for a person.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** ID.RA-05, ID.RA-04 &nbsp; · &nbsp; **SP 800-53** RA-3, PM-28 &nbsp; · &nbsp; **ISO 27001** 6.1.2 &nbsp; · &nbsp; **ISO 27701** 6.1.2 &nbsp; · &nbsp; **AI RMF** MAP 5.1, MANAGE 1.2 &nbsp; · &nbsp; **EU GDPR** 24(1), 32(1), 35(7)(c) &nbsp; · &nbsp; **India DPDP** s. 10(2)(c)(i), R. 13

</details>

[All questions](README.md#identify-p) &nbsp; · &nbsp; [Back to Identify-P](#identify-p)

## ID.RA-P5

**Which responses did we choose first and which have taken effect?**

> Risk responses are identified, prioritized, and implemented.

Risk Assessment &nbsp; · &nbsp; [NIST CSWP 40, p. 26](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Choose a response for each priority risk. Name the owner, interim measure, deadline and result that would demonstrate improvement. Record who can accept what remains. Put delivery work on Roadmap and revisit the risk after the change has operated.

**Lead and evidence**

Risk owner and delivery lead · Decision log, action record and residual risk review.

**How to verify**

Select a priority risk marked as treated. Compare conditions before and after the response. Reopen it if exposure remains above the agreed tolerance.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** ID.RA-06 &nbsp; · &nbsp; **SP 800-53** RA-7, CA-5 &nbsp; · &nbsp; **ISO 27001** 8.3, 6.1.3 &nbsp; · &nbsp; **ISO 27701** 8.3, 6.1.3 &nbsp; · &nbsp; **AI RMF** MANAGE 1.3, MANAGE 1.4, MANAGE 2.4 &nbsp; · &nbsp; **EU GDPR** 32(1)(a)–(d), 35(7)(d), 36(1) &nbsp; · &nbsp; **India DPDP** s. 10(2)(c)(i), R. 13

</details>

[All questions](README.md#identify-p) &nbsp; · &nbsp; [Back to Identify-P](#identify-p)

## ID.RA-P6

**How do we assess the privacy risks of each processing partner?**

> Data processing ecosystem parties (e.g., service providers, customers, partners, product manufacturers, application developers) are assessed using a privacy risk assessment process.

Risk Assessment &nbsp; · &nbsp; [NIST CSWP 40, p. 26](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Assess each significant partner against the activities it actually performs. Trace the data it receives, its onward transfers and the problems people could face. Document gaps in assurance, agree on safeguards and decide whether the proposed use can proceed.

**Lead and evidence**

Supplier risk lead · Service-specific assessment, subcontractor list and approval conditions.

**How to verify**

Match a live handoff to the reviewed service and locations. Ask for a separate assessment when a subcontractor or use falls outside the reviewed scope.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** GV.SC-07, GV.SC-06, ID.RA-10 &nbsp; · &nbsp; **SP 800-53** SR-6, SA-9 &nbsp; · &nbsp; **ISO 27001** A.5.22, A.5.19 &nbsp; · &nbsp; **ISO 27701** A.2.5.8, A.2.5.9 &nbsp; · &nbsp; **AI RMF** MANAGE 3.1, MANAGE 3.2 &nbsp; · &nbsp; **EU GDPR** 28(1), 28(3)(h), 28(4) &nbsp; · &nbsp; **India DPDP** s. 8(5), R. 6

</details>

[All questions](README.md#identify-p) &nbsp; · &nbsp; [Back to Identify-P](#identify-p)
