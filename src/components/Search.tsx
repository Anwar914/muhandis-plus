'use client'
import { useState } from 'react'
import Fuse from 'fuse.js'

const VIDEOS = [
  {id:1,title:'ميكانيكا التربة والأساسات',subject:'مدني',dur:'١٤ دق'},
  {id:2,title:'ديناميكا الموائع التطبيقية',subject:'ميكانيكا',dur:'١٨ دق'},
  {id:3,title:'الدوائر الكهربائية تيار متردد',subject:'كهرباء',dur:'١١ دق'},
  {id:4,title:'خوارزميات وهياكل البيانات',subject:'حاسوب',dur:'٢٢ دق'},
  {id:5,title:'التفاضل والتكامل الهندسي',subject:'رياضيات',dur:'١٢ دق'},
  {id:6,title:'قوانين نيوتن وميكانيكا الحركة',subject:'ميكانيكا',dur:'١٥ دق'},
  {id:7,title:'الجدول الدوري للعناصر',subject:'كيمياء',dur:'٨ دق'},
  {id:8,title:'المعادلات التفاضلية التطبيقية',subject:'رياضيات',dur:'١٩ دق'},
]

const fuse = new Fuse(VIDEOS, {
  keys: ['title','subject'],
  threshold: 0.4,
  includeScore: true,
})

export default function Search() {
  const [query, setQuery] = useState('')
  const results = query.trim()
    ? fuse.search(query).map(r => r.item)
    : VIDEOS

  return (
    <div style={{padding:'0 28px 40px',direction:'rtl',fontFamily:'Cairo,sans-serif'}}>
      <div style={{position:'relative',marginBottom:20}}>
        <input
          type='text'
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder='ابحث… مثلاً: كهرباء، خوارزميات، موائع'
          style={{width:'100%',background:'rgba(255,255,255,0.05)',border:'0.5px solid rgba(79,163,224,0.3)',borderRadius:12,padding:'13px 16px',fontSize:14,color:'#eef0f5',fontFamily:'Cairo,sans-serif',direction:'rtl',outline:'none'}}
        />
        {query && (
          <button onClick={()=>setQuery('')} style={{position:'absolute',left:12,top:'50%',transform:'translateY(-50%)',background:'rgba(255,255,255,0.08)',border:'none',color:'#eef0f5',width:22,height:22,borderRadius:'50%',cursor:'pointer',fontSize:12}}>✕</button>
        )}
      </div>
      <p style={{fontSize:12,color:'rgba(238,240,245,0.35)',marginBottom:16}}>
        {query ? <span><span style={{color:'#4fa3e0'}}>{results.length}</span> نتيجة لـ "{query}"</span> : <span><span style={{color:'#4fa3e0'}}>{results.length}</span> فيديو متاح</span>}
      </p>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))',gap:14}}>
        {results.map(v=>(
          <div key={v.id} style={{background:'rgba(255,255,255,0.03)',border:'0.5px solid rgba(255,255,255,0.07)',borderRadius:12,padding:16,cursor:'pointer'}}>
            <p style={{fontSize:13,fontWeight:500,marginBottom:8,color:'#eef0f5'}}>{v.title}</p>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <span style={{fontSize:10,padding:'2px 8px',borderRadius:10,background:'rgba(79,163,224,0.1)',color:'#4fa3e0',border:'0.5px solid rgba(79,163,224,0.2)'}}>{v.subject}</span>
              <span style={{fontSize:11,color:'rgba(238,240,245,0.3)'}}>{v.dur}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
