function analyze(input) {
  const rows = []
  let row = [], field = '', quoted = false, closed = false
  for (let i=0; i<input.length; i++) {
    const c = input[i]
    if (quoted) {
      if (c !== '"') field += c
      else if (input[i+1] === '"') { field += '"'; i++ }
      else { quoted=false; closed=true }
    } else if (c===',' || c==='\n' || c==='\r') {
      row.push(field.trim()); field=''; closed=false
      if (c!==',') {
        rows.push(row); row=[]
        if(c==='\r' && input[i+1]==='\n') i++
      }
    } else if (c==='"' && !field.trim() && !closed) {
      field=''; quoted=true
    } else if (c==='"' || (closed && c.trim())) throw Error('Unexpected text near quote at character '+(i+1))
    else field += c
  }
  if (quoted) throw Error('Close the last quoted field.')
  if (field || row.length || closed) rows.push([...row,field.trim()])
  const header = rows.shift().map(s=>s.toLowerCase().replace(/\s+/g,'_'))
  if(header.includes('') || new Set(header).size!==header.length) throw Error('Give every column a unique name.')
  const unique = new Set()
  for (const [i,record] of rows.entries()) {
    if(record.length!==header.length) throw Error('Record '+(i+2)+' needs '+header.length+' fields.')
    unique.add(JSON.stringify(record.map(value=>{
      if(!/^\d{4}\/\d\d\/\d\d$/.test(value)) return value
      const iso=value.replaceAll('/','-')
      const date=new Date(iso)
      if(!Number.isFinite(+date)||!date.toISOString().startsWith(iso)) throw Error('Check date '+value)
      return iso
    })))
  }
  const encode=s=>/[",\r\n]/.test(s)?'"'+s.replaceAll('"','""')+'"':s
  return {status:unique.size+(unique.size===1?' row kept':' rows kept'),details:[header.length+(header.length===1?' column':' columns'),rows.length-unique.size+(rows.length-unique.size===1?' duplicate removed':' duplicates removed')],
    output:[header,...Array.from(unique,s=>JSON.parse(s))].map(r=>r.map(encode).join(',')).join('\n')}
}

if (typeof module !== 'undefined') module.exports = analyze
