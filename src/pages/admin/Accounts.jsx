import { useState, useEffect } from 'react';
import { Eye, Edit2, Trash2, Search } from 'lucide-react';
import { accountService } from '../../services/accountService';
import { crmBadgeClass, formatDate, getInitials } from '../../utils/helpers';

const SAMPLE = [
  { id: 1, name: 'Global Industries Inc',    email: 'support@globalindustries.com', phone: '+1 (555) 345-6789', crm: 'EspoCRM', tickets: 45, updated: '2025-01-15' },
  { id: 2, name: 'Digital Dynamics',         email: 'info@digitaldynamics.com',     phone: '+1 (555) 456-7890', crm: 'Zammad',  tickets: 12, updated: '2026-02-01' },
  { id: 3, name: 'Innovation Labs',          email: 'contact@innovationlabs.com',   phone: '+1 (555) 567-8901', crm: 'EspoCRM', tickets: 31, updated: '2025-10-05' },
  { id: 4, name: 'CloudTech Systems',        email: 'admin@cloudtech.com',          phone: '+1 (555) 678-9012', crm: 'Zammad',  tickets: 8,  updated: '2026-01-25' },
  { id: 5, name: 'Enterprise Solutions Group', email: 'contact@esg.com',            phone: '+1 (555) 789-0123', crm: 'EspoCRM', tickets: 56, updated: '2025-09-12' },
  { id: 6, name: 'Nexus Technologies',       email: 'info@nexustech.io',            phone: '+1 (555) 890-1234', crm: 'Zammad',  tickets: 22, updated: '2026-02-10' },
  { id: 7, name: 'Acme Corporation',         email: 'hello@acme.com',               phone: '+1 (555) 901-2345', crm: 'EspoCRM', tickets: 19, updated: '2026-01-08' },
  { id: 8, name: 'TechBridge Inc',           email: 'info@techbridge.com',          phone: '+1 (555) 012-3456', crm: 'Zammad',  tickets: 7,  updated: '2025-12-20' },
];

export default function Accounts() {
  const [accounts, setAccounts] = useState(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    accountService.getAll({ search: search || undefined, page })
      .then(r => setAccounts(r.data?.items || r.data))
      .catch(() => setAccounts(SAMPLE));
  }, [search, page]);

  const data = accounts || SAMPLE;
  const filtered = search ? data.filter(a => a.name.toLowerCase().includes(search.toLowerCase()) || a.email?.toLowerCase().includes(search.toLowerCase())) : data;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>
            <a href="/admin/dashboard" style={{ color: 'var(--text-muted)' }}>Dashboard</a> › <span style={{ color: 'var(--text-primary)' }}>Accounts</span>
          </div>
          <h2 style={{ fontSize: 20, fontWeight: 700 }}>Accounts</h2>
        </div>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        {/* Search bar */}
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ position: 'relative', maxWidth: 400 }}>
            <Search size={15} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input className="form-input" style={{ paddingLeft: 32, width: '100%' }} placeholder="Search accounts..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ACCOUNT</th>
                <th>EMAIL</th>
                <th>PHONE</th>
                <th>CRM</th>
                <th>TICKETS</th>
                <th>LAST UPDATED</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((a, i) => (
                <tr key={a.id} className="animate-in" style={{ animationDelay: `${i * 0.04}s` }}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 34, height: 34, borderRadius: 8, background: '#EFF6FF',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 12, fontWeight: 700, color: 'var(--primary)', flexShrink: 0,
                      }}>
                        {getInitials(a.name)}
                      </div>
                      <span style={{ fontWeight: 600 }}>{a.name}</span>
                    </div>
                  </td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: 13.5 }}>{a.email}</td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: 13.5 }}>{a.phone}</td>
                  <td><span className={crmBadgeClass(a.crm)}>{a.crm}</span></td>
                  <td><span style={{ fontWeight: 600 }}>{a.tickets}</span></td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{formatDate(a.updated)}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-ghost" style={{ padding: '5px 8px' }}><Eye size={15} /></button>
                      <button className="btn btn-ghost" style={{ padding: '5px 8px' }}><Edit2 size={15} /></button>
                      <button className="btn btn-ghost" style={{ padding: '5px 8px', color: 'var(--danger)' }}><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', fontSize: 13, color: 'var(--text-secondary)' }}>
          Showing 1 to {filtered.length} of {filtered.length} accounts
        </div>
      </div>
    </div>
  );
}
