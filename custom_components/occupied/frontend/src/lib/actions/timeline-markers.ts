import { isFunction } from "../utils/value-guards.js";
import type { PreviewHistoryEntity } from "../utils/timeline.js";

interface MarkerPoint {
  value: [string, number, string];
}

// Replace the empty native series for command rows with point symbols. Keeping
// their IDs preserves native row ordering, name measurement, zoom and resize.
export function timelineMarkers(
  node: HTMLElement,
  data: Array<PreviewHistoryEntity>,
) {
  // SAFETY: The queried native HA element owns these documented DOM members; optional extension methods are checked before use.
  const chart = node as HTMLElement & {
    _generateData?: () => void;
    _chartData?: Array<{ id?: string }>;
  };

  const generate = chart._generateData;

  if (!isFunction(generate)) {
    return;
  }

  let histories = data;

  const refresh = () => {
    const color =
      getComputedStyle(node).getPropertyValue("--primary-color").trim() ||
      "#03a9f4";

    chart._chartData = chart._chartData?.map((series) => {
      const row = histories.find((history) => history.entity_id === series.id);

      if (!row?.markers) {
        return series;
      }

      return {
        id: row.entity_id,
        name: row.name,
        type: "custom",
        progressive: 0,
        z: 5,
        animation: false,
        dimensions: ["id", "time", "description"],
        encode: { x: 1, y: 0 },
        itemStyle: { color },
        renderItem: (
          params: {
            coordSys: { x: number; y: number; width: number; height: number };
          },
          api: {
            value(index: number): string | number;
            coord(value: Array<string | number>): Array<number>;
          },
        ) => {
          const [x, y] = api.coord([api.value(1), api.value(0)]);
          const plot = params.coordSys;

          if (
            x < plot.x ||
            x > plot.x + plot.width ||
            y < plot.y ||
            y > plot.y + plot.height
          ) {
            // HA 2026.5 assumes every rendered point has a graphic element
            // while updating chart interactions, so use an empty group for
            // clipped points instead of ECharts' null render result.
            return { type: "group", children: [] };
          }

          return {
            type: "polygon",
            ["shape"]: {
              points: [
                [x, y - 7],
                [x + 7, y],
                [x, y + 7],
                [x - 7, y],
              ],
            },
            style: { fill: color },
          };
        },
        data: row.markers.map((marker) => ({
          value: [row.entity_id, marker.time, marker.description],
        })),
        tooltip: {
          formatter: (point: MarkerPoint) => {
            const content = document.createElement("div");
            content.style.whiteSpace = "pre-wrap";
            content.style.maxWidth = "320px";
            content.style.overflowWrap = "anywhere";
            content.textContent = point.value[2];

            return content;
          },
        },
      };
    });
  };

  chart._generateData = () => {
    if ("isConnected" in node && !node.isConnected) {
      return;
    }

    generate.call(chart);
    refresh();
  };

  refresh();

  return {
    update(next: Array<PreviewHistoryEntity>) {
      histories = next;
      refresh();
    },
    destroy() {
      chart._generateData = generate;
    },
  };
}
