import React from 'react';

/* ─── Design tokens from Figma ─── */
const tokens = {
  colors: {
    primary: '#191919',
    secondary: '#676767',
    primaryOnInverse: '#ffffff',
    bgInverse: '#191919',
    bgNeutral3: '#e1e1e1',
    divider: 'rgba(25,25,25,0.2)',
    accent: '#835DE1',
    containerTransparent1: 'rgba(25,25,25,0.05)',
  },
  spacing: { '0_5x': 2, '2x': 8, '3x': 12, '6x': 24 },
  rounding: { button: 8, badge: 6 },
  font: { family: "'TT Norms Tochka Extended','Inter',system-ui,sans-serif" },
};


/* ─── Shared style fragments ─── */
const label = { fontSize: 14, fontWeight: 400, lineHeight: '18px', color: tokens.colors.secondary, letterSpacing: '0.01em' };
const value = { fontSize: 16, fontWeight: 500, lineHeight: '20px', color: tokens.colors.primary, letterSpacing: '0.01em' };

/* ─── SVG Icons ─── */
const UploadIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12.75V14.25C3 14.65 3.16 15.03 3.44 15.31C3.72 15.59 4.1 15.75 4.5 15.75H13.5C13.9 15.75 14.28 15.59 14.56 15.31C14.84 15.03 15 14.65 15 14.25V12.75" />
    <polyline points="12,6 9,2.25 6,6" /><line x1="9" y1="2.25" x2="9" y2="11.25" />
  </svg>
);
const ChevronRight = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6.75,3.75 12,9 6.75,14.25" />
  </svg>
);


/* ═══ Sidebar (stub) ═══ */
function Sidebar() {
  const icons = ['»','☰','♦','☐','◫','✓','↓','⌘','⊞','+'];
  const sIcon = { width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: tokens.colors.secondary, fontSize: 16 };
  return (
    <aside style={{ width: 68, minWidth: 68, background: '#fff', borderRight: '1px solid rgba(25,25,25,0.08)', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 20, gap: 16 }}>
      {icons.map((ic, i) => <div key={i} style={i === 0 ? { ...sIcon, fontWeight: 700, fontSize: 20 } : sIcon}>{ic}</div>)}
    </aside>
  );
}

/* ═══ Table Block ═══ */
function TableBlock({ title, extraHeader, rows, empty }) {
  const hdr = { display: 'flex', alignItems: 'center', padding: '14px 20px', gap: 10 };
  const bar = { width: 3, height: 18, borderRadius: 2, background: tokens.colors.primary, flexShrink: 0 };
  const div = { height: 0.5, background: tokens.colors.divider };
  const row = { display: 'flex', alignItems: 'center', gap: 10, padding: '10px 20px' };
  const tbl = { background: '#fff', borderRadius: 12, border: '1px solid rgba(25,25,25,0.08)', minWidth: 280, flex: '1 1 280px', maxWidth: 600, overflow: 'hidden' };
  return (
    <div style={tbl}>
      <div style={hdr}>
        <div style={bar} />
        <span style={{ fontSize: 16, fontWeight: 500, lineHeight: '20px', flex: 1 }}>{title}</span>
        {extraHeader && <span style={{ ...label }}>{extraHeader}</span>}
      </div>
      <div style={div} />
      {empty ? (
        <div style={{ padding: 20, ...label, textAlign: 'center' }}>{empty}</div>
      ) : rows?.map((r, i) => (
        <div key={i} style={row}>
          {r.icon && <div style={{ width: 18, height: 18, flexShrink: 0, color: tokens.colors.secondary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{r.icon}</div>}
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <div style={{ ...value, fontWeight: 400, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.title}</div>
            {r.subtitle && <div style={{ ...label, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.subtitle}</div>}
          </div>
          {r.value && <div style={{ ...label, flexShrink: 0 }}>{r.value}</div>}
          {r.chevron && <div style={{ width: 18, height: 18, flexShrink: 0, color: tokens.colors.secondary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ChevronRight /></div>}
        </div>
      ))}
    </div>
  );
}


/* ═══ Right Panel — exact Figma match (node 7991:40334) ═══ */
function RightPanel() {
  const panelS = { width: 276, minWidth: 276, display: 'flex', flexDirection: 'column', gap: 16, paddingBottom: 24 };
  const btnS = { display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: 40, background: tokens.colors.bgInverse, color: tokens.colors.primaryOnInverse, borderRadius: tokens.rounding.button, border: 'none', fontSize: 14, fontWeight: 500, lineHeight: '18px', cursor: 'pointer', fontFamily: 'inherit', letterSpacing: '0.01em', padding: '0 12px' };
  const avatarS = { width: 40, height: 40, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 };
  const badgeS = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '2px 6px 3px', background: tokens.colors.bgNeutral3, borderRadius: tokens.rounding.badge, fontSize: 12, fontWeight: 500, lineHeight: '15px', color: tokens.colors.secondary, letterSpacing: '0.01em', width: 'fit-content' };
  const divS = { height: 0.5, background: tokens.colors.divider, width: '100%' };
  const cellM = { display: 'flex', flexDirection: 'column', gap: 2, width: 280, minHeight: 40, justifyContent: 'center' };
  const cellStatus = { display: 'flex', flexDirection: 'column', gap: 8, width: 280 };

  return (
    <div style={panelS}>
      <button style={btnS}>Отклонить заявку</button>

      {/* Author cell: photo avatar + label + name */}
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', width: 280, padding: '8px 0' }}>
        <img src="https://i.pravatar.cc/80?img=49" alt="Кисарова Галина" style={avatarS} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1, minWidth: 0 }}>
          <span style={label}>Автор</span>
          <span style={value}>Кисарова Галина</span>
        </div>
      </div>

      <div style={divS} />

      {/* Info block — NO icons, just label+value stacked */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: '8px 0', width: 280 }}>
        <div style={cellStatus}>
          <span style={label}>Статус заявки</span>
          <div style={badgeS}>В очереди</div>
        </div>
        <div style={cellM}>
          <span style={label}>Создано</span>
          <span style={value}>3 дня назад</span>
        </div>
        <div style={cellM}>
          <span style={label}>Обновлено</span>
          <span style={value}>минуту назад</span>
        </div>
        <div style={cellM}>
          <span style={label}>Задача в Jira</span>
          <a href="#" style={{ ...value, color: tokens.colors.accent, textDecoration: 'none' }}>DEVEXP:22 – В работе</a>
        </div>
      </div>
    </div>
  );
}


/* ═══ Duty Officer Card ═══ */
function DutyOfficerCard() {
  const cardS = { display: 'flex', gap: 12, alignItems: 'center', padding: '12px 16px', background: '#fff', borderRadius: 12, border: '1px solid rgba(25,25,25,0.08)', width: 'fit-content' };
  const avWrap = { display: 'flex', position: 'relative', width: 56, height: 40 };
  const avS = { width: 40, height: 40, borderRadius: '50%', objectFit: 'cover', border: '2px solid #fff', position: 'absolute', top: 0 };
  return (
    <div style={cardS}>
      <div style={avWrap}>
        <img src="https://i.pravatar.cc/80?img=12" alt="" style={{ ...avS, left: 0, zIndex: 2 }} />
        <img src="https://i.pravatar.cc/80?img=32" alt="" style={{ ...avS, left: 20, zIndex: 1 }} />
      </div>
      <div>
        <div style={label}>Дежурный</div>
        <div style={value}>Дежур Мажорный</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginLeft: 16 }}>
        <span style={label}>Еще 3 дня</span>
        <span style={{ fontSize: 16, color: tokens.colors.secondary }}>📅</span>
      </div>
    </div>
  );
}

/* ═══ DutyRequestPage — Full Page ═══ */
export default function DutyRequestPage() {
  const apiRows = [
    { icon: <UploadIcon />, title: 'get_other_dul_request_today', subtitle: 'Список ФЛ, у кого нужно запросить обновление сведений ДУЛ', value: '00.09.07', chevron: true },
    { icon: <UploadIcon />, title: 'client_points_2026', subtitle: 'Получение фактов официальных отказов в ОРС по ИНН', value: '00.09.07', chevron: true },
    { icon: <UploadIcon />, title: 'get_customer_compliance_profile', subtitle: 'Метод возвращает дополнительную информацию', value: '01.20.56', chevron: true },
  ];
  const pullRows = [
    { title: 'DWH_INIT_4', subtitle: '4 таблицы', value: '2 месяца, 22 дня' },
    { title: 'DWH_INIT_2345', subtitle: '3 таблицы', value: '2 месяца, 22 дня' },
    { title: 'DWH_INIT_>11', subtitle: '2 таблицы', value: '2 месяца, 22 дня' },
    { title: 'DWH_INIT_2345', subtitle: '3 таблицы', value: '2 месяца, 22 дня' },
    { title: 'DWH_INIT_2345', subtitle: '3 таблицы', value: '2 месяца, 22 дня' },
    { title: 'DWH_INIT_2345', subtitle: '3 таблицы', value: '2 месяца, 22 дня' },
  ];

  const pageS = { display: 'flex', minHeight: '100vh', fontFamily: tokens.font.family, color: tokens.colors.primary, letterSpacing: '0.01em', margin: 0 };
  const mainS = { flex: 1, display: 'flex', flexDirection: 'column', background: '#fff', padding: 24, gap: 24, overflow: 'auto' };
  const toolS = { display: 'flex', gap: 8, alignItems: 'center' };
  const tabS = { display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 12px', borderRadius: 8, border: '1px solid transparent', background: 'transparent', fontSize: 14, fontWeight: 400, cursor: 'pointer', fontFamily: 'inherit', color: tokens.colors.secondary };
  const tabActiveS = { ...tabS, fontWeight: 500, border: `1px solid ${tokens.colors.primary}`, color: tokens.colors.primary };
  const contentS = { display: 'flex', gap: 24, flex: 1, alignItems: 'flex-start' };
  const tablesS = { flex: 1, display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start' };

  return (
    <div style={pageS}>
      <Sidebar />
      <div style={mainS}>
        <h1 style={{ fontWeight: 500, fontSize: 24, lineHeight: '32px', margin: 0 }}>Панель управления</h1>
        <div style={toolS}>
          <button style={tabS}>Загрузки</button>
          <button style={tabS}>Ресчёты</button>
          <button style={tabActiveS}>
            Дежурство
            <span style={{ width: 18, height: 18, borderRadius: '50%', background: tokens.colors.primary, color: '#fff', fontSize: 11, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 500 }}>3</span>
          </button>
        </div>
        <DutyOfficerCard />
        <div style={contentS}>
          <div style={tablesS}>
            <TableBlock title="Методы API" extraHeader="Ожидание" rows={apiRows} />
            <TableBlock title="Запросы на затягивание" extraHeader="Ожидание" rows={pullRows} />
            <TableBlock title="Ошибочные загрузки" empty="Сейчас активных заявок нет" />
            <TableBlock title="Ошибочные расчёты" empty="Сейчас активных заявок нет" />
          </div>
          <RightPanel />
        </div>
      </div>
    </div>
  );
}

