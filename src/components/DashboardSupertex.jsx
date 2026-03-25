import React from 'react';

/* ══════════════════════════════════════════════
   SVG Icons (Lucide-style)
   ══════════════════════════════════════════════ */
const I = ({ children, s = 16, c = 'currentColor', ...p }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={s} height={s} viewBox="0 0 24 24"
    fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    {children}
  </svg>
);
const IBar = (p) => <I {...p}><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></I>;
const ICheck = (p) => <I {...p}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></I>;
const IWarn = (p) => <I {...p}><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></I>;
const IOct = (p) => <I {...p}><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></I>;
const IClip = (p) => <I {...p}><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></I>;
const IClock = (p) => <I {...p}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></I>;
const IPulse = (p) => <I {...p}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></I>;
const IArrow = (p) => <I {...p}><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></I>;

/* ══════════════════════════════════════════════
   Data
   ══════════════════════════════════════════════ */
const kpis = [
  { id: 1, area: 'Tiempos de Entrega', kpi: 'OTIF (On-Time, In-Full)', owner: 'Gerente Logística', freq: 'Semanal', target: '95%', current: 88, status: 'Rojo', action: 'Revisar retraso con operador aduanero en Zona Franca.' },
  { id: 2, area: 'Control de Calidad', kpi: 'Tasa de Defectos', owner: 'Jefe de Calidad', freq: 'Diario', target: '2.5%', current: 2.6, status: 'Amarillo', action: 'Calibrar máquinas fileteadoras de la Línea 3.' },
  { id: 3, area: 'Optimización de Costos', kpi: 'Merma de Tela Deportiva', owner: 'Jefe de Corte', freq: 'Semanal', target: '8%', current: 7.5, status: 'Verde', action: 'Mantener estándar de trazado digital actual.' },
  { id: 4, area: 'Eficiencia Operativa', kpi: 'OEE (Eficiencia Equipos)', owner: 'Director de Planta', freq: 'Diario', target: '85%', current: 87, status: 'Verde', action: 'Continuar plan de mantenimiento preventivo.' },
];

const cards = [
  { label: 'KPIs Activos', val: '4', icon: IBar, color: '#818cf8', gradient: 'linear-gradient(135deg,#6366f1,#818cf8)' },
  { label: 'En Objetivo', val: '2', icon: ICheck, color: '#34d399', gradient: 'linear-gradient(135deg,#059669,#34d399)' },
  { label: 'En Riesgo', val: '1', icon: IWarn, color: '#fbbf24', gradient: 'linear-gradient(135deg,#d97706,#fbbf24)' },
  { label: 'Críticos', val: '1', icon: IOct, color: '#f87171', gradient: 'linear-gradient(135deg,#dc2626,#f87171)' },
];

const statusCfg = {
  Verde:    { c: '#34d399', bg: 'rgba(16,185,129,0.08)', b: 'rgba(16,185,129,0.18)', label: 'ÓPTIMO' },
  Amarillo: { c: '#fbbf24', bg: 'rgba(245,158,11,0.08)', b: 'rgba(245,158,11,0.18)', label: 'EN RIESGO' },
  Rojo:     { c: '#f87171', bg: 'rgba(239,68,68,0.08)',  b: 'rgba(239,68,68,0.18)',  label: 'CRÍTICO' },
};

/* ══════════════════════════════════════════════
   Component
   ══════════════════════════════════════════════ */
const DashboardSupertex = () => {
  const now = new Date();

  return (
    <div style={{
      minHeight: '100vh',
      background: '#060609',
      fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif",
      color: '#c8cdd5',
    }}>
      {/* Subtle dot-grid background */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(rgba(99,102,241,0.03) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }} />

      <div style={{
        position: 'relative', zIndex: 1,
        maxWidth: '1280px', margin: '0 auto',
        padding: '32px 40px 24px',
      }}>

        {/* ═══ HEADER ═══ */}
        <header style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginBottom: '28px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '10px',
              background: 'linear-gradient(135deg, #6366f1, #a78bfa)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 24px rgba(99,102,241,0.2)',
            }}>
              <IClip s={18} c="#fff" />
            </div>
            <div>
              <h1 style={{
                margin: 0, fontSize: '20px', fontWeight: 700,
                color: '#f0f2f5', letterSpacing: '-0.3px',
              }}>
                C.I. SUPERTEX S.A.
              </h1>
              <p style={{
                margin: '2px 0 0', fontSize: '12px',
                color: '#4a5162', letterSpacing: '0.5px',
              }}>
                CUADRO DE MANDO INTEGRAL · OPERACIONES ZONA FRANCA
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ fontSize: '12px', color: '#3d4455', letterSpacing: '0.3px' }}>
              {now.toLocaleDateString('es-CO', { day: '2-digit', month: 'long', year: 'numeric' })}
            </span>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '6px 14px',
              background: 'rgba(16,185,129,0.06)',
              border: '1px solid rgba(16,185,129,0.15)',
              borderRadius: '8px',
              fontSize: '10px', fontWeight: 700, color: '#10b981', letterSpacing: '1px',
            }}>
              <span style={{
                width: '6px', height: '6px', borderRadius: '50%',
                background: '#10b981', boxShadow: '0 0 8px #10b981', display: 'block',
              }} />
              LIVE
            </div>
          </div>
        </header>

        {/* ═══ SUMMARY CARDS ═══ */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '16px', marginBottom: '28px',
        }}>
          {cards.map((card, i) => {
            const Ic = card.icon;
            return (
              <div key={i} style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '12px',
                padding: '20px 22px',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                position: 'relative', overflow: 'hidden',
                transition: 'all 0.25s ease', cursor: 'default',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = `${card.color}30`;
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = `0 8px 24px ${card.color}10`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}>
                {/* Top glow line */}
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0,
                  height: '2px', background: card.gradient, opacity: 0.5,
                }} />
                <div>
                  <div style={{
                    fontSize: '10px', color: '#4a5162',
                    textTransform: 'uppercase', letterSpacing: '0.8px',
                    fontWeight: 600, marginBottom: '6px',
                  }}>
                    {card.label}
                  </div>
                  <div style={{
                    fontSize: '28px', fontWeight: 700,
                    color: '#edf0f4', letterSpacing: '-1px', lineHeight: 1,
                  }}>
                    {card.val}
                  </div>
                </div>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '10px',
                  background: `${card.color}10`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Ic s={18} c={card.color} />
                </div>
              </div>
            );
          })}
        </div>

        {/* ═══ TABLE PANEL ═══ */}
        <div style={{
          background: 'rgba(255,255,255,0.015)',
          border: '1px solid rgba(255,255,255,0.05)',
          borderRadius: '12px', overflow: 'hidden',
        }}>
          {/* Title bar */}
          <div style={{
            padding: '16px 24px',
            borderBottom: '1px solid rgba(255,255,255,0.05)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              fontSize: '14px', fontWeight: 600, color: '#d0d5de',
            }}>
              <IPulse s={15} c="#6366f1" />
              Indicadores de Desempeño
            </div>
            <span style={{
              fontSize: '11px', color: '#3d4455',
              fontWeight: 500, letterSpacing: '0.4px',
            }}>
              {kpis.length} KPIs monitoreados
            </span>
          </div>

          {/* Table */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {['INDICADOR', 'RESPONSABLE', 'META VS ACTUAL', 'ESTADO', 'PLAN DE ACCIÓN'].map((h, i) => (
                    <th key={i} style={{
                      padding: '14px 24px',
                      textAlign: i === 2 || i === 3 ? 'center' : 'left',
                      fontSize: '10px', fontWeight: 700,
                      letterSpacing: '1.2px', color: '#353c4a',
                      borderBottom: '1px solid rgba(255,255,255,0.04)',
                      whiteSpace: 'nowrap',
                    }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {kpis.map((r) => {
                  const sc = statusCfg[r.status];
                  const pct = Math.min((r.current / parseFloat(r.target)) * 100, 100);
                  return (
                    <tr key={r.id}
                      style={{
                        borderBottom: '1px solid rgba(255,255,255,0.03)',
                        transition: 'background 0.15s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      {/* KPI name */}
                      <td style={{ padding: '18px 24px' }}>
                        <div style={{
                          fontSize: '13px', fontWeight: 600,
                          color: '#e8ebf0', marginBottom: '3px',
                        }}>
                          {r.kpi}
                        </div>
                        <div style={{ fontSize: '11px', color: '#4a5162' }}>
                          {r.area}
                        </div>
                      </td>

                      {/* Owner */}
                      <td style={{ padding: '18px 24px' }}>
                        <div style={{
                          fontSize: '13px', fontWeight: 500,
                          color: '#b0b8c5', marginBottom: '5px',
                        }}>
                          {r.owner}
                        </div>
                        <span style={{
                          display: 'inline-flex', alignItems: 'center', gap: '4px',
                          fontSize: '10px', fontWeight: 600,
                          color: '#818cf8', letterSpacing: '0.3px',
                          background: 'rgba(99,102,241,0.07)',
                          padding: '3px 8px', borderRadius: '4px',
                        }}>
                          <IClock s={10} c="#818cf8" />
                          {r.freq}
                        </span>
                      </td>

                      {/* Meta vs Actual */}
                      <td style={{ padding: '18px 24px', textAlign: 'center' }}>
                        <div style={{
                          display: 'flex', flexDirection: 'column', alignItems: 'center',
                        }}>
                          <span style={{
                            fontSize: '10px', color: '#4a5162',
                            letterSpacing: '0.3px', marginBottom: '2px',
                          }}>
                            META {r.target}
                          </span>
                          <span style={{
                            fontSize: '22px', fontWeight: 700,
                            color: sc.c, letterSpacing: '-0.5px', lineHeight: 1.2,
                          }}>
                            {r.current}<span style={{ fontSize: '13px', fontWeight: 500 }}>%</span>
                          </span>
                          {/* Progress bar */}
                          <div style={{
                            width: '80px', height: '4px',
                            background: 'rgba(255,255,255,0.06)',
                            borderRadius: '2px', marginTop: '6px', overflow: 'hidden',
                          }}>
                            <div style={{
                              width: `${pct}%`, height: '100%',
                              background: sc.c, borderRadius: '2px', opacity: 0.75,
                              transition: 'width 0.8s ease',
                            }} />
                          </div>
                        </div>
                      </td>

                      {/* Status badge */}
                      <td style={{ padding: '18px 24px', textAlign: 'center' }}>
                        <span style={{
                          display: 'inline-flex', alignItems: 'center', gap: '5px',
                          padding: '5px 12px',
                          fontSize: '10px', fontWeight: 700, letterSpacing: '0.8px',
                          color: sc.c, background: sc.bg,
                          border: `1px solid ${sc.b}`,
                          borderRadius: '6px',
                        }}>
                          <span style={{
                            width: '5px', height: '5px', borderRadius: '50%',
                            background: sc.c, boxShadow: `0 0 6px ${sc.c}`,
                            display: 'block',
                          }} />
                          {sc.label}
                        </span>
                      </td>

                      {/* Action plan */}
                      <td style={{ padding: '18px 24px' }}>
                        <div style={{
                          display: 'flex', alignItems: 'flex-start', gap: '10px',
                          padding: '10px 14px',
                          background: 'rgba(255,255,255,0.015)',
                          borderLeft: `2px solid ${sc.c}30`,
                          borderRadius: '0 6px 6px 0',
                        }}>
                          <IArrow s={12} c="#4a5162" style={{ marginTop: '2px', flexShrink: 0 }} />
                          <span style={{
                            fontSize: '12px', color: '#7a8394', lineHeight: 1.5,
                          }}>
                            {r.action}
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* ═══ FOOTER ═══ */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginTop: '20px', paddingBottom: '8px',
          fontSize: '10px', color: '#2a3040', letterSpacing: '0.5px',
        }}>
          <span>
            ÚLTIMA ACTUALIZACIÓN: {now.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })} HRS
          </span>
          <span>SUPERTEX ANALYTICS · ZONA FRANCA</span>
        </div>

      </div>
    </div>
  );
};

export default DashboardSupertex;
