
import { useEffect, useMemo, useState } from 'react';

type Hotel = {
  名稱: string;
  區域: string;
  "每晚價格區間(NT$)": string;
  "評分(來源/時間)"?: string;
  "評價連結"?: string;
  "官方/訂房連結"?: string;
  "Google地圖"?: string;
  "照片URL"?: string;
  "優點(pros)"?: string;
  "缺點(cons)"?: string;
};

export default function Stay(){
  const [db, setDb] = useState<Hotel[]>([]);
  const [area, setArea] = useState<string>('');
  const [budget, setBudget] = useState<number>(8000);

  useEffect(()=>{
    fetch('/data/okinawa_hotels_cards.json').then(r=>r.json()).then(setDb);
  },[]);

  const filtered = useMemo(()=>{
    return db.filter(h=>{
      if (area && h.區域 !== area) return false;
      const m = (h["每晚價格區間(NT$)"]||'').match(/([\d,]+)\s*[–-]\s*([\d,]+)/);
      const maxP = m? Number(m[2].replace(/,/g,'')) : 999999;
      return maxP <= budget;
    });
  }, [db, area, budget]);

  return (
    <section className="panel">
      <h1>住宿清單（卡片版）</h1>
      <div style={{display:'grid', gridTemplateColumns:'240px 1fr', gap:16}}>
        <aside className="panel">
          <h3>快速篩選</h3>
          <div style={{display:'grid', gap:8}}>
            <label>區域</label>
            <select value={area} onChange={(e)=>setArea(e.target.value)}>
              <option value="">全部</option>
              <option>恩納</option>
              <option>北谷（美國村）</option>
            </select>
            <label>每晚預算上限：NT$ {budget.toLocaleString()}</label>
            <input type="range" min={3500} max={8000} step={100} value={budget} onChange={(e)=>setBudget(Number(e.target.value))}/>
            <p style={{color:'var(--muted)'}}>共 {filtered.length} 間符合條件</p>
          </div>
        </aside>

        <main>
          <div className="grid2">
            {filtered.map((h, i)=>{
              const price = h["每晚價格區間(NT$)"];
              const m = price.match(/([\d,]+)\s*[–-]\s*([\d,]+)/);
              const minP = m? Number(m[1].replace(/,/g,'')) : 0;
              const maxP = m? Number(m[2].replace(/,/g,'')) : 0;
              return (
                <article className="hotel" key={i}>
                  <div className="thumb">
                    <img src={h["照片URL"]||'/data/placeholder.jpg'} alt={h.名稱}/>
                    <span className="tag">{h.區域}</span>
                    <span className="rating">NT$ {minP.toLocaleString()}–{maxP.toLocaleString()}</span>
                  </div>
                  <div className="pad">
                    <h3 style={{margin:'0 0 4px 0'}}>{h.名稱}</h3>
                    <div className="chips">
                      <span className="chip">價格 {price}</span>
                      <span className="chip">評價來源 Booking/官方</span>
                    </div>
                    <ul style={{margin:'6px 0', paddingLeft: '18px'}}>
                      {(h["優點(pros)"]||'').split('、').slice(0,4).map((x,idx)=>(<li key={idx}>＋ {x}</li>))}
                    </ul>
                    <ul style={{margin:'6px 0', paddingLeft: '18px', color:'#9f1239'}}>
                      {(h["缺點(cons)"]||'').replaceAll('；','、').split('、').slice(0,2).map((x,idx)=>(<li key={idx}>－ {x}</li>))}
                    </ul>
                    <div style={{display:'flex', gap:10, marginTop:8}}>
                      {h["Google地圖"] && <a className="btn" href={h["Google地圖"]} target="_blank" rel="noreferrer">📍 地圖</a>}
                      {h["評價連結"] && <a className="btn" href={h["評價連結"]} target="_blank" rel="noreferrer">📝 評價</a>}
                      {h["官方/訂房連結"] && <a className="btn primary" href={h["官方/訂房連結"]} target="_blank" rel="noreferrer">立即查看/訂房</a>}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </main>
      </div>
    </section>
  )
}
