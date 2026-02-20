import { classes } from '../data/mockData'

export default function Classes() {
  return (
    <div className="fade-up">
      <div className="card">
        <div className="card-header">
          <div className="card-title">Classes & Niveaux</div>
          <button className="btn btn-primary">+ Créer une classe</button>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="table">
            <thead>
              <tr><th>Classe</th><th>Niveau</th><th>Enseignant référent</th><th>Élèves</th><th>Occupation</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {classes.map(c => {
                const pct = Math.round((c.students / c.capacity) * 100)
                const color = pct >= 95 ? 'var(--danger)' : pct >= 80 ? 'var(--accent)' : 'var(--accent3)'
                return (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 700 }}>{c.name}</td>
                    <td>
                      <span style={{
                        background: 'var(--accent-bg)', color: 'var(--accent)',
                        padding: '3px 10px', borderRadius: 6, fontSize: 12, fontWeight: 600,
                      }}>{c.level}</span>
                    </td>
                    <td>{c.teacher}</td>
                    <td>{c.students} / {c.capacity}</td>
                    <td style={{ width: 160 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div className="progress-bar" style={{ flex: 1 }}>
                          <div className="progress-fill" style={{ width: `${pct}%`, background: color }} />
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 700, color }}>{pct}%</span>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn btn-ghost btn-sm">📅 Emploi du temps</button>
                        <button className="btn btn-ghost btn-sm">✏️</button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
