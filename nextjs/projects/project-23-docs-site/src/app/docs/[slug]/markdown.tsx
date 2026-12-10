export function Markdown({ content }: { content: string }) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let inCode = false;
  let codeLines: string[] = [];
  let codeLang = "";

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith("```")) {
      if (!inCode) {
        inCode = true;
        codeLang = line.slice(3);
        codeLines = [];
      } else {
        elements.push(
          <div key={i} className="code-block">
            <pre><code className={`lang-${codeLang}`}>{codeLines.join("\n")}</code></pre>
          </div>
        );
        inCode = false;
      }
      continue;
    }

    if (inCode) { codeLines.push(line); continue; }

    if (line.startsWith("## ")) {
      elements.push(<h2 key={i} id={line.slice(3).toLowerCase().replace(/\s/g, "-")}>{line.slice(3)}</h2>);
    } else if (line.startsWith("### ")) {
      elements.push(<h3 key={i}>{line.slice(4)}</h3>);
    } else if (line.startsWith("- ")) {
      elements.push(<li key={i}>{line.slice(2)}</li>);
    } else if (line.trim()) {
      elements.push(<p key={i}>{line}</p>);
    }
  }

  return <div className="markdown">{elements}</div>;
}
