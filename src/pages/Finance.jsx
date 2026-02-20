import Badge, { statusBadge } from '../components/Badge'
import { payments } from '../data/mockData'

export default function Finance() {
  return (
    <div className="fade-up">
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-label">Recettes ce mois</div>
          <div className="stat-value" style={{ fontSize: 24, color: 'var(--accent3)' }}>124 800 DH</div>
          <div className="stat-delta up">↑ +8% vs dernier mois</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">En attente</div>
          <div className="stat-value" style={{ fontSize: 24, color: 'var(--accent)' }}>38 400 DH</div>
          <div className="stat-delta down">↓ 16 factures</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Taux de recouvrement</div>
          <div className="stat-value" style={{ fontSize: 24, color: 'var(--accent2)' }}>76%</div>
          <div className="stat-delta up">↑ +4% ce mois</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">Frais de Scolarité</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-ghost">📄 Exporter CSV</button>
            <button className="btn btn-primary">+ Enregistrer Paiement</button>
          </div>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <table className="table">
            <thead>
              <tr>
                <th>Élève</th><th>Classe</th><th>Montant</th>
                <th>Date</th><th>Statut</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600 }}>{p.student}</td>
                  <td style={{ color: 'var(--muted)' }}>{p.class}</td>
                  <td style={{ fontWeight: 700 }}>{p.amount}</td>
                  <td style={{ color: 'var(--muted)', fontSize: 12 }}>{p.date}</td>
                  <td><Badge type={statusBadge(p.status)}>{p.status}</Badge></td>
                  <td>
                    <button className="btn btn-ghost btn-sm">
                      {p.status === 'payé' ? '📄 Reçu' : '💳 Payer'}
                    </button>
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
