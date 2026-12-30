// Both demonstrations vary one condition at a time. Pickup is held fixed.
export const releaseRule = (verifyFirst: boolean, missing: boolean) => ({
  held: verifyFirst && missing,
  explanation: verifyFirst
    ? missing ? 'The adjuster holds payment while the customer corrects the paperwork.'
      : 'The paperwork meets the partner’s requirements. With the vehicle picked up and other conditions met, the adjuster can release payment.'
    : missing ? 'The adjuster releases payment. The partner then finds the gap. Administrators follow up with the customer.'
      : 'The adjuster releases payment before the partner confirms sufficiency.',
})
export const handoffScope = 'Illustrative file. Assume pickup is complete. Eligibility and tracking requirements are met. In the adopted process an adjuster checks a photo and asks the salvage partner when uncertain. Leadership moved verification before payment. Training now clarifies that practice.'
