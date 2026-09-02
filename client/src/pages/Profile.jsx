import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Eye, EyeOff, Pencil, Mail, Phone, MapPin, KeyRound,
  CheckCircle2, X, Save, ArrowRight, Loader2, Lock,
  User, Shield, Building2
} from 'lucide-react';
import toast from 'react-hot-toast';
import API from '../api/axios';

const Profile = () => {
  const { user } = useSelector(s => s.auth);
  const [showAcct, setShowAcct] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [passOpen, setPassOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [changingPass, setChangingPass] = useState(false);

  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', street: '', city: '', state: '', pincode: '' });
  const [pass, setPass] = useState({ current: '', newPass: '', confirm: '' });
  const [showPass, setShowPass] = useState({ current: false, newPass: false, confirm: false });

  useEffect(() => {
    if (user) {
      setForm({
        firstName: user.firstName || '',
        lastName:  user.lastName  || '',
        email:     user.email     || '',
        phone:     user.phone     || '',
        street:    user.street    || '',
        city:      user.city      || '',
        state:     user.state     || '',
        pincode:   user.pincode   || '',
      });
    }
  }, [user]);

  const setF = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  const setP = k => e => setPass(p => ({ ...p, [k]: e.target.value }));

  const saveProfile = async () => {
    setSaving(true);
    try {
      await API.put('/users/profile', form);
      toast.success('Profile updated!');
      setEditOpen(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally { setSaving(false); }
  };

  const changePassword = async () => {
    if (pass.newPass !== pass.confirm) return toast.error("Passwords don't match");
    if (pass.newPass.length < 6) return toast.error('Min 6 characters required');
    setChangingPass(true);
    try {
      await API.put('/users/change-password', { currentPassword: pass.current, newPassword: pass.newPass });
      toast.success('Password changed!');
      setPassOpen(false);
      setPass({ current: '', newPass: '', confirm: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally { setChangingPass(false); }
  };

  if (!user) return <div style={{ padding: 60, textAlign: 'center', color: 'var(--text-tertiary)' }}>Loading...</div>;

  const initials = `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`.toUpperCase() || '?';
  const maskedAcct = user.accountNumber ? `•••• •••• ${String(user.accountNumber).slice(-4)}` : '—';

  // ── SHARED MODAL INPUT STYLE ──
  const inp = {
    width: '100%', padding: '10px 13px',
    border: '1.5px solid #e2e8f0', borderRadius: 10,
    fontSize: 14, color: '#0f172a', outline: 'none',
    fontFamily: 'inherit', background: '#f8fafc', transition: 'all .15s',
  };
  const focus = e => { e.target.style.borderColor = '#2563eb'; e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.1)'; e.target.style.background = '#fff'; };
  const blur  = e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.boxShadow = 'none'; e.target.style.background = '#f8fafc'; };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@700;800;900&family=Inter:wght@400;500;600;700&display=swap');
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes slideUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        .prof-modal-overlay{position:fixed;inset:0;z-index:600;background:rgba(0,0,0,0.5);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:20px;animation:fadeIn .18s ease}
        .prof-modal-box{background:#fff;border-radius:20px;width:100%;max-width:820px;max-height:92vh;overflow:hidden;display:grid;grid-template-columns:1fr 1.2fr;animation:slideUp .25s cubic-bezier(.34,1.56,.64,1)}
        .prof-right{padding:32px 36px;overflow-y:auto;max-height:92vh;}
        .prof-modal-box.narrow{max-width:480px;grid-template-columns:1fr}
        .prof-left{background:#07070e;display:flex;flex-direction:column;padding:36px;position:relative;overflow:hidden}
        .prof-left-orb1{position:absolute;top:5%;left:0%;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(37,99,235,0.25),transparent 70%);filter:blur(50px);pointer-events:none}
        .prof-left-orb2{position:absolute;bottom:5%;right:-10%;width:250px;height:250px;border-radius:50%;background:radial-gradient(circle,rgba(124,58,237,0.18),transparent 70%);filter:blur(50px);pointer-events:none}
        .prof-left-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(59,130,246,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(59,130,246,0.04) 1px,transparent 1px);background-size:36px 36px;pointer-events:none}
        .prof-right{padding:32px 36px;overflow-y:auto}
        .prof-field-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
        @media(max-width:640px){.prof-modal-box{grid-template-columns:1fr}.prof-left{display:none}.prof-field-row{grid-template-columns:1fr}}
      `}</style>

      {/* ── MAIN PROFILE PAGE ── */}
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '32px 28px', fontFamily: "'Inter',sans-serif" }}>

        {/* Header card */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: '24px', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 20, boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'linear-gradient(135deg,#2563eb,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '1.1rem', color: 'white', flexShrink: 0, boxShadow: '0 4px 14px rgba(37,99,235,0.3)' }}>
            {initials}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 4 }}>
              <h1 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                {user.firstName} {user.lastName}
              </h1>
              {user.kycStatus === 'verified' && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11.5, fontWeight: 500, color: '#059669', background: 'rgba(5,150,105,0.08)', border: '1px solid rgba(5,150,105,0.2)', borderRadius: 99, padding: '2px 9px' }}>
                  <CheckCircle2 size={11} /> KYC Verified
                </span>
              )}
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>{user.email} · {user.role === 'admin' ? 'Administrator' : 'Customer'}</p>
          </div>
          <button onClick={() => setEditOpen(true)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '9px 16px', borderRadius: 10, background: 'var(--surface-sunken, #f1f5f9)', border: '1.5px solid var(--border)', color: 'var(--text-primary)', fontSize: 13, fontWeight: 500, cursor: 'pointer', transition: 'all .15s', flexShrink: 0 }}
            onMouseOver={e => { e.currentTarget.style.borderColor = '#2563eb'; e.currentTarget.style.color = '#2563eb'; }}
            onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-primary)'; }}>
            <Pencil size={14} /> Edit Profile
          </button>
        </div>

        {/* Account Overview */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: '22px 24px', marginBottom: 16, boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Building2 size={15} color="var(--brand, #2563eb)" />
            <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-tertiary)', letterSpacing: '.07em', textTransform: 'uppercase' }}>Account Overview</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 12 }}>
            {[
              { label: 'Account Number', value: showAcct ? (user.accountNumber || '—') : maskedAcct, mono: true, toggle: true },
              { label: 'IFSC Code', value: 'NEXA0004521', mono: true },
              { label: 'Branch', value: 'Jabalpur — Napier Town' },
              { label: 'Account Type', value: 'Premium Savings' },
            ].map(item => (
              <div key={item.label} style={{ background: 'var(--surface-sunken, #f8fafc)', border: '1px solid var(--border)', borderRadius: 10, padding: '14px 16px' }}>
                <p style={{ fontSize: 11, color: 'var(--text-tertiary)', fontWeight: 600, letterSpacing: '.05em', textTransform: 'uppercase', marginBottom: 6 }}>{item.label}</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <span style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--text-primary)', fontFamily: item.mono ? 'monospace' : 'inherit', letterSpacing: item.mono ? '.04em' : 'normal' }}>
                    {item.value}
                  </span>
                  {item.toggle && (
                    <button onClick={() => setShowAcct(v => !v)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-tertiary)', display: 'flex', padding: 2 }}>
                      {showAcct ? <EyeOff size={14} /> : <Eye size={14} />}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Personal Info + Security */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: '22px 24px', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <User size={15} color="var(--brand, #2563eb)" />
              <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-tertiary)', letterSpacing: '.07em', textTransform: 'uppercase' }}>Personal Info</span>
            </div>
            {[
              { icon: <Mail size={14} />, label: 'Email', value: user.email },
              { icon: <Phone size={14} />, label: 'Phone', value: user.phone || 'Not added' },
              { icon: <MapPin size={14} />, label: 'City', value: user.city || 'Not added' },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ color: 'var(--brand, #2563eb)', flexShrink: 0 }}>{item.icon}</div>
                <div>
                  <p style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 2 }}>{item.label}</p>
                  <p style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: '22px 24px', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <Shield size={15} color="var(--brand, #2563eb)" />
              <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-tertiary)', letterSpacing: '.07em', textTransform: 'uppercase' }}>Security</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
              <Lock size={14} color="var(--brand, #2563eb)" />
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 11, color: 'var(--text-tertiary)', marginBottom: 2 }}>Password</p>
                <p style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>Last changed recently</p>
              </div>
              <button onClick={() => setPassOpen(true)}
                style={{ fontSize: 12.5, color: '#2563eb', background: 'rgba(37,99,235,0.06)', border: '1px solid rgba(37,99,235,0.15)', borderRadius: 7, padding: '6px 12px', cursor: 'pointer', fontWeight: 500, transition: 'all .15s' }}
                onMouseOver={e => e.currentTarget.style.background = 'rgba(37,99,235,0.12)'}
                onMouseOut={e => e.currentTarget.style.background = 'rgba(37,99,235,0.06)'}>
                Change
              </button>
            </div>
            <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', background: 'rgba(5,150,105,0.05)', border: '1px solid rgba(5,150,105,0.15)', borderRadius: 9 }}>
              <CheckCircle2 size={14} color="#059669" />
              <span style={{ fontSize: 12, color: '#059669', fontWeight: 500 }}>DICGC insured up to ₹5,00,000</span>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          EDIT PROFILE MODAL — split layout
         ══════════════════════════════════════ */}
      {editOpen && (
        <div className="prof-modal-overlay" onClick={e => e.target === e.currentTarget && setEditOpen(false)}>
          <div className="prof-modal-box">

            {/* Left — dark brand panel */}
            <div className="prof-left">
              <div className="prof-left-orb1" /><div className="prof-left-orb2" /><div className="prof-left-grid" />

              {/* Logo */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 'auto', position: 'relative', zIndex: 1 }}>
                <div style={{ width: 34, height: 34, borderRadius: 9, background: 'linear-gradient(135deg,#2563eb,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🏦</div>
                <span style={{ color: 'white', fontWeight: 700, fontFamily: "'Sora',sans-serif", fontSize: '1rem' }}>NexaBank</span>
              </div>

              {/* Content */}
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(37,99,235,0.1)', border: '1px solid rgba(37,99,235,0.2)', borderRadius: 99, padding: '4px 12px', marginBottom: 20, width: 'fit-content' }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#34d399' }} />
                  <span style={{ fontSize: 11, fontWeight: 600, color: '#60a5fa', letterSpacing: '.06em', textTransform: 'uppercase' }}>Edit Profile</span>
                </div>
                <h2 style={{ fontFamily: "'Sora',sans-serif", fontSize: '1.7rem', fontWeight: 900, color: 'white', lineHeight: 1.1, letterSpacing: '-.025em', marginBottom: 12 }}>
                  Keep your<br />
                  <span style={{ background: 'linear-gradient(90deg,#60a5fa,#a78bfa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>info updated.</span>
                </h2>
                <p style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.45)', lineHeight: 1.7, marginBottom: 28 }}>
                  Your personal details are used for account verification and communication.
                </p>

                {/* Avatar preview */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, padding: '14px 16px', animation: 'float 5s ease-in-out infinite' }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg,#2563eb,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 15, color: 'white', flexShrink: 0 }}>{initials}</div>
                  <div>
                    <p style={{ fontSize: 13.5, fontWeight: 600, color: 'white', marginBottom: 2 }}>{form.firstName} {form.lastName}</p>
                    <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{form.email}</p>
                  </div>
                </div>
              </div>

              <p style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.2)', marginTop: 24, position: 'relative', zIndex: 1, borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 16 }}>
                🔒 256-bit SSL · Data encrypted
              </p>
            </div>

            {/* Right — form */}
            <div className="prof-right">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
                <div>
                  <h3 style={{ fontFamily: "'Sora',sans-serif", fontSize: '1.3rem', fontWeight: 800, color: '#0f172a', marginBottom: 3 }}>Edit Profile</h3>
                  <p style={{ fontSize: 13, color: '#64748b' }}>Update your personal information</p>
                </div>
                <button onClick={() => setEditOpen(false)}
                  style={{ width: 32, height: 32, borderRadius: '50%', background: '#f1f5f9', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#94a3b8', flexShrink: 0 }}>
                  <X size={15} />
                </button>
              </div>

              <div className="prof-field-row" style={{ marginBottom: 12 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12.5, fontWeight: 500, color: '#475569', marginBottom: 6 }}>First Name</label>
                  <input style={inp} value={form.firstName} onChange={setF('firstName')} placeholder="Arjun" onFocus={focus} onBlur={blur} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12.5, fontWeight: 500, color: '#475569', marginBottom: 6 }}>Last Name</label>
                  <input style={inp} value={form.lastName} onChange={setF('lastName')} placeholder="Sharma" onFocus={focus} onBlur={blur} />
                </div>
              </div>

              <div style={{ marginBottom: 12 }}>
                <label style={{ display: 'block', fontSize: 12.5, fontWeight: 500, color: '#475569', marginBottom: 6 }}>Email Address</label>
                <input type="email" style={inp} value={form.email} onChange={setF('email')} placeholder="arjun@example.com" onFocus={focus} onBlur={blur} />
              </div>

              <div style={{ marginBottom: 12 }}>
                <label style={{ display: 'block', fontSize: 12.5, fontWeight: 500, color: '#475569', marginBottom: 6 }}>Phone Number</label>
                <input type="tel" style={inp} value={form.phone} onChange={setF('phone')} placeholder="+91 98765 43210" onFocus={focus} onBlur={blur} />
              </div>

              <div style={{ marginBottom: 12 }}>
                <label style={{ display: 'block', fontSize: 12.5, fontWeight: 500, color: '#475569', marginBottom: 6 }}>Street Address</label>
                <input style={inp} value={form.street} onChange={setF('street')} placeholder="123, MG Road" onFocus={focus} onBlur={blur} />
              </div>

              <div className="prof-field-row" style={{ marginBottom: 20 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 12.5, fontWeight: 500, color: '#475569', marginBottom: 6 }}>City</label>
                  <input style={inp} value={form.city} onChange={setF('city')} placeholder="Jabalpur" onFocus={focus} onBlur={blur} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: 12.5, fontWeight: 500, color: '#475569', marginBottom: 6 }}>Pincode</label>
                  <input style={inp} value={form.pincode} onChange={setF('pincode')} placeholder="482001" onFocus={focus} onBlur={blur} />
                </div>
              </div>

              <button onClick={saveProfile} disabled={saving}
                style={{ width: '100%', padding: '12px', borderRadius: 10, background: saving ? '#93c5fd' : '#0f172a', color: 'white', border: 'none', fontSize: 14.5, fontWeight: 600, cursor: saving ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: 'inherit', transition: 'all .2s' }}
                onMouseOver={e => { if (!saving) e.currentTarget.style.background = '#1e293b'; }}
                onMouseOut={e => { if (!saving) e.currentTarget.style.background = '#0f172a'; }}>
                {saving
                  ? <><div style={{ width: 15, height: 15, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 1s linear infinite' }} /> Saving…</>
                  : <><Save size={15} /> Save Changes</>
                }
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════
          CHANGE PASSWORD MODAL
         ══════════════════════════════════════ */}
      {passOpen && (
        <div className="prof-modal-overlay" onClick={e => e.target === e.currentTarget && setPassOpen(false)}>
          <div className="prof-modal-box narrow">
            <div className="prof-right" style={{ padding: '36px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 28 }}>
                <div>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: 'linear-gradient(135deg,#2563eb,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14, boxShadow: '0 4px 14px rgba(37,99,235,0.3)' }}>
                    <Lock size={20} color="white" />
                  </div>
                  <h3 style={{ fontFamily: "'Sora',sans-serif", fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', marginBottom: 4 }}>Change Password</h3>
                  <p style={{ fontSize: 13, color: '#64748b' }}>Choose a strong, unique password</p>
                </div>
                <button onClick={() => setPassOpen(false)}
                  style={{ width: 32, height: 32, borderRadius: '50%', background: '#f1f5f9', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#94a3b8', flexShrink: 0 }}>
                  <X size={15} />
                </button>
              </div>

              {[
                { key: 'current', label: 'Current Password', placeholder: 'Enter current password' },
                { key: 'newPass', label: 'New Password',     placeholder: 'Min 6 characters' },
                { key: 'confirm', label: 'Confirm Password', placeholder: 'Repeat new password' },
              ].map(field => (
                <div key={field.key} style={{ marginBottom: 14 }}>
                  <label style={{ display: 'block', fontSize: 12.5, fontWeight: 500, color: '#475569', marginBottom: 6 }}>{field.label}</label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type={showPass[field.key] ? 'text' : 'password'}
                      placeholder={field.placeholder}
                      value={pass[field.key]}
                      onChange={setP(field.key)}
                      style={{ ...inp, paddingRight: 40 }}
                      onFocus={focus} onBlur={blur}
                    />
                    <button type="button" onClick={() => setShowPass(s => ({ ...s, [field.key]: !s[field.key] }))}
                      style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', display: 'flex' }}>
                      {showPass[field.key] ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>
              ))}

              {/* Password strength tip */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', background: 'rgba(37,99,235,0.04)', border: '1px solid rgba(37,99,235,0.12)', borderRadius: 9, marginBottom: 20 }}>
                <Shield size={13} color="#2563eb" />
                <span style={{ fontSize: 12, color: '#2563eb' }}>Use uppercase, numbers & symbols for a stronger password</span>
              </div>

              <button onClick={changePassword} disabled={changingPass}
                style={{ width: '100%', padding: '12px', borderRadius: 10, background: changingPass ? '#93c5fd' : '#0f172a', color: 'white', border: 'none', fontSize: 14.5, fontWeight: 600, cursor: changingPass ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: 'inherit', transition: 'all .2s' }}
                onMouseOver={e => { if (!changingPass) e.currentTarget.style.background = '#1e293b'; }}
                onMouseOut={e => { if (!changingPass) e.currentTarget.style.background = '#0f172a'; }}>
                {changingPass
                  ? <><div style={{ width: 15, height: 15, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 1s linear infinite' }} /> Updating…</>
                  : <><ArrowRight size={15} /> Update Password</>
                }
              </button>

              <p style={{ textAlign: 'center', fontSize: 11.5, color: '#94a3b8', marginTop: 18 }}>
                You'll be logged out after changing your password
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Profile;