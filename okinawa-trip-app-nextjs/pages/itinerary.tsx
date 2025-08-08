
import { useEffect, useMemo, useState } from 'react';

type Item = { time?: string; title: string; note?: string; link?: string };
type Day = { label: string; items: Item[] };
type State = { variant: 'nature'|'jungle'; days: Day[] };

const KEY = 'okinawa_itinerary_2026';

const template: State = {
  variant:'nature',
  days:[
    {label:'D1 那霸 • 國際通', items:[
      {time:'16:00', title:'到達那霸機場 → 取車', note:'租車中心接駁 • 機場外據點', link:'https://maps.google.com/?q=Naha+Airport'},
      {time:'18:30', title:'國際通覓食（燒肉）', note:'琉球の牛（建議預約）', link:'https://maps.google.com/?q=Ryukyu+no+Ushi+Naha'}
    ]},
    {label:'D2 恩納 • 藍洞', items:[
      {time:'09:00', title:'真榮田岬藍洞（浮潛/體驗潛水）', note:'視海況調整 • 淋浴/置物完善', link:'https://maps.google.com/?q=Cape+Maeda'},
      {time:'15:30', title:'萬座毛・部瀨名海岬', note:'海景散步・拍照', link:'https://maps.google.com/?q=Manzamo'},
      {time:'19:00', title:'入住 恩納飯店', note:'BEB5/Monterey/Rizzan 擇一'}
    ]},
    {label:'D3 本部/那霸 • 慶良間船潛', items:[
      {time:'08:00', title:'那霸碼頭集合 → 慶良間船潛', note:'SEASIR 之類老字號業者', link:'https://maps.google.com/?q=Naha+Tomari+Port'},
      {time:'18:30', title:'晚餐・休息', note:'回恩納/本部或那霸視行程'}
    ]},
    {label:'D4 北部線 • 美麗海 → 變體', items:[
      {time:'09:00', title:'美麗海水族館', note:'建議玩 2–3 小時＋公園', link:'https://maps.google.com/?q=Okinawa+Churaumi+Aquarium'},
      {time:'12:00', title:'午餐', note:'自然線→古宇利蝦蝦飯｜樂園線→園區內餐飲'}
    ]},
    {label:'D5 美國村 • 逛街夕陽', items:[
      {time:'10:00', title:'美國村散策', note:'日落沙灘・商場・咖啡', link:'https://maps.google.com/?q=American+Village+Chatan'},
      {time:'18:00', title:'夕陽＆晚餐', note:'Vessel 展望浴・附近餐廳多'}
    ]},
    {label:'D6 那霸 • 還車返程', items:[
      {time:'09:00', title:'首里城（重建成果）', note:'視時間調整', link:'https://maps.google.com/?q=Shurijo+Castle'},
      {time:'12:30', title:'還車 → 機場', note:'預留油站加油＋還車檢查'}
    ]}
  ]
};

const jungleExtras: Item[] = [
  {time:'14:00', title:'JUNGLIA 叢林樂園', note:'新園區・高空滑索/越野/熱氣球', link:'https://maps.google.com/?q=JUNGLIA+Yanbaru'},
  {time:'17:30', title:'開車往美國村', note:'入住/看夕陽'}
];
const natureExtras: Item[] = [
  {time:'13:30', title:'古宇利大橋 → 古宇利島', note:'海景自駕・心型岩', link:'https://maps.google.com/?q=Kouri+Bridge'},
  {time:'15:00', title:'KOURI SHRIMP 蝦蝦飯', note:'排隊名店・早點去', link:'https://maps.google.com/?q=KOURI+SHRIMP'},
  {time:'17:30', title:'開車往美國村', note:'入住/看夕陽'}
];

function buildVariant(base: State, variant: 'nature'|'jungle'): State {
  const copy: State = JSON.parse(JSON.stringify(base));
  copy.variant = variant;
  const d4 = copy.days[3];
  d4.items = d4.items.slice(0,2);
  d4.items.push(...(variant==='jungle'?jungleExtras:natureExtras));
  return copy;
}

export default function ItineraryPage(){
  const [state, setState] = useState<State>(()=>{
    if (typeof window === 'undefined') return template;
    const raw = localStorage.getItem(KEY);
    if (!raw) return buildVariant(template,'nature');
    try{
      return JSON.parse(raw) as State;
    }catch(e){ return buildVariant(template,'nature'); }
  });
  const [day, setDay] = useState(0);

  useEffect(()=>{
    if (typeof window !== 'undefined') localStorage.setItem(KEY, JSON.stringify(state));
  }, [state]);

  const summary = useMemo(()=>{
    const items = state.days[day]?.items || [];
    return items.map(it => (it.time?it.time+' ': '') + it.title).join(' → ');
  }, [state, day]);

  function reorder(from: number, to: number){
    const next = {...state};
    const arr = next.days[day].items;
    const moved = arr.splice(from,1)[0];
    arr.splice(to, 0, moved);
    setState(next);
  }

  return (
    <section className="panel">
      <h1>行程規劃</h1>
      <p>可拖拉排序、即時新增/修改/刪除，並自動儲存在你的裝置（LocalStorage）。</p>
      <div style={{display:'flex', gap:8, flexWrap:'wrap', alignItems:'center', marginBottom:8}}>
        <button className="btn primary" onClick={()=>{
          const title = prompt('行程標題（必填）','咖啡休息 / 景點參觀');
          if(!title) return;
          const time = prompt('時間（24h，例如 14:30）','14:30')||'';
          const note = prompt('備註（可留空）','')||'';
          const link = prompt('連結（Google Maps/官網，可留空）','')||'';
          const next = {...state};
          next.days[day].items.push({time,title,note,link});
          setState(next);
        }}>＋ 新增行程</button>
        <button className="btn" onClick={()=>{
          const blob = new Blob([JSON.stringify(state,null,2)],{type:'application/json'});
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url; a.download = 'okinawa_itinerary_2026.json'; a.click(); URL.revokeObjectURL(url);
        }}>匯出 JSON</button>
        <label className="btn">
          匯入 JSON
          <input type="file" accept="application/json" style={{display:'none'}} onChange={(e)=>{
            const f = e.target.files?.[0]; if(!f) return;
            const reader = new FileReader();
            reader.onload = ()=>{
              try{
                const obj = JSON.parse(String(reader.result));
                if(!obj.days) throw new Error('格式不符');
                setState(obj);
              }catch(err:any){ alert('匯入失敗：'+err.message); }
            };
            reader.readAsText(f);
          }}/>
        </label>
        <button className="btn" onClick={()=>{
          if(!confirm('確定重置成範本？你目前的修改會被覆蓋。')) return;
          setState(buildVariant(template,'nature')); setDay(0);
        }}>重置成範本</button>

        <div style={{marginLeft:8}}>
          <label>第4天路線：</label>
          <select value={state.variant} onChange={(e)=>setState(buildVariant(state, e.target.value as any))}>
            <option value="nature">自然線（古宇利島＋蝦蝦飯）</option>
            <option value="jungle">JUNGLIA 叢林樂園線</option>
          </select>
        </div>
      </div>

      <div style={{display:'flex', gap:8, flexWrap:'wrap', margin:'8px 0'}}>
        {state.days.map((d, i)=>(
          <button
            key={i}
            onClick={()=>setDay(i)}
            className={'badge'}
            style={{background: i===day ? '#1f6fb4' : '#fff', color: i===day ? '#fff':'#0f172a', borderColor: i===day? 'transparent': 'var(--line)'}}
          >{d.label}</button>
        ))}
      </div>

      <div className="grid">
        <div>
          <div className="list">
            {state.days[day].items.map((it, idx)=>(
              <div className="card" key={idx}
                  draggable
                  onDragStart={(ev)=>{ ev.dataTransfer.setData('text/plain', String(idx)); ev.dataTransfer.effectAllowed='move'; }}
                  onDragOver={(ev)=>ev.preventDefault()}
                  onDrop={(ev)=>{ ev.preventDefault(); const from = Number(ev.dataTransfer.getData('text/plain')); reorder(from, idx);}}
              >
                <div className="handle" />
                <div className="item">
                  <h4>{(it.time? it.time+'｜':'')}{it.title}</h4>
                  <div className="meta">{it.note}</div>
                  <div className="meta">{it.link ? <a href={it.link} target="_blank" rel="noreferrer">📍 地圖/連結</a> : '—'}</div>
                </div>
                <div className="actions">
                  <button className="iconbtn" onClick={()=>{
                    const title = prompt('行程標題', it.title) || it.title;
                    const time = prompt('時間（24h）', it.time||'') || it.time;
                    const note = prompt('備註', it.note||'') || it.note;
                    const link = prompt('連結', it.link||'') || it.link;
                    const next = {...state};
                    next.days[day].items[idx] = {time,title,note,link};
                    setState(next);
                  }}>🖊 編輯</button>
                  <button className="iconbtn" onClick={()=>{
                    if(!confirm('要刪除這個行程嗎？')) return;
                    const next = {...state};
                    next.days[day].items.splice(idx,1);
                    setState(next);
                  }}>🗑 刪除</button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <aside>
          <div className="panel">
            <h3>今日摘要</h3>
            <p style={{color:'var(--muted)'}}>{summary || '今天還沒有行程，點「＋ 新增行程」開始吧！'}</p>
            <h3>住宿提要</h3>
            <p style={{color:'var(--muted)'}}>D2–D3 建議恩納（BEB5 / Monterey / Rizzan），D4 建議美國村（Vessel / La’gent / Lapin）。</p>
            <a className="btn" href="/stay">查看住宿卡片</a>
          </div>
        </aside>
      </div>
    </section>
  )
}
