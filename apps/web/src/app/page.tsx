export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="mb-4 text-4xl font-bold">BookVerse AI</h1>
        <p className="text-muted-foreground mb-8">
          Transform any book into an immersive, character-driven audiobook experience
        </p>
        <div className="rounded-lg border border-muted p-8">
          <p className="text-sm text-muted-foreground">Ready for Phase 1 implementation</p>
        </div>
      </div>
    </main>
  );
}