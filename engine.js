function parseRows(input){
  let skipped=0
  const rows = []
  let row = [], field = '', quoted = false, closed = false
  for (let i=0; i<input.length; i++) {
    const c = input[i]
    if (quoted) {
      if (c !== '"') field += c
      else if (input[i+1] === '"') { field += '"'; i++ }
      else { quoted=false; closed=true }
    } else if (c===',' || c==='\n' || c==='\r') {
      const blank = !row.length && !field.trim() && !closed
      row.push(field.trim()); field=''; closed=false
      if (c!==',') {
        if(blank) skipped++
        else rows.push(row)
        row=[]
        if(c==='\r' && input[i+1]==='\n') i++
      }
    } else if (c==='"' && !field.trim() && !closed) {
      field=''; quoted=true
    } else if (c==='"' || (closed && c.trim())) throw Error('Unexpected text near quote at character '+(i+1))
    else field += c
  }
  if (quoted) throw Error('Close the last quoted field.')
  if (field.trim() || row.length || closed) rows.push([...row,field.trim()])
  if(!rows.length) throw Error('Add a header row.')
  return {rows,skipped}
}
function analyze(input, protect=true) {
  let guarded=0, dates=0
  const guard = value=>{
    if(protect && /^[=+@-]/.test(value) && !/^[+-]?[0-9]+(?:\.[0-9]+)?$/.test(value)){
      guarded++
      return "'"+value
    }
    return value
  }
  const {rows,skipped}=parseRows(input)
  const header = rows.shift().map(s=>guard(s.toLowerCase().replace(/\s+/g,'_')))
  if(header.includes('') || new Set(header).size!==header.length) throw Error('Give every column a unique name.')
  const unique = new Map()
  for (const [i,record] of rows.entries()) {
    if(record.length!==header.length) throw Error('Record '+(i+2)+' needs '+header.length+' fields.')
    const normalized=record.map(value=>{
      if(!/^\d{4}([/-])\d\d\1\d\d$/.test(value)) return value
      const iso=value.replaceAll('/','-')
      const date=new Date(iso)
      if(!Number.isFinite(+date)||!date.toISOString().startsWith(iso)) throw Error('Check date '+value)
      if(iso!==value) dates++
      return iso
    })
    const key=JSON.stringify(normalized)
    if(!unique.has(key)) unique.set(key,normalized.map(guard))
  }
  if (new Set(Array.from(unique.values(),r=>JSON.stringify(r))).size!==unique.size)
    throw Error('Prefixing would make distinct rows identical. Review apostrophes or disable prefixing for trusted data.')
  const encode=s=>s===''?'""':/[",\r\n]/.test(s)?'"'+s.replaceAll('"','""')+'"':s
  return {status:unique.size+(unique.size===1?' row kept':' rows kept'),details:['Blank lines skipped '+skipped,'Dates converted '+dates,'Cells prefixed '+guarded,header.length+(header.length===1?' column':' columns'),rows.length-unique.size+(rows.length-unique.size===1?' duplicate removed':' duplicates removed')],
    output:[header,...unique.values()].map(r=>r.map(encode).join(',')).join('\n')}
}

if (typeof module !== 'undefined') module.exports = analyze

if(typeof module !== "undefined") module.exports.parseRows=parseRows
if (typeof WorkerGlobalScope!=='undefined') globalThis.parseRows=parseRows
