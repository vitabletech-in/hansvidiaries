'use client';

import {useEffect, useState} from 'react';

const STORAGE_KEY = 'hansvi-vaccine-tracker-v2';

const SCHEDULE = [
  {
    stage: 'At Birth',
    offsetDays: 0,
    ageNote: 'Within 24 hrs – before hospital discharge',
    vaccines: [
      {id: 'bcg', name: 'BCG', track: 'uip', route: 'Injection', why: 'Protects against severe forms of tuberculosis (TB) such as TB meningitis.'},
      {id: 'hepb-0', name: 'Hepatitis B (Birth Dose)', track: 'uip', route: 'Injection', why: 'Protects the liver against Hepatitis B virus passed at birth or later.'},
      {id: 'opv-0', name: 'OPV-0 (Oral Polio)', track: 'uip', route: 'Oral drops', why: 'Early mucosal protection against poliovirus.'},
    ],
  },
  {
    stage: '6 Weeks (~1.5 Months)',
    offsetDays: 42,
    ageNote: 'First primary immunization visit',
    vaccines: [
      {id: 'penta-1', name: 'Pentavalent-1 (DTwP / DTaP + Hep B + Hib)', track: 'uip', route: 'Injection', why: 'Guards against 5 serious illnesses: Diphtheria, Tetanus, Whooping Cough (Pertussis), Hepatitis B, and Hib meningitis/pneumonia.'},
      {id: 'ipv-1', name: 'IPV-1 (Inactivated Polio)', track: 'uip', route: 'Injection', why: 'Strong blood-level immunity against all types of polio.'},
      {id: 'rvv-1', name: 'Rotavirus-1 (RVV)', track: 'uip', route: 'Oral drops', why: 'Prevents severe rotavirus diarrhea and dangerous dehydration in infants.'},
      {id: 'pcv-1', name: 'PCV-1 (Pneumococcal)', track: 'uip', route: 'Injection', why: 'Protects against pneumococcal pneumonia, blood infections, and meningitis (free in UIP in select states / IAP nationwide).'},
    ],
  },
  {
    stage: '10 Weeks (~2.5 Months)',
    offsetDays: 70,
    ageNote: 'Second primary visit',
    vaccines: [
      {id: 'penta-2', name: 'Pentavalent-2 (DTwP / DTaP + Hep B + Hib)', track: 'uip', route: 'Injection', why: 'Builds lasting immunity for Diphtheria, Tetanus, Pertussis, Hep B, and Hib.'},
      {id: 'rvv-2', name: 'Rotavirus-2 (RVV)', track: 'uip', route: 'Oral drops', why: 'Second dose to strengthen gut protection against severe diarrhea.'},
      {id: 'ipv-2', name: 'IPV-2 (IAP schedule)', track: 'iap', route: 'Injection', why: 'Additional polio dose commonly given at 10 weeks in the IAP private schedule.'},
    ],
  },
  {
    stage: '14 Weeks (~3.5 Months)',
    offsetDays: 98,
    ageNote: 'Third primary visit',
    vaccines: [
      {id: 'penta-3', name: 'Pentavalent-3 (DTwP / DTaP + Hep B + Hib)', track: 'uip', route: 'Injection', why: 'Completes the primary 3-dose shield against 5 major childhood infections.'},
      {id: 'ipv-3', name: 'IPV-3 / fIPV-2', track: 'uip', route: 'Injection', why: 'Completes primary injectable polio protection.'},
      {id: 'rvv-3', name: 'Rotavirus-3 (3-dose brands)', track: 'uip', route: 'Oral drops', why: 'Completes the rotavirus series (note: some 2-dose brands finish at 10 weeks).'},
      {id: 'pcv-2', name: 'PCV-2 (Pneumococcal)', track: 'uip', route: 'Injection', why: 'Reinforces protection against pneumonia and bacterial meningitis.'},
    ],
  },
  {
    stage: '6 Months',
    offsetDays: 182,
    ageNote: 'Mid-year check & seasonal flu protection',
    vaccines: [
      {id: 'flu-1', name: 'Influenza (Flu) — Dose 1', track: 'iap', route: 'Injection', why: 'Protects against seasonal flu complications. First year requires 2 doses spaced 4 weeks apart, then yearly.'},
      {id: 'opv-hepb-6', name: 'OPV / Hep B Dose 3 (if separate)', track: 'iap', route: 'Drops / Injection', why: 'Recommended under IAP depending on the combination brand used at 6–14 weeks.'},
    ],
  },
  {
    stage: '9 Months',
    offsetDays: 274,
    ageNote: 'Crucial milestone visit',
    vaccines: [
      {id: 'mmr-1', name: 'MR / MMR-1', track: 'uip', route: 'Injection', why: 'UIP gives free MR (Measles & Rubella); IAP recommends MMR adding Mumps protection.'},
      {id: 'fipv-3', name: 'fIPV-3 (Fractional Polio Dose 3)', track: 'uip', route: 'Injection', why: 'Included in India’s UIP schedule at 9 months to reinforce injectable polio protection.'},
      {id: 'vit-a-1', name: 'Vitamin A — 1st Dose (UIP)', track: 'uip', route: 'Oral drops', why: 'Supports healthy vision and immunity (subsequent doses given every 6 months up to 5 years).'},
      {id: 'tcv-1', name: 'Typhoid Conjugate Vaccine (TCV)', track: 'iap', route: 'Injection', why: 'Recommended under IAP (some pediatricians start from 6–9 months) to prevent typhoid fever, common in India.'},
      {id: 'je-1', name: 'JE-1 (Japanese Encephalitis)', track: 'uip', route: 'Injection', why: 'Free in UIP specifically in JE-endemic districts to protect against mosquito-borne brain infection.'},
    ],
  },
  {
    stage: '12 Months (1 Year)',
    offsetDays: 365,
    ageNote: 'First birthday protections',
    vaccines: [
      {id: 'hepa-1', name: 'Hepatitis A — Dose 1', track: 'iap', route: 'Injection', why: 'Protects against jaundice and liver infection spread via contaminated food or water (dose 2 follows 6 months later).'},
      {id: 'pcv-b', name: 'PCV Booster (12–15 Months)', track: 'uip', route: 'Injection', why: 'Long-term booster against pneumococcal pneumonia and meningitis.'},
    ],
  },
  {
    stage: '15 Months',
    offsetDays: 456,
    ageNote: 'Toddler protection phase',
    vaccines: [
      {id: 'mmr-2', name: 'MMR-2 (IAP) / MR-2 (UIP 16–24M)', track: 'uip', route: 'Injection', why: 'Ensures strong lifelong immunity against Measles, Mumps, and Rubella.'},
      {id: 'var-1', name: 'Varicella (Chickenpox) — Dose 1', track: 'iap', route: 'Injection', why: 'Prevents chickenpox blisters, fever, and rare severe complications.'},
    ],
  },
  {
    stage: '16–18 Months',
    offsetDays: 518,
    ageNote: 'First major booster visit',
    vaccines: [
      {id: 'dpt-b1', name: 'DTwP / DTaP + Hib + IPV Booster 1', track: 'uip', route: 'Injection', why: 'Key toddler booster sustaining immunity against Diphtheria, Tetanus, Whooping Cough, Hib, and Polio.'},
      {id: 'opv-b1', name: 'bOPV Booster (UIP 16–24M)', track: 'uip', route: 'Oral drops', why: 'Booster polio drops included in India’s UIP schedule between 16 and 24 months.'},
      {id: 'je-2', name: 'JE-2 (Endemic districts)', track: 'uip', route: 'Injection', why: 'Second Japanese Encephalitis dose given free in UIP-designated endemic districts.'},
      {id: 'hepa-2', name: 'Hepatitis A — Dose 2', track: 'iap', route: 'Injection', why: 'Completes long-lasting Hepatitis A protection.'},
    ],
  },
  {
    stage: '2 Years',
    offsetDays: 730,
    ageNote: 'Optional booster window',
    vaccines: [
      {id: 'tcv-b', name: 'Typhoid Booster (if advised)', track: 'iap', route: 'Injection', why: 'Your pediatrician will advise whether a booster is needed based on the specific typhoid vaccine brand given earlier.'},
    ],
  },
  {
    stage: '4–6 Years',
    offsetDays: 1642,
    ageNote: 'Pre-school booster visit',
    vaccines: [
      {id: 'dpt-b2', name: 'DTwP / DTaP + OPV Booster 2', track: 'uip', route: 'Injection / Drops', why: 'Reinforces protection as your child starts school and meets more children.'},
      {id: 'var-2', name: 'Varicella (Chickenpox) — Dose 2', track: 'iap', route: 'Injection', why: 'Completes durable chickenpox immunity.'},
    ],
  },
];

function computeDueDate(isoDate, offsetDays) {
  if (!isoDate) return null;
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return null;
  d.setDate(d.getDate() + offsetDays);
  return d;
}

function fmtDate(d) {
  if (!d) return '';
  return d.toLocaleDateString('en-IN', {day: 'numeric', month: 'short', year: 'numeric'});
}

function toIcsDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}${m}${day}`;
}

export function VaccineGuide() {
  const [babyName, setBabyName] = useState('');
  const [dob, setDob] = useState('');
  const [trackFilter, setTrackFilter] = useState('all'); // 'all' | 'uip' | 'iap'
  const [view, setView] = useState('schedule'); // 'schedule' | 'history'
  const [records, setRecords] = useState({}); // {id: {done: bool, dateGiven: '', note: ''}}

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY) || window.localStorage.getItem('hansvi-vaccine-tracker');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.babyName) setBabyName(parsed.babyName);
        if (parsed.dob) setDob(parsed.dob);
        if (parsed.records) setRecords(parsed.records);
        else if (parsed.doneMap) {
          const migrated = {};
          Object.entries(parsed.doneMap).forEach(([k, v]) => {
            if (v) migrated[k] = {done: true, dateGiven: '', note: ''};
          });
          setRecords(migrated);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  function persist(nextName, nextDob, nextRecords) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({babyName: nextName, dob: nextDob, records: nextRecords}));
    } catch {
      // ignore
    }
  }

  function toggleDone(id) {
    const today = new Date().toISOString().slice(0, 10);
    setRecords((prev) => {
      const existing = prev[id] || {done: false, dateGiven: '', note: ''};
      const nextDone = !existing.done;
      const next = {
        ...prev,
        [id]: {
          ...existing,
          done: nextDone,
          dateGiven: nextDone ? existing.dateGiven || today : existing.dateGiven,
        },
      };
      persist(babyName, dob, next);
      return next;
    });
  }

  function updateRecordField(id, field, value) {
    setRecords((prev) => {
      const existing = prev[id] || {done: true, dateGiven: '', note: ''};
      const next = {...prev, [id]: {...existing, [field]: value}};
      persist(babyName, dob, next);
      return next;
    });
  }

  const allVaccines = SCHEDULE.flatMap((g) => g.vaccines.map((v) => ({...v, stage: g.stage, offsetDays: g.offsetDays})));
  const completedList = allVaccines.filter((v) => records[v.id]?.done);

  const todayMs = new Date().setHours(0, 0, 0, 0);
  const upcomingStages = dob
    ? SCHEDULE.map((group) => {
        const pending = group.vaccines.filter((v) => !records[v.id]?.done && (trackFilter === 'all' || v.track === trackFilter));
        const dueDate = computeDueDate(dob, group.offsetDays);
        const daysAway = dueDate ? Math.round((dueDate.getTime() - todayMs) / 86400000) : null;
        return {...group, pending, dueDate, daysAway};
      })
        .filter((g) => g.pending.length > 0 && g.dueDate)
        .slice(0, 2)
    : [];

  function downloadCalendarReminder(group) {
    if (!group.dueDate) return;
    const start = toIcsDate(group.dueDate);
    const nextDay = new Date(group.dueDate);
    nextDay.setDate(nextDay.getDate() + 1);
    const end = toIcsDate(nextDay);
    const who = babyName.trim() || 'Baby';
    const names = group.pending.map((v) => v.name).join(', ');
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Hansvi Diaries//Vaccine Reminder//EN',
      'BEGIN:VEVENT',
      `UID:${group.offsetDays}-${start}@hansvidiaries.vitabletech.in`,
      `DTSTART;VALUE=DATE:${start}`,
      `DTEND;VALUE=DATE:${end}`,
      `SUMMARY:${who} Vaccination Reminder (${group.stage})`,
      `DESCRIPTION:Reference reminder: ${names}. Always confirm exact timing and brands with your pediatrician.`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], {type: 'text/calendar;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `${who.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${group.stage.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-vaccine.ics`;
    link.href = url;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function downloadCsvRecord() {
    const header = ['Stage', 'Vaccine', 'Program', 'Route', 'Status', 'Expected Due Date', 'Date Given', 'Notes / Doctor / Batch'];
    const rows = allVaccines.map((v) => {
      const rec = records[v.id] || {};
      const due = fmtDate(computeDueDate(dob, v.offsetDays));
      return [
        v.stage,
        v.name,
        v.track === 'uip' ? 'UIP (Free Govt)' : 'IAP (Private)',
        v.route,
        rec.done ? 'Completed' : 'Pending',
        due,
        rec.dateGiven || '',
        rec.note || '',
      ].map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',');
    });
    const csv = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const who = (babyName.trim() || 'baby').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    link.download = `${who}-vaccination-record.csv`;
    link.href = url;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className="vaxWrap">
      <div className="vaxDisclaimer" role="note">
        <strong>Important medical disclaimer (Please cross-verify):</strong> This page is for <strong>general informational reference only</strong> — it is <strong>not medical advice</strong> and not an official hospital or government record. Schedules, vaccine brands, exact ages, and district availability (e.g., JE, PCV) change over time. <strong>Always cross-verify with your licensed pediatrician, your child’s MCP/immunization card, and the <a href="#official-sources">official sources below</a> before making any medical decision.</strong> Hansvi Diaries and VitableTech accept no liability for any scheduling error or omission.
      </div>

      <div className="vaxControls">
        <div className="vaxInputsRow">
          <label className="vaxDobLabel">
            <span>Baby&apos;s name <small>optional, for record</small></span>
            <input type="text" maxLength={24} placeholder="Hansvi" value={babyName} onChange={(e) => { setBabyName(e.target.value); persist(e.target.value, dob, records); }} />
          </label>
          <label className="vaxDobLabel">
            <span>Date of birth <small>unlocks reminders</small></span>
            <input type="date" value={dob} onChange={(e) => { setDob(e.target.value); persist(babyName, e.target.value, records); }} />
          </label>
        </div>

        <div className="vaxFilterBarRow">
          <div className="swatchRow" role="group" aria-label="Filter vaccine program">
            <button type="button" className={`filterPill${trackFilter === 'all' ? ' isActive' : ''}`} aria-pressed={trackFilter === 'all'} onClick={() => setTrackFilter('all')}>All</button>
            <button type="button" className={`filterPill${trackFilter === 'uip' ? ' isActive' : ''}`} aria-pressed={trackFilter === 'uip'} onClick={() => setTrackFilter('uip')}>Free Govt (UIP)</button>
            <button type="button" className={`filterPill${trackFilter === 'iap' ? ' isActive' : ''}`} aria-pressed={trackFilter === 'iap'} onClick={() => setTrackFilter('iap')}>Optional / Private (IAP)</button>
          </div>

          <div className="langToggle" role="group" aria-label="Tracker view">
            <button type="button" className={view === 'schedule' ? 'isActive' : ''} aria-pressed={view === 'schedule'} onClick={() => setView('schedule')}>Schedule</button>
            <button type="button" className={view === 'history' ? 'isActive' : ''} aria-pressed={view === 'history'} onClick={() => setView('history')}>History ({completedList.length})</button>
          </div>
        </div>

        <div className="vaxDownloadBar">
          <span className="vaxProgress"><strong>{completedList.length}</strong> / {allVaccines.length} completed</span>
          <div className="vaxDownloadBtns">
            <button type="button" className="btn secondary compactBtn" onClick={downloadCsvRecord}>Download CSV record</button>
            <button type="button" className="btn compactBtn" onClick={() => window.print()}>Save PDF record</button>
          </div>
        </div>
      </div>

      {upcomingStages.length > 0 && view === 'schedule' && (
        <section className="vaxRemindersCard" aria-label="Upcoming vaccine reminders">
          <h2>Upcoming reminders {babyName.trim() ? `for ${babyName.trim()}` : ''}</h2>
          <div className="vaxReminderGrid">
            {upcomingStages.map((g) => {
              const statusText = g.daysAway < 0
                ? `${Math.abs(g.daysAway)}d past due — check with pediatrician`
                : g.daysAway === 0
                  ? 'Due today!'
                  : `Due in ${g.daysAway} day${g.daysAway === 1 ? '' : 's'}`;
              return (
                <div key={g.stage} className={`vaxReminderItem${g.daysAway < 0 ? ' isOverdue' : ''}`}>
                  <div>
                    <span className="vaxReminderStatus">{statusText}</span>
                    <strong>{g.stage} · {fmtDate(g.dueDate)}</strong>
                    <p>{g.pending.map((v) => v.name).join(' · ')}</p>
                  </div>
                  <button type="button" className="btn secondary compactBtn" onClick={() => downloadCalendarReminder(g)}>
                    + Add to Calendar
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {view === 'history' ? (
        <section className="vaxStageCard" aria-label="Vaccination history">
          <header className="vaxStageHeader">
            <div>
              <h2>Vaccination history{babyName.trim() ? ` — ${babyName.trim()}` : ''}</h2>
              <p>All completed doses with optional date given, clinic name, or batch notes (saved privately on device).</p>
            </div>
          </header>
          {completedList.length === 0 ? (
            <p className="familyEmptyHint">No vaccines marked completed yet. Switch to <strong>Schedule</strong> and tick completed doses to build your record.</p>
          ) : (
            <div className="vaxList">
              {completedList.map((v) => {
                const rec = records[v.id] || {};
                return (
                  <div key={v.id} className="vaxHistoryRow">
                    <div>
                      <strong>{v.name}</strong>
                      <span className="vaxHistoryMeta">{v.stage} · {v.track === 'uip' ? 'UIP · Free' : 'IAP · Private'} · {v.route}</span>
                    </div>
                    <div className="vaxHistoryInputs">
                      <label>
                        <span>Date given</span>
                        <input type="date" value={rec.dateGiven || ''} onChange={(e) => updateRecordField(v.id, 'dateGiven', e.target.value)} />
                      </label>
                      <label>
                        <span>Clinic / Doctor / Batch note</span>
                        <input type="text" maxLength={60} placeholder="Optional note" value={rec.note || ''} onChange={(e) => updateRecordField(v.id, 'note', e.target.value)} />
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      ) : (
        <>
          <div className="vaxLegend">
            <span><i className="vaxDot isUip" /> <strong>UIP</strong> — Free at government hospitals / AWCs (also recommended by IAP)</span>
            <span><i className="vaxDot isIap" /> <strong>IAP</strong> — Additional private/pediatrician recommended vaccines</span>
          </div>

          <div className="vaxTimeline">
            {SCHEDULE.map((group) => {
              const items = group.vaccines.filter((v) => trackFilter === 'all' || v.track === trackFilter);
              if (!items.length) return null;
              const expectedDate = fmtDate(computeDueDate(dob, group.offsetDays));
              return (
                <section key={group.stage} className="vaxStageCard">
                  <header className="vaxStageHeader">
                    <div>
                      <h2>{group.stage}</h2>
                      <p>{group.ageNote}</p>
                    </div>
                    {expectedDate && <span className="vaxDatePill">Due around {expectedDate}</span>}
                  </header>
                  <div className="vaxList">
                    {items.map((v) => {
                      const rec = records[v.id] || {};
                      const checked = Boolean(rec.done);
                      return (
                        <div key={v.id} className={`vaxItem${checked ? ' isDone' : ''}`}>
                          <input type="checkbox" id={`vax-${v.id}`} checked={checked} onChange={() => toggleDone(v.id)} />
                          <div className="vaxItemBody">
                            <label htmlFor={`vax-${v.id}`} className="vaxItemTop">
                              <strong>{v.name}</strong>
                              <div className="vaxBadges">
                                <span className={`vaxTag ${v.track === 'uip' ? 'isUip' : 'isIap'}`}>
                                  {v.track === 'uip' ? 'UIP · Free' : 'IAP · Private'}
                                </span>
                                <span className="vaxRoute">{v.route}</span>
                              </div>
                            </label>
                            <p>{v.why}</p>
                            {checked && (
                              <div className="vaxInlineMeta">
                                <input type="date" aria-label={`Date given for ${v.name}`} value={rec.dateGiven || ''} onChange={(e) => updateRecordField(v.id, 'dateGiven', e.target.value)} />
                                <input type="text" maxLength={60} aria-label={`Clinic or batch note for ${v.name}`} placeholder="Clinic / doctor / batch note (optional)" value={rec.note || ''} onChange={(e) => updateRecordField(v.id, 'note', e.target.value)} />
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </>
      )}

      <section id="official-sources" className="vaxSources" aria-labelledby="vax-sources-title">
        <h2 id="vax-sources-title">Official sources — Cross-verify directly</h2>
        <p>Please always verify current vaccination guidelines, updates, and catch-up schedules from these official authorities:</p>
        <ul className="vaxSourceList">
          <li>
            <a href="https://uwin.mohfw.gov.in/" target="_blank" rel="noopener noreferrer">
              <strong>U-WIN Portal — Government of India (MoHFW) ↗</strong>
              <span>Official national portal for registering, tracking, and downloading free UIP immunization certificates.</span>
            </a>
          </li>
          <li>
            <a href="https://mohfw.gov.in/" target="_blank" rel="noopener noreferrer">
              <strong>Ministry of Health &amp; Family Welfare (MoHFW) ↗</strong>
              <span>Official government guidelines for India’s Universal Immunization Programme (UIP) and National Immunization Schedule.</span>
            </a>
          </li>
          <li>
            <a href="https://www.acvip.org/" target="_blank" rel="noopener noreferrer">
              <strong>IAP — ACVIP (Advisory Committee on Vaccines &amp; Immunization Practices) ↗</strong>
              <span>Official immunization timetable and advisories published for Indian pediatricians and parents.</span>
            </a>
          </li>
          <li>
            <a href="https://www.iapindia.org/" target="_blank" rel="noopener noreferrer">
              <strong>Indian Academy of Pediatrics (IAP) ↗</strong>
              <span>National professional body of pediatricians in India issuing child-health and vaccination guidance.</span>
            </a>
          </li>
          <li>
            <a href="https://immunizationdata.who.int/" target="_blank" rel="noopener noreferrer">
              <strong>World Health Organization (WHO) Immunization Data Portal ↗</strong>
              <span>Global immunization reference schedules, vaccine position papers, and country profiles.</span>
            </a>
          </li>
        </ul>
        <p className="vaxLiability">
          <strong>No liability notice:</strong> Information compiled on this page reflects publicly published UIP and IAP reference schedules as of December 2026. Your baby’s actual schedule may differ based on premature birth, allergies, prior doses, illness, or brand chosen. Do not rely solely on this page — consult a qualified pediatrician for every dose.
        </p>
      </section>

      <p className="note">All names, birth dates, checkmarks, and clinic notes stay 100% private in your browser and are never uploaded.</p>
    </div>
  );
}
