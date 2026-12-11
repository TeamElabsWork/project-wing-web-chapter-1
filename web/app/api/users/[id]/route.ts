import { isValidObjectId } from 'mongoose';
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { connectToDatabase } from '@/lib/mongodb';
import { User } from '@/models/User';

type RouteContext = { params: Promise<{ id: string }> };

function isSafeProfileImageUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:';
  } catch {
    return false;
  }
}

function sanitizeText(value: string) {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  const session = await auth();
  const sessionUserId = (session?.user as { id?: string } | undefined)?.id;

  if (!sessionUserId) {
    return NextResponse.json({ error: 'You must be signed in to update your profile.' }, { status: 401 });
  }

  const { id } = await params;
  if (!isValidObjectId(id)) {
    return NextResponse.json({ error: 'User not found.' }, { status: 404 });
  }

  if (sessionUserId !== id) {
    return NextResponse.json({ error: 'You can only update your own profile.' }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Request body must be valid JSON.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Provide a valid profile update.' }, { status: 400 });
  }

  const input = body as Record<string, unknown>;
  const allowedFields = ['name', 'bio', 'profileImageUrl'];
  if (Object.keys(input).some((field) => !allowedFields.includes(field))) {
    return NextResponse.json({ error: 'Only name, bio, and profile image can be updated.' }, { status: 400 });
  }

  const update: { name?: string; bio?: string; profileImageUrl?: string } = {};

  if ('name' in input) {
    if (typeof input.name !== 'string') {
      return NextResponse.json({ error: 'Name must be text.' }, { status: 400 });
    }
    const name = sanitizeText(input.name);
    if (name.length < 2 || name.length > 60) {
      return NextResponse.json({ error: 'Name must be between 2 and 60 characters.' }, { status: 400 });
    }
    update.name = name;
  }

  if ('bio' in input) {
    if (typeof input.bio !== 'string') {
      return NextResponse.json({ error: 'Bio must be text.' }, { status: 400 });
    }
    const bio = sanitizeText(input.bio);
    if (bio.length > 300) {
      return NextResponse.json({ error: 'Bio cannot exceed 300 characters.' }, { status: 400 });
    }
    update.bio = bio;
  }

  if ('profileImageUrl' in input) {
    if (typeof input.profileImageUrl !== 'string') {
      return NextResponse.json({ error: 'Profile image URL must be text.' }, { status: 400 });
    }
    const profileImageUrl = input.profileImageUrl.trim();
    if (profileImageUrl && !isSafeProfileImageUrl(profileImageUrl)) {
      return NextResponse.json({ error: 'Profile image must be a valid HTTPS URL.' }, { status: 400 });
    }
    update.profileImageUrl = profileImageUrl;
  }

  if (Object.keys(update).length === 0) {
    return NextResponse.json({ error: 'No profile fields were provided.' }, { status: 400 });
  }

  try {
    await connectToDatabase();
    const user = await User.findByIdAndUpdate(id, { $set: update }, { new: true, runValidators: true })
      .select('name bio profileImageUrl createdAt')
      .lean();

    if (!user) {
      return NextResponse.json({ error: 'User not found.' }, { status: 404 });
    }

    return NextResponse.json({
      user: {
        id: user._id.toString(),
        name: user.name,
        bio: user.bio || '',
        profileImageUrl: user.profileImageUrl || '',
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error('Failed to update profile:', error);
    return NextResponse.json({ error: 'Unable to update your profile right now.' }, { status: 500 });
  }
}
