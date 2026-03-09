import { ChevronDown } from 'lucide-react';

function FilterSelect({ label, options, value, onChange }) {
  return (
    <div style={{ position: 'relative' }}>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{
          appearance: 'none',
          padding: '8px 32px 8px 12px',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-sm)',
          background: 'var(--surface)',
          fontSize: 13.5,
          color: 'var(--text-primary)',
          cursor: 'pointer',
          outline: 'none',
          fontFamily: 'inherit',
          fontWeight: 500,
          minWidth: 130,
        }}
      >
        <option value="">{label}</option>
        {options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <ChevronDown size={14} style={{
        position: 'absolute', right: 10, top: '50%',
        transform: 'translateY(-50%)', pointerEvents: 'none',
        color: 'var(--text-muted)',
      }} />
    </div>
  );
}

export default function Filters({ filters, onChange, extraFilters = [] }) {
  const statusOpts = [
    { value: 'open', label: 'Open' },
    { value: 'closed', label: 'Closed' },
    { value: 'pending', label: 'Pending' },
    { value: 'in_progress', label: 'In Progress' },
  ];
  const priorityOpts = [
    { value: 'urgent', label: 'Urgent' },
    { value: 'high', label: 'High' },
    { value: 'medium', label: 'Medium' },
    { value: 'low', label: 'Low' },
  ];
  const categoryOpts = [
    { value: 'bug', label: 'Bug' },
    { value: 'feature_request', label: 'Feature Request' },
    { value: 'support', label: 'Support' },
    { value: 'billing', label: 'Billing' },
  ];
  const crmOpts = [
    { value: 'espocrm', label: 'EspoCRM' },
    { value: 'zammad', label: 'Zammad' },
  ];

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
      <FilterSelect
        label="All Status"
        options={statusOpts}
        value={filters.status || ''}
        onChange={v => onChange({ ...filters, status: v })}
      />
      <FilterSelect
        label="All Priorities"
        options={priorityOpts}
        value={filters.priority || ''}
        onChange={v => onChange({ ...filters, priority: v })}
      />
      <FilterSelect
        label="All Categories"
        options={categoryOpts}
        value={filters.category || ''}
        onChange={v => onChange({ ...filters, category: v })}
      />
      <FilterSelect
        label="All CRM Sources"
        options={crmOpts}
        value={filters.crm || ''}
        onChange={v => onChange({ ...filters, crm: v })}
      />
      {extraFilters.map(f => (
        <FilterSelect key={f.key} label={f.label} options={f.options} value={filters[f.key] || ''} onChange={v => onChange({ ...filters, [f.key]: v })} />
      ))}
    </div>
  );
}
