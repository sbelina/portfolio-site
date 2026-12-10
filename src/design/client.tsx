import React from 'react'
import { hydrateRoot } from 'react-dom/client'
import { FoundationPage, foundationPages, type FoundationData, type FoundationKind } from './FoundationPage'
import './foundation.css'
import { initCounting } from '../analytics'

const root = document.getElementById('foundation-root')
const kind = root?.dataset.page
/** What the prerender passed the page, if anything (see FoundationData). */
const readData = (): FoundationData => { try { return JSON.parse(document.getElementById('foundation-data')?.textContent || '{}') } catch { return {} } }
if (root && kind && Object.hasOwn(foundationPages, kind)) hydrateRoot(root, <FoundationPage kind={kind as FoundationKind} data={readData()}/> )

// Anonymous usage counts; see src/analytics.ts. Never runs off the live site.
initCounting()
