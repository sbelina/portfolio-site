import { strand, watchFigure } from './figure-motion'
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

// Filaments are samples of a surface, never counts. A case that represents
// individuals (proposals, people or fields) draws those separately.
const violet = 'var(--discovery-agreement)'
const cobalt = 'var(--discovery-influence)'
function ribbon(color: string, curve: (u:number) => string, count = 21) {
  return <g data-ribbon="" stroke={color}>{strands(count, (u,i) =>
    <path key={i} pathLength="1" style={strand(u)} d={curve(u)} opacity={i%7 ? .34 : .9} strokeWidth={i%7 ? 1 : 1.6}/>
  )}</g>
}

// A cross-section through the investigation, distinct from its interactive
// study. All labels and qualifications also have a visible text equivalent.
function Transition({slug}: {slug:string}) {
  switch (slug) {
    case 'brand-research':
      return <>
        {[false,true].map((second,i) => <g key={i} transform={second?'translate(0 252) scale(1 -1)':undefined}>
          {ribbon(second ? cobalt : violet, t => 'M4 '+round(75+102*t)+' C90 '+round(230-208*t)+' 171 '+round(26+200*t)+' 251 126 S401 '+round(-14+136*t)+' 579 72',36)}
          {pin(579,72,second?cobalt:violet)}
        </g>)}
        {pin(251,126)}
        {label(462,33,'Agreement')}{label(457,239,'Reported influence')}
      </>
    case 'enterprise-ai':
      return <>
        {records.map(({g,j,id}) => {
          const x=15+26*(id%3), y=18+id*5.8, end=27+28*g
          return <g key={id} stroke={'var(--discovery-thread-'+g+')'} opacity={g===0?1:.55}>
            <circle cx={x} cy={y} r="4" fill="var(--paper)"/>
            <path style={strand(g/7)} d={'M'+(x+4)+' '+y+' C221 '+y+' 196 '+(end+(2-j)*25)+' 399 '+end} strokeWidth={g===0?2.6:1.3}/>
          </g>
        })}
        {families.map(([name],g)=><g key={name}>
          <circle cx="399" cy={27+28*g} r="7" fill={'var(--discovery-thread-'+g+')'}/>
          <text x="427" y={35+28*g}>{name}</text>
        </g>)}
      </>
    case 'telematics':
      return <>
        {label(115,53,'App usability')}{label(457,53,'Recommend program?')}
        {[false,true].map((right,i) => <g key={i} transform={right?'translate(600 0) scale(-1 1)':undefined}>
          {ribbon(right ? violet : cobalt, t => 'M278 130 C190 '+round(18+220*t)+' 135 '+round(228-196*t)+' 17 130')}
          {pin(18,130,right?violet:cobalt)}
        </g>)}
        {[0,1,2,3,4].map(i=><circle key={i} cx="300" cy={86+22*i} r="6" fill="var(--ink)"/>)}
        {label(115,214,'SUS ≈ 70')}{label(457,214,'NPS ≈ −20')}
      </>
    case 'accessibility-ai':
      return <>
        <g transform="translate(133 101)">
          {strands(23,(u,i)=><ellipse key={i} rx="64" ry={round(37+25*u)} transform={'rotate('+round(130*u)+')'} stroke={cobalt} opacity={.3+u*.5}/>)}
          <path d="M-21 0l15 16 30-35" stroke="var(--ink)" strokeWidth="5"/>
        </g>
        {ribbon(violet, t => 'M231 101 C279 '+round(26+150*t)+' 286 '+round(187-170*t)+' 349 101',15)}
        <g stroke={violet} strokeWidth="3">
          <rect x="376" y="78" width="46" height="46"/><circle cx="535" cy="101" r="24"/>
        </g>
        {label(133,211,'Code restored')}{label(399,174,'Focus')}{label(535,174,'Break')}
        {label(465,221,'Distinguishable?')}
      </>
    case 'operational-friction':
      return <>
        {[50,126,202].map(y=><g key={y}>
          {label(53,y+8,'Text A')}
          {ribbon(cobalt, t=>'M104 '+y+' C216 '+round(y-55+110*t)+' 209 '+round(203-154*t)+' 317 126',13)}
        </g>)}
        {pin(317,126)}
        {label(352,188,'Shortcut')}
        <path d="M434 29V223" stroke="var(--muted)" strokeDasharray="3 6"/>
        <g transform="translate(509 48)" stroke={violet} strokeWidth="2.5">
          {[-21,21].map(x=><rect key={x} x={x-12} width="24" height="24"/>)}
          {[-40,0,40].map(x=><circle key={x} cx={x} cy="72" r="13"/>)}
        </g>
        {label(508,185,'Human')}{label(508,216,'inputs')}
      </>
    case 'knowledge-binder':
      return <>
        {sourceTypes.map((name,i)=><g key={name} transform={'translate('+(36+i*29)+' '+(59+((i*71)%140))+') rotate('+(i*18-41)+')'}>
          <path d="M-23 -35H23V35H-23Z" fill="var(--paper)" stroke={cobalt} strokeWidth="2"/>
          <path d="M-14 -23H12M-14 -13H6" stroke={cobalt}/>
        </g>)}
        {binderIndex.map((name,i)=><g key={name} transform={'translate(340 184) rotate('+(-78+10*i)+')'}>
          <path style={strand(i/8)} d="M0 0Q11 -36 93 -123L159 -123Q13 -26 0 0" stroke={name==='New-hire support'?'var(--signal)':violet}
            strokeWidth={name==='New-hire support'?4:1.6} fill={name==='New-hire support'?'var(--signal)':'var(--paper)'} fillOpacity=".28"/>
        </g>)}
        {pin(340,184)}{label(130,239,'Six source types')}{label(438,239,'Nine sections')}
      </>
    case 'knowledge-publishing':
      return <>
        {[false,true].map((variant,i)=><g key={i}>
          {label(89,variant?198:70,variant?'q1, 2020':'q1_2020')}
          {ribbon(variant?violet:cobalt,t=>'M159 '+(variant?190:62)+' C275 '+round((variant?143:15)+94*t)+' 322 '+round((variant?235:17)+(variant?-112:112)*t)+' 435 126')}
        </g>)}
        {pin(435,126)}{label(524,134,'Quarter 1')}
      </>
    default: return null
  }
}

const transitionNotes: Record<string,string> = {
  'brand-research': 'Two questions about one belief. The strands illustrate the distinction, not survey results.',
  'enterprise-ai': 'Illustrative grouping. A directory and a search box can both help someone find a source. The names and connections are invented.',
  'telematics': 'Five people. App usability (SUS ≈ 70) and program recommendation (NPS ≈ −20) have different scales. The marks identify people, not scores.',
  'accessibility-ai': 'Restoring code left a question for people. Could they tell Focus from Break?',
  'operational-friction': 'Illustrative shortcut. Two security inputs and three choices still require a person.',
  'knowledge-binder': 'The public account identifies six source types and nine sections without mapping one to the other.',
  'knowledge-publishing': 'Illustrative lookup. Group q1_2020 and q1, 2020 only when both refer to the reporting period.'
}

export function CaseTransition({slug}: {slug:string}) {
  if (!transitionNotes[slug]) return null
  return <div ref={watchFigure} className="case-transition" data-transition={slug}>
    <svg viewBox="0 0 600 252" aria-hidden="true" focusable="false" fill="none"><Transition slug={slug}/></svg>
    <p className="pc-ba-caption">{transitionNotes[slug]}
      {slug==='enterprise-ai' && <span className="pc-sr-only"> Illustrative tasks: {families.map(([name])=>name).join(', ')}.</span>}
    </p>
  </div>
}

function Weave({ slug, active, request }: {slug: string; active: boolean; request?: number}) {
  switch (slug) {
    case 'brand-research':
      return <>{[false,true].map(second => <g key={String(second)} transform={second ? 'translate(0 385) scale(1 -1)' : undefined}>
        {strands(43,(t,i) => <path key={i} pathLength="1" style={strand(t)} stroke={'hsl(' + round((second?243:193)+47*t) + ' 95% 74%)'} opacity={i%7 ? .48 : .96}
          d={'M8 '+round(191+82*t)+' C142 '+round(66-78*t)+' 205 '+round(435-222*t)+' 316 190 S500 '+round(16+144*t)+' 592 '+round(212-64*t)}/>)}
      </g>)}{pin(316,192)}</>
    case 'enterprise-ai': {
      const focus = records.find(r => r.id === request)
      // Keep the 38 origins and eight destinations fixed as the reader
      // follows one example. Only the selected thread is brought forward.
      const order = focus ? [...records.filter(r => r !== focus), focus] : records
      return <>
        {order.map(({id,g,j}) => {
          const x=32+(id%5)*42, y=34+Math.floor(id/5)*43+(id%5)*3, end=38+44*g
          const traced = id === request
          const path = 'M'+x+' '+y+' C325 '+(y-j*16)+' 305 '+(end+47-j*22)+' 526 '+end
          return <g key={id} data-request={id} data-traced={traced || undefined}
            stroke={traced?'var(--signal)':'var(--discovery-thread-'+g+')'}
            opacity={!focus || traced ? 1 : focus.g===g ? .86 : .22}>
            {traced && <path d={path} opacity=".22" strokeWidth="14"/>}
            <path style={strand(g/7)} d={path} opacity={traced?1:.82} strokeWidth={traced?4:1.55}/>
            <ellipse cx={x} cy={y} rx="12" ry="6" transform={'rotate('+(id*67%180)+' '+x+' '+y+')'} fill="var(--paper)"/>
            {traced && <>{pin(x,y)}<circle cx={x} cy={y} r="19" fill="var(--paper)"/>
              <text x={x} y={y+8} textAnchor="middle" stroke="none">{String(id+1).padStart(2,'0')}</text></>}
          </g>
        })}
        {families.map(([name],i) => <g key={name} transform={'translate(526 '+(38+i*44)+')'}>
          {(!focus || focus.g===i) && halo(50,20)}{pin(0,0,focus?.g===i?'var(--signal)':'var(--discovery-thread-'+i+')')}
          {focus?.g===i && <><rect x="-117" y="-18" width="94" height="36" fill="var(--paper)"/>{label(-70,8,name)}</>}
        </g>)}
      </>
    }
    case 'civic-service':
      return <>
        {label(300,46,'Where can I register?')}
        {[false,true].map((second,i)=>{
          const y=second?276:136
          return <g key={i}>
            {label(94,second?328:100,second?'Volunteer':'Flyer')}
            {ribbon(second ? violet : cobalt, t => 'M94 '+y+' C207 '+round(y+(second?1:-1)*(12+119*t))+' 265 '+round((second?304:108)+(second?-1:1)*189*t)+' 448 206')}
            {pin(94,y,'var(--ink)')}
          </g>
        })}
        <g transform="translate(448 206)">{halo(100,79)}</g>
        <path stroke="var(--holds)" strokeWidth="2" d="M448 116H520L550 146V286H448ZM520 116V146H550M470 173H523M470 195H523M470 217H498M470 253H523"/>
        {pin(448,206)}{label(470,328,'Official form')}
      </>
    case 'accessibility-ai':
      return <>
        <g transform="translate(143 161)" opacity={active ? .64 : 1}>
          {strands(32,(t,i)=><ellipse key={i} rx="112" ry={round(40+t*48)} transform={'rotate('+round(179*t)+')'}
            stroke={i%5 ? cobalt : 'var(--ink)'} opacity={.35+t*.55}/>)}
          <path d="M-26 0l17 18 38-42" stroke="var(--ink)" strokeWidth="5"/>
        </g>
        {label(143,319,'Code restored')}
        <g>
          {[false,true].map((roundState,i)=><g key={i} opacity={active?1:.52} transform={'translate(386 '+(roundState?207:98)+')'}>
            {strands(14,(t,j)=>{
              const r=round(21+t*29)
              return <rect key={j} x={-r} y={-r} width={2*r} height={2*r} rx={roundState?r:0}
                stroke={violet} transform={'rotate('+round(t*32)+')'} opacity={1-.85*t}/>
            })}
          </g>)}
          {label(508,107,'Focus')}{label(508,216,'Break')}
        </g>
        {label(445,304,'Can people tell')}{label(445,337,'them apart?')}
      </>
    case 'telematics':
      return <>
        {[false,true].map((program,i)=>{
          const x = program ? 450 : 150
          return <g key={i}>
            <g opacity={active===program ? 1 : .42}>
              {ribbon(program?violet:cobalt,t=>'M300 72 C'+round(x+195*(program?-1:1)*t)+' '+round(105-88*t)+' '+x+' '+round(24+49*t)+' '+x+' 127')}
            </g>
            {label(x,167,program?'Program NPS':'App usability')}
            <text x={x} y="250" textAnchor="middle" style={{fontSize:64,fill:program?violet:cobalt}}>{program?'≈ −20':'≈ 70'}</text>
            {label(x,308,program?'NPS · −100 to 100':'SUS · 0 to 100')}
            {active===program && <path d={'M'+(x-95)+' 341h190'} stroke="var(--signal)" strokeWidth="3"/>}
          </g>
        })}
        {[0,1,2,3,4].map(i=><circle data-participant={i} key={i} cx={236+i*32} cy="30" r="8" fill="var(--ink)"/>)}
      </>
    case 'operational-friction':
      return <>
        {label(142,49,active?'One shortcut':'Repeated text')}
        {[0,1,2].map(i=>{
          const y=109+i*91
          return <g key={i}>
            {ribbon(cobalt, t=>'M22 '+y+' C97 '+round(y-65+130*t)+' 129 '+round((active?200:y)+81-162*t)+' 173 '+(active?200:y),14)}
            <g style={{transform:'translateY('+(active?200:y)+'px)'}}>
              {(!active || i===1) && label(225,9,'Text A')}
            </g>
          </g>
        })}
        {active && pin(173,200)}
        <path stroke="var(--muted)" d="M299 39V355" strokeDasharray="3 7"/>
        {label(452,49,'Human inputs')}
        {[95,143,191,239,287].map((y,i)=><g key={y}>
          <g strokeWidth="2.5" stroke={violet}>{i<2?<rect data-field="security" x="341" y={y-13} width="26" height="26"/>:<circle data-field="choice" cx="354" cy={y} r="14"/>}</g>
          {label(476,y+8,i<2?'Security '+(i+1):'Choice '+(i-1))}
        </g>)}
        {label(452,356,'Final review')}
      </>
    case 'knowledge-binder':
      return <>
        {label(300,42,active?'Help a new hire · Task index':'Help a new hire · Sources')}
        {(active?binderIndex:sourceTypes).map((section,i)=>{
          const match = section==='New-hire support'
          const y=active?92+i*34:111+i*46
          const x=active?430:395+(i*49)%75
          const start=active?194:87+i*46
          return <g key={section}>
            {ribbon(match?'var(--signal)':active?cobalt:violet,t=>'M'+(active?48:36+(i*59)%121)+' '+start+
              ' C120 '+round(start+200*(t-.5))+' 133 '+round(y+131*(.5-t))+' '+(x-154)+' '+y,match?16:8)}
            <circle cx={x-154} cy={y} r={match?8:4} fill={match?'var(--signal)':active?cobalt:violet}/>
            <text x={x-126} y={y+8} style={{fill:match?'var(--signal)':'var(--ink)'}}>{section}</text>
          </g>
        })}
        {active && pin(48,194,'var(--ink)')}
      </>
    case 'knowledge-publishing':
      return <>
        {label(300,48,active?'Match by reporting period':'Match exact spelling')}
        {[false,true].map((other,i)=>{
          const start=other?259:119, end=active?189:start
          return <g key={i}>
            {label(86,start+8,other?'q1, 2020':'q1_2020')}
            <g opacity={other && !active ? .36 : 1} strokeDasharray={other&&!active?'6 8':undefined}>
              {ribbon(other?violet:cobalt,t=>'M165 '+start+' C257 '+round(start+115-230*t)+' 302 '+round(end-155+310*t)+' 409 '+end,29)}
            </g>
          </g>
        })}
        {pin(409,active?189:119)}{label(511,active?197:127,'Quarter 1')}
        {!active && label(511,267,'Missed')}
        {label(300,352,'Project or period?')}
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

export function InquiryPlate({slug,active=true,caption=true,request}:{slug:string;active?:boolean;caption?:boolean;request?:number}) {
  return <div ref={caption && slug!=='claims-operations' ? watchFigure : undefined} className="inquiry-plate" data-plate={slug}>
    {slug==='claims-operations'?<CheckpointField view="act" wait={active} missing/>:
      <svg aria-hidden="true" focusable="false" viewBox="0 0 600 390" fill="none">
        <Weave slug={slug} active={active} request={request}/>
      </svg>}
    {caption && <p>{legends[slug]}</p>}
  </div>
}
