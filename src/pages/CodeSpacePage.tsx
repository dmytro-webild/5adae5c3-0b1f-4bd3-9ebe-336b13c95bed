import CodeSpaceWorkbench from "@/components/codespace/CodeSpaceWorkbench";

export default function CodeSpacePage() {
  return (
    <div
      id="codespace-ide"
      data-section="codespace-ide"
      className="flex min-h-0 w-full flex-1 flex-col bg-deep text-deep-foreground"
    >
      <section
        aria-label="CodeSpace interactive editor"
        className="flex min-h-0 w-full flex-1 flex-col"
      >
        <h1 className="sr-only">CodeSpace</h1>
        <CodeSpaceWorkbench />
      </section>
    </div>
  );
}
