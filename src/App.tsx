import { useEffect, useMemo, useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import {
  ArrowDownWideNarrow, ArrowRight, ArrowUpRight, Baby, BatteryFull, Bell,
  CalendarDays, Camera, Cat, Check, ChevronDown, ChevronLeft, ChevronRight,
  Circle, Clock, Dog, Ellipsis, FileText, Footprints, Heart, HeartHandshake,
  HelpCircle, House, LocateFixed, MapPin, MessageCircle, MoreHorizontal, PawPrint,
  Rabbit, Search, Settings, ShieldCheck, Signal, SlidersHorizontal, Sparkles,
  UserRound, UsersRound, Wifi, X,
} from 'lucide-react'

type Version = 'discovery' | 'journal' | 'map' | 'quiz' | 'messages' | 'favorites' | 'profile'
type Pet = { name: string; breed: string; age: string; distance: string; image: string; story: string; traits: string[] }

const pets: Pet[] = [
  { name: '阿福', breed: '金毛', age: '1岁', distance: '800m', image: 'https://images.unsplash.com/photo-1593037029292-a850b2142c46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080', story: '喜欢把球捡回来，也喜欢静静趴在你脚边。', traits: ['亲人黏人', '喜欢散步', '已绝育'] },
  { name: '橘子', breed: '橘猫', age: '8个月', distance: '1.2km', image: 'https://images.unsplash.com/photo-1651590733106-3147aea068b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080', story: '有点慢热，熟悉后会主动蹭蹭。', traits: ['安静独立', '已免疫', '已驱虫'] },
  { name: '糯米', breed: '比熊', age: '2岁', distance: '3.6km', image: 'https://images.unsplash.com/photo-1716158690308-25a97fc47261?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080', story: '玩具收藏家，正在学习独处。', traits: ['活泼亲人', '已绝育', '会定点'] },
]

const versions: { id: Version; label: string }[] = [
  { id: 'discovery', label: '首页' }, { id: 'journal', label: '手账' },
  { id: 'map', label: '地图' }, { id: 'quiz', label: '评估' },
]

function StatusBar() {
  return <div className="status"><b>9:41</b><div><Signal size={14}/><Wifi size={14}/><BatteryFull size={18}/></div></div>
}

function MiniBar({ title, back, onBack }: { title?: string; back?: boolean; onBack?: () => void }) {
  return <div className="mini-bar">
    {back ? <button className="icon-btn back" onClick={onBack} aria-label="返回"><ChevronLeft size={22}/></button> : <div className="brand"><span><PawPrint size={18}/></span><b>暖爪领养</b></div>}
    {title && <b className="mini-title">{title}</b>}
    <div className="wechat"><Ellipsis size={18}/><Circle size={15}/></div>
  </div>
}

function BottomNav({ active, onChange, notify }: { active: Version; onChange: (v: Version) => void; notify: (message: string) => void }) {
  const tabs: [Version, string, LucideIcon][] = [['discovery','首页',House],['messages','消息',MessageCircle],['favorites','收藏',Heart],['profile','我的',UserRound]]
  return <nav className="bottom-nav" aria-label="主导航"><nav>
    {tabs.map(([id,label,Icon]) => <button key={id} className={active === id ? 'active' : ''} onClick={() => onChange(id)}><Icon size={20} fill={active===id?'currentColor':'none'}/><span>{label}</span></button>)}
  </nav></nav>
}

function HeartButton({ name, favorites, toggle, className = '' }: { name: string; favorites: Set<string>; toggle: (name: string) => void; className?: string }) {
  return <button className={`heart-btn ${className} ${favorites.has(name) ? 'liked' : ''}`} onClick={e => { e.stopPropagation(); toggle(name) }} aria-label={`收藏${name}`}><Heart size={17} fill={favorites.has(name) ? 'currentColor' : 'none'}/></button>
}

function PetRow({ pet, onOpen }: { pet: Pet; onOpen: (pet: Pet) => void }) {
  return <button className="pet-row" onClick={() => onOpen(pet)}><img src={pet.image} alt={pet.name}/><span className="pet-row-copy"><b>{pet.name}</b><small>{pet.breed} · {pet.age}</small><em>{pet.story}</em></span><span className="distance">{pet.distance}<ChevronRight size={16}/></span></button>
}

function Discovery({ favorites, toggle, onOpen, notify }: ViewProps) {
  const [category, setCategory] = useState('全部')
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => pets.filter(p => (category === '全部' || (category === '狗狗' ? p.breed !== '橘猫' : category === '猫咪' ? p.breed === '橘猫' : false)) && `${p.name}${p.breed}`.includes(query)), [category, query])
  const hero = filtered.find(p => p.name === '阿福')
  return <>
    <MiniBar/>
    <main className="content discovery">
      <section className="intro"><span className="eyebrow"><Heart size={13}/>用领养，代替购买</span><h1>今天，也等一个家</h1><p>遇见同城小可爱，开启双向奔赴的新生活</p></section>
      <label className="search"><Search size={19}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="搜索品种、名字或救助机构"/><button onClick={() => notify('可按距离、年龄和性格筛选')} aria-label="筛选"><SlidersHorizontal size={16}/></button></label>
      <div className="categories">{[['猫咪', Cat], ['狗狗', Dog], ['兔子', Rabbit], ['全部', PawPrint]].map(([label, Icon], i) => <button key={label as string} className={category === label ? 'selected' : ''} onClick={() => setCategory(label as string)}><span className={`category-icon c${i}`}><Icon size={23}/></span><span>{label as string}</span></button>)}</div>
      {hero && <section><div className="section-head"><h2>本周心动嘉宾</h2><small>01 / 遇见阿福</small></div><article className="hero-card"><div className="hero-photo"><img src={hero.image} alt="金毛阿福"/><span className="health"><ShieldCheck size={13}/>已免疫 · 已驱虫</span></div><div className="hero-info"><div><div className="name-line"><h3>阿福</h3><span>金毛 · 1岁</span></div><p><MapPin size={12}/>杭州 · 距你 2.4km</p></div><button className="primary compact" onClick={() => onOpen(hero)}>认识TA<ArrowUpRight size={15}/></button></div></article></section>}
      <section><div className="section-head"><h2>附近的小可爱</h2><button className="text-btn" onClick={() => setCategory('全部')}>查看全部<ChevronRight size={13}/></button></div>{filtered.length ? <div className="pet-grid">{filtered.filter(p => p.name !== '阿福').map(p => <article className="small-pet" key={p.name} onClick={() => onOpen(p)}><div className="small-photo"><img src={p.image} alt={p.name}/><HeartButton name={p.name} favorites={favorites} toggle={toggle}/></div><div><b>{p.name}</b><small>{p.age}</small><p>{p.breed} · {p.distance}</p></div></article>)}{filtered.length === 1 && hero && <button className="empty-mini" onClick={() => onOpen(hero)}>查看阿福的完整档案<ArrowRight size={15}/></button>}</div> : <div className="empty"><PawPrint size={28}/><b>暂时没有找到</b><span>换个分类或关键词试试吧</span></div>}</section>
    </main>
  </>
}

function Journal({ favorites, toggle, onOpen }: ViewProps) {
  const [filter, setFilter] = useState('为你推荐')
  return <><MiniBar/><main className="content journal"><div className="location-row"><span><MapPin size={14}/>杭州市 · 西湖区</span><button className="icon-btn"><Bell size={17}/></button></div><section className="intro"><span className="english">MEET YOUR NEW FAMILY</span><h1>遇见，刚刚好</h1><p>不只看眼缘，也看看彼此的生活</p></section><div className="filter-chips">{['为你推荐','猫咪','狗狗','其他'].map(x => <button className={filter === x ? 'active' : ''} onClick={() => setFilter(x)} key={x}>{x}</button>)}</div><section><div className="section-head"><h2><Sparkles size={16}/>今日有缘 · NO.018</h2><span className="match">92% 合拍</span></div><article className="match-card"><div className="match-photo"><img src={pets[0].image} alt="阿福生活照"/><HeartButton name="阿福" favorites={favorites} toggle={toggle}/><span><Camera size={12}/>救助人镜头下的阿福</span></div><div className="profile"><div className="name-line"><h3>阿福</h3><small>金毛 · 男孩 · 1岁</small></div><blockquote>{pets[0].story}</blockquote><div className="traits">{[['亲人黏人',Heart],['喜欢散步',Footprints],['已绝育',ShieldCheck]].map(([t,I]) => <span key={t as string}><I size={12}/>{t as string}</span>)}</div><button className="primary" onClick={() => onOpen(pets[0])}><MessageCircle size={17}/>聊聊我们的新生活<ArrowRight size={16}/></button></div></article></section><section><div className="section-head"><h2>刚刚来到暖爪</h2><small>全部 24 位 ›</small></div><div className="pet-list">{pets.slice(1).map(p => <PetRow key={p.name} pet={p} onOpen={onOpen}/>)}</div></section></main></>
}

function NearbyMap({ onOpen, notify }: ViewProps) {
  const [range, setRange] = useState(3)
  return <><MiniBar/><main className="content map-view"><div className="location-row"><button className="range" onClick={() => setRange(range === 3 ? 5 : 3)}><MapPin size={14}/>西湖区 · {range}km内<ChevronDown size={13}/></button><button className="icon-btn"><Bell size={17}/></button></div><section className="intro"><span className="eyebrow"><PawPrint size={13}/>领养，从一次附近散步开始</span><h1>小可爱，就在附近</h1><p>发现身边的救助驿站，轻松预约第一次见面</p></section><div className="map"><div className="park p1"/><div className="park p2"/><div className="road r1"/><div className="road r2"/><div className="road r3"/><span className="map-count"><PawPrint size={14}/>附近 {range === 3 ? 12 : 24} 只待领养</span>{[['cat',12,43],['dog',76,25],['other',70,75]].map(([n,x,y]) => <button key={n as string} className="map-marker" style={{left:`${x}%`,top:`${y}%`}} onClick={() => notify('已选中救助驿站')}><PawPrint size={17}/></button>)}<button className="pet-marker" onClick={() => onOpen(pets[0])}><img src={pets[0].image} alt="阿福的位置"/></button><button className="locate" onClick={() => notify('已回到你的当前位置')}><LocateFixed size={17}/></button></div><section><div className="section-head"><h2>离你最近</h2><small><ArrowDownWideNarrow size={13}/>按距离排序</small></div><div className="pet-list">{pets.slice(0,2).map(p => <PetRow key={p.name} pet={p} onOpen={onOpen}/>)}</div></section><button className="open-day" onClick={() => notify('已为你预约周六 14:00 的开放日')}><span><CalendarDays size={18}/></span><div><b>周六领养开放日</b><small>14:00–17:00 · 暖爪西湖驿站</small></div><ArrowRight size={17}/></button></main></>
}

type ViewProps = { favorites: Set<string>; toggle: (name: string) => void; onOpen: (pet: Pet) => void; notify: (message: string) => void }

const quizSteps = [
  { title: '你的居住情况？', key: 'home', options: [['自有住房','稳定的长期居住环境',House],['整租住房','空间独立，房东允许养宠',HeartHandshake],['合租住房','需要兼顾室友与空间',UsersRound],['暂不确定','先了解，再慢慢决定',MoreHorizontal]] },
  { title: '平时谁在家？', key: 'family', options: [['一个人住','安静独立，也有自己的节奏',UserRound],['和伴侣住','一起分担陪伴与照料',HeartHandshake],['有小朋友','更需要温顺、耐心的伙伴',Baby],['和父母住','生活规律，家庭成员较多',UsersRound]] },
  { title: '每天能陪伴多久？', key: 'time', options: [['1小时以内','适合更独立的宠物',UserRound],['1–2小时','每天固定互动与散步',Footprints],['2–4小时','有充足时间建立默契',Heart],['几乎都在家','可以给予全天陪伴',House]] },
  { title: '你期待怎样的TA？', key: 'expect', options: [['安静陪伴','一起享受松弛的日常',Cat],['活泼爱玩','每天都有新鲜互动',Dog],['亲人黏人','喜欢被需要的感觉',Heart],['顺其自然','相信刚刚好的缘分',PawPrint]] },
] as const

function Quiz({ onComplete, onSkip, notify }: { onComplete: () => void; onSkip: () => void; notify: (message: string) => void }) {
  const [step, setStep] = useState(1)
  const [answers, setAnswers] = useState<Record<string,string>>({ family: '和伴侣住' })
  const current = quizSteps[step]
  return <><MiniBar title="领养匹配" back onBack={() => step > 0 ? setStep(step - 1) : onSkip()}/><main className="quiz-content"><div className="quiz-main"><div className="progress"><div><b>生活方式匹配</b><span>0{step + 1} / 04</span></div><section>{quizSteps.map((s,i) => <i key={s.key} className={i <= step ? 'done' : ''}/>)}</section></div><section className="intro"><span className="english">ABOUT YOUR EVERYDAY</span><h1>先聊聊你的生活</h1><p>没有标准答案，只为更合适的相遇</p></section><h2 className="question"><span><PawPrint size={17}/></span>{current.title}</h2><div className="quiz-options">{current.options.map(([label,desc,Icon]) => <button key={label} className={answers[current.key] === label ? 'selected' : ''} onClick={() => setAnswers({...answers,[current.key]:label})}><span className="option-icon"><Icon size={19}/></span><span><b>{label}</b><small>{desc}</small></span><i>{answers[current.key] === label && <Check size={12}/>}</i></button>)}</div><p className="privacy"><ShieldCheck size={14}/>仅用于宠物适配，不会公开你的生活信息</p></div><footer className="quiz-footer"><button className="primary" disabled={!answers[current.key]} onClick={() => { if (!answers[current.key]) return notify('先选一个最符合你的答案'); step < 3 ? setStep(step + 1) : onComplete() }}>{step < 3 ? '下一步，继续了解你' : '生成我的匹配'}<ArrowRight size={17}/></button><button onClick={onSkip}>暂时跳过，直接看看宠物</button></footer></main></>
}

function Messages() {
  const list = [
    { name: '阿福的救助人小满', pet: '阿福', msg: '阿福最近学会了握手，下周末要不要来看看？', time: '10:23', img: pets[0].image, unread: true },
    { name: '暖爪西湖驿站', pet: '开放日提醒', msg: '本周六开放日还剩 3 个名额，记得预约。', time: '昨天', img: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400', unread: true },
    { name: '橘子的中转家庭', pet: '橘子', msg: '橘子今天主动出来吃饭啦！', time: '周一', img: pets[1].image, unread: false },
  ]
  return <><MiniBar title="消息"/><main className="content messages"><div className="section-head"><h2>领养沟通</h2><span>{list.filter(x=>x.unread).length} 条未读</span></div>{list.map(m => <div className="message-item" key={m.name}><img src={m.img} alt={m.pet}/><div className="message-meta"><b>{m.name}</b><span>{m.msg}</span><small>{m.time}</small></div>{m.unread && <span className="unread"/>}</div>)}</main></>
}

function Favorites({ favorites, toggle, onOpen }: ViewProps) {
  const list = pets.filter(p => favorites.has(p.name))
  return <><MiniBar title="收藏"/><main className="content favorites"><div className="section-head"><h2>你的心愿单</h2><span>{list.length} 位小可爱</span></div>{list.length ? <div className="pet-list">{list.map(p => <PetRow key={p.name} pet={p} onOpen={onOpen}/>)}</div> : <div className="empty-state"><Heart size={36}/><h3>还没有收藏</h3><p>给心动的小可爱点颗爱心，方便随时回看</p></div>}</main></>
}

function Profile() {
  return <><MiniBar title="我的"/><main className="content profile"><div className="profile-header"><div className="avatar"><UserRound size={40}/></div><h2>阿暖</h2><p>加入暖爪第 12 天 · 杭州</p></div><div className="stats"><div className="stat"><b>3</b><span>浏览</span></div><div className="stat"><b>2</b><span>收藏</span></div><div className="stat"><b>1</b><span>申请</span></div></div><div className="menu-list"><button className="menu-item"><span className="menu-icon"><FileText size={17}/></span>我的领养申请<ChevronRight size={16} className="menu-arrow"/></button><button className="menu-item"><span className="menu-icon"><Heart size={17}/></span>我的心愿单<ChevronRight size={16} className="menu-arrow"/></button><button className="menu-item"><span className="menu-icon"><Clock size={17}/></span>开放日预约<ChevronRight size={16} className="menu-arrow"/></button></div><div className="menu-list"><button className="menu-item"><span className="menu-icon"><Settings size={17}/></span>账号设置<ChevronRight size={16} className="menu-arrow"/></button><button className="menu-item"><span className="menu-icon"><HelpCircle size={17}/></span>帮助与反馈<ChevronRight size={16} className="menu-arrow"/></button></div></main></>
}

function PetSheet({ pet, onClose, favorites, toggle, notify }: { pet: Pet; onClose: () => void; favorites: Set<string>; toggle: (name: string) => void; notify: (message: string) => void }) {
  return <div className="sheet-backdrop" onClick={onClose}><section className="pet-sheet" onClick={e => e.stopPropagation()}><button className="sheet-close" onClick={onClose}><X size={18}/></button><img src={pet.image} alt={pet.name}/><div className="sheet-body"><span className="eyebrow"><PawPrint size={13}/>暖爪认证领养档案</span><h2>{pet.name}<small>{pet.breed} · {pet.age}</small></h2><p>{pet.story}</p><div className="traits">{pet.traits.map(t => <span key={t}>{t}</span>)}</div><div className="sheet-actions"><HeartButton name={pet.name} favorites={favorites} toggle={toggle} className="static"/><button className="primary" onClick={() => { notify(`已发送对${pet.name}的领养意向`); onClose() }}><MessageCircle size={17}/>申请领养</button></div></div></section></div>
}

export default function App() {
  const [version, setVersion] = useState<Version>('discovery')
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null)
  const [toast, setToast] = useState('')
  useEffect(() => { if (!toast) return; const timer = window.setTimeout(() => setToast(''), 2200); return () => window.clearTimeout(timer) }, [toast])
  const toggle = (name: string) => setFavorites(old => { const next = new Set(old); next.has(name) ? next.delete(name) : next.add(name); setToast(next.has(name) ? `已收藏${name}` : `已取消收藏${name}`); return next })
  const props: ViewProps = { favorites, toggle, onOpen: setSelectedPet, notify: setToast }
  const isFull = version === 'messages' || version === 'favorites' || version === 'profile'
  return <div className="prototype"><div className="demo-bar"><span>交互原型</span><div>{versions.map(v => <button key={v.id} className={version === v.id ? 'active' : ''} onClick={() => { setVersion(v.id); setSelectedPet(null) }}>{v.label}</button>)}</div></div><div className={`phone ${version}`}>
    {version !== 'quiz' && <StatusBar/>}
    {version === 'quiz' ? <><StatusBar/><Quiz onComplete={() => { setSelectedPet(pets[0]); setToast('根据你的生活，为你匹配到阿福') }} onSkip={() => setVersion('discovery')} notify={setToast}/></> : version === 'journal' ? <Journal {...props}/> : version === 'map' ? <NearbyMap {...props}/> : version === 'messages' ? <Messages/> : version === 'favorites' ? <Favorites {...props}/> : version === 'profile' ? <Profile/> : <Discovery {...props}/>}
    {version !== 'quiz' && <BottomNav active={version} onChange={v => setVersion(v)} notify={setToast}/>}
  </div>{selectedPet && <PetSheet pet={selectedPet} onClose={() => setSelectedPet(null)} favorites={favorites} toggle={toggle} notify={setToast}/>} {toast && <div className="toast">{toast}</div>}</div>
}
