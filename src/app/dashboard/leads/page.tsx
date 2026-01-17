"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Search, Filter, MoreHorizontal, Mail, Phone, Download, Loader2, CheckCircle2 } from "lucide-react";
import SlideOver from "@/components/SlideOver";

const mockLeads = [
    { id: 1, name: "Juan Perez", company: "Tech Solutions", status: "Nuevo", email: "juan@tech.com", phone: "+34 600 123 456" },
    { id: 2, name: "Maria Garcia", company: "Retail Corp", status: "Contactado", email: "m.garcia@retail.es", phone: "+34 611 222 333" },
    { id: 3, name: "Robert Smith", company: "Global Inc", status: "Calificado", email: "rsmith@global.com", phone: "+1 212 555 0199" },
    { id: 4, name: "Elena Rivas", company: "StartUp SL", status: "Perdido", email: "elena@startup.io", phone: "+34 677 888 999" },
];

export default function LeadsPage() {
    const [isSlideOverOpen, setIsSlideOverOpen] = useState(false);
    const [exportStatus, setExportStatus] = useState("idle"); // idle | exporting | done

    const handleExport = () => {
        setExportStatus("exporting");
        setTimeout(() => {
            setExportStatus("done");
            setTimeout(() => setExportStatus("idle"), 3000);
        }, 2000);
    };

    return (
        <div className="leads-module">
            <div className="module-header">
                <div className="title-group">
                    <h1>Gestión de Leads</h1>
                    <span>{mockLeads.length} leads totales identificados</span>
                </div>
                <div className="header-actions">
                    <button
                        className={`btn-secondary ${exportStatus !== 'idle' ? 'loading' : ''}`}
                        onClick={handleExport}
                        disabled={exportStatus !== 'idle'}
                    >
                        {exportStatus === 'idle' && <><Download size={16} /> Exportar</>}
                        {exportStatus === 'exporting' && <><Loader2 size={16} className="spin" /> Procesando...</>}
                        {exportStatus === 'done' && <><CheckCircle2 size={16} color="#10b981" /> ¡Listo!</>}
                    </button>
                    <button className="btn-primary" onClick={() => setIsSlideOverOpen(true)}>
                        <Plus size={18} /> Agregar Nuevo Lead
                    </button>
                </div>
            </div>

            <div className="card toolbar">
                <div className="search-group">
                    <Search size={18} className="icon" />
                    <input type="text" placeholder="Buscar por nombre, empresa o correo..." />
                </div>
                <div className="toolbar-actions">
                    <button className="icon-btn"><Filter size={18} /></button>
                    <div className="divider" />
                    <select className="select-input">
                        <option>Todos los Estados</option>
                        <option>Nuevo</option>
                        <option>Calificado</option>
                    </select>
                </div>
            </div>

            <div className="card table-container">
                <table className="executive-table">
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Empresa</th>
                            <th>Estado</th>
                            <th>Detalles de Contacto</th>
                            <th>Acción</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mockLeads.map((lead) => (
                            <tr key={lead.id}>
                                <td>
                                    <div className="name-cell">
                                        <div className="avatar">{lead.name[0]}</div>
                                        <span>{lead.name}</span>
                                    </div>
                                </td>
                                <td><span className="company-text">{lead.company}</span></td>
                                <td>
                                    <span className={`status-pill ${lead.status.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`}>
                                        {lead.status}
                                    </span>
                                </td>
                                <td>
                                    <div className="contact-cell">
                                        <div className="item"><Mail size={14} /> {lead.email}</div>
                                        <div className="item"><Phone size={14} /> {lead.phone}</div>
                                    </div>
                                </td>
                                <td><button className="action-btn"><MoreHorizontal size={18} /></button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <SlideOver
                isOpen={isSlideOverOpen}
                onClose={() => setIsSlideOverOpen(false)}
                title="Crear Lead Profesional"
            >
                <form className="exec-form" onSubmit={(e) => e.preventDefault()}>
                    <section className="form-section">
                        <h4>Información Personal</h4>
                        <div className="grid">
                            <div className="input-field">
                                <label>Nombre(s)</label>
                                <input type="text" placeholder="Ej. Juan" />
                            </div>
                            <div className="input-field">
                                <label>Apellidos</label>
                                <input type="text" placeholder="Ej. Pérez" />
                            </div>
                        </div>
                        <div className="input-field">
                            <label>Correo Electrónico Empresarial</label>
                            <input type="email" placeholder="juan.perez@empresa.com" />
                        </div>
                    </section>

                    <section className="form-section">
                        <h4>Detalles de la Organización</h4>
                        <div className="input-field">
                            <label>Nombre Completo de la Empresa</label>
                            <input type="text" placeholder="Soluciones Enterprise S.A. de C.V." />
                        </div>
                        <div className="input-field">
                            <label>Estado del Lead</label>
                            <select>
                                <option>Nuevo / No Calificado</option>
                                <option>Calificado por Marketing</option>
                                <option>Calificado por Ventas</option>
                            </select>
                        </div>
                    </section>

                    <div className="form-actions">
                        <button type="button" className="btn-ghost" onClick={() => setIsSlideOverOpen(false)}>Descartar</button>
                        <button type="submit" className="btn-primary" onClick={() => setIsSlideOverOpen(false)}>Registrar Lead</button>
                    </div>
                </form>
            </SlideOver>

            <style jsx>{`
        .leads-module { display: flex; flex-direction: column; gap: 24px; }
        
        .module-header { display: flex; justify-content: space-between; align-items: center; }
        .title-group h1 { font-size: 1.8rem; font-weight: 800; color: var(--primary); }
        .title-group span { font-size: 0.9rem; color: var(--text-muted); font-weight: 500; }
        
        .header-actions { display: flex; gap: 12px; }
        
        .btn-secondary { background: white; border: 1px solid var(--border-card); padding: 8px 16px; border-radius: 4px; display: flex; align-items: center; gap: 8px; cursor: pointer; font-weight: 600; font-size: 0.85rem; transition: all 0.2s; }
        .btn-secondary:hover:not(:disabled) { background: #f9fafb; border-color: var(--accent); color: var(--accent); }
        .btn-secondary:disabled { cursor: not-allowed; opacity: 0.8; }
        
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

        .toolbar { padding: 12px 20px; display: flex; justify-content: space-between; align-items: center; border-radius: 8px; }
        .search-group { display: flex; align-items: center; gap: 12px; flex: 1; max-width: 400px; }
        .search-group .icon { color: var(--text-muted); }
        .search-group input { border: none; outline: none; font-size: 0.95rem; width: 100%; color: var(--text-main); }
        
        .toolbar-actions { display: flex; align-items: center; gap: 16px; }
        .divider { width: 1px; height: 24px; background: var(--border-card); }
        .select-input { border: none; background: none; font-weight: 600; color: var(--text-muted); cursor: pointer; outline: none; }

        .executive-table { width: 100%; border-collapse: collapse; }
        .executive-table th { background: #f9fafb; padding: 14px 24px; text-align: left; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); border-bottom: 2px solid var(--border-card); }
        .executive-table td { padding: 16px 24px; border-bottom: 1px solid var(--border-card); vertical-align: middle; }
        
        .name-cell { display: flex; align-items: center; gap: 12px; font-weight: 600; color: var(--primary); }
        .avatar { width: 32px; height: 32px; background: #e0f2fe; color: var(--accent); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.8rem; }
        
        .company-text { font-weight: 500; color: var(--text-muted); }
        
        .status-pill { padding: 4px 12px; border-radius: 999px; font-size: 0.75rem; font-weight: 700; width: fit-content; }
        .status-pill.nuevo { background: #e0f2fe; color: #0369a1; }
        .status-pill.contactado { background: #fef9c3; color: #854d0e; }
        .status-pill.calificado { background: #dcfce7; color: #15803d; }
        .status-pill.perdido { background: #fee2e2; color: #991b1b; }
        
        .contact-cell { display: flex; flex-direction: column; gap: 4px; }
        .contact-cell .item { display: flex; align-items: center; gap: 6px; font-size: 0.8rem; color: var(--text-muted); }

        .action-btn { background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 4px; border-radius: 4px; }
        .action-btn:hover { background: #f3f4f6; }

        .exec-form { display: flex; flex-direction: column; gap: 32px; }
        .form-section h4 { font-size: 0.9rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); margin-bottom: 20px; border-bottom: 1px solid var(--border-card); padding-bottom: 8px; }
        .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .input-field { display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; }
        .input-field label { font-size: 0.85rem; font-weight: 600; color: var(--text-main); }
        .input-field input, .input-field select { border: 1px solid var(--border-card); border-radius: 4px; padding: 10px; outline: none; transition: border-color 0.2s; }
        .input-field input:focus { border-color: var(--accent); }
        
        .form-actions { display: flex; justify-content: flex-end; gap: 16px; margin-top: 24px; }
        .btn-ghost { background: none; border: none; font-weight: 600; color: var(--text-muted); cursor: pointer; }
      `}</style>
        </div>
    );
}
