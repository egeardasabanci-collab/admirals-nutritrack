import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, Copy, Dumbbell, LogOut, ShieldCheck } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'

export default function Navbar() {
  const { user, profile, signOut } = useAuth()
  const navigate = useNavigate()
  const [copiedUid, setCopiedUid] = useState(false)

  async function handleSignOut() {
    await signOut()
    navigate('/login')
  }

  async function handleCopyUid() {
    if (!user?.id) return
    await navigator.clipboard.writeText(user.id)
    setCopiedUid(true)
    setTimeout(() => setCopiedUid(false), 1800)
  }

  const isCoach = profile?.role === 'coach'

  return (
    <nav style={{
      background: '#fff',
      borderBottom: '1px solid var(--gray-100)',
      padding: '0 24px',
      minHeight: '60px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 16,
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: 'var(--shadow-sm)',
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
        <img
          src="/amiral.jpg"
          alt="Admirals NutriTrack"
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            objectFit: 'cover',
            border: '1px solid var(--gray-100)',
            boxShadow: 'var(--shadow-sm)',
            flexShrink: 0,
          }}
        />
        <div style={{ minWidth: 0 }}>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 16,
            color: 'var(--gray-900)',
          }}>
            Admirals NutriTrack
          </div>
          <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: -2 }}>
            Beslenme Takibi
          </div>
        </div>
      </div>

      {/* Right side */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
        {/* Supabase UID */}
        {user?.id && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '6px 8px',
            border: '1px solid var(--gray-100)',
            borderRadius: 8,
            background: 'var(--gray-50)',
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <span style={{ fontSize: 10, color: 'var(--gray-400)', fontWeight: 600 }}>
                Supabase UID
              </span>
              <code style={{
                maxWidth: 170,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                fontSize: 11,
                color: 'var(--gray-700)',
              }}>
                {user.id}
              </code>
            </div>
            <button
              type="button"
              onClick={handleCopyUid}
              className="btn btn-secondary"
              style={{ padding: '5px 8px', fontSize: 12 }}
              title="UID kopyala"
            >
              {copiedUid ? <Check size={13} /> : <Copy size={13} />}
              {copiedUid ? 'Kopyalandı' : 'Kopyala'}
            </button>
          </div>
        )}

        {/* Role badge */}
        <div className={`badge ${isCoach ? 'badge-blue' : 'badge-green'}`}>
          {isCoach ? (
            <><ShieldCheck size={12} /> Antrenör</>
          ) : (
            <><Dumbbell size={12} /> Sporcu</>
          )}
        </div>

        {/* User info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            background: isCoach ? 'var(--blue-50)' : 'var(--green-100)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 14,
            fontWeight: 700,
            color: isCoach ? 'var(--blue-600)' : 'var(--green-700)',
          }}>
            {profile?.full_name?.[0]?.toUpperCase() ?? '?'}
          </div>
          <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--gray-700)' }}>
            {profile?.full_name}
          </span>
        </div>

        {/* Sign out */}
        <button
          onClick={handleSignOut}
          className="btn btn-ghost"
          style={{ padding: '6px 10px' }}
          title="Çıkış Yap"
        >
          <LogOut size={16} />
        </button>
      </div>
    </nav>
  )
}
