[← All outcomes](README.md) &nbsp; / &nbsp; [Bundle](../README.md) &nbsp; / &nbsp; [Mapping](../previews/mapping.md)

# Protect-P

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
| Data Protection Policies, Processes, and Procedures | [PR.PO-P5](#prpo-p5) · [PR.PO-P7](#prpo-p7) |
| Identity Management, Authentication, and Access Control | [PR.AA-P1](#praa-p1) · [PR.AA-P2](#praa-p2) · [PR.AA-P3](#praa-p3) · [PR.AA-P4](#praa-p4) · [PR.AA-P5](#praa-p5) · [PR.AA-P6](#praa-p6) |
| Data Security | [PR.DS-P1](#prds-p1) · [PR.DS-P2](#prds-p2) · [PR.DS-P3](#prds-p3) · [PR.DS-P8](#prds-p8) · [PR.DS-P9](#prds-p9) · [PR.DS-P10](#prds-p10) |
| Platform Security | [PR.PS-P1](#prps-p1) · [PR.PS-P2](#prps-p2) · [PR.PS-P3](#prps-p3) · [PR.PS-P4](#prps-p4) |
| Technology Infrastructure Resilience | [PR.IR-P1](#prir-p1) · [PR.IR-P2](#prir-p2) · [PR.IR-P3](#prir-p3) · [PR.IR-P4](#prir-p4) |

## PR.PO-P5

**Which findings have led to changes in data protection practice?**

> Improvements to data protection policies, processes, and procedures are identified (e.g., from evaluations, security tests and exercises, execution of policies, processes, and procedures), communicated, and implemented.

Data Protection Policies, Processes, and Procedures &nbsp; · &nbsp; [NIST CSWP 40, p. 32](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Gather findings from routine checks, exercises and service reviews. Identify the protection practice that allowed each problem and assign a change owner. Update the policy and working instructions together, brief affected teams and schedule a repeat check.

**Lead and evidence**

Protection program lead · Findings register, approved revisions and follow-up results.

**How to verify**

Trace a recurring finding to a revised practice. Review a later case to confirm the change was adopted and made a measurable difference.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** ID.IM-01, ID.IM-02, ID.IM-03 &nbsp; · &nbsp; **SP 800-53** CA-5, CA-2 &nbsp; · &nbsp; **ISO 27001** 10.1, A.5.27 &nbsp; · &nbsp; **ISO 27701** 10.1 &nbsp; · &nbsp; **AI RMF** MANAGE 4.2 &nbsp; · &nbsp; **EU GDPR** 24(1), 32(1)(d) &nbsp; · &nbsp; **India DPDP** s. 8(6), R. 7

</details>

[All questions](README.md#protect-p) &nbsp; · &nbsp; [Back to Protect-P](#protect-p)

## PR.PO-P7

**When did teams last exercise and improve response and recovery plans?**

> Incident response and recovery plans are established, communicated, tested, maintained, and improved.

Data Protection Policies, Processes, and Procedures &nbsp; · &nbsp; [NIST CSWP 40, p. 32](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Define who leads the response, who evaluates effects on people and who authorizes recovery. Agree how to work with providers, keep essential services running and communicate decisions. Exercise the plan, assign lessons and issue the revised copy to all participants.

**Lead and evidence**

Continuity lead · Response and recovery plans, exercise record and action list.

**How to verify**

Review an exercise involving an unavailable provider. Confirm the team used current contacts, checked restored records and closed or scheduled each lesson.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** ID.IM-04, GV.SC-08, RC.RP-01 &nbsp; · &nbsp; **SP 800-53** IR-8, CP-2, IR-3, CP-4 &nbsp; · &nbsp; **ISO 27001** A.5.24, A.5.30 &nbsp; · &nbsp; **ISO 27701** A.3.11, A.3.12 &nbsp; · &nbsp; **AI RMF** MANAGE 2.3, GOVERN 6.2, MANAGE 4.3 &nbsp; · &nbsp; **EU GDPR** 32(1)(c), 33(3)–(5) &nbsp; · &nbsp; **India DPDP** s. 8(5), 8(6), R. 6, 7

</details>

[All questions](README.md#protect-p) &nbsp; · &nbsp; [Back to Protect-P](#protect-p)

## PR.AA-P1

**Who manages the identity lifecycle for people, services and devices?**

> Identities and credentials for authorized individuals, services, and hardware are managed by the organization.

Identity Management, Authentication, and Access Control &nbsp; · &nbsp; [NIST CSWP 40, p. 32](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Keep an inventory of authorized people, services and devices with a responsible owner, purpose and review date. Define how identities are issued, changed, renewed and retired. Reconcile the inventory with personnel changes and the service and device registers.

**Lead and evidence**

Identity operations owner · Lifecycle procedures, account inventory and review confirmations.

**How to verify**

Select a departed worker, retired device and discontinued service. Confirm their authorizations ended and any remaining responsibility moved to a named owner.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** PR.AA-01 &nbsp; · &nbsp; **SP 800-53** IA-4, AC-2, IA-5 &nbsp; · &nbsp; **ISO 27001** A.5.16, A.5.17 &nbsp; · &nbsp; **ISO 27701** A.3.8

</details>

[All questions](README.md#protect-p) &nbsp; · &nbsp; [Back to Protect-P](#protect-p)

## PR.AA-P2

**How is identity assurance matched to the interaction and its consequences?**

> Identities are proofed and bound to credentials based on the context of interactions.

Identity Management, Authentication, and Access Control &nbsp; · &nbsp; [NIST CSWP 40, p. 32](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

For each interaction, decide how much assurance is needed about identity given the consequences of a mistake. Specify the approved verification method, minimum information to retain and how the verified identity is associated with the issued credential. Provide an exception route.

**Lead and evidence**

Identity assurance lead · Enrolment rules, minimized decision records and exception reviews.

**How to verify**

Review enrolment and recovery cases for the same service. Confirm each met the agreed assurance level and that staff retained only the required proof.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** PR.AA-02 &nbsp; · &nbsp; **SP 800-53** IA-12 &nbsp; · &nbsp; **ISO 27001** A.5.16 &nbsp; · &nbsp; **ISO 27701** A.3.8 &nbsp; · &nbsp; **EU GDPR** 12(6) &nbsp; · &nbsp; **India DPDP** s. 9(1), R. 10

</details>

[All questions](README.md#protect-p) &nbsp; · &nbsp; [Back to Protect-P](#protect-p)

## PR.AA-P3

**What level of authentication is appropriate for each type of access?**

> Individuals, services, and hardware are authenticated commensurate with risk.

Identity Management, Authentication, and Access Control &nbsp; · &nbsp; [NIST CSWP 40, p. 33](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Classify interactions by the consequences of mistaken authentication. Assign approved authentication requirements to each class for people, services and devices. Give exceptions an owner and expiry date. Review the requirements when duties or service risks change.

**Lead and evidence**

Identity policy owner · Assurance requirements, service sign-off and exception register.

**How to verify**

Compare a routine interaction and a sensitive change with the approved requirements. Confirm the stronger requirement applies where the consequences are greater.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** PR.AA-03 &nbsp; · &nbsp; **SP 800-53** IA-2, IA-3 &nbsp; · &nbsp; **ISO 27001** A.8.5 &nbsp; · &nbsp; **ISO 27701** A.3.23, A.3.8

</details>

[All questions](README.md#protect-p) &nbsp; · &nbsp; [Back to Protect-P](#protect-p)

## PR.AA-P4

**Who is accountable for the protection and verification of identity assertions?**

> Identity assertions are protected, conveyed, and verified.

Identity Management, Authentication, and Access Control &nbsp; · &nbsp; [NIST CSWP 40, p. 33](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Agree which parties may issue and receive identity assertions and which attributes are necessary for each use. Document approved protections, verification responsibilities and handling of unsuccessful checks. Review the agreement after issuer or service changes.

**Lead and evidence**

Identity service owner · Trust agreement, approved attribute list and assurance records.

**How to verify**

Review a successful exchange and a recorded rejection. Confirm the receiving service checked the agreed conditions and retained no unnecessary attributes.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** PR.AA-04 &nbsp; · &nbsp; **SP 800-53** IA-8 &nbsp; · &nbsp; **ISO 27001** A.8.5

</details>

[All questions](README.md#protect-p) &nbsp; · &nbsp; [Back to Protect-P](#protect-p)

## PR.AA-P5

**How do we keep access limited to necessary, compatible duties?**

> Access permissions, entitlements, and authorizations are defined in a policy, managed, enforced, and reviewed, and incorporate the principles of least privilege and separation of duties.

Identity Management, Authentication, and Access Control &nbsp; · &nbsp; [NIST CSWP 40, p. 33](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Define the minimum permissions for each role and identify duties that must stay separate. Require business approval for exceptions, set an end date for temporary rights and assign periodic reviews. Revoke entitlements no longer supported by a current duty.

**Lead and evidence**

Business system owner · Role matrix, entitlement reviews and removal confirmations.

**How to verify**

Compare a transfer and a temporary assignment with current duties. Confirm obsolete rights ended and no one can approve their own restricted transaction.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** PR.AA-05 &nbsp; · &nbsp; **SP 800-53** AC-6, AC-3, AC-5 &nbsp; · &nbsp; **ISO 27001** A.5.18, A.5.3, A.8.2 &nbsp; · &nbsp; **ISO 27701** A.3.9 &nbsp; · &nbsp; **EU GDPR** 29, 32(4) &nbsp; · &nbsp; **India DPDP** s. 8(5), R. 6

</details>

[All questions](README.md#protect-p) &nbsp; · &nbsp; [Back to Protect-P](#protect-p)

## PR.AA-P6

**How is physical access to records and equipment controlled and reviewed?**

> Physical access to data and devices is managed, monitored, and enforced commensurate with risk.

Identity Management, Authentication, and Access Control &nbsp; · &nbsp; [NIST CSWP 40, p. 33](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Classify locations and devices by the information people could see or remove. Agree who may enter, how visitors are supervised and who reviews access. Include shared workspaces, paper storage and equipment awaiting disposal. Review permissions after role changes.

**Lead and evidence**

Facilities manager · Area rules, authorized access list and visitor review records.

**How to verify**

Compare a visit and a recent departure with the applicable rules. Confirm any exception was reviewed and expired permissions were removed.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** PR.AA-06, DE.CM-02 &nbsp; · &nbsp; **SP 800-53** PE-3, PE-6 &nbsp; · &nbsp; **ISO 27001** A.7.2, A.7.4 &nbsp; · &nbsp; **ISO 27701** A.3.20

</details>

[All questions](README.md#protect-p) &nbsp; · &nbsp; [Back to Protect-P](#protect-p)

## PR.DS-P1

**How do we preserve confidentiality, accuracy and availability of stored data?**

> The confidentiality, integrity, and availability of data-at-rest are protected (e.g., encryption).

Data Security &nbsp; · &nbsp; [NIST CSWP 40, p. 33](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Locate working files, databases, archives and local copies. For each, assign an owner and agree who may read or change it, how integrity is checked and when it must be available. Record the approved safeguards and route unresolved exceptions for review.

**Lead and evidence**

Storage owner · Data classification, protection records and availability checks.

**How to verify**

Choose a primary store and a secondary copy. Review evidence of authorized use, change integrity and timely retrieval for both.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** PR.DS-01 &nbsp; · &nbsp; **SP 800-53** SC-28, SC-13 &nbsp; · &nbsp; **ISO 27001** A.8.24, A.7.10 &nbsp; · &nbsp; **ISO 27701** A.3.26, A.3.20 &nbsp; · &nbsp; **EU GDPR** 32(1)(a), 32(1)(b) &nbsp; · &nbsp; **India DPDP** s. 8(5), R. 6

</details>

[All questions](README.md#protect-p) &nbsp; · &nbsp; [Back to Protect-P](#protect-p)

## PR.DS-P2

**How do we protect data and preserve delivery during transfer?**

> The confidentiality, integrity, and availability of data-in-transit are protected (e.g., encryption).

Data Security &nbsp; · &nbsp; [NIST CSWP 40, p. 33](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

List routine and exceptional transfers with the sender, recipient, expected contents and delivery time. Agree approved channels, checks for completeness and handling of interrupted or misdirected deliveries. Assign responsibility for reconciling each transfer.

**Lead and evidence**

Integration manager · Transfer specification, dispatch records and receipt confirmations.

**How to verify**

Reconcile a sent batch to the recipient's record. Follow an interruption through resolution and check that no duplicate or partial delivery was accepted.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** PR.DS-02 &nbsp; · &nbsp; **SP 800-53** SC-8, SC-8(1) &nbsp; · &nbsp; **ISO 27001** A.5.14, A.8.24 &nbsp; · &nbsp; **ISO 27701** A.3.7, A.3.26 &nbsp; · &nbsp; **EU GDPR** 32(1)(b), 32(2) &nbsp; · &nbsp; **India DPDP** s. 8(5), R. 6

</details>

[All questions](README.md#protect-p) &nbsp; · &nbsp; [Back to Protect-P](#protect-p)

## PR.DS-P3

**What happens to the service and its data at every lifecycle transition?**

> Systems/products/services and associated data are managed throughout their life cycle.

Data Security &nbsp; · &nbsp; [NIST CSWP 40, p. 33](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Assign an owner for each service and its data at acquisition, operation, transfer and retirement. Make data handling part of every handoff. At exit, account for retained records, provider copies and outstanding obligations before releasing the owner.

**Lead and evidence**

Asset manager · Lifecycle register, handover record and exit confirmation.

**How to verify**

Start with a retired service. Locate the decision for each remaining data copy and confirm a current owner can still fulfill applicable requests.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** ID.AM-08, GV.SC-10 &nbsp; · &nbsp; **SP 800-53** SA-3, SI-12 &nbsp; · &nbsp; **ISO 27001** A.5.9, A.7.14 &nbsp; · &nbsp; **ISO 27701** A.2.4.3, A.3.21 &nbsp; · &nbsp; **AI RMF** GOVERN 1.7 &nbsp; · &nbsp; **EU GDPR** 5(1)(e), 25(1) &nbsp; · &nbsp; **India DPDP** s. 8(7)(a)–(b)

</details>

[All questions](README.md#protect-p) &nbsp; · &nbsp; [Back to Protect-P](#protect-p)

## PR.DS-P8

**What establishes authenticity and integrity before purchase and use?**

> The authenticity and integrity of hardware and software are assessed prior to acquisition and use.

Data Security &nbsp; · &nbsp; [NIST CSWP 40, p. 33](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Set acceptance criteria for hardware and software before purchase. Require evidence of origin, integrity and approved distribution. Reconcile delivered items with the authorized order and hold discrepancies for qualified review before use.

**Lead and evidence**

Procurement and technology leads · Supplier assurance, purchase approval and acceptance record.

**How to verify**

Sample a device and a software release. Check the reviewed identity matches what entered service and that approval preceded use.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** ID.RA-09 &nbsp; · &nbsp; **SP 800-53** SR-11, SI-7 &nbsp; · &nbsp; **ISO 27001** A.5.21

</details>

[All questions](README.md#protect-p) &nbsp; · &nbsp; [Back to Protect-P](#protect-p)

## PR.DS-P9

**How are data protected while people or services are using them?**

> The confidentiality, integrity, and availability of data-in-use are protected.

Data Security &nbsp; · &nbsp; [NIST CSWP 40, p. 33](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Identify where people or systems view, process and temporarily hold active records. Limit each view to the task, define who may change the values and specify what happens to drafts and temporary outputs. Plan for interrupted work and reconciliation.

**Lead and evidence**

Application owner · Role-specific screen designs, processing rules and interruption records.

**How to verify**

Observe a routine task and a resumed case. Check that unrelated details stay out of view, changes are attributable and the result is complete.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** PR.DS-10 &nbsp; · &nbsp; **ISO 27001** A.8.3 &nbsp; · &nbsp; **ISO 27701** A.3.22 &nbsp; · &nbsp; **EU GDPR** 32(1)(b)

</details>

[All questions](README.md#protect-p) &nbsp; · &nbsp; [Back to Protect-P](#protect-p)

## PR.DS-P10

**Can we restore protected backups when they are needed?**

> Backups of data are created, protected, maintained, and tested.

Data Security &nbsp; · &nbsp; [NIST CSWP 40, p. 34](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

List the records, attachments and configuration needed to restore each service. Set recovery expectations, responsibilities and protection requirements for backup copies. Schedule restoration exercises and reconcile the recovered contents against a dated inventory.

**Lead and evidence**

Recovery lead · Backup inventory, completion history and restore reconciliation.

**How to verify**

Compare a completed restore with the expected records and attachments. Confirm the team can use the recovered data within the agreed time and investigate omissions.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** PR.DS-11, RC.RP-03 &nbsp; · &nbsp; **SP 800-53** CP-9, CP-9(1), CP-9(2) &nbsp; · &nbsp; **ISO 27001** A.8.13 &nbsp; · &nbsp; **ISO 27701** A.3.24 &nbsp; · &nbsp; **EU GDPR** 32(1)(c), 32(1)(d) &nbsp; · &nbsp; **India DPDP** s. 8(5), R. 6

</details>

[All questions](README.md#protect-p) &nbsp; · &nbsp; [Back to Protect-P](#protect-p)

## PR.PS-P1

**How do teams keep operational settings aligned with approved configurations?**

> Configuration management practices are established and applied.

Platform Security &nbsp; · &nbsp; [NIST CSWP 40, p. 34](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Agree an approved configuration for each service, including privacy defaults, retention and sharing settings. Record the owner, review interval and change authority. Compare actual settings with the approved record after changes and give each exception an expiry date.

**Lead and evidence**

Configuration manager · Approved baseline, change history and exception decisions.

**How to verify**

Check a recently changed service against the approved baseline. Trace each difference to a decision and verify that temporary exceptions ended on time.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** PR.PS-01 &nbsp; · &nbsp; **SP 800-53** CM-2, CM-3, CM-6 &nbsp; · &nbsp; **ISO 27001** A.8.9, A.8.32 &nbsp; · &nbsp; **EU GDPR** 25(2)

</details>

[All questions](README.md#protect-p) &nbsp; · &nbsp; [Back to Protect-P](#protect-p)

## PR.PS-P2

**Which software must be maintained, replaced or retired first?**

> Software is maintained, replaced, and removed commensurate with risk.

Platform Security &nbsp; · &nbsp; [NIST CSWP 40, p. 34](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Keep a software list with service dependencies, support status and responsible owners. Prioritize maintenance and replacement by consequences for people and service availability. Set deadlines for unsupported products and plan data migration and retirement checks.

**Lead and evidence**

Software owner · Maintenance schedule, support dates, replacement plan and retirement evidence.

**How to verify**

Follow an end-of-support item to its replacement or authorized exception. Check that associated records remained usable and obsolete copies were handled.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** PR.PS-02 &nbsp; · &nbsp; **SP 800-53** SA-22, SI-2 &nbsp; · &nbsp; **ISO 27001** A.8.8, A.8.19 &nbsp; · &nbsp; **AI RMF** MANAGE 3.2

</details>

[All questions](README.md#protect-p) &nbsp; · &nbsp; [Back to Protect-P](#protect-p)

## PR.PS-P3

**How do we decide when to service, replace or withdraw equipment?**

> Hardware is maintained, replaced, and removed commensurate with risk.

Platform Security &nbsp; · &nbsp; [NIST CSWP 40, p. 34](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Record the location, owner, support period and data handled by each device class. Prioritize replacement using service dependency and exposure. Document custody during repair, transfer and disposal. Reconcile retired devices with their data disposition.

**Lead and evidence**

Hardware custodian · Asset register, repair history, transfer receipts and disposal records.

**How to verify**

Follow a repaired device and a retired device through custody records. Confirm who accepted each handoff and how the information on the device was handled.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** PR.PS-03 &nbsp; · &nbsp; **SP 800-53** MA-2, SR-12 &nbsp; · &nbsp; **ISO 27001** A.7.13, A.7.14

</details>

[All questions](README.md#protect-p) &nbsp; · &nbsp; [Back to Protect-P](#protect-p)

## PR.PS-P4

**What establishes that only approved software can be installed and run?**

> Installation and execution of unauthorized software are prevented.

Platform Security &nbsp; · &nbsp; [NIST CSWP 40, p. 34](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Maintain a list of permitted software and an approval route for new tools. Assign responsibility for preventing unauthorized installation and use, reviewing exceptions and removing permissions when they expire. Include temporary staff and managed devices in the scope.

**Lead and evidence**

Endpoint management lead · Approved catalog, enforcement reports and exception decisions.

**How to verify**

Compare a recent software inventory with the approved list. Follow a recorded refusal and an expired exception to confirm the restrictions were applied.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** PR.PS-05 &nbsp; · &nbsp; **SP 800-53** CM-7, CM-11 &nbsp; · &nbsp; **ISO 27001** A.8.19, A.8.7

</details>

[All questions](README.md#protect-p) &nbsp; · &nbsp; [Back to Protect-P](#protect-p)

## PR.IR-P1

**Who confirms that only authorized use of each environment is permitted?**

> Networks and environments are protected from unauthorized logical access and usage.

Technology Infrastructure Resilience &nbsp; · &nbsp; [NIST CSWP 40, p. 34](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Define which people and services may use each environment and for what purpose. Assign approval and review duties at the boundaries between environments. Record time-limited exceptions and require owners to confirm that access still matches the service need.

**Lead and evidence**

Infrastructure owner · Environment register, access decisions and periodic review results.

**How to verify**

Compare the approved population with the latest access review for a sensitive environment. Resolve unexplained use and confirm expired exceptions were closed.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** PR.IR-01 &nbsp; · &nbsp; **SP 800-53** SC-7 &nbsp; · &nbsp; **ISO 27001** A.8.20, A.8.22 &nbsp; · &nbsp; **EU GDPR** 32(2) &nbsp; · &nbsp; **India DPDP** s. 8(5), R. 6

</details>

[All questions](README.md#protect-p) &nbsp; · &nbsp; [Back to Protect-P](#protect-p)

## PR.IR-P2

**Which environmental events could affect the assets and data we depend on?**

> The organization’s technology assets, including associated data, are protected from environmental threats.

Technology Infrastructure Resilience &nbsp; · &nbsp; [NIST CSWP 40, p. 34](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Identify environmental events that could damage or interrupt each location holding data. Include outsourced facilities and portable equipment. Assign protective measures, inspection intervals and continuity responsibilities. Record any reliance on a provider's arrangements.

**Lead and evidence**

Facilities and continuity leads · Site assessment, maintenance history and provider assurance.

**How to verify**

Review a site inspection or exercise against the expected safeguards. Confirm any defect affecting records or availability received an owner and follow-up check.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** PR.IR-02 &nbsp; · &nbsp; **SP 800-53** PE-15, PE-13, PE-14 &nbsp; · &nbsp; **ISO 27001** A.7.5, A.7.11

</details>

[All questions](README.md#protect-p) &nbsp; · &nbsp; [Back to Protect-P](#protect-p)

## PR.IR-P3

**Can the service meet resilience commitments during disruption and routine use?**

> Mechanisms are implemented to achieve resilience requirements in normal and adverse situations.

Technology Infrastructure Resilience &nbsp; · &nbsp; [NIST CSWP 40, p. 34](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Define what must keep working during disruption and what delay or data loss is tolerable. Agree on alternate arrangements, who can activate them and how records will be reconciled on return. Exercise normal and degraded operations with service partners.

**Lead and evidence**

Resilience lead · Service objectives, continuity procedures and exercise results.

**How to verify**

Trace cases started before and during disruption through recovery. Check that important requests survived, duplicate work was reconciled and service targets were met.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** PR.IR-03, RC.RP-05 &nbsp; · &nbsp; **SP 800-53** CP-2, CP-10 &nbsp; · &nbsp; **ISO 27001** A.8.14, A.5.29 &nbsp; · &nbsp; **AI RMF** MEASURE 2.7, GOVERN 6.2 &nbsp; · &nbsp; **EU GDPR** 32(1)(b), 32(1)(c) &nbsp; · &nbsp; **India DPDP** s. 8(5), R. 6

</details>

[All questions](README.md#protect-p) &nbsp; · &nbsp; [Back to Protect-P](#protect-p)

## PR.IR-P4

**How do capacity decisions protect access when demand rises?**

> Adequate resource capacity to ensure availability is maintained.

Technology Infrastructure Resilience &nbsp; · &nbsp; [NIST CSWP 40, p. 34](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.40.pdf)

**How to implement**

Estimate demand during ordinary work, peaks and recovery. Compare demand with available processing, storage and staff capacity. Set warning thresholds, name the person who can add capacity and agree which essential services take priority when resources are scarce.

**Lead and evidence**

Service manager · Capacity forecast, utilization history and escalation decisions.

**How to verify**

Compare a peak period with the forecast. Check whether the team acted in time to maintain service and cleared any backlog without losing requests.

<details>
<summary>Selected references from the master matrix</summary>

**CSF 2.0** PR.IR-04, ID.AM-05 &nbsp; · &nbsp; **SP 800-53** CP-2(2) &nbsp; · &nbsp; **ISO 27001** A.8.6

</details>

[All questions](README.md#protect-p) &nbsp; · &nbsp; [Back to Protect-P](#protect-p)
