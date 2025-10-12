import { ReactNode } from "react";

interface CodeViewsProps {
  codeStart: string;
  codeClose: string;
  codeChildren: ReactNode;
  codeChildrenEnd: ReactNode;
  children: ReactNode | ReactNode[];
}

function CodeBlock({ codeText }: { codeText: ReactNode }) {
  return (
    <h1 className="text-left  text-gray-500 opacity-30 text-3xl md:text-4xl font-bold tracking-tighter mb-4 text-balance">
      {codeText}
    </h1>
  );
}

export function CodeViews({
  children,
  codeClose = "",
  codeStart,
  codeChildren = "",
  codeChildrenEnd = "",
}: CodeViewsProps) {
  return (
    <div className="px-10">
      <CodeBlock codeText={codeStart} />
      {codeChildren && (
        <>
          <br />
          <div className="px-10">
            <CodeBlock codeText={codeChildren} />
          </div>
        </>
      )}
      {children}
      {codeChildren && (
        <>
          <br />
          <div className="">
            <CodeBlock codeText={codeChildrenEnd} />
          </div>
        </>
      )}
      <CodeBlock codeText={codeClose} />
    </div>
  );
}
