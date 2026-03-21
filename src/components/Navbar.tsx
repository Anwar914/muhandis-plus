'use client'

export default function Navbar() {
  return (
    <nav style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'16px 28px',borderBottom:'0.5px solid rgba(255,255,255,0.08)',direction:'rtl',background:'#0c0f14'}}>
      <div style={{fontFamily:'Cairo,sans-serif',fontSize:22,fontWeight:700,color:'#eef0f5'}}>
        مهندس<span style={{color:'#4fa3e0',fontSize:26}}>+</span>
      </div>
      <div style={{display:'flex',gap:28}}>
        {['الهندسة المدنية','الميكانيكا','الكهرباء','البرمجة'].map(item=>(
          <a key={item} href='#' style={{fontSize:13,color:'rgba(238,240,245,0.5)',textDecoration:'none'}}>{item}</a>
        ))}
      </div>
      <div style={{display:'flex',gap:10}}>
        <button style={{background:'transparent',color:'#eef0f5',border:'0.5px solid rgba(255,255,255,0.2)',padding:'7px 18px',borderRadius:8,fontSize:13,cursor:'pointer'}}>تسجيل الدخول</button>
        <button style={{background:'#4fa3e0',color:'#0c0f14',border:'none',padding:'7px 18px',borderRadius:8,fontSize:13,fontWeight:600,cursor:'pointer'}}>ابدأ مجاناً</button>
      </div>
    </nav>
  )
}
