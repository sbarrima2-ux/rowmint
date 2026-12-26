const months='january february march april may june july august september october november december'.split(' ')
const pad=n=>String(n).padStart(2,'0')
function dateTarget(value){
  const numeric=/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/.exec(value)
  const named=/^(\d{1,2}) ([a-z]+) (\d{4})$/i.exec(value)
  if(!numeric&&!named) return null
  const iso=numeric?numeric[1]+'-'+pad(numeric[2])+'-'+pad(numeric[3]):
    named[3]+'-'+pad(months.indexOf(named[2].toLowerCase())+1)+'-'+pad(named[1])
  const day=new Date(iso)
  return Number.isFinite(+day)&&day.toISOString().startsWith(iso)?iso:null
}
const statuses=['active','pending','paused']
function distance(a,b){
  let row=Array.from({length:b.length+1},(_,i)=>i)
  for(const ch of a){
    const next=[row[0]+1]
    for(let j=1;j<=b.length;j++) next.push(Math.min(row[j]+1,next[j-1]+1,row[j-1]+Number(ch!==b[j-1])))
    row=next
  }
  return row.at(-1)
}
export async function run(text,api){
  const {rows}=api.parseRows(text)
  const header=rows.shift().map(x=>x.toLowerCase())
  if(header.join(',')!=='name,joined,status'||rows.length<1||rows.length>20)
    throw Error('Use the name,joined,status header followed by 1–20 records.')
  const good=['name,joined,status'], review=[], log=[]
  let calls=0
  for(const [i,raw] of rows.entries()){
    const row=raw.length===2&&raw[1].includes(';')?[raw[0],...raw[1].split(';').map(s=>s.trim())]:raw
    const [name,date,status]=row
    const reject=reason=>review.push('Record '+(i+2)+' · '+reason)
    if(row.length!==3 || !name || /^[=+@-]/.test(name) || !status){reject('check columns or name');continue}
    const iso=dateTarget(date)
    const possible=statuses.filter(s=>distance(s,status.toLowerCase())<=2)
    if(!iso||possible.length!==1){reject('ambiguous date or status');continue}
    const target=possible[0]
    const tasks=[]
    if(/[A-Za-z]/.test(date)) tasks.push(['Input: 10 April 2023\nISO date: 2023-04-10\nInput: 3 January 2025\nISO date: 2025-01-03\nInput: '+date+'\nISO date:',iso])
    if(status.toLowerCase()!==target) tasks.push(['Fix spelling. Options: active, pending, paused.\nInput: pendng\nCorrect: pending\nInput: pausd\nCorrect: paused\nInput: '+status+'\nCorrect:',target])
    let ok=true
    for(const [prompt,expected] of tasks){
      let valid=false
      for(let attempt=0;attempt<2&&!valid;attempt++){
        const answer=await api.generate((attempt?'Return only the corrected value.\n':'')+prompt,14)
        calls++
        valid=answer.text.toLowerCase()===expected
      }
      if(!valid){ok=false;break}
    }
    if(!ok){reject('model failed validation twice · verify '+iso+' and '+target+' manually');continue}
    good.push('"'+name.replaceAll('"','""')+'",'+iso+','+target)
    if(date!==iso||status!==target||raw.length!==3) log.push('Record '+(i+2)+' → '+iso+' · '+target)
  }
  return {title:(good.length-1)+' accepted · '+review.length+' for review',
    meta:calls+' model calls · only validated records enter the CSV',
    body:good.join('\n')+'\n\n'+[...review,...log].join('\n'),csv:good.join('\n'),review}
}
