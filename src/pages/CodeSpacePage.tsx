import CodeSpaceWorkbench from "@/components/codespace/CodeSpaceWorkbench";

export default function CodeSpacePage() {
  return (
    <div id="codespace-ide" data-section="codespace-ide" className="flex min-h-svh flex-col bg-background text-foreground">
      <section
        aria-label="CodeSpace interactive editor"
        className="flex flex-1 flex-col pb-[clamp(1rem,2vw,1.5rem)] pt-[clamp(5.25rem,6vw,5.75rem)]"
      >
        <h1 className="sr-only">CodeSpace</h1>
        <div className="mx-auto flex w-[var(--container)] flex-1 flex-col">
          <CodeSpaceWorkbench />
        </div>
      </section>
    </div>
  );
}
