import { useState, useEffect } from 'react';
import { Eye, Search } from 'lucide-react';
import { customerService } from '../../services/customerService';
import { crmBadgeClass, getInitials, getAvatarColor } from '../../utils/helpers';

const SAMPLE = [
  { id: 1,  name: 'David Lee',      email: 'david.lee@globalindustries.com',  phone: '+1 (555) 333-4444', account: 'Global Industries Inc',    crm: 'EspoCRM', tickets: 12 },
  { id: 2,  name: 'Alex Brown',     email: 'alex.brown@digitaldynamics.com',  phone: '+1 (555) 444-5555', account: 'Digital Dynamics',         crm: 'Zammad',  tickets: 3  },
  { id: 3,  name: 'Sarah Kim',      email: 'sarah.kim@innovationlabs.com',    phone: '+1 (555) 555-6666', account: 'Innovation Labs',          crm: 'EspoCRM', tickets: 10 },
  { id: 4,  name: 'Michael Chen',   email: 'michael.chen@cloudtech.com',      phone: '+1 (555) 666-7777', account: 'CloudTech Systems',        crm: 'Zammad',  tickets: 2  },
  { id: 5,  name: 'Lisa Anderson',  email: 'lisa.a@esg.com',                  phone: '+1 (555) 777-8888', account: 'Enterprise Solutions Group', crm: 'EspoCRM', tickets: 15 },
  { id: 6,  name: 'Tom Wilson',     email: 'tom.w@acmecorp.com',              phone: '+1 (555) 888-9999', account: 'Acme Corporation',         crm: 'EspoCRM', tickets: 6  },
  { id: 7,  name: 'Rachel Green',   email: 'rachel.green@nexustech.io',       phone: '+1 (555) 999-0000', account: 'Nexus Technologies',       crm: 'Zammad',  tickets: 7  },
  { id: 8,  name: 'Carlos Martinez',email: 'carlos.m@globalindustries.com',   phone: '+1 (555) 000-1111', account: 'Global Industries Inc',    crm: 'EspoCRM', tickets: 9  },
  { id: 9,  name: 'Emma Johnson',   email: 'emma.j@techbridge.com',           phone: '+1 (555) 111-2222', account: 'TechBridge Inc',           crm: 'Zammad',  tickets: 4  },
  { id: 10, name: 'James Wilson',   email: 'james.w@innovationlabs.com',      phone: '+1 (555) 222-3333', account: 'Innovation Labs',          crm: 'EspoCRM', tickets: 8  },
];

export default function Customers() {
  const [customers, setCustomers] = useState(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const PER_PAGE = 10;

  useEffect(() => {
    customerService.getAll({ search: search || undefined, page, limit: PER_PAGE })
      .then(r => setCustomers(r.data?.items || r.data))
      .catch(() => setCustomers(SAMPLE));
  }, [search, page]);

  const data = customers || SAMPLE;
  const filtered = search
    ? data.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.email?.toLowerCase().includes(search.toLowerCase()))
    : data;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>
          <a href="/admin/dashboard" style={{ color: 'var(--text-muted)' }}>Dashboard</a> › <span style={{ color: 'var(--text-primary)' }}>Customers</span>
        </div>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>Customers</h2>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ position: 'relative', maxWidth: 400 }}>
            <Search size={15} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input className="form-input" style={{ paddingLeft: 32, width: '100%' }} placeholder="Search customers..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>CUSTOMER</th>
                <th>EMAIL</th>
                <th>PHONE</th>
                <th>ACCOUNT</th>
                <th>CRM</th>
                <th>TICKETS</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => (
                <tr key={c.id} className="animate-in" style={{ animationDelay: `${i * 0.04}s` }}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 34, height: 34, borderRadius: '50%', flexShrink: 0,
                        background: getAvatarColor(c.name), display: 'flex',
                        alignItems: 'center', justifyContent: 'center',
                        fontSize: 12, fontWeight: 700, color: 'white',
                      }}>
                        {getInitials(c.name)}
                      </div>
                      <span style={{ fontWeight: 600 }}>{c.name}</span>
                    </div>
                  </td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: 13.5 }}>{c.email}</td>
                  <td style={{ color: 'var(--text-secondary)', fontSize: 13.5 }}>{c.phone}</td>
                  <td style={{ fontSize: 13.5 }}>{c.account}</td>
                  <td><span className={crmBadgeClass(c.crm)}>{c.crm}</span></td>
                  <td><span style={{ fontWeight: 600 }}>{c.tickets}</span></td>
                  <td>
                    <button className="btn btn-ghost" style={{ padding: '5px 8px' }}><Eye size={15} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Showing 1 to {filtered.length} of {filtered.length} customers</span>
          <div style={{ display: 'flex', gap: 6 }}>
            <button className="btn btn-outline" style={{ padding: '5px 14px', fontSize: 13 }} disabled>«</button>
            <button className="btn btn-primary" style={{ padding: '5px 12px', fontSize: 13 }}>1</button>
            <button className="btn btn-outline" style={{ padding: '5px 14px', fontSize: 13 }}>»</button>
          </div>
        </div>
      </div>
    </div>
  );
}
