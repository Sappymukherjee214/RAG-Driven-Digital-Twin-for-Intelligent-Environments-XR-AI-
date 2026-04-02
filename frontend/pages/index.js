import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DigitalTwinCanvas from '../components/DigitalTwinCanvas';
import AgentPanel from '../components/AgentPanel';
import { Activity, Shield, Zap, Binary, Cpu, ChevronRight } from 'lucide-react';

const EnterpriseDashboard = () => {
    const [selectedObject, setSelectedObject] = useState('Fan_1');
    const [query, setQuery] = useState('');
    const [response, setResponse] = useState(null);
    const [consensus, setConsensus] = useState(null);
    const [loading, setLoading] = useState(false);

    const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
    const handleObjectSelect = (id) => setSelectedObject(id);

    const handleInquiry = async (e) => {
        if (e) e.preventDefault();
        setLoading(true);
        try {
            const queryRes = await fetch(`${API_BASE}/query`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ query, spatial_focus: selectedObject })
            });
            const queryData = await queryRes.json();
            setResponse(queryData);
    
            const debateRes = await fetch(`${API_BASE}/debate`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    query, spatial_focus: selectedObject,
                    proposed_response: queryData.synthesized_response
                })
            });
            const debateData = await debateRes.json();
            setConsensus(debateData);
        } catch (error) {
            console.error("Connection Error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="ramp-dashboard">
            <header className="ramp-nav">
                <div className="nav-brand">DIGITAL-TWIN / ENTERPRISE-RAG v1.1.2</div>
                <div className="system-status">ACTIVE_SIMULATION_LINK</div>
            </header>

            <div className="ramp-card sidebar-left">
                <h2 className="card-title">RESEARCH_CONTEXT</h2>
                <div style={{ flex: 1, overflowY: 'auto' }}>
                    {response ? (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            <div style={{ padding: '24px', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', marginBottom: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                <div style={{ fontSize: '10px', color: 'var(--ramp-accent)', fontWeight: '900', marginBottom: '12px' }}>AI_SYNTHESIS</div>
                                <p style={{ fontSize: '15px', lineHeight: '1.7', color: '#fff' }}>{response.synthesized_response}</p>
                            </div>
                            <div style={{ fontSize: '10px', color: 'var(--ramp-text-dim)', fontWeight: '900', marginBottom: '16px', letterSpacing: '0.1em' }}>EVIDENCE_SOURCES</div>
                            {response.retrieved_docs.map((doc, idx) => (
                                <div key={idx} style={{ padding: '16px', background: 'rgba(255,255,255,0.01)', marginBottom: '12px', border: '1px solid rgba(255,255,255,0.03)', borderRadius: '12px' }}>
                                    <div style={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}>{doc.source}</div>
                                    <p style={{ color: 'var(--ramp-text-dim)', fontSize: '11px', marginTop: '4px' }}>{doc.text.slice(0, 100)}...</p>
                                </div>
                            ))}
                        </motion.div>
                    ) : (
                        <div style={{ opacity: 0.1, height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}><Binary size={64} /></div>
                    )}
                </div>
                <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid var(--ramp-border)' }}>
                    <form onSubmit={handleInquiry}>
                        <input value={query} onChange={(e) => setQuery(e.target.value)} className="ramp-input" placeholder="Execute Research Inquiry..." />
                        <button disabled={loading || !query} className="ramp-btn" style={{ width: '100%', marginTop: '16px' }}>{loading ? 'Deducing...' : 'Initiate Reasoning'}</button>
                    </form>
                </div>
            </div>

            <div className="canvas-container">
                <DigitalTwinCanvas selectedId={selectedObject} onObjectSelect={handleObjectSelect} />
                <div style={{ position: 'absolute', top: '32px', left: '32px', padding: '16px 24px', background: 'rgba(1, 5, 24, 0.8)', backdropFilter: 'blur(10px)', borderRadius: '16px', border: '1px solid var(--ramp-border)' }}>
                    <div style={{ fontSize: '10px', fontWeight: '900', color: 'var(--ramp-text-dim)', marginBottom: '4px' }}>SELECTED_ASSET</div>
                    <div style={{ fontSize: '18px', fontWeight: '900', letterSpacing: '0.05em' }}>{selectedObject}</div>
                </div>
            </div>

            <div className="ramp-card sidebar-right"><h2 className="card-title">MULTI_AGENT_VERIFICATION</h2><AgentPanel consensusData={consensus} /></div>
        </div>
    );
};

export default EnterpriseDashboard;
