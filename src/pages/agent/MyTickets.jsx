import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import TicketTable from '../../components/TicketTable';
import Filters from '../../components/Filters';
import { ticketService } from '../../services/ticketService';
import { useAuth } from '../../context/AuthContext';

export default function MyTickets() {
  const { user } = useAuth();
  const [tickets, setTickets] = useState(null);
  const [filters, setFilters] = useState({});
  const [search, setSearch] = useState('');

  useEffect(() => {
    ticketService.getAll({ ...filters, assignee: user?.name, search: search || undefined })
      .then(r => setTickets(r.data?.items || r.data))
      .catch(() => {});
  }, [filters, search]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 4 }}>
          Dashboard › <span style={{ color: 'var(--text-primary)' }}>My Tickets</span>
        </div>
        <h2 style={{ fontSize: 20, fontWeight: 700 }}>My Tickets</h2>
      </div>

      <div className="card" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input className="form-input" style={{ width: '100%', paddingLeft: 36 }} placeholder="Search tickets..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <Filters filters={filters} onChange={setFilters} />
      </div>

      <TicketTable tickets={tickets} isAgent />
    </div>
  );
}
