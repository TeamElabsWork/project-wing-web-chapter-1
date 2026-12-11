'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Camera, X } from 'lucide-react';

interface EditProfileDialogProps {
  userId: string;
  name: string;
  bio: string;
  profileImageUrl: string;
}

export function EditProfileDialog({ userId, name, bio, profileImageUrl }: EditProfileDialogProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  const [formName, setFormName] = useState(name);
  const [formBio, setFormBio] = useState(bio);
  const [formImageUrl, setFormImageUrl] = useState(profileImageUrl);

  function closeDialog() {
    if (saving) return;
    setOpen(false);
    setError('');
    setFormName(name);
    setFormBio(bio);
    setFormImageUrl(profileImageUrl);
  }

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSaved(false);
    setSaving(true);

    try {
      const response = await fetch(`/api/users/${userId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: formName, bio: formBio, profileImageUrl: formImageUrl }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not save your profile.');

      setOpen(false);
      setSaved(true);
      router.refresh();
      window.setTimeout(() => setSaved(false), 3500);
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Could not save your profile.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400"
      >
        Edit Profile
      </button>

      {saved && (
        <div role="status" className="fixed right-4 top-20 z-[60] rounded-lg border border-emerald-500/30 bg-emerald-950 px-4 py-3 text-sm text-emerald-200 shadow-xl">
          Profile updated successfully.
        </div>
      )}

      {open && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4" onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeDialog();
        }}>
          <section role="dialog" aria-modal="true" aria-labelledby="edit-profile-title" className="w-full max-w-lg rounded-2xl border border-zinc-700 bg-zinc-950 p-6 shadow-2xl">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2 id="edit-profile-title" className="text-xl font-bold text-white">Edit your profile</h2>
                <p className="mt-1 text-sm text-zinc-400">Update how other photographers see you.</p>
              </div>
              <button type="button" onClick={closeDialog} aria-label="Close edit profile" className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={saveProfile} className="space-y-5">
              <div>
                <label htmlFor="profile-name" className="mb-2 block text-sm font-medium text-zinc-200">Display name</label>
                <input id="profile-name" value={formName} onChange={(event) => setFormName(event.target.value)} minLength={2} maxLength={60} required className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2.5 text-white outline-none focus:border-amber-500" />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="profile-bio" className="text-sm font-medium text-zinc-200">Bio</label>
                  <span className="text-xs text-zinc-500">{formBio.length}/300</span>
                </div>
                <textarea id="profile-bio" value={formBio} onChange={(event) => setFormBio(event.target.value.slice(0, 300))} maxLength={300} rows={4} placeholder="Tell people what you love to photograph…" className="w-full resize-y rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2.5 text-white outline-none placeholder:text-zinc-600 focus:border-amber-500" />
              </div>

              <div>
                <label htmlFor="profile-image" className="mb-2 block text-sm font-medium text-zinc-200">Profile image URL</label>
                <div className="flex gap-2">
                  <input id="profile-image" type="url" value={formImageUrl} onChange={(event) => setFormImageUrl(event.target.value)} placeholder="https://…" className="min-w-0 flex-1 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2.5 text-white outline-none placeholder:text-zinc-600 focus:border-amber-500" />
                  <span className="flex items-center rounded-lg border border-zinc-700 bg-zinc-900 px-3 text-zinc-400" aria-hidden="true"><Camera className="h-4 w-4" /></span>
                </div>
                <p className="mt-1.5 text-xs text-zinc-500">Use a secure HTTPS image link. Leave blank to use your initials.</p>
              </div>

              {error && <p role="alert" className="rounded-lg border border-red-500/30 bg-red-950/50 px-3 py-2 text-sm text-red-200">{error}</p>}

              <div className="flex justify-end gap-3 border-t border-zinc-800 pt-4">
                <button type="button" onClick={closeDialog} disabled={saving} className="rounded-lg border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-300 hover:bg-zinc-900 disabled:opacity-50">Cancel</button>
                <button type="submit" disabled={saving} className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-amber-400 disabled:cursor-wait disabled:opacity-60">{saving ? 'Saving…' : 'Save changes'}</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
