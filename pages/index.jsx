import { buildKilnEmbedUrl } from "kilnvm-embed";
import { KilnRunButton, KilnSandbox } from "kilnvm-react";

export default function DocsHome() {
  const iframeSrc = buildKilnEmbedUrl({
    project: "demo",
    theme: "dark",
    cmd: "duckdb --version",
  });

  return (
    <main style={{ maxWidth: 900, margin: "40px auto", padding: "0 20px", fontFamily: "system-ui, sans-serif" }}>
      <h1>KilnVM Next.js / Nextra Starter</h1>
      <p>
        Embed SSR-safe Linux terminal sandboxes inside Next.js, Nextra, and MDX docs pages using{" "}
        <code>kilnvm-react</code> and <code>kilnvm-embed</code>.
      </p>

      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <KilnRunButton
          command={"duckdb -c \"SELECT * FROM 'sales.parquet' LIMIT 5;\""}
          target="nextra-quickstart"
        >
          Query Parquet
        </KilnRunButton>
        <KilnRunButton command="uname -a && jq --version" target="nextra-quickstart">
          Inspect Container
        </KilnRunButton>
      </div>

      <KilnSandbox
        id="nextra-quickstart"
        project="demo"
        theme="dark"
        height={420}
        cmd={"duckdb -c \"SELECT tier, COUNT(*) AS accounts FROM 'sales.parquet' GROUP BY 1;\""}
      />

      <p style={{ marginTop: 16, fontSize: 14, color: "#666" }}>
        Direct iframe helper URL: <code>{iframeSrc}</code>
      </p>
    </main>
  );
}
