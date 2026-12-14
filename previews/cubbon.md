![Cubbon case study](art/cubbon.jpg)

<p align="center">
  <a href="../README.md"><img src="ui/home.png" alt="Bundle" width="108"></a>
  <a href="https://github.com/KunalCyber/nist-privacy-kit/raw/refs/heads/main/kit/04%20-%20NIST%20Privacy%20Framework%201.1%20-%20Completed%20Implementation%20Example%20-%20Cubbon.xlsx"><img src="ui/save-cubbon.png" alt="Download XLSX 603 KB" width="235"></a>
  <a href="../outcomes/README.md"><img src="ui/index.png" alt="Field Guide" width="146"></a>
</p>

The completed example shows what an implementation record looks like at a point when management has to make a decision. It uses the same worksheets as the [blank implementation workbook](workbook.md). All people, records and events in the case are fictional.

Cubbon Technologies provides payroll and attendance services. Its customers need to pay staff for time worked. For a mobile check-in, payroll needs the time and confirmation that the employee was on site. The employee’s precise location can reveal considerably more, particularly after a shift ends.

## What the team needed to decide

Could Cubbon continue using mobile check-in where a phone regularly lost its signal? A successful online check could establish what reached payroll while the phone was connected. It left open what happened when the phone stored an event and sent it later.

In the downloaded workbook, begin with **How to Use**. Follow the record IDs below across the sheets. In the previews, long registers show their opening rows.

### 1. Trace the data

In [Inventory](sheets/cubbon-04.png), follow the check-in from **I003** to the offline retry in **I004**. Compare both with **I025**, the result supplied to payroll. The diagnostic service and the pay engine receive data for different purposes. Each needs to be examined separately.

### 2. Read the evidence in order

| Evidence | Observation | What the reviewer could conclude |
| --- | --- | --- |
| **E001** · 11 March | An earlier build recorded six locations after clock-out. | The record documents the original problem. Cubbon retired it when the build changed. |
| **E002** · 16 June | All 30 online check-ins sent only the site result. | The test covered connected use. It did not exercise a delayed transfer. |
| **E003** · 25 June | Two retries exposed coordinates after the shift ended. | The current build still disclosed location under the condition that prompted the review. |

### 3. Compare the findings

In **Assessment**, [CT.DP-P5](../outcomes/ct.md#ctdp-p5) was **Met** for the payroll input. [CT.DP-P1](../outcomes/ct.md#ctdp-p1) was **Partial** across the wider location flow. Both findings could stand because the first covered a narrower claim.

**R001** explains the consequence. Someone with access to the retry data could infer where a worker went after a shift, including visits to a home or another regular destination.

### 4. Follow the decision

The test for **A001** required 30 offline checks to produce no logged coordinates and both late captures to trigger alerts before dispatch. The test found two raw locations and missed both alerts. Cubbon reopened the action, withdrew the build and retained signed time sheets where coverage was unreliable.

[![Management review dated 30 June 2027 with open actions and the decision on payroll and scoring](sheets/cubbon-10.png)](sheets/cubbon-10.png)

At the **30 June 2027** review, 99 outcomes had been assessed, three remained pending and one was excluded. Management called for a repeat test by 7 July. It also deferred two EU launches pending partner checks and kept employee scoring offline.

Contrast **A001** with **A002**, a payroll correction that passed independent verification. The comparison shows what evidence allowed the reviewer to close one action and why the other remained open.

<details>
<summary><strong>Browse all 12 worksheets and the records to follow</strong></summary>

Select a sheet to see its opening rows. The downloaded workbook contains the full records, formulas and filters.

| Worksheet | What to look for |
|---|---|
| [Start Here](sheets/cubbon-01.png) | See how the review totals change when results are pending. |
| [How to Use](sheets/cubbon-02.png) | Follow the narrative of the six-month review. |
| [Scope](sheets/cubbon-03.png) | Distinguish live payroll from the synthetic-data pilot. |
| [Inventory](sheets/cubbon-04.png) | Follow the offline check-in from I003 to I004. Compare the payroll input in I025. |
| [Assessment](sheets/cubbon-05.png) | Compare CT.DP-P1 with CT.DP-P5. The two findings cover different parts of the data flow. |
| [Evidence](sheets/cubbon-06.png) | Compare E001–E003. Check the retired test, the online trial and the failed replay. |
| [Profiles](sheets/cubbon-07.png) | See why a conflict in GV.DE-P4 prevents a conclusion. |
| [Risks](sheets/cubbon-08.png) | Read the limits of the temporary acceptance in R012. |
| [Roadmap](sheets/cubbon-09.png) | Compare A001’s failed retest with the independent pass for A002. |
| [Review](sheets/cubbon-10.png) | Read the decision, responsible leads and next review date. |
| [Tiers](sheets/cubbon-11.png) | See which management practices need to change. |
| [Field Guide](sheets/cubbon-12.png) | Look up implementation steps for the selected outcomes. |

</details>

## Apply the method to your service

Start a fresh copy of the [blank workbook](workbook.md). Choose one result you believe the service achieves. Identify the operating condition most likely to change that result and include it in the test. Keep the evidence and decisions from your own assessment separate from the fictional records.

---

[← Bundle](../README.md) &nbsp; · &nbsp; [Next file → Off the Grid](posters.md)
