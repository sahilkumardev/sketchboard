export default function WorkspaceBoardLoading() {
  return (
    <div className="flex h-dvh w-full flex-col bg-background">
      <div className="h-12 border-b border-border bg-card" />
      <div className="flex flex-1 items-center justify-center">
        <span className="text-xs font-medium tracking-wider uppercase text-muted-foreground">
          Loading sketchboard...
        </span>
      </div>
    </div>
  );
}
