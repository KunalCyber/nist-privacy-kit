![Framework mapping](art/map.jpg)

<p align="center">
  <a href="../README.md"><img src="ui/home.png" alt="Bundle" width="108"></a>
  <a href="https://github.com/KunalCyber/nist-privacy-kit/raw/refs/heads/main/kit/03%20-%20NIST%20Privacy%20Framework%201.1%20-%20Master%20Framework%20Mapping.xlsx"><img src="ui/save-map.png" alt="Download XLSX 211 KB" width="235"></a>
  <a href="../outcomes/README.md"><img src="ui/index.png" alt="Field Guide" width="146"></a>
</p>

Organizations often have evidence from earlier security reviews, privacy assessments or regulatory work. A crosswalk helps a reviewer decide which of those records may answer a question in the Privacy Framework and where the team needs to look further.

This workbook compares the **103 active PF 1.1 outcomes** with seven frameworks, standards and laws. It records the practice each pair shares, the limits of the relationship and what a reviewer still needs to verify. The comparisons reflect the authors’ judgment. They do not establish legal compliance or certification.

## Start with the question you have

**If you have a PF outcome**, copy its identifier from the [assessment](workbook.md) or [Field Guide](../outcomes/README.md). Open the Excel file and select the identifier in **Compare, cell C5**. Read the scope and verification question alongside the reference. The [master matrix](sheets/map-03.png) gives a wider view across all seven sources.

**If you have a control or legal provision**, filter [Framework Mapping](sheets/map-04.png) by source and reference. For a legal provision, use the [EU GDPR](sheets/map-05.png) or [India DPDP](sheets/map-06.png) sheet to check the responsible party, the conditions that matter and any separate legal question. The India sheet also identifies commencement phases.

[![Compare shows the selected outcome, evidence to request, test and related references](sheets/map-02.png)](sheets/map-02.png)

## How much of the evidence can you reuse?

| Match | How to interpret it |
| --- | --- |
| **Close** | The main practice aligns. Confirm the people, roles, systems and period covered by the evidence. |
| **Partial** | Only part of the practice overlaps. Identify the remaining question and obtain evidence for it. |
| **Supports** | A record can inform the review. Further work is needed to demonstrate the outcome. |
| **No link** | The comparison found no sufficiently clear relationship. The matrix shows a dash. Consider applicability independently. |

The **CSF flag** in the matrix identifies wording that NIST marks as identical or adapted. The match grades above express a separate assessment of how two practices relate. The legal sheets also use **Beyond PF** for checks that need consideration in their own right.

### Following one reference

[CT.DP-P5](../outcomes/ct.md#ctdp-p5) concerns the use of a derived answer in place of an underlying value. In [Cubbon’s assessment](cubbon.md), the pay engine needed to know whether a worker was on site. A sample of payroll inputs could establish that payroll received the site result and time. It could tell the reviewer very little about what the phone retained or sent elsewhere.

The workbook links this outcome to **ISO/IEC 27701, A.1.4.5** with a **Supports** grade. Before relying on the same record, check whether the recipient could also obtain the original coordinates through another route. Record the result and its limits in the implementation workbook.

<details>
<summary><strong>Browse all eight worksheets</strong></summary>

Select a sheet to see its opening rows. The downloaded workbook contains the full records, formulas and filters.

| Worksheet | What to look for |
|---|---|
| [Start Here](sheets/map-01.png) | Check the seven sources and the meaning of each match grade. |
| [Compare](sheets/map-02.png) | Inspect one outcome across all seven sources. |
| [Master Matrix](sheets/map-03.png) | Scan all 103 outcomes. A dash means no link was selected. |
| [Framework Mapping](sheets/map-04.png) | Filter by source or reference to find related outcomes. |
| [EU GDPR](sheets/map-05.png) | Review articles, roles, scope and the remaining legal checks. |
| [India DPDP](sheets/map-06.png) | Read Act sections with the Rules, roles and commencement phases. |
| [PF Migration](sheets/map-07.png) | Trace a PF 1.0 finding to its PF 1.1 destinations before reusing evidence. |
| [Sources & Method](sheets/map-08.png) | Check source editions, assumptions and publication links. |

</details>

<details>
<summary><strong>Compare coverage across the seven sources</strong></summary>

An outcome can have several references in the same source. The first two numeric columns count outcomes. The last counts individual references. Separate legal checks marked **Beyond PF** are excluded.

| Source | Outcomes linked | No link | References |
|---|---|---|---|
| CSF 2.0 | 73 | 30 | 111 |
| SP 800-53 | 98 | 5 | 186 |
| ISO 27001 | 81 | 22 | 125 |
| ISO 27701 | 91 | 12 | 151 |
| AI RMF 1.0 | 56 | 47 | 90 |
| EU GDPR | 83 | 20 | 215 |
| India DPDP | 75 | 28 | 151 |

</details>

If you are updating a PF 1.0 assessment, begin with [PF Migration](sheets/map-07.png). Check the new wording and scope before carrying a finding forward. [Sources & Method](sheets/map-08.png) identifies the editions and assumptions used in the comparisons.

---

[← Bundle](../README.md) &nbsp; · &nbsp; [Next file → Cubbon case study](cubbon.md)
