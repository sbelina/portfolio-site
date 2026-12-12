/** PC-EX-01: domain-neutral, versioned system language; no rendering or framework dependency. */
export type Datum = null | boolean | number | string | readonly Datum[] | {readonly [key:string]:Datum};
export type Evidence = 'artistic'|'mathematical'|'schematic'|'observed'|'hypothetical';
export type Signal = {readonly value:Datum;readonly unit:string|null;readonly evidence:Evidence;readonly sourceIds:readonly string[]};
export type Node = {readonly id:string;readonly kind:string;readonly signals:Readonly<Record<string,Signal>>};
export type Edge = {readonly id:string;readonly from:string;readonly to:string;readonly kind:string;readonly rationale:string;readonly evidence:Evidence};
export type Snapshot = {readonly schema:1;readonly id:string;readonly revision:string;readonly parentRevision:string|null;readonly branch:string;readonly time:number;readonly nodes:readonly Node[];readonly edges:readonly Edge[]};
export type Operation = {readonly id:string;readonly kind:'observe'|'project'|'analyze'|'intervene';readonly subjectId:string;readonly signal:string;readonly value?:Signal};
export type Finding = {readonly subjectId:string;readonly revision:string;readonly operationId:string;readonly signal:Signal};
export function check(s:Snapshot):void{const ids=new Set(s.nodes.map(n=>n.id));if(ids.size!==s.nodes.length||new Set(s.edges.map(e=>e.id)).size!==s.edges.length)throw Error('duplicate identity');if(!Number.isFinite(s.time))throw Error('invalid time');for(const e of s.edges)if(!ids.has(e.from)||!ids.has(e.to)||!e.rationale)throw Error('unresolved edge');}
/** Read-only view: no world mutation, preserving source and revision. */
export function inspect(s:Snapshot,o:Operation):Finding{if(o.kind==='intervene')throw Error('use fork');const n=s.nodes.find(n=>n.id===o.subjectId);const v=n?.signals[o.signal];if(!v)throw Error('unknown signal');return {subjectId:o.subjectId,revision:s.revision,operationId:o.id,signal:v};}
/** Explicit hypothetical intervention, baseline stays intact. Caller assigns unique revision/branch. */
export function fork(s:Snapshot,o:Operation,revision:string,branch:string):Snapshot{check(s);if(o.kind!=='intervene'||!o.value||o.value.evidence!=='hypothetical'||revision===s.revision||branch===s.branch)throw Error('explicit hypothetical branch required');if(!s.nodes.some(n=>n.id===o.subjectId))throw Error('unknown subject');const next:Snapshot={...s,revision,branch,parentRevision:s.revision,nodes:s.nodes.map(n=>n.id===o.subjectId?{...n,signals:{...n.signals,[o.signal]:structuredClone(o.value!)}}:n)};check(next);return next;}
