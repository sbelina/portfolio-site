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
        {[0,1].map(side => <g key={side} transform={side?'translate(0 390) scale(1 -1)':undefined}>
          {strands(34,(t,i) => <path key={i} stroke={'hsl('+round((side?161:213)+54*t)+' 82% 72%)'} opacity=".74"
            d={'M52 79 C'+round(186+190*t)+' '+round(-105+412*t)+' '+round(318-151*t)+' '+round(271-301*t)+' 506 195'}/>)}
          {pin(52,79,'var(--ink)')}
        </g>)}
        <g transform="translate(506 195)">{halo(77,139)}</g>
        {strands(17,(t,i)=><ellipse key={i} cx="506" cy="195" rx={20+36*t} ry={36+100*t} stroke="var(--holds)" opacity={1-t*.88}/>)}
        {pin(506,195)}
        {label(64,40,'Flyer')}{label(91,365,'Volunteer')}{label(494,365,'State form')}
      </>
    case 'accessibility-ai':
      return <>
        {strands(64,(t,i) => <ellipse key={i} cx={round(248+60*t)} cy="195" rx={round(191-30*t)} ry={round(64+t*76)}
          stroke={'hsl('+round(166+112*t)+' 88% 72%)'} opacity={active?.34:.85}
          transform={'rotate('+round(-52+t*99)+' 263 195)'}/>)}
        <g style={{transform:'translateX('+(active?0:68)+'px)'}}>
          {strands(22,(t,i)=><path key={i} d={'M326 '+round(61+94*t)+' C601 6 601 385 326 '+round(329-94*t)} opacity={active?.85:.38} stroke="var(--unresolved)"/>)}
          {pin(507,195,'var(--unresolved)')}
        </g>
        {label(118,38,'Code')}{label(487,372,'Perception')}
        {pin(258,195,'var(--holds)')}
      </>
    case 'telematics':
      return <>
        {[0,1].map(side => <g key={side} opacity={active===!!side?1:.5}>
          {strands(35,(t,i) => <path key={i} stroke={'hsl('+round((side?227:155)+57*t)+' 80% 71%)'}
            d={'M'+(168+(i%5)*66)+' 42 C'+round(300+(side?1:-1)*t*380)+' 165 '+(side?613:0)+' 96 '+(side?449:151)+' 241'}/>)}
          {strands(16,(t,i)=><ellipse key={i} cx={side?449:151} cy="241" rx={round(42+t*90)} ry={round(36+64*t)} stroke={side?'var(--unresolved)':'var(--holds)'} strokeDasharray={side?'12 5':undefined} transform={'rotate('+round(t*18)+' '+(side?449:151)+' 241)'}/>)}
        </g>)}
        {[168,234,300,366,432].map(x=><circle key={x} cx={x} cy="42" r="10" fill="var(--ink)"/>)}
        {pin(active?449:151,241)}
        {label(151,378,'App · SUS')}{label(449,378,'Program · NPS')}
      </>
    case 'operational-friction':
      return <>
        {strands(46,(t,i) => <path key={i} stroke={'hsl('+round(158+110*t)+' 84% 72%)'} opacity=".79"
          d={'M96 '+round(41+308*t)+' C135 '+round(41+308*t)+' 138 '+round(354-318*t)+' 290 '+round(active?195:41+308*t)+' S399 '+round(195+(t-.5)*209)+' 515 '+round(195+(t-.5)*280)}/>)}
        {[55,125,195,265,335].map((y,i)=><g key={y} strokeWidth="2.5" stroke="var(--ink)">{i<2?<rect x="531" y={y-13} width="26" height="26"/>:<circle cx="544" cy={y} r="14"/>}</g>)}
        {strands(8,(t,i)=><rect key={i} x="12" y={round(31+308*t)} width="68" height="20" rx="3" stroke="var(--holds)" fill={active?'var(--holds)':'none'}/>)}
        {active && pin(290,195)}
        {label(106,386,active?'One shortcut':'Repeated text')}{label(499,386,'Human input')}
      </>
    case 'knowledge-binder':
      return <>
        {strands(active?9:6,(t,i)=><g key={i} transform={'translate('+round(68+304*t)+' '+round(100-62*t)+') skewY('+round(active?-11:-23+45*t)+')'}>
          <path d="M0 0 162 27 162 242 0 216Z" fill="var(--paper)" fillOpacity=".84" stroke={active&&i===4?'var(--signal)':'var(--ink)'}/>
          {strands(11,(u,j)=><path key={j} stroke={'hsl('+round(162+108*t)+' 93% 72%)'} d={'M0 '+round(28+167*u)+' Q81 '+round(170-103*u)+' 162 '+round(55+167*u)}/>)}
        </g>)}
        {active && pin(220,69)}
        {label(300,359,active?'Nine sections by task':'Six kinds of source')}
      </>
    case 'knowledge-publishing':
      return <>
        {[0,1].map(side => <g key={side}>
          {strands(34,(t,i)=><path key={i} stroke={'hsl('+round((side?212:158)+60*t)+' 83% 72%)'} opacity={side&&!active?.4:.8}
            d={'M136 '+(side?304:86)+' C178 '+round((side?383:7)+(side?-1:1)*t*137)+' 293 '+round((side?385:5)+(side?-1:1)*t*128)+' 332 '+(side?254:136)+' S440 '+round(side?363:27)+' 503 '+(active?195:side?304:86)}/>)}
          {pin(136,side?304:86,'var(--ink)')}
        </g>)}
        <g transform={'translate(503 '+(active?195:86)+')'}>
          {strands(23,(t,i)=><ellipse key={i} rx={round(22+t*45)} ry={round(26+50*t)} stroke="var(--holds)" opacity={1-t*.7} transform={'rotate('+round(90*t)+')'}/>)}
          {pin(0,0)}
        </g>
        {label(61,94,'q1_2020')}{label(61,312,'q1, 2020')}{label(501,active?313:201,'Quarter 1')}
        {!active && label(501,347,'Missed')}
      </>
    default: return null
  }
}

const legends:Record<string,string> = {
  'brand-research':'Two questions about one belief. The curves illustrate separation, not survey results.',
  'enterprise-ai':'38 proposals, eight challenges. The requests, group sizes and connections here are illustrative.',
  'civic-service':'A flyer or a volunteer could lead to the same state application. Completion is unknown.',
  'accessibility-ai':'The agent restored the code. Could people distinguish the states? That question remained open.',
  'telematics':'The same five people rated two different things. The shapes do not encode scores.',
  'operational-friction':'Repeated text can travel together. Two security inputs and three choices stay separate.',
  'knowledge-binder':'Six source types, reorganized into nine sections by task. No individual source mapping is implied.',
  'knowledge-publishing':'Two ways of writing the same quarter. An exact search can miss one.',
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
