# SaaS CRM Enterprise
> **Sistema Integral de Gestión de Relaciones con Clientes**

![Banner](https://img.shields.io/badge/Status-Production_Ready-success?style=for-the-badge&logo=mediamarkt&logoColor=white)
![Version](https://img.shields.io/badge/Version-1.0.0-blue?style=for-the-badge&logo=git&logoColor=white)
![Tech](https://img.shields.io/badge/Stack-Next.js_14_|_Prisma_|_PostgreSQL-black?style=for-the-badge&logo=next.js&logoColor=white)

---

## 📋 Tabla de Contenidos
- [Sobre el Proyecto](#-sobre-el-proyecto)
- [Características Principales](#-características-principales)
- [Arquitectura Tecnológica](#-arquitectura-tecnológica)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Modelo de Datos](#-modelo-de-datos)
- [Requisitos Previos](#-requisitos-previos)
- [Guía de Instalación](#-guía-de-instalación)
- [Configuración de Entorno](#-configuración-de-entorno)
- [Despliegue](#-despliegue)
- [Roadmap](#-roadmap)

---

## 📖 Sobre el Proyecto

**SaaS CRM Enterprise** es una solución de software moderna y escalable diseñada para centralizar, optimizar y potenciar las operaciones comerciales de organizaciones de alto rendimiento. Más que una simple base de datos de clientes, actúa como un motor de inteligencia comercial que transforma datos brutos en oportunidades de ingresos.

Construido con una arquitectura **Multi-tenant**, garantiza que múltiples organizaciones puedan operar en la misma instancia con total aislamiento de datos y seguridad.

---

## ✨ Características Principales

### 🧠 Inteligencia Comercial (Dashboard)
- **Métricas en Tiempo Real**: Visualización instantánea de KPIs críticos como Valor del Pipeline, Tasa de Conversión y ROI.
- **Reportes Dinámicos**: Generación de informes detallados para la toma de decisiones estratégicas.

### 🔄 Gestión de Leads y Pipeline
- **Tablero Kanban Interactivo**: Visualización del ciclo de vida de los negocios (Calificación -> Negociación -> Cierre) con funcionalidad *drag-and-drop*.
- **Micro-interacciones**: Experiencia de usuario fluida y premium gracias a animaciones optimizadas.
- **Embudo de Ventas**: Clasificación y seguimiento automático de prospectos en sus diferentes etapas.

### 👥 Gestión de Contactos y Cuentas
- **Organización Jerárquica**: Relación clara entre Cuentas (Empresas) y Contactos (Personas).
- **Directorio Centralizado**: Búsqueda rápida y filtrado avanzado de la base de datos de clientes.

### 🔐 Seguridad y Control
- **Autenticación Robusta**: Gestión de identidad empresarial con soporte para múltiples roles.
- **Aislamiento de Datos**: Arquitectura diseñada para separar lógicamente los datos entre diferentes organizaciones (tenants).

---

## 🛠 Arquitectura Tecnológica

Este proyecto utiliza un stack moderno y de alto rendimiento, seleccionado por su escalabilidad y experiencia de desarrollo.

| Componente | Tecnología | Descripción |
|------------|------------|-------------|
| **Frontend** | ![Next.js](https://img.shields.io/badge/-Next.js_14-black?logo=next.js) ![React](https://img.shields.io/badge/-React_18-61DAFB?logo=react&logoColor=black) | Framework fullstack y librería de UI. |
| **Estilos** | ![Tailwind](https://img.shields.io/badge/-Tailwind_CSS-38B2AC?logo=tailwind-css&logoColor=white) ![Framer](https://img.shields.io/badge/-Framer_Motion-0055FF?logo=framer&logoColor=white) | Sistema de diseño utilitario y animaciones. |
| **Backend** | ![Node](https://img.shields.io/badge/-Node.js-339933?logo=node.js&logoColor=white) | Entorno de ejecución (Server Actions). |
| **Base de Datos** | ![PostgreSQL](https://img.shields.io/badge/-PostgreSQL-336791?logo=postgresql&logoColor=white) | Motor de base de datos relacional robusto. |
| **ORM** | ![Prisma](https://img.shields.io/badge/-Prisma-2D3748?logo=prisma&logoColor=white) | Capa de acceso a datos type-safe. |
| **Auth** | ![Clerk](https://img.shields.io/badge/-Clerk-6C47FF?logo=clerk&logoColor=white) | Gestión completa de usuarios y autenticación. |
| **Contenedores** | ![Docker](https://img.shields.io/badge/-Docker-2496ED?logo=docker&logoColor=white) | Orquestación de servicios locales. |

---

## 📂 Estructura del Proyecto

```bash
saas-crm/
├── 📂 prisma/               # Definición de esquemas y migraciones de BD
│   └── schema.prisma        # Modelo de datos principal
├── 📂 src/
│   ├── 📂 app/              # Rutas de la aplicación (Next.js App Router)
│   │   ├── 📂 dashboard/    # Módulo principal del CRM
│   │   ├── 📂 sign-in/      # Páginas de autenticación
│   │   └── page.tsx         # Landing page / Home
│   ├── 📂 components/       # Componentes de UI reutilizables
│   └── middleware.ts        # Lógica de protección de rutas (Clerk)
├── docker-compose.yml       # Configuración de servicios Docker (Postgres)
├── next.config.mjs          # Configuración de Next.js
└── package.json             # Dependencias y scripts
```

---

## 🗄 Modelo de Datos

El sistema se basa en un modelo relacional normalizado. Las entidades principales son:

- **Organization**: La entidad raíz. Agrupa a usuarios y todos los datos de negocio (Multi-tenancy).
- **User**: Miembros de una organización con roles definidos.
- **Lead**: Prospectos potenciales en etapas tempranas.
- **Account**: Empresas o clientes corporativos establecidos.
- **Contact**: Personas asociadas a una Cuenta.
- **Deal**: Oportunidades de negocio activas vinculadas a una Cuenta.

---

## ⚙️ Requisitos Previos

Antes de comenzar, asegúrese de tener instalado:

1.  **Node.js**: v18 o superior.
2.  **Docker Desktop**: Para ejecutar la base de datos localmente.
3.  **Git**: Para el control de versiones.

---

## 🚀 Guía de Instalación

Siga estos pasos para levantar el entorno de desarrollo localmente:

### 1. Clonar el Repositorio
```bash
git clone https://github.com/su-usuario/saas-crm.git
cd saas-crm
```

### 2. Instalar Dependencias
```bash
npm install
```

### 3. Configurar Base de Datos
Inicie el contenedor de PostgreSQL usando Docker:
```bash
docker-compose up -d
```
Esto levantará una instancia de Postgres en el puerto `5432`.

### 4. Configurar Variables de Entorno
Cree un archivo `.env` en la raíz del proyecto basándose en las necesidades del sistema.

### 5. Sincronizar Base de Datos
Ejecute las migraciones de Prisma para crear las tablas:
```bash
npx prisma migrate dev --name init
```

### 6. Ejecutar el Servidor
```bash
npm run dev
```
Acceda a [http://localhost:3000](http://localhost:3000).

---

## 🔐 Configuración de Entorno

> [!IMORTANT]
> La seguridad es prioritaria. Nunca suba el archivo `.env` al repositorio.

El sistema requiere las siguientes variables en su archivo `.env`:

```env
# Conexión a Base de Datos (URL por defecto de Docker)
DATABASE_URL="postgresql://crm_user:crm_password@localhost:5432/saas_crm?schema=public"

# Autenticación (Clerk)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Rutas de Autenticación
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
```

---

## 📦 Despliegue

El proyecto está optimizado para ser desplegado en **Vercel**:

1.  Suba su código a GitHub.
2.  Importe el repositorio en Vercel.
3.  Configure las variables de entorno en el panel de Vercel (incluyendo una base de datos PostgreSQL de producción, como Vercel Postgres o Neon).
4.  Despliegue.

---

## 🗺 Roadmap

El desarrollo del SaaS CRM es continuo. Próximas funcionalidades planeadas:

- [ ] **Módulo de Pronósticos (AI)**: Predicción de ingresos basada en machine learning.
- [ ] **Integración VoIP**: Llamadas directamente desde el navegador.
- [ ] **App Móvil**: Versión nativa para iOS y Android.
- [ ] **API Pública**: Webhooks y REST API para integraciones externas.

---

© 2026 SaaS CRM Enterprise. Todos los derechos reservados.
