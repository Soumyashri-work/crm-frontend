import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import TicketTable from '../../components/TicketTable';
import Filters from '../../components/Filters';
import { ticketService } from '../../services/ticketService';

export default function AdminTickets() {
  const [tickets, setTickets] = useState(null);
  const [filters, setFilters] = useState({});
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState({ field: 'updated', dir: 'desc' });
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const PER_PAGE = 10;

  useEffect(() => {
    const params = {
      ...filters,
      search: search || undefined,
      sort: sort.dir === 'desc' ? `-${sort.field}` : sort.field,
      page,
      limit: PER_PAGE,
    };
    ticketService.getAll(params)
      .then(r => {
        setTickets(r.data?.items || r.data || []);
        setTotal(r.data?.total || 0);
      })
      .catch(() => {});
  }, [filters, search, sort, page]);

  const handleSort = (field) => {
    setSort(s => ({ field, dir: s.field === field && s.dir === 'asc' ? 'desc' : 'asc' }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Breadcrumb */}
      <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
        <a href="/admin/dashboard" style={{ color: 'var(--text-muted)' }}>Dashboard</a>
        <span style={{ margin: '0 6px' }}>›</span>
        <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Tickets</span>
      </div>

      {/* Search + Filters card */}
      <div className="card" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            className="form-input"
            style={{ width: '100%', paddingLeft: 36 }}
            placeholder="Search by ticket title or CRM ticket ID..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
          />
        </div>
        <Filters filters={filters} onChange={f => { setFilters(f); setPage(1); }} />
      </div>

      <TicketTable
        tickets={tickets}
        onSort={handleSort}
        sortField={sort.field}
        sortDir={sort.dir}
      />

      {/* Pagination */}
      {total > PER_PAGE && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 4px' }}>
          <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            Showing {(page - 1) * PER_PAGE + 1} to {Math.min(page * PER_PAGE, total)} of {total} tickets
          </span>
          <div style={{ display: 'flex', gap: 6 }}>
            {Array.from({ length: Math.ceil(total / PER_PAGE) }, (_, i) => i + 1).slice(0, 7).map(p => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className="btn"
                style={{
                  padding: '6px 12px', fontSize: 13,
                  background: p === page ? 'var(--primary)' : 'var(--surface)',
                  color: p === page ? 'white' : 'var(--text-secondary)',
                  border: `1px solid ${p === page ? 'var(--primary)' : 'var(--border)'}`,
                }}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
