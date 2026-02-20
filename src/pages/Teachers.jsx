import Badge from '../components/Badge'
import { teachers } from '../data/mockData'

export default function Teachers() {
  return (
    <div className="fade-up">
      <div className="card">
        <div className="card-header">
          <div className="card-title">Corps Enseignant ({teachers.length})</div>
          <button className="btn btn-primary">+ Ajouter un enseignant</button>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Enseignant</th><th>Matière</th><th>Contact</th>
                <th>Heures / sem.</th><th>Classes</th><th>Statut</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map(t => (
                <tr key={t.id}>
                  <td>
                    <div className="flex-cell">
                      <div className="avatar" style={{ background: 'rgba(79,142,247,0.15)', color: 'var(--accent2)' }}>
                        {t.name.split(' ').pop().slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600 }}>{t.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--muted)' }}>{t.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span style={{
                      background: 'var(--accent-bg)', color: 'var(--accent)',
                      padding: '3px 10px', borderRadius: 6, fontSize: 12, fontWeight: 600,
                    }}>{t.subject}</span>
                  </td>
                  <td style={{ color: 'var(--muted)', fontSize: 12 }}>{t.phone}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="progress-bar" style={{ width: 60 }}>
                        <div className="progress-fill" style={{ width: `${(t.hours/32)*100}%`, background: 'var(--accent2)' }} />
                      </div>
                      <span style={{ fontWeight: 600 }}>{t.hours}h</span>
                    </div>
                  </td>
                  <td>
                    <span style={{ fontWeight: 700 }}>{t.classes}</span>
                    <span style={{ color: 'var(--muted)', fontSize: 12 }}> classes</span>
                  </td>
                  <td><Badge type="success">Actif</Badge></td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-ghost btn-sm">📋 Fiche</button>
                      <button className="btn btn-ghost btn-sm">✏️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
