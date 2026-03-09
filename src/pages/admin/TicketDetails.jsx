import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageCircle, Send } from 'lucide-react';
import { ticketService } from '../../services/ticketService';
import { statusBadgeClass, priorityBadgeClass, crmBadgeClass, formatDateTime, getInitials, getAvatarColor } from '../../utils/helpers';

const SAMPLE_TICKET = {
  id: 11, crm_id: 'ESPO-1252', title: 'Server timeout errors',
  status: 'Open', priority: 'Urgent', category: 'Bug',
  assignee: 'Alex Brown', crm: 'EspoCRM',
  updated: new Date(Date.now() - 3600000).toISOString(),
  created: new Date(Date.now() - 86400000).toISOString(),
  description: 'Users are experiencing server timeout errors when trying to load the dashboard. This started happening after the latest deployment. Needs immediate investigation.',
  comments: [
    { id: 1, author: 'Sarah Chen', text: 'I can reproduce this on production. The API calls are timing out after 30 seconds.', created: new Date(Date.now()-7200000).toISOString() },
    { id: 2, author: 'Alex Brown', text: 'Looking into the server logs now. Found some anomalies in the request queuing system.', created: new Date(Date.now()-3600000).toISOString() },
  ],
};

export default function TicketDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ticket, setTicket] = useState(null);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    ticketService.getById(id)
      .then(r => setTicket(r.data))
      .catch(() => setTicket(SAMPLE_TICKET));
  }, [id]);

  const handleComment = async () => {
    if (!comment.trim()) return;
    setSubmitting(true);
    try {
      await ticketService.addComment(id, { text: comment });
      setComment('');
      const r = await ticketService.getById(id);
      setTicket(r.data);
    } catch {
      setTicket(t => ({ ...t, comments: [...(t.comments || []), { id: Date.now(), author: 'You', text: comment, created: new Date().toISOString() }] }));
      setComment('');
    } finally {
      setSubmitting(false);
    }
  };

  if (!ticket) return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}>
      <div style={{ width: 36, height: 36, borderRadius: '50%', border: '3px solid var(--border)', borderTopColor: 'var(--primary)', animation: 'spin 0.8s linear infinite' }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Back + breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <button onClick={() => navigate(-1)} className="btn btn-ghost" style={{ padding: '6px 10px' }}>
          <ArrowLeft size={16} /> Back
        </button>
        <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>Tickets › #{ticket.id}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 16, alignItems: 'start' }}>
        {/* Main */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ padding: 24 }}>
            <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
              <span className={statusBadgeClass(ticket.status)}>{ticket.status}</span>
              <span className={priorityBadgeClass(ticket.priority)}>{ticket.priority}</span>
              <span className={crmBadgeClass(ticket.crm)}>{ticket.crm}</span>
            </div>
            <h1 style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>{ticket.title}</h1>
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 16 }}>
              {ticket.crm_id} · Created {formatDateTime(ticket.created)}
            </div>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 14.5 }}>{ticket.description}</p>
          </div>

          {/* Comments */}
          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              <MessageCircle size={17} /> Comments ({ticket.comments?.length || 0})
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 20 }}>
              {(ticket.comments || []).map(c => (
                <div key={c.id} style={{ display: 'flex', gap: 12 }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                    background: getAvatarColor(c.author), display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    fontSize: 12, fontWeight: 700, color: 'white',
                  }}>
                    {getInitials(c.author)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                      <span style={{ fontWeight: 600, fontSize: 13.5 }}>{c.author}</span>
                      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{formatDateTime(c.created)}</span>
                    </div>
                    <div style={{
                      background: 'var(--surface-2)', padding: '10px 14px',
                      borderRadius: 'var(--radius-sm)', fontSize: 13.5, lineHeight: 1.6,
                    }}>
                      {c.text}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* Comment input */}
            <div style={{ display: 'flex', gap: 10 }}>
              <textarea
                className="form-input"
                style={{ flex: 1, resize: 'vertical', minHeight: 80 }}
                placeholder="Add a comment..."
                value={comment}
                onChange={e => setComment(e.target.value)}
              />
              <button
                className="btn btn-primary"
                onClick={handleComment}
                disabled={submitting || !comment.trim()}
                style={{ alignSelf: 'flex-end', padding: '10px 14px' }}
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar details */}
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 16, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: 11 }}>Details</h3>
          {[
            { label: 'Assignee', value: ticket.assignee },
            { label: 'Category', value: ticket.category },
            { label: 'CRM Source', value: ticket.crm },
            { label: 'Last Updated', value: formatDateTime(ticket.updated) },
            { label: 'Created', value: formatDateTime(ticket.created) },
          ].map(({ label, value }) => (
            <div key={label} style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 3 }}>{label}</div>
              <div style={{ fontSize: 13.5, fontWeight: 500 }}>{value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
