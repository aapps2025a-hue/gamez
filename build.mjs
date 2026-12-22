import fs from 'node:fs'
import path from 'node:path'
const read=p=>fs.readFileSync(p,'utf8')
const ids=new Set()
function asset(s,game){
 if(/^https:\/\//i.test(s)){
 const u=new URL(s)
 if(u.username||u.password||u.protocol!=='https:')throw Error('Invalid URL')
 return u.href
 }
 if(!/^gameopso\/[\w./-]+$/.test(s)||!fs.realpathSync(s).startsWith(fs.realpathSync('.')+'/gameopso/')||!fs.statSync(s).isFile())throw Error('Use HTTPS or a file inside gameopso/')
 if(game){
 if(!/\.html?$/i.test(s))throw Error('Expected HTML')
 if(!read(s).trim())throw Error('Empty game');return {html:read(s)}
 }
 const ext=s.split('.').pop()
 if(!['png','jpg','jpeg','webp','gif','svg'].includes(ext))throw Error('Invalid logo type')
 return 'data:image/'+({jpg:'jpeg',svg:'svg+xml'}[ext]||ext)+';base64,'+fs.readFileSync(s).toString('base64')
}
const games=fs.readdirSync('games').sort().map(f=>{
 console.log('Checking',f)
 if(!/^[a-z0-9-]+\.json$/.test(f))throw Error('Use a lowercase slug.json')
 const o=JSON.parse(read('games/'+f))
 for(const k of ['Name','Description','Logo url/location','Game url/location','Age','Gender','Category','Creator']){
 if(typeof o?.[k]!=='string'||!o[k].trim()||o[k].length>(k==='Name'?45:500))throw Error('Missing or invalid '+k)
 }
 const [min,max]=o.Age.split('-').map(Number)
 if(!/^\d{1,2}-\d{1,3}$/.test(o.Age)||min>max||max>120)throw Error('Use an age range like 4-10')
 if(!['male','female','both'].includes(o.Gender)||!['Arcade','Puzzle','Action','Creative'].includes(o.Category))throw Error('Invalid Gender or Category')
 const name=o.Name.trim()
 if(ids.has(name.toLowerCase()))throw Error('Duplicate name')
 ids.add(name.toLowerCase())
 return {id:f.slice(0,-5),name,min,max,gender:o.Gender,category:o.Category,desc:o.Description,creator:o.Creator,logo:asset(o['Logo url/location']),game:asset(o['Game url/location'],true)}
})
if(!games.length)throw Error('Empty catalog')
fs.writeFileSync('index.html',read('template.html').replace('HERO_ART',asset('gameopso/hero.svg')).replace('/*CATALOG*/',()=>JSON.stringify(games).replaceAll('<','\\u003c')))
