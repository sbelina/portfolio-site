/**
 * Successive lenses over one schematic (owner E09, 9 December 2026; handoff §7.6): "every point reads 'delivered';
 * the next lens splits off the ones that weren't verified; the last shows where the handoff broke. It would be
 * labelled schematic, use no invented numbers and have a text version."
 *
 * The subject is the case's released service blueprint, before view: its stage labels are the stable ids, so the
 * lenses can only point at stages the released case already shows (tests/construction.spec.ts checks this). Each
 * frame adds one idea. The wording restates the released case (blueprint cells, the visual's explanation, the
 * observed condition); it is new public copy for owner review, not a new claim. The intervention (verify before
 * paying) is not a lens: it stays in the separately labelled "Move the checkpoint" explorable that follows.
 */
import type { Frame, SubjectRef } from '../construction/model'

export type CaseLens = Omit<Frame, 'subject'> & {
  /** Step label shown to readers. */
  title: string
  /** Stages (by released label) this lens brings forward; the others stay drawn, quieter. */
  focus: readonly string[]
  /** What the packet mark shows in this lens. */
  attribute: 'delivered' | 'verified' | 'timing'
}

export type CaseLensSet = { id: string; heading: string; intro: string; caveat: string; lenses: readonly CaseLens[]; next: string }

export const claimsLenses: CaseLensSet = {
  id: 'claims-lenses',
  heading: 'One process, three lenses',
  intro: 'The same total-loss paperwork process, before the change, seen three ways. Each lens adds one idea.',
  caveat: 'Schematic: the steps come from the released service blueprint. The marks stand for the process, not for claims, and carry no counts or rates.',
  next: 'What changed afterwards is an intervention, not a lens: move the checkpoint below to see it.',
  lenses: [
    {
      id: 'delivery', title: 'Delivery', operation: 'projection', attribute: 'delivered', focus: ['Mailed back', 'Paid'],
      question: 'What did the claims system show about the returned paperwork?',
      proposition: 'Every packet read “Delivered”. A delivery status records a handoff, and it was recorded as complete.',
      invariantIds: ['total-loss', 'mailed-back', 'paid', 'salvage-review', 'rework'],
      changed: ['Only the delivery status is shown'],
      omitted: ['Whether the paperwork was sufficient', 'When sufficiency was checked'],
      textEquivalent: 'Lens 1, Delivery: every packet of returned paperwork reads “Delivered”. A delivery status records a handoff, and the claim recorded it as complete.',
      caveat: 'Schematic. Marks stand for the process, not for claims.',
    },
    {
      id: 'verification', title: 'Verification', operation: 'analysis', attribute: 'verified', focus: ['Paid', 'Salvage review'],
      question: 'Was delivered paperwork also verified?',
      proposition: 'Verification is a different state: it checks that the paperwork is sufficient. At “Paid” it had not happened yet; the salvage partner decides sufficiency later.',
      invariantIds: ['total-loss', 'mailed-back', 'paid', 'salvage-review', 'rework'],
      changed: ['A second attribute appears: verified or not yet verified'],
      omitted: ['How often paperwork turned out to be insufficient (not measured)'],
      textEquivalent: 'Lens 2, Verification: the same packet now shows a second state. Delivered is not verified: verification checks that the paperwork is sufficient, and at the moment of payment it had not happened yet.',
      caveat: 'Shape, not colour, separates verified from not yet verified. No rate or number is implied.',
    },
    {
      id: 'handoff', title: 'Handoff', operation: 'projection', attribute: 'timing', focus: ['Paid', 'Salvage review', 'Rework'],
      question: 'Where did problems surface?',
      proposition: 'Payment went out before the check, so defects were caught at salvage review, after payment, and sometimes came back as rework after the claim had closed.',
      invariantIds: ['total-loss', 'mailed-back', 'paid', 'salvage-review', 'rework'],
      changed: ['The steps are read in order: the check sits after payment'],
      omitted: ['How long rework took (not measured)', 'Which change later made a difference (several changed together)'],
      textEquivalent: 'Lens 3, Handoff: in order, payment comes before the salvage partner’s sufficiency check. Defects were caught after payment, and customers could be asked to fix paperwork for a claim that looked finished.',
      caveat: 'The order of steps is documented; how often each problem happened is not.',
    },
  ],
}

/** Stable stage id from a released stage label ("Salvage review" → "salvage-review"). */
export const stageId = (label: string) => label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/** The frame a lens performs, without its presentation fields, for checkFrames. */
export const lensFrame = ({ title: _title, focus: _focus, attribute: _attribute, ...frame }: CaseLens, subject: SubjectRef): Frame => ({ ...frame, subject })
