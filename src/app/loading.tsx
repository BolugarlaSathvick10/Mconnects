export default function Loading() {
  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 h-16 border-b bg-background/90 backdrop-blur-sm" />
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center justify-center px-4 py-12">
        <div className="w-full max-w-3xl space-y-6">
          <div className="h-10 w-56 rounded-md bg-muted animate-pulse" />
          <div className="grid gap-4 md:grid-cols-3">
            <div className="h-40 rounded-2xl bg-muted animate-pulse" />
            <div className="h-40 rounded-2xl bg-muted animate-pulse" />
            <div className="h-40 rounded-2xl bg-muted animate-pulse" />
          </div>
          <div className="h-64 rounded-3xl bg-muted animate-pulse" />
        </div>
      </div>
    </div>
  );
}