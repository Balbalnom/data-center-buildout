// The eight approval gates. Cited facts for each stage live in
// components/story/pipeline.tsx (they are JSX with <Cite>).
export interface Stage { t: string; who: string; vis: string; vk: 0 | 1 | 2; what: string }

export const STAGES: Stage[] = [
  { t: 'State sets the rules', who: 'Legislature, governor, PUC', vis: 'Public', vk: 2,
    what: 'States decide whether data centers get sales-tax breaks, how utilities charge large loads, and whether localities may pause approvals.' },
  { t: 'Quiet site search', who: 'Developer + economic development agency', vis: 'Confidential', vk: 0,
    what: 'Companies scout land, power and incentives before going public. Officials often sign nondisclosure agreements, and land is bought or optioned by LLCs.' },
  { t: 'Secure power & water', who: 'Utility, grid operator, PUC', vis: 'Partly public', vk: 1,
    what: 'The developer needs a utility commitment, a grid interconnection, and often new substations or lines. More projects now add generation on site.' },
  { t: 'Zoning check', who: 'Planning & zoning staff', vis: 'Public record', vk: 2,
    what: 'Staff decide which path the project needs: allowed by right, a special/conditional use permit, or a rezoning. By-right projects can skip a public hearing.' },
  { t: 'Planning commission hearing', who: 'Appointed planning commission', vis: 'Public hearing', vk: 2,
    what: 'Notice is published, staff write a report, residents testify, and the commission recommends approval or denial. In some states a special use permit is a quasi-judicial, evidence-based hearing.' },
  { t: 'Elected board decides', who: 'County board / city council', vis: 'Public vote', vk: 2,
    what: 'Elected officials take the final land-use vote. Development agreements, tax abatements and conditions are often approved at the same time.' },
  { t: 'Permits & construction', who: 'County staff, state agencies', vis: 'Public record', vk: 2,
    what: 'Site plan, building, stormwater, water and wastewater permits follow. On-site turbines or generators need state air permits.' },
  { t: 'Challenge window', who: 'Courts, voters, the developer', vis: 'Public', vk: 2,
    what: 'Residents can sue over procedure, localities can adopt temporary moratoria, and developers sometimes withdraw rather than lose a vote.' },
];

export const EXITS = [
  { at: 5, dir: 1, label: 'Rejected by vote', ex: 'Tucson Project Blue, 2025' },
  { at: 5, dir: -1, label: 'Withdrawn before vote', ex: 'Google, Franklin Twp, 2025' },
  { at: 7, dir: 0, label: 'Voided in court', ex: 'PW Digital Gateway, 2025–26' },
  { at: 2, dir: 0, label: 'Withdrawn: no power', ex: 'Project Liberty, SC, 2026' },
];

// State tax policy (section 3a): the lists live in data/policy.json.
import { CHANGES, INCENTIVE, type PolicyCat } from '@/lib/data';
export { CHANGES, INCENTIVE };
export type { PolicyCat };
export const PCAT: Record<PolicyCat, { label: string; fill: string }> = {
  incentive: { label: 'Dedicated incentive in place', fill: '#2b4a6b' },
  paused: { label: 'Incentive paused in 2026', fill: '#c98500' },
  cut: { label: 'Incentive cut or repealed in 2026', fill: '#d95926' },
  tax: { label: 'New data center electricity tax, 2026', fill: '#9085e9' },
  moratorium: { label: 'Statewide permit moratorium, 2026', fill: '#d55181' },
  none: { label: 'No dedicated incentive', fill: '#232a33' },
};
export const catOf = (id: string): PolicyCat => (CHANGES[id] ? CHANGES[id].c : INCENTIVE.includes(id) ? 'incentive' : 'none');
