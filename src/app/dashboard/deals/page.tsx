"use client";

import { motion } from "framer-motion";
import { Plus, MoreVertical, DollarSign, Calendar, ArrowRight } from "lucide-react";

const stages = [
    { id: "calificacion", label: "Calificación", desc: "Validación inicial" },
    { id: "descubrimiento", label: "Descubrimiento", desc: "Análisis de necesidades" },
    { id: "propuesta", label: "Propuesta", desc: "Oferta final" },
    { id: "negociacion", label: "Negociación", desc: "Términos y Legal" },
    { id: "cierre", label: "Cierre / Ganado", desc: "Contrato firmado" },
];

const mockDeals = [
    { id: 1, name: "Rediseño Enterprise", company: "Acme Corp", value: "$45,000", stage: "calificacion", date: "24 Mayo" },
    { id: 2, name: "Migración Cloud", company: "Global Tech", value: "$120,000", stage: "descubrimiento", date: "12 Jun" },
    { id: 3, name: "Auditoría de Seguridad", company: "SecureBank", value: "$15,000", stage: "propuesta", date: "20 Mayo" },
    { id: 4, name: "App Móvil v2", company: "StartUp Inc", value: "$28,000", stage: "negociacion", date: "01 Jul" },
    { id: 5, name: "Implementación de CMS", company: "MediaHouse", value: "$8,500", stage: "cierre", date: "15 Mayo" },
];

export default function DealsPage() {
    return (
        <div className="deals-module">
            <div className="module-header">
                <div className="title-group">
                    <h1>Pipeline de Ventas</h1>
                    <p>Gestión de pipeline de ingresos globales y pronósticos.</p>
                </div>
                <div className="header-actions">
                    <button className="btn-secondary">Pronósticos</button>
                    <button className="btn-primary">
                        <Plus size={18} /> Nueva Oportunidad
                    </button>
                </div>
            </div>

            <div className="kanban-scroller">
                <div className="kanban-board">
                    {stages.map((stage) => (
                        <div key={stage.id} className="kanban-column">
                            <div className="column-header">
                                <div>
                                    <h3 className="column-title">{stage.label}</h3>
                                    <span className="column-desc">{stage.desc}</span>
                                </div>
                                <div className="column-stats">
                                    {mockDeals.filter(d => d.stage === stage.id).length}
                                </div>
                            </div>

                            <div className="column-body">
                                {mockDeals
                                    .filter((deal) => deal.stage === stage.id)
                                    .map((deal) => (
                                        <motion.div
                                            key={deal.id}
                                            whileHover={{ y: -4, boxShadow: "0 10px 20px rgba(0,0,0,0.05)" }}
                                            className="card deal-card"
                                        >
                                            <div className="deal-top">
                                                <span className="company-tag">{deal.company}</span>
                                                <MoreVertical size={14} className="icon-btn" />
                                            </div>
                                            <h4 className="deal-name">{deal.name}</h4>
                                            <div className="deal-meta">
                                                <div className="value">
                                                    <DollarSign size={14} />
                                                    {deal.value}
                                                </div>
                                                <div className="date">
                                                    <Calendar size={14} />
                                                    {deal.date}
                                                </div>
                                            </div>
                                            <div className="deal-footer">
                                                <div className="progress-bar"><div className="fill"></div></div>
                                                <button className="view-btn"><ArrowRight size={14} /></button>
                                            </div>
                                        </motion.div>
                                    ))}
                                <button className="add-card-btn"><Plus size={16} /> Agregar Negocio</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
        .deals-module { display: flex; flex-direction: column; gap: 32px; height: 100%; }
        
        .module-header { display: flex; justify-content: space-between; align-items: center; }
        .title-group h1 { font-size: 1.8rem; font-weight: 800; color: var(--primary); }
        .title-group p { color: var(--text-muted); font-size: 0.9rem; }
        
        .header-actions { display: flex; gap: 12px; }
        .btn-secondary { background: white; border: 1px solid var(--border-card); padding: 8px 16px; border-radius: 4px; font-weight: 600; cursor: pointer; }

        .kanban-scroller { overflow-x: auto; padding-bottom: 24px; margin: 0 -40px; padding: 0 40px; }
        .kanban-board { display: flex; gap: 24px; min-width: fit-content; }

        .kanban-column { flex: 0 0 320px; display: flex; flex-direction: column; gap: 20px; }
        
        .column-header { display: flex; justify-content: space-between; align-items: flex-start; padding-bottom: 12px; border-bottom: 3px solid var(--accent); }
        .column-title { font-size: 0.9rem; font-weight: 800; color: var(--primary); text-transform: uppercase; }
        .column-desc { font-size: 0.75rem; color: var(--text-muted); display: block; }
        .column-stats { background: #e0f2fe; color: var(--accent); font-weight: 800; font-size: 0.7rem; padding: 2px 8px; border-radius: 4px; }

        .column-body { display: flex; flex-direction: column; gap: 12px; }
        
        .deal-card { padding: 16px; border-radius: 6px; }
        .deal-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
        .company-tag { background: #f3f4f6; color: var(--text-muted); font-size: 0.7rem; font-weight: 700; padding: 2px 8px; border-radius: 4px; }
        
        .deal-name { font-size: 0.95rem; font-weight: 700; color: var(--text-main); margin-bottom: 16px; }
        
        .deal-meta { display: flex; gap: 16px; margin-bottom: 16px; }
        .deal-meta div { display: flex; align-items: center; gap: 4px; font-size: 0.8rem; font-weight: 600; }
        .value { color: #15803d; }
        .date { color: var(--text-muted); }
        
        .deal-footer { display: flex; align-items: center; gap: 12px; padding-top: 12px; border-top: 1px solid #f3f4f6; }
        .progress-bar { flex: 1; height: 6px; background: #f3f4f6; border-radius: 3px; overflow: hidden; }
        .progress-bar .fill { width: 60%; height: 100%; background: var(--accent); }
        
        .view-btn { border: none; background: #f9fafb; color: var(--text-muted); border-radius: 4px; padding: 4px; cursor: pointer; }
        .view-btn:hover { color: var(--accent); background: #e0f2fe; }

        .add-card-btn { background: none; border: 1px dashed var(--border-card); color: var(--text-muted); border-radius: 6px; padding: 12px; cursor: pointer; font-weight: 600; font-size: 0.85rem; transition: all 0.2s; }
        .add-card-btn:hover { border-color: var(--accent); color: var(--accent); background: white; }
        
        .icon-btn { color: var(--text-muted); cursor: pointer; }
      `}</style>
        </div>
    );
}
