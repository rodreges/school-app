import { students, subjectGrades } from '../data/mockData'

export default function Grades() {
  return (
    <div className="fade-up">
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <div className="card-title">Moyennes par Matière — 3ème A</div>
          <button className="btn btn-primary">📄 Générer Bulletins</button>
        </div>
        <div className="card-body">
          {subjectGrades.map((s) => (
            <div key={s.subject} style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                <div>
                  <span style={{ fontWeight: 600 }}>{s.subject}</span>
                  <span style={{ fontSize: 11, color: 'var(--muted)', marginLeft: 8 }}>{s.teacher}</span>
                </div>
                <span style={{
                  fontWeight: 700,
                  color: s.avg >= 16 ? 'var(--accent3)' : s.avg >= 12 ? 'var(--accent)' : 'var(--danger)'
                }}>{s.avg} / 20</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{
                  width: `${(s.avg / 20) * 100}%`,
                  background: s.avg >= 16 ? 'var(--accent3)' : s.avg >= 12 ? 'var(--accent)' : 'var(--danger)'
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">Saisie Rapide des Notes</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <select style={{
              background: 'var(--surface2)', border: '1px solid var(--border)',
              borderRadius: 8, padding: '6px 12px', fontSize: 13,
              color: 'var(--text)', outline: 'none', fontFamily: 'DM Sans, sans-serif',
              cursor: 'pointer',
            }}>
              <option>Mathématiques</option>
              <option>Français</option>
              <option>Sciences</option>
            </select>
            <button className="btn btn-primary">💾 Sauvegarder</button>
          </div>
        </div>
        <div className="card-body">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
            {students.map(s => (
              <div key={s.id} className="surface-item" style={{ padding: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                  <div className="avatar" style={{ background: s.color+'22', color: s.color }}>
                    {s.name.split(' ').map(w=>w[0]).join('')}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{s.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }}>{s.class}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 12, color: 'var(--muted)' }}>Nouvelle note</span>
                  <input
                    type="number" min="0" max="20" defaultValue={s.avg}
                    style={{
                      width: 60, background: 'var(--surface)', border: '1px solid var(--border)',
                      borderRadius: 6, padding: '4px 8px', fontSize: 14, fontWeight: 700,
                      color: 'var(--accent)', textAlign: 'center', outline: 'none',
                      fontFamily: 'Playfair Display, serif',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
