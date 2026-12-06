import type { Metadata } from 'next';
import { auth } from '@/auth';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Photography Showcase Platform | KIIT',
  description: 'An open showcase platform for students to share and discover original photography work.',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  const user = session?.user
    ? {
        id: (session.user as { id?: string }).id,
        name: session.user.name,
        email: session.user.email,
        image: session.user.image,
        role: (session.user as { role?: string }).role,
      }
    : null;

  return (
    <html lang="en">
      <body className="antialiased selection:bg-amber-500/20 selection:text-amber-300 flex flex-col min-h-screen overflow-x-hidden">
        <Navbar user={user} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
