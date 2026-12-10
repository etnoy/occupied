# 13. The preview timeline on Home Assistant's chart

- Status: Accepted
- Date: 2026-12-10

## Context

The preview draws planned states on Home Assistant's own history chart component.

## Decision

The chart is adapted from outside rather than copied: series ids stay stable, extra markers are native custom series, and unsupported chart versions are left alone. The timeline shows authored targets only.

The details, by the code they apply to:

### `custom_components/occupied/frontend/src/lib/actions/history-chart.ts`

- `historyChartProperties`: Keep the timeline's series IDs stable while preview data changes. HA 2026.5's chart update path does not guard null series returned by ECharts replaceMerge.

### `custom_components/occupied/frontend/src/lib/actions/timeline-markers.ts`

- `timelineMarkers`: Replace the empty native series for command rows with point symbols. Keeping their IDs preserves native row ordering, name measurement, zoom and resize.
- `renderItem`: HA 2026.5 assumes every rendered point has a graphic element while updating chart interactions, so clipped points and markers are an empty group instead of ECharts' null render result.

### `custom_components/occupied/frontend/src/lib/actions/timeline-now.ts`

- `timelineNow`: Use a native custom series so the marker follows HA's plot, zoom and resize. Like the tooltip adapter, leave unsupported native chart versions alone.

### `custom_components/occupied/frontend/src/lib/actions/timeline-tooltip.ts`

- `timelineTooltip`: HA's native timeline clips its final interval at endTime. Adapt only the tooltip arguments so its native date/duration formatting can show the next planned transition without changing the rendered interval or chart axis.

### `custom_components/occupied/frontend/src/lib/components/preview/PreviewStateGraph.svelte`

- `config`: Keep native axis labels/tooltips in the sampled plan's zone, even when HA's display timezone differs. This is a view-only copy of the HA object.
- `chart options`: Let HA measure the entity names instead of reserving its maximum width.

### `custom_components/occupied/frontend/src/lib/utils/cover.ts`

- `coverTarget`: These are authored targets, without inferred travel times or stop positions.

### `custom_components/occupied/frontend/src/lib/utils/timeline.ts`

- `state history`: Scene activation and script execution do not describe a persistent state. Covers use their position/tilt projection instead of binary on/off states.
- `previewTimelineData`: Known targets describe state intervals; opaque commands happen at an instant. Synthetic rows let both share HA's native time axis and zoom.
- `calendarStateHistory`: Calendar slices retain prior planned actions as chart context only. They do not become executable events or appear in the selected day's event details.
- `previewNowIndex`: Insert the marker before the next complete group, or after the day's last one. Absolute instants also distinguish repeated clock times on DST transition days.
- `service match`: On/off calls can be split by entity domain by the planner.

## Consequences

A new Home Assistant frontend can change the chart internals these adapters rely on, so the browser tests cover them.
