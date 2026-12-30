<script setup>
import { ref, computed, watch } from 'vue'
const props = defineProps({rows:{type:Array,default:()=>[]}, pending:Boolean, failed:Boolean, sample:Boolean})
defineEmits(['retry'])
const year=ref(''), page=ref(1), limit=20
const key = s => s.trim().replace(/\s+/g,' ').toLocaleLowerCase('ru')
const cents = v => {const [a,b='']=String(v).split('.');return BigInt(a)*100n+BigInt(b.padEnd(2,'0'))}
const money = n => (n/100n).toLocaleString('ru-RU') + (n%100n ? ','+String(n%100n).padStart(2,'0') : '') + ' ₽'
const sum = list => list.reduce((n,t)=>n+cents(t.amount),0n)
const date = d => d.split('-').reverse().join('.')
const years=computed(()=>[...new Set(props.rows.map(r=>r.date.slice(0,4)))].sort().reverse())
const annual=computed(()=>years.value.map(y=>({y,total:sum(props.rows.filter(r=>r.date.startsWith(y)))})))
const maximum=computed(()=>annual.value.reduce((n,v)=>v.total>n?v.total:n,0n))
const rowsInYear=computed(()=>props.rows.filter(r=>r.date.startsWith(year.value)))
const total=computed(()=>sum(rowsInYear.value))
const width=(n,d)=>(d?Number(n*10000n/d)/100:0)+'%'
const palette=['#658ebd','#e59470','#e2af45','#8771b4','#5f9193','#cc7998']
const colors=computed(()=>new Map([...new Set(props.rows.map(r=>key(r.fund)))].sort().map((k,i)=>[k,palette[i%palette.length]])))
const funds=computed(()=>{
  const groups=new Map()
  for (const r of rowsInYear.value){
    const k=key(r.fund)
    if(!groups.has(k))groups.set(k,{name:r.fund,amount:0n,color:colors.value.get(k)})
    groups.get(k).amount+=cents(r.amount)
  }
  return [...groups.values()].sort((a,b)=>a.amount>b.amount?-1:a.amount<b.amount?1:0)
})
watch(()=>props.rows,()=>{year.value='';page.value=1})
watch(year,()=>{page.value=1})
</script>
<template>
<div class="pageBody">
<main class="wrap donate24">
  <nav class="crumb" aria-label="Хлебные крошки"><a href="/">Главная</a><span>/</span>ДОБРОПОЛЮС</nav>
  <section class="mast24"><div><div class="label24"><img class="heart13" style="object-fit:contain;flex:none" alt="" aria-hidden="true" src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTYiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA1NiA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMjcuOTM5MiA0OC4wMDAyVjMwLjgyNDFDMTguNjI3MSAyNS42ODY3IDkuMzEyMSAyMC41NDk0IDAgMTUuNDEyMUM5LjMxMjEgMjYuMjc1NyAxOC42MjcxIDM3LjEzNjUgMjcuOTM5MiA0OC4wMDAyWiIgZmlsbD0iIzBCNTYzRSIvPjxwYXRoIGQ9Ik0yNi4xNTQxIDQzLjU2NjZWMzEuNDMzQzE5LjU3NDQgMjcuODA0MSAxMi45OTc2IDI0LjE3NTMgNi40MTc5NyAyMC41NDY0QzEyLjk5NzYgMjguMjIwOCAxOS41NzQ0IDM1Ljg5MjIgMjYuMTU0MSA0My41NjY2WiIgZmlsbD0idXJsKCNwYWludDBfbGluZWFyXzEwMV8xOTkzKSIvPjxwYXRoIGQ9Ik01NS44NzggMTUuNDEyMUwzNi44NTE2IDM5LjkyMzVMNTEuNTc2OCAxNi4zMDU3TDU1Ljg3OCAxNS40MTIxWiIgZmlsbD0iIzBCNTYzRSIvPjxwYXRoIGQ9Ik03LjM5MDYyIDEwLjcwNTZDMTQuMjQwNCA4LjA3OTQ5IDIxLjA5MDEgNS40NTA0OSAyNy45Mzk5IDIuODI0MzdWMEMyMS4wOTAxIDMuNTY4NTQgMTQuMjQwNCA3LjEzNzA3IDcuMzkwNjIgMTAuNzA4NVYxMC43MDU2WiIgZmlsbD0iIzE2OTk2NyIvPjxwYXRoIGQ9Ik01NS44Nzg2IDE1LjQxMTlDNDYuNTY2NSAyMC41NTIxIDM3LjI1MTYgMjUuNjg5NCAyNy45Mzk1IDMwLjgyNjhWMEMzNy4yNTE2IDUuMTM3MzEgNDYuNTY2NSAxMC4yNzc1IDU1Ljg3ODYgMTUuNDE0OFYxNS40MTE5WiIgZmlsbD0iIzE2OTk2NyIvPjxwYXRoIG9wYWNpdHk9IjAuNTkiIGQ9Ik00OS4xMzc0IDE2LjUyOTVDNDIuNjg5OSAyMC4wODY2IDM2LjI0MjQgMjMuNjQzNiAyOS43OTQ5IDI3LjIwMDdWNS44NTg0QzM2LjI0MjQgOS40MTU0NCA0Mi42ODk5IDEyLjk3MjUgNDkuMTM3NCAxNi41Mjk1WiIgZmlsbD0idXJsKCNwYWludDFfbGluZWFyXzEwMV8xOTkzKSIvPjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMTAxXzE5OTMiIHgxPSItMC42ODc0OTkiIHkxPSIxNi4xODQ4IiB4Mj0iMTkuNjQ2MyIgeTI9IjMyLjMzMjMiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KPHN0b3Agc3RvcC1jb2xvcj0id2hpdGUiLz4KPHN0b3Agb2Zmc2V0PSIwLjIyIiBzdG9wLWNvbG9yPSJ3aGl0ZSIgc3RvcC1vcGFjaXR5PSIwLjU3NzYiLz4KPHN0b3Agb2Zmc2V0PSIwLjYiIHN0b3AtY29sb3I9IndoaXRlIiBzdG9wLW9wYWNpdHk9IjAuMTI5NiIvPgo8c3RvcCBvZmZzZXQ9IjAuODciIHN0b3AtY29sb3I9IndoaXRlIiBzdG9wLW9wYWNpdHk9IjAuMDEiLz4KPHN0b3Agb2Zmc2V0PSIxIiBzdG9wLWNvbG9yPSJ3aGl0ZSIgc3RvcC1vcGFjaXR5PSIwIi8+CjwvbGluZWFyR3JhZGllbnQ+CjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQxX2xpbmVhcl8xMDFfMTk5MyIgeDE9IjI1LjY5NDgiIHkxPSIzNC4wNzA1IiB4Mj0iMzguOTI2IiB5Mj0iMTIuMDkzMyIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPgo8c3RvcC8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1vcGFjaXR5PSIwIi8+CjwvbGluZWFyR3JhZGllbnQ+CjwvZGVmcz4KPC9zdmc+Cg=="> ДОБРОПОЛЮС</div><h1>Помощь людям<br>через фонды</h1><p>{{ rows.length ? 'Мы поддерживаем благотворительные фонды. Здесь видно, кому, когда и сколько мы перечислили и на что направлена помощь.' : failed || pending ? 'Здесь мы публикуем сведения о помощи благотворительным фондам.' : 'Планируем поддерживать благотворительные фонды. Здесь можно будет увидеть, кому, когда и сколько мы перечислили и на что направлена помощь.' }}</p></div>
<svg viewBox="0 0 450 250" class="heart24" role="img" aria-label="Зелёное сердце на раскрытых ладонях">
<defs><linearGradient id="lg24" x2="1" y2="1"><stop stop-color="#45b98a"/><stop offset="1" stop-color="#147051"/></linearGradient><pattern id="dot24" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.25" fill="#72a7cd"/></pattern></defs>
<circle cx="235" cy="129" r="116" fill="#cfe8f8"/><circle cx="231" cy="122" r="95" fill="#ebf6ff"/><path d="M56 46h117v155H56zm227 2h115v152H283Z" fill="url(#dot24)" opacity=".55"/>
<path d="M226 167 151 97C104 46 182-5 226 48 271-5 349 46 302 97Z" fill="url(#lg24)"/><path d="M226 167V48L151 97Z" fill="#208763"/><path d="M226 167 302 97 226 48Z" fill="#10694f"/><path d="M226 48Q259 5 297 33L302 97Z" fill="#2e9c74"/>
<g id="palm24"><path d="M64 143 106 115Q116 108 129 118L164 149 206 164Q223 173 215 198L203 215 146 207Q134 206 121 198L67 168Z" fill="#ffdbc1" stroke="#e09a72" stroke-width="2"/><path d="M149 143Q137 139 132 147Q127 156 144 166L180 183" fill="none" stroke="#d4825c" stroke-width="2.4" stroke-linecap="round"/><path d="M43 149 80 114 118 188 85 213Z" fill="#396b9b"/><path d="M72 121 80 114 118 188 110 194Z" fill="#79b3dd"/><circle cx="88" cy="183" r="4" fill="white"/></g>
<use href="#palm24" transform="translate(452 0) scale(-1 1)"/>
<path d="M100 48v22m-11-11h22M356 70v26m-13-13h26M340 31v10m-5-5h10" stroke="#e5a331" stroke-width="3" stroke-linecap="round"/></svg></section>
  <div class="ctrl24">
    <h2>Отчёт о помощи</h2>
    <div v-if="!failed && !pending" class="period24" role="group" aria-label="Период">
      <button v-for="y in ['',...years]" :key="y" :aria-pressed="y===year" @click="year=y">{{ y || 'Все годы' }}</button>
    </div>
  </div>
  <div v-if="pending" role="status">Загружаем отчёт…</div>
  <div v-else-if="failed" role="alert" class="empty24">Отчёт временно недоступен. <button @click="$emit('retry')">Повторить</button></div>
  <template v-else>
    <div v-if="sample" class="example24">Учебный пример · Фонды и суммы вымышлены</div>
    <div class="stats24" aria-live="polite">
      <div class="stat24"><span>Перечислено</span><b>{{ money(total) }}</b></div>
      <div class="stat24"><span>Фондов</span><b>{{ funds.length }}</b></div>
      <div class="stat24"><span>Переводов</span><b>{{ rowsInYear.length }}</b></div>
    </div>
    <div v-if="!rows.length" class="empty24">
      <svg viewBox="0 0 48 48" stroke="#538bb5" stroke-width="2" fill="none" stroke-linecap="round" aria-hidden="true"><rect x="7" y="7" width="34" height="36" rx="6"/><path d="M16 33V24m8 9V16m8 17V21"/></svg>
      <div><h3>Переводов пока нет</h3><p>После первого перевода здесь появятся название фонда, сумма, дата и цель помощи.</p></div>
    </div>
    <template v-else>
      <div class="charts24">
        <section class="chart24"><h3>Суммы по годам</h3>
          <button v-for="a in annual" :key="a.y" class="year24" :class="{sel24:a.y===year}" :aria-pressed="a.y===year" @click="year=a.y">
            <span>{{a.y}}</span><span class="bar24"><i :style="{width:width(a.total,maximum)}"></i></span><b>{{money(a.total)}}</b>
          </button>
        </section>
        <section class="chart24"><h3>Кому помогли</h3>
          <div v-for="f in funds" :key="f.name">
            <div class="fundrow24"><span>{{f.name}}</span><b>{{money(f.amount)}}</b></div>
            <div class="bar24"><i :style="{width:width(f.amount,total),background:f.color}"></i></div>
          </div>
        </section>
      </div>
      <section class="log24">
        <h3>Переводы {{year ? 'за '+year+' год' : 'за все годы'}}</h3>
        <div class="drow24" aria-hidden="true"><span>Дата</span><span>Фонд</span><span>Назначение</span><span>Сумма</span></div>
        <div v-for="(row,i) in rowsInYear.slice((page-1)*limit,page*limit)" :key="i" class="drow24">
          <time :datetime="row.date">{{date(row.date)}}</time><span>{{row.fund}}</span><span>{{row.purpose}}</span><b>{{money(cents(row.amount))}}</b>
        </div>
        <div v-if="rowsInYear.length>limit" class="ctrl24">
          <button :disabled="page===1" @click="page--">Назад</button>
          <span>{{page}} из {{Math.ceil(rowsInYear.length/limit)}}</span>
          <button :disabled="page*limit>=rowsInYear.length" @click="page++">Дальше</button>
        </div>
      </section>
    </template>
  </template>
  <slot/>
</main>
</div>
</template>
<style scoped>
.pageBody {--ink:#262d37;--dim:#595e65;--r:#cc1836;font:17px/1.38 'GT Eesti Pro Text', Arial, sans-serif;color:var(--ink);background:white}
*{box-sizing:border-box}
.wrap{width:min(1300px,93%);margin:auto}
.crumb{color:var(--dim);font-size:15px}.crumb a{color:var(--ink);text-decoration:none}.crumb span{margin:0 10px;color:#94969a}
h1,h2,h3,p{margin:0;font:inherit;font-weight:700;line-height:1.2}
h3{font-size:20px}.pageBody p{font-weight:400;line-height:1.38}
button{color:inherit;font:inherit;background:none;border:0;text-align:inherit}button:disabled{opacity:.5}
.donate24{--pine:#096347;--pale:#eaf6ef;--ink:#16362c;padding:22px 0 34px;color:#172e27}
.donate24 .crumb{margin:0 0 16px}
.mast24{display:grid;grid-template-columns:1.28fr 1fr;align-items:center;padding:32px 54px;border-radius:22px;border:1px solid #d5e7db;background:linear-gradient(112deg,#f8fffb,#e3f6eb 64%,#d1efdf)}
.label24{display:flex;align-items:center;gap:11px;color:var(--pine);font-size:21px;font-weight:700;letter-spacing:.03em}
.label24 img{width:34px}
.mast24 h1{font-size:clamp(36px,3.3vw,53px);margin:18px 0 13px;letter-spacing:-.04em;line-height:1.04}
.mast24 p{max-width:580px;font-size:18px;color:#365c4e}
.mast24 .heart24{width:100%;height:auto;max-height:267px}

.ctrl24,.period24,.fundrow24{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.ctrl24{margin:28px 0 17px}
.ctrl24 h2{font-size:30px}
.period24{gap:4px;padding:4px;background:#fff;border-radius:32px}
.donate24 button{font-size:16px;font-weight:500;cursor:pointer;border-radius:32px;padding:10px 18px;line-height:1.15}
.donate24 button:hover{color:#0a6649;background:#d9f3e5}
.period24 button[aria-pressed=true]{background:var(--pine);color:white}
.donate24 button:focus-visible{outline:2px solid #159461}
.example24{padding:10px 18px;color:#76500a;background:#fff2cf;border-radius:10px;font-size:15px;margin-bottom:14px}
.donate24 [hidden]{display:none!important}

.stats24,.charts24{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:14px}
.stat24,.chart24,.log24,.empty24{background:white;border:1px solid #e4e9e6;border-radius:17px;padding:22px 26px;min-width:0}
.stat24:first-child{background:#0d654d;color:white;border:0}
.stat24 b{font-size:clamp(27px,2.4vw,36px);display:block;letter-spacing:-.035em;margin-top:8px;line-height:1.15;overflow-wrap:anywhere}
.stat24 span{font-size:16px}
.charts24{grid-template-columns:1fr 1.18fr;margin:14px 0}
.chart24 h3,.log24 h3{margin-bottom:20px;font-size:21px}
.bar24{height:8px;border-radius:15px;background:#edf2ef;overflow:hidden}
.bar24 i{height:100%;background:#48a782;border-radius:12px;display:block}
.donate24 .year24{width:100%;display:grid;grid-template-columns:48px 1fr auto;align-items:center;gap:13px;font-size:16px;padding:12px 4px;border-radius:6px}
.year24 .bar24{height:15px}
.year24.sel24 .bar24 i{background:#086249}
.fundrow24{font-size:16px;margin:12px 0 6px;overflow-wrap:anywhere}
.fundrow24 b{font-weight:500}
.log24{margin:14px 0 0}
.drow24{display:grid;grid-template-columns:1fr 2fr 2.4fr 1fr;gap:14px;padding:14px 0;border-top:1px solid #edf0ed;font-size:16px;overflow-wrap:anywhere}
.drow24>*:last-child{text-align:right;font-weight:500}
.drow24:first-of-type{color:#596861;font-size:14px;border:none;padding-top:0}
.empty24{display:flex;align-items:center;gap:22px;margin-top:14px;padding:30px}
.empty24 svg{width:56px;height:56px}
.empty24 p{margin-top:7px}

@media(max-width:850px){.mast24{padding:25px}
.mast24 p{font-size:16px}
.charts24{grid-template-columns:1fr}
.stat24,.chart24,.log24,.empty24{padding:16px}
.donate24 button{font-size:15px;padding:9px 13px}
.drow24{font-size:14px}
}

@media(max-width:650px){.donate24{padding-top:12px}
.mast24{grid-template-columns:1fr;padding:20px 19px 6px;gap:8px}
.mast24 h1{font-size:30px;margin:13px 0}
.mast24 .heart24{height:145px}
.label24{font-size:17px}
.label24 img{width:26px}
.ctrl24 h2{font-size:24px}
.ctrl24{margin-top:21px;gap:8px}
.stats24{grid-template-columns:1fr 1fr;gap:9px}
.stat24:first-child{grid-column:span 2}
.stat24 span{font-size:14px}
.stat24 b{font-size:25px}
.period24{overflow-x:auto;flex-wrap:nowrap;max-width:100%}
.period24 button{white-space:nowrap}
.empty24{align-items:flex-start;gap:13px}
.empty24 svg{width:32px;height:32px}
.empty24 h3{font-size:18px}
.empty24 p{font-size:15px}
.drow24{grid-template-columns:1fr auto;gap:6px}
.drow24:first-of-type{display:none}
.drow24>*:first-child{color:#64776c}
.drow24>*:nth-child(2){grid-row:2;font-weight:500}
.drow24>*:nth-child(3){grid-column:span 2}
.drow24>*:last-child{grid-column:2;grid-row:1}
.fundrow24,.donate24 .year24{font-size:14px}
}

.pageBody {background:#fff}
@media(max-width:979px){.pageBody{padding-bottom:80px}}
.donate24 {--ink:#262d37;--pine:#086948;color:var(--ink)}
.mast24 {background:linear-gradient(112deg,#fffdfa 2%,#fff8ed 78%,#fff5e7);border-color:#f1e7d8}
.mast24 p,.empty24 p,.drow24:first-of-type,.drow24>*:first-child {color:#505965}
.period24 {background:#f2f4f6}
.period24 button[aria-pressed=true] {background:#34475c;color:#fff}
.donate24 button:hover {background:#edf3fa;color:#233f5d}
.stat24,.chart24,.empty24,.log24,.drow24 {border-color:#e0e5eb}
.stat24:first-child {background:#e8f3fc;color:#243347}
.stat24:nth-child(2) {background:#fff0e6;border-color:#fff0e6}
.stat24:nth-child(3) {background:#fff6dd;border-color:#fff6dd}
.bar24 {background:#edf1f5}
.year24 .bar24 i {background:#72a7cf}
.year24.sel24 .bar24 i {background:#346d9b}
.empty24 svg {stroke:#538bb5}

.mast24 svg{display:block}.donate24 .year24{grid-template-columns:42px minmax(12px,1fr) minmax(65px,auto)}
.year24 b{text-align:right;overflow-wrap:anywhere}.period24{flex-wrap:wrap}
.drow24>*:last-child{overflow-wrap:anywhere}.empty24 svg{flex:none}
@media(max-width:650px){.donate24 .year24{font-size:14px;gap:7px}.drow24>*:last-child{min-width:0}.drow24{grid-template-columns:minmax(0,1fr) minmax(84px,40%)}}
</style>
