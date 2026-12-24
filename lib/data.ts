// Typed access to data/*.json. The JSON files are the single source of truth;
// they are bundled at build time, so a data update is a normal commit + deploy.
import sourcesJson from '@/data/sources.json';
import mapJson from '@/data/map.json';
import growthJson from '@/data/growth.json';
import capexJson from '@/data/capex.json';
import caseJson from '@/data/case.json';
import pjmJson from '@/data/pjm.json';
import chainsJson from '@/data/chains.json';

export type SourceType = 'official' | 'research' | 'industry' | 'news' | 'trade' | 'legal';
export interface Source { id: string; title: string; url: string; type: SourceType; relay?: boolean; original?: string }
export interface Hub { name: string; lat: number; lon: number; mw: number; uc?: number; ucNote?: string; src: string[] }
export type EventKind = 'built' | 'planned' | 'blocked' | 'approved';
export interface MapEvent { id: string; name: string; place: string; lat: number; lon: number; year: number; kind: EventKind; co: string; text: string; src: string[] }
export interface Point { y: number; v: number }
export interface SharePoint extends Point { src: 'LBNL' | 'BNEF'; k: 'm' | 'e' | 'p' }
export interface Range { y: number; lo: number; hi: number }
export interface Capex { co: string; a: number; g: [number, number]; lab: string; note: string; src: string[] }
export interface CaseEvent { d: string; disp?: string; lane: number; k: 'adv' | 'stop' | 'neu'; t: string; src: string[]; early?: boolean }
export interface Auction { yr: string; p: number; c: number; dc?: number; src: string[] }
export type ColKey = 'chip' | 'buyer' | 'neo' | 'mid' | 'site';
export interface ChainNode { id: string; label: string; col: ColKey; kind?: string; note?: string; status?: EventKind; gap?: boolean; src?: string[] }
export type LinkType = 'owns' | 'rent' | 'dev' | 'llc' | 'supply' | 'invest';
export interface ChainLink { s: string; t: string; type: LinkType; text: string; src: string[]; for?: string[] }

const as = <T,>(x: unknown) => x as T;

export const SOURCES = as<Source[]>(sourcesJson.sources);
export const SOURCES_UPDATED = sourcesJson.updated;
export const HUBS = as<Hub[]>(mapJson.hubs);
export const EVENTS = as<MapEvent[]>(mapJson.events);
export const TWH = as<Point[]>(growthJson.twh);
export const TWH_RANGE = as<Range>(growthJson.twh_range);
export const SHARE = as<SharePoint[]>(growthJson.share);
export const SHARE_RANGE = as<Range>(growthJson.share_range);
export const GW = as<Point[]>(growthJson.gw);
export const CAPEX = as<Capex[]>(capexJson.companies);
export const CASE = as<CaseEvent[]>(caseJson.events);
export const PJM = as<Auction[]>(pjmJson.auctions);
export const NODES = as<ChainNode[]>(chainsJson.nodes);
export const LINKS = as<ChainLink[]>(chainsJson.links);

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
