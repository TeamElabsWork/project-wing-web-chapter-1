import { notFound, redirect } from 'next/navigation';
import { CalendarDays, Camera, Images } from 'lucide-react';
import { auth } from '@/auth';
import { EditProfileDialog } from '@/components/profile/EditProfileDialog';
import { PhotoCard } from '@/components/gallery/PhotoCard';
import { connectToDatabase } from '@/lib/mongodb';
import { Photograph } from '@/models/Photograph';
import { User } from '@/models/User';
import mongoose from 'mongoose';

type PageProps = { params: Promise<{ id: string }> };

function initials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'P';
}

export default async function UserProfilePage({ params }: PageProps) {
  const { id: routeId } = await params;
  const session = await auth();
  const sessionUserId = (session?.user as { id?: string } | undefined)?.id;
  const id = routeId === 'me' ? sessionUserId : routeId;

  if (routeId === 'me') {
    if (!sessionUserId) redirect('/login');
    redirect(`/users/${sessionUserId}`);
  }

  if (!id || !mongoose.isValidObjectId(id)) notFound();

  await connectToDatabase();
  const user = await User.findById(id).select('name bio profileImageUrl createdAt').lean();
  if (!user) notFound();

  const photos = await Photograph.find({ owner: user._id }).sort({ createdAt: -1 }).lean();
  const isOwner = sessionUserId === user._id.toString();
  const userName = user.name || 'Photographer';

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="overflow-hidden rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-950">
        <div className="h-32 bg-gradient-to-r from-amber-500/20 via-orange-400/10 to-transparent sm:h-44" />
        <div className="px-6 pb-7 sm:px-10">
          <div className="-mt-14 flex flex-col gap-5 sm:-mt-16 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-5">
              <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-zinc-950 bg-zinc-800 text-3xl font-bold text-amber-300 sm:h-32 sm:w-32">
                {user.profileImageUrl ? (
                  // Arbitrary HTTPS avatar URLs are allowed by the profile API, so use a native image here.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={user.profileImageUrl} alt={`${userName}'s profile`} className="h-full w-full object-cover" />
                ) : initials(userName)}
              </div>
              <div className="pb-1">
                <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-amber-400"><Camera className="h-3.5 w-3.5" /> Photographer</p>
                <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{userName}</h1>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-zinc-400"><CalendarDays className="h-4 w-4" /> Joined {new Date(user.createdAt).toLocaleDateString('en', { month: 'long', year: 'numeric' })}</p>
              </div>
            </div>
            {isOwner && <div className="sm:pb-1"><EditProfileDialog userId={user._id.toString()} name={userName} bio={user.bio || ''} profileImageUrl={user.profileImageUrl || ''} /></div>}
          </div>

          <div className="mt-7 flex flex-col gap-6 border-t border-zinc-800 pt-6 sm:flex-row sm:items-start sm:justify-between">
            <p className="max-w-3xl whitespace-pre-wrap text-sm leading-7 text-zinc-300">{user.bio || <span className="italic text-zinc-500">No bio added yet.</span>}</p>
            <div className="flex shrink-0 items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 py-3">
              <Images className="h-5 w-5 text-amber-400" />
              <div><p className="text-lg font-bold text-white">{photos.length}</p><p className="text-xs text-zinc-500">{photos.length === 1 ? 'Photograph' : 'Photographs'}</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white sm:text-2xl">Portfolio</h2>
            <p className="mt-1 text-sm text-zinc-500">A collection of {userName}&apos;s published work</p>
          </div>
        </div>

        {photos.length ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo) => (
              <PhotoCard
                key={photo._id.toString()}
                id={photo._id.toString()}
                title={photo.title}
                imageUrl={photo.imageUrl}
                ownerName={userName}
                ownerId={user._id.toString()}
                createdAt={photo.createdAt}
                cameraModel={photo.exifData?.model}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/30 px-6 py-16 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-800 text-amber-400"><Camera className="h-5 w-5" /></div>
            <h3 className="font-semibold text-white">This photographer hasn&apos;t published any work yet.</h3>
            <p className="mt-2 text-sm text-zinc-500">Check back later to see what they capture.</p>
          </div>
        )}
      </section>
    </div>
  );
}
