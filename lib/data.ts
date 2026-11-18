// Typed access to data/*.json. The JSON files are the single source of truth;
// they are bundled at build time, so a data update is a normal commit + deploy.
import sourcesJson from '@/data/sources.json';
import mapJson from '@/data/map.json';
import growthJson from '@/data/growth.json';
import capexJson from '@/data/capex.json';
import caseJson from '@/data/case.json';
import pjmJson from '@/data/pjm.json';
import chainsJson from '@/data/chains.json';
import neoJson from '@/data/neoclouds.json';
import loudounJson from '@/data/loudoun.json';
import oppoJson from '@/data/opposition.json';
import policyJson from '@/data/policy.json';
import defsJson from '@/data/definitions.json';
import corrJson from '@/data/corrections.json';

export type SourceType = 'official' | 'research' | 'industry' | 'news' | 'trade' | 'legal';
export interface Source { id: string; title: string; url: string; type: SourceType; relay?: boolean; original?: string }
export interface Hub { name: string; lat: number; lon: number; mw: number; uc?: number; ucNote?: string; src: string[] }
export type EventKind = 'built' | 'planned' | 'blocked' | 'approved';
export interface MapEvent { id: string; name: string; place: string; lat: number; lon: number; year: number; kind: EventKind; co: string; text: string; src: string[] }
export type Kind = 'm' | 'e' | 'p'; // measured, estimate, projection
export interface Point { y: number; v: number; k: Kind; src: string[]; label?: string; approx?: boolean }
export interface SharePoint extends Point { by: 'LBNL' | 'BNEF' }
export interface Range { y: number; lo: number; hi: number; k: Kind; src: string[] }
export interface Series<P = Point> { metric: string; points: P[] }
export interface Capex { co: string; a: number; g: [number, number]; lab: string; note: string; src: string[] }
export interface CaseEvent { d: string; disp?: string; lane: number; k: 'adv' | 'stop' | 'neu'; t: string; src: string[]; early?: boolean }
export interface Auction { yr: string; p: number; c: number; dc?: number; dc_unbuilt?: number; src: string[] }
export type ColKey = 'chip' | 'buyer' | 'neo' | 'mid' | 'site';
export interface ChainNode { id: string; label: string; col: ColKey; kind?: string; note?: string; status?: EventKind; gap?: boolean; src?: string[] }
export type LinkType = 'owns' | 'rent' | 'dev' | 'llc' | 'supply' | 'invest';
export interface NeoDeal { buyer: string; neo: string; base: number; opt: number; label: string; value: string; terms: string; src: string[] }
export interface BudgetRow { fy: string; v: number; amount: string; k: Kind; src: string[] }
export interface Quarter { q: string; projects: number; value_b: number; record?: boolean; at_least?: boolean; src: string[] }
export type PolicyCat = 'incentive' | 'paused' | 'cut' | 'tax' | 'moratorium' | 'none';
export interface PolicyChange { c: PolicyCat; note: string; src: string[] }
export interface Metric { label: string; unit: string; definition: string }
export interface ChainLink { s: string; t: string; type: LinkType; text: string; src: string[]; for?: string[] }

const as = <T,>(x: unknown) => x as T;

export const SOURCES = as<Source[]>(sourcesJson.sources);
export const SOURCES_UPDATED = sourcesJson.updated;
export const HUBS = as<Hub[]>(mapJson.hubs.rows);
export const HUBS_AS_OF = mapJson.hubs.as_of;
export const EVENTS = as<MapEvent[]>(mapJson.events);
export const TWH = as<Point[]>(growthJson.twh.points);
export const TWH_RANGE = as<Range>(growthJson.twh.range);
export const SHARE = as<SharePoint[]>(growthJson.share.points);
export const SHARE_RANGE = as<Range & { by: 'LBNL' | 'BNEF' }>(growthJson.share.range);
export const GW = as<Point[]>(growthJson.gw.points);
export const GW_PRIOR = as<{ y: number; v: number; outlook: string; src: string[] }>(growthJson.gw.prior);
export const CAPEX = as<Capex[]>(capexJson.companies);
export const CAPEX_TOTAL_OF = as<string[]>(capexJson.total_of);
export const CASE = as<CaseEvent[]>(caseJson.events);
export const PJM = as<Auction[]>(pjmJson.auctions);
export const NODES = as<ChainNode[]>(chainsJson.nodes);
export const LINKS = as<ChainLink[]>(chainsJson.links);
export const NEO_DEALS = as<NeoDeal[]>(neoJson.deals);
export const LOUDOUN = as<BudgetRow[]>(loudounJson.rows);
export const OPPO = as<Quarter[]>(oppoJson.quarters);
export const OPPO_GROUPS = as<{ n: number; states: number; missing: string; as_of: string; src: string[] }>(oppoJson.groups);
export const INCENTIVE = as<string[]>(policyJson.incentive.states);
export const INCENTIVE_SRC = as<string[]>(policyJson.incentive.src);
export const CHANGES = as<Record<string, PolicyChange>>(policyJson.changes);
export const LEGIS_2026 = as<{ rollback_states: number; moratorium_states: number; src: string[] }>(policyJson.legislation_2026);
export const METRICS = as<Record<string, Metric>>(defsJson.metrics);
export const CORRECTIONS = as<{ date: string; what: string; src?: string[] }[]>(corrJson.entries);

// Source number = position in sources.json, starting at 1.
export const SIDX: Record<string, number> = Object.fromEntries(SOURCES.map((s, i) => [s.id, i + 1]));
export const sourceById: Record<string, Source> = Object.fromEntries(SOURCES.map((s) => [s.id, s]));

// Categorical company colors, fixed order (dark-mode steps).
export const CO: Record<string, string> = {
  Amazon: '#3987e5', Microsoft: '#d95926', Google: '#199e70', Meta: '#c98500',
  OpenAI: '#d55181', Oracle: '#0ca30c', xAI: '#9085e9', Anthropic: '#e66767', Other: '#8a939e',
};
export const NEO_C = '#3fb6c6';
export const CHIP_C = '#e0b84f';

export const KIND_LABEL: Record<EventKind, string> = {
  built: 'Online', planned: 'Under construction', blocked: 'Stopped', approved: 'Approved',
};

export const fmtDate = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
