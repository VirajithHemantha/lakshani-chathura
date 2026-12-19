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

/** {baseURL}/{guestName}, plus ?prefix= when the prefix changes the displayed name. */
export function buildInvitationLink(baseUrl: string, prefix: PrefixSlug, guestName: string): string {
  const name = cleanName(guestName);
  const params: string[] = [];
  // These can't be a path: /admin is this site's own page, and browsers drop "." and "..".
  const asPath = !/^(admin|\.{1,2})$/i.test(name);
  if (!asPath) params.push(`name=${encodeName(name)}`);
  if (prefix !== 'dear') params.push(`prefix=${prefix}`);
  return `${baseUrl}/${asPath ? encodeName(name) : ''}${params.length ? `?${params.join('&')}` : ''}`;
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
