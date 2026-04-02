import React from 'react';

const AgentBubble = ({ role, status, remarks, confidence }) => {
  const isApproved = status === 'APPROVED';
  return (
    <div style={{
      padding: '24px', background: 'rgba(255,255,255,0.01)', borderRadius: '24px', marginBottom: '16px', border: `1px solid ${isApproved ? 'rgba(228, 242, 34, 0.2)' : 'rgba(255, 51, 102, 0.2)'}`
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <div style={{ fontSize: '11px', fontWeight: '900', color: '#fff', textTransform: 'uppercase' }}>{role}</div>
        <div style={{ fontSize: '10px', color: 'var(--ramp-text-dim)' }}>{(confidence * 100).toFixed(0)}%</div>
      </div>
      <p style={{ fontSize: '12px', color: 'var(--ramp-text-dim)', lineHeight: '1.6' }}>{remarks.length > 0 ? remarks[0] : 'Consistent state detected.'}</p>
    </div>
  );
};

const AgentPanel = ({ consensusData }) => {
  if (!consensusData) return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', opacity: 0.1 }}><p style={{ fontSize: '12px', fontWeight: 'bold' }}>STANCING_AGENTS...</p></div>
  );

  const isVerified = consensusData.consensus_status === 'APPROVED';
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ marginBottom: '32px', padding: '32px', background: isVerified ? 'rgba(228, 242, 34, 0.03)' : 'rgba(255, 51, 102, 0.03)', border: `1px solid ${isVerified ? 'var(--ramp-accent)' : '#ff3366'}`, borderRadius: '32px' }}>
        <div style={{ color: 'var(--ramp-text-dim)', fontSize: '10px', marginBottom: '12px', fontWeight: '900' }}>FINAL_VERDICT</div>
        <div style={{ fontSize: '32px', fontWeight: '900', color: '#fff' }}>{consensusData.consensus_status}</div>
        <div style={{ fontSize: '12px', marginTop: '12px', fontWeight: 'bold', color: isVerified ? 'var(--ramp-accent)' : '#ff3366' }}>→ {consensusData.final_action}</div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto' }}>{consensusData.agent_reports.map((report, idx) => (<AgentBubble key={idx} role={report.agent} status={report.status} remarks={report.remarks} confidence={report.confidence} />))}</div>
    </div>
  );
};

export default AgentPanel;
