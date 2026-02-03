import React, { useState, useEffect } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { MdSchool, MdAssignment, MdCancel, MdSend, MdClose, MdCheck, MdAdd } from 'react-icons/md';

// Sistema de comunicación desacoplado usando Custom Events + localStorage para persistencia entre pestañas
const emitAlert = (alertType, title, description) => {
  const newAlert = {
    id: Date.now(),
    type: alertType,
    title: title,
    description: description,
    timestamp: new Date().toISOString(),
  };
  
  // Guardar en localStorage para persistencia
  const existingAlerts = JSON.parse(localStorage.getItem('academicAlerts') || '[]');
  existingAlerts.unshift(newAlert);
  localStorage.setItem('academicAlerts', JSON.stringify(existingAlerts));
  
  // Emitir evento para la misma pestaña
  const event = new CustomEvent('academicAlert', { detail: newAlert });
  window.dispatchEvent(event);
  
  // Notificar a otras pestañas usando storage event
  window.dispatchEvent(new StorageEvent('storage', {
    key: 'academicAlerts',
    newValue: JSON.stringify(existingAlerts)
  }));

  return newAlert;
};

const fadeIn = keyframes`
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
`;

const slideUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const shimmer = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

const ripple = keyframes`
  0% { transform: scale(0); opacity: 0.6; }
  100% { transform: scale(4); opacity: 0; }
`;

const checkmark = keyframes`
  0% { stroke-dashoffset: 50; }
  100% { stroke-dashoffset: 0; }
`;

const successPulse = keyframes`
  0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.4); }
  50% { transform: scale(1.02); box-shadow: 0 0 0 15px rgba(34, 197, 94, 0); }
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  animation: ${slideUp} 0.5s ease-out;
`;

const Description = styled.p`
  color: ${props => props.isDark ? 'rgba(255, 255, 255, 0.5)' : '#64748b'};
  font-size: 0.95rem;
  margin: 0 0 8px 0;
  text-align: center;
  font-weight: 500;
  line-height: 1.6;
  padding: 0 16px;
`;

const ButtonGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

const AlertButton = styled.button`
  position: relative;
  padding: 20px 16px;
  font-size: 0.95rem;
  font-weight: 600;
  border: none;
  border-radius: 18px;
  cursor: pointer;
  color: white;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  font-family: 'Outfit', sans-serif;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  min-height: 130px;

  ${props => {
    switch (props.alertType) {
      case 'examen':
        return css`
          background: linear-gradient(145deg, #3b82f6 0%, #1d4ed8 100%);
          box-shadow: 0 8px 24px rgba(59, 130, 246, 0.35);
          
          &:hover {
            background: linear-gradient(145deg, #2563eb 0%, #1e40af 100%);
            box-shadow: 0 12px 32px rgba(59, 130, 246, 0.45);
          }
        `;
      case 'tarea':
        return css`
          background: linear-gradient(145deg, #10b981 0%, #059669 100%);
          box-shadow: 0 8px 24px rgba(16, 185, 129, 0.35);
          
          &:hover {
            background: linear-gradient(145deg, #059669 0%, #047857 100%);
            box-shadow: 0 12px 32px rgba(16, 185, 129, 0.45);
          }
        `;
      case 'cancelacion':
        return css`
          background: linear-gradient(145deg, #f43f5e 0%, #e11d48 100%);
          box-shadow: 0 8px 24px rgba(244, 63, 94, 0.35);
          
          &:hover {
            background: linear-gradient(145deg, #e11d48 0%, #be123c 100%);
            box-shadow: 0 12px 32px rgba(244, 63, 94, 0.45);
          }
        `;
      default:
        return '';
    }
  }}

  svg.icon {
    font-size: 36px;
    transition: transform 0.3s ease;
    filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
  }

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, transparent 50%);
    pointer-events: none;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 50%;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.1), transparent);
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-4px);

    svg.icon {
      transform: scale(1.1);
    }
  }

  &:active {
    transform: translateY(-2px);
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.4), 0 8px 24px rgba(0, 0, 0, 0.2);
  }
`;

const ButtonLabel = styled.span`
  position: relative;
  z-index: 1;
  font-size: 0.9rem;
  opacity: 0.95;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
`;

const IconBadge = styled.div`
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  svg {
    font-size: 16px;
  }
`;

// Modal Styles
const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 24px;
  animation: ${fadeIn} 0.3s ease-out;
`;

const ModalContent = styled.div`
  background: ${props => props.isDark 
    ? 'linear-gradient(145deg, #1e1e2e 0%, #171723 100%)'
    : 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)'};
  border-radius: 28px;
  padding: 32px;
  width: 100%;
  max-width: 480px;
  box-shadow: ${props => props.isDark
    ? '0 25px 80px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)'
    : '0 25px 80px rgba(0, 0, 0, 0.15)'};
  position: relative;
  animation: ${slideUp} 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 5px;
    background: ${props => {
      switch (props.alertType) {
        case 'examen': return 'linear-gradient(90deg, #3b82f6, #6366f1)';
        case 'tarea': return 'linear-gradient(90deg, #10b981, #22c55e)';
        case 'cancelacion': return 'linear-gradient(90deg, #f43f5e, #ef4444)';
        default: return 'linear-gradient(90deg, #6366f1, #8b5cf6)';
      }
    }};
  }
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
  padding-bottom: 20px;
  border-bottom: 2px solid ${props => props.isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)'};
`;

const ModalTitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

const ModalIconWrapper = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  color: white;
  
  ${props => {
    switch (props.alertType) {
      case 'examen':
        return css`
          background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
          box-shadow: 0 8px 20px rgba(59, 130, 246, 0.35);
        `;
      case 'tarea':
        return css`
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          box-shadow: 0 8px 20px rgba(16, 185, 129, 0.35);
        `;
      case 'cancelacion':
        return css`
          background: linear-gradient(135deg, #f43f5e 0%, #e11d48 100%);
          box-shadow: 0 8px 20px rgba(244, 63, 94, 0.35);
        `;
      default:
        return css`
          background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
        `;
    }
  }}
`;

const ModalTitle = styled.h3`
  margin: 0;
  font-size: 1.4rem;
  font-weight: 700;
  color: ${props => props.isDark ? '#ffffff' : '#0f172a'};
  letter-spacing: -0.3px;
`;

const CloseButton = styled.button`
  background: ${props => props.isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.04)'};
  border: 2px solid ${props => props.isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)'};
  font-size: 22px;
  color: ${props => props.isDark ? 'rgba(255, 255, 255, 0.5)' : '#64748b'};
  cursor: pointer;
  padding: 10px;
  border-radius: 14px;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &:hover {
    background: ${props => props.isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)'};
    color: ${props => props.isDark ? '#ffffff' : '#0f172a'};
  }
`;

const FormGroup = styled.div`
  margin-bottom: 24px;
`;

const Label = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
  font-weight: 600;
  color: ${props => props.isDark ? 'rgba(255, 255, 255, 0.8)' : '#334155'};
  font-size: 0.95rem;

  &::before {
    content: '';
    width: 4px;
    height: 16px;
    border-radius: 2px;
    background: ${props => props.accentColor || '#6366f1'};
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 16px 18px;
  border: 2px solid ${props => props.isDark ? 'rgba(255, 255, 255, 0.08)' : '#e2e8f0'};
  border-radius: 14px;
  font-size: 1rem;
  font-family: 'Outfit', sans-serif;
  transition: all 0.3s ease;
  box-sizing: border-box;
  background: ${props => props.isDark ? 'rgba(255, 255, 255, 0.03)' : '#ffffff'};
  color: ${props => props.isDark ? '#ffffff' : '#0f172a'};
  
  &:focus {
    outline: none;
    border-color: ${props => props.accentColor || '#6366f1'};
    box-shadow: 0 0 0 4px ${props => props.shadowColor || 'rgba(99, 102, 241, 0.15)'};
    background: ${props => props.isDark ? 'rgba(255, 255, 255, 0.05)' : '#ffffff'};
  }
  
  &::placeholder {
    color: ${props => props.isDark ? 'rgba(255, 255, 255, 0.3)' : '#94a3b8'};
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 16px 18px;
  border: 2px solid ${props => props.isDark ? 'rgba(255, 255, 255, 0.08)' : '#e2e8f0'};
  border-radius: 14px;
  font-size: 1rem;
  font-family: 'Outfit', sans-serif;
  min-height: 120px;
  resize: vertical;
  transition: all 0.3s ease;
  box-sizing: border-box;
  background: ${props => props.isDark ? 'rgba(255, 255, 255, 0.03)' : '#ffffff'};
  color: ${props => props.isDark ? '#ffffff' : '#0f172a'};
  
  &:focus {
    outline: none;
    border-color: ${props => props.accentColor || '#6366f1'};
    box-shadow: 0 0 0 4px ${props => props.shadowColor || 'rgba(99, 102, 241, 0.15)'};
    background: ${props => props.isDark ? 'rgba(255, 255, 255, 0.05)' : '#ffffff'};
  }
  
  &::placeholder {
    color: ${props => props.isDark ? 'rgba(255, 255, 255, 0.3)' : '#94a3b8'};
  }
`;

const CharCount = styled.div`
  text-align: right;
  font-size: 0.8rem;
  color: ${props => props.isDark ? 'rgba(255, 255, 255, 0.3)' : '#94a3b8'};
  margin-top: 6px;
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 18px;
  border: none;
  border-radius: 16px;
  font-size: 1.05rem;
  font-weight: 700;
  font-family: 'Outfit', sans-serif;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  
  ${props => {
    switch (props.alertType) {
      case 'examen':
        return css`
          background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
          box-shadow: 0 8px 24px rgba(59, 130, 246, 0.35);
          &:hover:not(:disabled) { 
            background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%);
            box-shadow: 0 12px 32px rgba(59, 130, 246, 0.45);
          }
        `;
      case 'tarea':
        return css`
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          box-shadow: 0 8px 24px rgba(16, 185, 129, 0.35);
          &:hover:not(:disabled) { 
            background: linear-gradient(135deg, #059669 0%, #047857 100%);
            box-shadow: 0 12px 32px rgba(16, 185, 129, 0.45);
          }
        `;
      case 'cancelacion':
        return css`
          background: linear-gradient(135deg, #f43f5e 0%, #e11d48 100%);
          box-shadow: 0 8px 24px rgba(244, 63, 94, 0.35);
          &:hover:not(:disabled) { 
            background: linear-gradient(135deg, #e11d48 0%, #be123c 100%);
            box-shadow: 0 12px 32px rgba(244, 63, 94, 0.45);
          }
        `;
      default:
        return css`
          background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
        `;
    }
  }}

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, transparent 50%);
    pointer-events: none;
  }
  
  &:hover:not(:disabled) {
    transform: translateY(-2px);
  }
  
  &:active:not(:disabled) {
    transform: translateY(0);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  svg {
    font-size: 22px;
  }
`;

// Success Toast
const Toast = styled.div`
  position: fixed;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  padding: 16px 28px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 600;
  font-size: 0.95rem;
  box-shadow: 0 12px 40px rgba(16, 185, 129, 0.4);
  z-index: 2000;
  animation: ${slideUp} 0.4s ease-out, ${successPulse} 2s ease-in-out;

  svg {
    font-size: 24px;
  }
`;

const getModalColors = (type) => {
  switch (type) {
    case 'examen':
      return { accent: '#3b82f6', shadow: 'rgba(59, 130, 246, 0.2)' };
    case 'tarea':
      return { accent: '#10b981', shadow: 'rgba(16, 185, 129, 0.2)' };
    case 'cancelacion':
      return { accent: '#f43f5e', shadow: 'rgba(244, 63, 94, 0.2)' };
    default:
      return { accent: '#6366f1', shadow: 'rgba(99, 102, 241, 0.2)' };
  }
};

const getModalTitle = (type) => {
  switch (type) {
    case 'examen': return 'Notificar Examen';
    case 'tarea': return 'Nueva Tarea';
    case 'cancelacion': return 'Clase Cancelada';
    default: return 'Nueva Alerta';
  }
};

const getModalIcon = (type) => {
  switch (type) {
    case 'examen': return <MdSchool />;
    case 'tarea': return <MdAssignment />;
    case 'cancelacion': return <MdCancel />;
    default: return null;
  }
};

const getPlaceholders = (type) => {
  switch (type) {
    case 'examen':
      return {
        title: 'Ej: Examen Final de Cálculo II',
        description: 'Fecha, hora, temas a evaluar, materiales permitidos...'
      };
    case 'tarea':
      return {
        title: 'Ej: Proyecto de Investigación',
        description: 'Descripción de la tarea, fecha de entrega, requisitos...'
      };
    case 'cancelacion':
      return {
        title: 'Ej: Clase de Física suspendida',
        description: 'Motivo de la cancelación, fecha de recuperación...'
      };
    default:
      return { title: '', description: '' };
  }
};

function AlertSender({ isDark = true }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [alertType, setAlertType] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const openModal = (type) => {
    setAlertType(type);
    setTitle('');
    setDescription('');
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setAlertType(null);
    setTitle('');
    setDescription('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() && description.trim()) {
      emitAlert(alertType, title.trim(), description.trim());
      
      // Show success toast
      const typeNames = {
        examen: 'Examen',
        tarea: 'Tarea',
        cancelacion: 'Cancelación'
      };
      setToastMessage(`${typeNames[alertType] || 'Alerta'} enviada correctamente`);
      setShowToast(true);
      
      closeModal();

      // Hide toast after 3 seconds
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  const colors = getModalColors(alertType);
  const placeholders = getPlaceholders(alertType);

  return (
    <Container>
      <Description isDark={isDark}>
        Selecciona el tipo de notificación que deseas enviar
      </Description>
      
      <ButtonGrid>
        <AlertButton alertType="examen" onClick={() => openModal('examen')}>
          <IconBadge><MdAdd /></IconBadge>
          <MdSchool className="icon" />
          <ButtonLabel>Examen</ButtonLabel>
        </AlertButton>
        
        <AlertButton alertType="tarea" onClick={() => openModal('tarea')}>
          <IconBadge><MdAdd /></IconBadge>
          <MdAssignment className="icon" />
          <ButtonLabel>Tarea</ButtonLabel>
        </AlertButton>
        
        <AlertButton alertType="cancelacion" onClick={() => openModal('cancelacion')}>
          <IconBadge><MdAdd /></IconBadge>
          <MdCancel className="icon" />
          <ButtonLabel>Cancelación</ButtonLabel>
        </AlertButton>
      </ButtonGrid>

      {modalOpen && (
        <ModalOverlay onClick={closeModal}>
          <ModalContent 
            isDark={isDark} 
            alertType={alertType}
            onClick={(e) => e.stopPropagation()}
          >
            <ModalHeader isDark={isDark}>
              <ModalTitleGroup>
                <ModalIconWrapper alertType={alertType}>
                  {getModalIcon(alertType)}
                </ModalIconWrapper>
                <ModalTitle isDark={isDark}>{getModalTitle(alertType)}</ModalTitle>
              </ModalTitleGroup>
              <CloseButton isDark={isDark} onClick={closeModal}>
                <MdClose />
              </CloseButton>
            </ModalHeader>
            
            <form onSubmit={handleSubmit}>
              <FormGroup>
                <Label isDark={isDark} accentColor={colors.accent}>
                  Título de la alerta
                </Label>
                <Input
                  type="text"
                  isDark={isDark}
                  placeholder={placeholders.title}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  accentColor={colors.accent}
                  shadowColor={colors.shadow}
                  autoFocus
                  maxLength={100}
                />
                <CharCount isDark={isDark}>{title.length}/100</CharCount>
              </FormGroup>
              
              <FormGroup>
                <Label isDark={isDark} accentColor={colors.accent}>
                  Descripción detallada
                </Label>
                <TextArea
                  isDark={isDark}
                  placeholder={placeholders.description}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  accentColor={colors.accent}
                  shadowColor={colors.shadow}
                  maxLength={500}
                />
                <CharCount isDark={isDark}>{description.length}/500</CharCount>
              </FormGroup>
              
              <SubmitButton 
                type="submit" 
                alertType={alertType}
                disabled={!title.trim() || !description.trim()}
              >
                <MdSend />
                Enviar Notificación
              </SubmitButton>
            </form>
          </ModalContent>
        </ModalOverlay>
      )}

      {showToast && (
        <Toast>
          <MdCheck />
          {toastMessage}
        </Toast>
      )}
    </Container>
  );
}

export default AlertSender;
