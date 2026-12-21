import { Stack } from "@kataui/react";
import type { ReactNode } from "react";
import { CardDemo } from "../../components/card/CardDemo.tsx";
import { CardTokenTable } from "../../components/card/CardTokenTable.tsx";
import { CardVariantGrid } from "../../components/card/CardVariantGrid.tsx";

const schemes = ["light", "dark"] as const;

/** One panel per mode, each with the same cards. */
function Panels({ children }: { children: ReactNode }) {
  return (
    <div className="panels">
      {schemes.map((scheme) => (
        <div key={scheme} className="panel" data-color-scheme={scheme}>
          <Stack gap={1}>
            <h3>{scheme === "light" ? "Light mode" : "Dark mode"}</h3>
            {children}
          </Stack>
        </div>
      ))}
    </div>
  );
}

export function CardPage() {
  return (
    <Stack gap={1.5} id="card">
      <h1>Card</h1>

      <CardDemo />

      <Stack gap={0.5}>
        <h2>Card variants</h2>
        <Panels>
          <CardVariantGrid
            backgrounds={["raised", "default", "sunken", "transparent"]}
            rows={[
              { label: "border={1}", props: { border: 1 } },
              { label: "border={0}", props: { border: 0 } },
            ]}
            labelWidth={6}
          />
        </Panels>
      </Stack>

      <Stack gap={0.5}>
        <h2>Inverse cards</h2>
        <p>
          An inverse card switches to the opposite of the mode around it, with everything inside it. It has no tokens of
          its own. An inverse card inside it switches back.
        </p>
        <Panels>
          {/* No transparent: its text would flip, but the panel behind it wouldn't. */}
          <CardVariantGrid
            backgrounds={["raised", "default", "sunken"]}
            rows={[
              { label: "inverse={false}", props: { inverse: false } },
              { label: "inverse={true}", props: { inverse: true } },
            ]}
            labelWidth={8.75}
          />
        </Panels>
      </Stack>

      <CardTokenTable />
    </Stack>
  );
}
