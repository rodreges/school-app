import TransportMap from '../components/TransportMap'
import Badge, { statusBadge } from '../components/Badge'
import { buses } from '../data/mockData'

export default function Transport() {
  return (
    <div className="fade-up">
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-label">Bus en service</div>
          <div className="stat-value">3</div>
          <div className="stat-delta up">↑ Tous actifs</div>
          <div className="stat-icon">🚌</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Élèves transportés</div>
          <div className="stat-value">84</div>
          <div className="stat-delta up">↑ aujourd'hui</div>
          <div className="stat-icon">🎓</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Incidents ce mois</div>
          <div className="stat-value">2</div>
          <div className="stat-delta down">↓ Retards signalés</div>
          <div className="stat-icon">⚠</div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <div className="card-title">🚌 Suivi GPS en Temps Réel</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--accent3)' }}>
            <span className="live-dot" />Données live
          </div>
        </div>
        <div className="card-body">
          <TransportMap />
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">Détail des Véhicules</div>
          <button className="btn btn-primary">+ Ajouter un véhicule</button>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="table">
            <thead>
              <tr><th>Bus</th><th>Route</th><th>Chauffeur</th><th>Élèves</th><th>ETA</th><th>Statut</th></tr>
            </thead>
            <tbody>
              {buses.map(b => (
                <tr key={b.id}>
                  <td style={{ fontWeight: 700 }}>🚌 {b.id}</td>
                  <td>{b.route}</td>
                  <td style={{ color: 'var(--muted)' }}>{b.driver}</td>
                  <td>{b.students} élèves</td>
                  <td style={{ fontWeight: 700 }}>{b.eta}</td>
                  <td><Badge type={statusBadge(b.status)}>{b.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
