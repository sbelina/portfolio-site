import React from 'react'
import { families, records } from '../reading/discovery/examples'
import { CheckpointField } from './CheckpointField'

// Optical surfaces sampled along a parameter, never a sequence of observations.
// The same rule draws the still in Work and both states of the corresponding study.
const round = (x: number) => Math.round(x * 10) / 10
function strands(count: number, draw: (t: number, i: number) => React.ReactNode) {
  return Array.from({ length: count }, (_, i) => draw(i / (count - 1), i))
}
function pin(x: number, y: number, color = 'var(--signal)') {
  return <g transform={'translate(' + x + ' ' + y + ')'} stroke={color}>
    <circle r="16" opacity=".45"/><circle r="7" fill={color}/><circle r="3" fill="var(--ink)" stroke="none"/>
  </g>
}

function label(x:number,y:number,text:string) {
  return <text x={x} y={y} textAnchor="middle" fill="var(--ink)" fontSize="25" fontWeight="520">{text}</text>
}

// A softly illuminated plane. Keep paint resources out of the site's fragment index.
function halo(rx:number,ry:number) {
  return strands(16,(t,i)=><ellipse key={i} rx={round(rx*t)} ry={round(ry*t)} fill="var(--holds)" opacity=".048"/>)
}

// These index entries reproduce the public sources-to-binder step, in order.
// No source-to-section mapping is recorded.
export const binderIndex = ['Requests','Documents','Processes','Assignments','Supplies','New-hire support','Events','Office pages','Questions']
export const sourceTypes = ['Email','Print','Training','Documents','Spreadsheets','Templates']

function Weave({ slug, active }: {slug: string; active: boolean}) {
  switch (slug) {
    case 'brand-research':
      return <>{[false,true].map(second => <g key={String(second)} transform={second ? 'translate(0 385) scale(1 -1)' : undefined}>
        {strands(43,(t,i) => <path key={i} stroke={'hsl(' + round((second?243:193)+47*t) + ' 95% 74%)'} opacity={i%7 ? .48 : .96}
          d={'M8 '+round(191+82*t)+' C142 '+round(66-78*t)+' 205 '+round(435-222*t)+' 316 190 S500 '+round(16+144*t)+' 592 '+round(212-64*t)}/>)}
      </g>)}{pin(316,192)}</>
    case 'enterprise-ai':
      return <>
        {records.map(({id,g,j}) => {
          const x=32+(id%5)*42, y=34+Math.floor(id/5)*43+(id%5)*3, end=38+44*g
          return <g key={id} stroke={'hsl('+ (176+g*14) +' 90% 73%)'}>
            <path d={'M'+x+' '+y+' C325 '+(y-j*16)+' 305 '+(end+47-j*22)+' 526 '+end} opacity=".66"/>
            <ellipse cx={x} cy={y} rx="12" ry="6" transform={'rotate('+(id*67%180)+' '+x+' '+y+')'} fill="var(--paper)"/>
          </g>
        })}
        {families.map(([name],i) => <g key={name} transform={'translate(526 '+(38+i*44)+')'}>
          {halo(50,20)}{pin(0,0,'var(--holds)')}
        </g>)}
      </>
    case 'civic-service':
      return <>
        {label(300,46,'Where can I register?')}
        {[false,true].map((second,i)=><g key={i}>
          {label(92,second?305:124,second?'Volunteer':'Flyer')}
          {strands(11,(u,j)=><path key={j} stroke={second?'var(--unresolved)':'var(--holds)'} opacity={.45+u*.55}
            d={'M92 '+(second?264:155)+' C240 '+(second?265+55*u:155-55*u)+' 265 210 417 210'}/>)}
          {pin(92,second?264:155,'var(--ink)')}
        </g>)}
        <g stroke="var(--holds)" strokeWidth="2">
          <path d="M418 121H520L550 151V286H418ZM520 121V151H550"/>
          <path d="M444 173H522M444 196H522M444 219H480M444 258H522"/>
        </g>
        {pin(418,210)}{label(466,331,'Official form')}
      </>
    case 'accessibility-ai':
      return <>
        <g stroke="var(--holds)" strokeWidth="4">
          <circle cx="139" cy="161" r="66"/><path d="M106 162l22 22 46-52"/>
        </g>
        {label(139,277,'Code restored')}
        <g stroke="var(--unresolved)" strokeWidth="3">
          <path d="M277 74V332M315 93H361V139H315Z"/><circle cx="338" cy="199" r="23"/>
        </g>
        {label(450,126,'Focus')}{label(450,209,'Break')}
        {active && <path stroke="var(--signal)" strokeWidth="3" d="M310 244H563"/>}
        {label(440,282,'Can people tell')}{label(440,316,'them apart?')}
      </>
    case 'telematics':
      return <>
        {[0,1,2,3,4].map(i=><circle data-participant={i} key={i} cx={208+i*46} cy="45" r="10" fill="var(--ink)"/>)}
        <path stroke="var(--muted)" d="M300 109V346"/>
        {[false,true].map((program,i)=>{
          const x = program ? 450 : 150
          return <g key={i}>
            {label(x,135,program?'Recommend it?':'Usable app?')}
            <text x={x} y="230" textAnchor="middle" fill={program?'var(--unresolved)':'var(--holds)'} style={{fontSize:56}}>{program?'≈ −20':'≈ 70'}</text>
            {label(x,295,program?'NPS · −100 to 100':'SUS · 0 to 100')}
            {active===program && <path d={'M'+(x-95)+' 329h190'} stroke="var(--signal)" strokeWidth="3"/>}
          </g>
        })}
      </>
    case 'operational-friction':
      return <>
        {label(147,52,active?'One shortcut':'Repeated text')}
        {[0,1,2].map(i=><g key={i} style={{transform:'translateY('+(active?175:92+i*83)+'px)'}}>
          <rect x="30" width="230" height="52" rx="4" stroke="var(--holds)" strokeWidth="2" fill="var(--paper)"/>
          {label(145,35,'Text A')}
        </g>)}
        <path stroke="var(--muted)" d="M293 36V355"/>
        {label(448,52,'Human inputs')}
        {[95,143,191,239,287].map((y,i)=><g key={y}>
          <g strokeWidth="2.5" stroke="var(--unresolved)">{i<2?<rect data-field="security" x="324" y={y-13} width="26" height="26"/>:<circle data-field="choice" cx="337" cy={y} r="14"/>}</g>
          {label(459,y+8,i<2?'Security '+(i+1):'Choice '+(i-1))}
        </g>)}
        {label(448,356,'Final review')}
      </>
    case 'knowledge-binder':
      return <>
        {label(300,44,active?'Help a new hire · Task index':'Help a new hire · Sources')}
        {(active?binderIndex:sourceTypes).map((section,i)=>{
          const x=i%2?449:151, y=106+54*Math.floor(i/2)
          return <g key={section}>
            {section==='New-hire support'&& <rect x={x-131} y={y-32} width="262" height="46" rx="2" stroke="var(--signal)" strokeWidth="3"/>}
            {label(x,y,section)}
          </g>
        })}
        {!active && <path stroke="var(--holds)" strokeWidth="2" d="M300 76V245"/>}
      </>
    case 'knowledge-publishing':
      return <>
        {label(300,48,active?'Match by reporting period':'Match exact spelling')}
        {[false,true].map((other,i)=><g key={i}>
          {label(100,other?260:134,other?'q1, 2020':'q1_2020')}
          <path d={'M189 '+(other?251:125)+' C297 '+(other?251:125)+' 296 '+(active?188:other?251:125)+' 401 '+(active?188:other?251:125)}
            stroke={other&&!active?'var(--muted)':'var(--holds)'} strokeWidth="3" strokeDasharray={other&&!active?'6 8':undefined}/>
        </g>)}
        {pin(401,active?188:125)}{label(503,active?197:134,'Quarter 1')}
        {!active && label(503,260,'Missed')}
        {label(300,349,'Project or period?')}
      </>
    default: return null
  }
}

const legends:Record<string,string> = {
  'brand-research':'Two questions about one belief. The curves illustrate separation, not survey results.',
  'enterprise-ai':'38 proposals, eight challenges. The requests, group sizes and connections here are illustrative.',
  'civic-service':'Reconstruction · A flyer or a volunteer could lead to the same state application. Completion is unknown.',
  'accessibility-ai':'The agent restored the code. Could people distinguish the states? That question remained open.',
  'telematics':'Five marks stand for the same five participants and do not encode scores. App usability (SUS ≈ 70, 0 to 100) and program recommendation (NPS ≈ −20, −100 to 100) use separate scales. Reasons for leaving remain open.',
  'operational-friction':'Illustrative form · One shortcut fills repeated text. Two security inputs, three choices and final review stay with the person.',
  'knowledge-binder':'The team maintains nine sections, including new-hire support. Six source types are documented without individual mappings.',
  'knowledge-publishing':'Illustrative tags · An exact search for q1_2020 misses q1, 2020. Group them only if both identify the reporting period.',
  'claims-operations':'An incomplete file could be paid before review. Checking first allows a hold for correction.'
}

export function InquiryPlate({slug,active=true,caption=true}:{slug:string;active?:boolean;caption?:boolean}) {
  return <div className="inquiry-plate" data-plate={slug}>
    {slug==='claims-operations'?<CheckpointField view="act" wait={active} missing/>:
      <svg aria-hidden="true" focusable="false" viewBox="0 0 600 390" fill="none">
        <Weave slug={slug} active={active}/>
      </svg>}
    {caption && <p>{legends[slug]}</p>}
  </div>
}
