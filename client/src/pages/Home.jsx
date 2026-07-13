import { Link } from 'react-router-dom';
import { Shield, Zap, Globe, ArrowRight, Lock, TrendingUp, CreditCard, ChevronRight, Star, Users, DollarSign } from 'lucide-react';

export default function Home() {
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: '#020817', color: 'white', minHeight: '100vh', overflowX: 'hidden' }}>

      {/* ── NAVBAR ─────────────────────────────────────────────── */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, padding: '0 5%', height: 68, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.06)', background: 'rgba(2,8,23,0.85)', backdropFilter: 'blur(16px)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 9, background: 'linear-gradient(135deg,#1a56db,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🏦</div>
          <span style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: '1.1rem', letterSpacing: '-.02em' }}>NexaBank</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Link to="/login" style={{ padding: '8px 20px', borderRadius: 8, color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontSize: '.875rem', fontWeight: 600, transition: 'color .2s' }}>Sign In</Link>
          <Link to="/register" style={{ padding: '9px 22px', borderRadius: 8, background: 'linear-gradient(135deg,#1a56db,#7c3aed)', color: 'white', textDecoration: 'none', fontSize: '.875rem', fontWeight: 700, boxShadow: '0 4px 15px rgba(26,86,219,0.4)' }}>Get Started</Link>
        </div>
      </nav>

      {/* ── HERO ───────────────────────────────────────────────── */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '100px 5% 60px', position: 'relative', overflow: 'hidden' }}>

        {/* Aurora background orbs */}
        <div style={{ position: 'absolute', top: '10%', left: '15%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(26,86,219,0.18) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none', animation: 'float1 8s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', top: '30%', right: '5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none', animation: 'float2 10s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', bottom: '10%', left: '40%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)', filter: 'blur(50px)', pointerEvents: 'none' }} />

        {/* Grid pattern overlay */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(59,130,246,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(59,130,246,0.04) 1px,transparent 1px)', backgroundSize: '44px 44px', pointerEvents: 'none' }} />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', width: '100%', maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 1 }}>

          {/* Left — Copy */}
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(26,86,219,0.12)', border: '1px solid rgba(26,86,219,0.3)', borderRadius: 99, padding: '5px 14px', marginBottom: '1.5rem' }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#34d399', animation: 'pulse 2s infinite' }} />
              <span style={{ fontSize: '.75rem', fontWeight: 600, color: '#60a5fa', letterSpacing: '.04em', textTransform: 'uppercase' }}>Next-Gen Banking</span>
            </div>

            <h1 style={{ fontFamily: "'Sora',sans-serif", fontSize: 'clamp(2.4rem,5vw,3.6rem)', fontWeight: 900, lineHeight: 1.08, letterSpacing: '-.03em', marginBottom: '1.5rem' }}>
              Banking That
              <br />
              <span style={{ background: 'linear-gradient(135deg,#3b82f6,#8b5cf6,#06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Works For You
              </span>
              <br />
              Not Against You.
            </h1>

            <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7, maxWidth: 480, marginBottom: '2.5rem' }}>
              Instant transfers. Smart savings. Real-time insights. NexaBank brings everything your money needs into one secure, beautiful platform — open 24/7.
            </p>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/register" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 28px', borderRadius: 12, background: 'linear-gradient(135deg,#1a56db,#7c3aed)', color: 'white', textDecoration: 'none', fontWeight: 700, fontSize: '.95rem', boxShadow: '0 6px 24px rgba(26,86,219,0.45)', fontFamily: "'Sora',sans-serif" }}>
                Open Free Account <ArrowRight size={17} />
              </Link>
              <Link to="/login" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 24px', borderRadius: 12, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', color: 'white', textDecoration: 'none', fontWeight: 600, fontSize: '.95rem', backdropFilter: 'blur(10px)' }}>
                Sign In
              </Link>
            </div>

            {/* Trust bar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginTop: '2.5rem' }}>
              {[{ icon: '🔒', label: 'Bank-grade security' }, { icon: '⚡', label: 'Instant transfers' }, { icon: '🇮🇳', label: 'DICGC insured' }].map(item => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: '1rem' }}>{item.icon}</span>
                  <span style={{ fontSize: '.78rem', color: 'rgba(255,255,255,0.4)', fontWeight: 500 }}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Dashboard mockup */}
          <div style={{ position: 'relative' }}>
            {/* Main card */}
            <div style={{ background: 'linear-gradient(135deg,rgba(13,21,38,0.95),rgba(17,24,39,0.95))', border: '1px solid rgba(59,130,246,0.18)', borderRadius: 20, padding: '24px', backdropFilter: 'blur(20px)', boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(59,130,246,0.08)', animation: 'float1 6s ease-in-out infinite' }}>

              {/* Mini navbar */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                <span style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: '.85rem', color: 'rgba(255,255,255,0.9)' }}>Good Morning, Yash 👋</span>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg,#1a56db,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.65rem', fontWeight: 800 }}>YR</div>
              </div>

              {/* Balance card */}
              <div style={{ background: 'linear-gradient(135deg,#1a56db 0%,#7c3aed 100%)', borderRadius: 14, padding: '20px', marginBottom: 16, position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
                <p style={{ fontSize: '.72rem', color: 'rgba(255,255,255,0.65)', marginBottom: 6, fontWeight: 600, letterSpacing: '.05em', textTransform: 'uppercase' }}>Total Balance</p>
                <p style={{ fontFamily: "'Sora',sans-serif", fontSize: '1.8rem', fontWeight: 900, letterSpacing: '-.02em', marginBottom: 16 }}>₹2,45,820</p>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div><p style={{ fontSize: '.65rem', color: 'rgba(255,255,255,0.5)' }}>SAVINGS</p><p style={{ fontSize: '.8rem', fontWeight: 700 }}>····9221</p></div>
                  <div style={{ textAlign: 'right' }}><p style={{ fontSize: '.65rem', color: 'rgba(255,255,255,0.5)' }}>THIS MONTH</p><p style={{ fontSize: '.8rem', fontWeight: 700, color: '#34d399' }}>+₹18,400</p></div>
                </div>
              </div>

              {/* Quick stats */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
                {[{ label: 'Income', value: '+₹45,000', color: '#34d399', bg: 'rgba(52,211,153,0.1)' }, { label: 'Expenses', value: '-₹18,200', color: '#f87171', bg: 'rgba(248,113,113,0.1)' }, { label: 'Savings', value: '₹12,000', color: '#60a5fa', bg: 'rgba(96,165,250,0.1)' }, { label: 'Loans', value: '₹0', color: '#a78bfa', bg: 'rgba(167,139,250,0.1)' }].map(s => (
                  <div key={s.label} style={{ background: s.bg, borderRadius: 10, padding: '12px', border: `1px solid ${s.color}22` }}>
                    <p style={{ fontSize: '.65rem', color: 'rgba(255,255,255,0.45)', marginBottom: 4, fontWeight: 600 }}>{s.label}</p>
                    <p style={{ fontSize: '.88rem', fontWeight: 800, color: s.color, fontFamily: "'Sora',sans-serif" }}>{s.value}</p>
                  </div>
                ))}
              </div>

              {/* Recent transactions */}
              <p style={{ fontSize: '.7rem', color: 'rgba(255,255,255,0.3)', fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', marginBottom: 10 }}>Recent Activity</p>
              {[{ icon: '🛒', label: 'Grocery Store', amount: '-₹1,240', time: '2h ago', color: '#f87171' }, { icon: '💸', label: 'Salary Credit', amount: '+₹45,000', time: 'Yesterday', color: '#34d399' }, { icon: '🔄', label: 'Fund Transfer', amount: '-₹5,000', time: '2 days ago', color: '#f87171' }].map(t => (
                <div key={t.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                    <div style={{ width: 30, height: 30, borderRadius: 8, background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.9rem' }}>{t.icon}</div>
                    <div>
                      <p style={{ fontSize: '.78rem', fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>{t.label}</p>
                      <p style={{ fontSize: '.65rem', color: 'rgba(255,255,255,0.3)' }}>{t.time}</p>
                    </div>
                  </div>
                  <span style={{ fontSize: '.82rem', fontWeight: 800, color: t.color, fontFamily: "'Sora',sans-serif" }}>{t.amount}</span>
                </div>
              ))}
            </div>

            {/* Floating badge — UPI */}
            <div style={{ position: 'absolute', top: -16, right: -16, background: 'linear-gradient(135deg,rgba(6,182,212,0.15),rgba(6,182,212,0.05))', border: '1px solid rgba(6,182,212,0.3)', borderRadius: 12, padding: '10px 14px', backdropFilter: 'blur(12px)', animation: 'float2 5s ease-in-out infinite' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <span style={{ fontSize: '1.1rem' }}>⚡</span>
                <div>
                  <p style={{ fontSize: '.65rem', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>INSTANT</p>
                  <p style={{ fontSize: '.78rem', fontWeight: 800, color: '#06b6d4' }}>Transfer</p>
                </div>
              </div>
            </div>

            {/* Floating badge — Security */}
            <div style={{ position: 'absolute', bottom: -14, left: -14, background: 'linear-gradient(135deg,rgba(52,211,153,0.12),rgba(52,211,153,0.04))', border: '1px solid rgba(52,211,153,0.25)', borderRadius: 12, padding: '10px 14px', backdropFilter: 'blur(12px)', animation: 'float1 7s ease-in-out infinite' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <span style={{ fontSize: '1.1rem' }}>🔒</span>
                <div>
                  <p style={{ fontSize: '.65rem', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>256-BIT</p>
                  <p style={{ fontSize: '.78rem', fontWeight: 800, color: '#34d399' }}>Encrypted</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ──────────────────────────────────────────── */}
      <section style={{ borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)', padding: '36px 5%', background: 'rgba(255,255,255,0.02)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '2rem', maxWidth: 1200, margin: '0 auto' }}>
          {[{ value: '5L+', label: 'Happy Customers', icon: <Users size={20} /> }, { value: '₹200Cr+', label: 'Transactions Processed', icon: <TrendingUp size={20} /> }, { value: '99.99%', label: 'Uptime SLA', icon: <Zap size={20} /> }, { value: '0 Breach', label: 'Security Record', icon: <Shield size={20} /> }].map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ color: '#60a5fa', marginBottom: 8, display: 'flex', justifyContent: 'center' }}>{s.icon}</div>
              <p style={{ fontFamily: "'Sora',sans-serif", fontSize: '1.9rem', fontWeight: 900, background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: 4 }}>{s.value}</p>
              <p style={{ fontSize: '.82rem', color: 'rgba(255,255,255,0.4)', fontWeight: 500 }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ───────────────────────────────────────────── */}
      <section style={{ padding: '100px 5%', position: 'relative' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <p style={{ fontSize: '.75rem', fontWeight: 700, color: '#60a5fa', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 12 }}>Everything In One Place</p>
            <h2 style={{ fontFamily: "'Sora',sans-serif", fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 900, letterSpacing: '-.025em', marginBottom: 16 }}>Built for how you<br /><span style={{ background: 'linear-gradient(135deg,#3b82f6,#8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>actually live</span></h2>
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '1rem', maxWidth: 480, margin: '0 auto', lineHeight: 1.7 }}>No hidden fees. No confusing fine print. Just banking that keeps up with your life.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem' }}>
            {[
              { icon: '⚡', title: 'Instant Transfers', desc: 'Send money anywhere in seconds. Account-to-account transfers with real-time confirmation and zero delay.', color: '#3b82f6', glow: 'rgba(59,130,246,0.15)' },
              { icon: '📊', title: 'Smart Dashboard', desc: 'Your complete financial picture — balances, transactions, loans, and spending patterns, all in one view.', color: '#8b5cf6', glow: 'rgba(139,92,246,0.15)' },
              { icon: '🎁', title: 'Gift Vouchers', desc: 'Create and share digital gift vouchers in seconds. Perfect for birthdays, festivals, and any occasion.', color: '#06b6d4', glow: 'rgba(6,182,212,0.15)' },
              { icon: '🏦', title: 'Multiple Accounts', desc: 'Open savings, current, or salary accounts — manage them all from a single dashboard with ease.', color: '#10b981', glow: 'rgba(16,185,129,0.15)' },
              { icon: '📄', title: 'Loan Management', desc: 'Apply for personal, home, car, or education loans. Track EMIs and repayment schedule in real time.', color: '#f59e0b', glow: 'rgba(245,158,11,0.15)' },
              { icon: '📑', title: 'PDF Statements', desc: 'Download beautiful, bank-ready account statements in PDF format anytime — no branch visit needed.', color: '#ec4899', glow: 'rgba(236,72,153,0.15)' },
            ].map(f => (
              <div key={f.title} style={{ background: 'linear-gradient(135deg,rgba(13,21,38,0.9),rgba(17,24,39,0.9))', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '28px', backdropFilter: 'blur(10px)', transition: 'all .25s ease', cursor: 'default' }}
                onMouseOver={e => { e.currentTarget.style.borderColor = f.color + '50'; e.currentTarget.style.boxShadow = `0 0 30px ${f.glow}`; e.currentTarget.style.transform = 'translateY(-4px)'; }}
                onMouseOut={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: f.glow, border: `1px solid ${f.color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', marginBottom: 16 }}>{f.icon}</div>
                <h3 style={{ fontFamily: "'Sora',sans-serif", fontWeight: 700, fontSize: '1rem', marginBottom: 10, color: 'rgba(255,255,255,0.92)' }}>{f.title}</h3>
                <p style={{ fontSize: '.85rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.65 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECURITY SECTION ───────────────────────────────────── */}
      <section style={{ padding: '80px 5%', background: 'linear-gradient(180deg,transparent,rgba(26,86,219,0.05),transparent)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: '.75rem', fontWeight: 700, color: '#34d399', letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: 12 }}>Security First</p>
            <h2 style={{ fontFamily: "'Sora',sans-serif", fontSize: 'clamp(1.6rem,3vw,2.4rem)', fontWeight: 900, letterSpacing: '-.025em', marginBottom: 20, lineHeight: 1.15 }}>Your money is<br />safe with us.</h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, marginBottom: '2rem', fontSize: '.95rem' }}>We use the same encryption standards as the world's largest banks. Every transaction is verified, logged, and protected in real time.</p>
            {[
              { title: '256-bit SSL Encryption', desc: 'Every connection is secured end-to-end.' },
              { title: 'DICGC Insured', desc: 'Deposits insured up to ₹5,00,000.' },
              { title: 'Real-time Fraud Detection', desc: 'Every transaction monitored 24/7.' },
            ].map(item => (
              <div key={item.title} style={{ display: 'flex', gap: 14, marginBottom: 18 }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: 'rgba(52,211,153,0.15)', border: '1px solid rgba(52,211,153,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                  <span style={{ fontSize: '.7rem', color: '#34d399', fontWeight: 800 }}>✓</span>
                </div>
                <div>
                  <p style={{ fontWeight: 700, fontSize: '.9rem', marginBottom: 3 }}>{item.title}</p>
                  <p style={{ fontSize: '.82rem', color: 'rgba(255,255,255,0.45)' }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          {/* Security visual */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ position: 'relative', width: 280, height: 280 }}>
              <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '1px solid rgba(52,211,153,0.15)', animation: 'spin1 20s linear infinite' }} />
              <div style={{ position: 'absolute', inset: 30, borderRadius: '50%', border: '1px dashed rgba(59,130,246,0.2)', animation: 'spin1 12s linear infinite reverse' }} />
              <div style={{ position: 'absolute', inset: 60, borderRadius: '50%', border: '1px solid rgba(167,139,250,0.2)', animation: 'spin1 8s linear infinite' }} />
              <div style={{ position: 'absolute', inset: '50%', transform: 'translate(-50%,-50%)', width: 100, height: 100, borderRadius: '50%', background: 'linear-gradient(135deg,rgba(26,86,219,0.3),rgba(124,58,237,0.3))', border: '1px solid rgba(59,130,246,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(10px)', boxShadow: '0 0 40px rgba(59,130,246,0.3)' }}>
                <span style={{ fontSize: '2.5rem' }}>🔒</span>
              </div>
              {/* Orbit dots */}
              {[0, 60, 120, 180, 240, 300].map(deg => (
                <div key={deg} style={{ position: 'absolute', top: '50%', left: '50%', width: 8, height: 8, borderRadius: '50%', background: '#3b82f6', boxShadow: '0 0 8px rgba(59,130,246,0.8)', transform: `rotate(${deg}deg) translateX(130px) translateY(-50%)`, marginTop: -4, marginLeft: -4 }} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────── */}
      <section style={{ padding: '80px 5%' }}>
        <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center', background: 'linear-gradient(135deg,rgba(26,86,219,0.12),rgba(124,58,237,0.12))', border: '1px solid rgba(59,130,246,0.2)', borderRadius: 24, padding: '60px 40px', backdropFilter: 'blur(10px)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -60, left: -60, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle,rgba(59,130,246,0.15),transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: -60, right: -60, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle,rgba(124,58,237,0.15),transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginBottom: 16 }}>
              {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="#fbbf24" color="#fbbf24" />)}
            </div>
            <h2 style={{ fontFamily: "'Sora',sans-serif", fontSize: 'clamp(1.6rem,4vw,2.4rem)', fontWeight: 900, letterSpacing: '-.025em', marginBottom: 16 }}>Ready to take control<br />of your money?</h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '2rem', fontSize: '.95rem', lineHeight: 1.7 }}>Join thousands who already trust NexaBank with their finances. Setup takes less than 2 minutes.</p>
            <Link to="/register" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, padding: '15px 32px', borderRadius: 12, background: 'linear-gradient(135deg,#1a56db,#7c3aed)', color: 'white', textDecoration: 'none', fontWeight: 700, fontSize: '1rem', boxShadow: '0 6px 24px rgba(26,86,219,0.5)', fontFamily: "'Sora',sans-serif" }}>
              Open Your Account Free <ArrowRight size={18} />
            </Link>
            <p style={{ marginTop: 16, fontSize: '.78rem', color: 'rgba(255,255,255,0.3)' }}>No credit card required · Free forever</p>
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────── */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '32px 5%' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <div style={{ width: 28, height: 28, borderRadius: 7, background: 'linear-gradient(135deg,#1a56db,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>🏦</div>
            <span style={{ fontFamily: "'Sora',sans-serif", fontWeight: 800, fontSize: '.95rem' }}>NexaBank</span>
          </div>
          <p style={{ fontSize: '.8rem', color: 'rgba(255,255,255,0.3)' }}>© 2026 NexaBank · Your deposits are insured up to ₹5,00,000 by DICGC</p>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Privacy', 'Terms', 'Support'].map(l => (
              <a key={l} href="#" style={{ fontSize: '.8rem', color: 'rgba(255,255,255,0.35)', textDecoration: 'none', transition: 'color .2s' }} onMouseOver={e => e.target.style.color = 'white'} onMouseOut={e => e.target.style.color = 'rgba(255,255,255,0.35)'}>{l}</a>
            ))}
          </div>
        </div>
      </footer>

      {/* ── KEYFRAME ANIMATIONS ────────────────────────────────── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800;900&family=DM+Sans:wght@400;500;600;700&display=swap');
        @keyframes float1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes float2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(10px)} }
        @keyframes pulse  { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.6;transform:scale(1.15)} }
        @keyframes spin1  { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
}