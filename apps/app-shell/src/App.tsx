import { Button, ThemeProvider, useTheme } from '@shared-ui';
import { Suspense } from 'react';
import { lazyLoadRemote } from './mf-runtime';

const RemoteOne = lazyLoadRemote('remoteOne', 'RemoteOne');
const RemoteTwo = lazyLoadRemote('remoteTwo', 'RemoteTwo');

function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="flex items-center justify-between border-b border-border px-6 py-4">
      <h1 className="text-xl font-bold text-foreground">MFE Skeleton</h1>
      <Button variant="outline" size="sm" onClick={toggleTheme}>
        {theme === 'light' ? 'Dark' : 'Light'} Mode
      </Button>
    </header>
  );
}

function RemoteFallback({ name }: { name: string }) {
  return (
    <div className="flex h-48 items-center justify-center rounded-lg border border-dashed border-border">
      <p className="text-muted-foreground">Loading {name}...</p>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="mx-auto max-w-7xl space-y-8 p-6">
          <Suspense fallback={<RemoteFallback name="Remote One" />}>
            <RemoteOne />
          </Suspense>
          <Suspense fallback={<RemoteFallback name="Remote Two" />}>
            <RemoteTwo />
          </Suspense>
        </main>
      </div>
    </ThemeProvider>
  );
}
