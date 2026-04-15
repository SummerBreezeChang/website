"use client"
import { useEffect, useRef, useState, useCallback } from "react"
import Link from "next/link"
import { ArrowUpRight, ArrowRight, Linkedin, Instagram, Youtube, Mail } from "lucide-react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { projects, getFeaturedProjects } from "@/lib/projects-v2"

export default function Home() {
  const [scrollY, setScrollY] = useState(0)
  const [windowHeight, setWindowHeight] = useState(1000)
  const [windowWidth, setWindowWidth] = useState(1400)
  const [gridPositions, setGridPositions] = useState<{x:number;y:number;width:number;height:number}[]>([])
  const heroRef = useRef<HTMLElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const showcaseRef = useRef<HTMLDivElement>(null)
  const showcaseTrackRef = useRef<HTMLDivElement>(null)
  const featured = getFeaturedProjects()

  const floatingCards = [
    {color:featured[0]?.color||"#7C3AED",ix:6,iy:16,r:-10,w:110,h:155,gi:0,t:featured[0]?.title||""},
    {color:featured[1]?.color||"#F59E0B",ix:10,iy:48,r:-6,w:150,h:100,gi:1,t:featured[1]?.title||""},
    {color:featured[5]?.color||"#10B981",ix:5,iy:76,r:-3,w:100,h:72,gi:5,t:featured[5]?.title||""},
    {color:featured[2]?.color||"#2563EB",ix:92,iy:14,r:7,w:115,h:195,gi:2,t:featured[2]?.title||""},
    {color:featured[3]?.color||"#0EA5E9",ix:88,iy:52,r:4,w:100,h:100,gi:3,t:featured[3]?.title||""},
    {color:featured[4]?.color||"#0D9488",ix:86,iy:80,r:3,w:125,h:78,gi:4,t:featured[4]?.title||""},
  ]
  const bento = [{col:"span 3",row:"span 2"},{col:"span 6",row:"span 2"},{col:"span 3",row:"span 4"},{col:"span 3",row:"span 2"},{col:"span 3",row:"span 2"},{col:"span 3",row:"span 2"}]

  const measure = useCallback(() => {
    setGridPositions(cardRefs.current.map(el => {
      if(!el) return {x:0,y:0,width:0,height:0}
      const r = el.getBoundingClientRect()
      return {x:r.left+r.width/2,y:r.top+window.scrollY+r.height/2,width:r.width,height:r.height}
    }))
  },[])

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    const onResize = () => { setWindowHeight(window.innerHeight);setWindowWidth(window.innerWidth);measure() }
    window.addEventListener("scroll",onScroll,{passive:true})
    window.addEventListener("resize",onResize)
    setWindowHeight(window.innerHeight);setWindowWidth(window.innerWidth)
    setTimeout(measure,300)
    return () => { window.removeEventListener("scroll",onScroll);window.removeEventListener("resize",onResize) }
  },[measure])

  // Scroll-driven showcase
  useEffect(() => {
    const onScroll = () => {
      if(!showcaseRef.current||!showcaseTrackRef.current) return
      const rect = showcaseRef.current.getBoundingClientRect()
      const viewH = window.innerHeight
      const maxScroll = showcaseRef.current.clientHeight - viewH
      if(maxScroll<=0) return
      const progress = Math.max(0,Math.min(1,-rect.top/maxScroll))
      const tx = progress*(featured.length-1)*(100/featured.length)
      showcaseTrackRef.current.style.transform = `translateX(-${tx}%)`
    }
    window.addEventListener("scroll",onScroll,{passive:true})
    return () => window.removeEventListener("scroll",onScroll)
  },[featured.length])

  const hH=700,sp=Math.min(scrollY/(hH*.65),1),fp=Math.min(scrollY/(hH*.35),1)
  const ep=sp<.5?4*sp*sp*sp:1-Math.pow(-2*sp+2,3)/2

  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Navigation />
      {/* Floating Cards */}
      {floatingCards.map((c,i) => {
        const g=gridPositions[c.gi]||{x:0,y:0,width:c.w,height:c.h}
        const sx=(c.ix/100)*windowWidth,sy=(c.iy/100)*windowHeight
        return <div key={i} className="fixed rounded-2xl flex items-center justify-center pointer-events-none z-50" style={{left:sx+(g.x-sx)*ep,top:sy+(g.y-scrollY-sy)*ep,width:c.w+(g.width-c.w)*ep,height:c.h+(g.height-c.h)*ep,backgroundColor:c.color,transform:`translate(-50%,-50%) rotate(${c.r*(1-ep)}deg)`,opacity:sp>.85?Math.max(0,1-(sp-.85)*6.67):1,boxShadow:`0 ${12-8*ep}px ${30-15*ep}px -6px rgba(0,0,0,${.22-.12*ep})`}}>
          <span className="text-white/80 text-xs font-semibold text-center px-2">{c.t}</span>
        </div>
      })}

      {/* Hero */}
      <section ref={heroRef} className="relative flex items-center justify-center px-6" style={{minHeight:hH}}>
        <div className="text-center max-w-xl mx-auto relative z-10" style={{opacity:Math.max(0,1-fp*1.5),transform:`translateY(${fp*40}px)`}}>
          <div className="flex justify-center gap-2 mb-5">
            <span className="text-xs font-medium px-4 py-1.5 rounded-full border border-border bg-white/80">AI & Product Designer</span>
            <span className="text-xs font-medium px-4 py-1.5 rounded-full border border-border bg-white/80 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_6px_#22C55E]" /> Available for work</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-5">I design <span className="font-serif italic text-primary font-normal">AI-powered</span> products that help startups <span className="text-primary">think clearly and move fast.</span></h1>
          <p className="text-base text-muted-foreground leading-relaxed max-w-md mx-auto mb-7">Senior product designer with 10+ years across physical goods, brand, and software. Now focused on AI systems that help teams make better decisions.</p>
          <div className="flex gap-3 justify-center">
            <Link href="#projects" className="bg-primary text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-primary/90 transition-colors">Explore my work</Link>
            <Link href="#contact" className="bg-white/60 border border-border px-6 py-3 rounded-full text-sm font-semibold hover:bg-white transition-colors">Get in touch</Link>
          </div>
        </div>
      </section>

      {/* Bento Grid */}
      <section id="projects" className="px-4 pb-6" style={{opacity:sp>.25?Math.min(1,(sp-.25)*3):0,transform:`translateY(${sp>.25?0:16}px)`,transition:"opacity .4s,transform .4s"}}>
        <div className="max-w-5xl mx-auto bg-card rounded-3xl border p-5">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-pink-100 to-orange-50 flex items-center justify-center font-bold text-primary text-sm border-2 border-white shadow-[0_0_0_2px_theme(colors.pink.100)]">SC</div>
            <div><h2 className="text-base font-bold">Summer Chang</h2><p className="text-xs text-muted-foreground">AI & Product Designer · Design consulting for startups</p></div>
          </div>
          <div className="grid gap-2" style={{gridTemplateColumns:"repeat(12,1fr)",gridAutoRows:100}}>
            {featured.map((p,i) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="rounded-2xl overflow-hidden relative cursor-pointer group" style={{gridColumn:bento[i]?.col,gridRow:bento[i]?.row,backgroundColor:p.color,opacity:sp>.85?1:0,transition:`opacity .4s ease ${i*.05}s`}}>
                <div ref={el=>{cardRefs.current[i]=el as HTMLDivElement}} className="absolute inset-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-2.5 left-2.5 right-2.5 z-10">
                  <span className="inline-block text-[9px] font-semibold bg-white/90 text-foreground px-2 py-0.5 rounded-full mb-1">{p.categoryLabel}</span>
                  <p className="text-white text-sm font-semibold">{p.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SCROLL-DRIVEN SHOWCASE ═══ */}
      <div ref={showcaseRef} style={{height:`${featured.length*100}vh`}} className="relative">
        <div className="sticky top-0 h-screen overflow-hidden">
          <div ref={showcaseTrackRef} className="flex h-full" style={{willChange:"transform"}}>
            {featured.map((p,i) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="min-w-full h-full relative flex flex-col justify-end p-12 group" style={{backgroundColor:p.color}}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                <div className="relative z-10 max-w-xl">
                  <span className="inline-block text-xs font-semibold bg-white/90 text-foreground px-3.5 py-1.5 rounded-full mb-4">{p.categoryLabel} · {p.year}{p.badges?.map(b=>` · ${b}`)}</span>
                  <h2 className="text-white text-4xl md:text-5xl font-extrabold leading-tight mb-3">{p.title}</h2>
                  <p className="text-white/70 text-base leading-relaxed mb-6 max-w-lg">{p.subtitle}</p>
                  <span className="inline-flex items-center gap-2 text-white text-sm font-semibold border border-white/35 px-5 py-2.5 rounded-full group-hover:bg-white/10 transition-colors">View case study <ArrowUpRight className="w-4 h-4" /></span>
                </div>
                <div className="absolute top-8 right-12 text-white/40 text-sm font-medium z-10">{String(i+1).padStart(2,"0")} / {String(featured.length).padStart(2,"0")}</div>
                <div className="absolute bottom-8 right-12 flex gap-2 z-10">{featured.map((_,j) => <div key={j} className="h-2 rounded-sm transition-all duration-300" style={{width:j===i?24:8,backgroundColor:j===i?"white":"rgba(255,255,255,0.25)"}} />)}</div>
                <div className="absolute bottom-8 left-12 text-white/30 text-[11px] font-medium uppercase tracking-widest z-10">Featured work</div>
                {i===0 && <div className="absolute top-8 left-12 text-white/40 text-xs font-medium z-10 flex items-center gap-2"><span className="animate-bounce">↓</span> Scroll to see more projects</div>}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* See More */}
      <section className="py-12 text-center">
        <Link href="/more" className="inline-flex items-center gap-2 px-7 py-3 rounded-full border-2 border-border bg-card text-base font-semibold hover:border-primary transition-colors">See more projects <ArrowRight className="w-4 h-4" /></Link>
        <p className="text-xs text-muted-foreground mt-3">ReKeepIt · Client Ops Kit · Alacrity · Café Noir · physical products · more</p>
      </section>

      {/* Services */}
      <section id="services" className="py-14 px-4 bg-card">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-extrabold text-center mb-1"><span className="bg-primary text-white px-2.5 py-0.5 rounded-md mr-1.5">3 ways</span> I can help</h2>
          <p className="text-center text-muted-foreground text-sm mt-2 mb-8 max-w-md mx-auto">From AI-powered automation to brand strategy — I help startups design systems that scale.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[{t:"AI Product Design",d:"AI tools that help teams decide better.",items:["AI feature design","Workflow automation","Decision support","Consent patterns"],cta:"Let's talk"},{t:"Website & Brand",d:"Websites that clarify what you do.",items:["Brand messaging","Portfolio sections","Forms & calendar","Light dev support"],cta:"Get a quote"},{t:"Client Workflow",d:"Streamline client operations.",items:["Intake + CRM","Auto responses","Project generation","Onboarding flows"],cta:"Get in touch"}].map(s=>
              <div key={s.t} className="rounded-2xl border-2 border-border p-5 flex flex-col">
                <h4 className="text-base font-bold mb-2">{s.t}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3.5">{s.d}</p>
                <div className="flex-1">{s.items.map(item=><div key={item} className="flex items-center gap-2 mb-1.5 text-xs text-muted-foreground"><span className="w-1 h-1 rounded-full bg-primary shrink-0" />{item}</div>)}</div>
                <button className="mt-4 w-full py-2 rounded-lg border-2 border-primary text-primary font-semibold text-xs hover:bg-primary/5 transition-colors">{s.cta}</button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-14 px-4 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-extrabold mb-4 leading-tight">Hello! Thank you for stopping by.</h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">I&apos;m a senior product designer with over a decade of experience across physical products, digital software, and brand strategy.</p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-5">Now I&apos;m focused on the intersection of AI and product design — building systems that help people make confident decisions, not just move faster.</p>
            <div className="flex gap-2 mb-5">{[Linkedin,Instagram,Youtube].map((Icon,i)=><div key={i} className="w-9 h-9 rounded-full border flex items-center justify-center hover:bg-muted transition-colors cursor-pointer"><Icon className="w-4 h-4 text-muted-foreground" /></div>)}</div>
            <button className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-primary/90 transition-colors">Let&apos;s chat and grow together!</button>
          </div>
          <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-pink-100 to-orange-50 flex items-center justify-center text-muted-foreground text-sm">Photo / Video</div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-14 px-4 bg-card text-center">
        <h2 className="text-3xl font-extrabold mb-3">Let&apos;s build something together</h2>
        <p className="text-muted-foreground text-sm mb-6">Available for AI product design consulting, startup partnerships, and workflow automation.</p>
        <div className="flex gap-3 justify-center">
          <a href="mailto:contact@summerchang.co" className="bg-primary text-white px-5 py-2.5 rounded-full text-sm font-semibold inline-flex items-center gap-2 hover:bg-primary/90 transition-colors"><Mail className="w-4 h-4" /> contact@summerchang.co</a>
          <Link href="/Summer-Chang-Resume.pdf" target="_blank" className="border-2 border-border px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-muted transition-colors">View resume</Link>
        </div>
      </section>
      <Footer />
    </main>
  )
}
