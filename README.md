# 🎓 Sistema de Alertas Académicas - Arquitectura Microfrontend

## 📋 Descripción

Sistema de alertas académicas implementado con **arquitectura de microfrontends** usando:
- ✅ **Module Federation** (Webpack 5)
- ✅ **Styled Components** (estilos encapsulados)
- ✅ **Custom Events** (comunicación desacoplada)
- ✅ **pnpm** (gestor de paquetes)
- ✅ **React 18**

## 🏗️ Arquitectura

### Host (Puerto 3000)
Aplicación contenedora que:
- Carga los microfrontends remotos
- Muestra la estructura general
- No contiene lógica de negocio

### Microfrontend A - Alert Sender (Puerto 3001)
**Función:** Emitir alertas académicas
- Botones: Examen, Tarea, Clase cancelada
- Emite eventos usando Custom Events
- Estilos con styled-components

### Microfrontend B - Alert Dashboard (Puerto 3002)
**Función:** Mostrar alertas activas
- Escucha eventos de alertas
- Muestra tipo y mensaje
- Estilos condicionales:
  - 🔵 Examen → Azul
  - 🟢 Tarea → Verde
  - 🔴 Cancelación → Rojo

## 🚀 Instalación y Ejecución

### Opción 1: Script Automático (Recomendado) ⚡

#### 1. Instalar pnpm (si no lo tienes)
```powershell
npm install -g pnpm
```

#### 2. Ejecutar script automático
```powershell
.\start-all.ps1
```

Este script:
- ✅ Instala todas las dependencias automáticamente
- ✅ Inicia los 3 microfrontends en terminales separadas
- ✅ Abre el navegador automáticamente en http://localhost:3000

---

### Opción 2: Ejecución Manual con pnpm workspace

#### 1. Instalar pnpm (si no lo tienes)
```powershell
npm install -g pnpm
```

#### 2. Instalar todas las dependencias desde la raíz
```powershell
# En la raíz del proyecto
pnpm install
```

#### 3. Ejecutar microfrontends individuales

**Opción A - Terminales separadas:**

Terminal 1 - Alert Sender:
```powershell
pnpm --filter alert-sender start
```

Terminal 2 - Alert Dashboard:
```powershell
pnpm --filter alert-dashboard start
```

Terminal 3 - Host:
```powershell
pnpm --filter host start
```

**Opción B - Scripts del package.json raíz:**
```powershell
pnpm dev:sender      # Inicia Alert Sender
pnpm dev:dashboard   # Inicia Alert Dashboard
pnpm dev:host        # Inicia Host
```

#### 4. Abrir en el navegador
- **🏠 Host Application (Principal):** http://localhost:3000
- **📤 Alert Sender (standalone):** http://localhost:3001
- **📊 Alert Dashboard (standalone):** http://localhost:3002

---

### Comandos Útiles de pnpm

```powershell
# Instalar dependencias en todos los proyectos
pnpm install

# Construir todos los proyectos
pnpm build:all

# Limpiar node_modules de todos los proyectos
pnpm clean

# Ver información del workspace
pnpm list -r
```

## 📦 Estructura del Proyecto

```
examentercerparcial/
├── host/                          # Aplicación Host
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── index.js
│   │   └── App.jsx
│   ├── package.json
│   └── webpack.config.js
│
├── alert-sender/                  # Microfrontend: Emisor de Alertas
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── index.js
│   │   └── AlertSender.jsx
│   ├── package.json
│   └── webpack.config.js
│
└── alert-dashboard/               # Microfrontend: Dashboard de Alertas
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── index.js
    │   └── AlertDashboard.jsx
    ├── package.json
    └── webpack.config.js
```

## 🔧 Tecnologías Utilizadas

- **React 18.2.0** - Framework UI
- **Webpack 5** - Module Federation
- **Styled Components 6.1.8** - Estilos encapsulados
- **Babel** - Transpilador
- **pnpm** - Gestor de paquetes eficiente

## 🎯 Características Implementadas

### ✅ Parte 1 - Microfrontends Independientes
- Host en puerto 3000
- Alert Sender en puerto 3001
- Alert Dashboard en puerto 3002
- Carga dinámica usando Module Federation

### ✅ Parte 2 - Estilos Encapsulados
- 100% styled-components
- Sin CSS global
- Estilos aislados entre microfrontends
- Animaciones y transiciones

### ✅ Parte 3 - Comunicación Desacoplada
- Custom Events API del navegador
- Evento: `academicAlert`
- Bajo acoplamiento entre MFEs
- Actualización inmediata del dashboard

## 🔄 Flujo de Comunicación

1. Usuario hace clic en un botón de **Alert Sender**
2. Se emite un Custom Event `academicAlert` con:
   - `type`: tipo de alerta
   - `message`: mensaje descriptivo
   - `timestamp`: fecha y hora
3. **Alert Dashboard** escucha el evento
4. Actualiza su estado y muestra la alerta
5. Aplica estilos condicionales según el tipo

## 📸 Capturas de Pantalla

Para obtener capturas de pantalla:
1. Abre http://localhost:3000 en el navegador
2. Haz clic en los diferentes botones
3. Observa cómo cambian los colores en el dashboard

## 🎓 Conceptos Demostrados

- **Microfrontends:** Aplicaciones independientes que se integran
- **Module Federation:** Carga remota de módulos en tiempo de ejecución
- **Encapsulación:** Estilos aislados con styled-components
- **Desacoplamiento:** Comunicación mediante eventos sin dependencias directas
- **Monorepo:** Múltiples proyectos en un solo repositorio

## 👨‍💻 Autor

Victor - Evaluación Tercer Parcial
Arquitectura Microfrontend

## 📄 Licencia

Proyecto académico - 2026
