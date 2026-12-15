import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { AtlasProof } from '../src/experiments/atlas/AtlasProof'
import { atlasPath, fixture, fixtureMarker, layoutInput, methodsFrame } from '../src/experiments/atlas/fixture'
import { computeSemanticLayout } from '../src/experiments/atlas/layout'
import { siteFontFaces, siteFontPreloads } from './fonts'
import { atlasDescription } from '../src/content/site-map'
import { compositionPaths } from '../src/public-routes'

/** Writes only the owner-authorized illustrative Atlas, never root files or private content. */
export async function prerenderAtlas(output:string, encounter=false) {
  const input=layoutInput()
  const layout=computeSemanticLayout(input)
  // The site's own typefaces, from the same files the main site loads.
  const fonts=await siteFontFaces(output), preloads=await siteFontPreloads(output)
  const css=(await Promise.all(['src/design/tokens.css','src/components/public-navigation.css','src/components/experiment-note.css','src/design/figure-note.css','src/experiments/atlas/proof.css'].map(file=>readFile(file,'utf8')))).join('\n')
  const styles=fonts+'\n'+css
  const html=(textOnly=false)=>'<!doctype html>\n'+renderToStaticMarkup(<html lang="en" data-edition="current"><head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><meta name="robots" content="noindex, follow"/><meta name="color-scheme" content="light"/>{preloads.map(href=><link key={href} rel="preload" href={href} as="font" type="font/woff2" crossOrigin=""/>)}<title>{`Atlas of Inquiry* — ${textOnly?'text account':'experimental prototype'} · Producing Curiosity`}</title><meta name="description" content={atlasDescription}/><style>{styles}</style></head><body><AtlasProof account={fixture} layout={layout} textOnly={textOnly}/></body></html>)
  const directory=path.join(output,atlasPath.slice(1))
  await mkdir(path.join(directory,'text'),{recursive:true})
  await writeFile(path.join(directory,'index.html'),html())
  await writeFile(path.join(directory,'text/index.html'),html(true))
  // Specimen C (Creative and Experiential Amendment §20, proposed 15 December 2026): the same Atlas, composed optically, for owner review.
  const specimen=path.join(output,compositionPaths.atlas.slice(1))
  await mkdir(specimen,{recursive:true})
  await writeFile(path.join(specimen,'index.html'),'<!doctype html>\n'+renderToStaticMarkup(<html lang="en" data-edition="current"><head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/><meta name="robots" content="noindex, follow"/><meta name="color-scheme" content="light"/>{preloads.map(href=><link key={href} rel="preload" href={href} as="font" type="font/woff2" crossOrigin=""/>)}<title>Atlas of Inquiry* — Specimen C, a composition for review · Producing Curiosity</title><meta name="description" content={atlasDescription}/><style>{styles}</style></head><body><AtlasProof account={fixture} layout={layout} composition="optical" comparison={encounter ? computeSemanticLayout(methodsFrame()) : undefined}/></body></html>))
  await writeFile(path.join(directory,'input.json'),JSON.stringify({illustrative:true,marker:fixtureMarker,input},null,2)+'\n')
  await writeFile(path.join(directory,'layout.json'),JSON.stringify({illustrative:true,marker:fixtureMarker,...layout},null,2)+'\n')
}
