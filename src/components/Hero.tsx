export default function Hero() {
  return (
    <section style={{padding:'56px 28px 40px',direction:'rtl',fontFamily:'Cairo,sans-serif'}}>
      <p style={{fontSize:11,fontWeight:500,color:'#4fa3e0',letterSpacing:2,textTransform:'uppercase',marginBottom:14}}>
        منصة التعلم الهندسي بالعربية
      </p>
      <h1 style={{fontFamily:'Cairo,sans-serif',fontSize:38,fontWeight:700,lineHeight:1.2,maxWidth:520,marginBottom:16,color:'#eef0f5'}}>
        تعلّم الهندسة.<br/><span style={{color:'#4fa3e0'}}>فهم عميق.</span><br/>مستقبل واعد.
      </h1>
      <p style={{fontSize:15,color:'rgba(238,240,245,0.55)',maxWidth:420,lineHeight:1.7,marginBottom:28}}>
        آلاف الفيديوهات الهندسية المترجمة للعربية — رياضيات، ميكانيكا، كهرباء، برمجة، وأكثر.
      </p>
      <div style={{display:'flex',gap:10}}>
        <button style={{background:'#4fa3e0',color:'#0c0f14',border:'none',padding:'11px 24px',borderRadius:8,fontSize:14,fontWeight:600,cursor:'pointer',fontFamily:'Cairo,sans-serif'}}>ابدأ التعلم</button>
        <button style={{background:'transparent',color:'#eef0f5',border:'0.5px solid rgba(255,255,255,0.2)',padding:'11px 24px',borderRadius:8,fontSize:14,cursor:'pointer',fontFamily:'Cairo,sans-serif'}}>استعرض المواد</button>
      </div>
      <div style={{display:'flex',gap:36,marginTop:36,paddingTop:28,borderTop:'0.5px solid rgba(255,255,255,0.08)'}}>
        {[['٣٢٠٠+','فيديو هندسي'],['٨٥+','تخصص هندسي'],['٩٤٪','نسبة النجاح']].map(([num,label])=>(
          <div key={label}>
            <div style={{fontSize:22,fontWeight:700,color:'#4fa3e0',fontFamily:'Cairo,sans-serif'}}>{num}</div>
            <div style={{fontSize:11,color:'rgba(238,240,245,0.4)',marginTop:2}}>{label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
