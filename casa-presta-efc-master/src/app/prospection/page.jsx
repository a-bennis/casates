'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Download, Plus, CalendarCheck2, BadgeAlert, Clock3, CalendarRange,
  Search, EllipsisVertical, PencilLine, FilePlus2, UserRoundPlus, BadgeX, Filter, X, FileDown, FileText,
  ChevronLeft, ChevronRight, MoveUpRight, MoveDownRight, AlertTriangle, ChevronDown, CalendarDays
} from 'lucide-react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import styles from './prospection.module.css';
import SearchableSelect from '@/components/SearchableSelect';

function TrendIcon({ tone }) {
  if (tone === 'positive') return <MoveUpRight size={14} strokeWidth={2.2} />;
  if (tone === 'negative') return <MoveDownRight size={14} strokeWidth={2.2} />;
  return <AlertTriangle size={14} strokeWidth={2.2} />;
}

export default function ProspectionPage() {
  const [mainTab, setMainTab] = useState('calendar');
  const [activeTab, setActiveTab] = useState('prospects');
  const [actionMenuOpen, setActionMenuOpen] = useState(null);
  const [filterModalOpen, setFilterModalOpen] = useState(false);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const [isQuoteRequestModalOpen, setIsQuoteRequestModalOpen] = useState(false);
  const [isPlanVisitModalOpen, setIsPlanVisitModalOpen] = useState(false);
  const [isPlanActionModalOpen, setIsPlanActionModalOpen] = useState(false);
  const [visitSource, setVisitSource] = useState('prospect');
  const [selectedClient, setSelectedClient] = useState('');
  const [selectedProspectRef, setSelectedProspectRef] = useState('');

  const clientContacts = {
    'Global Market SARL': 'M. Ahmed Alami',
    'Atlas Import-Export': 'M. Said Bennani',
    'Frais Express': 'M. Karim Idrissi'
  };

  const prospectData = {
    'P-001': { client: 'Global Market SARL', contact: 'M. Ahmed Alami' },
    'P-002': { client: 'Atlas Import-Export', contact: 'M. Said Bennani' },
    'P-003': { client: 'Frais Express', contact: 'M. Karim Idrissi' }
  };

  const [contactName, setContactName] = useState('');

  useEffect(() => {
    if (visitSource === 'prospect') {
      setContactName(prospectData[selectedProspectRef]?.contact || '');
    } else {
      setContactName(clientContacts[selectedClient] || '');
    }
  }, [selectedClient, selectedProspectRef, visitSource]);

  const router = useRouter();

  const handleActionMenu = (id) => {
    setActionMenuOpen(actionMenuOpen === id ? null : id);
  };

  const handleProspectOpen = (prospectId) => {
    router.push(`/prospection/${encodeURIComponent(prospectId)}`);
  };

  const handleQuoteRequestOpen = () => {
    router.push('/demandes-de-devis');
  };

  return (
    <>
      {/* 1. Days filter */}
      <div className={styles.toolbar}>
        <button className={styles.dateButton} type="button">
          <CalendarDays size={18} />
          30 derniers jours
        </button>
      </div>

      {/* 2. KPIs row */}
      {/* Prospection KPIs */}
      <h3 style={{ fontSize: '0.82rem', fontWeight: 700, color: '#444', marginTop: '14px', marginBottom: '6px', paddingLeft: '4px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Pipeline Prospection</h3>
      <div className={styles.cards} style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
        {[
          { icon: Search, value: '12', label: 'Prospections', iconTone: 'iconIndigo', trend: '+2', trendTone: 'positive', cumBatch: '84' },
          { icon: BadgeX, value: '2', label: 'Perdus', iconTone: 'red', trend: '+1', trendTone: 'negative', cumBatch: '15' },
          { icon: CalendarCheck2, value: '4', label: 'Gagnés', iconTone: 'green', trend: '+1', trendTone: 'positive', cumBatch: '28' },
          { icon: Clock3, value: '5', label: 'En Étude', iconTone: 'iconGold', trend: '0', trendTone: 'neutral', cumBatch: '32' },
          { icon: AlertTriangle, value: '1', label: 'Promesses', iconTone: 'iconGray', trend: '0', trendTone: 'neutral', cumBatch: '9' },
        ].map((card, idx) => {
          const Icon = card.icon;
          return (
            <article key={idx} className={styles.card}>
              <div className={`${styles.trendBadge} ${styles[`trend${card.trendTone.charAt(0).toUpperCase()}${card.trendTone.slice(1)}`]}`}>
                <TrendIcon tone={card.trendTone} />
                <span>{card.trend}</span>
              </div>
              <div className={`${styles.cardIcon} ${styles[card.iconTone] || styles.violet}`}>
                <Icon size={16} />
              </div>
              <div className={styles.cardMeta}>
                <strong>{card.value}</strong>
                <span>{card.label}</span>
              </div>
              <div className={styles.yearCumulated}>
                <label>Total</label>
                <value>{card.cumBatch}</value>
              </div>
            </article>
          );
        })}
      </div>

      {/* 2nd row: Visites & Actions (Merged) */}
      <h3 style={{ fontSize: '0.82rem', fontWeight: 700, color: '#444', marginTop: '16px', marginBottom: '6px', paddingLeft: '4px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Visites & Actions de suivi</h3>
      <div className={styles.cards} style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {/* Card 1: Visites Stats */}
        <article className={styles.card}>
          <div className={`${styles.cardIcon} ${styles.iconIndigo}`}>
            <CalendarDays size={16} />
          </div>
          <div className={styles.cardMeta}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 500 }}>Total Visites</span>
              <strong style={{ fontSize: '1.4rem' }}>24</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderTop: '1px solid #f0f0f0', paddingTop: '6px' }}>
              <span style={{ fontSize: '0.78rem', color: '#777' }}>Retard {'>'} semaine</span>
              <strong style={{ fontSize: '1.1rem', color: '#ef4444' }}>2</strong>
            </div>
          </div>
        </article>

        {/* Card 2: Planning Stats */}
        <article className={styles.card}>
          <div className={`${styles.cardIcon} ${styles.iconGold}`}>
            <CalendarRange size={16} />
          </div>
          <div className={styles.cardMeta}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 500 }}>Cette semaine</span>
              <strong style={{ fontSize: '1.4rem' }}>6</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderTop: '1px solid #f0f0f0', paddingTop: '6px' }}>
              <span style={{ fontSize: '0.78rem', color: '#777' }}>Aujourd'hui</span>
              <strong style={{ fontSize: '1.1rem', color: 'var(--accent)' }}>3</strong>
            </div>
          </div>
        </article>

        {/* Card 3: Actions Stats */}
        <article className={styles.card}>
          <div className={`${styles.cardIcon} ${styles.iconBlue}`}>
            <FilePlus2 size={16} />
          </div>
          <div className={styles.cardMeta}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 500 }}>Total Actions</span>
              <strong style={{ fontSize: '1.4rem' }}>8</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderTop: '1px solid #f0f0f0', paddingTop: '6px' }}>
              <span style={{ fontSize: '0.78rem', color: '#777' }}>Actions en retard</span>
              <strong style={{ fontSize: '1.1rem', color: '#ef4444' }}>3</strong>
            </div>
          </div>
        </article>
      </div>

      {/* 3. Action buttons (Exporter / Ajouter) */}
      <div className={styles.toolbar} style={{ marginTop: '20px', marginBottom: '10px' }}>
        <div style={{ position: 'relative' }}>
          <button className={styles.button} type="button" onClick={() => setExportMenuOpen(!exportMenuOpen)}>
            <Download size={16} />
            Exporter
          </button>
          {exportMenuOpen && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              marginTop: '4px',
              background: 'white',
              border: '1px solid #ddd',
              borderRadius: '8px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              zIndex: 10,
              minWidth: '140px'
            }}>
              <button onClick={() => setExportMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', width: '100%', border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left', fontSize: '14px', borderBottom: '1px solid #eee' }}>
                <FileDown size={14} color="#1bb178" /> Excel (.xlsx)
              </button>
              <button onClick={() => setExportMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', width: '100%', border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left', fontSize: '14px' }}>
                <FileText size={14} color="#ef4d4d" /> PDF (.pdf)
              </button>
            </div>
          )}
        </div>
        <button className={`${styles.button} ${styles.black}`} type="button" onClick={() => setIsPlanActionModalOpen(true)}>
          <CalendarCheck2 size={16} />
          Planifier une action
        </button>
        <Link href="/prospection/nouvelle" className={`${styles.button} ${styles.primary}`}>
          <Plus size={16} />
          Ajouter une prospection
        </Link>
      </div>

      <div className={styles.viewTabBar}>
        <button
          className={`${styles.viewTab} ${mainTab === 'calendar' ? styles.viewTabActive : ''}`}
          onClick={() => setMainTab('calendar')}
        >
          Calendrier des rendez-vous
        </button>
        <button
          className={`${styles.viewTab} ${mainTab === 'list' ? styles.viewTabActive : ''}`}
          onClick={() => setMainTab('list')}
        >
          Vue liste
        </button>


      </div>



      {mainTab === 'list' ? (
        <section className={styles.panel}>
          <div className="tableToolbar">
            <div className="tableActions">
              <label className="tableSearch">
                <Search size={16} />
                <input type="search" placeholder={`Rechercher un ${activeTab === 'prospects' ? 'prospect' : 'action'}...`} />
              </label>

              <div style={{ position: 'relative' }}>
                <button className="filterBtn" onClick={() => setExportMenuOpen(!exportMenuOpen)}>
                  <Download size={16} />
                  Exporter
                </button>
                {exportMenuOpen && (
                  <div style={{
                    position: 'absolute',
                    top: '100%',
                    right: 0,
                    marginTop: '4px',
                    background: 'white',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    zIndex: 10,
                    minWidth: '140px'
                  }}>
                    <button onClick={() => setExportMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', width: '100%', border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left', fontSize: '14px', borderBottom: '1px solid #eee' }}>
                      <FileDown size={14} color="#1bb178" /> Excel (.xlsx)
                    </button>
                    <button onClick={() => setExportMenuOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', width: '100%', border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left', fontSize: '14px' }}>
                      <FileText size={14} color="#ef4d4d" /> PDF (.pdf)
                    </button>
                  </div>
                )}
              </div>

              <button className="filterBtn" onClick={() => setFilterModalOpen(true)}>
                <Filter size={16} />
                Filtres
              </button>
            </div>
          </div>

          <div className={styles.tabs} role="tablist">
            <button
              className={`${styles.tab} ${activeTab === 'prospects' ? styles.active : ''}`}
              onClick={() => setActiveTab('prospects')}
            >
              Liste des prospects
            </button>
            <button
              className={`${styles.tab} ${activeTab === 'actions' ? styles.active : ''}`}
              onClick={() => setActiveTab('actions')}
            >
              Actions à réaliser
            </button>
            <button
              className={`${styles.tab} ${activeTab === 'retard' ? styles.active : ''}`}
              onClick={() => setActiveTab('retard')}
            >
              Visites en retard
            </button>
          </div>

          {activeTab === 'prospects' && (
            <div className={styles.tablePanel}>
              <div className={styles.tableWrap}>
                <table>
                  <thead>
                    <tr>
                      <th>N°</th>
                      <th>Prospect</th>
                      <th>Date de prospection</th>
                      <th>Nature de prospection</th>
                      <th>Type</th>
                      <th>Activité</th>
                      <th>Commercial</th>
                      <th>Nb devis</th>
                      <th>Statut pipeline</th>
                      <th>Potentiel (MAD)</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { id: 'P-002', name: 'Atlas Import', dateP: '12/03/2026', nature: 'Visite chez client', type: 'Morale', activity: 'Grossiste alimentaire', com: 'Y. El Mansouri', nb: 2, status: 'En Étude', color: 'etude', pot: '12 000' },
                      { id: 'P-003', name: 'Fresh Fruits', dateP: '10/03/2026', nature: 'Téléphone', type: 'Morale', activity: 'Importateur produits frais', com: 'Y. El Mansouri', nb: 1, status: 'Nouveau', color: 'nouveau', pot: '12 000' },
                      { id: 'P-004', name: 'Green Market', dateP: '08/03/2026', nature: 'Mail', type: 'Morale', activity: 'Fruits & légumes import', com: 'Y. El Mansouri', nb: 0, status: 'Gagné', color: 'gagne', pot: '12 000' },
                      { id: 'P-005', name: 'Nord Logistic', dateP: '05/03/2026', nature: 'Visite sur place', type: 'Morale', activity: 'Transport frigorifique', com: 'Y. El Mansouri', nb: 1, status: 'En Étude', color: 'etude', pot: '12 000' },
                    ].map((row, idx) => {
                      const isClickable = idx === 0; // demo: only first row is clickable

                      return (
                        <tr
                          key={row.id}
                          className={isClickable ? styles.clickableRow : undefined}
                          role={isClickable ? 'link' : undefined}
                          tabIndex={isClickable ? 0 : undefined}
                          onClick={isClickable ? () => handleProspectOpen(row.id) : undefined}
                          onKeyDown={isClickable ? (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              handleProspectOpen(row.id);
                            }
                          } : undefined}
                          aria-label={isClickable ? `Ouvrir le prospect ${row.id}` : undefined}
                        >
                          <td>{row.id}</td>
                          <td>{row.name}</td>
                          <td>{row.dateP}</td>
                          <td>{row.nature}</td>
                          <td>{row.type}</td>
                          <td>{row.activity}</td>
                          <td>{row.com}</td>
                          <td>{row.nb}</td>
                          <td><span className={`${styles.pill} ${styles[row.color]}`}>{row.status}</span></td>
                          <td>{row.pot}</td>
                          <td style={{ position: 'relative' }}>
                            <button
                              className={styles.actionTrigger}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleActionMenu(row.id);
                              }}
                            >
                              <EllipsisVertical size={16} />
                            </button>
                            {actionMenuOpen === row.id && (
                              <div className={styles.actionMenu} onClick={(e) => e.stopPropagation()}>
                                <button className={styles.actionMenuItem} type="button"><span className={`${styles.actionMenuIcon} ${styles.edit}`}><PencilLine size={13} /></span><span>Modifier</span></button>
                                <button className={styles.actionMenuItem} type="button" onClick={handleQuoteRequestOpen}><span className={`${styles.actionMenuIcon} ${styles.quote}`}><FilePlus2 size={13} /></span><span>Demander devis</span></button>
                                <button className={styles.actionMenuItem} type="button"><span className={`${styles.actionMenuIcon} ${styles.assign}`}><UserRoundPlus size={13} /></span><span>Affecter a un commercial</span></button>
                                <button className={styles.actionMenuItem} type="button"><span className={`${styles.actionMenuIcon} ${styles.schedule}`}><Clock3 size={13} /></span><span>Planifier un rappel</span></button>
                                <button className={styles.actionMenuItem} type="button"><span className={`${styles.actionMenuIcon} ${styles.closeIcon}`}><BadgeX size={13} /></span><span>Cloturer la prospection</span></button>
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot className={styles.tableFooter}>
                    <tr>
                      <td colSpan={10} style={{ textAlign: 'right', fontWeight: 700, padding: '12px 18px' }}>Total Potentiel :</td>
                      <td style={{ fontWeight: 800, color: 'var(--accent-dark)', padding: '12px 18px' }}>48 000 MAD</td>
                      <td></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              <div className={styles.pagination}>
                <div className={styles.paginationInfo}>
                  Affichage de <strong>1</strong> à <strong>4</strong> sur <strong>24</strong> prospects
                </div>
                <div className={styles.paginationPages}>
                  <button className={styles.paginationArrow} disabled aria-label="Précédent">
                    <ChevronLeft size={16} />
                  </button>
                  <button className={`${styles.page} ${styles.active}`}>1</button>
                  <button className={styles.page}>2</button>
                  <button className={styles.page}>3</button>
                  <button className={styles.page}>...</button>
                  <button className={styles.page}>6</button>
                  <button className={styles.paginationArrow} aria-label="Suivant">
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'actions' && (
            <div className={styles.tablePanel}>
              <div className={styles.tableWrap}>
                <table>
                  <thead>
                    <tr>
                      <th>Date prévue</th>
                      <th>Prospect</th>
                      <th>Type d&apos;action</th>
                      <th>Description</th>
                      <th>Commercial</th>
                      <th>Priorité</th>
                      <th>Statut</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { date: '10/03/2026', name: 'Atlas Import', type: 'Relance devis', desc: "Relancer le client suite a l'envoi du devis de transport frigorifique.", com: 'Y. El Mansouri', prio: 'Haute', prioColor: 'high', status: 'En attente', color: 'lavender' },
                      { date: '11/03/2026', name: 'Fresh Fruits', type: 'Appel', desc: "Appeler pour confirmer les volumes hebdomadaires et le besoin en import frais.", com: 'Y. El Mansouri', prio: 'Moyenne', prioColor: 'medium', status: 'Planifié', color: 'green' },
                      { date: '12/03/2026', name: 'Nord Logistic', type: 'Visite site', desc: "Visiter la plateforme logistique pour cadrer les contraintes d'exploitation.", com: 'Y. El Mansouri', prio: 'Haute', prioColor: 'high', status: 'En attente', color: 'lavender' },
                      { date: '13/03/2026', name: 'Green Market', type: 'Negociation', desc: "Negocier la remise sur le tarif mensuel avant validation finale du contrat.", com: 'Y. El Mansouri', prio: 'Moyenne', prioColor: 'medium', status: 'En cours', color: 'gold' },
                    ].map((row, idx) => (
                      <tr key={idx}>
                        <td>{row.date}</td>
                        <td>{row.name}</td>
                        <td>{row.type}</td>
                        <td>{row.desc}</td>
                        <td>{row.com}</td>
                        <td><span className={`${styles.priorityChip} ${styles[row.prioColor]}`}>{row.prio}</span></td>
                        <td><span className={`${styles.pill} ${styles[row.color]}`}>{row.status}</span></td>
                        <td style={{ position: 'relative' }}>
                          <button className={styles.actionTrigger} onClick={() => handleActionMenu(idx)}>
                            <EllipsisVertical size={16} />
                          </button>
                          {actionMenuOpen === idx && (
                            <div className={styles.actionMenu}>
                              <button className={styles.actionMenuItem}><span className={`${styles.actionMenuIcon} ${styles.edit}`}><PencilLine size={13} /></span><span>Modifier</span></button>
                              <button className={styles.actionMenuItem}><span className={`${styles.actionMenuIcon} ${styles.closeIcon}`}><BadgeX size={13} /></span><span>Cloturer</span></button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'retard' && (
            <div className={styles.tablePanel}>
              <div className={styles.tableWrap}>
                <table>
                  <thead>
                    <tr>
                      <th>Date initiale</th>
                      <th>Date prévue</th>
                      <th>Prospect</th>
                      <th>Type d&apos;action</th>
                      <th>Description</th>
                      <th>Commercial</th>
                      <th>Priorité</th>
                      <th>Statut</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { dateInit: '05/02/2026', datePrev: '05/03/2026', name: 'Supermarché du Nord', type: 'Relance devis', desc: 'Relancer pour validation du devis de stockage.', com: 'Y. El Mansouri', prio: 'Haute', prioColor: 'high', status: 'En retard', color: 'red' },
                      { dateInit: '08/02/2026', datePrev: '08/03/2026', name: 'Epicerie Fine Centrale', type: 'Visite site', desc: 'Visite pour l\'extension de la chambre froide.', com: 'S. Bennani', prio: 'Moyenne', prioColor: 'medium', status: 'En retard', color: 'red' },
                    ].map((row, idx) => (
                      <tr key={idx}>
                        <td>{row.dateInit}</td>
                        <td>{row.datePrev}</td>
                        <td>{row.name}</td>
                        <td>{row.type}</td>
                        <td>{row.desc}</td>
                        <td>{row.com}</td>
                        <td><span className={`${styles.priorityChip} ${styles[row.prioColor]}`}>{row.prio}</span></td>
                        <td><span className={`${styles.pill} ${styles[row.color]}`}>{row.status}</span></td>
                        <td style={{ position: 'relative' }}>
                          <button className={styles.actionTrigger} onClick={() => handleActionMenu(`retard-${idx}`)}>
                            <EllipsisVertical size={16} />
                          </button>
                          {actionMenuOpen === `retard-${idx}` && (
                            <div className={styles.actionMenu}>
                              <button className={styles.actionMenuItem}><span className={`${styles.actionMenuIcon} ${styles.edit}`}><PencilLine size={13} /></span><span>Modifier</span></button>
                              <button className={styles.actionMenuItem}><span className={`${styles.actionMenuIcon} ${styles.closeIcon}`}><BadgeX size={13} /></span><span>Cloturer</span></button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      ) : (
        <div className={styles.calendarWrap}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '14px' }}>
            <button
              className={`${styles.button} ${styles.primary}`}
              onClick={() => setIsPlanVisitModalOpen(true)}
              style={{ height: '34px', fontSize: '0.82rem', marginBottom: '12px' }}
            >
              <CalendarCheck2 size={16} />
              Planifier une visite
            </button>
          </div>
          <FullCalendar
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            initialView="dayGridMonth"
            headerToolbar={{
              left: 'prev,next today',
              center: 'title',
              right: 'dayGridMonth,timeGridWeek'
            }}
            locale="fr"
            buttonText={{
              today: "Aujourd'hui",
              month: 'Mois',
              week: 'Semaine'
            }}
            events={[
              { title: 'Visite Atlas Import', start: '2026-03-12T10:00:00', backgroundColor: 'rgba(148, 194, 69, 0.1)', borderColor: 'var(--accent)', textColor: '#5d7a22' },
              { title: 'Appel Fresh Fruits', start: '2026-03-10T14:30:00', backgroundColor: 'rgba(231, 76, 60, 0.08)', borderColor: '#e74c3c', textColor: '#d14536' },
              { title: 'Point commercial', start: '2026-03-16T09:30:00', backgroundColor: 'rgba(148, 194, 69, 0.1)', borderColor: 'var(--accent)', textColor: '#5d7a22' }
            ]}
            height="auto"
          />
        </div>
      )}

      {filterModalOpen && (
        <div className="filterModalOverlay" onClick={() => setFilterModalOpen(false)}>
          <div className="filterModalContent" onClick={e => e.stopPropagation()}>
            <div className="filterModalHeader">
              <h3>Filtres de recherche</h3>
              <button className="filterModalClose" onClick={() => setFilterModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="filterModalBody">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="filterField">
                  <label>Prospect</label>
                  <div className={styles.inputShell}>
                    <input type="text" className="filterSelect" placeholder="Ex: Atlas Import" style={{ padding: '0 12px' }} />
                  </div>
                </div>
                <div className="filterField">
                  <label>Du</label>
                  <div className={styles.inputShell}>
                    <input type="date" className="filterSelect" style={{ padding: '0 12px' }} />
                  </div>
                </div>
                <div className="filterField">
                  <label>Au</label>
                  <div className={styles.inputShell}>
                    <input type="date" className="filterSelect" style={{ padding: '0 12px' }} />
                  </div>
                </div>
                <div className="filterField">
                  <label>Nature</label>
                  <div className={styles.inputShell}>
                    <SearchableSelect className="filterSelect" defaultValue="">
                      <option value="" disabled>Sélectionner une nature</option>
                      <option>Visite chez client</option>
                      <option>Téléphone</option>
                      <option>Mail</option>
                    </SearchableSelect>
                  </div>
                </div>
                <div className="filterField">
                  <label>Statut</label>
                  <div className={styles.inputShell}>
                    <SearchableSelect className="filterSelect" defaultValue="">
                      <option value="" disabled>Sélectionner un statut</option>
                      <option>Nouveau</option>
                      <option>En Étude</option>
                      <option>Gagné</option>
                      <option>Perdu</option>
                      <option>En Sommeil</option>
                    </SearchableSelect>
                  </div>
                </div>
                <div className="filterField">
                  <label>Commercial</label>
                  <div className={styles.inputShell}>
                    <SearchableSelect className="filterSelect" defaultValue="">
                      <option value="" disabled>Sélectionner un commercial</option>
                      <option>Youssef El Mansouri</option>
                    </SearchableSelect>
                  </div>
                </div>
              </div>
            </div>
            <div className="filterModalFooter">
              <button className={styles.button} onClick={() => setFilterModalOpen(false)}>Réinitialiser</button>
              <button className={`${styles.button} ${styles.primary}`} onClick={() => setFilterModalOpen(false)}>Appliquer les filtres</button>
            </div>
          </div>
        </div>
      )}
      {isPlanVisitModalOpen && (
        <div className="filterModalOverlay" onClick={() => setIsPlanVisitModalOpen(false)}>
          <div className="filterModalContent" style={{ maxWidth: '600px' }} onClick={e => e.stopPropagation()}>
            <div className="filterModalHeader">
              <h3>Planifier une visite</h3>
              <button className="filterModalClose" onClick={() => setIsPlanVisitModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="filterModalBody">
              <div style={{ display: 'grid', gap: '20px' }}>
                {/* Source Toggle */}
                <div className={styles.sourceToggle}>
                  <button
                    type="button"
                    className={`${styles.sourceBtn} ${visitSource === 'exist' ? styles.sourceBtnActive : ''}`}
                    onClick={() => setVisitSource('exist')}
                  >
                    Client existant
                  </button>
                  <button
                    type="button"
                    className={`${styles.sourceBtn} ${visitSource === 'prospect' ? styles.sourceBtnActive : ''}`}
                    onClick={() => setVisitSource('prospect')}
                  >
                    Depuis prospection
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  {visitSource === 'prospect' ? (
                    <>
                      <div className="filterField">
                        <label>Réf de prospection</label>
                        <div className={styles.inputShell}>
                          <SearchableSelect
                            className="filterSelect"
                            style={{ padding: '0 12px' }}
                            value={selectedProspectRef}
                            onChange={(e) => setSelectedProspectRef(e.target.value)}
                          >
                            <option value="" disabled>Sélectionner</option>
                            <option value="P-001">P-001</option>
                            <option value="P-002">P-002</option>
                            <option value="P-003">P-003</option>
                          </SearchableSelect>
                          <span className={styles.fieldIcon}><ChevronDown size={14} /></span>
                        </div>
                      </div>
                      <div className="filterField">
                        <label>Nom client</label>
                        <div className={styles.inputShell}>
                          <input
                            type="text"
                            className="filterSelect"
                            value={prospectData[selectedProspectRef]?.client || ''}
                            readOnly
                            placeholder="Nom du client"
                            style={{ padding: '0 12px', background: '#f5f5f5', cursor: 'not-allowed' }}
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="filterField" style={{ gridColumn: '1 / -1' }}>
                      <label>Nom client</label>
                      <div className={styles.inputShell}>
                        <SearchableSelect
                          className="filterSelect"
                          style={{ padding: '0 12px' }}
                          value={selectedClient}
                          onChange={(e) => setSelectedClient(e.target.value)}
                        >
                          <option value="" disabled>Sélectionner un client</option>
                          <option value="Global Market SARL">Global Market SARL</option>
                          <option value="Atlas Import-Export">Atlas Import-Export</option>
                          <option value="Frais Express">Frais Express</option>
                        </SearchableSelect>
                        <span className={styles.fieldIcon}><ChevronDown size={14} /></span>
                      </div>
                    </div>
                  )}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="filterField">
                    <label>Nom de contact</label>
                    <div className={styles.inputShell}>
                      <input
                        type="text"
                        className="filterSelect"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Contact"
                        style={{ padding: '0 12px' }}
                      />
                    </div>
                  </div>
                  <div className="filterField">
                    <label>Canal de la visite</label>
                    <div className={styles.inputShell}>
                      <SearchableSelect className="filterSelect" defaultValue="">
                        <option value="" disabled>Sélectionner</option>
                        <option>Visite chez client</option>
                        <option>Visite sur place</option>
                        <option>Telephone</option>
                        <option>Mail</option>
                        <option>Recommandation autre client</option>
                        <option>Salon</option>
                      </SearchableSelect>
                      <span className={styles.fieldIcon}><ChevronDown size={14} /></span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="filterField">
                    <label>Date de la visite</label>
                    <div className={styles.inputShell}>
                      <input type="date" className="filterSelect" style={{ padding: '0 12px' }} />
                    </div>
                  </div>
                  <div className="filterField">
                    <label>Heure de la visite</label>
                    <div className={styles.inputShell}>
                      <input type="time" className="filterSelect" style={{ padding: '0 12px' }} />
                    </div>
                  </div>
                </div>

                <div className="filterField">
                  <label>Note / Ordre du jour</label>
                  <div className={styles.textareaShell}>
                    <textarea
                      placeholder="Sujets à aborder lors de la visite..."
                      style={{
                        width: '100%',
                        minHeight: '100px',
                        padding: '12px',
                        border: '1px solid var(--line)',
                        borderRadius: '10px',
                        outline: 'none',
                        fontSize: '0.88rem'
                      }}
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>
            <div className="filterModalFooter">
              <button className={styles.button} onClick={() => setIsPlanVisitModalOpen(false)}>Annuler</button>
              <button className={`${styles.button} ${styles.primary}`} onClick={() => setIsPlanVisitModalOpen(false)}>Confirmer le rendez-vous</button>
            </div>
          </div>
        </div>
      )}

      {isPlanActionModalOpen && (
        <div className="filterModalOverlay" onClick={() => setIsPlanActionModalOpen(false)}>
          <div className="filterModalContent" style={{ maxWidth: '600px' }} onClick={e => e.stopPropagation()}>
            <div className="filterModalHeader">
              <h3>Planifier une action</h3>
              <button className="filterModalClose" onClick={() => setIsPlanActionModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="filterModalBody">
              <div style={{ display: 'grid', gap: '20px' }}>
                <div className="filterField">
                  <label>Prospect</label>
                  <div className={styles.inputShell}>
                    <SearchableSelect className="filterSelect" style={{ padding: '0 12px' }} defaultValue="">
                      <option value="" disabled>Sélectionner un prospect</option>
                      {Object.keys(prospectData).map(ref => (
                        <option key={ref} value={ref}>{prospectData[ref].client} ({ref})</option>
                      ))}
                    </SearchableSelect>
                    <span className={styles.fieldIcon}><ChevronDown size={14} /></span>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="filterField">
                    <label>Type d&apos;action</label>
                    <div className={styles.inputShell}>
                      <SearchableSelect className="filterSelect" style={{ padding: '0 12px' }} defaultValue="">
                        <option value="" disabled>Sélectionner</option>
                        <option>Appel téléphonique</option>
                        <option>Email de présentation</option>
                        <option>Visite commerciale</option>
                        <option>Envoi documentation</option>
                        <option>Invitation événement</option>
                      </SearchableSelect>
                      <span className={styles.fieldIcon}><ChevronDown size={14} /></span>
                    </div>
                  </div>
                  <div className="filterField">
                    <label>Date prévue</label>
                    <div className={styles.inputShell}>
                      <input type="date" className="filterSelect" style={{ padding: '0 12px' }} />
                    </div>
                  </div>
                </div>

                <div className="filterField">
                  <label>Priorité</label>
                  <div className={styles.inputShell}>
                    <SearchableSelect className="filterSelect" style={{ padding: '0 12px' }} defaultValue="Moyenne">
                      <option>Basse</option>
                      <option>Moyenne</option>
                      <option>Haute</option>
                    </SearchableSelect>
                    <span className={styles.fieldIcon}><ChevronDown size={14} /></span>
                  </div>
                </div>

                <div className="filterField">
                  <label>Description</label>
                  <div className={styles.textareaShell}>
                    <textarea
                      placeholder="Détails de l'action à réaliser..."
                      style={{
                        width: '100%',
                        minHeight: '100px',
                        padding: '12px',
                        border: '1px solid var(--line)',
                        borderRadius: '10px',
                        outline: 'none',
                        fontSize: '0.88rem',
                        resize: 'vertical'
                      }}
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>
            <div className="filterModalFooter">
              <button className={styles.button} onClick={() => setIsPlanActionModalOpen(false)}>Annuler</button>
              <button className={`${styles.button} ${styles.black}`} onClick={() => setIsPlanActionModalOpen(false)}>Planifier l&apos;action</button>
            </div>
          </div>
        </div>
      )}

    </>
  );
}
