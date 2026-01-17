"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface SlideOverProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export default function SlideOver({ isOpen, onClose, title, children }: SlideOverProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="overlay"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="panel card"
          >
            <div className="panel-header">
              <div className="title-group">
                <span className="category">Nuevo Registro</span>
                <h2>{title}</h2>
              </div>
              <button onClick={onClose} className="close-btn">
                <X size={20} />
              </button>
            </div>
            <div className="panel-content">
              {children}
            </div>
          </motion.div>
        </>
      )}

      <style jsx>{`
        .overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 30, 60, 0.4);
          backdrop-filter: blur(2px);
          z-index: 2000;
        }

        .panel {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: 550px;
          z-index: 2001;
          display: flex;
          flex-direction: column;
          border-left: 2px solid var(--border-card);
          border-radius: 0;
          box-shadow: -20px 0 50px rgba(0,0,0,0.1);
        }

        .panel-header {
          padding: 32px 40px;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          border-bottom: 1px solid var(--border-card);
          background: #f9fafb;
        }

        .category {
          font-size: 0.7rem;
          text-transform: uppercase;
          font-weight: 800;
          color: var(--accent);
          letter-spacing: 0.1em;
          display: block;
          margin-bottom: 4px;
        }

        .panel-header h2 {
          font-size: 1.4rem;
          font-weight: 800;
          color: var(--primary);
        }

        .close-btn {
          background: #e5e7eb;
          border: none;
          color: var(--text-muted);
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }

        .close-btn:hover {
          background: #d1d5db;
          color: var(--text-main);
        }

        .panel-content {
          padding: 40px;
          flex: 1;
          overflow-y: auto;
          background: white;
        }

        @media (max-width: 600px) {
          .panel { width: 100%; }
        }
      `}</style>
    </AnimatePresence>
  );
}
