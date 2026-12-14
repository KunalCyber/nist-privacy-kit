[← All outcomes](README.md) &nbsp; / &nbsp; [Bundle](../README.md) &nbsp; / &nbsp; [Mapping](../previews/mapping.md)

# Control-P

<p align="center">
  <a href="./id.md"><img src="../previews/ui/id.png" alt="Identify-P · 19 outcomes" width="142"></a>
  <a href="./gv.md"><img src="../previews/ui/gv.png" alt="Govern-P · 32 outcomes" width="143"></a>
  <a href="./ct.md"><img src="../previews/ui/ct.png" alt="Control-P · 20 outcomes" width="143"></a>
  <a href="./cm.md"><img src="../previews/ui/cm.png" alt="Communicate-P · 10 outcomes" width="184"></a>
  <a href="./pr.md"><img src="../previews/ui/pr.png" alt="Protect-P · 22 outcomes" width="145"></a>
</p>

Use the suggested steps and tests to plan a review of your service. Each reference below is a starting point. A source omitted from an entry has no selected link in the master matrix. Check the [mapping workbook](../previews/mapping.md) for the scope, grade and limits of each relationship before relying on it.

| Category | Outcomes |
|---|---|
| Data Processing Policies, Processes, and Procedures | [CT.PO-P1](#ctpo-p1) · [CT.PO-P2](#ctpo-p2) · [CT.PO-P3](#ctpo-p3) · [CT.PO-P4](#ctpo-p4) |
| Data Processing Management | [CT.DM-P1](#ctdm-p1) · [CT.DM-P2](#ctdm-p2) · [CT.DM-P3](#ctdm-p3) · [CT.DM-P4](#ctdm-p4) · [CT.DM-P5](#ctdm-p5) · [CT.DM-P6](#ctdm-p6) · [CT.DM-P7](#ctdm-p7) · [CT.DM-P8](#ctdm-p8) · [CT.DM-P9](#ctdm-p9) · [CT.DM-P10](#ctdm-p10) · [CT.DM-P11](#ctdm-p11) |
| Disassociated Processing | [CT.DP-P1](#ctdp-p1) · [CT.DP-P2](#ctdp-p2) · [CT.DP-P3](#ctdp-p3) · [CT.DP-P4](#ctdp-p4) · [CT.DP-P5](#ctdp-p5) |

## CT.PO-P1

**How do we grant, maintain and revoke permission to process data?**

> Policies, processes, and procedures for authorizing data processing (e.g., organizational decisions, individual consent), revoking authorizations, and maintaining authorizations are established and in place.

Data Processing Policies, Processes, and Procedures &nbsp; · &nbsp; [NIST CSWP 40, p. 30](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

List each processing purpose and who can authorize it. Define how to record the decision, its scope, effective date and expiry. Give the team a procedure for renewing or withdrawing authority and notifying every process that relies on it.

**Lead and evidence**

Privacy operations lead · Authorization rules, decision history and withdrawal receipts.

**How to verify**

Choose an amended permission. Confirm the earlier decision is preserved and that the first processing run after the change applied the new instructions.

<details>
<summary>Selected references from the master matrix</summary>

**SP 800-53** PT-4(3), PT-2, PT-4 &nbsp; · &nbsp; **ISO 27701** A.1.3.5, A.1.2.4, A.1.2.5, A.2.2.3 &nbsp; · &nbsp; **EU GDPR** Art. 6, 7, 8, 9, 7 links &nbsp; · &nbsp; **India DPDP** s. 4, 6, 7, 9, R. 3, 10, 11, 12

</details>

[All questions](README.md#control-p) &nbsp; · &nbsp; [Back to Control-P](#control-p)

## CT.PO-P2

**Which procedures govern review, sharing, transfer, correction and deletion?**

> Policies, processes, and procedures for enabling data review, transfer, sharing or disclosure, alteration, and deletion are established and in place (e.g., to maintain data quality, manage data retention).

Data Processing Policies, Processes, and Procedures &nbsp; · &nbsp; [NIST CSWP 40, p. 30](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Write a procedure for each operation from review through transfer, correction and deletion. Specify who may initiate and approve it, which copies are affected, when to pause for an exception and what proves completion. Assign responsibility across handoffs.

**Lead and evidence**

Data steward · Operating procedures, approval records and exception decisions.

**How to verify**

Compare an approved disclosure and a deferred deletion with their procedures. Check who decided, why and what happened to dependent copies.

<details>
<summary>Selected references from the master matrix</summary>

**SP 800-53** PT-1, PM-22 &nbsp; · &nbsp; **ISO 27001** A.5.14 &nbsp; · &nbsp; **ISO 27701** A.1.3.7, A.1.3.10 &nbsp; · &nbsp; **EU GDPR** 12(2), 12(6), 18(2), 18(3) &nbsp; · &nbsp; **India DPDP** s. 11(1)(a), 12(1), R. 14

</details>

[All questions](README.md#control-p) &nbsp; · &nbsp; [Back to Control-P](#control-p)

## CT.PO-P3

**How do we honor a person’s preferences and requests across channels?**

> Policies, processes, and procedures for enabling individuals’ data processing preferences and requests are established and in place.

Data Processing Policies, Processes, and Procedures &nbsp; · &nbsp; [NIST CSWP 40, p. 30](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

List the choices and requests people can make. Provide a route for people who cannot use the main channel. Set acknowledgement and fulfillment targets, assign ownership and explain how to correct an incomplete request or challenge a decision.

**Lead and evidence**

Request coordinator · Channel instructions, preference records and response log.

**How to verify**

Submit a test preference through one channel and check its effect in another. Verify the individual receives a clear outcome when a request cannot be fulfilled.

<details>
<summary>Selected references from the master matrix</summary>

**SP 800-53** SI-18(4), PT-4(1) &nbsp; · &nbsp; **ISO 27701** A.1.3.6, A.1.3.5 &nbsp; · &nbsp; **EU GDPR** 12(2), 18(1), 21(1), 21(2)–(3) &nbsp; · &nbsp; **India DPDP** s. 6(7), 6(9), 14(1), R. 4, 14

</details>

[All questions](README.md#control-p) &nbsp; · &nbsp; [Back to Control-P](#control-p)

## CT.PO-P4

**How does each development stage account for the life of the data?**

> A data life cycle is aligned with the system development lifecycle to support data management.

Data Processing Policies, Processes, and Procedures &nbsp; · &nbsp; [NIST CSWP 40, p. 30](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

At design, define the purpose, fields and retention rule. Before release, demonstrate that the service can update, export and remove records as intended. When retiring the service, assign custodians for retained data and verify disposal of remaining copies.

**Lead and evidence**

Product manager · Design specification, release checks and retirement plan.

**How to verify**

Trace one field through a release and a retirement decision. Check whether copies in test, export and archive locations follow the agreed life cycle.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** ID.AM-08 &nbsp; · &nbsp; **SP 800-53** SA-3, SI-12 &nbsp; · &nbsp; **ISO 27001** A.8.25 &nbsp; · &nbsp; **ISO 27701** A.3.27, A.1.4.8 &nbsp; · &nbsp; **AI RMF** GOVERN 1.7 &nbsp; · &nbsp; **EU GDPR** 25(1), 28(3)(g), 30(1)(f) &nbsp; · &nbsp; **India DPDP** s. 8(7)(a), 8(8), 8(11), R. 8

</details>

[All questions](README.md#control-p) &nbsp; · &nbsp; [Back to Control-P](#control-p)

## CT.DM-P1

**Can an authorized reviewer retrieve the relevant fields in usable form?**

> Data elements can be accessed for review.

Data Processing Management &nbsp; · &nbsp; [NIST CSWP 40, p. 30](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Identify where each reviewable field is held and how an authorized reviewer obtains a current, intelligible view. Include derived fields, attachments and archived records. Document what to do if the source cannot be reached or values disagree.

**Lead and evidence**

Records lead · Field list, review instructions and redacted case output.

**How to verify**

Compare a completed review with the authoritative sources. Confirm the result includes available derived values and explains any omissions.

<details>
<summary>Selected references from the master matrix</summary>

**SP 800-53** SI-18 &nbsp; · &nbsp; **ISO 27701** A.1.3.7, A.1.3.9 &nbsp; · &nbsp; **EU GDPR** 11(2), 15(1), 15(2), 15(3) &nbsp; · &nbsp; **India DPDP** s. 6(9), 11(1)(a), R. 4, 14

</details>

[All questions](README.md#control-p) &nbsp; · &nbsp; [Back to Control-P](#control-p)

## CT.DM-P2

**Can staff retrieve the fields approved for a transfer or disclosure?**

> Data elements can be accessed for transmission or disclosure.

Data Processing Management &nbsp; · &nbsp; [NIST CSWP 40, p. 30](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Specify which records and fields an authorized request may retrieve. Assign a reviewer to resolve exclusions, choose the permitted delivery route and record exactly what was supplied. Provide a way to repeat an incomplete delivery without duplicating it.

**Lead and evidence**

Disclosure lead · Approved request, field selection and delivery receipt.

**How to verify**

Reconcile a delivered package with the approved selection. Check record counts, omitted material, readability and receipt by the intended recipient.

<details>
<summary>Selected references from the master matrix</summary>

**SP 800-53** CA-3 &nbsp; · &nbsp; **ISO 27001** A.5.14 &nbsp; · &nbsp; **ISO 27701** A.1.3.9, A.2.4.3 &nbsp; · &nbsp; **EU GDPR** 15(3), 20(2), 20(4) &nbsp; · &nbsp; **India DPDP** s. 6(9), 11(1)(b), 11(2), R. 4

</details>

[All questions](README.md#control-p) &nbsp; · &nbsp; [Back to Control-P](#control-p)

## CT.DM-P3

**Can an authorized correction reach the right field and its dependent copies?**

> Data elements can be accessed for alteration.

Data Processing Management &nbsp; · &nbsp; [NIST CSWP 40, p. 30](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Identify the authoritative field and every system that reuses it. Set a cutoff for corrections, pass approved changes to dependent copies and require confirmation. Hold any pending transaction that still uses an old value until the discrepancy is resolved.

**Lead and evidence**

Records lead · Correction ticket, change history, downstream acknowledgements and exception queue.

**How to verify**

Follow a correction through the next refresh and a replacement transaction. Compare the final output with the corrected source and reopen any stale copy.

<details>
<summary>Selected references from the master matrix</summary>

**SP 800-53** SI-18(4), SI-18(1) &nbsp; · &nbsp; **ISO 27701** A.1.3.7, A.1.4.4 &nbsp; · &nbsp; **EU GDPR** 5(1)(d), 16 &nbsp; · &nbsp; **India DPDP** s. 7, 8, 12, R. 5

</details>

[All questions](README.md#control-p) &nbsp; · &nbsp; [Back to Control-P](#control-p)

## CT.DM-P4

**Can the right data be located and selected for deletion?**

> Data elements can be accessed for deletion.

Data Processing Management &nbsp; · &nbsp; [NIST CSWP 40, p. 30](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Build a list of places where an authorized deletion must take effect, including search results, attachments and providers. Define how to identify matching records, record lawful holds and route failed requests for retry. Keep a completion record for each destination.

**Lead and evidence**

Records manager · Deletion request, destination list, hold decisions and retry log.

**How to verify**

Trace a completed request across the destination list. Verify that any retained copy has a recorded reason, owner and date for reconsideration.

<details>
<summary>Selected references from the master matrix</summary>

**SP 800-53** SI-12(3), SI-18(2) &nbsp; · &nbsp; **ISO 27001** A.8.10 &nbsp; · &nbsp; **ISO 27701** A.1.3.7, A.1.4.7 &nbsp; · &nbsp; **EU GDPR** 17(1), 17(3) &nbsp; · &nbsp; **India DPDP** s. 8(7)(b), 12(3), R. 14

</details>

[All questions](README.md#control-p) &nbsp; · &nbsp; [Back to Control-P](#control-p)

## CT.DM-P5

**What shows that data due for destruction were actually destroyed?**

> Data are destroyed according to policy.

Data Processing Management &nbsp; · &nbsp; [NIST CSWP 40, p. 30](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Translate the retention schedule into a disposal list for each store and medium. Assign an operator to reconcile records due with removals, approved holds and failures. Require confirmation from providers and schedule unresolved items for another run.

**Lead and evidence**

Retention owner · Schedule, dated disposal results, hold list and provider confirmations.

**How to verify**

Reconcile a due batch to the three possible results. Check that removed items are no longer available for routine use and that no failure disappeared from the count.

<details>
<summary>Selected references from the master matrix</summary>

**SP 800-53** SI-12(3), MP-6 &nbsp; · &nbsp; **ISO 27001** A.8.10, A.7.14 &nbsp; · &nbsp; **ISO 27701** A.1.4.9, A.1.4.6, A.2.4.3 &nbsp; · &nbsp; **EU GDPR** 5(1)(e), 17(1)(a), 17(1)(b), 28(3)(g) &nbsp; · &nbsp; **India DPDP** s. 6, 8, 17, R. 4, 8, 16

</details>

[All questions](README.md#control-p) &nbsp; · &nbsp; [Back to Control-P](#control-p)

## CT.DM-P6

**Can recipients interpret the format we use to transmit data?**

> Data are transmitted using standardized formats.

Data Processing Management &nbsp; · &nbsp; [NIST CSWP 40, p. 30](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Agree with recipients on field definitions, file format, dates, units, encoding and how missing values are represented. Give the specification a revision number. Set a process for approving changes and returning incompatible records to the sender.

**Lead and evidence**

Integration owner · Exchange specification, sample file and recipient validation report.

**How to verify**

Use a sample with an empty field, a date and non-English text. Confirm the receiver preserves each meaning and reports a record it cannot interpret.

<details>
<summary>Selected references from the master matrix</summary>

**ISO 27701** A.1.3.9 &nbsp; · &nbsp; **EU GDPR** 20(1), 20(2) &nbsp; · &nbsp; **India DPDP** s. 6(9), R. 4

</details>

[All questions](README.md#control-p) &nbsp; · &nbsp; [Back to Control-P](#control-p)

## CT.DM-P7

**How do processing permissions travel with or alongside the data?**

> Mechanisms for transmitting processing permissions are established and in place.

Data Processing Management &nbsp; · &nbsp; [NIST CSWP 40, p. 30](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Define how a permission travels with a record or through a separate update. Include the permitted purpose, scope, effective time and decision reference. Require recipients to acknowledge changes and suspend affected uses when instructions are missing or inconsistent.

**Lead and evidence**

Preference service owner · Permission format, change record and recipient acknowledgements.

**How to verify**

Follow a withdrawal from the source to each recipient. Check the order of updates and confirm an older message cannot reinstate the withdrawn choice.

<details>
<summary>Selected references from the master matrix</summary>

**SP 800-53** SC-16, AC-16 &nbsp; · &nbsp; **ISO 27701** A.2.2.3, A.2.2.2 &nbsp; · &nbsp; **EU GDPR** 19, 28(3)(a) &nbsp; · &nbsp; **India DPDP** s. 6(6), 6(9), R. 4

</details>

[All questions](README.md#control-p) &nbsp; · &nbsp; [Back to Control-P](#control-p)

## CT.DM-P8

**Does each transfer contain only what the current permission allows?**

> Mechanisms for transmitting data elements in accordance with processing permissions are established and in place.

Data Processing Management &nbsp; · &nbsp; [NIST CSWP 40, p. 30](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Before each transfer, match the recipient, proposed purpose, people and fields against current permissions. Remove ineligible records and unnecessary fields. Hold unresolved matches and record the decision with the release time and selection criteria.

**Lead and evidence**

Transfer owner · Current permission record, selection rules and release manifest.

**How to verify**

Compare a released sample with permissions at send time. Include a person who withdrew after list preparation and check that restricted fields were omitted.

<details>
<summary>Selected references from the master matrix</summary>

**SP 800-53** AC-21, AC-4 &nbsp; · &nbsp; **ISO 27001** A.5.14, A.8.12 &nbsp; · &nbsp; **ISO 27701** A.1.4.10, A.2.4.4, A.1.4.3 &nbsp; · &nbsp; **EU GDPR** 5(1)(c), 18(2), 44, 46(1) &nbsp; · &nbsp; **India DPDP** s. 6, 7, 10, 16, R. 13, 15

</details>

[All questions](README.md#control-p) &nbsp; · &nbsp; [Back to Control-P](#control-p)

## CT.DM-P9

**Which log fields serve a defined purpose and who reviews their necessity?**

> Log records are determined, documented, implemented, and reviewed in accordance with policy and incorporating the principle of data minimization.

Data Processing Management &nbsp; · &nbsp; [NIST CSWP 40, p. 30](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

State the purpose of each log and the decisions it must support. Approve the minimum event details, limit free text and specify who reviews the log, how often and when entries expire. Assign a route for correcting excessive capture.

**Lead and evidence**

Operations lead · Logging specification, redacted event sample, review notes and retention rule.

**How to verify**

Compare several event types with the approved fields. Check that a reviewer can reconstruct the decision without seeing unnecessary personal details.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** PR.PS-04, DE.CM-03 &nbsp; · &nbsp; **SP 800-53** AU-3(3), AU-11, AU-6 &nbsp; · &nbsp; **ISO 27001** A.8.15, A.8.16 &nbsp; · &nbsp; **ISO 27701** A.3.25 &nbsp; · &nbsp; **EU GDPR** 5(1)(c), 5(1)(e) &nbsp; · &nbsp; **India DPDP** s. 8(5), 8(7)(a), R. 6, 8

</details>

[All questions](README.md#control-p) &nbsp; · &nbsp; [Back to Control-P](#control-p)

## CT.DM-P10

**What demonstrates that technical measures manage processing as intended?**

> Technical measures implemented to manage data processing are tested and assessed.

Data Processing Management &nbsp; · &nbsp; [NIST CSWP 40, p. 31](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Translate each processing rule into an expected result for a normal case, a refusal and a change of choice. Test with representative non-personal records before release and after material changes. Assign defects and repeat the failed cases on the deployed process.

**Lead and evidence**

Quality lead · Test cases, release identifier, defect log and retest results.

**How to verify**

Pick a previously failed case. Match its expected result to the repeat test and verify that the deployed release is the one the reviewer examined.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** ID.IM-02, ID.IM-01 &nbsp; · &nbsp; **SP 800-53** SI-6, CA-2 &nbsp; · &nbsp; **ISO 27001** A.8.29 &nbsp; · &nbsp; **ISO 27701** 9.1 &nbsp; · &nbsp; **AI RMF** MEASURE 2.10, MEASURE 2.1 &nbsp; · &nbsp; **EU GDPR** 25(2), 32(1)(d) &nbsp; · &nbsp; **India DPDP** s. 8(5), 10(2)(c)(iii), R. 6, 13

</details>

[All questions](README.md#control-p) &nbsp; · &nbsp; [Back to Control-P](#control-p)

## CT.DM-P11

**How do people’s privacy preferences affect algorithm design and output review?**

> Stakeholder privacy preferences are included in algorithmic design objectives and outputs are evaluated against these preferences.

Data Processing Management &nbsp; · &nbsp; [NIST CSWP 40, p. 31](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Ask affected groups which uses and outputs they want to control. Convert the choices into design constraints for ranking, recommendations or other automated decisions. Define unacceptable outputs, test representative cases and agree when the team must adjust the design.

**Lead and evidence**

Product and analytics leads · Preference research, design objectives and output evaluations.

**How to verify**

Compare results for people with different preferences, then change a preference and repeat. Investigate outputs that continue to reflect an excluded use.

<details>
<summary>Selected references from the master matrix</summary>

**ISO 27701** A.1.3.11 &nbsp; · &nbsp; **AI RMF** MAP 1.6, GOVERN 5.1, MEASURE 2.10 &nbsp; · &nbsp; **EU GDPR** 22(1), 22(2)(a)–(c), 22(3), 35(3)(a) &nbsp; · &nbsp; **India DPDP** s. 10(2)(c)(iii), R. 13

</details>

[All questions](README.md#control-p) &nbsp; · &nbsp; [Back to Control-P](#control-p)

## CT.DP-P1

**How do we limit observation, linkage across uses and singling people out?**

> Data are processed to limit observability, linkability, and singling out (e.g., data actions take place on local devices, privacy-preserving cryptography).

Disassociated Processing &nbsp; · &nbsp; [NIST CSWP 40, p. 31](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

List which parties can observe events, connect activities across contexts or distinguish one person. Remove common references where the connection is unnecessary, restrict detail and keep processing local where feasible. Document the joins the service still needs.

**Lead and evidence**

Data architect · Observation map, identifier design and approved linkage decisions.

**How to verify**

Inspect two routine outputs from different purposes. Check whether shared references or uncommon combinations still single out a participant beyond the agreed need.

<details>
<summary>Selected references from the master matrix</summary>

**SP 800-53** SI-19, SI-19(4) &nbsp; · &nbsp; **ISO 27001** A.8.11 &nbsp; · &nbsp; **ISO 27701** A.1.4.6 &nbsp; · &nbsp; **EU GDPR** 4(5), 25(1) &nbsp; · &nbsp; **India DPDP** s. 6(9), R. 4

</details>

[All questions](README.md#control-p) &nbsp; · &nbsp; [Back to Control-P](#control-p)

## CT.DP-P2

**What limits the ability to identify people in processed data?**

> Data are processed to limit the identification of individuals (e.g., de-identification privacy techniques, tokenization).

Disassociated Processing &nbsp; · &nbsp; [NIST CSWP 40, p. 31](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Identify which recipients need to know a person's identity. Replace direct identifiers in other outputs, reduce unnecessary detail and keep any matching information separately controlled. Reassess the remaining identification risk before each new use or release.

**Lead and evidence**

Data steward · Transformation specification, release sample and identification risk review.

**How to verify**

Review the proposed output in the recipient's context. Escalate rare combinations or retained identifiers that undermine the intended protection.

<details>
<summary>Selected references from the master matrix</summary>

**SP 800-53** SI-19, SI-19(8) &nbsp; · &nbsp; **ISO 27001** A.8.11, A.8.33 &nbsp; · &nbsp; **ISO 27701** A.1.4.6 &nbsp; · &nbsp; **EU GDPR** 25(1), 32(1)(a) &nbsp; · &nbsp; **India DPDP** s. 8(5), R. 6

</details>

[All questions](README.md#control-p) &nbsp; · &nbsp; [Back to Control-P](#control-p)

## CT.DP-P3

**Which conclusions about people’s behavior can this design avoid revealing?**

> Data are processed to limit the formulation of inferences about individuals’ behavior or activities (e.g., data processing is decentralized, distributed architectures).

Disassociated Processing &nbsp; · &nbsp; [NIST CSWP 40, p. 31](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

List what the service could infer about a person from repeated events. Decide which inferences the purpose requires. Shorten histories, combine events into broader groups or process them locally where possible. Remove unused derived attributes and review downstream reports.

**Lead and evidence**

Analytics lead · Inference inventory, feature decisions and report samples.

**How to verify**

Compare the revised output with the approved purpose. Check whether timing, location or a substitute field still reveals an excluded behavior.

<details>
<summary>Selected references from the master matrix</summary>

**SP 800-53** SI-19(5), SI-19(6) &nbsp; · &nbsp; **AI RMF** MEASURE 2.10 &nbsp; · &nbsp; **India DPDP** s. 9(3)

</details>

[All questions](README.md#control-p) &nbsp; · &nbsp; [Back to Control-P](#control-p)

## CT.DP-P4

**Can we collect or disclose only the fields a particular use needs?**

> System or device configurations permit selective collection or disclosure of data elements.

Disassociated Processing &nbsp; · &nbsp; [NIST CSWP 40, p. 31](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Separate required fields from optional ones at each collection and sharing point. Configure the service to honor individual field choices and provide a usable default. Carry the selection through storage, transfer and later changes of preference.

**Lead and evidence**

Product owner · Field settings, choice screens and downstream record samples.

**How to verify**

Run the service with optional fields off and then enable just one. Compare the stored and disclosed fields with each selection.

<details>
<summary>Selected references from the master matrix</summary>

**SP 800-53** SI-12(1), PT-4(1) &nbsp; · &nbsp; **ISO 27701** A.1.4.2, A.1.4.5 &nbsp; · &nbsp; **EU GDPR** 5(1)(c), 25(2) &nbsp; · &nbsp; **India DPDP** s. 6(1), 7(b), R. 5

</details>

[All questions](README.md#control-p) &nbsp; · &nbsp; [Back to Control-P](#control-p)

## CT.DP-P5

**When can a derived answer replace the underlying value?**

> Attribute values are substituted with derived attribute values (e.g., providing an "age older than" statement rather than the actual age).

Disassociated Processing &nbsp; · &nbsp; [NIST CSWP 40, p. 31](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Identify the decision a recipient needs to make. Where a yes or no answer, range or category is sufficient, derive that value at the source and supply it in place of the underlying detail. Document the rule, refresh interval and exceptions.

**Lead and evidence**

Data product owner · Decision rule, derivation specification and receiving form.

**How to verify**

Test cases on both sides of a threshold. Confirm the answer changes correctly and the original value is absent from the recipient's normal records.

<details>
<summary>Selected references from the master matrix</summary>

**ISO 27701** A.1.4.5 &nbsp; · &nbsp; **EU GDPR** 5(1)(c), 25(2)

</details>

[All questions](README.md#control-p) &nbsp; · &nbsp; [Back to Control-P](#control-p)
