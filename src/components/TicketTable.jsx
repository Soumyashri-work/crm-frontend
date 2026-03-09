import { useNavigate } from 'react-router-dom';
import { ArrowUpDown } from 'lucide-react';
import { statusBadgeClass, priorityBadgeClass, crmBadgeClass, formatDateTime, getInitials, getAvatarColor } from '../utils/helpers';

const SAMPLE = [
  { id: 11, crm_id: 'ESPO-1252', title: 'Server timeout errors',           status: 'Open',        priority: 'Urgent', category: 'Bug',             assignee: 'Alex Brown',   updated: new Date(Date.now()-3600000).toISOString(), crm: 'EspoCRM' },
  { id: 1,  crm_id: 'ESPO-1247', title: 'Login page not loading',          status: 'Open',        priority: 'Urgent', category: 'Bug',             assignee: 'Sarah Chen',   updated: new Date(Date.now()-7200000).toISOString(), crm: 'EspoCRM' },
  { id: 2,  crm_id: 'ZMD-3456',  title: 'Add dark mode support',           status: 'In Progress', priority: 'Medium', category: 'Feature Request', assignee: 'Mike Johnson', updated: new Date(Date.now()-10800000).toISOString(), crm: 'Zammad' },
  { id: 4,  crm_id: 'ZMD-3457',  title: 'Performance issue on dashboard',  status: 'In Progress', priority: 'High',   category: 'Bug',             assignee: 'Sarah Chen',   updated: new Date(Date.now()-14400000).toISOString(), crm: 'Zammad' },
  { id: 5,  crm_id: 'ESPO-1248', title: 'Email notifications not sending', status: 'Open',        priority: 'High',   category: 'Bug',             assignee: 'Alex Brown',   updated: new Date(Date.now()-18000000).toISOString(), crm: 'EspoCRM' },
  { id: 6,  crm_id: 'ZMD-3458',  title: 'Export CSV feature request',      status: 'Closed',      priority: 'Low',    category: 'Feature Request', assignee: 'Mike Johnson', updated: new Date(Date.now()-86400000).toISOString(), crm: 'Zammad' },
];

export default function TicketTable({ tickets, onSort, sortField, sortDir, isAgent }) {
  const navigate = useNavigate();
  const data = tickets || SAMPLE;

  const SortIcon = ({ field }) => (
    <ArrowUpDown size={13} style={{ opacity: sortField === field ? 1 : 0.4, marginLeft: 4 }} />
  );

  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>TICKET</th>
              <th style={{ cursor: 'pointer' }} onClick={() => onSort?.('status')}>
                STATUS <SortIcon field="status" />
              </th>
              <th style={{ cursor: 'pointer' }} onClick={() => onSort?.('priority')}>
                PRIORITY <SortIcon field="priority" />
              </th>
              <th>CATEGORY</th>
              {!isAgent && <th>ASSIGNEE</th>}
              <th style={{ cursor: 'pointer' }} onClick={() => onSort?.('updated')}>
                UPDATED <SortIcon field="updated" />
              </th>
              <th>CRM</th>
            </tr>
          </thead>
          <tbody>
            {data.map((ticket, i) => (
              <tr
                key={ticket.id}
                style={{ cursor: 'pointer', animationDelay: `${i * 0.04}s` }}
                className="animate-in"
                onClick={() => navigate(`/admin/tickets/${ticket.id}`)}
              >
                <td>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                      background: 'var(--primary-light)', display: 'flex',
                      alignItems: 'center', justifyContent: 'center',
                      fontSize: 11, fontWeight: 700, color: 'var(--primary)',
                    }}>
                      #{ticket.id}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{ticket.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{ticket.crm_id}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={statusBadgeClass(ticket.status)}>
                    {ticket.status}
                  </span>
                </td>
                <td>
                  <span className={priorityBadgeClass(ticket.priority)}>
                    {ticket.priority}
                  </span>
                </td>
                <td style={{ color: 'var(--text-secondary)', fontSize: 13.5 }}>{ticket.category}</td>
                {!isAgent && (
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{
                        width: 28, height: 28, borderRadius: '50%',
                        background: getAvatarColor(ticket.assignee),
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 11, fontWeight: 700, color: 'white', flexShrink: 0,
                      }}>
                        {getInitials(ticket.assignee)}
                      </div>
                      <span style={{ fontSize: 13.5 }}>{ticket.assignee}</span>
                    </div>
                  </td>
                )}
                <td style={{ color: 'var(--text-secondary)', fontSize: 13, whiteSpace: 'nowrap' }}>
                  {formatDateTime(ticket.updated)}
                </td>
                <td>
                  <span className={crmBadgeClass(ticket.crm)}>{ticket.crm}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
