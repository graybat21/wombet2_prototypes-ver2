"use client"

import { useState, useEffect } from "react"
import { AlertTriangle, Activity, Upload, ShieldAlert, Search, Target, Crosshair, AlertOctagon } from "lucide-react"

type Step = "landing" | "plp" | "pdp" | "analysis" | "result" | "redirect"

export default function WOMBET2Prototype() {
  const [step, setStep] = useState<Step>("landing")
  const [email, setEmail] = useState("")
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (step === "analysis") {
      const interval = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 100 : prev + 2))
      }, 50)
      if (progress === 100) setTimeout(() => setStep("result"), 500)
      return () => clearInterval(interval)
    }
  }, [step, progress])

  useEffect(() => {
    if (step === "analysis") {
      setProgress(0)
    }
  }, [step])

  // Landing Screen
  if (step === "landing") {
    return (
      <Layout step={step} setStep={setStep}>
        <div className="px-6 pt-12 pb-12">
          {/* Hazard Stripe Banner */}
          <div className="h-2 mb-8" style={{
            background: "repeating-linear-gradient(45deg, var(--primary) 0px, var(--primary) 10px, var(--background) 10px, var(--background) 20px)"
          }} />
          
          <div className="inline-flex items-center gap-2 px-3 py-2 bg-secondary border-l-4 border-primary text-[10px] font-bold mb-6 font-mono tracking-widest">
            <Target size={12} className="text-primary" />
            PHASE 0: TACTICAL VALIDATION
          </div>
          
          <h1 className="text-4xl font-black leading-none mb-4 tracking-tighter uppercase text-balance">
            STOP THE <span className="text-destructive">GASLIGHTING.</span>
            <br />
            <span className="text-primary">PROTECT YOUR BODY.</span>
          </h1>
          
          <p className="text-muted-foreground mb-8 leading-relaxed font-mono text-sm">
            {"// Fashion brands lie about fit. We expose the truth with anatomical data and clinical analysis."}
          </p>

          {/* Warning Box */}
          <div className="bg-destructive/20 border border-destructive p-4 mb-8">
            <div className="flex items-start gap-3">
              <AlertTriangle size={20} className="text-destructive shrink-0 mt-0.5" />
              <div>
                <div className="text-destructive font-bold text-xs uppercase tracking-wider mb-1">WARNING</div>
                <p className="text-destructive/80 text-xs leading-relaxed">
                  78% of athletic shoes cause preventable injuries. Your next purchase could sideline you for months.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <input
              type="email"
              placeholder="ENTER ACCESS CODE (EMAIL)"
              className="w-full bg-input border-2 border-border py-4 px-4 outline-none text-foreground placeholder:text-muted-foreground font-mono text-sm tracking-wide focus:border-primary transition-colors"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              onClick={() => setStep("plp")}
              className="w-full bg-primary text-primary-foreground py-4 font-black tracking-widest text-sm hover:bg-primary/90 transition-all uppercase flex items-center justify-center gap-3"
            >
              <Crosshair size={18} />
              INITIATE THREAT ASSESSMENT
            </button>
          </div>

          {/* Grid Pattern Decoration */}
          <div className="mt-12 h-24 opacity-20" style={{
            backgroundImage: "linear-gradient(var(--primary) 1px, transparent 1px), linear-gradient(90deg, var(--primary) 1px, transparent 1px)",
            backgroundSize: "20px 20px"
          }} />
        </div>
      </Layout>
    )
  }

  // Product Listing Page
  if (step === "plp") {
    return (
      <Layout step={step} setStep={setStep}>
        <div className="p-6">
          <div className="flex justify-between items-end mb-6">
            <div>
              <div className="text-primary text-[10px] font-mono tracking-[0.3em] mb-1">SECTOR: WEIGHTLIFTING</div>
              <h3 className="text-2xl font-black text-foreground uppercase tracking-tight">Threat Analysis</h3>
            </div>
            <button className="w-10 h-10 border border-border flex items-center justify-center hover:border-primary transition-colors">
              <Search size={18} className="text-muted-foreground" />
            </button>
          </div>

          {/* Hazard Line */}
          <div className="h-1 mb-6" style={{
            background: "repeating-linear-gradient(90deg, var(--primary) 0px, var(--primary) 4px, transparent 4px, transparent 8px)"
          }} />

          <div className="grid grid-cols-1 gap-6">
            {[1, 2].map((i) => (
              <div key={i} className="group cursor-pointer border border-border hover:border-primary transition-all" onClick={() => setStep("pdp")}>
                <div className="aspect-[4/3] bg-secondary relative overflow-hidden">
                  {/* Tactical Grid Overlay */}
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "linear-gradient(var(--primary) 1px, transparent 1px), linear-gradient(90deg, var(--primary) 1px, transparent 1px)",
                      backgroundSize: "30px 30px",
                    }}
                  />
                  {/* Crosshair Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30">
                    <div className="w-16 h-[1px] bg-primary absolute" />
                    <div className="w-[1px] h-16 bg-primary absolute" />
                    <div className="w-24 h-24 border border-primary/50 rounded-full" />
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400"
                    alt="Nike Metcon 9 Training Shoe"
                    className="p-8 w-full h-full object-contain relative z-10 grayscale group-hover:grayscale-0 transition-all duration-300"
                    crossOrigin="anonymous"
                  />
                  {/* Risk Badge */}
                  <div className="absolute top-3 right-3 bg-destructive px-3 py-1.5 flex items-center gap-2">
                    <AlertTriangle size={12} />
                    <span className="text-[10px] font-bold text-destructive-foreground tracking-wider">RISK: 12%</span>
                  </div>
                </div>
                <div className="p-4 bg-card border-t border-border">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-[10px] font-mono text-primary uppercase tracking-widest">NIKE METCON 9</div>
                      <div className="font-bold uppercase tracking-tight text-foreground text-sm">Combat Training System</div>
                    </div>
                    <div className="text-right font-mono">
                      <div className="text-primary text-lg font-bold">$150</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Layout>
    )
  }

  // Product Detail Page
  if (step === "pdp") {
    return (
      <Layout step={step} setStep={setStep}>
        {/* Clinical Contraindications Warning - Red Box on Dark */}
        <div className="bg-destructive border-y-4 border-destructive p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-destructive-foreground/20 flex items-center justify-center">
              <ShieldAlert size={22} className="text-destructive-foreground" />
            </div>
            <div>
              <span className="font-black text-sm tracking-widest uppercase text-destructive-foreground">THREAT DETECTED</span>
              <div className="text-[10px] font-mono text-destructive-foreground/70">CLINICAL CONTRAINDICATIONS</div>
            </div>
          </div>
          <ul className="text-sm space-y-3 text-destructive-foreground font-medium">
            <li className="flex gap-3 items-start">
              <span className="text-destructive-foreground font-bold">01</span>
              <span>Narrow Toe Box: High risk of bunion aggravation.</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-destructive-foreground font-bold">02</span>
              <span>Heel Slip: Reported in 15% of clinical trials.</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-destructive-foreground font-bold">03</span>
              <span>Over-Stiffness: May cause plantar fascia strain.</span>
            </li>
          </ul>
        </div>

        <div className="px-6 pt-6">
          <div className="aspect-square bg-secondary border border-border relative mb-6 overflow-hidden">
            {/* Tactical Grid */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "linear-gradient(var(--primary) 1px, transparent 1px), linear-gradient(90deg, var(--primary) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            {/* Corner Brackets */}
            <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-primary" />
            <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-primary" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-primary" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-primary" />
            
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400"
              alt="Nike Metcon 9 Training Shoe"
              className="w-full h-full object-contain p-12 grayscale"
              crossOrigin="anonymous"
            />
          </div>

          <h2 className="text-3xl font-black tracking-tighter uppercase mb-2 text-foreground">Nike Metcon 9</h2>
          <div className="flex gap-6 font-mono text-[11px] mb-8 text-primary">
            <span className="flex items-center gap-1"><span className="w-2 h-2 bg-primary" /> DROP: 4MM</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 bg-primary" /> WT: 340G</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 bg-primary" /> FIRM</span>
          </div>

          <div className="border-2 border-primary bg-primary/5 mb-12">
            <div className="p-5 border-b border-primary/30">
              <h4 className="font-black text-sm mb-2 flex items-center gap-3 text-primary uppercase tracking-wider">
                <Activity size={18} /> MATCH DNA PROTOCOL
              </h4>
              <p className="text-xs text-muted-foreground font-mono leading-relaxed">
                {"// Upload anatomical data for pressure-fit simulation."}
              </p>
            </div>
            <button
              onClick={() => setStep("analysis")}
              className="w-full flex items-center justify-center gap-3 py-4 text-sm font-black tracking-widest uppercase bg-primary text-primary-foreground hover:bg-primary/90 transition-all"
            >
              <Upload size={16} /> DEPLOY FOOT SCAN
            </button>
          </div>
        </div>
      </Layout>
    )
  }

  // Analysis Loading Screen
  if (step === "analysis") {
    return (
      <Layout step={step} setStep={setStep}>
        <div className="flex flex-col items-center justify-center pt-24 px-8 text-center">
          {/* Radar Animation */}
          <div className="relative w-32 h-32 mb-10">
            <div className="absolute inset-0 border-2 border-primary/30 rounded-full" />
            <div className="absolute inset-4 border border-primary/20 rounded-full" />
            <div className="absolute inset-8 border border-primary/10 rounded-full" />
            <div 
              className="absolute inset-0 border-t-2 border-primary rounded-full animate-spin"
              style={{ animationDuration: "2s" }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Target size={24} className="text-primary" />
            </div>
          </div>
          
          <div className="font-mono text-[10px] text-primary mb-3 uppercase tracking-[0.4em]">
            STATUS: SCANNING
          </div>
          <h2 className="text-xl font-black mb-6 text-foreground uppercase tracking-tight">
            Mapping Threat Vectors...
          </h2>
          
          {/* Progress Bar */}
          <div className="w-full max-w-xs">
            <div className="flex justify-between text-[10px] font-mono text-muted-foreground mb-2">
              <span>PROGRESS</span>
              <span className="text-primary">{progress}%</span>
            </div>
            <div className="w-full bg-secondary h-2 overflow-hidden border border-border">
              <div 
                className="h-full transition-all duration-100" 
                style={{ 
                  width: `${progress}%`,
                  background: "repeating-linear-gradient(90deg, var(--primary) 0px, var(--primary) 4px, transparent 4px, transparent 8px)"
                }} 
              />
            </div>
          </div>
          
          <p className="mt-10 text-xs text-muted-foreground leading-relaxed font-mono max-w-xs">
            {"// Specialists verifying Match DNA. MVP SLA: Under 2 Hours."}
          </p>
        </div>
      </Layout>
    )
  }

  // Result Screen
  if (step === "result") {
    return (
      <Layout step={step} setStep={setStep}>
        <div className="px-6 py-6">
          {/* Critical Alert Banner */}
          <div className="flex items-center gap-3 px-4 py-3 bg-destructive mb-6">
            <AlertOctagon size={20} className="text-destructive-foreground" />
            <div>
              <span className="font-black text-sm text-destructive-foreground uppercase tracking-wider">VERDICT: HIGH RISK</span>
            </div>
          </div>
          
          <h2 className="text-2xl font-black mb-6 text-foreground uppercase tracking-tight">Anatomical Threat Map</h2>

          <div className="relative aspect-[3/4] bg-secondary mb-6 border border-border overflow-hidden">
            {/* Tactical Grid */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(var(--primary) 1px, transparent 1px), linear-gradient(90deg, var(--primary) 1px, transparent 1px)",
                backgroundSize: "30px 30px",
              }}
            />
            {/* Simulated Foot Shape */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-40 h-72 bg-muted-foreground/20 rounded-[80px] opacity-40" />
            </div>
            {/* Heatmap Zones */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="w-28 h-28 bg-destructive/70 rounded-full blur-2xl animate-pulse" />
              <div className="absolute top-[35%] left-[30%] w-14 h-14 bg-primary/60 rounded-full blur-xl" />
              <div className="absolute top-[65%] left-1/2 w-20 h-20 bg-destructive/50 rounded-full blur-2xl" />
            </div>
            {/* Critical Point Label */}
            <div className="absolute top-1/4 right-3 bg-background border-l-4 border-destructive p-3">
              <div className="text-[9px] font-mono text-destructive font-bold tracking-wider">
                CRITICAL ZONE
              </div>
              <div className="text-[10px] font-bold text-foreground">5th METATARSAL</div>
            </div>
            {/* Corner Markers */}
            <div className="absolute top-3 left-3 w-6 h-6 border-l-2 border-t-2 border-primary" />
            <div className="absolute top-3 right-3 w-6 h-6 border-r-2 border-t-2 border-primary" />
            <div className="absolute bottom-3 left-3 w-6 h-6 border-l-2 border-b-2 border-primary" />
            <div className="absolute bottom-3 right-3 w-6 h-6 border-r-2 border-b-2 border-primary" />
          </div>

          <div className="space-y-4 mb-8">
            <div className="p-4 bg-secondary border-l-4 border-destructive">
              <h4 className="text-xs font-black uppercase mb-2 tracking-wider text-destructive flex items-center gap-2">
                <AlertTriangle size={14} /> Clinical Analysis
              </h4>
              <p className="text-sm text-foreground leading-relaxed">
                Based on your wide forefoot profile, this shoe&apos;s rigid upper will cause <strong className="text-destructive">9/10 discomfort</strong> and potential nerve compression.
              </p>
            </div>
          </div>

          <button
            onClick={() => setStep("redirect")}
            className="w-full bg-primary text-primary-foreground py-4 font-black tracking-widest text-sm uppercase flex items-center justify-center gap-3"
          >
            <Crosshair size={16} />
            PROCEED TO EXTERNAL PURCHASE
          </button>
        </div>
      </Layout>
    )
  }

  // Redirect / Safety Interstitial Screen
  if (step === "redirect") {
    return (
      <div className="min-h-screen bg-destructive flex items-center justify-center p-6">
        {/* Hazard Stripes Top */}
        <div className="absolute top-0 left-0 right-0 h-4" style={{
          background: "repeating-linear-gradient(45deg, #000 0px, #000 10px, var(--destructive) 10px, var(--destructive) 20px)"
        }} />
        
        <div className="max-w-sm text-center">
          <div className="w-20 h-20 mx-auto mb-6 border-4 border-destructive-foreground flex items-center justify-center">
            <AlertOctagon size={40} className="text-destructive-foreground" />
          </div>
          
          <h2 className="text-3xl font-black mb-4 uppercase tracking-tighter text-destructive-foreground">
            FINAL WARNING
          </h2>
          
          <div className="h-1 w-24 mx-auto mb-6" style={{
            background: "repeating-linear-gradient(90deg, var(--destructive-foreground) 0px, var(--destructive-foreground) 4px, transparent 4px, transparent 8px)"
          }} />
          
          <p className="text-sm leading-relaxed mb-8 text-destructive-foreground/90 font-medium">
            WOMBET2 ANALYSIS INDICATES A{" "}
            <span className="underline underline-offset-4 font-black">HIGH PROBABILITY</span> OF INJURY WITH THIS EQUIPMENT.
          </p>
          
          <div className="space-y-4">
            <button
              onClick={() => setStep("plp")}
              className="w-full bg-primary text-primary-foreground py-4 font-black text-sm tracking-widest uppercase flex items-center justify-center gap-3"
            >
              <Target size={16} />
              FIND SAFER GEAR
            </button>
            <button
              onClick={() => alert("Redirecting to Amazon... (Affiliate Link Applied)")}
              className="w-full border-2 border-destructive-foreground/50 py-3 text-[10px] font-bold tracking-[0.2em] text-destructive-foreground/70 hover:border-destructive-foreground hover:text-destructive-foreground transition-all uppercase"
            >
              I ACCEPT THE RISK, PROCEED ANYWAY
            </button>
          </div>
        </div>
        
        {/* Hazard Stripes Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-4" style={{
          background: "repeating-linear-gradient(45deg, #000 0px, #000 10px, var(--destructive) 10px, var(--destructive) 20px)"
        }} />
      </div>
    )
  }

  return null
}

function Header({ setStep }: { setStep: (step: Step) => void }) {
  return (
    <header className="border-b border-border py-4 px-6 flex justify-between items-center bg-card sticky top-0 z-50">
      <button className="flex items-center gap-3" onClick={() => setStep("landing")}>
        <div className="w-8 h-8 bg-primary flex items-center justify-center">
          <Target className="text-primary-foreground" size={18} />
        </div>
        <span className="font-black text-xl tracking-tighter text-foreground">WOMBET2</span>
      </button>
      <div className="text-[9px] font-mono text-primary uppercase tracking-[0.2em]">TACTICAL FOOTWEAR LAB</div>
    </header>
  )
}

function Layout({
  children,
  setStep,
}: {
  children: React.ReactNode
  step: Step
  setStep: (step: Step) => void
}) {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      <Header setStep={setStep} />
      <main className="max-w-md mx-auto pb-24">{children}</main>
    </div>
  )
}
