import { Card, type CardBackground, type CardProps, Stack } from "@kataui/react";
import { PreviewTable } from "../PreviewTable.tsx";
import "./CardVariantGrid.css";

/** One row of cards: its label, and the props its cards get. */
interface Row {
  label: string;
  props: Partial<CardProps>;
}

interface CardVariantGridProps {
  backgrounds: CardBackground[];
  rows: Row[];
  /** Room for the longest row label, in rem. */
  labelWidth: number;
}

/** The narrowest a card column can be before the grid scrolls sideways, in rem. */
const cardWidth = 8.875;

/** Cards side by side: one column per background, one row per value of another prop. */
export function CardVariantGrid({ backgrounds, rows, labelWidth }: CardVariantGridProps) {
  return (
    <PreviewTable
      className="card-variant-grid"
      style={{ minWidth: `${labelWidth + backgrounds.length * cardWidth}rem` }}
    >
      <thead>
        <tr>
          <td style={{ width: `${labelWidth}rem` }} />
          <th colSpan={backgrounds.length} scope="colgroup">
            <code>background</code>
          </th>
        </tr>
        <tr>
          <td />
          {backgrounds.map((background) => (
            <th key={background} scope="col">
              <code>"{background}"</code>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.label}>
            <th scope="row">
              <code>{row.label}</code>
            </th>
            {backgrounds.map((background) => (
              <td key={background}>
                <Card background={background} {...row.props}>
                  <Stack gap={0.25}>
                    <h4>Heading</h4>
                    <p>Text</p>
                  </Stack>
                </Card>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </PreviewTable>
  );
}
