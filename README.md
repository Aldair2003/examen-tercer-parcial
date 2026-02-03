# 🎓 Sistema de Alertas Académicas - Arquitectura Microfrontend

[![React](https://img.shields.io/badge/React-18.2.0-61dafb?logo=react)](https://reactjs.org/)
[![Webpack](https://img.shields.io/badge/Webpack-5-8dd6f9?logo=webpack)](https://webpack.js.org/)
[![Styled Components](https://img.shields.io/badge/Styled--Components-6.1.8-db7093?logo=styled-components)](https://styled-components.com/)
[![pnpm](https://img.shields.io/badge/pnpm-workspace-f69220?logo=pnpm)](https://pnpm.io/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

## 📋 Descripción

Sistema completo de gestión de alertas académicas construido con **arquitectura de microfrontends** moderna. Implementa patrones avanzados de comunicación entre aplicaciones independientes con un diseño profesional y responsivo.

### 🛠️ Stack Tecnológico

- ✅ **Module Federation (Webpack 5)** - Carga dinámica de microfrontends
- ✅ **React 18** - Biblioteca principal de UI con Hooks
- ✅ **Styled Components** - CSS-in-JS con estilos encapsulados y temas
- ✅ **Custom Events + LocalStorage** - Comunicación desacoplada entre microfrontends
- ✅ **React Icons** - Iconografía moderna y consistente
- ✅ **pnpm Workspace** - Gestión eficiente de monorepo
- ✅ **Babel** - Transpilación de JSX y ES6+

## 🏗️ Arquitectura del Sistema

Este proyecto implementa una arquitectura de **microfrontends** donde cada aplicación es independiente y se comunica mediante eventos personalizados.

```
┌─────────────────────────────────────────────────────────┐
│                    HOST (Puerto 3000)                   │
│                  Aplicación Contenedora                 │
│                                                         │
│  ┌────────────────────┐    ┌─────────────────────────┐│
│  │  Alert Sender      │    │  Alert Dashboard        ││
│  │  (Puerto 3001)     │───▶│  (Puerto 3002)          ││
│  │                    │    │                         ││
│  │  📤 Envía alertas  │    │  📊 Muestra alertas     ││
│  └────────────────────┘    └─────────────────────────┘│
│                                                         │
│          Comunicación: Custom Events + LocalStorage    │
└─────────────────────────────────────────────────────────┘
```

### 🏠 Host Application (Puerto 3000)
**Responsabilidad:** Aplicación contenedora principal

- 🎯 Carga y coordina los microfrontends remotos
- 🎨 Proporciona el layout y tema global (dark/light mode)
- 🔄 Gestiona el estado global de la UI
- 📱 Diseño responsivo adaptable
- 🌓 Sistema de temas (modo claro/oscuro)
- ⚡ Lazy loading de módulos remotos

**Configuración Module Federation:**
```javascript
remotes: {
  alertSender: 'alertSender@http://localhost:3001/remoteEntry.js',
  alertDashboard: 'alertDashboard@http://localhost:3002/remoteEntry.js'
}
```

### 📤 Alert Sender (Puerto 3001)
**Responsabilidad:** Microfrontend emisor de alertas

**Características:**
- 🎯 **3 tipos de alertas académicas:**
  - 📘 **Examen** → Notificaciones de evaluaciones próximas
  - 📝 **Tarea** → Recordatorios de asignaciones pendientes
  - ❌ **Clase Cancelada** → Avisos de suspensión de clases

- 📋 **Formulario dinámico** con validación en tiempo real
- ✅ **Feedback visual** con animaciones de éxito
- 🎨 **Botones temáticos** con efectos hover y ripple
- 📡 **Emisión de eventos** usando Custom Events API
- 💾 **Persistencia** en LocalStorage
- 🔔 **Notificaciones** entre pestañas usando Storage Events

### 📊 Alert Dashboard (Puerto 3002)
**Responsabilidad:** Microfrontend visualizador de alertas

**Características:**
- 👂 **Escucha eventos** de alertas en tiempo real
- 📋 **Lista de alertas** con scroll infinito
- 🎨 **Codificación por colores:**
  - 🔵 **Azul** (#3b82f6) → Exámenes
  - 🟢 **Verde** (#22c55e) → Tareas
  - � **Rojo** (#ef4444) → Cancelaciones

- ⏰ **Timestamps** formatados con fecha/hora
- 🗑️ **Eliminación individual** de alertas
- 🧹 **Limpieza masiva** (Clear All)
- � **Contador** de alertas activas
- 💾 **Sincronización** automática con LocalStorage
- 📱 **Responsive** con scroll personalizado

## 🚀 Instalación y Ejecución

### Requisitos Previos
- Node.js >= 16.0.0
- pnpm >= 8.0.0
- Navegador web moderno (Chrome, Firefox, Edge, Safari)

### Opción 1: Instalación Manual Paso a Paso 🛠️

#### 1. Instalar pnpm globalmente (si no lo tienes)
```powershell
npm install -g pnpm
```

#### 2. Clonar el repositorio
```powershell
git clone https://github.com/Aldair2003/examen-tercer-parcial.git
cd examen-tercer-parcial
```

#### 3. Instalar todas las dependencias desde la raíz
```powershell
pnpm install
```
Este comando instalará las dependencias de todos los workspaces (host, alert-sender, alert-dashboard) gracias a la configuración de `pnpm-workspace.yaml`.

#### 4. Ejecutar los microfrontends

**Opción A - Usando scripts del package.json raíz (Recomendado):**

Abre **3 terminales** diferentes y ejecuta:

**Terminal 1 - Alert Sender:**
```powershell
pnpm dev:sender
```

**Terminal 2 - Alert Dashboard:**
```powershell
pnpm dev:dashboard
```

**Terminal 3 - Host:**
```powershell
pnpm dev:host
```

**Opción B - Usando filtros de pnpm:**

**Terminal 1:**
```powershell
pnpm --filter alert-sender start
```

**Terminal 2:**
```powershell
pnpm --filter alert-dashboard start
```

**Terminal 3:**
```powershell
pnpm --filter host start
```

#### 5. Abrir en el navegador
- **🏠 Aplicación Principal (Host):** http://localhost:3000
- **📤 Alert Sender (standalone):** http://localhost:3001
- **📊 Alert Dashboard (standalone):** http://localhost:3002

> **💡 Nota:** Es necesario que los 3 servidores estén corriendo simultáneamente para que la aplicación funcione correctamente debido a Module Federation.

---





## 🔧 Comandos Útiles

### Gestión de Dependencias
```powershell
# Instalar todas las dependencias del workspace
pnpm install

# Agregar dependencia a un microfrontend específico
pnpm --filter host add nombre-paquete
pnpm --filter alert-sender add nombre-paquete
pnpm --filter alert-dashboard add nombre-paquete

# Ver todas las dependencias del workspace
pnpm list -r

# Actualizar dependencias
pnpm update -r
```

### Build y Producción
```powershell
# Construir todos los proyectos para producción
pnpm build:all

# Construir un proyecto específico
pnpm --filter host build
pnpm --filter alert-sender build
pnpm --filter alert-dashboard build
```

### Limpieza
```powershell
# Limpiar node_modules de todos los proyectos
pnpm clean

# Limpiar cache de pnpm
pnpm store prune
```

---

## 📦 Estructura del Proyecto

```
examen-tercer-parcial/
│
├── 📁 host/                           # 🏠 Aplicación Host (Puerto 3000)
│   ├── public/
│   │   └── index.html                # HTML principal
│   ├── src/
│   │   ├── index.js                  # Entry point
│   │   ├── bootstrap.js              # Bootstrap Module Federation
│   │   └── App.jsx                   # Componente principal con layout y temas
│   ├── package.json                  # Dependencias del host
│   └── webpack.config.js             # Configuración MF como host
│
├── 📁 alert-sender/                   # 📤 Microfrontend Emisor (Puerto 3001)
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── index.js                  # Entry point
│   │   ├── bootstrap.js              # Bootstrap Module Federation
│   │   └── AlertSender.jsx           # Componente emisor de alertas
│   ├── package.json                  # Dependencias del emisor
│   └── webpack.config.js             # Configuración MF como remote
│
├── 📁 alert-dashboard/                # 📊 Microfrontend Dashboard (Puerto 3002)
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── index.js                  # Entry point
│   │   ├── bootstrap.js              # Bootstrap Module Federation
│   │   └── AlertDashboard.jsx        # Componente visualizador de alertas
│   ├── package.json                  # Dependencias del dashboard
│   └── webpack.config.js             # Configuración MF como remote
│
├── 📄 package.json                    # Package.json raíz del workspace
├── 📄 pnpm-workspace.yaml            # Configuración del workspace
├── 📄 pnpm-lock.yaml                 # Lockfile de pnpm
└── 📄 README.md                      # Este archivo
```

### Archivos Clave

#### `pnpm-workspace.yaml`
```yaml
packages:
  - 'host'
  - 'alert-sender'
  - 'alert-dashboard'
```

#### `host/webpack.config.js` (Fragmento)
```javascript
new ModuleFederationPlugin({
  name: 'host',
  remotes: {
    alertSender: 'alertSender@http://localhost:3001/remoteEntry.js',
    alertDashboard: 'alertDashboard@http://localhost:3002/remoteEntry.js',
  },
  shared: {
    react: { singleton: true, requiredVersion: '^18.2.0' },
    'react-dom': { singleton: true, requiredVersion: '^18.2.0' },
    'styled-components': { singleton: true, requiredVersion: '^6.1.8' },
  },
})
```

---

## 🎨 Características Visuales

### Temas
- 🌞 **Modo Claro:** Fondo claro, texto oscuro
- 🌙 **Modo Oscuro:** Fondo oscuro, texto claro
- 🔄 **Toggle animado** en el header

### Animaciones Implementadas
- ✨ **Fade In/Out** - Entrada y salida suave
- 📊 **Slide Up/Down** - Deslizamiento vertical
- 💫 **Shimmer** - Efecto de brillo
- 🌊 **Ripple** - Ondas al hacer clic en botones
- 🎯 **Float** - Movimiento flotante
- ⚡ **Pulse** - Pulso de énfasis
- 🌈 **Gradient Flow** - Gradientes animados

### Responsive Design
- 📱 **Mobile First**
- 💻 **Desktop Optimizado**
- 📐 **Grid Adaptativo**
- 🔄 **Scroll Personalizado**

---

## 🔄 Flujo de Comunicación entre Microfrontends

```
┌─────────────────────────────────────────────────────────────┐
│                    FLUJO DE EVENTOS                          │
└─────────────────────────────────────────────────────────────┘

1️⃣ Usuario interactúa con Alert Sender
   └─► Selecciona tipo de alerta (Examen/Tarea/Cancelación)
   └─► Ingresa título y descripción
   └─► Click en botón "Enviar Alerta"

2️⃣ Alert Sender procesa y emite evento
   └─► Crea objeto con: id, type, title, description, timestamp
   └─► Guarda en LocalStorage para persistencia
   └─► Dispara CustomEvent('academicAlert', { detail: alertData })
   └─► Emite StorageEvent para otras pestañas

3️⃣ Alert Dashboard escucha y reacciona
   └─► useEffect con listener de 'academicAlert'
   └─► useEffect con listener de 'storage'
   └─► Actualiza estado interno [alerts, setAlerts]
   └─► Re-renderiza lista de alertas

4️⃣ Usuario visualiza la alerta
   └─► Animación de entrada (slide-in)
   └─► Color según tipo de alerta
   └─► Timestamp formateado
   └─► Opciones: Eliminar individual o Clear All
```

### Código de Comunicación

**Emisión (Alert Sender):**
```javascript
const emitAlert = (alertType, title, description) => {
  const newAlert = {
    id: Date.now(),
    type: alertType,
    title: title,
    description: description,
    timestamp: new Date().toISOString(),
  };
  
  // LocalStorage para persistencia
  const existingAlerts = JSON.parse(localStorage.getItem('academicAlerts') || '[]');
  existingAlerts.unshift(newAlert);
  localStorage.setItem('academicAlerts', JSON.stringify(existingAlerts));
  
  // Custom Event para misma pestaña
  const event = new CustomEvent('academicAlert', { detail: newAlert });
  window.dispatchEvent(event);
  
  // Storage Event para otras pestañas
  window.dispatchEvent(new StorageEvent('storage', {
    key: 'academicAlerts',
    newValue: JSON.stringify(existingAlerts)
  }));
};
```

**Recepción (Alert Dashboard):**
```javascript
useEffect(() => {
  // Cargar alertas desde localStorage
  const stored = localStorage.getItem('academicAlerts');
  if (stored) {
    setAlerts(JSON.parse(stored));
  }

  // Escuchar eventos de alertas
  const handleAlert = (event) => {
    setAlerts(prev => [event.detail, ...prev]);
  };

  // Escuchar cambios en otras pestañas
  const handleStorage = (event) => {
    if (event.key === 'academicAlerts') {
      setAlerts(JSON.parse(event.newValue || '[]'));
    }
  };

  window.addEventListener('academicAlert', handleAlert);
  window.addEventListener('storage', handleStorage);

  return () => {
    window.removeEventListener('academicAlert', handleAlert);
    window.removeEventListener('storage', handleStorage);
  };
}, []);
```

---

## 🎯 Características Implementadas

### ✅ Requisitos del Proyecto

#### Parte 1: Arquitectura Microfrontend
- ✅ **3 aplicaciones independientes** (host, alert-sender, alert-dashboard)
- ✅ **Module Federation (Webpack 5)** configurado correctamente
- ✅ **Puertos específicos:** 3000 (host), 3001 (sender), 3002 (dashboard)
- ✅ **Carga dinámica** de microfrontends remotos
- ✅ **Shared dependencies** (React, ReactDOM, Styled-Components)

#### Parte 2: Estilos Encapsulados
- ✅ **100% Styled Components** en todos los microfrontends
- ✅ **Sin CSS global ni archivos .css**
- ✅ **Estilos aislados** entre microfrontends
- ✅ **Temas dinámicos** (dark/light mode)
- ✅ **Animaciones** con keyframes
- ✅ **Responsive design** adaptable

#### Parte 3: Comunicación Desacoplada
- ✅ **Custom Events API** del navegador
- ✅ **Evento personalizado:** `academicAlert`
- ✅ **Sin dependencias directas** entre microfrontends
- ✅ **Persistencia** con LocalStorage
- ✅ **Sincronización** entre pestañas con Storage Events
- ✅ **3 tipos de alertas:** Examen, Tarea, Cancelación

### 🌟 Características Adicionales

- 🎨 **Sistema de temas** completo (claro/oscuro)
- � **Diseño responsive** para móviles y desktop
- ✨ **Animaciones fluidas** y profesionales
- 🔔 **Notificaciones persistentes** entre sesiones
- 🗑️ **Gestión de alertas** (eliminar individual o todas)
- ⏰ **Timestamps** con formato de fecha/hora
- 📊 **Contador** de alertas activas
- 🎭 **Estados visuales** (vacío, cargando, con contenido)
- 🌊 **Efectos interactivos** (hover, ripple, shimmer)
- 📦 **Monorepo con pnpm** workspace

---

## 🚀 Tecnologías y Herramientas

### Frontend
| Tecnología | Versión | Propósito |
|-----------|---------|-----------|
| React | 18.2.0 | Biblioteca UI principal |
| React DOM | 18.2.0 | Renderizado en el DOM |
| Styled Components | 6.1.8 | CSS-in-JS con temas |
| React Icons | 5.5.0 | Iconografía moderna |

### Build Tools
| Tecnología | Versión | Propósito |
|-----------|---------|-----------|
| Webpack | 5.90.1 | Bundler y Module Federation |
| Webpack Dev Server | 4.15.1 | Servidor de desarrollo |
| Babel | 7.23.9 | Transpilador JSX/ES6+ |
| HTML Webpack Plugin | 5.6.0 | Generación de HTML |

### Package Manager
| Tecnología | Versión | Propósito |
|-----------|---------|-----------|
| pnpm | >= 8.0.0 | Gestión eficiente de paquetes |
| pnpm workspace | - | Monorepo management |

---

## 📝 Conceptos Clave Demostrados

### 1️⃣ Module Federation
Module Federation de Webpack 5 permite que múltiples aplicaciones JavaScript independientes trabajen juntas, compartiendo código en tiempo de ejecución.

**Ventajas:**
- ✅ Carga bajo demanda de módulos remotos
- ✅ Compartición de dependencias (evita duplicados)
- ✅ Despliegue independiente de cada microfrontend
- ✅ Versionado flexible

### 2️⃣ Styled Components
CSS-in-JS que permite escribir CSS dentro de componentes JavaScript con alcance local.

**Ventajas:**
- ✅ Estilos encapsulados (no hay colisiones)
- ✅ Props dinámicos para estilos condicionales
- ✅ Temas globales con ThemeProvider
- ✅ Mejor experiencia de desarrollo

### 3️⃣ Custom Events
API nativa del navegador para comunicación entre componentes sin acoplamiento.

**Ventajas:**
- ✅ Desacoplamiento total entre emisor y receptor
- ✅ No requiere librerías externas
- ✅ Patrón Publisher-Subscriber
- ✅ Múltiples receptores posibles

### 4️⃣ pnpm Workspaces
Sistema de monorepo que gestiona múltiples proyectos relacionados.

**Ventajas:**
- ✅ Instalación más rápida que npm/yarn
- ✅ Menor uso de espacio en disco
- ✅ Hoisting seguro de dependencias
- ✅ Scripts centralizados

---

## 🐛 Solución de Problemas

### Error: "Cannot find module 'alertSender/AlertSender'"

**Causa:** El microfrontend Alert Sender no está corriendo en el puerto 3001.

**Solución:**
```powershell
# Asegúrate de tener los 3 servidores corriendo
pnpm dev:sender     # Terminal 1
pnpm dev:dashboard  # Terminal 2
pnpm dev:host       # Terminal 3
```

### Error: "pnpm: command not found"

**Causa:** pnpm no está instalado globalmente.

**Solución:**
```powershell
npm install -g pnpm
```

### Las alertas no se muestran en el Dashboard

**Causa:** Problema de sincronización o eventos.

**Solución:**
1. Abre la consola del navegador (F12)
2. Verifica que no haya errores
3. Comprueba que los 3 servidores estén corriendo
4. Limpia el localStorage: `localStorage.clear()`
5. Recarga la página (Ctrl + F5)

### Error de CORS

**Causa:** Problema de configuración de Webpack Dev Server.

**Solución:** Ya está configurado en `webpack.config.js`:
```javascript
devServer: {
  headers: {
    'Access-Control-Allow-Origin': '*',
  },
}
```

### Estilos no se aplican correctamente

**Causa:** Conflicto con extensiones del navegador o cache.

**Solución:**
1. Desactiva extensiones de tema oscuro
2. Limpia cache del navegador
3. Recarga con Ctrl + Shift + R

---

## 📚 Recursos de Aprendizaje

### Documentación Oficial
- [Webpack Module Federation](https://webpack.js.org/concepts/module-federation/)
- [React Documentation](https://react.dev/)
- [Styled Components Docs](https://styled-components.com/docs)
- [pnpm Documentation](https://pnpm.io/)
- [Custom Events API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/CustomEvent)

### Tutoriales Recomendados
- [Module Federation Examples](https://github.com/module-federation/module-federation-examples)
- [Microfrontends.info](https://microfrontends.info/)

---

## 🤝 Contribuciones

Este es un proyecto académico para evaluación del tercer parcial. 

Si deseas experimentar o mejorar:
1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto es de uso académico - 2026

---

## 👨‍💻 Autor

**Victor (Aldair2003)**  
Proyecto: Examen Tercer Parcial  
Tema: Arquitectura de Microfrontends con Module Federation  
Repositorio: [https://github.com/Aldair2003/examen-tercer-parcial](https://github.com/Aldair2003/examen-tercer-parcial)

---

## 🎓 Información Académica

**Institución:** [Tu Institución]  
**Materia:** Arquitectura de Software / Desarrollo Web Avanzado  
**Periodo:** Tercer Parcial - 2026  
**Evaluación:** Implementación de Microfrontends

---

## ⭐ Agradecimientos

- Equipo de Webpack por Module Federation
- Comunidad de React
- Styled Components team
- pnpm contributors

---

## 📞 Contacto

Si tienes preguntas sobre el proyecto:
- GitHub: [@Aldair2003](https://github.com/Aldair2003)
- Repositorio: [examen-tercer-parcial](https://github.com/Aldair2003/examen-tercer-parcial)

---

<div align="center">

**⭐ Si te gustó este proyecto, dale una estrella en GitHub ⭐**

Made with ❤️ using React + Module Federation

</div>
