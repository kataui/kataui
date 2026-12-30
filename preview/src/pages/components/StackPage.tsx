import { Button, Card, Icon, Stack, type StackAlign, type StackJustify } from "@kataui/react";
import { PreviewTable } from "../../components/PreviewTable.tsx";
import "./StackPage.css";

// The default comes first in each list.
const alignValues: StackAlign[] = ["stretch", "start", "center", "end", "baseline"];
const justifyValues: StackJustify[] = ["start", "center", "end", "space-between", "space-around", "space-evenly"];

const props = [
  { name: "direction", values: ["column", "row"].map(quote), defaultValue: quote("column") },
  { name: "gap", values: ["a number, in rem"], defaultValue: "gap={0}" },
  { name: "align", values: alignValues.map(quote), defaultValue: quote("stretch") },
  { name: "justify", values: justifyValues.map(quote), defaultValue: quote("start") },
];

function quote(value: string) {
  return `"${value}"`;
}

/** Three children with different text sizes, so stretch and baseline show. */
function MixedItems() {
  return (
    <>
      <div className="stack-page-item">One</div>
      <div className="stack-page-item stack-page-item-large">Two</div>
      <div className="stack-page-item stack-page-item-small">Three</div>
    </>
  );
}

function PropsTable() {
  return (
    <PreviewTable className="stack-page-props">
      <thead>
        <tr>
          <th scope="col">Prop</th>
          <th scope="col">Values</th>
          <th scope="col">Default</th>
        </tr>
      </thead>
      <tbody>
        {props.map((prop) => (
          <tr key={prop.name}>
            <td>
              <code>{prop.name}</code>
            </td>
            <td>
              <code>{prop.values.join(", ")}</code>
            </td>
            <td>
              <code>{prop.defaultValue}</code>
            </td>
          </tr>
        ))}
      </tbody>
    </PreviewTable>
  );
}

function AlignTable() {
  return (
    <PreviewTable className="stack-page-values stack-page-align">
      <thead>
        <tr>
          <th scope="col">
            <code>align</code>
          </th>
          <th scope="col">
            <code>direction="row"</code>
          </th>
          <th scope="col">
            <code>direction="column"</code>
          </th>
        </tr>
      </thead>
      <tbody>
        {alignValues.map((align) => (
          <tr key={align}>
            <td>
              <code>{quote(align)}</code>
            </td>
            <td>
              <Stack className="stack-page-area" direction="row" gap={0.5} align={align} style={{ height: "7rem" }}>
                <MixedItems />
              </Stack>
            </td>
            <td>
              <Stack className="stack-page-area" gap={0.5} align={align}>
                <MixedItems />
              </Stack>
            </td>
          </tr>
        ))}
      </tbody>
    </PreviewTable>
  );
}

function JustifyTable() {
  return (
    <PreviewTable className="stack-page-values stack-page-justify">
      <thead>
        <tr>
          <th scope="col">
            <code>justify</code>
          </th>
          <th scope="col">
            <code>direction="row"</code>
          </th>
        </tr>
      </thead>
      <tbody>
        {justifyValues.map((justify) => (
          <tr key={justify}>
            <td>
              <code>{quote(justify)}</code>
            </td>
            <td>
              <Stack className="stack-page-area" direction="row" gap={0.5} justify={justify}>
                <div className="stack-page-item">One</div>
                <div className="stack-page-item">Two</div>
                <div className="stack-page-item">Three</div>
              </Stack>
            </td>
          </tr>
        ))}
      </tbody>
    </PreviewTable>
  );
}

/** "Stack demo", like Card's: real uses of a Stack. */
function StackDemo() {
  return (
    <>
      <Stack gap={0.5}>
        <p>
          A title and a button: <code>align="center" justify="space-between"</code>
        </p>
        <Card>
          <Stack direction="row" gap={1} align="center" justify="space-between">
            <h3>Projects</h3>
            <Button>
              <Icon icon="plus" />
              New project
            </Button>
          </Stack>
        </Card>
      </Stack>

      <Stack gap={0.5}>
        <p>
          A title and a small label: <code>align="baseline" justify="space-between"</code>
        </p>
        <Card>
          <Stack direction="row" gap={1} align="baseline" justify="space-between">
            <h3>Packing list</h3>
            <small>2 of 5 packed</small>
          </Stack>
        </Card>
      </Stack>

      <Stack gap={0.5}>
        <p>
          Buttons at the end of a card: <code>justify="end"</code>
        </p>
        <Card>
          <p>Delete this project? You can't undo this.</p>
          <Stack direction="row" gap={0.5} justify="end">
            <Button variant="ghost">Cancel</Button>
            <Button variant="solid">Delete</Button>
          </Stack>
        </Card>
      </Stack>

      <Stack gap={0.5}>
        <p>
          A message in the middle of an area, in a column with a height: <code>align="center" justify="center"</code>
        </p>
        <Card>
          <Stack gap={0.75} align="center" justify="center" style={{ height: "12rem" }}>
            <Icon icon="briefcase" />
            <p>No projects yet</p>
            <Button>Create one</Button>
          </Stack>
        </Card>
      </Stack>
    </>
  );
}

/** Stack has no colors, so it has no tokens table. */
export function StackPage() {
  return (
    <Stack gap={1.5} id="stack">
      <h1>Stack</h1>

      <Stack gap={1.5}>
        <h2>Stack demo</h2>
        <StackDemo />
      </Stack>

      <Stack gap={0.5}>
        <h2>Props</h2>
        <PropsTable />
      </Stack>

      <Stack gap={0.5}>
        <h2>Align</h2>
        <p>Places the children across the direction: up and down in a row, left and right in a column.</p>
        <AlignTable />
      </Stack>

      <Stack gap={0.5}>
        <h2>Justify</h2>
        <p>
          Places the children along the direction: left and right in a row, up and down in a column. It only shows when
          there's room to spare.
        </p>
        <JustifyTable />
      </Stack>
    </Stack>
  );
}
