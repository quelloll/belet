import { useState, useEffect, useRef } from 'react'

const SECRET = '090715'

const FLOWERS = [
  { emoji: '💐', name: 'Bouquet',        color: '#ffb7d5', glow: '#ff69b4', msg: 'You are a beautiful mix of everything wonderful — complete, vibrant, and cherished.' },
  { emoji: '🌸', name: 'Cherry Blossom', color: '#ffc8dd', glow: '#ff85a1', msg: 'You are as beautiful as a cherry blossom — lovely, gentle, and bringing joy wherever you go.' },
  { emoji: '🌹', name: 'Rose',           color: '#ff6b8a', glow: '#e63950', msg: 'You are as elegant as a rose — bold, deeply loved, and timelessly beautiful.' },
  { emoji: '🌻', name: 'Sunflower',      color: '#ffe066', glow: '#f4c300', msg: 'You are a human sunflower — bright, full of warmth, and always chasing the light.' },
  { emoji: '🌷', name: 'Tulip',          color: '#d4aaff', glow: '#a855f7', msg: 'You are as graceful as a tulip — a breath of fresh air that makes everything brighter.' },
  { emoji: '🌺', name: 'Hibiscus',       color: '#ff8fab', glow: '#e91e63', msg: 'You are as radiant as a hibiscus — exotic, full of life, and naturally captivating.' },
  { emoji: '🪷', name: 'Lotus',          color: '#c77dff', glow: '#7b2ff7', msg: 'You are as resilient as a lotus — blooming beautifully and peacefully through it all.' },
]

const TIMELINE = [
  { title: 'The Very Beginning',   sub: 'First We Met',                 desc: 'It started with a simple hello, but somehow it felt like the universe had been waiting for that exact moment.' },
  { title: 'A Magical Moment',     sub: 'Our First Conversation',       desc: 'We talked for hours and hours, and when it ended, I already knew you were someone different.' },
  { title: 'A Beautiful Memory',   sub: 'Our First Outing',             desc: 'The world felt a little more colorful that day, and a lot of that was because you were in it.' },
  { title: 'A Precious Moment',    sub: 'Laughter That Never Ended',    desc: 'Every time I think of it I still smile. Laughing with you is one of my favorite things.' },
  { title: 'A Sweet Memory',       sub: 'Beautiful Silence Together',   desc: "We didn't need words. The quiet between us said everything that mattered." },
  { title: 'Today',                sub: 'Your week after UAS',   desc: 'Here we are. And I am so happy I get to be part of your day.' },
]

const SONGS = [
  { title: 'Harus Mau',                    artist: 'Imanez', file: 'musik11.mp3' },
  { title: 'Stand By Me',                artist: 'Ben E. King',               file: 'musik2.mp3' },
  { title: "Can't Help Falling in Love", artist: 'Elvis Presley',             file: 'musik3.mp3' },
]

const NOTES = [
  'You make ordinary days feel extraordinary ✨',
  'Your laugh is literally my favourite sound 🌸',
  'I am grateful every day that our paths crossed 🌷',
  'You have this magic of making everyone feel seen 💫',
  'Watching you grow is one of my greatest joys 🌻',
  'You are braver than you believe, always 🦋',
  'Your kindness is something truly rare and precious 💐',
  'I cherish every single memory we have made together 🌹',
]

const PETALS = ['🌸','🌹','🌺','🌷','🪷','✨','💫','🌸','🌹','🌸','✨','🌷','🌸','💫','🌹','🌸','🌺','✨']

function Petals() {
  return (
    <div style={{position:'fixed',inset:0,pointerEvents:'none',overflow:'hidden',zIndex:0}} aria-hidden="true">
      {PETALS.map((p,i) => (
        <span key={i} style={{
          position:'absolute', top:'-3rem',
          left:`${(i*6.1+2)%96}%`,
          fontSize:`${0.9+(i%4)*0.35}rem`,
          opacity: 0.18+(i%5)*0.07,
          animation:`petalFall ${7+(i%6)*2.5}s ${(i*0.7)%9}s linear infinite`,
        }}>{p}</span>
      ))}
    </div>
  )
}

export default function App() {
  const [phase, setPhase] = useState('loading')
  const [pwInput, setPwInput] = useState('')
  const [pwError, setPwError] = useState(false)
  const [giftOpened, setGiftOpened] = useState(false)
  const [activeFlower, setActiveFlower] = useState(null)
  const [currentSong, setCurrentSong] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [note, setNote] = useState(null)
  const [shaking, setShaking] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    if (phase !== 'loading') return
    const t = setTimeout(() => setPhase('password'), 3200)
    return () => clearTimeout(t)
  }, [phase])

  useEffect(() => {
    const a = audioRef.current
    if (!a) return
    a.src = SONGS[currentSong].file
    if (playing) a.play().catch(() => {})
    else a.pause()
  }, [currentSong, playing])

  function handlePw() {
    if (pwInput === SECRET) { setPwError(false); setPhase('gift') }
    else { setPwError(true); setPwInput('') }
  }

  function shakeJar() {
    setShaking(true)
    setTimeout(() => { setShaking(false); setNote(NOTES[Math.floor(Math.random()*NOTES.length)]) }, 600)
  }

  return (
    <>
      <audio ref={audioRef} onEnded={() => setCurrentSong(p=>(p+1)%SONGS.length)} />
      <style>{CSS}</style>
      <Petals />
      {phase==='loading'  && <LoadingScreen />}
      {phase==='password' && <PasswordScreen input={pwInput} setInput={setPwInput} error={pwError} onSubmit={handlePw} />}
      {phase==='gift'     && <GiftScreen opened={giftOpened} onTap={()=>{ if(!giftOpened){setGiftOpened(true);setTimeout(()=>setPhase('main'),1800)} }} />}
      {phase==='main'     && <MainPage activeFlower={activeFlower} setActiveFlower={setActiveFlower}
          currentSong={currentSong} setCurrentSong={setCurrentSong}
          playing={playing} setPlaying={setPlaying}
          note={note} shaking={shaking} shakeJar={shakeJar} />}
    </>
  )
}

function LoadingScreen() {
  return (
    <div className="screen">
      <div className="load-ring">🌸</div>
      <p className="load-text">preparing something special for you…</p>
    </div>
  )
}

function PasswordScreen({ input, setInput, error, onSubmit }) {
  return (
    <div className="screen">
      <div className="glass-card pw-card">
        <p className="eyebrow">for you, my love</p>
        <h2 className="serif-title">Enter Our Secret Code</h2>
        <div className="dots-row">
          {Array.from({length:6}).map((_,i)=>(
            <span key={i} className={`dot ${i<input.length?'filled':''}`} />
          ))}
        </div>
        <div className="numpad">
          {[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map((k,i)=>(
            <button key={i} className={`num-btn ${k===''?'ghost':''}`}
              onClick={()=>{
                if(k==='⌫') setInput(p=>p.slice(0,-1))
                else if(k!==''&&input.length<6) setInput(p=>p+k)
              }}>{k}</button>
          ))}
        </div>
        <button className="cta-btn" onClick={onSubmit} disabled={input.length<6}>Unlock ✨</button>
        {error && <p className="err-text">oops, kokk lupa :((</p>}
      </div>
    </div>
  )
}

const PARTICLES = ['🌸','✨','🌷','💖','🌺','💫','🌸','✨','🌹','🌷','💕','✨','🌸','💖','🌺']

function GiftScreen({ opened, onTap }) {
  return (
    <div className="screen gift-screen" style={{flexDirection:'column',gap:'1.2rem'}}>

      {opened && (
        <div className="rays-wrap" aria-hidden="true">
          {Array.from({length:12}).map((_,i)=>(
            <div key={i} className="ray" style={{transform:`rotate(${i*30}deg)`}} />
          ))}
        </div>
      )}

      {opened && (
        <div className="particles-wrap" aria-hidden="true">
          {PARTICLES.map((p,i)=>(
            <span key={i} className="particle" style={{
              '--px': `${(i*23+10)%90}%`,
              '--py': `${(i*17+5)%80}%`,
              '--dur': `${1.2+(i%5)*0.4}s`,
              '--delay': `${(i*0.12)%0.8}s`,
              '--size': `${0.9+(i%4)*0.35}rem`,
            }}>{p}</span>
          ))}
        </div>
      )}

      <p className="eyebrow" style={{color:'#ffc8dd',position:'relative',zIndex:2}}>
        {opened ? '✨ Opening your gift... ✨' : 'opening your gift'}
      </p>

      <div className={`gift-wrap ${opened?'opened':''}`} onClick={onTap} style={{position:'relative',zIndex:2}}>
        <div className="g-lid">🎀</div>
        <div className="g-body">🎁</div>
        {opened && <div className="g-glow" />}
      </div>

      {!opened && (
        <p style={{color:'#ffc8dd',fontSize:'.9rem',animation:'blink 1.5s infinite',position:'relative',zIndex:2}}>
          Tap the gift box to open it 🎁
        </p>
      )}
    </div>
  )
}


function MusicPlayer({ songs, currentSong, setCurrentSong, playing, setPlaying }) {
  const [progress, setProgress] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const audioEl = useRef(null)

  // find the global audio element
  useEffect(() => {
    const a = document.querySelector('audio')
    if (!a) return
    audioEl.current = a
    const onTime = () => { setCurrentTime(a.currentTime); setProgress(a.duration ? (a.currentTime/a.duration)*100 : 0) }
    const onMeta = () => setDuration(a.duration || 0)
    a.addEventListener('timeupdate', onTime)
    a.addEventListener('loadedmetadata', onMeta)
    a.addEventListener('durationchange', onMeta)
    return () => { a.removeEventListener('timeupdate', onTime); a.removeEventListener('loadedmetadata', onMeta); a.removeEventListener('durationchange', onMeta) }
  }, [])

  function fmt(s) {
    if (!s || isNaN(s)) return '0:00'
    const m = Math.floor(s/60), sec = Math.floor(s%60)
    return `${m}:${sec.toString().padStart(2,'0')}`
  }

  function seek(e) {
    const a = audioEl.current
    if (!a || !a.duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = (e.clientX - rect.left) / rect.width
    a.currentTime = ratio * a.duration
  }

  const PETALS_ORB = ['🌸','🌷','✨','🌺','💫','🌸','🌷']

  return (
    <div className="mp-card">
      {/* Disc */}
      <div className="mp-disc-wrap">
        <div className={`mp-disc ${playing?'spinning':''}`}>
          <div className="mp-disc-center">🎵</div>
        </div>
        {PETALS_ORB.map((p,i)=>(
          <span key={i} className="mp-petal" style={{'--start':`${i*(360/PETALS_ORB.length)}deg`,animationDuration:`${3+i*0.4}s`}}>{p}</span>
        ))}
      </div>

      {/* Info */}
      <p className="mp-title">{songs[currentSong].title}</p>
      <p className="mp-artist">{songs[currentSong].artist}</p>

      {/* Progress bar */}
      <div className="mp-progress-wrap">
        <div className="mp-progress-bg" onClick={seek}>
          <div className="mp-progress-fill" style={{width:`${progress}%`}}>
            <div className="mp-progress-dot"/>
          </div>
        </div>
      </div>
      <div className="mp-times">
        <span>{fmt(currentTime)}</span>
        <span>{fmt(duration)}</span>
      </div>

      {/* Controls */}
      <div className="mp-controls">
        <button className="mp-btn-prev" onClick={()=>{setCurrentSong(p=>(p-1+songs.length)%songs.length);setPlaying(true)}}>⏮</button>
        <button className="mp-btn-play" onClick={()=>setPlaying(p=>!p)}>{playing?'⏸':'▶'}</button>
        <button className="mp-btn-next" onClick={()=>{setCurrentSong(p=>(p+1)%songs.length);setPlaying(true)}}>⏭</button>
      </div>

      {/* Song list */}
      <div className="mp-song-list">
        {songs.map((s,i)=>(
          <button key={i} className={`mp-song-row ${currentSong===i?'mp-song-active':''}`}
            onClick={()=>{setCurrentSong(i);setPlaying(true)}}>
            <span className="mp-s-num">{currentSong===i && playing ? '♪' : i+1}</span>
            <span className="mp-s-info">
              <span className="mp-s-title">{s.title}</span>
              <span className="mp-s-artist">{s.artist}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

function MainPage({ activeFlower, setActiveFlower, currentSong, setCurrentSong, playing, setPlaying, note, shaking, shakeJar }) {
  return (
    <div className="main-wrap">

      {/* ── HERO ── */}
      <section className="section hero-sec">
        <p className="eyebrow">your special day</p>
        <h1 className="hero-h1">
          <TW text="Happy" d={0}/>{' '}<TW text="Day" d={640}/>{' '}<TW text="Belett" d={1280}/>
        </h1>
        <TW className="hero-sub" text="the beautiful day for you" d={1900}/>
      </section>

      {/* ── BOUQUET ── */}
      <section className="section">
        <p className="tag-line">— my first give —</p>
        <h2 className="sec-title">A Digital Bouquet</h2>
        <p className="sec-sub">each flower holds a little message just for you</p>

        <div className="orbit-stage">
          <div className="orbit-center">🌿</div>
          {FLOWERS.map((f,i)=>{
            const a = (i/FLOWERS.length)*Math.PI*2 - Math.PI/2
            const x = 50 + Math.cos(a)*40
            const y = 50 + Math.sin(a)*40
            return (
              <button key={i}
                className={`orb ${activeFlower===i?'orb-active':''}`}
                style={{'--g':f.glow,'--c':f.color,left:`${x}%`,top:`${y}%`}}
                onClick={()=>setActiveFlower(activeFlower===i?null:i)}>
                <span className="orb-em">{f.emoji}</span>
                <span className="orb-nm">{f.name}</span>
              </button>
            )
          })}
        </div>

        <div className="flower-popup-area">
          {activeFlower!==null ? (
            <div className="flower-popup" style={{'--g':FLOWERS[activeFlower].glow,'--c':FLOWERS[activeFlower].color}}>
              <span style={{fontSize:'2.8rem'}}>{FLOWERS[activeFlower].emoji}</span>
              <p className="popup-name">{FLOWERS[activeFlower].name}</p>
              <p className="popup-msg">"{FLOWERS[activeFlower].msg}"</p>
            </div>
          ) : (
            <p className="popup-placeholder">tap a flower to see its message ✨</p>
          )}
        </div>
      </section>

      {/* ── LETTER ── */}
      <section className="section">
        <p className="tag-line">— from my heart —</p>
        <h2 className="sec-title">A Letter For You</h2>
        <p className="letter-date">LOLZ</p>
        <div className="letter-paper">
          <div className="letter-deco">💌</div>
          <p>My dearest Belet,</p>
          <p>aku sebenernya nggak punya alasan khusus buat bikin ini. No birthday, no anniversary, no special event... iseng ajaa. Tiba-tiba kepikiran, "What if I make a tiny little website just for you?" And here we are. Jadi kalau kamu lagi buka ini sambil senyum-senyum sendiri dannn yappp mission accomplished.</p>
          <p>awalnya aku pikir bakal simpel. Cuma beberapa halaman doang. Tapi makin dikerjain KOK BANYAKKKKKK. Ada bunga, foto, lagu, surat... pokoknya everything reminds me of you. Kayaknya kalau diterusin bisa sekalian bikin aplikasi satu Play Store sii HAHAHHAHAAA</p>
          <p>I just want you to know that you make ordinary days feel a lot more exciting. Makasih ya udah jadi orang yang selalu bikin aku semangat, bikin aku ketawa, dan bikin hari-hari yang biasa aja jadi terasa lebih seru. Walaupun kadang nyebelin dikit HAHAHAHAHA, but it's okay, udah kebal nii bosssss.</p>
          <p>dannn yapp, that's it. No special reason, really. I made this just because you're special to me. Semoga habis lihat website kecil ini kamu jadi senyum, terus bilang, "ih apaan sih ini lucu banget." Kalau berhasil bikin kamu senyum, berarti semua begadang ngerjain ini worth it.</p>
          <p className="ps-line">P.S — I will always be here for you, today, tomorrow, and forever.</p>
          <p className="sign-line">With my love,<br/><strong>Didi</strong></p>
        </div>
      </section>

      {/* ── PHOTOS ── */}
      <section className="section">
        <p className="tag-line">— collection memories —</p>
        <h2 className="sec-title">Our Photo Memories</h2>
        <p className="sec-sub">every picture holds a beautiful story</p>
        <div className="photo-grid">
          {[
            {file:'foto3.jpeg', cap:'This was fun ✌️'},
            {file:'foto2.jpeg', cap:" I still remember this day 💫"},
            {file:'foto1.jpeg', cap:'Us, again and again  💕'},
          ].map((p,i)=><PhotoCard key={i} {...p}/>)}
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="section">
        <p className="tag-line">— our journey —</p>
        <h2 className="sec-title">Memories We've Written Together</h2>
        <div className="timeline">
          {TIMELINE.map((t,i)=>(
            <div key={i} className={`tl-row ${i%2===0?'tl-r':'tl-l'}`}>
              <div className="tl-card">
                <p className="tl-h">{t.title}</p>
                <p className="tl-s">{t.sub}</p>
                <p className="tl-d">{t.desc}</p>
              </div>
              <div className="tl-spine"><div className="tl-dot"/></div>
            </div>
          ))}
        </div>
      </section>

      {/* ── MUSIC ── */}
      <section className="section" style={{textAlign:'center'}}>
        <p className="tag-line">— our songs —</p>
        <h2 className="sec-title">Special Playlist</h2>
        <MusicPlayer
          songs={SONGS}
          currentSong={currentSong}
          setCurrentSong={setCurrentSong}
          playing={playing}
          setPlaying={setPlaying}
        />
      </section>

      {/* ── JAR ── */}
      <section className="section" style={{textAlign:'center'}}>
        <p className="tag-line">— from my heart to yours —</p>
        <h2 className="sec-title">Reasons I'm Grateful to Know You</h2>
        <p className="sec-sub">shake the jar and pick the notes</p>
        <div className={`jar ${shaking?'jar-shake':''}`} onClick={shakeJar}>
          <span style={{fontSize:'4.5rem'}}>🫙</span>
          <span style={{fontSize:'1.2rem',marginTop:'-.5rem'}}>💌💌💌</span>
        </div>
        <button className="cta-btn" style={{marginBottom:'1.5rem'}} onClick={shakeJar}>Shake the jar 🫙</button>
        {note && <div className="note-pop"><p>"{note}"</p></div>}
      </section>

      {/* ── FOOTER ── */}
      <section className="section footer-sec">
        <div className="footer-blooms">🌸🌷🌺🌻💐🪷🌹</div>
        <h2 className="sec-title" style={{fontSize:'2.2rem'}}>With All My Heart</h2>
        <p className="sec-sub" style={{fontStyle:'italic'}}>May your life always be filled with flowers</p>
        <p className="footer-wish">
          Happy Day, Belet 🎂<br/>
          May this year bring you more love than your heart can hold, more laughter than you can count, and more moments that take your breath away. You are so loved — more than words could ever say.
        </p>
        <p className="footer-sign">— Didii 💕</p>
      </section>
    </div>
  )
}

function TW({ text, d=0, className='' }) {
  const [s,setS]=useState('')
  useEffect(()=>{
    let i=0,t,start=setTimeout(()=>{
      t=setInterval(()=>{ setS(text.slice(0,++i)); if(i>=text.length)clearInterval(t) },75)
    },d)
    return ()=>{ clearTimeout(start);clearInterval(t) }
  },[text,d])
  return <span className={className}>{s}</span>
}

function PhotoCard({ file, cap }) {
  const [open,setOpen]=useState(false)
  return (
    <>
      <div className="photo-card" onClick={()=>setOpen(true)}>
        <img src={file} alt={cap}/>
        <p className="photo-cap">{cap}</p>
      </div>
      {open&&<div className="lightbox" onClick={()=>setOpen(false)}>
        <img src={file} alt={cap}/>
        <p>{cap}</p>
      </div>}
    </>
  )
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@300;400&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

body {
  font-family:'DM Sans',sans-serif;
  background: #1a0a10;
  color:#f5d5e0;
  min-height:100vh;
}

/* ── PETALS ── */
@keyframes petalFall {
  0%  {transform:translateY(-40px) rotate(0deg);opacity:0}
  8%  {opacity:1}
  92% {opacity:.6}
  100%{transform:translateY(105vh) rotate(400deg);opacity:0}
}

/* ── SCREENS ── */
.screen {
  min-height:100vh;display:flex;align-items:center;justify-content:center;
  background:radial-gradient(ellipse at 50% 0%,#3d0a1e 0%,#1a0a10 70%);
  position:relative;z-index:1;
}

/* Loading */
.load-ring  { font-size:4rem;animation:spin 2s linear infinite;filter:drop-shadow(0 0 18px #ff69b4); }
.load-text  { margin-top:1.4rem;font-size:1rem;color:#ffc8dd;letter-spacing:.1em;font-style:italic; }
@keyframes spin{to{transform:rotate(360deg)}}

/* Glass card */
.glass-card {
  background:rgba(255,200,220,.07);
  backdrop-filter:blur(18px);
  border:1px solid rgba(255,180,210,.18);
  border-radius:24px;
  box-shadow:0 8px 48px rgba(255,80,140,.12);
}

/* Password */
.pw-card { padding:2.5rem 2rem;max-width:360px;width:90%;display:flex;flex-direction:column;align-items:center;gap:0; }
.eyebrow { font-size:.72rem;letter-spacing:.22em;text-transform:uppercase;color:#ffb7d5;margin-bottom:.5rem; }
.serif-title { font-family:'Cormorant Garamond',serif;font-size:1.9rem;color:#fff0f5;margin-bottom:1.6rem;text-align:center; }
.dots-row { display:flex;gap:.9rem;margin-bottom:1.6rem; }
.dot { width:13px;height:13px;border-radius:50%;border:1.5px solid #ff69b4;transition:background .2s,transform .15s; }
.dot.filled { background:#ff69b4;border-color:#ff69b4;transform:scale(1.25);box-shadow:0 0 8px #ff69b480; }
.numpad { display:grid;grid-template-columns:repeat(3,1fr);gap:.55rem;width:100%;margin-bottom:1.4rem; }
.num-btn { padding:.85rem;font-size:1.2rem;border:1px solid rgba(255,180,210,.25);border-radius:12px;
           background:rgba(255,200,220,.08);color:#ffe4ef;cursor:pointer;transition:background .15s,transform .1s; }
.num-btn:hover { background:rgba(255,107,169,.22);transform:scale(1.06); }
.num-btn.ghost { visibility:hidden; }
.cta-btn { padding:.65rem 2rem;background:linear-gradient(135deg,#e91e63,#ff69b4);color:#fff;
           border:none;border-radius:999px;font-size:.95rem;cursor:pointer;
           box-shadow:0 4px 20px rgba(233,30,99,.4);transition:transform .15s,box-shadow .15s;margin-top:.5rem; }
.cta-btn:hover { transform:scale(1.05);box-shadow:0 6px 28px rgba(233,30,99,.55); }
.cta-btn:disabled { opacity:.35;cursor:not-allowed;transform:none; }
.err-text { margin-top:.9rem;color:#ff8fab;font-size:.88rem; }

/* Gift */
.gift-screen { overflow:hidden; }

/* rays */
.rays-wrap {
  position:fixed;inset:0;display:flex;align-items:center;justify-content:center;
  pointer-events:none;z-index:1;
}
.ray {
  position:absolute;
  width:3px;height:120vh;
  background:linear-gradient(to top,transparent 0%,rgba(255,180,210,.18) 40%,rgba(255,220,240,.35) 50%,rgba(255,180,210,.18) 60%,transparent 100%);
  transform-origin:center center;
  animation:rayAppear .5s ease forwards;
}
@keyframes rayAppear{from{opacity:0;transform:var(--r) scaleY(.3)}to{opacity:1;transform:var(--r) scaleY(1)}}

/* particles */
.particles-wrap {
  position:fixed;inset:0;pointer-events:none;z-index:1;
}
.particle {
  position:absolute;
  left:var(--px);top:var(--py);
  font-size:var(--size);
  animation:floatUp var(--dur) var(--delay) ease-out infinite;
  opacity:0;
}
@keyframes floatUp {
  0%   { opacity:0; transform:translateY(0) rotate(0deg) scale(.5); }
  15%  { opacity:1; }
  80%  { opacity:.8; }
  100% { opacity:0; transform:translateY(-120px) rotate(360deg) scale(1.2); }
}

/* gift box */
.gift-wrap { cursor:pointer;position:relative;display:inline-block;user-select:none;text-align:center; }
.g-lid  { font-size:5rem;transition:transform .5s,opacity .5s;filter:drop-shadow(0 0 16px #ff69b4); }
.g-body { font-size:6rem;line-height:1;filter:drop-shadow(0 0 20px #e91e6380); }
.gift-wrap.opened .g-lid { transform:translateY(-55px) rotate(-35deg);opacity:0; }
.gift-wrap.opened .g-body { filter:drop-shadow(0 0 40px #ff69b4) drop-shadow(0 0 80px #ff69b4); animation:giftPulse .6s ease; }
.g-glow {
  position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);
  width:120px;height:120px;border-radius:50%;
  background:radial-gradient(circle,rgba(255,182,193,.7) 0%,rgba(255,105,180,.3) 40%,transparent 70%);
  animation:glowPulse 1s ease-out forwards;
  pointer-events:none;
}
@keyframes glowPulse{0%{transform:translate(-50%,-50%) scale(.5);opacity:1}100%{transform:translate(-50%,-50%) scale(3);opacity:0}}
@keyframes giftPulse{0%{transform:scale(1)}50%{transform:scale(1.15)}100%{transform:scale(1)}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.25}}

/* ── MAIN ── */
.main-wrap { position:relative; }
.section { padding:5rem 1.5rem;max-width:700px;margin:0 auto;position:relative;z-index:1; }

.tag-line { font-size:.7rem;letter-spacing:.22em;text-transform:uppercase;color:#ff8fab;margin-bottom:.5rem; }
.sec-title { font-family:'Cormorant Garamond',serif;font-size:2.1rem;font-weight:600;color:#fff0f5;margin-bottom:.4rem; }
.sec-sub { color:#d4a0b5;font-size:.88rem;margin-bottom:2rem; }

/* Hero */
.hero-sec { text-align:center;padding-top:6rem; }
.hero-h1  { font-family:'Cormorant Garamond',serif;font-size:clamp(3rem,9vw,5.5rem);
            color:#fff0f5;line-height:1.05;margin:.6rem 0;min-height:1.1em;
            text-shadow:0 0 40px rgba(255,105,180,.35); }
.hero-sub { font-size:1rem;color:#ffb7d5;font-style:italic;letter-spacing:.04em;min-height:1.5em;display:block; }

/* ── ORBIT ── */
.orbit-stage {
  position:relative;
  width:360px;
  height:360px;
  margin:2rem auto 0;
}
.orbit-center {
  position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  font-size:2.8rem;filter:drop-shadow(0 0 14px rgba(255,105,180,.5));
  pointer-events:none;
}
.orb {
  position:absolute;transform:translate(-50%,-50%);
  width:70px;height:70px;border-radius:50%;
  border:2px solid var(--c);
  background:radial-gradient(circle at 38% 32%,rgba(255,255,255,.18) 0%,rgba(0,0,0,.35) 100%);
  box-shadow:0 0 14px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.15);
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;
  cursor:pointer;transition:transform .25s,box-shadow .25s,border-color .25s;
}
.orb:hover,.orb-active {
  transform:translate(-50%,-50%) scale(1.25);
  box-shadow:0 0 24px var(--g),0 0 48px rgba(0,0,0,.3);
  border-color:var(--g);
}
.orb-em { font-size:2rem;line-height:1; }
.orb-nm { font-size:.46rem;color:#ffe4ef;font-weight:600;letter-spacing:.05em;text-align:center;line-height:1.1; }

/* Popup area — fixed height zone so it never overlaps orbit */
.flower-popup-area {
  min-height:160px;
  max-width:440px;
  margin:1.5rem auto 0;
  display:flex;
  align-items:center;
  justify-content:center;
}
.popup-placeholder {
  color:rgba(255,180,210,.35);
  font-size:.85rem;
  font-style:italic;
}
.flower-popup {
  width:100%;
  background:rgba(255,200,220,.07);
  border:1px solid var(--c);
  border-radius:20px;padding:1.6rem 2rem;
  display:flex;flex-direction:column;align-items:center;gap:.5rem;text-align:center;
  box-shadow:0 0 30px rgba(0,0,0,.3);
  animation:popIn .35s cubic-bezier(.34,1.56,.64,1);
}
.popup-name { font-size:.68rem;letter-spacing:.18em;text-transform:uppercase;color:#ff8fab;margin-top:.2rem; }
.popup-msg  { font-family:'Cormorant Garamond',serif;font-size:1.1rem;font-style:italic;color:#ffe4ef;line-height:1.7; }
@keyframes popIn{from{opacity:0;transform:scale(.82) translateY(12px)}to{opacity:1;transform:scale(1) translateY(0)}}

/* ── LETTER ── */
.letter-date { font-size:.75rem;letter-spacing:.15em;color:#ff8fab;margin-bottom:1.2rem; }
.letter-paper {
  background:linear-gradient(160deg,rgba(255,240,245,.06) 0%,rgba(255,200,220,.04) 100%);
  border:1px solid rgba(255,180,210,.18);
  border-radius:18px;padding:2.2rem 2rem;
  display:flex;flex-direction:column;gap:1rem;
  line-height:1.95;color:#f0d0da;font-size:.95rem;
  box-shadow:0 4px 32px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.06);
  position:relative;
}
.letter-deco { font-size:2rem;text-align:center;margin-bottom:.5rem;filter:drop-shadow(0 0 10px #ff69b480); }
.ps-line   { color:#ffb7d5;font-style:italic; }
.sign-line { text-align:right;color:#ffd5e5; }

/* ── PHOTOS ── */
.photo-grid { display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:1rem; }
.photo-card { border-radius:14px;overflow:hidden;cursor:pointer;
              border:1px solid rgba(255,180,210,.15);
              box-shadow:0 4px 20px rgba(0,0,0,.35);transition:transform .2s,box-shadow .2s; }
.photo-card:hover { transform:scale(1.04);box-shadow:0 6px 28px rgba(255,105,180,.2); }
.photo-card img { width:100%;height:180px;object-fit:cover; }
.photo-cap  { padding:.55rem .8rem;font-size:.78rem;color:#ffb7d5;text-align:center;
              background:rgba(26,10,16,.6); }
.lightbox   { position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:999;
              display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1rem;cursor:pointer; }
.lightbox img { max-width:90vw;max-height:75vh;border-radius:14px; }
.lightbox p   { color:#ffc8dd;font-style:italic; }

/* ── TIMELINE ── */
.timeline { position:relative;padding:1rem 0; }
.timeline::before { content:'';position:absolute;left:50%;top:0;bottom:0;
                    width:1.5px;background:linear-gradient(to bottom,transparent,#e91e63 20%,#e91e63 80%,transparent); }
.tl-row { display:flex;align-items:flex-start;margin-bottom:2.5rem; }
.tl-r   { flex-direction:row; }
.tl-l   { flex-direction:row-reverse; }
.tl-card { width:calc(50% - 2rem);background:rgba(255,200,220,.06);border:1px solid rgba(255,180,210,.15);
           border-radius:14px;padding:1rem 1.2rem;box-shadow:0 2px 16px rgba(0,0,0,.25); }
.tl-r .tl-card { margin-right:auto; }
.tl-l .tl-card { margin-left:auto;text-align:right; }
.tl-spine { width:4rem;display:flex;align-items:flex-start;justify-content:center;padding-top:.6rem;flex-shrink:0; }
.tl-dot   { width:13px;height:13px;border-radius:50%;background:#e91e63;
            box-shadow:0 0 12px #e91e6380;border:2px solid #1a0a10;flex-shrink:0; }
.tl-h { font-family:'Cormorant Garamond',serif;color:#fff0f5;font-size:1rem;margin-bottom:.15rem;font-weight:600; }
.tl-s { font-size:.68rem;letter-spacing:.1em;text-transform:uppercase;color:#ff8fab;margin-bottom:.4rem; }
.tl-d { font-size:.82rem;color:#d4a0b5;line-height:1.65; }

/* ── MUSIC PLAYER ── */
.mp-card {
  background:rgba(255,200,220,.07);
  border:1px solid rgba(255,180,210,.15);
  border-radius:22px;
  padding:1.8rem 1.6rem 1.4rem;
  max-width:340px;
  margin:1.5rem auto 0;
  box-shadow:0 8px 40px rgba(0,0,0,.4);
}
/* disc */
.mp-disc-wrap { position:relative;width:170px;height:170px;margin:0 auto 1.4rem; }
.mp-disc {
  width:170px;height:170px;border-radius:50%;
  background:
    radial-gradient(circle at 50% 50%, #2a0a14 0%, #2a0a14 18%,
      rgba(255,105,180,.25) 19%, rgba(255,105,180,.12) 30%,
      #1a0a10 31%, #1a0a10 38%,
      rgba(255,105,180,.18) 39%, rgba(255,105,180,.08) 50%,
      #1a0a10 51%, #1a0a10 58%,
      rgba(255,105,180,.15) 59%, rgba(255,105,180,.06) 70%,
      #1a0a10 71%);
  border:2px solid rgba(255,105,180,.2);
  box-shadow:0 0 30px rgba(255,80,140,.15);
  display:flex;align-items:center;justify-content:center;
}
.mp-disc.spinning { animation:discSpin 3s linear infinite; }
@keyframes discSpin { to { transform:rotate(360deg); } }
.mp-disc-center {
  width:38px;height:38px;border-radius:50%;
  background:radial-gradient(circle,#ff69b4 0%,#e91e63 60%,#a0102e 100%);
  box-shadow:0 0 14px rgba(255,105,180,.6);
  display:flex;align-items:center;justify-content:center;
  font-size:1.1rem;
}
/* floating petals on disc */
.mp-petal {
  position:absolute;font-size:1rem;pointer-events:none;
  animation:orbitPetal 4s linear infinite;
}
@keyframes orbitPetal {
  from { transform:rotate(var(--start)) translateX(68px) rotate(calc(-1 * var(--start))); }
  to   { transform:rotate(calc(var(--start) + 360deg)) translateX(68px) rotate(calc(-1 * (var(--start) + 360deg))); }
}
/* song info */
.mp-title  { font-family:'Cormorant Garamond',serif;font-size:1.25rem;color:#fff0f5;margin-bottom:.2rem; }
.mp-artist { font-size:.75rem;color:#d4a0b5;letter-spacing:.06em;margin-bottom:1.2rem; }
/* progress */
.mp-progress-wrap { position:relative;margin-bottom:.4rem; }
.mp-progress-bg {
  width:100%;height:4px;border-radius:99px;
  background:rgba(255,180,210,.15);
  cursor:pointer;position:relative;
}
.mp-progress-fill {
  height:100%;border-radius:99px;
  background:linear-gradient(90deg,#e91e63,#ff69b4);
  transition:width .5s linear;
  position:relative;
}
.mp-progress-dot {
  position:absolute;right:-5px;top:50%;transform:translateY(-50%);
  width:10px;height:10px;border-radius:50%;
  background:#ff69b4;box-shadow:0 0 8px #ff69b4;
}
.mp-times { display:flex;justify-content:space-between;font-size:.68rem;color:#d4a0b5;margin-bottom:1.2rem; }
/* controls */
.mp-controls { display:flex;align-items:center;justify-content:center;gap:1.2rem;margin-bottom:1rem; }
.mp-btn-prev,.mp-btn-next {
  width:40px;height:40px;border-radius:50%;border:1.5px solid rgba(255,180,210,.25);
  background:rgba(255,200,220,.08);color:#ffb7d5;font-size:1rem;
  cursor:pointer;display:flex;align-items:center;justify-content:center;
  transition:all .15s;
}
.mp-btn-prev:hover,.mp-btn-next:hover { background:rgba(233,30,99,.2);border-color:#e91e63; }
.mp-btn-play {
  width:56px;height:56px;border-radius:50%;border:none;
  background:linear-gradient(135deg,#e91e63,#ff69b4);
  color:#fff;font-size:1.4rem;
  cursor:pointer;display:flex;align-items:center;justify-content:center;
  box-shadow:0 4px 20px rgba(233,30,99,.5);
  transition:transform .15s,box-shadow .15s;
}
.mp-btn-play:hover { transform:scale(1.08);box-shadow:0 6px 28px rgba(233,30,99,.65); }
/* song list */
.mp-song-list { display:flex;flex-direction:column;gap:.4rem;margin-top:.8rem; }
.mp-song-row { display:flex;align-items:center;gap:.8rem;padding:.65rem .9rem;border-radius:12px;
               border:1px solid rgba(255,180,210,.1);background:rgba(255,200,220,.04);
               cursor:pointer;text-align:left;transition:background .15s; }
.mp-song-row:hover,.mp-song-active { background:rgba(233,30,99,.14);border-color:rgba(233,30,99,.28); }
.mp-s-num { font-size:.8rem;font-weight:700;color:#ff8fab;width:1rem;flex-shrink:0; }
.mp-s-info { flex:1; }
.mp-s-title { font-size:.88rem;color:#ffe4ef;display:block; }
.mp-s-artist { font-size:.7rem;color:#d4a0b5; }

/* ── JAR ── */
.jar { display:inline-flex;flex-direction:column;align-items:center;cursor:pointer;margin:1rem 0; }
.jar-shake { animation:jarShake .55s ease; }
@keyframes jarShake{0%,100%{transform:rotate(0)}20%{transform:rotate(-14deg)}40%{transform:rotate(14deg)}60%{transform:rotate(-9deg)}80%{transform:rotate(9deg)}}
.note-pop { max-width:400px;margin:0 auto;
            background:rgba(255,200,220,.07);border:1px solid rgba(255,180,210,.2);
            border-radius:16px;padding:1.3rem 1.8rem;
            font-family:'Cormorant Garamond',serif;font-style:italic;font-size:1.05rem;
            color:#ffe4ef;text-align:center;animation:popIn .4s cubic-bezier(.34,1.56,.64,1);
            box-shadow:0 4px 24px rgba(0,0,0,.3); }

/* ── FOOTER ── */
.footer-sec { text-align:center;
              background:radial-gradient(ellipse at 50% 100%,#3d0a1e 0%,#1a0a10 70%);
              border-radius:28px 28px 0 0;padding-bottom:5rem; }
.footer-blooms { font-size:2rem;letter-spacing:.3rem;margin-bottom:1.5rem;
                 filter:drop-shadow(0 0 12px rgba(255,105,180,.4)); }
.footer-wish { max-width:460px;margin:1rem auto 1.5rem;line-height:1.95;color:#d4a0b5;font-size:.9rem; }
.footer-sign { font-family:'Cormorant Garamond',serif;font-size:1.4rem;color:#ffb7d5; }

@media(max-width:560px){
  .orbit-stage{width:300px;height:300px}
  .orb{width:60px;height:60px}
  .orb-em{font-size:1.75rem}
  .timeline::before{left:16px}
  .tl-row,.tl-l{flex-direction:row}
  .tl-card{width:calc(100% - 3.5rem);margin-right:auto!important;margin-left:0!important;text-align:left!important}
  .tl-spine{width:3.5rem}
}
`