import React, { Suspense, lazy, useState, useEffect } from 'react';
import styled, { keyframes, createGlobalStyle } from 'styled-components';
import { MdNotifications, MdSend, MdDashboard, MdAutorenew, MdSchool, MdWbSunny, MdNightsStay } from 'react-icons/md';

const AlertSender = lazy(() => import('alertSender/AlertSender'));
const AlertDashboard = lazy(() => import('alertDashboard/AlertDashboard'));

const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');
  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  html, body, #root {
    height: 100%;
    width: 100%;
  }
  
  body {
    font-family: 'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: ${props => props.isDark ? '#0a0a0f' : '#f8fafc'};
    transition: background 0.5s ease;
  }
`;

const shimmer = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

const float = keyframes`
  0%, 100% { transform: translateY(0) rotate(0deg); }
  25% { transform: translateY(-8px) rotate(2deg); }
  75% { transform: translateY(4px) rotate(-1deg); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.05); }
`;

const gradientFlow = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const slideUp = keyframes`
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
`;

const Container = styled.div`
  font-family: 'Outfit', -apple-system, BlinkMacSystemFont, sans-serif;
  width: 100%;
  min-height: 100vh;
  padding: 24px;
  background: ${props => props.isDark 
    ? 'linear-gradient(135deg, #0a0a0f 0%, #13131a 50%, #0d1117 100%)'
    : 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #f1f5f9 100%)'};
  position: relative;
  overflow: hidden;
  transition: all 0.5s ease;

  &::before {
    content: '';
    position: fixed;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: ${props => props.isDark
      ? `radial-gradient(circle at 20% 20%, rgba(99, 102, 241, 0.08) 0%, transparent 50%),
         radial-gradient(circle at 80% 80%, rgba(236, 72, 153, 0.06) 0%, transparent 50%),
         radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.04) 0%, transparent 60%)`
      : `radial-gradient(circle at 20% 20%, rgba(99, 102, 241, 0.1) 0%, transparent 40%),
         radial-gradient(circle at 80% 80%, rgba(236, 72, 153, 0.08) 0%, transparent 40%)`};
    pointer-events: none;
    z-index: 0;
  }

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

const ContentWrapper = styled.div`
  position: relative;
  z-index: 1;
  max-width: 1600px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - 48px);
`;

const Header = styled.header`
  background: ${props => props.isDark 
    ? 'linear-gradient(135deg, rgba(30, 30, 45, 0.9) 0%, rgba(20, 20, 35, 0.95) 100%)'
    : 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.98) 100%)'};
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  padding: 32px 40px;
  border-radius: 28px;
  box-shadow: ${props => props.isDark
    ? '0 8px 32px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.05)'
    : '0 8px 32px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(0, 0, 0, 0.02)'};
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  animation: ${slideUp} 0.6s ease-out;
  position: relative;
  overflow: hidden;
  transition: all 0.4s ease;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, #6366f1, #ec4899, #3b82f6, #6366f1);
    background-size: 200% 100%;
    animation: ${gradientFlow} 4s ease infinite;
  }

  @media (max-width: 768px) {
    padding: 24px;
    border-radius: 24px;
    flex-direction: column;
    gap: 20px;
  }
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    justify-content: center;
    text-align: center;
  }
`;

const LogoContainer = styled.div`
  position: relative;
  animation: ${float} 6s ease-in-out infinite;
`;

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%);
  border-radius: 20px;
  color: white;
  font-size: 32px;
  box-shadow: 0 12px 40px rgba(99, 102, 241, 0.4),
              0 4px 12px rgba(236, 72, 153, 0.2);
  position: relative;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.2) 0%, transparent 60%);
  }

  @media (max-width: 480px) {
    width: 56px;
    height: 56px;
    font-size: 28px;
    border-radius: 16px;
  }
`;

const TitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Title = styled.h1`
  color: ${props => props.isDark ? '#ffffff' : '#0f172a'};
  margin: 0;
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: -0.5px;
  background: ${props => props.isDark 
    ? 'linear-gradient(135deg, #ffffff 0%, #e2e8f0 100%)'
    : 'linear-gradient(135deg, #0f172a 0%, #334155 100%)'};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: 768px) {
    font-size: 1.6rem;
  }

  @media (max-width: 480px) {
    font-size: 1.4rem;
  }
`;

const Subtitle = styled.p`
  color: ${props => props.isDark ? 'rgba(255, 255, 255, 0.5)' : '#64748b'};
  margin: 0;
  font-size: 0.95rem;
  font-weight: 500;
  letter-spacing: 0.3px;
  display: flex;
  align-items: center;
  gap: 8px;

  span {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 10px;
    background: ${props => props.isDark ? 'rgba(99, 102, 241, 0.15)' : 'rgba(99, 102, 241, 0.1)'};
    border-radius: 20px;
    color: #6366f1;
    font-size: 0.8rem;
    font-weight: 600;
  }

  @media (max-width: 480px) {
    font-size: 0.85rem;
    flex-direction: column;
  }
`;

const HeaderControls = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const ThemeToggle = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 14px;
  border: 2px solid ${props => props.isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)'};
  background: ${props => props.isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.02)'};
  color: ${props => props.isDark ? '#fbbf24' : '#6366f1'};
  font-size: 22px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: ${props => props.isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(99, 102, 241, 0.1)'};
    border-color: ${props => props.isDark ? 'rgba(255, 255, 255, 0.2)' : 'rgba(99, 102, 241, 0.3)'};
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.95);
  }
`;

const StatusBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  background: ${props => props.isDark 
    ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.15) 0%, rgba(16, 185, 129, 0.1) 100%)'
    : 'linear-gradient(135deg, rgba(34, 197, 94, 0.12) 0%, rgba(16, 185, 129, 0.08) 100%)'};
  border: 1px solid rgba(34, 197, 94, 0.3);
  border-radius: 50px;
  font-size: 0.85rem;
  font-weight: 600;
  color: #22c55e;

  &::before {
    content: '';
    width: 8px;
    height: 8px;
    background: #22c55e;
    border-radius: 50%;
    animation: ${pulse} 2s ease-in-out infinite;
    box-shadow: 0 0 12px rgba(34, 197, 94, 0.6);
  }

  @media (max-width: 480px) {
    padding: 8px 14px;
    font-size: 0.8rem;
  }
`;

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: minmax(380px, 1fr) minmax(420px, 1.2fr);
  gap: 24px;
  flex: 1;
  animation: ${slideUp} 0.6s ease-out 0.2s both;

  @media (max-width: 1100px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

const MicroFrontendContainer = styled.div`
  background: ${props => props.isDark 
    ? 'linear-gradient(145deg, rgba(30, 30, 45, 0.8) 0%, rgba(20, 20, 35, 0.9) 100%)'
    : 'linear-gradient(145deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.98) 100%)'};
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  padding: 28px;
  border-radius: 28px;
  box-shadow: ${props => props.isDark
    ? '0 8px 32px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.05)'
    : '0 8px 32px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(0, 0, 0, 0.02)'};
  display: flex;
  flex-direction: column;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: ${props => props.accentColor || 'linear-gradient(90deg, #6366f1, #8b5cf6)'};
    opacity: 0.8;
  }

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${props => props.isDark
      ? '0 20px 50px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.08)'
      : '0 20px 50px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(0, 0, 0, 0.03)'};
  }

  @media (max-width: 768px) {
    padding: 22px;
    border-radius: 24px;
  }
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
  padding-bottom: 18px;
  border-bottom: 2px solid ${props => props.isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.04)'};
`;

const SectionTitle = styled.h2`
  color: ${props => props.isDark ? '#ffffff' : '#0f172a'};
  font-size: 1.3rem;
  margin: 0;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 12px;
  letter-spacing: -0.3px;

  @media (max-width: 480px) {
    font-size: 1.15rem;
  }
`;

const SectionIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 14px;
  font-size: 22px;
  background: ${props => props.gradient || 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'};
  color: white;
  box-shadow: ${props => props.shadow || '0 8px 20px rgba(99, 102, 241, 0.3)'};

  @media (max-width: 480px) {
    width: 40px;
    height: 40px;
    font-size: 20px;
    border-radius: 12px;
  }
`;

const SectionBadge = styled.span`
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  background: ${props => props.isDark ? 'rgba(99, 102, 241, 0.15)' : 'rgba(99, 102, 241, 0.1)'};
  color: #6366f1;
  letter-spacing: 0.5px;
`;

const Loading = styled.div`
  text-align: center;
  padding: 80px 20px;
  color: ${props => props.isDark ? 'rgba(255, 255, 255, 0.6)' : '#64748b'};
  font-size: 1rem;
  font-weight: 500;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;

  svg {
    animation: ${spin} 1.2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
    font-size: 48px;
    color: #6366f1;
  }
`;

const Footer = styled.footer`
  text-align: center;
  margin-top: 24px;
  padding: 20px;
  color: ${props => props.isDark ? 'rgba(255, 255, 255, 0.3)' : 'rgba(0, 0, 0, 0.4)'};
  font-size: 0.85rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  animation: ${slideUp} 0.6s ease-out 0.4s both;

  svg {
    font-size: 18px;
    color: #6366f1;
  }

  a {
    color: #6366f1;
    text-decoration: none;
    font-weight: 600;
    transition: all 0.2s ease;
    
    &:hover {
      color: #8b5cf6;
    }
  }
`;

function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('alertSystemTheme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    localStorage.setItem('alertSystemTheme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleTheme = () => setIsDark(prev => !prev);

  return (
    <>
      <GlobalStyle isDark={isDark} />
      <Container isDark={isDark}>
        <ContentWrapper>
          <Header isDark={isDark}>
            <HeaderLeft>
              <LogoContainer>
                <IconWrapper>
                  <MdSchool />
                </IconWrapper>
              </LogoContainer>
              <TitleGroup>
                <Title isDark={isDark}>Sistema de Alertas Académicas</Title>
                <Subtitle isDark={isDark}>
                  Gestión inteligente de notificaciones
                  <span>
                    <MdAutorenew style={{ fontSize: 14 }} />
                    Microfrontend
                  </span>
                </Subtitle>
              </TitleGroup>
            </HeaderLeft>
            <HeaderControls>
              <StatusBadge isDark={isDark}>Sistema Activo</StatusBadge>
              <ThemeToggle isDark={isDark} onClick={toggleTheme} title={isDark ? 'Modo claro' : 'Modo oscuro'}>
                {isDark ? <MdWbSunny /> : <MdNightsStay />}
              </ThemeToggle>
            </HeaderControls>
          </Header>

          <GridContainer>
            <MicroFrontendContainer 
              isDark={isDark} 
              accentColor="linear-gradient(90deg, #3b82f6, #6366f1)"
            >
              <SectionHeader isDark={isDark}>
                <SectionTitle isDark={isDark}>
                  <SectionIcon 
                    gradient="linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)"
                    shadow="0 8px 20px rgba(59, 130, 246, 0.3)"
                  >
                    <MdSend />
                  </SectionIcon>
                  Emisor de Alertas
                </SectionTitle>
                <SectionBadge isDark={isDark}>ENVIAR</SectionBadge>
              </SectionHeader>
              <Suspense fallback={
                <Loading isDark={isDark}>
                  <MdAutorenew />
                  Cargando módulo...
                </Loading>
              }>
                <AlertSender isDark={isDark} />
              </Suspense>
            </MicroFrontendContainer>

            <MicroFrontendContainer 
              isDark={isDark}
              accentColor="linear-gradient(90deg, #ec4899, #f43f5e)"
            >
              <SectionHeader isDark={isDark}>
                <SectionTitle isDark={isDark}>
                  <SectionIcon 
                    gradient="linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)"
                    shadow="0 8px 20px rgba(236, 72, 153, 0.3)"
                  >
                    <MdDashboard />
                  </SectionIcon>
                  Dashboard de Alertas
                </SectionTitle>
                <SectionBadge isDark={isDark}>EN VIVO</SectionBadge>
              </SectionHeader>
              <Suspense fallback={
                <Loading isDark={isDark}>
                  <MdAutorenew />
                  Cargando módulo...
                </Loading>
              }>
                <AlertDashboard isDark={isDark} />
              </Suspense>
            </MicroFrontendContainer>
          </GridContainer>

          <Footer isDark={isDark}>
            <MdSchool />
            Sistema de Alertas Académicas © 2026 — Arquitectura Microfrontend
          </Footer>
        </ContentWrapper>
      </Container>
    </>
  );
}

export default App;
