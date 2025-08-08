
export default function Home(){
  return (
    <section className="panel">
      <h1>總覽</h1>
      <p>這是你的「一站式沖繩 6D5N 自駕旅行系統」。目前開放：<b>行程</b>（可拖拉/編輯/儲存）與 <b>住宿</b>（卡片/篩選）。</p>
      <div style={{display:'flex', gap:12, flexWrap:'wrap', marginTop:12}}>
        <a className="btn primary" href="/itinerary">打開行程規劃</a>
        <a className="btn" href="/stay">查看住宿清單</a>
      </div>
    </section>
  )
}
