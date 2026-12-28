'use client';

import {useEffect, useState} from 'react';

const STORAGE_KEY = 'hansvi-vaccine-tracker';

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
      {id: 'pcv-1', name: 'PCV-1 (Pneumococcal)', track: 'uip', route: 'Injection', why: 'Protects against pneumococcal pneumonia, blood infections, and meningitis (free in UIP across select states / recommended nationwide by IAP).'},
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

function addDays(isoDate, days) {
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return '';
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString('en-IN', {day: 'numeric', month: 'short', year: 'numeric'});
}

export function VaccineGuide() {
  const [dob, setDob] = useState('');
  const [trackFilter, setTrackFilter] = useState('all'); // 'all' | 'uip' | 'iap'
  const [doneMap, setDoneMap] = useState({});

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.dob) setDob(parsed.dob);
        if (parsed.doneMap) setDoneMap(parsed.doneMap);
      }
    } catch {
      // ignore
    }
  }, []);

  function persist(nextDob, nextDone) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({dob: nextDob, doneMap: nextDone}));
    } catch {
      // ignore
    }
  }

  function updateDob(val) {
    setDob(val);
    persist(val, doneMap);
  }

  function toggleDone(id) {
    setDoneMap((prev) => {
      const next = {...prev, [id]: !prev[id]};
      persist(dob, next);
      return next;
    });
  }

  const allVaccines = SCHEDULE.flatMap((s) => s.vaccines);
  const completedCount = allVaccines.filter((v) => doneMap[v.id]).length;

  return (
    <div className="vaxWrap">
      <div className="vaxDisclaimer" role="note">
        <strong>Important medical disclaimer (Please cross-verify):</strong> This page is for <strong>general informational reference only</strong> — it is <strong>not medical advice</strong> and not an official hospital or government record. Schedules, vaccine brands, exact ages, and district availability (e.g., JE, PCV) change over time. <strong>Always cross-verify with your licensed pediatrician, your child’s MCP/immunization card, and the <a href="#official-sources">official sources below</a> before making any medical decision.</strong> Hansvi Diaries and VitableTech accept no liability for any scheduling error or omission.
      </div>

      <div className="vaxControls">
        <label className="vaxDobLabel">
          <span>Baby&apos;s date of birth <small>auto-calculates expected dates · saved locally</small></span>
          <input type="date" value={dob} onChange={(e) => updateDob(e.target.value)} />
        </label>

        <div className="vaxFilterRight">
          <div className="swatchRow" role="group" aria-label="Filter vaccine program">
            <button type="button" className={`filterPill${trackFilter === 'all' ? ' isActive' : ''}`} aria-pressed={trackFilter === 'all'} onClick={() => setTrackFilter('all')}>
              All
            </button>
            <button type="button" className={`filterPill${trackFilter === 'uip' ? ' isActive' : ''}`} aria-pressed={trackFilter === 'uip'} onClick={() => setTrackFilter('uip')}>
              Free Govt (UIP)
            </button>
            <button type="button" className={`filterPill${trackFilter === 'iap' ? ' isActive' : ''}`} aria-pressed={trackFilter === 'iap'} onClick={() => setTrackFilter('iap')}>
              Optional / Private (IAP)
            </button>
          </div>
          <div className="vaxActions">
            <span className="vaxProgress"><strong>{completedCount}</strong> / {allVaccines.length} ticked</span>
            <button type="button" className="btn secondary compactBtn" onClick={() => window.print()}>
              Print PDF
            </button>
          </div>
        </div>
      </div>

      <div className="vaxLegend">
        <span><i className="vaxDot isUip" /> <strong>UIP</strong> — Free at government hospitals / AWCs (also recommended by IAP)</span>
        <span><i className="vaxDot isIap" /> <strong>IAP</strong> — Additional private/pediatrician recommended vaccines</span>
      </div>

      <div className="vaxTimeline">
        {SCHEDULE.map((group) => {
          const items = group.vaccines.filter((v) => trackFilter === 'all' || v.track === trackFilter);
          if (!items.length) return null;
          const expectedDate = dob ? addDays(dob, group.offsetDays) : '';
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
                  const checked = Boolean(doneMap[v.id]);
                  return (
                    <label key={v.id} className={`vaxItem${checked ? ' isDone' : ''}`}>
                      <input type="checkbox" checked={checked} onChange={() => toggleDone(v.id)} />
                      <div className="vaxItemBody">
                        <div className="vaxItemTop">
                          <strong>{v.name}</strong>
                          <div className="vaxBadges">
                            <span className={`vaxTag ${v.track === 'uip' ? 'isUip' : 'isIap'}`}>
                              {v.track === 'uip' ? 'UIP · Free' : 'IAP · Private'}
                            </span>
                            <span className="vaxRoute">{v.route}</span>
                          </div>
                        </div>
                        <p>{v.why}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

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

      <p className="note">Your baby’s date of birth and checkmarks are saved privately in your browser (never uploaded). Many parents in India combine free UIP vaccines with IAP-recommended vaccines like Typhoid (TCV), Hepatitis A, Chickenpox, and yearly Flu shots.</p>
    </div>
  );
}
