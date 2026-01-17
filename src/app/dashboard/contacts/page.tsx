"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Plus,
    Search,
    Filter,
    MoreHorizontal,
    Mail,
    Phone,
    Building2,
    Globe,
    MapPin,
    Upload,
    Download,
    Loader2,
    CheckCircle2
} from "lucide-react";
import SlideOver from "@/components/SlideOver";

const mockContacts = [
    { id: 1, name: "Alejandro Mendoza", company: "Industrial Norte", role: "Director Regional", email: "a.mendoza@indnorte.mx", phone: "+52 55 1234 5678", location: "CDMX, MX" },
    { id: 2, name: "Beatriz Solís", company: "SoftTech S.A.", role: "Gerente de Compras", email: "bsolis@softtech.com", phone: "+52 81 8888 7777", location: "Monterrey, MX" },
    { id: 3, name: "Carlos Rivera", company: "Logística Global", role: "CEO", email: "crivera@loglobal.net", phone: "+52 33 5555 4444", location: "Guadalajara, MX" },
    { id: 4, name: "Diana Fox", company: "Media Dynamics", role: "Account Head", email: "dfox@mediad.io", phone: "+1 305 222 1100", location: "Miami, US" },
];

export default function ContactsPage() {
    const [isSlideOverOpen, setIsSlideOpen] = useState(false);
    const [dataStatus, setDataStatus] = useState("idle"); // idle | importing | exporting | done

    const handleImport = () => {
        setDataStatus("importing");
        setTimeout(() => {
            setDataStatus("done");
            setTimeout(() => setDataStatus("idle"), 3000);
        }, 2500);
    };

    const handleExport = () => {
        setDataStatus("exporting");
        setTimeout(() => {
            setDataStatus("done");
            setTimeout(() => setDataStatus("idle"), 3000);
        }, 2000);
    };

    return (
        <div className="contacts-module">
            <div className="module-header">
                <div className="title-group">
                    <h1>Directorio de Contactos</h1>
                    <span>{mockContacts.length} contactos clave en su red empresarial</span>
                </div>
                <div className="header-actions">
                    <button
                        className={`btn-secondary ${dataStatus === 'importing' ? 'loading' : ''}`}
                        onClick={handleImport}
                        disabled={dataStatus !== 'idle'}
                    >
                        {dataStatus === 'importing' ? <Loader2 size={16} className="spin" /> : <Upload size={16} />}
                        {dataStatus === 'importing' ? 'Importando...' : 'Importar vCard'}
                    </button>

                    <button
                        className={`btn-secondary ${dataStatus === 'exporting' ? 'loading' : ''}`}
                        onClick={handleExport}
                        disabled={dataStatus !== 'idle'}
                    >
                        {dataStatus === 'exporting' ? <Loader2 size={16} className="spin" /> : <Download size={16} />}
                        {dataStatus === 'exporting' ? 'Exportando...' : 'Exportar CSV'}
                    </button>

                    <button className="btn-primary" onClick={() => setIsSlideOpen(true)}>
                        <Plus size={18} /> Nuevo Contacto
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {dataStatus === 'done' && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="success-toast"
                    >
                        <CheckCircle2 size={18} /> Operación completada con éxito.
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="card toolbar">
                <div className="search-group">
                    <Search size={18} className="icon" />
                    <input type="text" placeholder="Buscar por nombre, cargo o empresa..." />
                </div>
                <div className="toolbar-actions">
                    <button className="icon-btn"><Filter size={18} /></button>
                    <div className="divider" />
                    <select className="select-input">
                        <option>Todas las Empresas</option>
                        <option>Industrial Norte</option>
                        <option>SoftTech S.A.</option>
                    </select>
                </div>
            </div>

            <div className="card table-container">
                <table className="executive-table">
                    <thead>
                        <tr>
                            <th>Contacto</th>
                            <th>Cargo / Empresa</th>
                            <th>Ubicación</th>
                            <th>Información de Contacto</th>
                            <th>Acción</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mockContacts.map((contact) => (
                            <tr key={contact.id}>
                                <td>
                                    <div className="name-cell">
                                        <div className="avatar-circle">{contact.name[0]}</div>
                                        <div className="text-info">
                                            <span className="name">{contact.name}</span>
                                            <span className="email-sub">{contact.email}</span>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <div className="company-cell">
                                        <span className="role">{contact.role}</span>
                                        <span className="company"><Building2 size={12} /> {contact.company}</span>
                                    </div>
                                </td>
                                <td>
                                    <div className="location-cell">
                                        <MapPin size={14} /> {contact.location}
                                    </div>
                                </td>
                                <td>
                                    <div className="contact-info-pills">
                                        <div className="pill"><Phone size={12} /> {contact.phone}</div>
                                        <div className="pill"><Globe size={12} /> Perfil</div>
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
                onClose={() => setIsSlideOpen(false)}
                title="Crear Contacto Ejecutivo"
            >
                <form className="exec-form" onSubmit={(e) => e.preventDefault()}>
                    <section className="form-section">
                        <h4>Información del Contacto</h4>
                        <div className="grid">
                            <div className="input-field">
                                <label>Nombre Completo</label>
                                <input type="text" placeholder="Ej. Alejandro Mendoza" />
                            </div>
                            <div className="input-field">
                                <label>Cargo / Título</label>
                                <input type="text" placeholder="Ej. Director Regional" />
                            </div>
                        </div>
                        <div className="input-field">
                            <label>Correo Electrónico Directo</label>
                            <input type="email" placeholder="contacto@empresa.com" />
                        </div>
                    </section>

                    <section className="form-section">
                        <h4>Relación Empresarial</h4>
                        <div className="input-field">
                            <label>Vincular con Cuenta / Empresa</label>
                            <select>
                                <option>Seleccionar Empresa...</option>
                                <option>Industrial Norte</option>
                                <option>SoftTech S.A.</option>
                                <option>Logística Global</option>
                            </select>
                        </div>
                        <div className="input-field">
                            <label>Teléfono Móvil</label>
                            <input type="tel" placeholder="+52 ..." />
                        </div>
                    </section>

                    <div className="form-actions">
                        <button type="button" className="btn-ghost" onClick={() => setIsSlideOpen(false)}>Cancelar</button>
                        <button type="submit" className="btn-primary" onClick={() => setIsSlideOpen(false)}>Guardar Contacto</button>
                    </div>
                </form>
            </SlideOver>

            <style jsx>{`
        .contacts-module { display: flex; flex-direction: column; gap: 24px; position: relative; }
        
        .module-header { display: flex; justify-content: space-between; align-items: center; }
        .title-group h1 { font-size: 1.8rem; font-weight: 800; color: var(--primary); }
        .title-group span { font-size: 0.9rem; color: var(--text-muted); font-weight: 500; }
        
        .header-actions { display: flex; gap: 12px; }
        
        .btn-secondary { background: white; border: 1px solid var(--border-card); padding: 8px 16px; border-radius: 4px; display: flex; align-items: center; gap: 8px; cursor: pointer; font-weight: 600; font-size: 0.85rem; transition: all 0.2s; }
        .btn-secondary:hover:not(:disabled) { background: #f9fafb; border-color: var(--accent); color: var(--accent); }
        .btn-secondary:disabled { opacity: 0.6; cursor: not-allowed; }

        .success-toast { position: fixed; top: 24px; left: 50%; transform: translateX(-50%); background: #10b981; color: white; padding: 12px 24px; border-radius: 8px; display: flex; align-items: center; gap: 10px; font-weight: 700; box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3); z-index: 5000; }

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
        
        .name-cell { display: flex; align-items: center; gap: 14px; }
        .avatar-circle { width: 36px; height: 36px; background: var(--primary); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.9rem; font-weight: 700; }
        .text-info { display: flex; flex-direction: column; }
        .text-info .name { font-weight: 700; color: var(--primary); font-size: 0.95rem; }
        .text-info .email-sub { font-size: 0.75rem; color: var(--text-muted); }
        
        .company-cell { display: flex; flex-direction: column; gap: 2px; }
        .company-cell .role { font-weight: 600; font-size: 0.9rem; color: var(--text-main); }
        .company-cell .company { font-size: 0.75rem; color: var(--accent); font-weight: 700; display: flex; align-items: center; gap: 4px; }
        
        .location-cell { display: flex; align-items: center; gap: 6px; font-size: 0.85rem; color: var(--text-muted); font-weight: 500; }
        
        .contact-info-pills { display: flex; gap: 8px; }
        .pill { background: #f3f4f6; color: var(--text-muted); padding: 4px 10px; border-radius: 4px; font-size: 0.75rem; font-weight: 600; display: flex; align-items: center; gap: 6px; }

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
