"use client";

import { useState } from "react";
import { motion as m, AnimatePresence as AP } from "framer-motion";
import {
  TrendingUp,
  Users,
  Target,
  Briefcase,
  ChevronRight,
  MoreVertical,
  FileText,
  Download,
  CheckCircle2,
  Loader2,
  X
} from "lucide-react";

const stats = [
  { label: "Valor del Pipeline", value: "$420,500", trend: "+12.5%", icon: TrendingUp, color: "#10b981" },
  { label: "Leads Activos", value: "248", trend: "+4%", icon: Users, color: "#0176d3" },
  { label: "Ganados", value: "18", trend: "+2", icon: Briefcase, color: "#f59e0b" },
  { label: "ROI de Campaña", value: "320%", trend: "+15%", icon: Target, color: "#8b5cf6" },
];

export default function DashboardPage() {
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [reportStep, setReportStep] = useState(0); // 0: Select, 1: Generating, 2: Done
  const [reportType, setReportType] = useState("pipeline"); // pipeline | leads

  const handleGenerateReport = () => {
    setReportStep(1);
    setTimeout(() => {
      setReportStep(2);
    }, 3000);
  };

  const resetReport = () => {
    setIsReportModalOpen(false);
    setTimeout(() => setReportStep(0), 300);
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div>
          <h1>Panel Ejecutivo</h1>
          <p>Resumen inteligente de toda su organización.</p>
        </div>
        <button className="btn-primary" onClick={() => setIsReportModalOpen(true)}>
          <FileText size={18} /> Generar Reporte
        </button>
      </div>

      <div className="stats-grid">
        {stats.map((stat, i) => (
          <m.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="card stat-card"
          >
            <div className="stat-icon" style={{ color: stat.color, background: `${stat.color}15` }}>
              <stat.icon size={22} />
            </div>
            <div className="stat-content">
              <span className="label">{stat.label}</span>
              <div className="value-group">
                <span className="value">{stat.value}</span>
                <span className="trend positive">{stat.trend}</span>
              </div>
            </div>
          </m.div>
        ))}
      </div>

      <div className="main-grid">
        <div className="card table-card">
          <div className="card-header">
            <h3>Negocios Recientes de Alto Valor</h3>
            <button className="text-btn">Ver Todos <ChevronRight size={16} /></button>
          </div>
          <div className="simple-table">
            <div className="row header">
              <span>Cuenta</span>
              <span>Valor</span>
              <span>Etapa</span>
              <span>Probabilidad</span>
            </div>
            <div className="row">
              <span className="font-semibold">Nieto Tires Inc.</span>
              <span>$25,000</span>
              <span className="badge">Negociación</span>
              <span>80%</span>
            </div>
            <div className="row">
              <span className="font-semibold">Global Logistics</span>
              <span>$12,400</span>
              <span className="badge">Descubrimiento</span>
              <span>40%</span>
            </div>
            <div className="row">
              <span className="font-semibold">TechFlow Solutions</span>
              <span>$45,000</span>
              <span className="badge secondary">Ganado</span>
              <span>100%</span>
            </div>
          </div>
        </div>

        <div className="card activity-card">
          <div className="card-header">
            <h3>Actividades Clave</h3>
            <MoreVertical size={16} />
          </div>
          <div className="activity-list">
            {[1, 2, 3].map(i => (
              <div key={i} className="activity-item">
                <div className="dot"></div>
                <div className="text">
                  <p><strong>Lead Calificado:</strong> Maria Garcia fue movida al Pipeline de Ventas.</p>
                  <span>Hace 2 horas</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Report Generation Modal */}
      <AP>
        {isReportModalOpen && (
          <div className="modal-overlay">
            <m.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="modal-content"
            >
              <button className="close-modal" onClick={resetReport}><X size={20} /></button>

              {reportStep === 0 && (
                <div className="report-setup">
                  <div className="modal-icon"><FileText size={32} /></div>
                  <h2>Configuración de Reporte Ejecutivo</h2>
                  <p>Seleccione los parámetros para su informe consolidado.</p>

                  <div className="form-group">
                    <label>Tipo de Reporte</label>
                    <div className="report-options">
                      <div
                        className={`option-card ${reportType === "pipeline" ? "active" : ""}`}
                        onClick={() => setReportType("pipeline")}
                      >
                        <TrendingUp size={20} />
                        <span>Resumen de Pipeline</span>
                      </div>
                      <div
                        className={`option-card ${reportType === "leads" ? "active" : ""}`}
                        onClick={() => setReportType("leads")}
                      >
                        <Users size={20} />
                        <span>Actividad de Leads</span>
                      </div>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Formato de Salida</label>
                    <select className="select-full">
                      <option>PDF Ejecutivo (.pdf)</option>
                      <option>Hoja de Cálculo (.xlsx)</option>
                      <option>Datos Crudos (.csv)</option>
                    </select>
                  </div>

                  <button className="btn-generate-full" onClick={handleGenerateReport}>
                    Iniciar Generación de Reporte
                  </button>
                </div>
              )}

              {reportStep === 1 && (
                <div className="report-generating">
                  <m.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    className="gen-icon"
                  >
                    <Loader2 size={48} color="#0176d3" />
                  </m.div>
                  <h2>Generando Reporte de Inteligencia...</h2>
                  <p>Analizando datos de CRM y consolidando métricas para el periodo actual.</p>
                  <div className="progress-container">
                    <m.div
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 3 }}
                      className="progress-fill"
                    />
                  </div>
                </div>
              )}

              {reportStep === 2 && (
                <div className="report-done">
                  <div className="success-icon"><CheckCircle2 size={48} color="#10b981" /></div>
                  <h2>¡Reporte Listo!</h2>
                  <p>El informe ha sido generado y procesado exitosamente por el motor de análisis.</p>

                  <div className="file-box">
                    <FileText size={24} />
                    <div className="file-info">
                      <span className="file-name">
                        {reportType === "pipeline" ? "Reporte_Pipeline_Ejecutivo_2026.pdf" : "Analisis_Leads_Consolidado_2026.pdf"}
                      </span>
                      <span className="file-size">2.4 MB</span>
                    </div>
                    <button className="btn-download" onClick={resetReport}>
                      <Download size={18} />
                    </button>
                  </div>

                  <button className="btn-done" onClick={resetReport}>Cerrar Panel</button>
                </div>
              )}
            </m.div>
          </div>
        )}
      </AP>

      <style jsx>{`
        .dashboard-container { display: flex; flex-direction: column; gap: 32px; }
        .dashboard-header { display: flex; justify-content: space-between; align-items: flex-end; }
        .dashboard-header h1 { font-size: 1.8rem; font-weight: 800; color: var(--primary); }
        .dashboard-header p { color: var(--text-muted); font-size: 0.95rem; }
        .dashboard-header .btn-primary { display: flex; align-items: center; gap: 8px; }

        .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 24px; }
        .stat-card { padding: 24px; display: flex; align-items: center; gap: 20px; }
        .stat-icon { width: 52px; height: 52px; border-radius: 12px; display: flex; align-items: center; justify-content: center; }
        .stat-content { display: flex; flex-direction: column; }
        .stat-content .label { font-size: 0.85rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.02em; }
        .value-group { display: flex; align-items: baseline; gap: 8px; }
        .stat-content .value { font-size: 1.5rem; font-weight: 700; color: var(--text-main); }
        .trend { font-size: 0.75rem; font-weight: 700; }
        .trend.positive { color: #10b981; }

        .main-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 24px; }
        .card-header { padding: 20px 24px; border-bottom: 1px solid var(--border-card); display: flex; justify-content: space-between; align-items: center; }
        .card-header h3 { font-size: 1rem; font-weight: 700; color: var(--primary); }

        .text-btn { background: none; border: none; color: var(--accent); font-weight: 600; display: flex; align-items: center; gap: 4px; cursor: pointer; font-size: 0.85rem; }

        .simple-table { display: flex; flex-direction: column; }
        .row { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; padding: 16px 24px; border-bottom: 1px solid var(--border-card); align-items: center; font-size: 0.9rem; }
        .row.header { background: #f9fafb; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; color: var(--text-muted); }

        .badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 0.75rem; font-weight: 600; width: fit-content; }
        .badge.secondary { background: #dcfce7; color: #15803d; }

        .activity-list { padding: 24px; display: flex; flex-direction: column; gap: 20px; }
        .activity-item { display: flex; gap: 16px; }
        .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); margin-top: 6px; flex-shrink: 0; }
        .activity-item .text p { font-size: 0.875rem; line-height: 1.4; }
        .activity-item .text span { font-size: 0.75rem; color: var(--text-muted); }

        /* Report Modal Styles */
        .modal-overlay { position: fixed; inset: 0; background: rgba(0, 30, 60, 0.4); backdrop-filter: blur(4px); z-index: 3000; display: flex; align-items: center; justify-content: center; }
        .modal-content { background: white; width: 500px; padding: 48px; border-radius: 12px; position: relative; text-align: center; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); }
        .close-modal { position: absolute; top: 20px; right: 20px; border: none; background: none; color: var(--text-muted); cursor: pointer; }

        .modal-icon { width: 64px; height: 64px; background: #e0f2fe; color: var(--accent); border-radius: 16px; display: flex; align-items: center; justify-content: center; margin: 0 auto 24px; }
        .modal-content h2 { font-size: 1.5rem; font-weight: 800; color: var(--primary); margin-bottom: 12px; }
        .modal-content p { color: var(--text-muted); font-size: 0.95rem; margin-bottom: 32px; }

        .form-group { text-align: left; margin-bottom: 24px; }
        .form-group label { display: block; font-size: 0.85rem; font-weight: 700; color: var(--text-main); margin-bottom: 12px; text-transform: uppercase; letter-spacing: 0.05em; }
        
        .report-options { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .option-card { border: 2px solid var(--border-card); padding: 16px; border-radius: 8px; cursor: pointer; display: flex; flex-direction: column; gap: 12px; align-items: center; transition: all 0.2s; }
        .option-card.active { border-color: var(--accent); background: #e0f2fe; color: var(--accent); }
        .option-card span { font-size: 0.85rem; font-weight: 700; }

        .select-full { width: 100%; padding: 12px; border: 1px solid var(--border-card); border-radius: 4px; font-weight: 600; outline: none; }
        .btn-generate-full { width: 100%; background: var(--accent); color: white; border: none; padding: 16px; border-radius: 6px; font-weight: 700; font-size: 1rem; cursor: pointer; transition: background 0.2s; margin-top: 12px; }
        .btn-generate-full:hover { background: var(--primary); }

        .gen-icon { margin-bottom: 24px; }
        .progress-container { width: 100%; height: 8px; background: #f3f4f6; border-radius: 4px; overflow: hidden; margin-top: 32px; }
        .progress-fill { height: 100%; background: var(--accent); border-radius: 4px; }

        .success-icon { margin-bottom: 24px; }
        .file-box { background: #f9fafb; border: 1px solid var(--border-card); padding: 16px 20px; border-radius: 8px; display: flex; align-items: center; gap: 16px; margin: 24px 0 32px; }
        .file-info { flex: 1; text-align: left; display: flex; flex-direction: column; }
        .file-name { font-weight: 700; font-size: 0.9rem; color: var(--primary); }
        .file-size { font-size: 0.75rem; color: var(--text-muted); }
        .btn-download { background: var(--accent); color: white; border: none; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; }
        .btn-done { background: #f3f4f6; color: var(--text-main); border: none; padding: 12px 32px; border-radius: 6px; font-weight: 700; cursor: pointer; }

        @media (max-width: 1024px) { .main-grid { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
