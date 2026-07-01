import { Link } from 'react-router-dom';
import { Shield, Zap, Globe, ArrowRight, TrendingUp, CreditCard, Wallet } from 'lucide-react';

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--navy-900)' }}>
      <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem 5%', borderBottom: '1px solid rgba(255,255,255,.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
          <div style={{ width: 38, height: 38, background: 'linear-gradient(135deg,var(--gold-500),var(--gold-300))', borderRadius: 10, display: 'grid', placeItems: 'center', fontSize: '1.1rem' }}>🏦</div>
          <div style={{ color: 'white', fontWeight: 800, fontSize: '1.15rem' }}>NovaBanc</div>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Link to="/login" className="btn btn-ghost" style={{ color: 'rgba(255,255,255,.7)' }}>Sign In</Link>
          <Link to="/register" className="btn btn-gold btn-sm">Open Account</Link>
        </div>
      </nav>

      <div style={{ textAlign: 'center', padding: '6rem 2rem 4rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,168,67,.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ display: 'inline-block', background: 'rgba(212,168,67,.15)', color: 'var(--gold-400)', fontSize: '.75rem', fontWeight: 700, padding: '.35rem 1rem', borderRadius: 50, letterSpacing: '.1em', textTransform: 'uppercase', marginBottom: '1.5rem', border: '1px solid rgba(212,168,67,.3)' }}>
          🚀 Next-Gen Banking is Here
        </div>
        <h1 className="font-display" style={{ color: 'white', fontSize: 'clamp(2.5rem,6vw,4.5rem)', maxWidth: 800, margin: '0 auto 1.5rem', lineHeight: 1.1 }}>
          Banking That Works<br /><span style={{ color: 'var(--gold-400)' }}>For You</span>
        </h1>
        <p style={{ color: 'rgba(255,255,255,.6)', fontSize: '1.1rem', maxWidth: 520, margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
          Open an account in minutes. Manage your money, loans, and cards — all in one place.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/register" className="btn btn-gold btn-lg"><span>Open Free Account</span><ArrowRight size={18} /></Link>
          <Link to="/login" className="btn btn-outline btn-lg" style={{ color: 'white', borderColor: 'rgba(255,255,255,.3)' }}>Sign In</Link>
        </div>
      </div>

      <div style={{ padding: '4rem 5%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '1.5rem', maxWidth: 1200, margin: '0 auto' }}>
        {[
          { icon: Shield,      title: 'Bank-Grade Security',  desc: '256-bit SSL encryption and two-factor authentication for every transaction.', color: 'var(--gold-500)' },
          { icon: Zap,         title: 'Instant Transfers',    desc: 'Send money to anyone, anywhere in seconds — no delays, no hidden fees.', color: '#34d399' },
          { icon: Globe,       title: 'Worldwide Access',     desc: 'Access your accounts from anywhere. Zero forex markup on international payments.', color: '#60a5fa' },
          { icon: TrendingUp,  title: 'Smart Investments',    desc: 'Grow your wealth with FDs, recurring deposits, and intelligent savings plans.', color: '#f472b6' },
          { icon: CreditCard,  title: 'Premium Cards',        desc: 'Debit and credit cards with exclusive rewards, cashback, and global acceptance.', color: 'var(--gold-400)' },
          { icon: Wallet,      title: 'Flexible Loans',       desc: 'Personal, home, car, and education loans at competitive interest rates.', color: '#a78bfa' },
        ].map(({ icon: Icon, title, desc, color }) => (
          <div key={title}
            style={{ background: 'rgba(255,255,255,.04)', border: '1px solid rgba(255,255,255,.08)', borderRadius: 'var(--radius-xl)', padding: '2rem', transition: 'background .2s', cursor: 'default' }}
            onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,.07)'}
            onMouseOut={e  => e.currentTarget.style.background = 'rgba(255,255,255,.04)'}
          >
            <div style={{ width: 48, height: 48, background: `${color}22`, borderRadius: 14, display: 'grid', placeItems: 'center', color, marginBottom: '1.25rem' }}>
              <Icon size={22} />
            </div>
            <h3 style={{ color: 'white', marginBottom: '.6rem' }}>{title}</h3>
            <p style={{ color: 'rgba(255,255,255,.5)', fontSize: '.875rem', lineHeight: 1.7 }}>{desc}</p>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', padding: '4rem 2rem 6rem' }}>
        <h2 style={{ color: 'white', marginBottom: '1rem' }}>Ready to Get Started?</h2>
        <p style={{ color: 'rgba(255,255,255,.5)', marginBottom: '2rem' }}>Join thousands of customers who trust NovaBanc.</p>
        <Link to="/register" className="btn btn-gold btn-lg"><span>Open Your Account Today</span><ArrowRight size={18} /></Link>
      </div>

      <footer style={{ borderTop: '1px solid rgba(255,255,255,.06)', padding: '1.5rem 5%', display: 'flex', justifyContent: 'space-between', color: 'rgba(255,255,255,.3)', fontSize: '.8rem' }}>
        <span>© {new Date().getFullYear()} NovaBanc. All rights reserved.</span>
        <span>FDIC Insured · Equal Housing Lender</span>
      </footer>
    </div>
  );
}