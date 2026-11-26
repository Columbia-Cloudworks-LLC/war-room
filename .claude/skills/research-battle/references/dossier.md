# The research dossier

`research/<briefingId>/dossier.json`. The types and validator are in `scripts/lib/dossier.ts` (`Dossier`, `DossierClaim`, `validateDossier`, `usableClaims`). The quote checker and the corpus validator both read it.

```json
{
  "briefingId": "cannae_216bc__rome",
  "battle": "Battle of Cannae",
  "date": "-0216-08-02",
  "faction": "Rome",
  "decisionMoment": "Varro, commanding on his alternate day, decides at dawn whether to cross the Aufidus and offer battle.",
  "sources": [
    { "sourceId": "polybius_3", "title": "Polybius, Histories, Book 3 (Paton translation)", "url": "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Polybius/3*.html", "publisher": "LacusCurtius, University of Chicago", "kind": "PRIMARY" }
  ],
  "claims": [
    {
      "claimId": "c014",
      "topic": "BELIEF",
      "timeframe": "AT_THE_TIME",
      "text": "Polybius says the consuls commanded on alternate days.",
      "evidence": [{ "sourceId": "polybius_3", "quote": "the two Consuls ... commanded on alternate days", "locator": "3.110" }],
      "risk": "LOW",
      "status": "SOURCED"
    }
  ]
}
```

Dates before the common era use a minus year (astronomical numbering is fine for sorting; the `setting.dateLabel` shows the human form).

## Writing claims

- **One falsifiable statement per claim.** "The 352nd held the coast from the Vire to Arromanches" is one claim; its arrival date is another.
- **No stronger than the quote.** If the source says "about 1600", the claim says "about 1600", not "at 1600". If it says "it is said", the claim is attributed: "Stacey reports, as hearsay, that…".
- **Attribute disputed facts.** "Livy gives 50,000 Roman dead; Polybius 70,000" is a sourced claim; "50,000 died" isn't.
- **Quotes are verbatim**: 8 to 60 words, copied from the page as it reads (translation included). Use `...` to join two fragments of the same passage. Never paraphrase inside `quote`; the checker will fail it, correctly.
- `locator`: chapter, section, page or paragraph number, so a reader can find it.
- `timeframe`: `AT_THE_TIME` = known or believed by this faction at the decision moment. `HINDSIGHT` = known only afterwards, or known only to the enemy. A claim about what the staff *believed* is AT_THE_TIME even when the belief was wrong.

## Risk rubric

**HIGH** (needs three-vote verification before use):
- numbers: strengths, casualties, distances, durations
- clock times and exact dates
- positions and coordinates of units
- motives, intentions, what someone knew or didn't know
- direct quotations of what someone said
- superlatives and firsts: "only", "first", "largest", "decisive"
- anything flagged as disputed by any source
- every claim the decision gate's `groundTruth` or `groundTruthMap` depends on (that's the payoff, and it must be right)

**LOW**: identities and appointments stated plainly by a strong source, well-known places, the broad sequence of events, uncontroversial descriptions.

When unsure, mark HIGH.

## Statuses

- `SOURCED`: has evidence; usable if LOW and its quote checks out.
- `VERIFIED`: three or more votes, at least two SUPPORT; usable if the sourcing is strong enough (see below).
- `CUT`: never used. Always give `cutReason`; the report lists these.

Sourcing strength (`strongEnough`): a HIGH claim needs at least one PRIMARY, OFFICIAL_HISTORY, ACADEMIC or INSTITUTIONAL source, or SECONDARY sources from two different publishers.
