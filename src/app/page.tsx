import { UserButton } from "@clerk/nextjs";

export default function HomePage() {
    return (
        <main style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100vh',
            fontFamily: 'sans-serif',
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
            color: 'white',
            textAlign: 'center'
        }}>
            <header style={{ position: 'absolute', top: '20px', right: '20px' }}>
                <UserButton afterSignOutUrl="/" />
            </header>

            <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>SaaS CRM Salesforce Clone</h1>
            <p style={{ fontSize: '1.2rem', opacity: 0.8 }}>Bienvenido a tu plataforma de gestión de clientes (Demo)</p>

            <div style={{ marginTop: '2rem', padding: '1rem', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', background: 'rgba(255,255,255,0.05)' }}>
                Autenticación con Clerk configurada correctamente.
            </div>

            <nav style={{ marginTop: '2rem' }}>
                <a href="/dashboard" style={{ color: '#38bdf8', textDecoration: 'none', fontWeight: 'bold' }}>Ir al Dashboard →</a>
            </nav>
        </main>
    );
}
