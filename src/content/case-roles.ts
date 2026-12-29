/**
 * Who did what, and who decided (handoff F21 and §7.6: "My role contains the verified role map"; contribution is never decision authority). Each row restates the
 * released case's own wording (its contribution, response, "What I didn't own" and limitations), so the map adds
 * no claim; it is new public copy for owner review. Keyed by stable case slug. A case without an entry shows none.
 */
export type CaseRole = {
  who: string
  /** The owner's own row, marked for readers. */
  mine?: true
  contributed: string
  /** Decision authority in this case, or null when the case records none for this party. */
  decided: string | null
}

export const caseRoles: Readonly<Record<string, readonly CaseRole[]>> = {
  'claims-operations': [
    { who: 'Me, in claims operations and administrative support', mine: true,
      contributed: 'Independently studied claims administrative workload. Traced total-loss documentation problems across three departments and recommended earlier verification. Facilitated the administrator sessions, organized and delivered the roadshow and created training materials.',
      decided: 'None: I didn’t own the decision.' },
    { who: 'Management', contributed: 'Received the evidence about payment timing.', decided: 'Moved the check so adjusters verify before paying.' },
    { who: 'The local manager', contributed: 'Backed the change and formed a training team.', decided: null },
    { who: 'Adjusters', contributed: 'Review photos before payment and consult administrators or the salvage partner when needed.', decided: 'Release payment.' },
    { who: 'The salvage partner', contributed: 'Checks the paperwork when something is uncertain.', decided: 'Decides whether paperwork is sufficient.' },
    { who: 'Administrators', contributed: 'Their practical knowledge, surfaced in the sessions. The claims processors built the paperwork guide from it, collectively.', decided: null },
    { who: 'Trainers', contributed: 'Adapted my materials and deliver the training.', decided: null },
    { who: 'A process team', contributed: 'Produced the later national cover letter.', decided: null },
  ],
}
