import { useState, useEffect } from 'react';
import { Eye, Edit2, UserX } from 'lucide-react';
import { userService } from '../../services/userService';
import { crmBadgeClass, getInitials, getAvatarColor } from '../../utils/helpers';

const SAMPLE = [
  { id: 1, name: 'Alex Brown',      email: 'alex.brown@company.com',     role: 'Agent', status: 'Active',   tickets: 18, crm: 'EspoCRM' },
  { id: 2, name: 'John Anderson',   email: 'john.anderson@company.com',  role: 'Admin', status: 'Active',   tickets: 0,  crm: 'EspoCRM' },
  { id: 3, name: 'Jessica Williams',email: 'jessica.williams@company.com',role: 'Agent', status: 'Active',   tickets: 10, crm: 'Zammad'  },
  { id: 4, name: 'Robert Taylor',   email: 'robert.taylor@company.com',  role: 'Agent', status: 'Inactive', tickets: 0,  crm: 'EspoCRM' },
  { id: 5, name: 'Emma Davis',      email: 'emma.davis@company.com',     role: 'Admin', status: 'Active',   tickets: 0,  crm: 'Zammad'  },
  { id: 6, name: 'Daniel Martinez', email: 'daniel.martinez@company.com',role: 'Agent', status: 'Active',   tickets: 14, crm: 'EspoCRM' },
  { id: 7, name: 'Sarah Chen',      email: 'sarah.chen@company.com',     role: 'Agent', status: 'Active',   tickets: 22, crm: 'Zammad'  },
  { id: 8, name: 'Mike Johnson',    email: 'mike.johnson@company.com',   role: 'Agent', status: 'Active',   tickets: 9,  crm: 'EspoCRM' },
];

export default function Users() {
  const [users, setUsers] = useState(null);

  useEffect(() => {
    userService.getAll()
      .then(r => setUsers(r.data?.items || r.data))
      .catch(() => setUsers(SAMPLE));
  }, []);

  const data = users || SAMPLE;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>
            <a href="/admin/dashboard" style={{ color: 'var(--text-muted)' }}>Dashboard</a> › <span style={{ color: 'var(--text-primary)' }}>Users</span>
          </div>
          <h2 style={{ fontSize: 20, fontWeight: 700 }}>Users</h2>
        </div>
        <button className="btn btn-primary">+ Add User</button>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>USER</th>
                <th>EMAIL</th>
                <th>ROLE</th>
                <th>STATUS</th>
                <th>TICKETS</th>
                <th>CRM</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {data.map((u, i) => (
                <tr key={u.id} className="animate-in" style={{ animationDelay: `${i * 0.04}s` }}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 34, height: 34, borderRadius: '50%', flexShrink: 0,
                        background: getAvatarColor(u.name), display: 'flex',
                        alignItems: 'center', justifyContent: 'center',
                        fontSize: 12, fontWeight: 700, color: 'white',
                      }}>
                        {getInitials(u.name)}
                      </div>
                      <span style={{ fontWeight: 600 }}>{u.name}</span>
                    </div>
                  </td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: 13.5 }}>{u.email}</td>
                  <td>
                    <span className={`badge ${u.role === 'Admin' ? 'badge-admin' : 'badge-agent'}`}>{u.role}</span>
                  </td>
                  <td>
                    <span className={`badge ${u.status === 'Active' ? 'badge-active' : 'badge-inactive'}`}>{u.status}</span>
                  </td>
                  <td style={{ fontWeight: 600 }}>{u.tickets}</td>
                  <td><span className={crmBadgeClass(u.crm)}>{u.crm}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-ghost" style={{ padding: '5px 8px' }}><Eye size={15} /></button>
                      <button className="btn btn-ghost" style={{ padding: '5px 8px' }}><Edit2 size={15} /></button>
                      <button className="btn btn-ghost" style={{ padding: '5px 8px', color: 'var(--danger)' }}><UserX size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', fontSize: 13, color: 'var(--text-secondary)' }}>
          Showing 1 to {data.length} of {data.length} users
        </div>
      </div>
    </div>
  );
}
