import { useParams, useSearchParams } from 'react-router-dom';

/** `slug` is what travels in the link; `label` is what people see. */
export const PREFIXES = [
  { slug: 'mr', label: 'Mr.' },
  { slug: 'mrs', label: 'Mrs.' },
  { slug: 'miss', label: 'Miss' },
  { slug: 'mr-mrs', label: 'Mr. & Mrs.' },
  { slug: 'family', label: 'Family' },
  { slug: 'dear', label: 'Dear' },
] as const;

/** Whose guest it is. Groom's-side links show the groom's details first. */
export const SIDES = [
  { slug: 'bride', label: "Bride's Side" },
  { slug: 'groom', label: "Groom's Side" },
] as const;

export type Side = (typeof SIDES)[number]['slug'];

export type PrefixSlug = (typeof PREFIXES)[number]['slug'];

const cleanName = (name: string) => name.trim().replace(/\s+/g, ' ');

/** Guest name as shown to people. Never contains the "Dear" greeting. */
export function getDisplayName(prefix: PrefixSlug, guestName: string): string {
  const name = cleanName(guestName);
  if (!name || prefix === 'dear') return name;
  if (prefix === 'family') return `${name} and Family`;
  return `${PREFIXES.find((p) => p.slug === prefix)!.label} ${name}`;
}

// encodeURIComponent leaves these as-is, but chat apps may cut a link off at them.
const encodeName = (name: string) =>
  encodeURIComponent(name).replace(
    /[!'()*.~]/g,
    (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`,
  );

/** {baseURL}/{guestName}, plus ?prefix= and ?side= when they differ from the plain invitation. */
export function buildInvitationLink(
  baseUrl: string,
  prefix: PrefixSlug,
  guestName: string,
  side: Side,
): string {
  const name = cleanName(guestName);
  const params: string[] = [];
  // These can't be a path: /admin is this site's own page, and browsers drop "." and "..".
  const asPath = !/^(admin|\.{1,2})$/i.test(name);
  if (!asPath) params.push(`name=${encodeName(name)}`);
  if (prefix !== 'dear') params.push(`prefix=${prefix}`);
  if (side === 'groom') params.push('side=groom');
  return `${baseUrl}/${asPath ? encodeName(name) : ''}${params.length ? `?${params.join('&')}` : ''}`;
}

/** The couple in the order this link should show them; the bride is first by default. */
export function useCoupleOrder(): readonly [Side, Side] {
  const [searchParams] = useSearchParams();
  return searchParams.get('side') === 'groom' ? ['groom', 'bride'] : ['bride', 'groom'];
}

/** Display name of the guest the current link is for, or '' on the plain invitation. */
export function useGuestDisplayName(): string {
  const { guestName } = useParams();
  const [searchParams] = useSearchParams();
  const name = guestName ?? searchParams.get('name') ?? '';
  const rawPrefix = searchParams.get('prefix');
  // Older links look like /?prefix=Mr.&name=Sanjaya, so labels are accepted too.
  const prefix = PREFIXES.find((p) => p.slug === rawPrefix || p.label === rawPrefix);
  return getDisplayName(prefix?.slug ?? 'dear', name);
}
