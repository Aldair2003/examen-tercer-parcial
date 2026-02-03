import React, { useState, useEffect } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { MdSchool, MdAssignment, MdCancel, MdNotificationsNone, MdAccessTime, MdDelete, MdDeleteSweep, MdCheckCircle } from 'react-icons/md';

// Animaciones
const slideIn = keyframes`
  from {
    opacity: 0;
    transform: translateX(-30px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
`;

const pulse = keyframes`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.1); opacity: 0.8; }
`;

const shimmer = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

const slideOut = keyframes`
  from {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
  to {
    opacity: 0;
    transform: translateX(30px) scale(0.95);
  }
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-height: 520px;
  overflow-y: auto;
  padding-right: 8px;
  animation: ${fadeIn} 0.5s ease-out;
  
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: ${props => props.isDark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.03)'};
    border-radius: 3px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: ${props => props.isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)'};
    border-radius: 3px;
    
    &:hover {
      background: ${props => props.isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.15)'};
    }
  }
`;

const HeaderBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: ${props => props.isDark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.02)'};
  border-radius: 14px;
  margin-bottom: 8px;
`;

const AlertsCount = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.9rem;
  font-weight: 600;
  color: ${props => props.isDark ? 'rgba(255, 255, 255, 0.8)' : '#334155'};

  span.count {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 28px;
    height: 28px;
    padding: 0 10px;
    background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
    color: white;
    border-radius: 20px;
    font-size: 0.85rem;
    font-weight: 700;
    box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
  }
`;

const ClearAllButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  background: ${props => props.isDark ? 'rgba(244, 63, 94, 0.1)' : 'rgba(244, 63, 94, 0.08)'};
  border: 1px solid ${props => props.isDark ? 'rgba(244, 63, 94, 0.2)' : 'rgba(244, 63, 94, 0.15)'};
  border-radius: 10px;
  color: #f43f5e;
  font-size: 0.8rem;
  font-weight: 600;
  font-family: 'Outfit', sans-serif;
  cursor: pointer;
  transition: all 0.2s ease;

  svg {
    font-size: 18px;
  }

  &:hover {
    background: #f43f5e;
    color: white;
    border-color: #f43f5e;
  }
`;

const AlertCard = styled.div`
  position: relative;
  padding: 20px;
  border-radius: 18px;
  animation: ${props => props.isRemoving ? slideOut : slideIn} 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  animation-delay: ${props => props.index * 0.05}s;
  overflow: hidden;
  transition: all 0.3s ease;
  border: 1px solid transparent;

  ${props => {
    const isDark = props.isDark;
    switch (props.alertType) {
      case 'examen':
        return css`
          background: ${isDark 
            ? 'linear-gradient(145deg, rgba(59, 130, 246, 0.12) 0%, rgba(99, 102, 241, 0.08) 100%)'
            : 'linear-gradient(145deg, rgba(59, 130, 246, 0.1) 0%, rgba(99, 102, 241, 0.05) 100%)'};
          border-color: ${isDark ? 'rgba(59, 130, 246, 0.2)' : 'rgba(59, 130, 246, 0.15)'};
        `;
      case 'tarea':
        return css`
          background: ${isDark 
            ? 'linear-gradient(145deg, rgba(16, 185, 129, 0.12) 0%, rgba(34, 197, 94, 0.08) 100%)'
            : 'linear-gradient(145deg, rgba(16, 185, 129, 0.1) 0%, rgba(34, 197, 94, 0.05) 100%)'};
          border-color: ${isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.15)'};
        `;
      case 'cancelacion':
        return css`
          background: ${isDark 
            ? 'linear-gradient(145deg, rgba(244, 63, 94, 0.12) 0%, rgba(239, 68, 68, 0.08) 100%)'
            : 'linear-gradient(145deg, rgba(244, 63, 94, 0.1) 0%, rgba(239, 68, 68, 0.05) 100%)'};
          border-color: ${isDark ? 'rgba(244, 63, 94, 0.2)' : 'rgba(244, 63, 94, 0.15)'};
        `;
      default:
        return css`
          background: ${isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.02)'};
          border-color: ${isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)'};
        `;
    }
  }}

  &:hover {
    transform: translateX(4px);
    box-shadow: ${props => props.isDark 
      ? '0 8px 24px rgba(0, 0, 0, 0.3)' 
      : '0 8px 24px rgba(0, 0, 0, 0.08)'};
  }
`;

const DeleteButton = styled.button`
  position: absolute;
  top: 14px;
  right: 14px;
  background: ${props => props.isDark ? 'rgba(244, 63, 94, 0.15)' : 'rgba(244, 63, 94, 0.1)'};
  border: none;
  border-radius: 10px;
  padding: 8px;
  cursor: pointer;
  color: #f43f5e;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.7;
  
  &:hover {
    background: #f43f5e;
    color: white;
    opacity: 1;
    transform: scale(1.1);
  }
  
  svg {
    font-size: 18px;
  }
`;

const AlertHeader = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 14px;
  margin-bottom: 14px;
`;

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: 14px;
  font-size: 22px;
  flex-shrink: 0;
  position: relative;
  
  ${props => {
    switch (props.alertType) {
      case 'examen':
        return css`
          background: linear-gradient(135deg, #3b82f6 0%, #6366f1 100%);
          color: white;
          box-shadow: 0 6px 16px rgba(59, 130, 246, 0.35);
        `;
      case 'tarea':
        return css`
          background: linear-gradient(135deg, #10b981 0%, #22c55e 100%);
          color: white;
          box-shadow: 0 6px 16px rgba(16, 185, 129, 0.35);
        `;
      case 'cancelacion':
        return css`
          background: linear-gradient(135deg, #f43f5e 0%, #ef4444 100%);
          color: white;
          box-shadow: 0 6px 16px rgba(244, 63, 94, 0.35);
        `;
      default:
        return css`
          background: #64748b;
          color: white;
        `;
    }
  }}

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 14px;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, transparent 50%);
  }
`;

const HeaderInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 0;
  padding-right: 40px;
`;

const AlertType = styled.span`
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  
  ${props => {
    switch (props.alertType) {
      case 'examen': return css`color: #3b82f6;`;
      case 'tarea': return css`color: #10b981;`;
      case 'cancelacion': return css`color: #f43f5e;`;
      default: return css`color: #64748b;`;
    }
  }}
`;

const AlertTitle = styled.h4`
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
  color: ${props => props.isDark ? '#ffffff' : '#0f172a'};
  line-height: 1.3;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`;

const AlertMessage = styled.p`
  margin: 0 0 14px 0;
  font-size: 0.92rem;
  line-height: 1.6;
  font-weight: 500;
  color: ${props => props.isDark ? 'rgba(255, 255, 255, 0.7)' : '#475569'};
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
`;

const AlertFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid ${props => props.isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.04)'};
`;

const Timestamp = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  color: ${props => props.isDark ? 'rgba(255, 255, 255, 0.4)' : '#94a3b8'};
  font-size: 0.8rem;
  font-weight: 500;

  svg {
    font-size: 16px;
  }
`;

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  background: ${props => props.isDark ? 'rgba(34, 197, 94, 0.15)' : 'rgba(34, 197, 94, 0.1)'};
  color: #22c55e;

  svg {
    font-size: 12px;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px 30px;
  color: ${props => props.isDark ? 'rgba(255, 255, 255, 0.4)' : '#64748b'};
  background: ${props => props.isDark 
    ? 'linear-gradient(145deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 255, 255, 0.01) 100%)'
    : 'linear-gradient(145deg, rgba(0, 0, 0, 0.02) 0%, rgba(0, 0, 0, 0.01) 100%)'};
  border-radius: 20px;
  border: 2px dashed ${props => props.isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)'};
  animation: ${fadeIn} 0.5s ease-out;
`;

const EmptyIcon = styled.div`
  font-size: 72px;
  margin-bottom: 20px;
  animation: ${float} 3s ease-in-out infinite;
  color: ${props => props.isDark ? 'rgba(255, 255, 255, 0.2)' : '#cbd5e1'};
  
  svg {
    filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.1));
  }
`;

const EmptyTitle = styled.div`
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 10px;
  color: ${props => props.isDark ? 'rgba(255, 255, 255, 0.7)' : '#334155'};
`;

const EmptyDescription = styled.div`
  font-size: 0.95rem;
  color: ${props => props.isDark ? 'rgba(255, 255, 255, 0.4)' : '#64748b'};
  line-height: 1.6;
`;

const LiveIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: ${props => props.isDark ? 'rgba(99, 102, 241, 0.15)' : 'rgba(99, 102, 241, 0.1)'};
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #6366f1;

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    background: #6366f1;
    border-radius: 50%;
    animation: ${pulse} 1.5s ease-in-out infinite;
  }
`;

// Función helper para formatear timestamp
const formatTimestamp = (timestamp) => {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Ahora mismo';
  if (diffMins < 60) return `Hace ${diffMins} min`;
  if (diffHours < 24) return `Hace ${diffHours}h`;
  if (diffDays < 7) return `Hace ${diffDays} días`;
  
  return date.toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// Función para cargar alertas del localStorage
const loadAlertsFromStorage = () => {
  try {
    const stored = localStorage.getItem('academicAlerts');
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Error loading alerts:', e);
  }
  return [];
};

function AlertDashboard({ isDark = true }) {
  const [alerts, setAlerts] = useState(() => loadAlertsFromStorage());
  const [removingId, setRemovingId] = useState(null);

  useEffect(() => {
    // Escuchar eventos de alertas académicas (comunicación desacoplada - misma pestaña)
    const handleAlert = (event) => {
      const { id, type, title, description, timestamp } = event.detail;
      const newAlert = { id, type, title, description, timestamp };
      setAlerts(prev => {
        // Evitar duplicados
        if (prev.some(a => a.id === id)) return prev;
        return [newAlert, ...prev];
      });
    };

    // Escuchar cambios en localStorage (otras pestañas)
    const handleStorageChange = (event) => {
      if (event.key === 'academicAlerts') {
        setAlerts(loadAlertsFromStorage());
      }
    };

    window.addEventListener('academicAlert', handleAlert);
    window.addEventListener('storage', handleStorageChange);

    // Cleanup
    return () => {
      window.removeEventListener('academicAlert', handleAlert);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const deleteAlert = (id) => {
    setRemovingId(id);
    setTimeout(() => {
      setAlerts(prev => {
        const updated = prev.filter(alert => alert.id !== id);
        // Actualizar localStorage
        localStorage.setItem('academicAlerts', JSON.stringify(updated));
        return updated;
      });
      setRemovingId(null);
    }, 400);
  };

  const clearAllAlerts = () => {
    setAlerts([]);
    localStorage.setItem('academicAlerts', JSON.stringify([]));
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case 'examen': return <MdSchool />;
      case 'tarea': return <MdAssignment />;
      case 'cancelacion': return <MdCancel />;
      default: return <MdNotificationsNone />;
    }
  };

  const getAlertTypeName = (type) => {
    switch (type) {
      case 'examen': return 'Examen';
      case 'tarea': return 'Tarea';
      case 'cancelacion': return 'Cancelación';
      default: return 'Alerta';
    }
  };

  if (alerts.length === 0) {
    return (
      <Container isDark={isDark}>
        <EmptyState isDark={isDark}>
          <EmptyIcon isDark={isDark}>
            <MdNotificationsNone />
          </EmptyIcon>
          <EmptyTitle isDark={isDark}>No hay alertas activas</EmptyTitle>
          <EmptyDescription isDark={isDark}>
            Las notificaciones aparecerán aquí<br />
            cuando se envíen desde el panel de emisión.
          </EmptyDescription>
        </EmptyState>
      </Container>
    );
  }

  return (
    <Container isDark={isDark}>
      <HeaderBar isDark={isDark}>
        <AlertsCount isDark={isDark}>
          <span className="count">{alerts.length}</span>
          Alerta{alerts.length !== 1 ? 's' : ''} activa{alerts.length !== 1 ? 's' : ''}
        </AlertsCount>
        <ClearAllButton isDark={isDark} onClick={clearAllAlerts}>
          <MdDeleteSweep />
          Limpiar
        </ClearAllButton>
      </HeaderBar>

      {alerts.map((alert, index) => (
        <AlertCard 
          key={alert.id} 
          alertType={alert.type}
          isDark={isDark}
          index={index}
          isRemoving={removingId === alert.id}
        >
          <DeleteButton isDark={isDark} onClick={() => deleteAlert(alert.id)} title="Eliminar alerta">
            <MdDelete />
          </DeleteButton>
          <AlertHeader>
            <IconWrapper alertType={alert.type}>
              {getAlertIcon(alert.type)}
            </IconWrapper>
            <HeaderInfo>
              <AlertType alertType={alert.type}>{getAlertTypeName(alert.type)}</AlertType>
              <AlertTitle isDark={isDark}>{alert.title}</AlertTitle>
            </HeaderInfo>
          </AlertHeader>
          <AlertMessage isDark={isDark}>{alert.description}</AlertMessage>
          <AlertFooter isDark={isDark}>
            <Timestamp isDark={isDark}>
              <MdAccessTime />
              {formatTimestamp(alert.timestamp)}
            </Timestamp>
            <StatusBadge isDark={isDark}>
              <MdCheckCircle />
              Activa
            </StatusBadge>
          </AlertFooter>
        </AlertCard>
      ))}
    </Container>
  );
}

export default AlertDashboard;
