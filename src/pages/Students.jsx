import { useState } from 'react'
import Badge, { statusBadge } from '../components/Badge'
import { students } from '../data/mockData'

export default function Students() {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = students
    .filter(s => filter === 'all' || s.status === filter)
    .filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.class.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="fade-up">
      {/* Stats row */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-label">Total Élèves</div>
          <div className="stat-value">{students.length}</div>
          <div className="stat-delta up">↑ +2 ce mois</div>
          <div className="stat-icon">🎓</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Présents aujourd'hui</div>
          <div className="stat-value">{students.filter(s=>s.status==='présent').length}</div>
          <div className="stat-delta up">↑ 75% taux</div>
          <div className="stat-icon">✓</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Absents / Retards</div>
          <div className="stat-value">{students.filter(s=>s.status!=='présent').length}</div>
          <div className="stat-delta down">↓ 25%</div>
          <div className="stat-icon">⚠</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">Liste des Élèves</div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <input
              type="text"
              placeholder="🔍 Rechercher..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{
                background: 'var(--surface2)', border: '1px solid var(--border)',
                borderRadius: 8, padding: '6px 12px', fontSize: 13,
                color: 'var(--text)', outline: 'none', width: 180,
                transition: 'border-color 0.18s',
                fontFamily: 'DM Sans, sans-serif',
              }}
            />
            <div className="tabs">
              {[['all','Tous'],['présent','Présents'],['absent','Absents'],['retard','Retards']].map(([v,l]) => (
                <button key={v} className={`tab ${filter===v?'active':''}`} onClick={()=>setFilter(v)}>{l}</button>
              ))}
            </div>
            <button className="btn btn-primary">+ Inscrire</button>
          </div>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Élève</th><th>Classe</th><th>Statut</th>
                <th>Moyenne</th><th>Inscrit le</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id}>
                  <td>
                    <div className="flex-cell">
                      <div className="avatar" style={{ background: s.color+'22', color: s.color }}>
                        {s.name.split(' ').map(w=>w[0]).join('')}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600 }}>{s.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--muted)' }}>ID #{String(s.id).padStart(4,'0')}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ color: 'var(--muted)' }}>{s.class}</td>
                  <td><Badge type={statusBadge(s.status)}>{s.status}</Badge></td>
                  <td>
                    <span style={{
                      fontWeight: 700,
                      color: s.avg >= 16 ? 'var(--accent3)' : s.avg >= 12 ? 'var(--accent)' : 'var(--danger)'
                    }}>{s.avg} / 20</span>
                  </td>
                  <td style={{ color: 'var(--muted)', fontSize: 12 }}>{s.enrolled}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-ghost btn-sm">📄 Dossier</button>
                      <button className="btn btn-ghost btn-sm">✏️ Éditer</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: 40, color: 'var(--muted)' }}>
                    Aucun élève trouvé
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
