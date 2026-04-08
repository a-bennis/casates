'use client';

import { useState } from 'react';
import {
  AlertTriangle,
  Banknote,
  CalendarDays,
  Eye,
  FileText,
  MoveDownRight,
  MoveUpRight,
  UserRoundCheck,
  UsersRound,
  TrendingUp,
  ChevronDown,
  Search,
  X,
  ThermometerSnowflake,
  ThermometerSun,
} from 'lucide-react';
import styles from './dashboard.module.css';
import SearchableSelect from '@/components/SearchableSelect';

const summaryCards = [
  // First row (4 cards)
  {
    value: '19',
    label: 'Total Prospections',
    trend: '+6,4%',
    trendTone: 'positive',
    iconTone: 'blue',
    icon: Eye,
    yearCumulated: '26',
  },
  {
    value: '4',
    label: 'Opportunités',
    trend: '-6,4%',
    trendTone: 'negative',
    iconTone: 'gold',
    icon: UsersRound,
    yearCumulated: '142',
  },
  {
    value: '213',
    label: 'Clients actifs',
    trend: '+6,4%',
    trendTone: 'positive',
    iconTone: 'indigo',
    icon: UserRoundCheck,
    yearCumulated: '1 840',
  },
  {
    value: '84 320 MAD',
    label: 'CA du mois',
    trend: '+6,4%',
    trendTone: 'positive',
    iconTone: 'gray',
    icon: Banknote,
    yearCumulated: '942 500 MAD',
  },
  // Second row (3 cards)
  {
    value: '72%',
    label: 'Taux de Remplissage global',
    trend: '+2.1%',
    trendTone: 'positive',
    iconTone: 'sky',
    icon: TrendingUp,
    yearCumulated: '68%',
  },
  {
    value: '84%',
    label: 'Secteur négatif',
    trend: '+5%',
    trendTone: 'positive',
    iconTone: 'blue',
    icon: ThermometerSnowflake,
    yearCumulated: '79%',
  },
  {
    value: '92%',
    label: 'Secteur positif',
    trend: '+3%',
    trendTone: 'positive',
    iconTone: 'gold',
    icon: ThermometerSun,
    yearCumulated: '88%',
  },
];

const lineDataClients = [40, 62, 104, 81, 123, 103, 81, 145, 130, 112, 154, 132];
const lineDataVolume = [3000, 4500, 3800, 5200, 4800, 6100, 5500, 7200, 6800, 8100, 7500, 9200];
const lineLabels = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jui', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'];

const prospectionData = [
  { label: 'Converties', value: 28, color: '#1bb178' },
  { label: 'Non converties', value: 12, color: '#ef4d4d' },
];

const clientStatusData = [
  { label: 'Actifs', value: 156, color: '#4f46e5' },
  { label: 'Inactifs', value: 57, color: '#94a3b8' },
];

const volumeBars = [
  { label: 'Froid positif', value: 4200, color: '#a8b99c' },
  { label: 'Froid négatif', value: 3100, color: '#75ea6a' },
  { label: 'Stockage sec', value: 3600, color: '#857dc4' },
  { label: 'Transport', value: 3200, color: '#906b8d' },
];

function TrendIcon({ tone }) {
  if (tone === 'positive') return <MoveUpRight size={14} strokeWidth={2.2} />;
  if (tone === 'negative') return <MoveDownRight size={14} strokeWidth={2.2} />;
  return <AlertTriangle size={14} strokeWidth={2.2} />;
}

function LineChart({ data, max }) {
  const width = 860;
  const height = 250;
  const stepX = width / (data.length - 1);

  const points = data
    .map((value, index) => {
      const x = index * stepX;
      const y = height - (value / max) * (height - 20) - 10;
      return `${x},${y}`;
    })
    .join(' ');

  const areaPoints = `0,${height} ${points} ${width},${height}`;

  return (
    <div className={styles.chartBlock}>
      <svg viewBox={`0 0 ${width} ${height}`} className={styles.lineChart} style={{ overflow: 'visible' }} aria-hidden="true">
        {[0, 0.25, 0.5, 0.75, 1].map((p) => {
          const tick = max * p;
          const y = height - (tick / max) * (height - 20) - 10;
          return <line key={p} x1="0" x2={width} y1={y} y2={y} className={styles.chartGrid} />;
        })}
        {data.map((value, index) => {
          const x = index * stepX;
          const y = height - (value / max) * (height - 20) - 10;
          return <line key={index} x1={x} x2={x} y1={height} y2={y} className={styles.chartStem} />;
        })}
        <polygon points={areaPoints} className={styles.chartArea} style={{ fill: 'rgba(79, 70, 229, 0.1)' }} />
        <polyline points={points} className={styles.chartLine} style={{ stroke: '#4f46e5' }} />
        {data.map((value, index) => {
          const x = index * stepX;
          const y = height - (value / max) * (height - 20) - 10;
          return <circle key={index} cx={x} cy={y} r="4" className={styles.chartPoint} style={{ stroke: '#4f46e5' }} />;
        })}
      </svg>
      <div className={styles.chartAxisY}>
        {[max, max * 0.75, max * 0.5, max * 0.25, 0].map((tick) => (
          <span key={tick}>{Math.round(tick)}</span>
        ))}
      </div>
      <div className={styles.chartAxisX}>
        {lineLabels.map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
    </div>
  );
}

function DonutChart({ data, total, onSegmentClick, hovered: externalHovered, onHoverChange }) {
  const [internalHovered, setInternalHovered] = useState(null);
  const hovered = externalHovered || internalHovered;
  const radius = 65;
  const circumference = 2 * Math.PI * radius;
  let currentOffset = 0;

  const handleMouseEnter = (item) => {
    if (onHoverChange) onHoverChange(item);
    else setInternalHovered(item);
  };

  const handleMouseLeave = () => {
    if (onHoverChange) onHoverChange(null);
    else setInternalHovered(null);
  };

  return (
    <div className={styles.donutWrap}>
      <div className={styles.donutContainer} style={{ position: 'relative', width: '160px', height: '160px' }}>
        <svg viewBox="0 0 160 160" className={styles.donutChart} style={{ overflow: 'visible' }}>
          <circle cx="80" cy="80" r={radius} className={`${styles.donutCircle} ${styles.donutBackground}`} />
          {data.map((item, i) => {
            const isHovered = hovered?.label === item.label;
            const strokeDasharray = `${(item.value / total) * circumference} ${circumference}`;
            const strokeDashoffset = -currentOffset;
            currentOffset += (item.value / total) * circumference;

            return (
              <circle
                key={i}
                cx="80"
                cy="80"
                r={radius}
                className={styles.donutSegment}
                style={{
                  stroke: item.color,
                  strokeDasharray,
                  strokeDashoffset,
                  strokeWidth: isHovered ? 20 : 15,
                  opacity: hovered && !isHovered ? 0.6 : 1,
                  transformOrigin: '80px 80px',
                  transform: isHovered ? 'scale(1.05)' : 'none',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={() => handleMouseEnter(item)}
                onMouseLeave={handleMouseLeave}
                onClick={() => onSegmentClick?.(item)}
              />
            );
          })}
        </svg>
        <div className={styles.donutCenter}>
          {hovered ? (
            <>
              <strong style={{ fontSize: '1.5rem' }}>{hovered.value}</strong>
              <span style={{ fontSize: '0.8rem' }}>{Math.round((hovered.value / total) * 100)}%</span>
            </>
          ) : (
            <>
              <strong style={{ fontSize: '1.2rem', marginBottom: '2px' }}>{total}</strong>
              <span style={{ fontSize: '0.9rem' }}>Total</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ClientModal({ isOpen, onClose, title, clients }) {
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{title}</h3>
          <button className={styles.btnClose} onClick={onClose} style={{ cursor: 'pointer' }}><X size={20} /></button>
        </div>

        <div className={styles.searchBar}>
          <Search size={16} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Rechercher un client..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        <ul className={styles.clientList} style={{ marginTop: '16px' }}>
          {filteredClients.map((client, i) => (
            <li key={i} className={styles.clientItem}>
              <span style={{ fontWeight: 500 }}>{client.name}</span>
              <span style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>{client.date}</span>
            </li>
          ))}
          {filteredClients.length === 0 && (
            <li className={styles.clientItem} style={{ justifyContent: 'center', color: 'var(--muted)' }}>
              Aucun client trouvé.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const [chartType, setChartType] = useState('clients'); // 'clients' or 'volume'
  const [modalData, setModalData] = useState({ open: false, title: '', clients: [] });
  const [hoveredProspection, setHoveredProspection] = useState(null);
  const [hoveredClientStatus, setHoveredClientStatus] = useState(null);

  const activeClients = [
    { name: 'Atlas Import', date: 'Activité: Contrat en cours' },
    { name: 'Fresh Fruits', date: 'Activité: Livraison ce jour' },
    { name: 'Label Vie Group', date: 'Activité: Stockage positif' },
    { name: 'Marsa Maroc', date: 'Activité: Facturation mensuelle' },
  ];

  const inactiveClients = [
    { name: 'Logistique Nord Africa', date: 'Dernière activité: Janvier 2026' },
    { name: 'Sidi Ali Distribution', date: 'Dernière activité: Décembre 2025' },
    { name: 'Cosumar SA', date: 'Dernière activité: Février 2026' },
  ];

  const prospectList = [
    { name: 'Projet Extension Fridge', date: 'Potentiel: 45k MAD' },
    { name: 'Nouvel Entrepôt Tanger', date: 'Potentiel: 120k MAD' },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <button type="button" className={styles.periodButton} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CalendarDays size={18} />
          <span>30 derniers jours</span>
        </button>
      </div>

      <section className={styles.summaryGridRow1}>
        {summaryCards.slice(0, 4).map((card) => {
          const Icon = card.icon;
          return (
            <article key={card.label} className={styles.card}>
              <div className={`${styles.trendBadge} ${styles[`trend${card.trendTone.charAt(0).toUpperCase()}${card.trendTone.slice(1)}`]}`}>
                <TrendIcon tone={card.trendTone} />
                <span>{card.trend}</span>
              </div>
              <div className={`${styles.cardIcon} ${styles[`icon${card.iconTone.charAt(0).toUpperCase()}${card.iconTone.slice(1)}`]}`}>
                <Icon size={22} strokeWidth={2.2} />
              </div>
              <div className={styles.cardMeta}>
                <strong style={{ fontSize: '1.8rem' }}>{card.value}</strong>
                <span>{card.label}</span>
              </div>
              <div className={styles.yearCumulated}>
                <label>Cumul Annuel</label>
                <value>{card.yearCumulated}</value>
              </div>
            </article>
          );
        })}
      </section>

      <section className={styles.summaryGridRow2}>
        {summaryCards.slice(4).map((card) => {
          const Icon = card.icon;
          return (
            <article key={card.label} className={styles.card}>
              <div className={`${styles.trendBadge} ${styles[`trend${card.trendTone.charAt(0).toUpperCase()}${card.trendTone.slice(1)}`]}`}>
                <TrendIcon tone={card.trendTone} />
                <span>{card.trend}</span>
              </div>
              <div className={`${styles.cardIcon} ${styles[`icon${card.iconTone.charAt(0).toUpperCase()}${card.iconTone.slice(1)}`]}`}>
                <Icon size={22} strokeWidth={2.2} />
              </div>
              <div className={styles.cardMeta}>
                <strong style={{ fontSize: '1.8rem' }}>{card.value}</strong>
                <span>{card.label}</span>
              </div>
              <div className={styles.yearCumulated}>
                <label>Cumul Annuel</label>
                <value>{card.yearCumulated}</value>
              </div>
            </article>
          );
        })}
      </section>



      <div className={styles.lowerGrid}>
        <section className={styles.panel}>
          <h2>Prospections converties</h2>
          <DonutChart
            data={prospectionData}
            total={40}
            hovered={hoveredProspection}
            onHoverChange={setHoveredProspection}
            onSegmentClick={(seg) => setModalData({ open: true, title: `Détails Prospections: ${seg.label}`, clients: prospectList })}
          />
          <div className={styles.legend} style={{ marginTop: '20px' }}>
            {prospectionData.map(item => (
              <span
                key={item.label}
                className={styles.clickable}
                onMouseEnter={() => setHoveredProspection(item)}
                onMouseLeave={() => setHoveredProspection(null)}
                onClick={() => setModalData({ open: true, title: `Détails Prospections: ${item.label}`, clients: prospectList })}
              >
                <i style={{ background: item.color }} /> {item.label}
              </span>
            ))}
          </div>
        </section>

        <section className={styles.panel}>
          <h2>Clients actifs vs inactifs</h2>
          <DonutChart
            data={clientStatusData}
            total={213}
            hovered={hoveredClientStatus}
            onHoverChange={setHoveredClientStatus}
            onSegmentClick={(seg) => setModalData({
              open: true,
              title: `Liste des clients ${seg.label.toLowerCase()}`,
              clients: seg.label.toLowerCase() === 'actifs' ? activeClients : inactiveClients
            })}
          />
          <div className={styles.legend} style={{ marginTop: '20px' }}>
            {clientStatusData.map(item => (
              <span
                key={item.label}
                className={styles.clickable}
                onMouseEnter={() => setHoveredClientStatus(item)}
                onMouseLeave={() => setHoveredClientStatus(null)}
                onClick={() => setModalData({
                  open: true,
                  title: `Liste des clients ${item.label.toLowerCase()}`,
                  clients: item.label.toLowerCase() === 'actifs' ? activeClients : inactiveClients
                })}
              >
                <i style={{ background: item.color }} /> {item.label}
              </span>
            ))}
          </div>
        </section>

        <section className={styles.panel}>
          <div className={styles.toggleHeader} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative' }}>
            <h2 style={{ margin: 0 }}>{chartType === 'clients' ? 'Nombre de clients effectués par mois' : "Volume d'affaires mensuel"}</h2>
            <div className={styles.dropdownContainer}>
              <SearchableSelect
                className={styles.chartSelect}
                value={chartType}
                onChange={(e) => setChartType(e.target.value)}
              >
                <option value="clients">Clients par mois</option>
                <option value="volume">Volume d'affaires</option>
              </SearchableSelect>
            </div>
          </div>
          {chartType === 'clients' ? (
            <LineChart data={lineDataClients} max={160} />
          ) : (
            <LineChart data={lineDataVolume} max={10000} />
          )}
        </section>

        <section className={`${styles.panel}`}>
          <h2>Volume par type de besoin</h2>
          <div className={styles.barChart}>
            <div className={styles.barAxisY}>
              <span>6k</span>
              <span>4.5k</span>
              <span>3k</span>
              <span>1.5k</span>
              <span>0</span>
            </div>
            <div className={styles.barPlot}>
              <div className={styles.barGrid} />
              <div className={styles.bars}>
                {volumeBars.map((bar) => (
                  <div key={bar.label} className={styles.barItem}>
                    <div className={styles.barValue}>
                      <div
                        className={styles.bar}
                        style={{ height: `${(bar.value / 6000) * 180}px`, background: bar.color }}
                      />
                    </div>
                    <span>{bar.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      <ClientModal
        isOpen={modalData.open}
        onClose={() => setModalData({ ...modalData, open: false })}
        title={modalData.title}
        clients={modalData.clients}
      />
    </div>
  );
}
