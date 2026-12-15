/**
 * The instrument contract (PC-WD-04 Creative and Experiential Amendment §12.2, proposed 15 December 2026, for owner
 * review): what an embedded instrument investigates, what the visitor controls, what stays fixed, its model, its
 * inputs, its evidence classification, what its feedback means, its limits, its noninteractive equivalent and its reset.
 *
 * Only the one instrument that already exists is described: "Move the checkpoint" (src/reading/MoveTheCheckpoint.tsx).
 * Each entry restates what that component already does and says; nothing here is a new claim about the case.
 * Specimen copy by Claude, for Sami Belina's review; shown only on Specimen B (/system/compositions/claims-operations/).
 */
export type InstrumentContract = {
  id: string
  title: string
  rows: readonly (readonly [term: string, text: string])[]
}

export const checkpointContract: InstrumentContract = {
  id: 'move-the-checkpoint',
  title: 'Inspect this instrument',
  rows: [
    ['Relationship', 'When a check happens relative to the step that depends on it: here, verifying paperwork relative to releasing payment.'],
    ['Question it makes explorable', 'Where does a problem surface when the next step goes ahead before the check, and where when it waits for it?'],
    ['What you control', 'The order (the next step goes ahead when delivery is recorded, or when the check is done), the kind of problem, and the vocabulary (the claims case or everyday terms).'],
    ['What stays fixed', 'The steps themselves, taken from the released service blueprint, and who decides: moving the check changes when, not who.'],
    ['Model', 'A conceptual order of steps. A problem is found at the check; whatever has already gone ahead before it has to be reopened.'],
    ['Inputs', 'The case’s documented steps, and an everyday translation of them. No counts, rates, durations or costs.'],
    ['Evidence classification', 'Conceptual illustration. The order of the steps is documented; how often each problem happened is not.'],
    ['What its feedback means', 'Where, in this model, the problem is found. It is not a measured outcome of the change.'],
    ['Limits', 'It shows a mechanism, not an effect: rework volume, payment time and cost were not measured, and the two rework observations have different scopes and are never compared.'],
    ['Without interaction', 'Both orders are shown side by side, with the same result text, when JavaScript is not running.'],
    ['Reset', 'Every choice is a native radio button; nothing is stored, and reloading the page restores the first order.'],
  ],
}
