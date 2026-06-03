import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Dumbbell, Eye, EyeOff, Mail, ShieldCheck } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

export default function AuthPage() {
  const { signIn, signUp } = useAuth()
  const navigate = useNavigate()

  const [mode, setMode] = useState('login') // 'login' | 'register' | 'confirm'
  const [form, setForm] = useState({
    email: '',
    password: '',
    fullName: '',
    role: 'athlete',
  })
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function setField(key, val) {
    setForm(f => ({ ...f, [key]: val }))
    setError('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')

    if (mode === 'login') {
      const { error } = await signIn({ email: form.email, password: form.password })
      if (error) {
        setError('E-posta veya şifre hatalı.')
      } else {
        navigate('/')
      }
    } else {
      if (!form.fullName.trim()) {
        setError('Ad Soyad zorunludur.')
        setLoading(false)
        return
      }
      const { error } = await signUp({
        email: form.email,
        password: form.password,
        fullName: form.fullName,
        role: form.role,
      })
      if (error) {
        setError(error.message)
      } else {
        setError('')
        setMode('confirm')
      }
    }
    setLoading(false)
  }

  if (mode === 'confirm') {
    return (
      <div style={wrapperStyle}>
        <div className="card" style={{ maxWidth: 420, width: '100%', padding: 40, textAlign: 'center' }}>
          <div style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            background: 'var(--green-50)',
            color: 'var(--green-600)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
          }}>
            <Mail size={28} />
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 22, marginBottom: 8 }}>
            E-postanı Onayla
          </h2>
          <p style={{ color: 'var(--gray-500)', fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>
            <strong>{form.email}</strong> adresine bir onay e-postası gönderildi.
            E-postayı onayladıktan sonra giriş yapabilirsin.
          </p>
          <button className="btn btn-primary" onClick={() => setMode('login')} style={{ width: '100%', justifyContent: 'center' }}>
            Giriş Ekranına Dön
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={wrapperStyle}>
      {/* Logo */}
      <div style={{ textAlign: 'center', marginBottom: 32 }}>
        <img
          src="/amiral.jpg"
          alt="Admirals NutriTrack"
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            objectFit: 'cover',
            border: '1px solid var(--gray-100)',
            boxShadow: 'var(--shadow-md)',
            margin: '0 auto 12px',
          }}
        />
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: 26,
          color: 'var(--gray-900)',
        }}>
          Admirals NutriTrack
        </h1>
        <p style={{ color: 'var(--gray-500)', fontSize: 14, marginTop: 4 }}>
          Sporcu Beslenme Takip Sistemi
        </p>
      </div>

      <div className="card" style={{ maxWidth: 420, width: '100%', padding: 32 }}>
        {/* Tab switcher */}
        <div style={{
          display: 'flex',
          background: 'var(--gray-100)',
          borderRadius: 10,
          padding: 3,
          marginBottom: 24,
        }}>
          {[
            { key: 'login', label: 'Giriş Yap' },
            { key: 'register', label: 'Kayıt Ol' },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => { setMode(tab.key); setError('') }}
              style={{
                flex: 1,
                padding: '8px',
                border: 'none',
                borderRadius: 8,
                cursor: 'pointer',
                fontSize: 14,
                fontWeight: 600,
                fontFamily: 'var(--font-body)',
                background: mode === tab.key ? '#fff' : 'transparent',
                color: mode === tab.key ? 'var(--gray-900)' : 'var(--gray-500)',
                boxShadow: mode === tab.key ? 'var(--shadow-sm)' : 'none',
                transition: 'all 0.15s',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Full name (only register) */}
          {mode === 'register' && (
            <div>
              <label className="label">Ad Soyad</label>
              <input
                className="input"
                type="text"
                placeholder="Adın ve soyadın"
                value={form.fullName}
                onChange={e => setField('fullName', e.target.value)}
                required
              />
            </div>
          )}

          {/* Email */}
          <div>
            <label className="label">E-posta</label>
            <input
              className="input"
              type="email"
              placeholder="ornek@email.com"
              value={form.email}
              onChange={e => setField('email', e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="label">Şifre</label>
            <div style={{ position: 'relative' }}>
              <input
                className="input"
                type={showPw ? 'text' : 'password'}
                placeholder="********"
                value={form.password}
                onChange={e => setField('password', e.target.value)}
                required
                style={{ paddingRight: 44 }}
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                style={{
                  position: 'absolute',
                  right: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--gray-400)',
                  display: 'flex',
                  padding: 0,
                }}
              >
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Role selector (only register) */}
          {mode === 'register' && (
            <div>
              <label className="label">Rolünüz</label>
              <div style={{ display: 'flex', gap: 10 }}>
                {[
                  { key: 'athlete', label: 'Sporcu', icon: Dumbbell },
                  { key: 'coach', label: 'Antrenör', icon: ShieldCheck },
                ].map(r => {
                  const Icon = r.icon
                  const active = form.role === r.key
                  return (
                    <button
                      key={r.key}
                      type="button"
                      onClick={() => setField('role', r.key)}
                      style={{
                        flex: 1,
                        padding: '12px',
                        border: `2px solid ${active ? 'var(--green-500)' : 'var(--gray-200)'}`,
                        borderRadius: 10,
                        background: active ? 'var(--green-50)' : '#fff',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 6,
                        transition: 'all 0.15s',
                      }}
                    >
                      <Icon size={20} color={active ? 'var(--green-600)' : 'var(--gray-400)'} />
                      <span style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: active ? 'var(--green-700)' : 'var(--gray-500)',
                        fontFamily: 'var(--font-body)',
                      }}>
                        {r.label}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div style={{
              padding: '10px 14px',
              background: 'var(--red-50)',
              border: '1px solid #fca5a5',
              borderRadius: 8,
              fontSize: 13,
              color: 'var(--red-500)',
            }}>
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ width: '100%', justifyContent: 'center', padding: '12px', fontSize: 15 }}
          >
            {loading ? <span className="spinner" /> : null}
            {loading
              ? 'Lütfen bekleyin...'
              : mode === 'login' ? 'Giriş Yap' : 'Hesap Oluştur'
            }
          </button>
        </form>
      </div>
    </div>
  )
}

const wrapperStyle = {
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '24px 16px',
  background: 'linear-gradient(135deg, var(--green-50) 0%, var(--gray-50) 60%)',
}
