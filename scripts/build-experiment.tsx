import React from 'react'
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { renderToString } from 'react-dom/server'
import { HiddenWorkPage } from '../src/experiments/hidden-work/HiddenWorkPage'
import { hiddenWork } from '../src/experiments/hidden-work/content'
import { editorialCards, seoHead, siteOrigin, websiteRef } from './seo'

export const hiddenWorkPath = '/experiments/reveal-hidden-work/'

/** Shared by production and isolated fixtures; never imports the private studio. */
export async function prerenderHiddenWork(output: string, fixture: boolean, indexable: boolean) {
  const template = await readFile(`${output}/hidden-work.html`, 'utf8')
  if (!template.includes('<!--experiment-html-->')) throw new Error('Experiment prerender marker missing')
  await mkdir(`${output}/experiments/reveal-hidden-work`, { recursive: true })
  const url = siteOrigin + hiddenWorkPath
  const description = 'An illustrative interaction experiment: reveal the work beneath a simplified process. Read with or without animation.'
  const html = template.replace('<!--seo-head-->', () => seoHead({
    title: `${hiddenWork.title} — Producing Curiosity`, description, route: hiddenWorkPath, indexable,
    image: editorialCards.experiment,
    jsonLd: [{ '@type': 'CreativeWork', '@id': `${url}#experiment`, name: hiddenWork.title,
      url, description, isPartOf: websiteRef, image: siteOrigin + editorialCards.experiment.path }],
  }))
    .replace('<!--experiment-html-->', () => renderToString(<HiddenWorkPage legacy={fixture}/>))
    .replace('<div id="root">', `<div id="root" data-legacy="${fixture}">`)
  await writeFile(`${output}/experiments/reveal-hidden-work/index.html`, html)
  await rm(`${output}/hidden-work.html`)
}
