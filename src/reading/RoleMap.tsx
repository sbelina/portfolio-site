import React from 'react'
import type { CaseRole } from '../content/case-roles'

/**
 * Contribution and decision authority, side by side (handoff F21). A disclosure, so the case opening stays short; it reads
 * the same without JavaScript. "No decision recorded" means the case records none for that party, not that none was
 * made.
 */
export function RoleMap({ roles }: { roles: readonly CaseRole[] }) {
  return <details className="case-roles" id="roles">
    <summary>Who did what, and who decided</summary>
    <ul>{roles.map(role => <li key={role.who} data-mine={role.mine ? 'true' : undefined}>
      <p className="case-roles-who">{role.who}{role.mine ? <span className="case-roles-mine"> · my role</span> : null}</p>
      <dl>
        <div><dt>Contributed</dt><dd>{role.contributed}</dd></div>
        <div><dt>Decided</dt><dd>{role.decided ?? <span className="case-roles-none">No decision recorded in this case</span>}</dd></div>
      </dl>
    </li>)}</ul>
    <p className="case-roles-source">Contribution is not decision authority. <a href="#how-i-know">Source: How I know</a></p>
  </details>
}
