import React, { useEffect, useState } from 'react';
import { PREFIXES, SIDES, buildInvitationLink, getDisplayName, type PrefixSlug, type Side } from '../guest';
import { BRIDE_NAME, GROOM_NAME } from '../wedding';

const buildMessage = (displayName: string, link: string) => `Dear ${displayName} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${GROOM_NAME} & ${BRIDE_NAME}`;

const labelClass = 'block text-[#A0A0A0] text-xs uppercase tracking-widest mb-2 font-bold';
const fieldClass =
  'w-full bg-black/50 border border-[#A68846]/50 text-[#D9BC7C] rounded-lg p-3 text-base focus:outline-none focus:border-[#D9BC7C] transition-colors';
const copyButtonClass =
  'flex-1 py-3 px-2 border border-[#A68846] font-bold uppercase tracking-wider text-xs rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed';

export const AdminPage: React.FC = () => {
  const [side, setSide] = useState<Side>('bride');
  const [prefix, setPrefix] = useState<PrefixSlug>('mr');
  const [name, setName] = useState('');
  const [link, setLink] = useState('');
  const [toast, setToast] = useState<{ text: string } | null>(null);

  const displayName = getDisplayName(prefix, name);
  const message = buildMessage(displayName, link);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2500);
    return () => window.clearTimeout(t);
  }, [toast]);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (displayName) setLink(buildInvitationLink(window.location.origin, prefix, name, side));
  };

  const copy = async (text: string, success: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToast({ text: success });
    } catch (err) {
      console.error('Failed to copy', err);
      setToast({ text: 'Could not copy. Please select the text and copy it.' });
    }
  };

  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center p-4 sm:p-6 font-sans">
      <main className="bg-[#1a1a1a] p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-md border border-[#A68846]/30">
        <h1 className="text-3xl font-serif text-[#D9BC7C] mb-8 text-center">Invitation Links</h1>

        <form onSubmit={handleGenerate} className="space-y-6">
          {/* Editing any field clears the link, so an outdated one can't be copied */}
          <fieldset>
            <legend className={labelClass}>Guest Of</legend>
            <div className="grid grid-cols-2 gap-3">
              {SIDES.map((s) => (
                <label
                  key={s.slug}
                  className="cursor-pointer rounded-lg border border-[#A68846]/50 bg-black/50 p-3 text-center text-[#D9BC7C] transition-colors has-checked:bg-[#A68846] has-checked:font-bold has-checked:text-[#111111] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#D9BC7C]"
                >
                  <input
                    type="radio"
                    name="side"
                    value={s.slug}
                    checked={side === s.slug}
                    onChange={() => { setSide(s.slug); setLink(''); }}
                    className="sr-only"
                  />
                  {s.label}
                </label>
              ))}
            </div>
            <p className="mt-2 text-xs text-[#A0A0A0]">
              The {side === 'groom' ? "groom's" : "bride's"} details will appear first in the invitation.
            </p>
          </fieldset>

          <div>
            <label htmlFor="prefix" className={labelClass}>Select Prefix</label>
            <select
              id="prefix"
              value={prefix}
              onChange={(e) => { setPrefix(e.target.value as PrefixSlug); setLink(''); }}
              className={`${fieldClass} cursor-pointer`}
            >
              {PREFIXES.map((p) => <option key={p.slug} value={p.slug} className="bg-[#1a1a1a]">{p.label}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="guest-name" className={labelClass}>Guest Name</label>
            <input
              id="guest-name"
              type="text"
              autoComplete="off"
              value={name}
              onChange={(e) => { setName(e.target.value); setLink(''); }}
              placeholder="e.g. Sanjaya"
              className={`${fieldClass} placeholder:text-[#D9BC7C]/40`}
            />
          </div>

          <button
            type="submit"
            disabled={!displayName}
            className="w-full py-3 bg-[#A68846] text-[#111111] font-extrabold uppercase tracking-[0.2em] text-sm rounded-lg hover:bg-[#B99A55] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Generate Link
          </button>
        </form>

        {link && (
          <div className="mt-8 space-y-5 text-sm text-[#CFCFCF]">
            <div>
              <h2 className={labelClass}>Generated Link</h2>
              <a href={link} target="_blank" rel="noreferrer" className="break-all text-[#D9BC7C] underline underline-offset-4">
                {link}
              </a>
            </div>
            <div>
              <h2 className={labelClass}>Message Preview</h2>
              <p className="whitespace-pre-wrap break-words bg-black/40 p-4 rounded-lg border border-white/10 leading-relaxed">
                {message}
              </p>
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            disabled={!link}
            onClick={() => copy(link, 'Link copied!')}
            className={`${copyButtonClass} text-[#D9BC7C] enabled:hover:bg-[#A68846]/10`}
          >
            Copy Link Only
          </button>
          <button
            type="button"
            disabled={!link}
            onClick={() => copy(message, 'Message copied!')}
            className={`${copyButtonClass} bg-[#A68846] text-[#111111] enabled:hover:bg-[#B99A55]`}
          >
            Copy Full Message
          </button>
        </div>
      </main>

      <div role="status" className="fixed inset-x-4 bottom-6 z-20 flex justify-center pointer-events-none">
        {toast && (
          <span className="bg-[#F3E7C9] text-[#111111] font-semibold text-sm px-5 py-3 rounded-lg shadow-xl">{toast.text}</span>
        )}
      </div>
    </div>
  );
};
