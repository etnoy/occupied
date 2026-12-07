// Generated from custom_components/occupied/frontend/src/occupied-panel.ts by pnpm run build. Do not edit.
// custom_components/occupied/frontend/src/lib/utils/lookup.ts
function lookup(table, key2) {
  return Object.hasOwn(table, key2) ? table[key2] : void 0;
}

// custom_components/occupied/frontend/src/lib/utils/value-guards.ts
function isString(value) {
  return typeof value === "string";
}
function isNumber(value) {
  return typeof value === "number";
}
function isBoolean(value) {
  return typeof value === "boolean";
}
function isObject(value) {
  return value !== null && typeof value === "object";
}
function isJsonObject(value) {
  return isObject(value) && !Array.isArray(value);
}
function isFunction(value) {
  return typeof value === "function";
}

// custom_components/occupied/frontend/src/lib/utils/time-format.ts
function scheduleToday(zone, now = new Date(Date.now())) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: zone && zone !== "home_assistant" ? zone : void 0,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
      .formatToParts(now)
      .map(({ type, value }) => [type, value]),
  );
  return `${parts.year}-${parts.month}-${parts.day}`;
}
function shiftScheduleDate(value, days2) {
  const date = /* @__PURE__ */ new Date(`${value}T12:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days2);
  return date.toISOString().slice(0, 10);
}
function formatScheduleDate(value, locale) {
  const weekday = new Intl.DateTimeFormat(locale?.language, {
    weekday: "long",
    timeZone: "UTC",
  }).format(/* @__PURE__ */ new Date(`${value}T12:00:00Z`));
  return `${weekday} ${value}`;
}
function formatPreviewDate(value, today, locale, t) {
  const valueTime = Date.parse(`${value}T12:00:00Z`);
  const todayTime = Date.parse(`${today}T12:00:00Z`);
  const daysFromToday = Math.round((valueTime - todayTime) / 864e5);
  const relativeLabels = {
    [-1]: "yesterday",
    0: "today",
    1: "tomorrow",
  };
  const relativeKey = lookup(relativeLabels, daysFromToday);
  const relativeLabel = relativeKey ? t(relativeKey) : void 0;
  const dateLabel = formatScheduleDate(value, locale);
  return relativeLabel ? `${relativeLabel} \xB7 ${dateLabel}` : dateLabel;
}
function usesAmPm(locale) {
  if (!locale) {
    return false;
  }
  if (locale.time_format === "12") {
    return true;
  }
  if (locale.time_format === "24") {
    return false;
  }
  const language = locale.time_format === "language" ? locale.language : void 0;
  const hourCycle2 = new Intl.DateTimeFormat(language, {
    hour: "numeric",
  }).resolvedOptions().hourCycle;
  return hourCycle2 === "h11" || hourCycle2 === "h12";
}
function formatterLocale(locale) {
  return locale?.language;
}
function hourCycle(locale) {
  return usesAmPm(locale) ? "h12" : "h23";
}
function formatClock(value, locale) {
  const match = /^(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(value);
  if (!match) {
    return value;
  }
  const [, hour, minute, second] = match;
  const date = new Date(
    Date.UTC(2020, 0, 1, Number(hour), Number(minute), Number(second || 0)),
  );
  return new Intl.DateTimeFormat(formatterLocale(locale), {
    hour: usesAmPm(locale) ? "numeric" : "2-digit",
    minute: "2-digit",
    ...(Number(second) && { second: "2-digit" }),
    hourCycle: hourCycle(locale),
    timeZone: "UTC",
  }).format(date);
}
function formatEventTime(value, { zone, locale } = {}) {
  return new Intl.DateTimeFormat(formatterLocale(locale), {
    timeStyle: "medium",
    hourCycle: hourCycle(locale),
    timeZone: zone && zone !== "home_assistant" ? zone : void 0,
  }).format(new Date(value));
}

// custom_components/occupied/frontend/src/lib/i18n/translations.ts
var en = {
  preview_event_start: "Preview event start",
  preview_event_end: "Preview event end",
  action_test_dispatched: "Command completed.",
  action_test_failed: "Command failed.",
  action_test_uncertain: "Command timed out and may still complete.",
  action_test_skipped: "Skipped because an earlier command did not complete.",
  close: "Close",
  loading: "Loading\u2026",
  waiting_for_home_assistant: "Waiting for Home Assistant to start\u2026",
  service_fields: "Service fields",
  required_field: "Required",
  field_example: "Example",
  insert_service_example: "Insert example",
  remote_activity_action: "Remote activity",
  remote_command: "Remote command",
  start_activity: "Start activity",
  remote_activity: "Activity",
  remote_default_activity_hint:
    "Leave empty to use the default or last activity.",
  remote_entities_error: "Choose remote entities.",
  remote_command_error: "Choose Start activity or Turn off.",
  action_remote_activity_summary: "start activity {activity} on {entities}",
  action_remote_default_summary:
    "start the default or last activity on {entities}",
  offset_example: "30m or 1h",
  signed_offset_example: "-30m or 90m",
  issue_line: "Line {line}",
  issue_error: "Error",
  issue_warning: "Warning",
  issue_info: "Info",
  runtime_subscription_failed_hint:
    "Live updates are unavailable. Retry to restore revision checks and live preview updates.",
  stored_program_invalid_hint:
    "Stored program is invalid and GUI editing is disabled. Repair the preserved YAML in Settings, or explicitly discard the preserved program.",
  discard_preserved_program: "Discard preserved program",
  discard_preserved_program_confirm:
    "Discard the preserved program and start with an empty program? This cannot be undone.",
  run_condition_count_checked: "Checked",
  run_condition_count_applied: "Applied",
  run_condition_count_already_matching: "Already matching",
  run_condition_count_failed: "Failed",
  run_condition_count_skipped: "Skipped",
  already_matching: "Already matching",
  skipped: "Skipped",
  complete: "Complete",
  applying: "Applying",
  run_condition: "Run condition",
  run_condition_enable: "Run only when an entity matches",
  run_condition_entity: "Condition entity",
  run_condition_states: "Allowed states (match any)",
  run_condition_hint:
    "When the condition ends, Occupied stops without changing any entities. Management permission and pause still apply.",
  run_condition_enforce: "Enforce expected state on start",
  run_condition_delay: "Delay before enforcing state",
  run_condition_off_entities: "Extra entities to turn off",
  run_condition_off_entities_error: "Select valid light or switch entities.",
  run_condition_off_entities_warning:
    "Remove these entities from this list or from their steps and random events (including disabled ones):",
  off_entity_action_conflict:
    "{entity} is also in Extra entities to turn off. Remove it from that list or this action.",
  off_entity_setting_conflict:
    "{entity} is also used by a step or random event (including disabled ones). Remove it from this list or those actions.",
  run_condition_yaml_hint:
    "Save or discard YAML edits before changing the run condition.",
  run_condition_entity_error: "Select a valid condition entity.",
  run_condition_states_error:
    "Choose at least one state; unknown and unavailable cannot activate management.",
  run_condition_delay_error: "Use a duration from 0s to 1h, for example 30s.",
  run_condition_countdown: "Enforcing expected states in {seconds} seconds.",
  staggered_action: "Staggered action",
  stagger_timing_summary: "Targets staggered over {duration} in random order",
  stagger_hint:
    "Factorio style: act on one entity at each evenly spaced tick, in a random order.",
  time_window: "Time window",
  stagger_period_hint: "Default: 2m. Use a duration from 1s to 30m.",
  stagger_period_error: "Use a time window from 1s to 30m, for example 2m.",
  tick_progress: "Tick {tick} of {count}",
  superseded: "Superseded",
  period: "Period",
  tick_interval: "Tick interval",
  custom_yaml: "Custom YAML",
  action_yaml: "Action YAML",
  actions: "actions",
  entity_and_more: "{entity} and {count} more",
  warnings_more: "{count} more...",
  custom_yaml_hint:
    "Enter one action or an ordered list of actions. Use brightness from 1 to 255. Timing stays in the controls above. A failed call stops the remaining actions.",
  custom_yaml_replace_confirm:
    "Replace this Custom YAML block with the selected action? Its individual settings or other actions will be removed.",
  custom_yaml_summary: "run the Custom YAML actions in order",
  live_preview: "Live preview",
  controls_real_devices: "Controls real devices",
  live_preview_paused_hint:
    "Scheduling stays paused until you choose Resume scheduling.",
  live_preview_controls_hint:
    "Normal scheduling pauses until you choose Resume scheduling. Each press runs one event immediately, even with management disabled. Configured run conditions must match.",
  live_preview_start_hint:
    "Starting prepares the session. Devices run only when you press Next event.",
  start_live_preview: "Start live preview",
  ready_to_start: "Ready to start",
  ready_for_next_event: "Ready for next event",
  next_event: "Next event",
  running: "Running\u2026",
  stopping: "Stopping\u2026",
  stopped: "Stopped",
  interrupted: "Interrupted",
  stop: "Stop",
  day_complete: "Day complete",
  run_again: "Run again",
  resume_scheduling: "Resume scheduling",
  refresh_preview: "Refresh Preview",
  live_preview_progress: "{done} of {total} events",
  simulated_time: "Simulated time",
  last_result: "Last result",
  dispatched_label: "Dispatched",
  partial_success: "Partial success",
  event_failed_or_interrupted: "Event failed or interrupted",
  recovering_live_preview: "Recovering live preview\u2026",
  live_preview_revision_hint:
    "This session uses an earlier program revision. Its actions are frozen.",
  live_preview_owner_hint:
    "Only the account that started this session can advance. You can stop it.",
  live_preview_controls: "Live preview controls",
  result: "Result",
  dispatched: "Dispatched",
  pending: "Pending",
  failed: "Failed",
  unavailable: "unavailable",
  entity_disabled: "Entity disabled",
  service_missing: "Service not registered",
  uncertain: "Uncertain",
  cancelled: "Cancelled",
  instance: "Instance",
  unloaded: "Unloaded",
  managed_file: "Managed file",
  gui_storage: "GUI storage",
  shared_devices_with: "Shared devices with",
  instance_overlap_hint: "Actions and cleanup can interfere between instances.",
  instance_switch_confirm:
    "This instance has unsaved changes. Discard them and switch?",
  view_switch_confirm:
    "There are unsaved edits. Discard them and switch views?",
  instance_unavailable_hint:
    "This instance is unavailable. Check Settings \u2192 Devices & services, then retry.",
  steps_and_time_sources: "Steps and time sources",
  matching_sources: "matching sources",
  time_sources_no_matches: "No matching steps or time sources.",
  activity: "Activity",
  activity_hint:
    "Add scheduled steps and random events. Items follow their start times, with dependent items indented below their source.",
  steps: "Steps",
  scheduled_activity: "Scheduled activity",
  steps_hint:
    "Run actions at specific times, around sunrise or sunset, or relative to other steps. Choose which devices to control and what they should do.",
  random: "Random",
  random_activity: "Random activity",
  random_event: "Random event",
  time_range_to: "to {time}",
  random_events: "Random events",
  random_event_name: "Random event name",
  random_event_actions: "Random event actions",
  random_settings_hint: "Apply these settings, then save the random event.",
  create_your_first_random_event: "Create your first random event",
  create_random_event: "Create random event",
  save_random_event: "Save random event",
  delete_random_event: "Delete random event",
  delete_random_event_confirm: "Delete random event?",
  delete_random_event_hint:
    "This removes the random event and all its future occurrences.",
  random_unsaved_confirm:
    "This random event has unsaved changes. Discard them and continue?",
  random_activity_hint:
    "Run actions at random times during an active period. Choose how often they run and how long each occurrence lasts.",
  random_create_hint:
    "Choose an active period, a duration, and actions for the start and end of each occurrence.",
  window_starts: "Active period starts",
  starts: "Starts",
  ends: "ends",
  ends_after_duration: "ends {duration} after it starts",
  ends_after_duration_range: "ends {min}\u2013{max} after it starts",
  window_ends: "Active period ends",
  active_period: "Active period",
  active_period_hint: "Random events happen during this period.",
  period_start: "Start",
  period_end: "End",
  start_at: "Start at",
  start_between: "Start between",
  end_at: "End at",
  end_between: "End between",
  earliest_start: "Earliest start",
  latest_start: "Latest start",
  earliest_end: "Earliest end",
  latest_end: "Latest end",
  duration: "Duration",
  end_of: "End of",
  the_end_of: "the end of",
  window_duration: "Active period duration",
  minimum_window_duration: "Minimum active period duration",
  maximum_window_duration: "Maximum active period duration",
  remove_maximum_window_duration: "Remove maximum duration",
  window_duration_error:
    "Choose a positive active period duration within seven days.",
  window_duration_order_error:
    "Maximum active period duration must be at least the minimum.",
  window_durations_prompt: "Choose valid active period durations.",
  window_duration_summary: "Active period ends {duration} after it starts",
  window_duration_range_summary:
    "Active period ends between {min} and {max} after it starts",
  random_reference_error:
    "Choose another random event without creating a circular relationship.",
  random_relative_start_hint:
    "This start follows the selected active period's end time.",
  random_relative_end_hint:
    "Choose Time of day or Duration to change how this active period ends.",
  random_dependents_error:
    "Other random events depend on this active period. Change their starts before deleting.",
  random_duration_exceeds_window:
    "No events can run because the minimum duration is longer than the active period.",
  random_duration_fit_hint:
    "Reduce the minimum duration or extend the active period.",
  random_duration_priority_hint:
    "Duration limits take priority over the event count.",
  window_start: "Active period start",
  window_end: "Active period end",
  latest_window_start_optional: "Latest active period start (optional)",
  latest_window_end_optional: "Latest active period end (optional)",
  randomize_window_start: "Randomize start",
  randomize_window_end: "Randomize end",
  frequency_and_duration: "Frequency and duration",
  events_per_active_period: "Events per active period",
  add_randomness: "Add randomness",
  minimum_events_per_window: "Minimum events per active period",
  maximum_events_per_window: "Maximum events per active period",
  add_maximum_events: "Add maximum events",
  remove_maximum_events: "Remove maximum events",
  random_count_order_error:
    "Maximum events per active period must be at least the minimum.",
  random_disabled_hint: "This random event is disabled.",
  random_counts_prompt:
    "Choose valid event counts to describe how often events run.",
  random_count_error: "Choose a whole number from 0 to 1000.",
  random_zero_count_hint: "No events run because the event count is zero.",
  random_dependents_skip_hint:
    "Dependent random events also skip this active period.",
  random_empty_window_hint:
    "An active period may have no events; dependent random events skip that period.",
  random_count_range_summary:
    "Between {min} and {max} events start at random times during each active period.",
  random_single_event_summary:
    "One event starts at a random time during each active period.",
  random_count_summary:
    "{count} events start at random times during each active period.",
  random_durations_prompt:
    "Choose valid durations to describe how long each event lasts.",
  random_duration_fit_prompt:
    "Choose durations that fit inside the active period.",
  random_duration_summary: "Each event lasts {duration}.",
  random_duration_range_summary: "Each event lasts between {min} and {max}.",
  action_activate_summary: "activate {entities}",
  action_service_summary: "run {service} for {entities}",
  action_turn_on_summary: "turn on {entities}",
  action_turn_off_summary: "turn off {entities}",
  action_open_summary: "open {entities}",
  action_close_summary: "close {entities}",
  action_stop_summary: "stop {entities}",
  action_position_summary: "set the position of {entities} to {position}%",
  action_open_tilt_summary: "open the tilt of {entities}",
  action_close_tilt_summary: "close the tilt of {entities}",
  action_stop_tilt_summary: "stop the tilt of {entities}",
  action_tilt_position_summary: "set the tilt of {entities} to {position}%",
  random_start_action_summary: "When each event starts, {action}.",
  random_end_action_summary: "When each event ends, {action}.",
  random_single_finish_hint:
    "The event finishes before the active period ends.",
  times_per_window: "times per active period",
  minimum_duration: "Minimum duration",
  maximum_duration: "Maximum duration",
  when_event_starts: "When event starts",
  when_event_ends: "When event ends",
  random_days_hint: "Choose which days this random event should run.",
  at_the_start: "At the start",
  at_the_end: "At the end",
  start_action: "Start action",
  end_action: "End action",
  start_entities: "Start entities",
  end_entities: "End entities",
  use_the_same_entities: "Use the same entities",
  random_start: "Random start",
  random_end: "Random end",
  solar_events: "Solar events",
  home_assistant_times: "Home Assistant times",
  calendars: "Calendars",
  unavailable_sources: "Unavailable sources",
  search_steps_or_time_sources: "Search steps or time sources",
  start: "start",
  end: "end",
  dawn: "dawn",
  dusk: "dusk",
  noon: "noon",
  midnight: "midnight",
  dawn_label: "Dawn",
  dusk_label: "Dusk",
  solar_noon: "Solar noon",
  solar_midnight: "Solar midnight",
  ha_time_source_hint:
    "Uses the time currently reported by Home Assistant. Time-only helpers repeat daily; dated sources run only on their reported date.",
  preview: "Preview",
  step_type: "Step type",
  activate_home_assistant_scene: "Activate Home Assistant scene",
  entity_service_action: "Entity service action",
  turn_on_lights_switches: "Turn on lights/switches",
  entity: "Entity",
  add_entity: "Add entity",
  remove_entity: "Remove entity",
  entity_light_settings: "Light settings",
  entity_add_property: "Add light property",
  entity_remove_property: "Remove {property}",
  entity_color: "Color",
  entity_color_temp: "Color temperature (K)",
  entity_transition: "Transition (s)",
  entity_color_error: "Choose a color with RGB values from 0 to 255.",
  entity_color_temp_error:
    "Enter a whole color temperature from 1 to 100000 K.",
  entity_brightness: "Brightness (%)",
  entity_brightness_summary: "Brightness {value}%",
  entity_brightness_error:
    "Enter a brightness greater than 0 and up to 100%. Use Turn off for 0%.",
  entity_transition_error: "Enter a transition from 0 to 604800 seconds.",
  turn_off_lights_switches: "Turn off lights/switches",
  control_covers: "Control covers",
  cover_action: "Cover action",
  open_cover: "Open cover",
  close_cover: "Close cover",
  stop_cover: "Stop cover",
  set_cover_position: "Set cover position",
  open_tilt: "Open tilt",
  close_tilt: "Close tilt",
  stop_tilt: "Stop tilt",
  set_tilt_position: "Set tilt position",
  position: "Position (%)",
  tilt_position: "Tilt position (%)",
  cover_entities_error: "Choose cover entities.",
  cover_action_error: "Choose a cover action.",
  cover_position_error: "Choose a whole number from 0 to 100.",
  cover_position_hint:
    "0% is closed; 100% is open. Device support determines which cover actions are available.",
  cover_schedule_hint:
    "Covers run only at scheduled times. Enabling late skips past cover actions.",
  settings: "Settings",
  create_step: "Create step",
  create_your_first_step: "Create your first step",
  unsaved_changes: "Unsaved changes",
  step_unsaved_confirm:
    "This step has unsaved changes. Discard them and continue?",
  keep_editing: "Keep editing",
  discard_changes: "Discard changes",
  edit_step: "Edit step",
  add_related_step: "Add related step",
  step_actions: "Step actions",
  advanced_settings: "Advanced settings",
  step_days_hint: "Choose which days this step should run.",
  run_on: "Run on",
  step_settings_hint: "Apply these settings, then save the step.",
  apply: "Apply",
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
  days_required_error: "Choose at least one day.",
  no_later_than: "No later than",
  only_run_before: "Only run before",
  boundary_source: "Boundary source",
  boundary_clock: "Boundary time",
  latest_at_summary: "but no later than {boundary}",
  only_before_summary: "but only if that is {boundary} or earlier",
  enabled: "Enabled",
  disabled: "Disabled",
  save_step: "Save step",
  save_changes: "Save changes",
  step_name: "Step name",
  optional_title: "Optional title",
  event_details: "Event details",
  loading_schedule: "Loading schedule\u2026",
  schedule_day: "Schedule day",
  previous_day: "Previous day",
  next_day: "Next day",
  today: "Today",
  yesterday: "Yesterday",
  tomorrow: "Tomorrow",
  schedule_empty_hint: "No steps are scheduled for this date.",
  planned_device_states: "Planned actions and device states",
  loading_graph: "Loading graph\u2026",
  preview_now: "Now",
  on_label: "On",
  unknown: "Unknown",
  open: "Open",
  closed: "Closed",
  cover_position_summary: "Position {position}%",
  cover_tilt_summary: "Tilt {position}%",
  preview_covers_hint:
    "Cover strips show planned position and tilt targets. Travel time and positions after stop actions are unknown.",
  preview_devices_empty_hint: "No actions to show on this date.",
  preview_lights_empty_hint:
    "No light or switch actions on this date. Other actions are listed in Event details.",
  preview_graph_error:
    "The Home Assistant graph could not load. Planned actions are available in Event details.",
  back_to_steps: "Back to activity",
  continue: "Continue",
  cancel: "Cancel",
  back: "Back",
  action: "Action",
  timing: "Timing",
  absolute_time: "Time of day",
  relative_to: "Relative to",
  start_time_window: "Start time window",
  at: "at",
  at_a_random_time_between: "at a random time between",
  at_a_random_time_during_the: "at a random time during the",
  and: "and",
  the_next_day: "the next day",
  runs: "Runs",
  step: "step",
  hour: "hour",
  hours: "hours",
  minute: "minute",
  minutes: "minutes",
  second: "second",
  seconds: "seconds",
  at_the_same_time_as: "at the same time as",
  the_start_of: "the start of",
  time_window_randomness_hint: "Add an end of window to introduce randomness",
  time_offset_randomness_hint: "Add an end offset to introduce randomness",
  time_window_fixed_hint: "Start and end are the same, so the time is fixed",
  end_of_window_optional: "End of window (optional)",
  add_end_of_window: "Add end of window",
  offset: "Offset",
  start_offset: "Start offset",
  end_offset: "End offset",
  remove_end_offset: "Remove end offset",
  choose_a_step_or_event: "Choose a step or event",
  window_offsets_prompt:
    "Enter valid offsets to see the active period boundary",
  turn_on: "Turn on",
  turn_off: "Turn off",
  every_day_label: "Every day",
  every_day: "every day",
  on_weekdays: "on weekdays",
  on_weekends: "on weekends",
  on_no_days: "on no days",
  on: "on",
  mondays: "Mondays",
  tuesdays: "Tuesdays",
  wednesdays: "Wednesdays",
  thursdays: "Thursdays",
  fridays: "Fridays",
  saturdays: "Saturdays",
  sundays: "Sundays",
  weekends: "Weekends",
  before: "before",
  after: "after",
  sunrise_label: "Sunrise",
  sunset_label: "Sunset",
  sunrise: "sunrise",
  sunset: "sunset",
  search_entities_or_rooms: "Search entities or rooms",
  selected: "selected",
  managing: "Managing",
  waiting: "Waiting",
  paused: "Paused",
  discard_edits: "Discard edits",
  reload_saved_program: "Reload saved program",
  unsaved_edits: "Unsaved edits",
  loading_controller: "Loading controller\u2026",
  enable: "Enable",
  disable: "Disable",
  entities_label: "Entities",
  targets: "Targets",
  delete: "Delete",
  delete_step_confirm: "Delete step?",
  delete_step: "Delete step",
  used_by: "Used by",
  delete_dependents_hint: "Change those relationships before deleting.",
  delete_step_hint:
    "This step will be deleted and your program saved immediately.",
  delete_step_file_hint:
    "This step will be removed from your draft. Export the YAML to update the managed file.",
  weekdays: "Weekdays",
  previous: "Previous",
  next: "Next",
  date: "Date",
  days: "Days",
  seed: "Seed",
  refresh: "Refresh",
  run_preview: "Run preview",
  export_yaml: "Export YAML",
  changes: "changes",
  yaml_editor_hint:
    "Edit the YAML and save to validate and apply your changes. Invalid code is kept in the editor.",
  download: "Download",
  none: "None",
  mon: "mon",
  tue: "tue",
  wed: "wed",
  thu: "thu",
  fri: "fri",
  sat: "sat",
  sun: "sun",
  service: "Service (domain.service)",
  service_data: "Service data (JSON)",
  draft_invalid_hint:
    "This draft cannot be shown. Discard edits or import a corrected program from Settings.",
  custom_entity_hint:
    "This selection includes a custom entity. Select lights or switches for this step.",
  managed_file_draft_hint:
    "This program is managed by a file. Add changes to your draft, then export them from Settings.",
  submit_newer_edits_hint:
    "Your changes are kept. Submit again to include the latest edits.",
  step_dependents_error:
    "Steps or random events depend on this step. Change their timing first.",
  draft_revision_conflict_hint:
    "The saved program changed. Your draft is preserved; reload the saved program before saving.",
  managed_file_export_hint:
    "Managed file is authoritative. Export draft changes to your file, then reload.",
  managed_file_error: "File error: see Settings or Home Assistant Repairs",
  preview_infeasible_error:
    "Preview contains infeasible dates. Review timeline issues.",
  step_edit_in_progress_hint:
    "Finish or cancel this step to edit other configuration issues.",
  save_newer_edits_hint:
    "Your changes are kept. Save again to include the latest edits.",
  saved_newer_edits_hint:
    "Earlier changes saved. Your newer edits are still open.",
  duration_error:
    "Use a positive duration within seven days, for example 5m or 1h.",
  duration_order_error:
    "Maximum duration must be at least the minimum duration.",
  duration_exceeds_window_error:
    "Minimum duration does not fit inside this active period.",
  window_end_order_error: "Active period end must be after its start.",
  random_changed_error:
    "This random event changed elsewhere. Cancel and reopen it before saving.",
  custom_yaml_required_error: "Enter an action mapping or a list of actions.",
  scene_required_error: "Select a Home Assistant scene.",
  entities_required_error: "Select at least one entity.",
  entity_ids_error: "Choose valid Home Assistant entity IDs.",
  scene_single_error: "Select one Home Assistant scene.",
  light_switch_entities_error:
    "Choose lights and switches, or select a service action.",
  service_error: "Choose a service using domain.service.",
  service_data_error: "Service data must be a JSON object.",
  start_time_required_error: "Choose a start time.",
  end_time_error: "Choose a valid end time or leave it blank.",
  step_reference_error:
    "Choose another step without creating a circular relationship.",
  time_source_required_error: "Choose a step or Home Assistant time source.",
  timing_mode_error: "Choose absolute time or relative to.",
  step_changed_error:
    "This step changed elsewhere. Cancel and reopen it before saving.",
  custom_yaml_validation_error:
    "Validate Custom YAML before adding it to the draft.",
  offset_format_error: "Use h, m or s, for example 30m, 1h, 1h30m or -10m.",
  offset_range_error: "Offsets must be within seven days.",
  offset_order_error: "The end offset must be at least the start offset.",
  time_window_prompt: "Choose valid start and end times",
  step_offsets_prompt: "Enter valid offsets to see when this step runs",
  retry: "Retry",
  occupied: "Occupied",
  yaml: "YAML",
  choose_configuration_file: "Choose configuration file",
  occupied_yaml: "Occupied YAML",
  behavior_revision: "Behavior revision",
  plan_revision: "Plan revision",
  entities: "entities",
  filter_events: "Filter events",
  events: "events",
  activate_scene: "Activate scene",
  repeated_activity_window: "Repeated activity period",
  add_to_draft: "Add to draft",
  planned_time: "Planned time",
  source: "Source",
  off_label: "Off",
};
var sv = {
  preview_event_start: "F\xF6rhandsvisa h\xE4ndelsestart",
  preview_event_end: "F\xF6rhandsvisa h\xE4ndelseslut",
  action_test_dispatched: "Kommandot slutf\xF6rdes.",
  action_test_failed: "Kommandot misslyckades.",
  action_test_uncertain:
    "Kommandot tog f\xF6r l\xE5ng tid och kan fortfarande slutf\xF6ras.",
  action_test_skipped:
    "Hoppades \xF6ver eftersom ett tidigare kommando inte slutf\xF6rdes.",
  close: "St\xE4ng",
  loading: "Laddar\u2026",
  waiting_for_home_assistant:
    "V\xE4ntar p\xE5 att Home Assistant ska starta\u2026",
  service_fields: "Tj\xE4nstef\xE4lt",
  required_field: "Obligatoriskt",
  field_example: "Exempel",
  insert_service_example: "Infoga exempel",
  remote_activity_action: "Fj\xE4rrkontrollsaktivitet",
  remote_command: "Fj\xE4rrkontrollskommando",
  start_activity: "Starta aktivitet",
  remote_activity: "Aktivitet",
  remote_default_activity_hint:
    "L\xE4mna tomt f\xF6r att anv\xE4nda standardaktiviteten eller den senaste aktiviteten.",
  remote_entities_error: "V\xE4lj fj\xE4rrkontrollsentiteter.",
  remote_command_error: "V\xE4lj Starta aktivitet eller Sl\xE5 av.",
  action_remote_activity_summary:
    "starta aktiviteten {activity} p\xE5 {entities}",
  action_remote_default_summary:
    "starta standardaktiviteten eller den senaste aktiviteten p\xE5 {entities}",
  offset_example: "30m eller 1h",
  signed_offset_example: "-30m eller 90m",
  issue_line: "Rad {line}",
  issue_error: "Fel",
  issue_warning: "Varning",
  issue_info: "Information",
  step_dependents_error:
    "Steg eller slumpm\xE4ssiga h\xE4ndelser beror p\xE5 det h\xE4r steget. \xC4ndra deras tider f\xF6rst.",
  managed_file_error:
    "Filfel: se Inst\xE4llningar eller Reparationer i Home Assistant",
  preview_infeasible_error:
    "F\xF6rhandsvisningen inneh\xE5ller datum som inte kan planeras. Kontrollera problemen i tidslinjen.",
  duration_error:
    "Ange en positiv varaktighet inom sju dagar, till exempel 5m eller 1h.",
  duration_order_error:
    "Den l\xE4ngsta varaktigheten m\xE5ste vara minst lika l\xE5ng som den kortaste.",
  duration_exceeds_window_error:
    "Den kortaste varaktigheten ryms inte i den aktiva perioden.",
  window_end_order_error:
    "Den aktiva perioden m\xE5ste sluta efter att den b\xF6rjar.",
  random_changed_error:
    "Den h\xE4r slumpm\xE4ssiga h\xE4ndelsen har \xE4ndrats p\xE5 annat h\xE5ll. Avbryt och \xF6ppna den igen innan du sparar.",
  custom_yaml_required_error:
    "Ange en \xE5tg\xE4rd eller en lista med \xE5tg\xE4rder.",
  scene_required_error: "V\xE4lj en scen i Home Assistant.",
  entities_required_error: "V\xE4lj minst en entitet.",
  entity_ids_error: "V\xE4lj giltiga entitets-ID:n i Home Assistant.",
  scene_single_error: "V\xE4lj en enda scen i Home Assistant.",
  light_switch_entities_error:
    "V\xE4lj lampor och str\xF6mbrytare, eller v\xE4lj en tj\xE4nste\xE5tg\xE4rd.",
  service_error: "V\xE4lj en tj\xE4nst med formatet dom\xE4n.tj\xE4nst.",
  service_data_error: "Tj\xE4nstedata m\xE5ste vara ett JSON-objekt.",
  start_time_required_error: "V\xE4lj en starttid.",
  end_time_error: "V\xE4lj en giltig sluttid eller l\xE4mna f\xE4ltet tomt.",
  step_reference_error:
    "V\xE4lj ett annat steg utan att skapa ett cirkelberoende.",
  time_source_required_error:
    "V\xE4lj ett steg eller en tidsk\xE4lla i Home Assistant.",
  timing_mode_error: "V\xE4lj absolut tid eller relativ tid.",
  step_changed_error:
    "Det h\xE4r steget har \xE4ndrats p\xE5 annat h\xE5ll. Avbryt och \xF6ppna det igen innan du sparar.",
  custom_yaml_validation_error:
    "Validera anpassad YAML innan du l\xE4gger till den i utkastet.",
  offset_format_error:
    "Anv\xE4nd h, m eller s, till exempel 30m, 1h, 1h30m eller -10m.",
  offset_range_error: "F\xF6rskjutningar m\xE5ste ligga inom sju dagar.",
  offset_order_error:
    "Slutets f\xF6rskjutning m\xE5ste vara minst lika stor som startens.",
  retry: "F\xF6rs\xF6k igen",
  events: "h\xE4ndelser",
  planned_time: "Planerad tid",
  source: "K\xE4lla",
  off_label: "Av",
  runtime_subscription_failed_hint:
    "Liveuppdateringar \xE4r inte tillg\xE4ngliga. F\xF6rs\xF6k igen f\xF6r att \xE5terst\xE4lla revisionskontroller och livef\xF6rhandsvisning.",
  stored_program_invalid_hint:
    "Det sparade programmet \xE4r ogiltigt och GUI-redigering \xE4r avst\xE4ngd. Reparera bevarad YAML under Inst\xE4llningar eller kasta uttryckligen det bevarade programmet.",
  discard_preserved_program: "Kasta bevarat program",
  discard_preserved_program_confirm:
    "Kasta det bevarade programmet och b\xF6rja med ett tomt program? Detta kan inte \xE5ngras.",
  run_condition_count_checked: "Kontrollerade",
  run_condition_count_applied: "Till\xE4mpade",
  run_condition_count_already_matching: "Matchar redan",
  run_condition_count_failed: "Misslyckade",
  run_condition_count_skipped: "\xD6verhoppade",
  already_matching: "Matchar redan",
  skipped: "\xD6verhoppad",
  complete: "Klar",
  applying: "Till\xE4mpar",
  run_condition: "K\xF6rvillkor",
  run_condition_enable: "K\xF6r endast n\xE4r en entitet matchar",
  run_condition_entity: "Entitet f\xF6r villkor",
  run_condition_states: "Till\xE5tna tillst\xE5nd (matcha n\xE5got)",
  run_condition_hint:
    "N\xE4r villkoret upph\xF6r stannar Occupied utan att \xE4ndra n\xE5gra entiteter. Hanteringstillst\xE5nd och paus g\xE4ller fortfarande.",
  run_condition_enforce: "Till\xE4mpa f\xF6rv\xE4ntat tillst\xE5nd vid start",
  run_condition_delay: "F\xF6rdr\xF6jning f\xF6re till\xE4mpning",
  run_condition_off_entities: "Extra entiteter att st\xE4nga av",
  run_condition_off_entities_error:
    "V\xE4lj giltiga lamp- eller str\xF6mbrytarentiteter.",
  run_condition_off_entities_warning:
    "Ta bort dessa entiteter fr\xE5n denna lista eller fr\xE5n deras steg och slumpm\xE4ssiga h\xE4ndelser (\xE4ven inaktiverade):",
  off_entity_action_conflict:
    "{entity} finns ocks\xE5 i Extra entiteter att st\xE4nga av. Ta bort den fr\xE5n listan eller denna \xE5tg\xE4rd.",
  off_entity_setting_conflict:
    "{entity} anv\xE4nds ocks\xE5 av ett steg eller en slumpm\xE4ssig h\xE4ndelse (\xE4ven inaktiverade). Ta bort den fr\xE5n listan eller dessa \xE5tg\xE4rder.",
  run_condition_yaml_hint:
    "Spara eller kasta YAML-\xE4ndringar innan du \xE4ndrar k\xF6rvillkoret.",
  run_condition_entity_error: "V\xE4lj en giltig entitet f\xF6r villkoret.",
  run_condition_states_error:
    "V\xE4lj minst ett tillst\xE5nd; unknown och unavailable kan inte aktivera hantering.",
  run_condition_delay_error:
    "Ange en tid fr\xE5n 0s till 1h, till exempel 30s.",
  run_condition_countdown:
    "Till\xE4mpar f\xF6rv\xE4ntade tillst\xE5nd om {seconds} sekunder.",
  staggered_action: "F\xF6rskjuten \xE5tg\xE4rd",
  stagger_timing_summary:
    "Enheterna \xE4ndras successivt under {duration} i slumpm\xE4ssig ordning",
  stagger_hint:
    "Factorio-stil: styr en enhet i taget med j\xE4mna tidsintervall, i slumpm\xE4ssig ordning.",
  time_window: "Tidsf\xF6nster",
  stagger_period_hint: "Standard: 2m. Ange en tid fr\xE5n 1s till 30m.",
  stagger_period_error:
    "Ange ett tidsf\xF6nster fr\xE5n 1s till 30m, till exempel 2m.",
  tick_progress: "Steg {tick} av {count}",
  superseded: "Ersatt",
  period: "Period",
  tick_interval: "Stegintervall",
  custom_yaml: "Egen YAML",
  action_yaml: "\xC5tg\xE4rds-YAML",
  actions: "\xE5tg\xE4rder",
  entity_and_more: "{entity} och {count} till",
  warnings_more: "{count} till...",
  custom_yaml_hint:
    "Ange en \xE5tg\xE4rd eller en ordnad lista med \xE5tg\xE4rder. Anv\xE4nd brightness fr\xE5n 1 till 255. Tider anges i kontrollerna ovan. Ett misslyckat anrop stoppar \xE5terst\xE5ende \xE5tg\xE4rder.",
  custom_yaml_replace_confirm:
    "Ers\xE4tt detta YAML-block med den valda \xE5tg\xE4rden? Individuella inst\xE4llningar eller andra \xE5tg\xE4rder tas bort.",
  custom_yaml_summary: "k\xF6r YAML-\xE5tg\xE4rderna i ordning",
  live_preview: "Livef\xF6rhandsvisning",
  controls_real_devices: "Styr riktiga enheter",
  live_preview_paused_hint:
    "Schemal\xE4ggningen f\xF6rblir pausad tills du v\xE4ljer \xC5teruppta schemal\xE4ggning.",
  live_preview_controls_hint:
    "Schemal\xE4ggningen pausas tills du v\xE4ljer \xC5teruppta schemal\xE4ggning. Varje tryck k\xF6r en h\xE4ndelse direkt, \xE4ven n\xE4r styrningen \xE4r avst\xE4ngd. Konfigurerade k\xF6rvillkor m\xE5ste matcha.",
  live_preview_start_hint:
    "Start f\xF6rbereder sessionen. Enheterna styrs f\xF6rst n\xE4r du trycker p\xE5 N\xE4sta h\xE4ndelse.",
  start_live_preview: "Starta livef\xF6rhandsvisning",
  ready_to_start: "Redo att starta",
  ready_for_next_event: "Redo f\xF6r n\xE4sta h\xE4ndelse",
  next_event: "N\xE4sta h\xE4ndelse",
  running: "K\xF6r\u2026",
  stopping: "Stoppar\u2026",
  stopped: "Stoppad",
  interrupted: "Avbruten",
  stop: "Stoppa",
  day_complete: "Dagen \xE4r klar",
  run_again: "K\xF6r igen",
  resume_scheduling: "\xC5teruppta schemal\xE4ggning",
  refresh_preview: "Uppdatera f\xF6rhandsvisning",
  live_preview_progress: "{done} av {total} h\xE4ndelser",
  simulated_time: "Simulerad tid",
  last_result: "Senaste resultat",
  dispatched_label: "Utf\xF6rd",
  partial_success: "Delvis utf\xF6rd",
  event_failed_or_interrupted: "H\xE4ndelsen misslyckades eller avbr\xF6ts",
  recovering_live_preview: "H\xE4mtar livef\xF6rhandsvisning\u2026",
  live_preview_revision_hint:
    "Sessionen anv\xE4nder en tidigare programversion. Dess \xE5tg\xE4rder \xE4r frysta.",
  live_preview_owner_hint:
    "Bara kontot som startade sessionen kan g\xE5 vidare. Du kan stoppa den.",
  live_preview_controls: "Kontroller f\xF6r livef\xF6rhandsvisning",
  result: "Resultat",
  dispatched: "Utf\xF6rd",
  pending: "P\xE5g\xE5r",
  failed: "Misslyckad",
  unavailable: "Otillg\xE4nglig",
  entity_disabled: "Enhet avst\xE4ngd",
  service_missing: "Tj\xE4nsten saknas",
  uncertain: "Os\xE4kert resultat",
  cancelled: "Avbruten",
  instance: "Instans",
  unloaded: "Inte inl\xE4st",
  managed_file: "Hanterad fil",
  gui_storage: "Lagring i gr\xE4nssnittet",
  shared_devices_with: "Delade enheter med",
  instance_overlap_hint:
    "\xC5tg\xE4rder och avslut kan p\xE5verka varandra mellan instanser.",
  instance_switch_confirm:
    "Den h\xE4r instansen har osparade \xE4ndringar. Kasta dem och byt?",
  view_switch_confirm:
    "Det finns osparade \xE4ndringar. Vill du kasta dem och byta vy?",
  instance_unavailable_hint:
    "Den h\xE4r instansen \xE4r inte tillg\xE4nglig. Kontrollera Inst\xE4llningar \u2192 Enheter och tj\xE4nster och f\xF6rs\xF6k igen.",
  steps_and_time_sources: "Steg och tidsk\xE4llor",
  matching_sources: "matchande tidsk\xE4llor",
  time_sources_no_matches: "Inga matchande steg eller tidsk\xE4llor.",
  activity: "Aktivitet",
  activity_hint:
    "L\xE4gg till schemalagda steg och slumpm\xE4ssiga h\xE4ndelser. Poster f\xF6ljer sina starttider, med beroende poster indragna under sin k\xE4lla.",
  steps: "Steg",
  scheduled_activity: "Schemalagd aktivitet",
  steps_hint:
    "K\xF6r \xE5tg\xE4rder vid best\xE4mda tider, kring soluppg\xE5ng eller solnedg\xE5ng, eller i f\xF6rh\xE5llande till andra steg. V\xE4lj vilka enheter som ska styras och vad de ska g\xF6ra.",
  random: "Slumpm\xE4ssigt",
  random_activity: "Slumpm\xE4ssig aktivitet",
  random_event: "Slumpm\xE4ssig h\xE4ndelse",
  time_range_to: "till {time}",
  random_events: "Slumpm\xE4ssiga h\xE4ndelser",
  random_event_name: "H\xE4ndelsens namn",
  random_event_actions: "\xC5tg\xE4rder f\xF6r slumpm\xE4ssig h\xE4ndelse",
  random_settings_hint:
    "Till\xE4mpa inst\xE4llningarna och spara sedan den slumpm\xE4ssiga h\xE4ndelsen.",
  create_your_first_random_event:
    "Skapa din f\xF6rsta slumpm\xE4ssiga h\xE4ndelse",
  create_random_event: "Skapa slumpm\xE4ssig h\xE4ndelse",
  save_random_event: "Spara slumpm\xE4ssig h\xE4ndelse",
  delete_random_event: "Ta bort slumpm\xE4ssig h\xE4ndelse",
  delete_random_event_confirm: "Ta bort slumpm\xE4ssig h\xE4ndelse?",
  delete_random_event_hint:
    "Detta tar bort den slumpm\xE4ssiga h\xE4ndelsen och alla framtida f\xF6rekomster.",
  random_unsaved_confirm:
    "H\xE4ndelsen har osparade \xE4ndringar. Kasta dem och forts\xE4tta?",
  random_activity_hint:
    "K\xF6r \xE5tg\xE4rder vid slumpm\xE4ssiga tider under en aktiv period. V\xE4lj hur ofta de k\xF6rs och hur l\xE4nge varje tillf\xE4lle varar.",
  random_create_hint:
    "V\xE4lj en aktiv period, en varaktighet och \xE5tg\xE4rder f\xF6r b\xF6rjan och slutet av varje tillf\xE4lle.",
  window_starts: "Den aktiva perioden b\xF6rjar",
  starts: "B\xF6rjar",
  ends: "slutar",
  ends_after_duration: "slutar {duration} efter starten",
  ends_after_duration_range: "slutar {min}\u2013{max} efter starten",
  window_ends: "Den aktiva perioden slutar",
  active_period: "Aktiv period",
  repeated_activity_window: "\xC5terkommande aktivitetsperiod",
  active_period_hint:
    "Slumpm\xE4ssiga h\xE4ndelser sker under den h\xE4r perioden.",
  period_start: "Start",
  period_end: "Slut",
  start_at: "Starta kl.",
  start_between: "Starta mellan",
  end_at: "Sluta kl.",
  end_between: "Sluta mellan",
  earliest_start: "Tidigaste start",
  latest_start: "Senaste start",
  earliest_end: "Tidigaste slut",
  latest_end: "Senaste slut",
  duration: "Varaktighet",
  end_of: "Slutet p\xE5",
  the_end_of: "slutet p\xE5",
  window_duration: "Den aktiva periodens varaktighet",
  minimum_window_duration: "Minsta varaktighet f\xF6r den aktiva perioden",
  maximum_window_duration: "H\xF6gsta varaktighet f\xF6r den aktiva perioden",
  remove_maximum_window_duration: "Ta bort h\xF6gsta varaktighet",
  window_duration_error:
    "V\xE4lj en positiv varaktighet f\xF6r den aktiva perioden inom sju dagar.",
  window_duration_order_error:
    "H\xF6gsta varaktighet f\xF6r den aktiva perioden m\xE5ste vara minst den l\xE4gsta.",
  window_durations_prompt:
    "V\xE4lj giltiga varaktigheter f\xF6r den aktiva perioden.",
  window_duration_summary:
    "Den aktiva perioden slutar {duration} efter att den b\xF6rjar",
  window_duration_range_summary:
    "Den aktiva perioden slutar mellan {min} och {max} efter att den b\xF6rjar",
  random_reference_error:
    "V\xE4lj en annan slumpm\xE4ssig h\xE4ndelse utan att skapa ett cirkul\xE4rt beroende.",
  random_relative_start_hint:
    "Starten f\xF6ljer den valda aktiva periodens sluttid.",
  random_relative_end_hint:
    "V\xE4lj Klockslag eller Varaktighet f\xF6r att \xE4ndra hur den aktiva perioden slutar.",
  random_dependents_error:
    "Andra slumpm\xE4ssiga h\xE4ndelser beror p\xE5 den h\xE4r aktiva perioden. \xC4ndra deras start innan du tar bort den.",
  random_duration_exceeds_window:
    "Inga h\xE4ndelser kan k\xF6ras eftersom minsta varaktighet \xE4r l\xE4ngre \xE4n den aktiva perioden.",
  random_duration_fit_hint:
    "Minska den kortaste varaktigheten eller f\xF6rl\xE4ng den aktiva perioden.",
  random_duration_priority_hint:
    "Varaktighetsgr\xE4nserna har f\xF6retr\xE4de framf\xF6r antalet h\xE4ndelser.",
  window_start: "Den aktiva periodens start",
  window_end: "Den aktiva periodens slut",
  latest_window_start_optional:
    "Senaste start f\xF6r den aktiva perioden (valfritt)",
  latest_window_end_optional:
    "Senaste slut f\xF6r den aktiva perioden (valfritt)",
  randomize_window_start: "Slumpa starttid",
  randomize_window_end: "Slumpa sluttid",
  frequency_and_duration: "Frekvens och varaktighet",
  events_per_active_period: "Antal h\xE4ndelser per aktiv period",
  add_randomness: "L\xE4gg till slumpm\xE4ssighet",
  minimum_events_per_window: "Minsta antal h\xE4ndelser per aktiv period",
  maximum_events_per_window: "H\xF6gsta antal h\xE4ndelser per aktiv period",
  add_maximum_events: "L\xE4gg till h\xF6gsta antal h\xE4ndelser",
  remove_maximum_events: "Ta bort h\xF6gsta antal h\xE4ndelser",
  random_count_order_error:
    "H\xF6gsta antal h\xE4ndelser per aktiv period m\xE5ste vara minst det l\xE4gsta antalet.",
  random_disabled_hint:
    "Den h\xE4r slumpm\xE4ssiga h\xE4ndelsen \xE4r inaktiverad.",
  random_counts_prompt:
    "V\xE4lj giltiga antal h\xE4ndelser f\xF6r att beskriva hur ofta de k\xF6rs.",
  random_count_error: "V\xE4lj ett heltal fr\xE5n 0 till 1000.",
  random_zero_count_hint:
    "Inga h\xE4ndelser k\xF6rs eftersom antalet h\xE4ndelser \xE4r noll.",
  random_dependents_skip_hint:
    "Beroende slumpm\xE4ssiga h\xE4ndelser hoppar ocks\xE5 \xF6ver den h\xE4r aktiva perioden.",
  random_empty_window_hint:
    "En aktiv period kan sakna h\xE4ndelser; beroende slumpm\xE4ssiga h\xE4ndelser hoppar \xF6ver den perioden.",
  random_count_range_summary:
    "Mellan {min} och {max} h\xE4ndelser b\xF6rjar vid slumpm\xE4ssiga tider under varje aktiv period.",
  random_single_event_summary:
    "En h\xE4ndelse b\xF6rjar vid en slumpm\xE4ssig tid under varje aktiv period.",
  random_count_summary:
    "{count} h\xE4ndelser b\xF6rjar vid slumpm\xE4ssiga tider under varje aktiv period.",
  random_durations_prompt:
    "V\xE4lj giltiga varaktigheter f\xF6r att beskriva hur l\xE4nge varje h\xE4ndelse varar.",
  random_duration_fit_prompt:
    "V\xE4lj varaktigheter som ryms inom den aktiva perioden.",
  random_duration_summary: "Varje h\xE4ndelse varar {duration}.",
  random_duration_range_summary:
    "Varje h\xE4ndelse varar mellan {min} och {max}.",
  action_activate_summary: "aktivera {entities}",
  action_service_summary: "k\xF6r {service} f\xF6r {entities}",
  action_turn_on_summary: "sl\xE5 p\xE5 {entities}",
  action_turn_off_summary: "sl\xE5 av {entities}",
  action_open_summary: "\xF6ppna {entities}",
  action_close_summary: "st\xE4ng {entities}",
  action_stop_summary: "stoppa {entities}",
  action_position_summary:
    "st\xE4ll in positionen f\xF6r {entities} till {position}%",
  action_open_tilt_summary: "\xF6ppna lamellerna f\xF6r {entities}",
  action_close_tilt_summary: "st\xE4ng lamellerna f\xF6r {entities}",
  action_stop_tilt_summary: "stoppa lamellerna f\xF6r {entities}",
  action_tilt_position_summary:
    "st\xE4ll in lamellerna f\xF6r {entities} till {position}%",
  random_start_action_summary: "N\xE4r varje h\xE4ndelse b\xF6rjar, {action}.",
  random_end_action_summary: "N\xE4r varje h\xE4ndelse slutar, {action}.",
  random_single_finish_hint:
    "H\xE4ndelsen avslutas innan den aktiva perioden slutar.",
  times_per_window: "g\xE5nger per aktiv period",
  minimum_duration: "Minsta varaktighet",
  maximum_duration: "L\xE4ngsta varaktighet",
  when_event_starts: "N\xE4r h\xE4ndelsen b\xF6rjar",
  when_event_ends: "N\xE4r h\xE4ndelsen slutar",
  random_days_hint:
    "V\xE4lj vilka dagar den slumpm\xE4ssiga h\xE4ndelsen ska k\xF6ras.",
  at_the_start: "Vid b\xF6rjan",
  at_the_end: "Vid slutet",
  start_action: "Start\xE5tg\xE4rd",
  end_action: "Slut\xE5tg\xE4rd",
  start_entities: "Entiteter vid b\xF6rjan",
  end_entities: "Entiteter vid slutet",
  use_the_same_entities: "Anv\xE4nd samma entiteter",
  random_start: "Slumpm\xE4ssig start",
  random_end: "Slumpm\xE4ssigt slut",
  solar_events: "Solh\xE4ndelser",
  home_assistant_times: "Home Assistant-tider",
  calendars: "Kalendrar",
  unavailable_sources: "Otillg\xE4ngliga tidsk\xE4llor",
  search_steps_or_time_sources: "S\xF6k efter steg eller tidsk\xE4llor",
  start: "start",
  end: "slut",
  dawn: "gryning",
  dusk: "skymning",
  noon: "solmiddag",
  midnight: "solmidnatt",
  dawn_label: "Gryning",
  dusk_label: "Skymning",
  solar_noon: "Solmiddag",
  solar_midnight: "Solmidnatt",
  ha_time_source_hint:
    "Anv\xE4nder tiden som Home Assistant rapporterar. Hj\xE4lpare med enbart tid upprepas dagligen; daterade tidsk\xE4llor k\xF6rs bara p\xE5 det rapporterade datumet.",
  preview: "F\xF6rhandsvisning",
  step_type: "Typ av steg",
  activate_home_assistant_scene: "Aktivera Home Assistant-scen",
  entity_service_action: "Tj\xE4nsteanrop f\xF6r entiteter",
  turn_on_lights_switches: "Sl\xE5 p\xE5 lampor/brytare",
  entity: "Entitet",
  add_entity: "L\xE4gg till entitet",
  remove_entity: "Ta bort entitet",
  entity_light_settings: "Ljusinst\xE4llningar",
  entity_add_property: "L\xE4gg till ljusegenskap",
  entity_remove_property: "Ta bort {property}",
  entity_color: "F\xE4rg",
  entity_color_temp: "F\xE4rgtemperatur (K)",
  entity_transition: "\xD6verg\xE5ng (s)",
  entity_color_error:
    "V\xE4lj en f\xE4rg med RGB-v\xE4rden fr\xE5n 0 till 255.",
  entity_color_temp_error:
    "Ange en hel f\xE4rgtemperatur fr\xE5n 1 till 100000 K.",
  entity_brightness: "Ljusstyrka (%)",
  entity_brightness_summary: "Ljusstyrka {value}%",
  entity_brightness_error:
    "Ange en ljusstyrka \xF6ver 0 och h\xF6gst 100 %. V\xE4lj Sl\xE5 av f\xF6r 0 %.",
  entity_transition_error:
    "Ange en \xF6verg\xE5ng fr\xE5n 0 till 604800 sekunder.",
  turn_off_lights_switches: "Sl\xE5 av lampor/brytare",
  control_covers: "Styr gardiner och persienner",
  cover_action: "\xC5tg\xE4rd f\xF6r gardin eller persienn",
  open_cover: "\xD6ppna gardin eller persienn",
  close_cover: "St\xE4ng gardin eller persienn",
  stop_cover: "Stoppa gardin eller persienn",
  set_cover_position: "St\xE4ll in position",
  open_tilt: "\xD6ppna lameller",
  close_tilt: "St\xE4ng lameller",
  stop_tilt: "Stoppa lameller",
  set_tilt_position: "St\xE4ll in lamellernas position",
  position: "Position (%)",
  tilt_position: "Lamellernas position (%)",
  cover_entities_error: "V\xE4lj gardin- eller persiennentiteter.",
  cover_action_error: "V\xE4lj en \xE5tg\xE4rd f\xF6r gardin eller persienn.",
  cover_position_error: "V\xE4lj ett heltal fr\xE5n 0 till 100.",
  cover_position_hint:
    "0% \xE4r st\xE4ngt; 100% \xE4r \xF6ppet. Enhetens st\xF6d avg\xF6r vilka \xE5tg\xE4rder som \xE4r tillg\xE4ngliga.",
  cover_schedule_hint:
    "Gardiner och persienner styrs bara vid schemalagda tider. Vid sen aktivering hoppas tidigare \xE5tg\xE4rder \xF6ver.",
  settings: "Inst\xE4llningar",
  create_step: "Skapa steg",
  create_your_first_step: "Skapa ditt f\xF6rsta steg",
  unsaved_changes: "Osparade \xE4ndringar",
  step_unsaved_confirm:
    "Steget har osparade \xE4ndringar. Kasta dem och forts\xE4tta?",
  keep_editing: "Forts\xE4tt redigera",
  discard_changes: "Kasta \xE4ndringar",
  edit_step: "Redigera steg",
  add_related_step: "L\xE4gg till relaterat steg",
  step_actions: "Steg\xE5tg\xE4rder",
  advanced_settings: "Avancerade inst\xE4llningar",
  step_days_hint: "V\xE4lj vilka dagar steget ska k\xF6ras.",
  run_on: "K\xF6r p\xE5",
  step_settings_hint: "Till\xE4mpa inst\xE4llningarna och spara sedan steget.",
  apply: "Till\xE4mpa",
  monday: "M\xE5ndag",
  tuesday: "Tisdag",
  wednesday: "Onsdag",
  thursday: "Torsdag",
  friday: "Fredag",
  saturday: "L\xF6rdag",
  sunday: "S\xF6ndag",
  days_required_error: "V\xE4lj minst en dag.",
  no_later_than: "Senast",
  only_run_before: "K\xF6r endast f\xF6re",
  boundary_source: "Gr\xE4nsens k\xE4lla",
  boundary_clock: "Gr\xE4nstid",
  latest_at_summary: "men senast {boundary}",
  only_before_summary: "men bara om det \xE4r {boundary} eller tidigare",
  enabled: "Aktiverat",
  disabled: "Inaktiverat",
  save_step: "Spara steg",
  save_changes: "Spara \xE4ndringar",
  step_name: "Stegets namn",
  optional_title: "Valfri titel",
  event_details: "H\xE4ndelsedetaljer",
  loading_schedule: "Laddar schema\u2026",
  schedule_day: "Schemadag",
  previous_day: "F\xF6reg\xE5ende dag",
  next_day: "N\xE4sta dag",
  today: "Idag",
  yesterday: "Ig\xE5r",
  tomorrow: "Imorgon",
  schedule_empty_hint: "Inga steg \xE4r schemalagda detta datum.",
  planned_device_states: "Planerade \xE5tg\xE4rder och enhetstillst\xE5nd",
  loading_graph: "Laddar diagram\u2026",
  preview_now: "Nu",
  on_label: "P\xE5",
  unknown: "Ok\xE4nt",
  open: "\xD6ppet",
  closed: "St\xE4ngt",
  cover_position_summary: "Position {position}%",
  cover_tilt_summary: "Lameller {position}%",
  preview_covers_hint:
    "Gardiner och persienner visar planerade m\xE5l f\xF6r position och lameller. F\xF6rflyttningstid och position efter stopp \xE4r ok\xE4nda.",
  preview_devices_empty_hint: "Inga \xE5tg\xE4rder att visa detta datum.",
  preview_lights_empty_hint:
    "Inga \xE5tg\xE4rder f\xF6r lampor eller brytare detta datum. \xD6vriga \xE5tg\xE4rder visas i H\xE4ndelsedetaljer.",
  preview_graph_error:
    "Home Assistant-diagrammet kunde inte laddas. Planerade \xE5tg\xE4rder finns i H\xE4ndelsedetaljer.",
  back_to_steps: "Tillbaka till aktivitet",
  continue: "Forts\xE4tt",
  cancel: "Avbryt",
  back: "Tillbaka",
  action: "\xC5tg\xE4rd",
  timing: "Tidpunkt",
  absolute_time: "Klockslag",
  relative_to: "Relativt till",
  start_time_window: "Tidsintervallets start",
  at: "kl.",
  at_a_random_time_between: "vid en slumpm\xE4ssig tid mellan",
  at_a_random_time_during_the: "vid en slumpm\xE4ssig tid inom",
  and: "och",
  the_next_day: "n\xE4sta dag",
  runs: "K\xF6rs",
  step: "steg",
  hour: "timme",
  hours: "timmar",
  minute: "minut",
  minutes: "minuter",
  second: "sekund",
  seconds: "sekunder",
  at_the_same_time_as: "samtidigt som",
  the_start_of: "starten av",
  time_window_randomness_hint:
    "L\xE4gg till ett slut p\xE5 tidsintervallet f\xF6r att variera tiden",
  time_offset_randomness_hint:
    "L\xE4gg till en slutf\xF6rskjutning f\xF6r att variera tiden",
  time_window_fixed_hint: "Start och slut \xE4r samma, s\xE5 tiden \xE4r fast",
  end_of_window_optional: "Slut p\xE5 tidsintervall (valfritt)",
  add_end_of_window: "L\xE4gg till slut p\xE5 tidsintervall",
  offset: "F\xF6rskjutning",
  start_offset: "Startf\xF6rskjutning",
  end_offset: "Slutf\xF6rskjutning",
  remove_end_offset: "Ta bort slutf\xF6rskjutning",
  choose_a_step_or_event: "V\xE4lj ett steg eller en h\xE4ndelse",
  window_offsets_prompt:
    "Ange giltiga f\xF6rskjutningar f\xF6r att se den aktiva periodens gr\xE4ns",
  turn_on: "Sl\xE5 p\xE5",
  turn_off: "Sl\xE5 av",
  every_day_label: "Varje dag",
  every_day: "varje dag",
  on_weekdays: "p\xE5 vardagar",
  on_weekends: "p\xE5 helger",
  on_no_days: "inga dagar",
  on: "p\xE5",
  mondays: "m\xE5ndagar",
  tuesdays: "tisdagar",
  wednesdays: "onsdagar",
  thursdays: "torsdagar",
  fridays: "fredagar",
  saturdays: "l\xF6rdagar",
  sundays: "s\xF6ndagar",
  weekends: "Helger",
  before: "f\xF6re",
  after: "efter",
  sunrise_label: "Soluppg\xE5ng",
  sunset_label: "Solnedg\xE5ng",
  sunrise: "soluppg\xE5ng",
  sunset: "solnedg\xE5ng",
  search_entities_or_rooms: "S\xF6k entiteter eller rum",
  selected: "valda",
  managing: "Styr",
  waiting: "V\xE4ntar",
  paused: "Pausad",
  discard_edits: "\xC5terst\xE4ll \xE4ndringar",
  reload_saved_program: "L\xE4s in sparat program",
  unsaved_edits: "Osparade \xE4ndringar",
  loading_controller: "L\xE4ser in styrenhet\u2026",
  enable: "Aktivera",
  disable: "Inaktivera",
  entities_label: "Entiteter",
  targets: "M\xE5l",
  delete: "Radera",
  delete_step_confirm: "Radera steg?",
  delete_step: "Radera steg",
  used_by: "Anv\xE4nds av",
  delete_dependents_hint: "\xC4ndra dessa relationer innan du raderar steget.",
  delete_step_hint: "Steget tas bort och programmet sparas direkt.",
  delete_step_file_hint:
    "Steget tas bort fr\xE5n utkastet. Exportera YAML f\xF6r att uppdatera den hanterade filen.",
  weekdays: "Veckodagar",
  previous: "F\xF6reg\xE5ende",
  next: "N\xE4sta",
  date: "Datum",
  days: "Dagar",
  seed: "Slumpfr\xF6",
  refresh: "Uppdatera",
  run_preview: "F\xF6rhandsvisa",
  export_yaml: "Exportera YAML",
  changes: "\xE4ndringar",
  yaml_editor_hint:
    "Redigera YAML och spara f\xF6r att validera och till\xE4mpa dina \xE4ndringar. Ogiltig kod beh\xE5lls i redigeraren.",
  download: "Ladda ner",
  none: "Inga",
  mon: "m\xE5n",
  tue: "tis",
  wed: "ons",
  thu: "tor",
  fri: "fre",
  sat: "l\xF6r",
  sun: "s\xF6n",
};
function translator(language) {
  const localized = language?.startsWith("sv") ? sv : void 0;
  return (key2) => {
    if (!Object.hasOwn(en, key2)) {
      return key2;
    }
    const translationKey = key2;
    return localized?.[translationKey] ?? en[translationKey];
  };
}

// custom_components/occupied/frontend/src/lib/models/model.ts
var copy = (value) => structuredClone(value);
var days = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
function set(object, path, value) {
  let parent = object;
  for (const [i, key2] of path.slice(0, -1).entries()) {
    parent = parent[key2] ??= isNumber(path[i + 1]) ? [] : {};
  }
  const last = path.at(-1);
  if (last === void 0) {
    throw new Error("Cannot set an empty path");
  }
  if (value === void 0) {
    delete parent[last];
  } else {
    parent[last] = value;
  }
}
function identifier(program, name, collection = "steps") {
  let base = name
    .toLowerCase()
    .normalize("NFKD")
    .replaceAll(/[^a-z0-9]+/g, "_")
    .replaceAll(/^_+|_+$/g, "");
  if (!/^[a-z]/.test(base)) {
    base = "item_" + base;
  }
  base ||= "item";
  const used = new Set(Object.keys(program[collection] || {}));
  let id = base,
    n = 2;
  while (used.has(id)) {
    id = `${base}_${n++}`;
  }
  return id;
}
function references(program, id) {
  const result = Object.entries(program.steps || {})
    .filter(([, step]) => step.timing.relative_to?.step === id)
    .map(([key2]) => ["steps", key2, "timing", "relative_to", "step"]);
  for (const [key2, event2] of Object.entries(program.random || {})) {
    for (const edge of ["start", "end"]) {
      if (event2[edge].relative_to?.step === id) {
        result.push(["random", key2, edge, "relative_to", "step"]);
      }
    }
  }
  return result;
}
function removeStep(program, path) {
  const id = String(path[1]);
  if (references(program, id).length > 0) {
    throw new Error("step_dependents_error");
  }
  delete program.steps?.[id];
}
function parentSteps(program, child2) {
  const blocked = /* @__PURE__ */ new Set([child2]);
  let changed = true;
  while (changed) {
    changed = false;
    for (const [id, step] of Object.entries(program.steps || {})) {
      if (
        !(
          step.timing.relative_to?.step &&
          blocked.has(step.timing.relative_to.step)
        ) ||
        blocked.has(id)
      ) {
        continue;
      }
      blocked.add(id);
      changed = true;
    }
  }
  return Object.entries(program.steps || {})
    .filter(([id]) => !blocked.has(id))
    .map(([id, step]) => ({ ...step, id, name: step.name || id }));
}
function parentRandomEvents(program, child2) {
  const blocked = /* @__PURE__ */ new Set([child2]);
  let changed = true;
  while (changed) {
    changed = false;
    for (const [id, event2] of Object.entries(program.random || {})) {
      const parent = event2.start.relative_to?.random;
      if (!(parent && blocked.has(parent)) || blocked.has(id)) {
        continue;
      }
      blocked.add(id);
      changed = true;
    }
  }
  return Object.entries(program.random || {})
    .filter(([id]) => !blocked.has(id))
    .map(([id, event2]) => ({ ...event2, id }));
}
function randomReferences(program, id) {
  return Object.entries(program.random || {})
    .filter(([, event2]) => event2.start.relative_to?.random === id)
    .map(([key2]) => ["random", key2, "start", "relative_to", "random"]);
}

// custom_components/occupied/frontend/src/lib/utils/util.ts
function errorMessage(cause) {
  if (cause instanceof Error) {
    return cause.message;
  }
  return String(
    isObject(cause) && cause !== null && "message" in cause
      ? cause.message
      : cause,
  );
}
function isValueChangedEvent(event2) {
  return (
    "detail" in event2 &&
    isObject(event2.detail) &&
    event2.detail !== null &&
    "value" in event2.detail
  );
}
function required(value) {
  if (value === null || value === void 0) {
    throw new Error("Required editor element or value is missing");
  }
  return value;
}
function download(name, text2, type = "application/json") {
  const url = URL.createObjectURL(new Blob([text2], { type })),
    link2 = document.createElement("a");
  link2.href = url;
  link2.download = name;
  link2.click();
  setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
function entityName(catalog, id) {
  return catalog.entities.find((entity) => entity.entity_id === id)?.name || id;
}
function entitySummary(catalog, entities, t = translator()) {
  if (entities.length < 5) {
    return entities.map((id) => entityName(catalog, id)).join(", ");
  }
  const first = entityName(catalog, entities[0]);
  return t("entity_and_more")
    .replace("{entity}", () => first)
    .replace("{count}", () => String(entities.length - 1));
}
function minutes(value) {
  if (value === "0") {
    return 0;
  }
  if (isNumber(value)) {
    return value / 60;
  }
  const text2 = value || "0s";
  if (
    !/^[+-]?(?:\d+(?:\.\d+)?h)?(?:\d+(?:\.\d+)?m)?(?:\d+(?:\.\d+)?s)?$/.test(
      text2,
    ) ||
    ["", "+", "-"].includes(text2)
  ) {
    return NaN;
  }
  const total = [...text2.matchAll(/(\d+(?:\.\d+)?)([hms])/g)].reduce(
    (n, [, amount, unit]) =>
      n + Number(amount) * required(lookup({ h: 60, m: 1, s: 1 / 60 }, unit)),
    0,
  );
  return text2.startsWith("-") ? -total : total;
}
function durationSeconds(value) {
  return !value || value === "0" ? NaN : minutes(value) * 60;
}
function durationLabel(value, t = translator()) {
  let remaining = Math.round(Math.abs(value) * 1e6) / 1e6;
  const hours = Math.floor(remaining / 3600);
  remaining -= hours * 3600;
  const mins = Math.floor(remaining / 60);
  const seconds = Math.round((remaining - mins * 60) * 1e6) / 1e6;
  return [
    [hours, "hour", "hours"],
    [mins, "minute", "minutes"],
    [seconds, "second", "seconds"],
  ]
    .flatMap(([amount, singular, plural]) =>
      amount > 0 ? `${amount} ${t(amount === 1 ? singular : plural)}` : [],
    )
    .join(" ");
}
function timingForm(timing = {}) {
  const clock = timing.absolute_time,
    source2 = timing.relative_to;
  let anchor = "";
  if (source2?.step) {
    anchor = `step:${source2.step}`;
  } else if (source2?.random) {
    anchor = `random:${source2.random}`;
  } else if (source2?.sun) {
    anchor = `sun:${source2.sun}`;
  } else if (source2?.entity) {
    const attribute = source2.attribute ? `:${source2.attribute}` : "";
    anchor = `entity:${source2.entity}${attribute}`;
  }
  let mode = source2 ? "relative" : "absolute";
  if (timing.duration) {
    mode = "duration";
  }
  return {
    mode,
    start: clock?.start || "18:00",
    end: clock?.end || "",
    anchor,
    startOffset: source2?.start_offset || "0s",
    endOffset: source2?.end_offset || "",
    ...(timing.duration && {
      minDuration: timing.duration.min,
      maxDuration: timing.duration.max || timing.duration.min,
    }),
    ...(timing.latest_at && { latestAt: timingForm(timing.latest_at) }),
    ...(timing.only_before && { onlyBefore: timingForm(timing.only_before) }),
  };
}
function offsetErrors(time) {
  const errors = {},
    low = minutes(time.startOffset);
  const formatError = "offset_format_error";
  if (!time.startOffset || !Number.isFinite(low)) {
    errors.startOffset = formatError;
  } else if (Math.abs(low) > 10080) {
    errors.startOffset = "offset_range_error";
  }
  if (time.endOffset) {
    const high = minutes(time.endOffset);
    if (!Number.isFinite(high)) {
      errors.endOffset = formatError;
    } else if (Math.abs(high) > 10080) {
      errors.endOffset = "offset_range_error";
    } else if (Number.isFinite(low) && high < low) {
      errors.endOffset = "offset_order_error";
    }
  }
  return errors;
}
function scheduleDaysLabel(selected, t = translator()) {
  if (!selected || days.every((day) => selected.includes(day))) {
    return "";
  }
  if (selected.length === 0) {
    return t("on_no_days");
  }
  if (
    selected.length === 5 &&
    days.slice(0, 5).every((day) => selected.includes(day))
  ) {
    return t("weekdays");
  }
  return selected.length === 2 &&
    days.slice(5).every((day) => selected.includes(day))
    ? t("weekends")
    : days
        .filter((day) => selected.includes(day))
        .map((day) => t(day))
        .join(" ");
}
function scheduleDaySuffix(selected, t) {
  if (!selected) {
    return "";
  }
  if (selected.length === 0) {
    return ` ${t("on_no_days")}`;
  }
  if (days.every((day) => selected.includes(day))) {
    return "";
  }
  if (
    selected.length === 5 &&
    days.slice(0, 5).every((day) => selected.includes(day))
  ) {
    return ` ${t("on_weekdays")}`;
  }
  if (
    selected.length === 2 &&
    days.slice(5).every((day) => selected.includes(day))
  ) {
    return ` ${t("on_weekends")}`;
  }
  const weekdayNames = {
    mon: "mondays",
    tue: "tuesdays",
    wed: "wednesdays",
    thu: "thursdays",
    fri: "fridays",
    sat: "saturdays",
    sun: "sundays",
  };
  const dayNames = selected.map((day) => t(lookup(weekdayNames, day) || day));
  const lastDay = required(dayNames.pop());
  const dayList =
    dayNames.length > 0
      ? `${dayNames.join(", ")}${dayNames.length > 1 ? "," : ""} ${t("and")} ${lastDay}`
      : lastDay;
  return ` ${t("on")} ${dayList}`;
}
function timingSummary(
  entry,
  entries,
  { t = translator(), sources = [], locale } = {},
) {
  if (!entry.timing) {
    return `${t("repeated_activity_window")}${scheduleDaySuffix(entry.days, t)}`;
  }
  return timingExplanation(timingForm(entry.timing), {
    entries,
    t,
    sources,
    includeHints: false,
    locale,
    days: entry.days,
  });
}
function clockSeconds(value) {
  return value && /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(value)
    ? value
        .split(":")
        .reduce(
          (sum, part, index2) => sum + Number(part) * [3600, 60, 1][index2],
          0,
        )
    : NaN;
}
function timingExplanation(
  input,
  { entries = [], t = translator(), sources = [], ...options } = {},
) {
  const modified = input.latestAt || input.onlyBefore;
  const start = clockSeconds(input.start);
  const fixedClock =
    input.mode === "absolute" &&
    Number.isFinite(start) &&
    (!input.end || clockSeconds(input.end) === start);
  let explanation = baseTimingExplanation(input, {
    entries,
    t,
    sources,
    ...options,
    ...(modified && { includeHints: false }),
  });
  for (const key2 of ["latestAt", "onlyBefore"]) {
    const boundary2 = input[key2];
    if (
      !boundary2 ||
      (fixedClock &&
        boundary2.mode === "absolute" &&
        clockSeconds(boundary2.start) === start)
    ) {
      continue;
    }
    let label2 = formatClock(boundary2.start, options.locale);
    if (boundary2.mode === "relative") {
      label2 =
        durationSeconds(String(boundary2.startOffset)) === 0
          ? t(boundary2.anchor.slice(4))
          : baseTimingExplanation(boundary2, {
              entries: [],
              t,
              sources: [],
              includeHints: false,
            }).slice(t("runs").length + 1);
    }
    explanation += `, ${t(
      key2 === "latestAt" ? "latest_at_summary" : "only_before_summary",
    ).replace("{boundary}", () => label2)}`;
  }
  if (modified && options.includeHints !== false) {
    explanation += ".";
  }
  return explanation;
}
function baseTimingExplanation(
  input,
  {
    entries = [],
    t = translator(),
    sources = [],
    includeHints = true,
    subject = "runs",
    locale,
    days: selectedDays,
  } = {},
) {
  const runs = `${t(subject)}${scheduleDaySuffix(selectedDays, t)}`;
  const time = {
    start: "",
    end: "",
    anchor: "",
    startOffset: "0s",
    endOffset: "",
    ...input,
  };
  if (time.mode === "duration") {
    const minimum = durationSeconds(time.minDuration || "");
    const maximum = durationSeconds(time.maxDuration || time.minDuration || "");
    if (
      !Number.isFinite(minimum) ||
      !Number.isFinite(maximum) ||
      minimum <= 0 ||
      maximum < minimum ||
      maximum > 604800
    ) {
      return t("window_durations_prompt");
    }
    const fixedLabel =
      subject === "ends" ? "ends_after_duration" : "window_duration_summary";
    const rangeLabel =
      subject === "ends"
        ? "ends_after_duration_range"
        : "window_duration_range_summary";
    return t(minimum === maximum ? fixedLabel : rangeLabel)
      .replace("{duration}", () => durationLabel(minimum, t))
      .replace("{min}", () => durationLabel(minimum, t))
      .replace("{max}", () => durationLabel(maximum, t));
  }
  if (time.mode === "absolute") {
    const display = (value) => formatClock(value, locale);
    if (
      !Number.isFinite(clockSeconds(time.start)) ||
      (time.end && !Number.isFinite(clockSeconds(time.end)))
    ) {
      return t("time_window_prompt");
    }
    const fixedTime = `${runs} ${t("at")} ${display(time.start)}`;
    if (!time.end) {
      return `${fixedTime}${includeHints ? `. ${t("time_window_randomness_hint")}` : ""}`;
    }
    if (clockSeconds(time.end) === clockSeconds(time.start)) {
      return `${fixedTime}${includeHints ? `. ${t("time_window_fixed_hint")}` : ""}`;
    }
    return `${runs} ${t("at_a_random_time_between")} ${display(time.start)} ${t("and")} ${display(time.end)}`;
  }
  if (Object.keys(offsetErrors(time)).length > 0) {
    return t(
      subject === "runs" ? "step_offsets_prompt" : "window_offsets_prompt",
    );
  }
  if (!time.anchor) {
    return t("choose_a_step_or_event");
  }
  const step = time.anchor.startsWith("step:");
  let name;
  if (time.anchor.startsWith("random:")) {
    name = `${t("the_end_of")} ${entries.find((entry) => entry.id === time.anchor)?.name || time.anchor.slice(7)}`;
  } else if (step) {
    name =
      entries.find((entry) => entry.id === time.anchor.slice(5))?.name ||
      time.anchor.slice(5);
  } else if (time.anchor.startsWith("sun:")) {
    name = t(time.anchor.slice(4));
  } else {
    name =
      sources.find((source2) => source2.value === time.anchor)?.name ||
      time.anchor
        .slice(7)
        .replace(
          /:(start_time|end_time)$/,
          (_, attribute) =>
            ` \xB7 ${t(attribute === "start_time" ? "start" : "end")}`,
        );
  }
  const low = minutes(time.startOffset),
    high = time.endOffset ? minutes(time.endOffset) : low;
  const duration = (offset) => durationLabel(Math.abs(offset) * 60, t);
  const offsetLabel = (offset) =>
    `${duration(offset)} ${t(offset < 0 ? "before" : "after")}`;
  if (low === high) {
    const fixedTime =
      low === 0
        ? `${runs} ${t("at_the_same_time_as")} ${name}`
        : `${runs} ${offsetLabel(low)} ${name}`;
    return `${fixedTime}${includeHints && !time.endOffset ? `. ${t("time_offset_randomness_hint")}` : ""}`;
  }
  if (low === 0 || high === 0) {
    return `${runs} ${t("at_a_random_time_during_the")} ${offsetLabel(low === 0 ? high : low)} ${name}`;
  }
  const firstBound =
    Math.sign(low) === Math.sign(high) ? duration(low) : offsetLabel(low);
  return `${runs} ${t("at_a_random_time_between")} ${firstBound} ${t("and")} ${offsetLabel(high)} ${name}`;
}

// custom_components/occupied/frontend/src/lib/models/run-condition.ts
function runConditionForm(config) {
  return {
    enabled: !!config,
    entityId: config?.entity_id || "",
    states: config ? [config.state].flat() : [],
    enforceState: config?.enforce_state_on_start ?? false,
    startDelay: config?.start_delay ?? "30s",
    offEntities: [...(config?.off_entities ?? [])],
  };
}
function runConditionErrors(form, program) {
  if (!form.enabled) {
    return {};
  }
  const errors = {};
  if (!/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/.test(form.entityId)) {
    errors.entityId = "run_condition_entity_error";
  }
  if (
    form.states.length === 0 ||
    form.states.some(
      (state2) => !state2.trim() || ["unknown", "unavailable"].includes(state2),
    )
  ) {
    errors.states = "run_condition_states_error";
  }
  if (
    form.offEntities.some(
      (entity) => !/^(light|switch)\.[a-z0-9_]+$/.test(entity),
    )
  ) {
    errors.offEntities = "run_condition_off_entities_error";
  } else if (
    program &&
    managedOffEntities(program, form.offEntities).length > 0
  ) {
    errors.offEntities = "run_condition_off_entities_warning";
  }
  const delay = durationSeconds(form.startDelay);
  if (!Number.isFinite(delay) || delay < 0 || delay > 3600) {
    errors.startDelay = "run_condition_delay_error";
  }
  return errors;
}
function runConditionValue(form) {
  if (!form.enabled) {
    return;
  }
  return {
    entity_id: form.entityId,
    state: [...new Set(form.states)],
    enforce_state_on_start: form.enforceState,
    start_delay: form.startDelay,
    ...(form.offEntities.length > 0 && {
      off_entities: [...new Set(form.offEntities)],
    }),
  };
}
function runConditionStateOptions(entity, states, current) {
  return [
    .../* @__PURE__ */ new Set([
      ...(entity.startsWith("alarm_control_panel.")
        ? [
            "armed_away",
            "armed_night",
            "armed_home",
            "armed_vacation",
            "armed_custom_bypass",
            "disarmed",
            "arming",
            "pending",
            "triggered",
          ]
        : []),
      ...states,
      ...(current && !["unknown", "unavailable"].includes(current)
        ? [current]
        : []),
    ]),
  ];
}
function managedOffEntities(program, entities) {
  const managed2 = /* @__PURE__ */ new Set();
  const visit = (action2) => {
    const targets = action2.entities ?? [];
    for (const entity of Array.isArray(targets)
      ? targets
      : Object.keys(targets)) {
      managed2.add(entity);
    }
    for (const child2 of action2.actions ?? []) {
      visit(child2);
    }
  };
  for (const step of Object.values(program.steps ?? {})) {
    visit(step);
  }
  for (const event2 of Object.values(program.random ?? {})) {
    visit(event2.on);
    visit(event2.off);
  }
  const overlaps = /* @__PURE__ */ new Set();
  for (const entity of entities) {
    if (managed2.has(entity)) {
      overlaps.add(entity);
    }
  }
  return [...overlaps];
}
function actionFormTargets(form) {
  return form.kind === "custom"
    ? {
        actions:
          form.customAccepted === form.customYaml ? form.customActions : [],
      }
    : { entities: form.entities };
}
function offEntityConflictIssues(program, t) {
  const extras = program.run_condition?.off_entities ?? [];
  const indices = new Map(extras.map((entity, index2) => [entity, index2]));
  const conflicts = /* @__PURE__ */ new Set();
  const issues = [];
  const add = (entity, path, key2) => {
    issues.push({
      code: "off_entity_conflict",
      severity: "error",
      model_path: path,
      details: { entity_id: entity },
      message: t(key2).replace("{entity}", () => entity),
    });
  };
  const visit = (action2, path) => {
    const targets = action2.entities ?? [];
    const entities = Array.isArray(targets) ? targets : Object.keys(targets);
    for (const [index2, entity] of entities.entries()) {
      if (!indices.has(entity)) {
        continue;
      }
      conflicts.add(entity);
      add(
        entity,
        [...path, "entities", Array.isArray(targets) ? index2 : entity],
        "off_entity_action_conflict",
      );
    }
    for (const [index2, child2] of (action2.actions ?? []).entries()) {
      visit(child2, [...path, "actions", index2]);
    }
  };
  for (const [id, step] of Object.entries(program.steps ?? {})) {
    visit(step, ["steps", id]);
  }
  for (const [id, event2] of Object.entries(program.random ?? {})) {
    for (const phase of ["on", "off"]) {
      visit(event2[phase], ["random", id, phase]);
    }
  }
  for (const entity of conflicts) {
    add(
      entity,
      ["run_condition", "off_entities", required(indices.get(entity))],
      "off_entity_setting_conflict",
    );
  }
  return issues;
}

// custom_components/occupied/frontend/src/app.css
var app_default = `/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */
@layer properties {
  @supports (((-webkit-hyphens: none)) and (not (margin-trim: block))) or ((-moz-orient: inline) and (not (color: rgb(from red r g b)))) {
    *, :before, :after, ::backdrop {
      --tw-rotate-x: initial;
      --tw-rotate-y: initial;
      --tw-rotate-z: initial;
      --tw-skew-x: initial;
      --tw-skew-y: initial;
      --tw-border-style: solid;
      --tw-gradient-position: initial;
      --tw-gradient-from: #0000;
      --tw-gradient-via: #0000;
      --tw-gradient-to: #0000;
      --tw-gradient-stops: initial;
      --tw-gradient-via-stops: initial;
      --tw-gradient-from-position: 0%;
      --tw-gradient-via-position: 50%;
      --tw-gradient-to-position: 100%;
      --tw-leading: initial;
      --tw-font-weight: initial;
      --tw-shadow: 0 0 #0000;
      --tw-shadow-color: initial;
      --tw-shadow-alpha: 100%;
      --tw-inset-shadow: 0 0 #0000;
      --tw-inset-shadow-color: initial;
      --tw-inset-shadow-alpha: 100%;
      --tw-ring-color: initial;
      --tw-ring-shadow: 0 0 #0000;
      --tw-inset-ring-color: initial;
      --tw-inset-ring-shadow: 0 0 #0000;
      --tw-ring-inset: initial;
      --tw-ring-offset-width: 0px;
      --tw-ring-offset-color: #fff;
      --tw-ring-offset-shadow: 0 0 #0000;
      --tw-outline-style: solid;
      --tw-blur: initial;
      --tw-brightness: initial;
      --tw-contrast: initial;
      --tw-grayscale: initial;
      --tw-hue-rotate: initial;
      --tw-invert: initial;
      --tw-opacity: initial;
      --tw-saturate: initial;
      --tw-sepia: initial;
      --tw-drop-shadow: initial;
      --tw-drop-shadow-color: initial;
      --tw-drop-shadow-alpha: 100%;
      --tw-drop-shadow-size: initial;
      --fade-left-n: 0;
      --fade-right-n: 0;
    }
  }
}

@layer theme {
  :root, :host {
    --font-sans: var(--ha-font-family-body, Roboto,
    "Noto Sans",
    ui-sans-serif,
    system-ui,
    sans-serif);
    --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono",
      "Courier New", monospace;
    --color-red-400: oklch(70.4% .191 22.216);
    --color-red-500: oklch(63.7% .237 25.331);
    --color-red-600: oklch(57.7% .245 27.325);
    --color-red-700: oklch(50.5% .213 27.518);
    --color-orange-100: oklch(95.4% .038 75.164);
    --color-orange-200: oklch(90.1% .076 70.697);
    --color-orange-400: oklch(75% .183 55.934);
    --color-orange-800: oklch(47% .157 37.304);
    --color-orange-900: oklch(40.8% .123 38.172);
    --color-yellow-100: oklch(97.3% .071 103.193);
    --color-emerald-200: oklch(90.5% .093 164.15);
    --color-emerald-400: oklch(76.5% .177 163.223);
    --color-emerald-600: oklch(59.6% .145 163.225);
    --color-emerald-700: oklch(50.8% .118 165.612);
    --color-emerald-800: oklch(43.2% .095 166.913);
    --color-teal-100: oklch(95.3% .051 180.801);
    --color-teal-200: oklch(91% .096 180.426);
    --color-teal-700: oklch(51.1% .096 186.391);
    --color-teal-800: oklch(43.7% .078 188.216);
    --color-teal-900: oklch(38.6% .063 188.416);
    --color-blue-400: oklch(70.7% .165 254.624);
    --color-blue-500: oklch(62.3% .214 259.815);
    --color-blue-600: oklch(54.6% .245 262.881);
    --color-blue-700: oklch(48.8% .243 264.376);
    --color-blue-800: oklch(42.4% .199 265.638);
    --color-purple-600: oklch(55.8% .288 302.321);
    --color-purple-700: oklch(49.6% .265 301.924);
    --color-neutral-50: oklch(98.5% 0 none);
    --color-neutral-100: oklch(97% 0 none);
    --color-neutral-200: oklch(92.2% 0 none);
    --color-neutral-300: oklch(87% 0 none);
    --color-neutral-400: oklch(70.8% 0 none);
    --color-neutral-500: oklch(55.6% 0 none);
    --color-neutral-600: oklch(43.9% 0 none);
    --color-neutral-700: oklch(37.1% 0 none);
    --color-neutral-800: oklch(26.9% 0 none);
    --color-neutral-900: oklch(20.5% 0 none);
    --color-neutral-950: oklch(14.5% 0 none);
    --color-black: #000;
    --color-white: #fff;
    --spacing: .25rem;
    --text-xs: 12px;
    --text-xs--line-height: calc(1 / .75);
    --text-sm: 13px;
    --text-sm--line-height: calc(1.25 / .875);
    --text-base: 14px;
    --text-base--line-height: 1.5;
    --text-lg: 16px;
    --text-lg--line-height: 1.5;
    --text-xl: 1.25rem;
    --text-xl--line-height: calc(1.75 / 1.25);
    --text-2xl: 1.5rem;
    --text-2xl--line-height: calc(2 / 1.5);
    --text-3xl: 1.875rem;
    --text-3xl--line-height: calc(2.25 / 1.875);
    --font-weight-medium: 500;
    --font-weight-semibold: 600;
    --leading-snug: 1.375;
    --leading-normal: 1.5;
    --radius-sm: .25rem;
    --radius-md: .375rem;
    --radius-lg: .5rem;
    --radius-xl: .75rem;
    --default-transition-duration: .15s;
    --default-transition-timing-function: cubic-bezier(.4, 0, .2, 1);
    --default-font-family: var(--ha-font-family-body, Roboto,
    "Noto Sans",
    ui-sans-serif,
    system-ui,
    sans-serif);
    --default-mono-font-family: var(--font-mono);
    --text-color-kumo-default: light-dark(var(--color-neutral-900, oklch(21% .006 285.885)), var(--color-neutral-100, oklch(97% 0 0)));
    --text-color-kumo-strong: light-dark(var(--color-neutral-950, oklch(14.5% 0 0)), var(--color-neutral-50, oklch(98.5% 0 0)));
    --text-color-kumo-subtle: light-dark(var(--color-neutral-500, oklch(55.6% 0 0)), var(--color-neutral-400, oklch(70.8% 0 0)));
    --text-color-kumo-brand: #f6821f;
    --text-color-kumo-link: light-dark(var(--color-blue-800, oklch(42.4% .199 265.638)), var(--color-blue-400, oklch(70.7% .165 254.624)));
    --text-color-kumo-info: light-dark(var(--color-blue-800, oklch(42.4% .199 265.638)), var(--color-blue-400, oklch(70.7% .165 254.624)));
    --text-color-kumo-success: light-dark(var(--color-emerald-800, oklch(43.2% .095 166.913)), var(--color-emerald-200, oklch(90.5% .093 164.15)));
    --text-color-kumo-danger: light-dark(var(--color-red-700, oklch(50.5% .213 27.518)), var(--color-red-400, oklch(70.4% .191 22.216)));
    --text-color-kumo-warning: light-dark(oklch(59.7% .144 57.5), var(--color-orange-400, oklch(75% .183 55.934)));
    --text-color-kumo-badge-teal-subtle: light-dark(var(--color-teal-800, oklch(43.7% .078 188.216)), var(--color-teal-200, oklch(91% .096 180.426)));
    --text-color-kumo-badge-neutral-subtle: light-dark(var(--color-neutral-800, oklch(26.9% 0 0)), var(--color-neutral-200, oklch(92.2% 0 0)));
    --text-color-kumo-badge-inverted: light-dark(var(--color-white, #fff), var(--color-black, #000));
    --color-kumo-canvas: light-dark(var(--color-kumo-neutral-25, oklch(98.75% 0 0)), var(--color-kumo-neutral-1000, oklch(10% 0 0)));
    --color-kumo-elevated: light-dark(var(--color-kumo-neutral-75, oklch(98% 0 0)), var(--color-kumo-neutral-975, oklch(12% 0 0)));
    --color-kumo-recessed: light-dark(var(--color-kumo-neutral-125, oklch(96% 0 0)), var(--color-kumo-neutral-950, oklch(15% 0 0)));
    --color-kumo-base: light-dark(var(--color-white, #fff), var(--color-kumo-neutral-925, oklch(17% 0 0)));
    --color-kumo-tint: light-dark(var(--color-neutral-100, oklch(97% 0 0)), var(--color-kumo-neutral-800, oklch(26.9% 0 0)));
    --color-kumo-contrast: light-dark(var(--color-kumo-neutral-975, oklch(8.5% 0 0)), var(--color-kumo-neutral-25, oklch(98.5% 0 0)));
    --color-kumo-overlay: light-dark(var(--color-kumo-neutral-50, oklch(97.5% 0 0)), var(--color-neutral-800, oklch(26.9% 0 0)));
    --color-kumo-control: light-dark(var(--color-white, #fff), var(--color-neutral-900, oklch(21% .006 285.885)));
    --color-kumo-interact: light-dark(var(--color-neutral-300, oklch(87% 0 0)), var(--color-neutral-700, oklch(37.1% 0 0)));
    --color-kumo-fill: light-dark(var(--color-neutral-200, oklch(92.2% 0 0)), var(--color-neutral-800, oklch(26.9% 0 0)));
    --color-kumo-brand: light-dark(oklch(57.72% .2324 260), oklch(51.948% .2324 260));
    --color-kumo-brand-hover: light-dark(var(--color-blue-700, oklch(48.8% .243 264.376)), var(--color-blue-700, oklch(48.8% .243 264.376)));
    --color-kumo-line: light-dark(oklch(14.5% 0 0 / .1), var(--color-kumo-neutral-750, oklch(32% 0 0)));
    --color-kumo-hairline: light-dark(var(--color-kumo-neutral-150, oklch(93.5% 0 0)), var(--color-neutral-800, oklch(26.9% 0 0)));
    --color-kumo-focus: light-dark(var(--color-kumo-neutral-950, oklch(15% 0 0)), var(--color-kumo-neutral-150, oklch(93.5% 0 0)));
    --color-kumo-info-tint: light-dark(oklch(93.2% .032 255.6 / .45), oklch(38% .145 265.5 / .22));
    --color-kumo-info: light-dark(var(--color-blue-500, oklch(68.5% .169 237.323)), var(--color-blue-500, oklch(68.5% .169 237.323)));
    --color-kumo-warning-tint: light-dark(oklch(93.1% .107 94.6 / .2), oklch(35.3% .079 65 / .37));
    --color-kumo-warning: light-dark(oklch(73.9% .177 58.2), oklch(64.5% .168 50));
    --color-kumo-danger-tint: light-dark(oklch(93.6% .032 17.7 / .42), oklch(42.9% .176 28.7 / .17));
    --color-kumo-danger: light-dark(var(--color-red-500, oklch(63.7% .237 25.331)), var(--color-red-600, oklch(57.7% .245 27.325)));
    --color-kumo-success-tint: light-dark(oklch(96.2% .043 156.7 / .57), oklch(39.3% .096 152.3 / .2));
    --color-kumo-success: light-dark(var(--color-emerald-600, oklch(59.6% .145 163.225)), var(--color-emerald-400, oklch(76.5% .177 163.223)));
    --color-kumo-badge-secondary: light-dark(var(--color-kumo-neutral-125, oklch(96.5% 0 0)), var(--color-neutral-800, oklch(26.9% 0 0)));
    --color-kumo-badge-red: light-dark(var(--color-red-600, oklch(57.7% .245 27.325)), var(--color-red-700, oklch(50.5% .213 27.518)));
    --color-kumo-badge-orange: light-dark(var(--color-orange-650, oklch(81.5% .197 76)), var(--color-orange-650, oklch(81.5% .197 76)));
    --color-kumo-badge-purple: light-dark(var(--color-purple-600, oklch(55.8% .288 302.321)), var(--color-purple-700, oklch(49.6% .265 301.924)));
    --color-kumo-badge-green: light-dark(var(--color-emerald-600, oklch(59.6% .145 163.225)), var(--color-emerald-700, oklch(50.8% .118 165.612)));
    --color-kumo-badge-teal: light-dark(var(--color-teal-650, oklch(54.9% .096 184.565)), var(--color-teal-700, oklch(51.1% .096 186.391)));
    --color-kumo-badge-teal-subtle: light-dark(var(--color-teal-100, oklch(95.3% .051 180.801)), var(--color-teal-900, oklch(38.6% .063 188.416)));
    --color-kumo-badge-blue: light-dark(var(--color-blue-600, oklch(54.6% .245 262.881)), var(--color-blue-700, oklch(48.8% .243 264.376)));
    --color-kumo-badge-neutral: light-dark(var(--color-neutral-600, oklch(43.9% 0 0)), var(--color-neutral-600, oklch(43.9% 0 0)));
    --color-kumo-badge-inverted: light-dark(var(--color-neutral-950, oklch(14.5% 0 0)), var(--color-white, #fff));
  }
}

@layer base {
  *, :after, :before, ::backdrop {
    box-sizing: border-box;
    border: 0 solid;
    margin: 0;
    padding: 0;
  }

  ::file-selector-button {
    box-sizing: border-box;
    border: 0 solid;
    margin: 0;
    padding: 0;
  }

  html, :host {
    -webkit-text-size-adjust: 100%;
    tab-size: 4;
    line-height: 1.5;
    font-family: var(--default-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji");
    font-feature-settings: var(--default-font-feature-settings, normal);
    font-variation-settings: var(--default-font-variation-settings, normal);
    -webkit-tap-highlight-color: transparent;
  }

  hr {
    height: 0;
    color: inherit;
    border-top-width: 1px;
  }

  abbr:where([title]) {
    -webkit-text-decoration: underline dotted;
    text-decoration: underline dotted;
  }

  h1, h2, h3, h4, h5, h6 {
    font-size: inherit;
    font-weight: inherit;
  }

  a {
    color: inherit;
    -webkit-text-decoration: inherit;
    -webkit-text-decoration: inherit;
    -webkit-text-decoration: inherit;
    text-decoration: inherit;
  }

  b, strong {
    font-weight: bolder;
  }

  code, kbd, samp, pre {
    font-family: var(--default-mono-font-family, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace);
    font-feature-settings: var(--default-mono-font-feature-settings, normal);
    font-variation-settings: var(--default-mono-font-variation-settings, normal);
    font-size: 1em;
  }

  small {
    font-size: 80%;
  }

  sub, sup {
    vertical-align: baseline;
    font-size: 75%;
    line-height: 0;
    position: relative;
  }

  sub {
    bottom: -.25em;
  }

  sup {
    top: -.5em;
  }

  table {
    text-indent: 0;
    border-color: inherit;
    border-collapse: collapse;
  }

  :-moz-focusring:where(:not(iframe)) {
    outline: auto;
  }

  progress {
    vertical-align: baseline;
  }

  summary {
    display: list-item;
  }

  ol, ul, menu {
    list-style: none;
  }

  img, svg, video, canvas, audio, iframe, embed, object {
    vertical-align: middle;
    display: block;
  }

  img, video {
    max-width: 100%;
    height: auto;
  }

  button, input, select, optgroup, textarea {
    font: inherit;
    font-feature-settings: inherit;
    font-variation-settings: inherit;
    letter-spacing: inherit;
    color: inherit;
    opacity: 1;
    background-color: #0000;
    border-radius: 0;
  }

  ::file-selector-button {
    font: inherit;
    font-feature-settings: inherit;
    font-variation-settings: inherit;
    letter-spacing: inherit;
    color: inherit;
    opacity: 1;
    background-color: #0000;
    border-radius: 0;
  }

  :where(select:is([multiple], [size])) optgroup {
    font-weight: bolder;
  }

  :where(select:is([multiple], [size])) optgroup option {
    padding-inline-start: 20px;
  }

  ::file-selector-button {
    margin-inline-end: 4px;
  }

  ::placeholder {
    opacity: 1;
  }

  @supports (not ((-webkit-appearance: -apple-pay-button))) or (contain-intrinsic-size: 1px) {
    ::placeholder {
      color: currentColor;
    }

    @supports (color: color-mix(in lab, red, red)) {
      ::placeholder {
        color: color-mix(in oklab, currentcolor 50%, transparent);
      }
    }
  }

  ::-webkit-search-decoration {
    -webkit-appearance: none;
  }

  ::-webkit-date-and-time-value {
    min-height: 1lh;
    text-align: inherit;
  }

  ::-webkit-datetime-edit {
    display: inline-flex;
  }

  ::-webkit-datetime-edit-fields-wrapper {
    padding: 0;
  }

  ::-webkit-datetime-edit {
    padding-block: 0;
  }

  ::-webkit-datetime-edit-year-field {
    padding-block: 0;
  }

  ::-webkit-datetime-edit-month-field {
    padding-block: 0;
  }

  ::-webkit-datetime-edit-day-field {
    padding-block: 0;
  }

  ::-webkit-datetime-edit-hour-field {
    padding-block: 0;
  }

  ::-webkit-datetime-edit-minute-field {
    padding-block: 0;
  }

  ::-webkit-datetime-edit-second-field {
    padding-block: 0;
  }

  ::-webkit-datetime-edit-millisecond-field {
    padding-block: 0;
  }

  ::-webkit-datetime-edit-meridiem-field {
    padding-block: 0;
  }

  ::-webkit-calendar-picker-indicator {
    line-height: 1;
  }

  :-moz-ui-invalid {
    box-shadow: none;
  }

  button, input:where([type="button"], [type="reset"], [type="submit"]) {
    appearance: button;
  }

  ::file-selector-button {
    appearance: button;
  }

  ::-webkit-inner-spin-button {
    height: auto;
  }

  ::-webkit-outer-spin-button {
    height: auto;
  }

  [hidden]:where(:not([hidden="until-found"])) {
    display: none !important;
  }

  :root, :host, [data-theme="kumo"] {
    --text-color-kumo-default: var(--color-neutral-900, oklch(21% .006 285.885));
    --text-color-kumo-inverse: var(--color-neutral-100, oklch(97% 0 0));
    --text-color-kumo-strong: var(--color-neutral-950, oklch(14.5% 0 0));
    --text-color-kumo-subtle: var(--color-neutral-500, oklch(55.6% 0 0));
    --text-color-kumo-inactive: var(--color-neutral-300, oklch(87% 0 0));
    --text-color-kumo-placeholder: var(--color-neutral-400, oklch(70.8% 0 0));
    --text-color-kumo-brand: #f6821f;
    --text-color-kumo-link: var(--color-blue-800, oklch(42.4% .199 265.638));
    --text-color-kumo-info: var(--color-blue-800, oklch(42.4% .199 265.638));
    --text-color-kumo-success: var(--color-emerald-800, oklch(43.2% .095 166.913));
    --text-color-kumo-danger: var(--color-red-700, oklch(50.5% .213 27.518));
    --text-color-kumo-warning: oklch(59.7% .144 57.5);
    --text-color-kumo-badge-orange-subtle: var(--color-orange-800, oklch(47% .157 37.304));
    --text-color-kumo-badge-teal-subtle: var(--color-teal-800, oklch(43.7% .078 188.216));
    --text-color-kumo-badge-neutral-subtle: var(--color-neutral-800, oklch(26.9% 0 0));
    --text-color-kumo-badge-inverted: var(--color-white, #fff);
    --color-kumo-canvas: var(--color-kumo-neutral-25, oklch(98.75% 0 0));
    --color-kumo-elevated: var(--color-kumo-neutral-75, oklch(98% 0 0));
    --color-kumo-recessed: var(--color-kumo-neutral-125, oklch(96% 0 0));
    --color-kumo-base: var(--color-white, #fff);
    --color-kumo-tint: var(--color-neutral-100, oklch(97% 0 0));
    --color-kumo-contrast: var(--color-kumo-neutral-975, oklch(8.5% 0 0));
    --color-kumo-overlay: var(--color-kumo-neutral-50, oklch(97.5% 0 0));
    --color-kumo-control: var(--color-white, #fff);
    --color-kumo-interact: var(--color-neutral-300, oklch(87% 0 0));
    --color-kumo-fill: var(--color-neutral-200, oklch(92.2% 0 0));
    --color-kumo-fill-hover: var(--color-kumo-neutral-125, oklch(96.5% 0 0));
    --color-kumo-brand: oklch(51.948% .2324 260);
    --color-kumo-brand-hover: var(--color-blue-700, oklch(48.8% .243 264.376));
    --color-kumo-line: oklch(14.5% 0 0 / .1);
    --color-kumo-hairline: var(--color-kumo-neutral-150, oklch(93.5% 0 0));
    --color-kumo-focus: var(--color-kumo-neutral-950, oklch(15% 0 0));
    --color-kumo-shadow-edge: oklch(0% 0 0 / .12);
    --color-kumo-shadow-drop: oklch(0% 0 0 / .08);
    --color-kumo-arrow-edge: oklch(14.5% 0 0 / .1);
    --color-kumo-arrow-stroke: transparent;
    --color-kumo-info-tint: oklch(93.2% .032 255.6 / .45);
    --color-kumo-info: var(--color-blue-500, oklch(68.5% .169 237.323));
    --color-kumo-warning-tint: oklch(93.1% .107 94.6 / .2);
    --color-kumo-warning: oklch(73.9% .177 58.2);
    --color-kumo-danger-tint: oklch(93.6% .032 17.7 / .42);
    --color-kumo-danger: var(--color-red-500, oklch(63.7% .237 25.331));
    --color-kumo-success-tint: oklch(96.2% .043 156.7 / .57);
    --color-kumo-success: var(--color-emerald-600, oklch(59.6% .145 163.225));
    --color-kumo-banner-info: oklch(93.2% .032 255.585 / .7);
    --color-kumo-banner-warning: var(--color-yellow-100, oklch(97.3% .071 103.193));
    --color-kumo-badge-secondary: var(--color-kumo-neutral-125, oklch(96.5% 0 0));
    --color-kumo-badge-red: var(--color-red-600, oklch(57.7% .245 27.325));
    --color-kumo-badge-orange: var(--color-orange-650, oklch(81.5% .197 76));
    --color-kumo-badge-orange-subtle: var(--color-orange-100, oklch(95.4% .038 75.164));
    --color-kumo-badge-purple: var(--color-purple-600, oklch(55.8% .288 302.321));
    --color-kumo-badge-green: var(--color-emerald-700, oklch(49.6% .265 301.924));
    --color-kumo-badge-teal: var(--color-teal-650, oklch(54.9% .096 184.565));
    --color-kumo-badge-teal-subtle: var(--color-teal-100, oklch(95.3% .051 180.801));
    --color-kumo-badge-blue: var(--color-blue-600, oklch(54.6% .245 262.881));
    --color-kumo-badge-neutral: var(--color-neutral-600, oklch(43.9% 0 0));
    --color-kumo-badge-inverted: var(--color-neutral-950, oklch(14.5% 0 0));
  }

  :root[data-mode="dark"], [data-mode="dark"]:not([data-theme]), [data-mode="dark"] [data-theme="kumo"], [data-theme="kumo"][data-mode="dark"], [data-theme="kumo"] [data-mode="dark"] {
    --text-color-kumo-default: var(--color-neutral-100, oklch(97% 0 0));
    --text-color-kumo-inverse: var(--color-neutral-900, oklch(20.5% 0 0));
    --text-color-kumo-strong: var(--color-neutral-50, oklch(98.5% 0 0));
    --text-color-kumo-subtle: var(--color-neutral-400, oklch(70.8% 0 0));
    --text-color-kumo-inactive: var(--color-neutral-600, oklch(43.9% 0 0));
    --text-color-kumo-placeholder: var(--color-neutral-500, oklch(55.6% 0 0));
    --text-color-kumo-brand: #f6821f;
    --text-color-kumo-link: var(--color-blue-400, oklch(70.7% .165 254.624));
    --text-color-kumo-info: var(--color-blue-400, oklch(70.7% .165 254.624));
    --text-color-kumo-success: var(--color-emerald-200, oklch(90.5% .093 164.15));
    --text-color-kumo-danger: var(--color-red-400, oklch(70.4% .191 22.216));
    --text-color-kumo-warning: var(--color-orange-400, oklch(75% .183 55.934));
    --text-color-kumo-badge-orange-subtle: var(--color-orange-200, oklch(90.1% .076 70.697));
    --text-color-kumo-badge-teal-subtle: var(--color-teal-200, oklch(91% .096 180.426));
    --text-color-kumo-badge-neutral-subtle: var(--color-neutral-200, oklch(92.2% 0 0));
    --text-color-kumo-badge-inverted: var(--color-black, #000);
    --color-kumo-canvas: var(--color-kumo-neutral-1000, oklch(10% 0 0));
    --color-kumo-elevated: var(--color-kumo-neutral-975, oklch(12% 0 0));
    --color-kumo-recessed: var(--color-kumo-neutral-950, oklch(15% 0 0));
    --color-kumo-base: var(--color-kumo-neutral-925, oklch(17% 0 0));
    --color-kumo-tint: var(--color-kumo-neutral-800, oklch(26.9% 0 0));
    --color-kumo-contrast: var(--color-kumo-neutral-25, oklch(98.5% 0 0));
    --color-kumo-overlay: var(--color-neutral-800, oklch(26.9% 0 0));
    --color-kumo-control: var(--color-neutral-900, oklch(21% .006 285.885));
    --color-kumo-interact: var(--color-neutral-700, oklch(37.1% 0 0));
    --color-kumo-fill: var(--color-neutral-800, oklch(26.9% 0 0));
    --color-kumo-fill-hover: var(--color-neutral-800, oklch(37.1% 0 0));
    --color-kumo-brand: oklch(57.72% .2324 260);
    --color-kumo-brand-hover: var(--color-blue-700, oklch(48.8% .243 264.376));
    --color-kumo-line: var(--color-kumo-neutral-750, oklch(32% 0 0));
    --color-kumo-hairline: var(--color-neutral-800, oklch(26.9% 0 0));
    --color-kumo-focus: var(--color-kumo-neutral-150, oklch(93.5% 0 0));
    --color-kumo-shadow-edge: oklch(100% 0 0 / .1);
    --color-kumo-shadow-drop: oklch(0% 0 0 / .3);
    --color-kumo-arrow-edge: transparent;
    --color-kumo-arrow-stroke: var(--color-kumo-neutral-750, oklch(32% 0 0));
    --color-kumo-info-tint: oklch(38% .145 265.5 / .22);
    --color-kumo-info: var(--color-blue-500, oklch(68.5% .169 237.323));
    --color-kumo-warning-tint: oklch(35.3% .079 65 / .37);
    --color-kumo-warning: oklch(64.5% .168 50);
    --color-kumo-danger-tint: oklch(42.9% .176 28.7 / .17);
    --color-kumo-danger: var(--color-red-600, oklch(57.7% .245 27.325));
    --color-kumo-success-tint: oklch(39.3% .096 152.3 / .2);
    --color-kumo-success: var(--color-emerald-400, oklch(76.5% .177 163.223));
    --color-kumo-banner-info: oklch(37.9% .146 265.522 / .5);
    --color-kumo-banner-warning: oklch(55.4% .135 66.442 / .5);
    --color-kumo-badge-secondary: var(--color-neutral-800, oklch(26.9% 0 0));
    --color-kumo-badge-red: var(--color-red-700, oklch(50.5% .213 27.518));
    --color-kumo-badge-orange: var(--color-orange-650, oklch(81.5% .197 76));
    --color-kumo-badge-orange-subtle: var(--color-orange-900, oklch(40.8% .123 38.172));
    --color-kumo-badge-purple: var(--color-purple-700, oklch(50.8% .118 165.612));
    --color-kumo-badge-green: var(--color-emerald-700, oklch(50.8% .118 165.612));
    --color-kumo-badge-teal: var(--color-teal-700, oklch(51.1% .096 186.391));
    --color-kumo-badge-teal-subtle: var(--color-teal-900, oklch(38.6% .063 188.416));
    --color-kumo-badge-blue: var(--color-blue-700, oklch(48.8% .243 264.376));
    --color-kumo-badge-neutral: var(--color-neutral-600, oklch(43.9% 0 0));
    --color-kumo-badge-inverted: var(--color-white, #fff);
  }

  :host {
    background: var(--primary-background-color, #fafafa);
    min-height: 100%;
    color: var(--primary-text-color, #212121);
    font-family: var(--font-sans);
    -webkit-font-smoothing: antialiased;
    font-size: 14px;
    line-height: 1.5;
    display: block;
  }

  p, li {
    overflow-wrap: anywhere;
  }

  h1, h2, h3, h4 {
    color: var(--text-color-kumo-strong);
    font-weight: 600;
  }

  h2 {
    font-size: 1.125rem;
    line-height: 1.4;
  }

  h3 {
    font-size: 1rem;
    line-height: 1.4;
  }

  h4 {
    font-size: .875rem;
  }

  small, .hint {
    color: var(--text-color-kumo-subtle);
  }

  label {
    font-weight: 500;
  }

  button:not([data-kumo-part]) {
    background: var(--color-kumo-base);
    min-height: 2.25rem;
    color: var(--text-color-kumo-default);
    box-shadow: 0 0 0 1px var(--color-kumo-line), 0 1px 2px 0 #0000000d;
    cursor: pointer;
    border-radius: .5rem;
    justify-content: center;
    align-items: center;
    gap: .375rem;
    padding: 0 .75rem;
    font-weight: 500;
    transition: background-color .12s;
    display: inline-flex;
  }

  button:not([data-kumo-part]):not(:disabled):hover {
    background: var(--color-kumo-tint);
  }

  button.primary {
    background: var(--color-kumo-brand);
    color: var(--text-primary-color, #fff);
    box-shadow: 0 0 0 1px light-dark(#0462e5, #0053cc);
  }

  @supports (color: color-mix(in lab, red, red)) {
    button.primary {
      box-shadow: 0 0 0 1px color-mix(in oklch, var(--color-kumo-brand), black 10%);
    }
  }

  button.primary:not(:disabled):hover {
    background: var(--color-kumo-brand-hover);
  }

  button:disabled {
    opacity: .5;
    cursor: not-allowed;
  }

  :is(button, input, select, textarea, summary, a, [tabindex]):focus-visible {
    outline: 2px solid var(--color-kumo-focus);
    outline-offset: 2px;
  }

  input:not([type="checkbox"], [type="radio"], [type="file"]), select, textarea {
    background: var(--color-kumo-control);
    min-width: 0;
    max-width: 100%;
    min-height: 2.25rem;
    color: var(--text-color-kumo-default);
    box-shadow: 0 0 0 1px var(--color-kumo-line);
    border-radius: .5rem;
    padding: .375rem .75rem;
  }

  select {
    appearance: auto;
    padding-right: .5rem;
  }

  textarea {
    resize: vertical;
  }

  input::placeholder, textarea::placeholder {
    color: var(--text-color-kumo-subtle);
    opacity: .8;
  }

  input[type="checkbox"], input[type="radio"] {
    appearance: none;
    background: var(--color-kumo-control);
    width: 1rem;
    height: 1rem;
    box-shadow: inset 0 0 0 1px var(--color-kumo-interact, var(--color-kumo-line));
    cursor: pointer;
    flex: none;
    place-content: center;
    margin: 0;
    display: inline-grid;
  }

  input[type="checkbox"] {
    border-radius: .25rem;
  }

  input[type="radio"] {
    border-radius: 999px;
  }

  input[type="checkbox"]:checked {
    background: var(--color-kumo-brand) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M3.5 8.5 6.5 11.5 12.5 5' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center / 100% no-repeat;
    box-shadow: none;
  }

  input[type="radio"]:checked {
    box-shadow: inset 0 0 0 5px var(--color-kumo-brand);
  }

  input[type="checkbox"]:disabled, input[type="radio"]:disabled {
    opacity: .5;
    cursor: not-allowed;
  }

  input[type="checkbox"].switch {
    background: var(--color-kumo-fill);
    width: 2rem;
    height: 1.125rem;
    box-shadow: inset 0 0 0 1px var(--color-kumo-line);
    border-radius: 999px;
    place-content: center start;
    padding: 0 2px;
    transition: background-color .15s;
  }

  input[type="checkbox"].switch:before {
    content: "";
    background: #fff;
    border-radius: 999px;
    width: .875rem;
    height: .875rem;
    transition: transform .15s;
    box-shadow: 0 1px 2px #0000004d;
  }

  input[type="checkbox"].switch:checked {
    background: var(--color-kumo-brand);
    box-shadow: none;
  }

  input[type="checkbox"].switch:checked:before {
    transform: translateX(.875rem);
  }

  fieldset {
    min-width: 0;
  }

  summary {
    cursor: pointer;
    font-weight: 500;
  }

  [hidden] {
    display: none !important;
  }

  .error, [aria-invalid="true"] {
    color: var(--text-color-kumo-danger);
  }

  input[aria-invalid="true"], select[aria-invalid="true"], textarea[aria-invalid="true"] {
    box-shadow: 0 0 0 1px var(--color-kumo-danger);
  }
}

@layer components {
  :where(.kumo-layer-card) {
    border-radius: var(--radius-lg);
    background-color: var(--color-kumo-base);
    --tw-shadow: 0 1px 2px 0 var(--tw-shadow-color, #0000000d);
    --tw-ring-shadow: var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color, currentcolor);
    box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
    --tw-ring-color: var(--color-kumo-line);
    overflow: hidden;
  }

  :where(.kumo-layer-card:has( > [data-kumo-layer-section])) {
    background-color: var(--color-kumo-elevated);
    width: 100%;
    font-size: var(--text-base);
    line-height: var(--tw-leading, var(--text-base--line-height));
    --tw-shadow: 0 0 #0000;
    box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
    --tw-ring-color: var(--color-kumo-hairline);
    flex-direction: column;
    display: flex;
  }
}

@layer utilities {
  .visible {
    visibility: visible;
  }

  .sr-only {
    clip-path: inset(50%);
    white-space: nowrap;
    border-width: 0;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    position: absolute;
    overflow: hidden;
  }

  .absolute {
    position: absolute;
  }

  .fixed {
    position: fixed;
  }

  .relative {
    position: relative;
  }

  .inset-0 {
    inset: 0;
  }

  .-inset-x-1 {
    inset-inline: calc(var(--spacing) * -1);
  }

  .-inset-y-1 {
    inset-block: calc(var(--spacing) * -1);
  }

  .top-0 {
    top: 0;
  }

  .right-0 {
    right: 0;
  }

  .bottom-0 {
    bottom: 0;
  }

  .left-0 {
    left: 0;
  }

  .container {
    width: 100%;
  }

  @media (min-width: 40rem) {
    .container {
      max-width: 40rem;
    }
  }

  @media (min-width: 48rem) {
    .container {
      max-width: 48rem;
    }
  }

  @media (min-width: 64rem) {
    .container {
      max-width: 64rem;
    }
  }

  @media (min-width: 80rem) {
    .container {
      max-width: 80rem;
    }
  }

  @media (min-width: 96rem) {
    .container {
      max-width: 96rem;
    }
  }

  .-my-2 {
    margin-block: calc(var(--spacing) * -2);
  }

  .ml-1\\.5 {
    margin-left: calc(var(--spacing) * 1.5);
  }

  .block {
    display: block;
  }

  .contents {
    display: contents;
  }

  .flex {
    display: flex;
  }

  .hidden {
    display: none;
  }

  .inline {
    display: inline;
  }

  .inline-flex {
    display: inline-flex;
  }

  .table {
    display: table;
  }

  .size-1\\.75 {
    width: calc(var(--spacing) * 1.75);
    height: calc(var(--spacing) * 1.75);
  }

  .size-3\\.5 {
    width: calc(var(--spacing) * 3.5);
    height: calc(var(--spacing) * 3.5);
  }

  .size-4 {
    width: calc(var(--spacing) * 4);
    height: calc(var(--spacing) * 4);
  }

  .size-4\\.5 {
    width: calc(var(--spacing) * 4.5);
    height: calc(var(--spacing) * 4.5);
  }

  .size-5 {
    width: calc(var(--spacing) * 5);
    height: calc(var(--spacing) * 5);
  }

  .size-6\\.5 {
    width: calc(var(--spacing) * 6.5);
    height: calc(var(--spacing) * 6.5);
  }

  .size-9 {
    width: calc(var(--spacing) * 9);
    height: calc(var(--spacing) * 9);
  }

  .size-10 {
    width: calc(var(--spacing) * 10);
    height: calc(var(--spacing) * 10);
  }

  .h-2 {
    height: calc(var(--spacing) * 2);
  }

  .h-5 {
    height: calc(var(--spacing) * 5);
  }

  .h-6\\.5 {
    height: calc(var(--spacing) * 6.5);
  }

  .h-9 {
    height: calc(var(--spacing) * 9);
  }

  .h-10 {
    height: calc(var(--spacing) * 10);
  }

  .h-\\[1\\.25em\\] {
    height: 1.25em;
  }

  .h-\\[1\\.375em\\] {
    height: 1.375em;
  }

  .h-lh {
    height: 1lh;
  }

  .h-px {
    height: 1px;
  }

  .w-\\(--skeleton-width\\) {
    width: var(--skeleton-width);
  }

  .w-3 {
    width: calc(var(--spacing) * 3);
  }

  .w-48 {
    width: calc(var(--spacing) * 48);
  }

  .w-fit {
    width: fit-content;
  }

  .w-full {
    width: 100%;
  }

  .w-max {
    width: max-content;
  }

  .w-px {
    width: 1px;
  }

  .max-w-8\\/10 {
    max-width: 80%;
  }

  .max-w-140 {
    max-width: calc(var(--spacing) * 140);
  }

  .min-w-0 {
    min-width: 0;
  }

  .flex-1 {
    flex: 1;
  }

  .flex-none {
    flex: none;
  }

  .shrink-0 {
    flex-shrink: 0;
  }

  .transform {
    transform: var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, );
  }

  .transform-gpu {
    transform: translateZ(0) var(--tw-rotate-x, ) var(--tw-rotate-y, ) var(--tw-rotate-z, ) var(--tw-skew-x, ) var(--tw-skew-y, );
  }

  .cursor-not-allowed {
    cursor: not-allowed;
  }

  .cursor-pointer {
    cursor: pointer;
  }

  .flex-col {
    flex-direction: column;
  }

  .flex-wrap {
    flex-wrap: wrap;
  }

  .items-baseline {
    align-items: baseline;
  }

  .items-center {
    align-items: center;
  }

  .items-start {
    align-items: flex-start;
  }

  .justify-between {
    justify-content: space-between;
  }

  .justify-center {
    justify-content: center;
  }

  .gap-0\\.5 {
    gap: calc(var(--spacing) * .5);
  }

  .gap-1 {
    gap: var(--spacing);
  }

  .gap-1\\.5 {
    gap: calc(var(--spacing) * 1.5);
  }

  .gap-2 {
    gap: calc(var(--spacing) * 2);
  }

  .gap-2\\.5 {
    gap: calc(var(--spacing) * 2.5);
  }

  .gap-3 {
    gap: calc(var(--spacing) * 3);
  }

  .gap-4 {
    gap: calc(var(--spacing) * 4);
  }

  .gap-6 {
    gap: calc(var(--spacing) * 6);
  }

  .gap-8 {
    gap: calc(var(--spacing) * 8);
  }

  .gap-x-1\\.5 {
    column-gap: calc(var(--spacing) * 1.5);
  }

  .justify-self-start {
    justify-self: flex-start;
  }

  .truncate {
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;
  }

  .overflow-hidden {
    overflow: hidden;
  }

  .overflow-scroll {
    overflow: scroll;
  }

  .overflow-x-auto {
    overflow-x: auto;
  }

  .rounded-\\[inherit\\] {
    border-radius: inherit;
  }

  .rounded-full {
    border-radius: 2147483647px;
  }

  .rounded-lg {
    border-radius: var(--radius-lg);
  }

  .rounded-md {
    border-radius: var(--radius-md);
  }

  .rounded-sm {
    border-radius: var(--radius-sm);
  }

  .rounded-xl {
    border-radius: var(--radius-xl);
  }

  .border {
    border-style: var(--tw-border-style);
    border-width: 1px;
  }

  .border-0 {
    border-style: var(--tw-border-style);
    border-width: 0;
  }

  .border-dashed {
    --tw-border-style: dashed;
    border-style: dashed;
  }

  .border-kumo-brand {
    border-color: var(--color-kumo-brand);
  }

  .border-kumo-fill {
    border-color: var(--color-kumo-fill);
  }

  .border-kumo-interact {
    border-color: var(--color-kumo-interact);
  }

  .border-white {
    border-color: var(--color-white);
  }

  .bg-\\(--kumo-button-emphasis-bg\\) {
    background-color: var(--kumo-button-emphasis-bg);
  }

  .bg-kumo-badge-blue {
    background-color: var(--color-kumo-badge-blue);
  }

  .bg-kumo-badge-green {
    background-color: var(--color-kumo-badge-green);
  }

  .bg-kumo-badge-inverted {
    background-color: var(--color-kumo-badge-inverted);
  }

  .bg-kumo-badge-neutral {
    background-color: var(--color-kumo-badge-neutral);
  }

  .bg-kumo-badge-orange {
    background-color: var(--color-kumo-badge-orange);
  }

  .bg-kumo-badge-purple {
    background-color: var(--color-kumo-badge-purple);
  }

  .bg-kumo-badge-red {
    background-color: var(--color-kumo-badge-red);
  }

  .bg-kumo-badge-secondary {
    background-color: var(--color-kumo-badge-secondary);
  }

  .bg-kumo-badge-teal {
    background-color: var(--color-kumo-badge-teal);
  }

  .bg-kumo-badge-teal-subtle {
    background-color: var(--color-kumo-badge-teal-subtle);
  }

  .bg-kumo-base {
    background-color: var(--color-kumo-base);
  }

  .bg-kumo-contrast\\/5 {
    background-color: color-mix(in srgb, light-dark(var(--color-kumo-neutral-975, oklch(8.5% 0 0)), var(--color-kumo-neutral-25, oklch(98.5% 0 0))) 5%, transparent);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .bg-kumo-contrast\\/5 {
      background-color: color-mix(in oklab, var(--color-kumo-contrast) 5%, transparent);
    }
  }

  .bg-kumo-control {
    background-color: var(--color-kumo-control);
  }

  .bg-kumo-danger-tint {
    background-color: var(--color-kumo-danger-tint);
  }

  .bg-kumo-elevated {
    background-color: var(--color-kumo-elevated);
  }

  .bg-kumo-fill {
    background-color: var(--color-kumo-fill);
  }

  .bg-kumo-info-tint {
    background-color: var(--color-kumo-info-tint);
  }

  .bg-kumo-overlay {
    background-color: var(--color-kumo-overlay);
  }

  .bg-kumo-recessed {
    background-color: var(--color-kumo-recessed);
  }

  .bg-kumo-success {
    background-color: var(--color-kumo-success);
  }

  .bg-kumo-success-tint {
    background-color: var(--color-kumo-success-tint);
  }

  .bg-kumo-warning-tint {
    background-color: var(--color-kumo-warning-tint);
  }

  .bg-transparent {
    background-color: #0000;
  }

  .bg-linear-to-b {
    --tw-gradient-position: to bottom;
  }

  @supports (background-image: linear-gradient(in lab, red, red)) {
    .bg-linear-to-b {
      --tw-gradient-position: to bottom in oklab;
    }
  }

  .bg-linear-to-b {
    background-image: linear-gradient(var(--tw-gradient-stops));
  }

  .bg-linear-to-r {
    --tw-gradient-position: to right;
  }

  @supports (background-image: linear-gradient(in lab, red, red)) {
    .bg-linear-to-r {
      --tw-gradient-position: to right in oklab;
    }
  }

  .bg-linear-to-r {
    background-image: linear-gradient(var(--tw-gradient-stops));
  }

  .from-\\(--kumo-button-emphasis-gradient-start\\) {
    --tw-gradient-from: var(--kumo-button-emphasis-gradient-start);
    --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));
  }

  .from-transparent {
    --tw-gradient-from: transparent;
    --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));
  }

  .via-kumo-contrast\\/8 {
    --tw-gradient-via: color-mix(in srgb, light-dark(var(--color-kumo-neutral-975, oklch(8.5% 0 0)), var(--color-kumo-neutral-25, oklch(98.5% 0 0))) 8%, transparent);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .via-kumo-contrast\\/8 {
      --tw-gradient-via: color-mix(in oklab, var(--color-kumo-contrast) 8%, transparent);
    }
  }

  .via-kumo-contrast\\/8 {
    --tw-gradient-via-stops: var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position);
    --tw-gradient-stops: var(--tw-gradient-via-stops);
  }

  .to-\\(--kumo-button-emphasis-gradient-end\\) {
    --tw-gradient-to: var(--kumo-button-emphasis-gradient-end);
    --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));
  }

  .to-transparent {
    --tw-gradient-to: transparent;
    --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));
  }

  .fill-kumo-danger {
    fill: var(--color-kumo-danger);
  }

  .fill-kumo-info {
    fill: var(--color-kumo-info);
  }

  .fill-kumo-interact {
    fill: var(--color-kumo-interact);
  }

  .fill-kumo-warning {
    fill: var(--color-kumo-warning);
  }

  .p-0 {
    padding: 0;
  }

  .p-4 {
    padding: calc(var(--spacing) * 4);
  }

  .px-1\\.5 {
    padding-inline: calc(var(--spacing) * 1.5);
  }

  .px-2 {
    padding-inline: calc(var(--spacing) * 2);
  }

  .px-3 {
    padding-inline: calc(var(--spacing) * 3);
  }

  .px-4 {
    padding-inline: calc(var(--spacing) * 4);
  }

  .px-6 {
    padding-inline: calc(var(--spacing) * 6);
  }

  .px-10 {
    padding-inline: calc(var(--spacing) * 10);
  }

  .px-12 {
    padding-inline: calc(var(--spacing) * 12);
  }

  .py-0\\.5 {
    padding-block: calc(var(--spacing) * .5);
  }

  .py-2 {
    padding-block: calc(var(--spacing) * 2);
  }

  .py-3 {
    padding-block: calc(var(--spacing) * 3);
  }

  .py-8 {
    padding-block: calc(var(--spacing) * 8);
  }

  .py-16 {
    padding-block: calc(var(--spacing) * 16);
  }

  .py-20 {
    padding-block: calc(var(--spacing) * 20);
  }

  .pt-px {
    padding-top: 1px;
  }

  .pr-2 {
    padding-right: calc(var(--spacing) * 2);
  }

  .pr-3 {
    padding-right: calc(var(--spacing) * 3);
  }

  .pl-1 {
    padding-left: var(--spacing);
  }

  .pl-1\\.5 {
    padding-left: calc(var(--spacing) * 1.5);
  }

  .pl-2\\.5 {
    padding-left: calc(var(--spacing) * 2.5);
  }

  .pl-3 {
    padding-left: calc(var(--spacing) * 3);
  }

  .pl-3\\.5 {
    padding-left: calc(var(--spacing) * 3.5);
  }

  .text-center {
    text-align: center;
  }

  .font-mono {
    font-family: var(--font-mono);
  }

  .text-2xl {
    font-size: var(--text-2xl);
    line-height: var(--tw-leading, var(--text-2xl--line-height));
  }

  .text-3xl {
    font-size: var(--text-3xl);
    line-height: var(--tw-leading, var(--text-3xl--line-height));
  }

  .text-base {
    font-size: var(--text-base);
    line-height: var(--tw-leading, var(--text-base--line-height));
  }

  .text-lg {
    font-size: var(--text-lg);
    line-height: var(--tw-leading, var(--text-lg--line-height));
  }

  .text-sm {
    font-size: var(--text-sm);
    line-height: var(--tw-leading, var(--text-sm--line-height));
  }

  .text-xl {
    font-size: var(--text-xl);
    line-height: var(--tw-leading, var(--text-xl--line-height));
  }

  .text-xs {
    font-size: var(--text-xs);
    line-height: var(--tw-leading, var(--text-xs--line-height));
  }

  .text-xs\\/4 {
    font-size: var(--text-xs);
    line-height: calc(var(--spacing) * 4);
  }

  .leading-5 {
    --tw-leading: calc(var(--spacing) * 5);
    line-height: calc(var(--spacing) * 5);
  }

  .leading-normal {
    --tw-leading: var(--leading-normal);
    line-height: var(--leading-normal);
  }

  .leading-snug {
    --tw-leading: var(--leading-snug);
    line-height: var(--leading-snug);
  }

  .font-medium {
    --tw-font-weight: var(--font-weight-medium);
    font-weight: var(--font-weight-medium);
  }

  .font-semibold {
    --tw-font-weight: var(--font-weight-semibold);
    font-weight: var(--font-weight-semibold);
  }

  .text-balance {
    text-wrap: balance;
  }

  .whitespace-nowrap {
    white-space: nowrap;
  }

  .\\!text-kumo-danger {
    color: var(--text-color-kumo-danger) !important;
  }

  .\\!text-kumo-default {
    color: var(--text-color-kumo-default) !important;
  }

  .\\!text-white {
    color: var(--color-white) !important;
  }

  .text-black {
    color: var(--color-black);
  }

  .text-inherit {
    color: inherit;
  }

  .text-kumo-badge-inverted {
    color: var(--text-color-kumo-badge-inverted);
  }

  .text-kumo-badge-neutral-subtle {
    color: var(--text-color-kumo-badge-neutral-subtle);
  }

  .text-kumo-badge-teal-subtle {
    color: var(--text-color-kumo-badge-teal-subtle);
  }

  .text-kumo-brand {
    color: var(--text-color-kumo-brand);
  }

  .text-kumo-danger {
    color: var(--text-color-kumo-danger);
  }

  .text-kumo-default {
    color: var(--text-color-kumo-default);
  }

  .text-kumo-default\\/70 {
    color: color-mix(in srgb, light-dark(var(--color-neutral-900, oklch(21% .006 285.885)), var(--color-neutral-100, oklch(97% 0 0))) 70%, transparent);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .text-kumo-default\\/70 {
      color: color-mix(in oklab, var(--text-color-kumo-default) 70%, transparent);
    }
  }

  .text-kumo-info {
    color: var(--text-color-kumo-info);
  }

  .text-kumo-link {
    color: var(--text-color-kumo-link);
  }

  .text-kumo-subtle {
    color: var(--text-color-kumo-subtle);
  }

  .text-kumo-success {
    color: var(--text-color-kumo-success);
  }

  .text-kumo-warning {
    color: var(--text-color-kumo-warning);
  }

  .text-white {
    color: var(--color-white);
  }

  .no-underline {
    text-decoration-line: none;
  }

  .no-underline\\! {
    text-decoration-line: none !important;
  }

  .opacity-50 {
    opacity: .5;
  }

  .shadow {
    --tw-shadow: 0 1px 3px 0 var(--tw-shadow-color, #0000001a), 0 1px 2px -1px var(--tw-shadow-color, #0000001a);
    box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
  }

  .shadow-\\[inset_0_1px_0_0_var\\(--kumo-button-emphasis-bg\\)\\] {
    --tw-shadow: inset 0 1px 0 0 var(--tw-shadow-color, var(--kumo-button-emphasis-bg));
    box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
  }

  .shadow-none {
    --tw-shadow: 0 0 #0000;
    box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
  }

  .shadow-xs {
    --tw-shadow: 0 1px 2px 0 var(--tw-shadow-color, #0000000d);
    box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
  }

  .ring {
    --tw-ring-shadow: var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color, currentcolor);
    box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
  }

  .ring-\\(--kumo-button-emphasis-ring\\) {
    --tw-ring-color: var(--kumo-button-emphasis-ring);
  }

  .ring-kumo-danger\\/50 {
    --tw-ring-color: color-mix(in srgb, light-dark(var(--color-red-500, oklch(63.7% .237 25.331)), var(--color-red-600, oklch(57.7% .245 27.325))) 50%, transparent);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .ring-kumo-danger\\/50 {
      --tw-ring-color: color-mix(in oklab, var(--color-kumo-danger) 50%, transparent);
    }
  }

  .ring-kumo-fill {
    --tw-ring-color: var(--color-kumo-fill);
  }

  .ring-kumo-focus\\/20 {
    --tw-ring-color: color-mix(in srgb, light-dark(var(--color-kumo-neutral-950, oklch(15% 0 0)), var(--color-kumo-neutral-150, oklch(93.5% 0 0))) 20%, transparent);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .ring-kumo-focus\\/20 {
      --tw-ring-color: color-mix(in oklab, var(--color-kumo-focus) 20%, transparent);
    }
  }

  .ring-kumo-hairline {
    --tw-ring-color: var(--color-kumo-hairline);
  }

  .ring-kumo-info\\/50 {
    --tw-ring-color: color-mix(in srgb, light-dark(var(--color-blue-500, oklch(68.5% .169 237.323)), var(--color-blue-500, oklch(68.5% .169 237.323))) 50%, transparent);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .ring-kumo-info\\/50 {
      --tw-ring-color: color-mix(in oklab, var(--color-kumo-info) 50%, transparent);
    }
  }

  .ring-kumo-line {
    --tw-ring-color: var(--color-kumo-line);
  }

  .ring-kumo-warning\\/50 {
    --tw-ring-color: light-dark(#fa890080, #db680980);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .ring-kumo-warning\\/50 {
      --tw-ring-color: color-mix(in oklab, var(--color-kumo-warning) 50%, transparent);
    }
  }

  .outline {
    outline-style: var(--tw-outline-style);
    outline-width: 1px;
  }

  .filter {
    filter: var(--tw-blur, ) var(--tw-brightness, ) var(--tw-contrast, ) var(--tw-grayscale, ) var(--tw-hue-rotate, ) var(--tw-invert, ) var(--tw-saturate, ) var(--tw-sepia, ) var(--tw-drop-shadow, );
  }

  .transition {
    transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to, opacity, box-shadow, transform, translate, scale, rotate, filter, -webkit-backdrop-filter, backdrop-filter, display, content-visibility, overlay, pointer-events;
    transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
    transition-duration: var(--tw-duration, var(--default-transition-duration));
  }

  .transition-colors {
    transition-property: color, background-color, border-color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to;
    transition-timing-function: var(--tw-ease, var(--default-transition-timing-function));
    transition-duration: var(--tw-duration, var(--default-transition-duration));
  }

  .select-none {
    -webkit-user-select: none;
    user-select: none;
  }

  .select-text {
    -webkit-user-select: text;
    user-select: text;
  }

  @media (hover: hover) {
    :is(:where(.group):hover .group-hover\\:from-\\(--kumo-button-emphasis-bg\\)) {
      --tw-gradient-from: var(--kumo-button-emphasis-bg);
      --tw-gradient-stops: var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position));
    }

    .hover\\:bg-kumo-contrast\\/10:hover {
      background-color: color-mix(in srgb, light-dark(var(--color-kumo-neutral-975, oklch(8.5% 0 0)), var(--color-kumo-neutral-25, oklch(98.5% 0 0))) 10%, transparent);
    }

    @supports (color: color-mix(in lab, red, red)) {
      .hover\\:bg-kumo-contrast\\/10:hover {
        background-color: color-mix(in oklab, var(--color-kumo-contrast) 10%, transparent);
      }
    }

    .hover\\:bg-kumo-danger\\/10:hover {
      background-color: color-mix(in srgb, light-dark(var(--color-red-500, oklch(63.7% .237 25.331)), var(--color-red-600, oklch(57.7% .245 27.325))) 10%, transparent);
    }

    @supports (color: color-mix(in lab, red, red)) {
      .hover\\:bg-kumo-danger\\/10:hover {
        background-color: color-mix(in oklab, var(--color-kumo-danger) 10%, transparent);
      }
    }

    .hover\\:bg-kumo-info\\/10:hover {
      background-color: color-mix(in srgb, light-dark(var(--color-blue-500, oklch(68.5% .169 237.323)), var(--color-blue-500, oklch(68.5% .169 237.323))) 10%, transparent);
    }

    @supports (color: color-mix(in lab, red, red)) {
      .hover\\:bg-kumo-info\\/10:hover {
        background-color: color-mix(in oklab, var(--color-kumo-info) 10%, transparent);
      }
    }

    .hover\\:bg-kumo-tint:hover {
      background-color: var(--color-kumo-tint);
    }

    .hover\\:bg-kumo-warning\\/10:hover {
      background-color: light-dark(#fa89001a, #db68091a);
    }

    @supports (color: color-mix(in lab, red, red)) {
      .hover\\:bg-kumo-warning\\/10:hover {
        background-color: color-mix(in oklab, var(--color-kumo-warning) 10%, transparent);
      }
    }

    .hover\\:\\!text-inherit:hover {
      color: inherit !important;
    }

    .hover\\:\\!ring-kumo-danger\\/50:hover {
      --tw-ring-color: color-mix(in srgb, light-dark(var(--color-red-500, oklch(63.7% .237 25.331)), var(--color-red-600, oklch(57.7% .245 27.325))) 50%, transparent) !important;
    }

    @supports (color: color-mix(in lab, red, red)) {
      .hover\\:\\!ring-kumo-danger\\/50:hover {
        --tw-ring-color: color-mix(in oklab, var(--color-kumo-danger) 50%, transparent) !important;
      }
    }

    .hover\\:\\!ring-kumo-focus\\/20:hover {
      --tw-ring-color: color-mix(in srgb, light-dark(var(--color-kumo-neutral-950, oklch(15% 0 0)), var(--color-kumo-neutral-150, oklch(93.5% 0 0))) 20%, transparent) !important;
    }

    @supports (color: color-mix(in lab, red, red)) {
      .hover\\:\\!ring-kumo-focus\\/20:hover {
        --tw-ring-color: color-mix(in oklab, var(--color-kumo-focus) 20%, transparent) !important;
      }
    }

    .hover\\:\\!ring-kumo-info\\/50:hover {
      --tw-ring-color: color-mix(in srgb, light-dark(var(--color-blue-500, oklch(68.5% .169 237.323)), var(--color-blue-500, oklch(68.5% .169 237.323))) 50%, transparent) !important;
    }

    @supports (color: color-mix(in lab, red, red)) {
      .hover\\:\\!ring-kumo-info\\/50:hover {
        --tw-ring-color: color-mix(in oklab, var(--color-kumo-info) 50%, transparent) !important;
      }
    }

    .hover\\:\\!ring-kumo-warning\\/50:hover {
      --tw-ring-color: light-dark(#fa890080, #db680980) !important;
    }

    @supports (color: color-mix(in lab, red, red)) {
      .hover\\:\\!ring-kumo-warning\\/50:hover {
        --tw-ring-color: color-mix(in oklab, var(--color-kumo-warning) 50%, transparent) !important;
      }
    }

    .not-disabled\\:hover\\:bg-kumo-tint:not(:disabled):hover {
      background-color: var(--color-kumo-tint);
    }

    .not-disabled\\:hover\\:\\!text-kumo-danger:not(:disabled):hover {
      color: var(--text-color-kumo-danger) !important;
    }

    .not-disabled\\:hover\\:text-kumo-strong:not(:disabled):hover {
      color: var(--text-color-kumo-strong);
    }

    .not-disabled\\:hover\\:ring-kumo-danger\\/30:not(:disabled):hover {
      --tw-ring-color: color-mix(in srgb, light-dark(var(--color-red-500, oklch(63.7% .237 25.331)), var(--color-red-600, oklch(57.7% .245 27.325))) 30%, transparent);
    }

    @supports (color: color-mix(in lab, red, red)) {
      .not-disabled\\:hover\\:ring-kumo-danger\\/30:not(:disabled):hover {
        --tw-ring-color: color-mix(in oklab, var(--color-kumo-danger) 30%, transparent);
      }
    }

    .not-disabled\\:hover\\:ring-kumo-focus\\/25:not(:disabled):hover {
      --tw-ring-color: color-mix(in srgb, light-dark(var(--color-kumo-neutral-950, oklch(15% 0 0)), var(--color-kumo-neutral-150, oklch(93.5% 0 0))) 25%, transparent);
    }

    @supports (color: color-mix(in lab, red, red)) {
      .not-disabled\\:hover\\:ring-kumo-focus\\/25:not(:disabled):hover {
        --tw-ring-color: color-mix(in oklab, var(--color-kumo-focus) 25%, transparent);
      }
    }
  }

  .focus\\:ring-\\(--kumo-button-emphasis-ring\\):focus {
    --tw-ring-color: var(--kumo-button-emphasis-ring);
  }

  .focus\\:ring-kumo-focus\\/50:focus {
    --tw-ring-color: color-mix(in srgb, light-dark(var(--color-kumo-neutral-950, oklch(15% 0 0)), var(--color-kumo-neutral-150, oklch(93.5% 0 0))) 50%, transparent);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .focus\\:ring-kumo-focus\\/50:focus {
      --tw-ring-color: color-mix(in oklab, var(--color-kumo-focus) 50%, transparent);
    }
  }

  .focus\\:outline-hidden:focus {
    --tw-outline-style: none;
    outline-style: none;
  }

  @media (forced-colors: active) {
    .focus\\:outline-hidden:focus {
      outline-offset: 2px;
      outline: 2px solid #0000;
    }
  }

  .focus-visible\\:ring-2:focus-visible {
    --tw-ring-shadow: var(--tw-ring-inset, ) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color, currentcolor);
    box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
  }

  .focus-visible\\:ring-\\(--kumo-button-emphasis-ring\\):focus-visible {
    --tw-ring-color: var(--kumo-button-emphasis-ring);
  }

  .focus-visible\\:ring-kumo-brand:focus-visible {
    --tw-ring-color: var(--color-kumo-brand);
  }

  .active\\:ring-\\(--kumo-button-emphasis-ring\\):active {
    --tw-ring-color: var(--kumo-button-emphasis-ring);
  }

  .disabled\\:cursor-not-allowed:disabled {
    cursor: not-allowed;
  }

  .disabled\\:bg-kumo-base\\/50:disabled {
    background-color: color-mix(in srgb, light-dark(var(--color-white, #fff), var(--color-kumo-neutral-925, oklch(17% 0 0))) 50%, transparent);
  }

  @supports (color: color-mix(in lab, red, red)) {
    .disabled\\:bg-kumo-base\\/50:disabled {
      background-color: color-mix(in oklab, var(--color-kumo-base) 50%, transparent);
    }
  }

  .disabled\\:\\!text-kumo-danger\\/70:disabled {
    color: color-mix(in srgb, light-dark(var(--color-red-700, oklch(50.5% .213 27.518)), var(--color-red-400, oklch(70.4% .191 22.216))) 70%, transparent) !important;
  }

  @supports (color: color-mix(in lab, red, red)) {
    .disabled\\:\\!text-kumo-danger\\/70:disabled {
      color: color-mix(in oklab, var(--text-color-kumo-danger) 70%, transparent) !important;
    }
  }

  .disabled\\:\\!text-kumo-default\\/70:disabled {
    color: color-mix(in srgb, light-dark(var(--color-neutral-900, oklch(21% .006 285.885)), var(--color-neutral-100, oklch(97% 0 0))) 70%, transparent) !important;
  }

  @supports (color: color-mix(in lab, red, red)) {
    .disabled\\:\\!text-kumo-default\\/70:disabled {
      color: color-mix(in oklab, var(--text-color-kumo-default) 70%, transparent) !important;
    }
  }

  .disabled\\:text-kumo-subtle:disabled {
    color: var(--text-color-kumo-subtle);
  }

  .disabled\\:opacity-50:disabled {
    opacity: .5;
  }

  .data-\\[state\\=open\\]\\:bg-kumo-base[data-state="open"] {
    background-color: var(--color-kumo-base);
  }

  @media (prefers-reduced-motion: reduce) {
    .motion-reduce\\:animate-none {
      animation: none;
    }
  }

  .\\[\\&_\\[data-kumo-component\\=Link\\]\\]\\:inline [data-kumo-component="Link"] {
    display: inline;
  }

  .\\[\\&\\>svg\\]\\:size-3 > svg {
    width: calc(var(--spacing) * 3);
    height: calc(var(--spacing) * 3);
  }

  a:hover .\\[a\\:hover_\\&\\]\\:ring {
    --tw-ring-shadow: var(--tw-ring-inset, ) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color, currentcolor);
    box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow);
  }

  a:hover .\\[a\\:hover_\\&\\]\\:ring-current {
    --tw-ring-color: currentcolor;
  }
}

:root {
  --svelte-orange: oklch(63.85% .1991 34.99);
}

:where(a[href], button, input[type="button"], input[type="checkbox"], input[type="radio"], input[type="submit"], input[type="reset"], label[for], select, summary, [role="button"], [role="link"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="option"], [role="tab"], [role="checkbox"], [role="radio"], [role="switch"]):where([data-kumo-component], [data-kumo-part]):where(:not(:disabled)):where(:not([disabled])):where(:not([aria-disabled="true"])):where(:not([data-disabled])) {
  cursor: pointer;
}

@property --fade-left-n {
  syntax: "<number>";
  inherits: false;
  initial-value: 0;
}

@property --fade-right-n {
  syntax: "<number>";
  inherits: false;
  initial-value: 0;
}

@keyframes scroll-fade-x-left {
  from {
    --fade-left-n: 0;
  }

  to {
    --fade-left-n: 1;
  }
}

@keyframes scroll-fade-x-right {
  from {
    --fade-right-n: 1;
  }

  to {
    --fade-right-n: 0;
  }
}

@supports (animation-timeline: scroll()) {
  [data-overflowing] {
    -webkit-mask-image: linear-gradient(var(--scroll-fade-direction, to right), transparent, white calc(var(--fade-left-n) * var(--scroll-fade-width, 3rem)), white calc(100% - var(--fade-right-n) * var(--scroll-fade-width, 3rem)), transparent);
    -webkit-mask-image: linear-gradient(var(--scroll-fade-direction, to right), transparent, white calc(var(--fade-left-n) * var(--scroll-fade-width, 3rem)), white calc(100% - var(--fade-right-n) * var(--scroll-fade-width, 3rem)), transparent);
    mask-image: linear-gradient(var(--scroll-fade-direction, to right), transparent, white calc(var(--fade-left-n) * var(--scroll-fade-width, 3rem)), white calc(100% - var(--fade-right-n) * var(--scroll-fade-width, 3rem)), transparent);
    animation-name: scroll-fade-x-left, scroll-fade-x-right;
    animation-timing-function: linear, linear;
    animation-timeline: scroll(self x);
    animation-range: 0 var(--scroll-fade-range, 3rem), calc(100% - var(--scroll-fade-range, 3rem)) 100%;
    animation-fill-mode: both;
  }
}

.kumo-tabs-list {
  overscroll-behavior-x: contain;
}

.kumo-tabs-list:dir(rtl) {
  --scroll-fade-direction: to left;
}

@supports (animation-timeline: scroll()) {
  .kumo-tabs-list {
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  .kumo-tabs-list::-webkit-scrollbar {
    display: none;
  }
}

.occ-root {
  --occ-lamp: var(--state-light-active-color, #f2b233);
  --occ-lamp-glow: var(--occ-lamp);
}

@supports (color: color-mix(in lab, red, red)) {
  .occ-root {
    --occ-lamp-glow: color-mix(in srgb, var(--occ-lamp) 45%, transparent);
  }
}

.occ-root {
  --occ-time-column: 6.75rem;
  --occ-lamp-column: 1.5rem;
  --color-kumo-canvas: var(--primary-background-color, #fafafa);
  --color-kumo-base: var(--card-background-color, #fff);
  --color-kumo-control: var(--card-background-color, #fff);
  --color-kumo-elevated: var(--primary-text-color, #212121);
}

@supports (color: color-mix(in lab, red, red)) {
  .occ-root {
    --color-kumo-elevated: color-mix(in srgb,
    var(--primary-text-color, #212121) 3%,
    var(--card-background-color, #fff));
  }
}

.occ-root {
  --color-kumo-recessed: var(--secondary-background-color, #e5e5e5);
  --color-kumo-tint: var(--primary-text-color, #212121);
}

@supports (color: color-mix(in lab, red, red)) {
  .occ-root {
    --color-kumo-tint: color-mix(in srgb,
    var(--primary-text-color, #212121) 6%,
    var(--card-background-color, #fff));
  }
}

.occ-root {
  --color-kumo-fill: var(--primary-text-color, #212121);
}

@supports (color: color-mix(in lab, red, red)) {
  .occ-root {
    --color-kumo-fill: color-mix(in srgb,
    var(--primary-text-color, #212121) 9%,
    var(--card-background-color, #fff));
  }
}

.occ-root {
  --color-kumo-brand: var(--primary-color, #03a9f4);
  --color-kumo-brand-hover: var(--primary-color, #03a9f4);
}

@supports (color: color-mix(in lab, red, red)) {
  .occ-root {
    --color-kumo-brand-hover: color-mix(in oklch,
    var(--primary-color, #03a9f4),
    black 12%);
  }
}

.occ-root {
  --color-kumo-line: var(--divider-color, #0000001f);
  --color-kumo-hairline: var(--divider-color, #0000001f);
}

@supports (color: color-mix(in lab, red, red)) {
  .occ-root {
    --color-kumo-hairline: color-mix(in srgb,
    var(--divider-color, #0000001f) 70%,
    transparent);
  }
}

.occ-root {
  --color-kumo-focus: var(--primary-color, #03a9f4);
  --color-kumo-danger: var(--error-color, #db4437);
  --color-kumo-danger-tint: var(--error-color, #db4437);
}

@supports (color: color-mix(in lab, red, red)) {
  .occ-root {
    --color-kumo-danger-tint: color-mix(in srgb,
    var(--error-color, #db4437) 12%,
    transparent);
  }
}

.occ-root {
  --color-kumo-warning: var(--warning-color, #ffa600);
  --color-kumo-warning-tint: var(--warning-color, #ffa600);
}

@supports (color: color-mix(in lab, red, red)) {
  .occ-root {
    --color-kumo-warning-tint: color-mix(in srgb,
    var(--warning-color, #ffa600) 12%,
    transparent);
  }
}

.occ-root {
  --color-kumo-success: var(--success-color, #43a047);
  --color-kumo-success-tint: var(--success-color, #43a047);
}

@supports (color: color-mix(in lab, red, red)) {
  .occ-root {
    --color-kumo-success-tint: color-mix(in srgb,
    var(--success-color, #43a047) 14%,
    transparent);
  }
}

.occ-root {
  --color-kumo-info: var(--info-color, #039be5);
  --color-kumo-info-tint: var(--info-color, #039be5);
}

@supports (color: color-mix(in lab, red, red)) {
  .occ-root {
    --color-kumo-info-tint: color-mix(in srgb,
    var(--info-color, #039be5) 12%,
    transparent);
  }
}

.occ-root {
  --text-color-kumo-default: var(--primary-text-color, #212121);
  --text-color-kumo-strong: var(--primary-text-color, #212121);
  --text-color-kumo-subtle: var(--secondary-text-color, #727272);
  --text-color-kumo-inverse: var(--text-primary-color, #fff);
  --text-color-kumo-brand: var(--primary-color, #03a9f4);
  --text-color-kumo-link: var(--primary-color, #03a9f4);
  --text-color-kumo-danger: var(--error-color, #db4437);
  --text-color-kumo-warning: var(--warning-color, #ffa600);
  --text-color-kumo-success: var(--success-color, #43a047);
  --text-color-kumo-info: var(--info-color, #039be5);
  display: contents;
}

@media (prefers-reduced-motion: reduce) {
  *, :before, :after {
    transition-duration: .01ms !important;
    animation-duration: .01ms !important;
  }
}

main {
  max-width: 68rem;
  margin: 0 auto;
  padding: 1.75rem 2rem 4rem;
}

.panel-header {
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem 1.5rem;
  margin-bottom: 1.5rem;
  display: flex;
}

.panel-title {
  align-items: center;
  gap: .75rem;
  min-width: 0;
  display: flex;
}

.panel-title h1 {
  overflow-wrap: anywhere;
  font-size: 1.375rem;
  line-height: 1.3;
}

nav {
  background: var(--color-kumo-recessed);
  box-shadow: inset 0 0 0 1px var(--color-kumo-hairline);
  border-radius: .625rem;
  gap: 2px;
  padding: 3px;
  display: inline-flex;
}

nav button, nav button:not([data-kumo-part]) {
  min-height: 2rem;
  box-shadow: none;
  color: var(--text-color-kumo-subtle);
  background: none;
  border-radius: .5rem;
  padding: 0 .875rem;
  font-weight: 500;
}

nav button:not(:disabled):hover {
  color: var(--text-color-kumo-default);
  background: none;
}

nav button[aria-current="page"], nav button[aria-current="page"]:not(:disabled):hover {
  background: var(--color-kumo-base);
  color: var(--text-color-kumo-strong);
  box-shadow: 0 0 0 1px var(--color-kumo-line), 0 1px 2px #00000014;
}

nav button.tab-warning:after {
  content: "";
  background: var(--color-kumo-warning);
  border-radius: 999px;
  width: .375rem;
  height: .375rem;
}

.toolbar {
  z-index: 2;
  background: var(--color-kumo-canvas);
  gap: .5rem;
  padding: .75rem 0;
  display: flex;
  position: sticky;
  top: 0;
}

.banner {
  background: var(--color-kumo-info-tint);
  color: var(--text-color-kumo-default);
  overflow-wrap: anywhere;
  border-radius: .5rem;
  margin: 0 0 1rem;
  padding: .625rem .875rem;
}

.banner.unsaved {
  background: var(--color-kumo-warning-tint);
  box-shadow: inset 3px 0 0 var(--color-kumo-warning);
  font-weight: 500;
}

#secondary-nav:empty, #issues:empty {
  display: none;
}

#secondary-nav {
  margin-bottom: 1rem;
}

#issues {
  flex-wrap: wrap;
  gap: .5rem;
  margin-bottom: 1rem;
  display: flex;
}

#issues > p, #issues > button {
  min-height: 0;
  box-shadow: none;
  background: var(--color-kumo-danger-tint);
  color: var(--text-color-kumo-danger);
  text-align: left;
  border-radius: .5rem;
  margin: 0;
  padding: .5rem .75rem;
  font-weight: 400;
}

#issues > .hint, #issues > .entity-conflict-message {
  background: var(--color-kumo-warning-tint);
  color: var(--text-color-kumo-default);
}

.text-button, .text-button:not([data-kumo-part]) {
  min-height: 2rem;
  box-shadow: none;
  color: var(--text-color-kumo-link);
  background: none;
  padding: 0 .375rem;
}

.text-button:not(:disabled):hover {
  background: var(--color-kumo-tint);
}

.danger {
  color: var(--text-color-kumo-danger);
}

.icon-button, .icon-button:not([data-kumo-part]) {
  width: 2.25rem;
  box-shadow: none;
  color: var(--text-color-kumo-subtle);
  background: none;
  padding: 0;
}

.icon-button:not(:disabled):hover {
  color: var(--text-color-kumo-default);
}

.icon-button svg {
  fill: currentColor;
  width: 1.125rem;
  height: 1.125rem;
}

section {
  background: var(--color-kumo-base);
  min-width: 0;
  box-shadow: 0 0 0 1px var(--color-kumo-line), 0 1px 2px #0000000a;
  border-radius: .75rem;
  margin: 0 0 1.25rem;
  padding: 1.25rem;
}

section > h2:first-child {
  margin-bottom: .25rem;
}

.field {
  flex-direction: column;
  gap: .375rem;
  max-width: 44rem;
  margin: .875rem 0;
  display: flex;
}

.field input, .field select, .field textarea {
  width: 100%;
}

.field textarea {
  font-family: ui-monospace, monospace;
  font-size: 13px;
}

.field > label, .field-label-row label {
  color: var(--text-color-kumo-default);
  font-size: 13px;
}

.field-label-row {
  flex-wrap: wrap;
  align-items: baseline;
  gap: .25rem .75rem;
  display: flex;
}

.field-label-row .text-button {
  min-height: 1.5rem;
  padding: 0;
  font-size: 13px;
}

.table-wrap {
  overflow: auto;
}

table {
  border-collapse: collapse;
  width: 100%;
  font-size: 13px;
}

th, td {
  text-align: left;
  border-bottom: 1px solid var(--color-kumo-hairline);
  overflow-wrap: anywhere;
  max-width: 300px;
  padding: .5rem .625rem;
}

th {
  white-space: nowrap;
  color: var(--text-color-kumo-subtle);
  font-weight: 500;
}

.step-list {
  --step-tree-indent: var(--occ-lamp-column);
  background: var(--color-kumo-base);
  min-width: 0;
  box-shadow: 0 0 0 1px var(--color-kumo-line), 0 1px 2px #0000000a;
  border-radius: .75rem;
  flex-direction: column;
  display: flex;
  overflow: hidden;
}

.step-tree-item {
  min-width: 0;
  position: relative;
}

.step-tree-item + .step-tree-item {
  border-top: 1px solid var(--color-kumo-hairline);
}

.step-tree-connectors {
  z-index: 1;
  pointer-events: none;
  color: color-mix(in srgb, light-dark(var(--color-neutral-500, oklch(55.6% 0 0)), var(--color-neutral-400, oklch(70.8% 0 0))) 55%, transparent);
  position: absolute;
  inset: 0;
}

@supports (color: color-mix(in lab, red, red)) {
  .step-tree-connectors {
    color: color-mix(in srgb, var(--text-color-kumo-subtle) 55%, transparent);
  }
}

.step-tree-connectors {
  --rail-x: calc(1rem + var(--occ-time-column) + .75rem);
}

.step-tree-line, .step-tree-stem {
  left: calc(var(--rail-x) + (var(--level) + .5) * var(--step-tree-indent));
  border-left: 1.5px solid;
  position: absolute;
  top: 0;
  bottom: 0;
}

.step-tree-line.step-tree-last {
  bottom: calc(100% - 1.5rem);
}

.step-tree-branch:after {
  content: "";
  width: calc(var(--step-tree-indent) * .5 + .125rem);
  border-top: 1.5px solid;
  position: absolute;
  top: 1.5rem;
  left: 0;
}

.step-tree-stem {
  top: 2rem;
  bottom: 0;
}

.step-card {
  background: none;
  min-width: 0;
  position: relative;
}

.step-row, .step-row:not([data-kumo-part]) {
  grid-template-columns: var(--occ-time-column) calc(var(--occ-lamp-column) * (var(--depth) + 1)) minmax(0, 1fr) auto;
  width: 100%;
  min-height: 4.25rem;
  box-shadow: none;
  text-align: left;
  background: none;
  border-radius: 0;
  align-items: start;
  column-gap: .75rem;
  padding: .875rem 1rem;
  font-weight: 400;
  transition: background-color .12s;
  display: grid;
}

.step-row:not(:disabled):hover {
  background: var(--color-kumo-elevated);
}

.step-row:disabled {
  opacity: 1;
  cursor: default;
}

.step-row[aria-expanded="true"] {
  background: var(--color-kumo-elevated);
  box-shadow: inset 0 -1px 0 var(--color-kumo-hairline);
}

.step-time {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  flex-direction: column;
  padding-top: .0625rem;
  display: flex;
}

.step-time-primary {
  color: var(--text-color-kumo-strong);
  align-items: center;
  gap: .25rem;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.35;
  display: inline-flex;
}

.step-time-primary ha-icon {
  --mdc-icon-size: 15px;
  color: var(--text-color-kumo-subtle);
}

.step-time-secondary {
  color: var(--text-color-kumo-subtle);
  font-size: 12px;
  line-height: 1.4;
}

.step-time[data-kind="after"] .step-time-primary {
  color: var(--text-color-kumo-default);
  font-weight: 500;
}

.step-lamp {
  z-index: 2;
  width: var(--occ-lamp-column);
  justify-self: end;
  place-items: center;
  height: 1.25rem;
  display: grid;
  position: relative;
}

.step-lamp:before {
  content: "";
  background: var(--color-kumo-base);
  width: .625rem;
  height: .75rem;
  box-shadow: inset 0 0 0 1.5px var(--text-color-kumo-subtle);
  border-radius: 2px;
}

.step-lamp[data-lamp="on"]:before {
  background: var(--occ-lamp);
  box-shadow: 0 0 0 3px var(--occ-lamp), 0 0 14px 2px var(--occ-lamp-glow);
}

@supports (color: color-mix(in lab, red, red)) {
  .step-lamp[data-lamp="on"]:before {
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--occ-lamp) 22%, transparent), 0 0 14px 2px var(--occ-lamp-glow);
  }
}

.step-lamp[data-lamp="mixed"]:before {
  background: linear-gradient(to bottom, var(--occ-lamp) 0 50%, var(--color-kumo-base) 50%);
  box-shadow: inset 0 0 0 1.5px var(--occ-lamp);
}

.step-disabled .step-lamp:before {
  box-shadow: inset 0 0 0 1.5px var(--color-kumo-line);
  background: none;
}

.step-row-content {
  flex-direction: column;
  gap: .125rem;
  min-width: 0;
  display: flex;
}

.step-row-heading {
  flex-wrap: wrap;
  align-items: center;
  gap: .5rem;
  display: flex;
}

.step-row strong {
  color: var(--text-color-kumo-strong);
  overflow-wrap: anywhere;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.35;
}

.step-row-content .hint {
  overflow-wrap: anywhere;
  font-size: 13px;
}

.step-row-aside {
  align-items: center;
  gap: .5rem;
  padding-top: .125rem;
  display: flex;
}

.step-row-days {
  color: var(--text-color-kumo-subtle);
  white-space: nowrap;
  font-size: 12px;
}

.step-chevron {
  --mdc-icon-size: 18px;
  color: var(--text-color-kumo-subtle);
  transition: transform .15s;
}

.step-row[aria-expanded="true"] .step-chevron {
  transform: rotate(90deg);
}

.step-status-badge {
  background: var(--color-kumo-fill);
  color: var(--text-color-kumo-subtle);
  white-space: nowrap;
  border-radius: 999px;
  padding: .0625rem .5rem;
  font-size: 11px;
  font-weight: 500;
  line-height: 1.5;
}

.step-card.step-disabled .step-row strong, .step-card.step-disabled .step-time-primary {
  color: var(--text-color-kumo-subtle);
}

.step-card.step-warning {
  background: var(--color-kumo-warning-tint);
  box-shadow: inset 3px 0 0 var(--color-kumo-warning);
}

.step-card.step-warning .step-row:not(:disabled):hover {
  background: light-dark(#fa890014, #db680914);
}

@supports (color: color-mix(in lab, red, red)) {
  .step-card.step-warning .step-row:not(:disabled):hover {
    background: color-mix(in srgb, var(--color-kumo-warning) 8%, transparent);
  }
}

.step-row-warning {
  color: var(--text-color-kumo-default);
  overflow-wrap: anywhere;
  align-items: flex-start;
  gap: .375rem;
  margin-top: .25rem;
  font-size: 13px;
  display: flex;
}

.step-row-warning ha-icon {
  --mdc-icon-size: 16px;
  color: var(--color-kumo-warning);
  flex-shrink: 0;
  margin-top: .0625rem;
}

.step-warning-message {
  display: block;
}

.entity-conflict {
  background: var(--color-kumo-warning-tint);
  box-shadow: inset 3px 0 0 var(--color-kumo-warning);
}

.entity-conflict-message {
  color: var(--text-color-kumo-warning);
  overflow-wrap: anywhere;
}

.ledger-footer {
  border-top: 1px solid var(--color-kumo-hairline);
  background: var(--color-kumo-elevated);
  flex-wrap: wrap;
  gap: .5rem;
  padding: .75rem 1rem;
  display: flex;
}

.step-empty {
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
  padding: 2.5rem 2rem;
  display: flex;
}

.step-empty h2 {
  font-size: 1.25rem;
}

.step-empty p {
  max-width: 34rem;
  margin: 0;
}

.empty-steps {
  color: var(--text-color-kumo-subtle);
  font-size: 13px;
}

.activity-add-buttons {
  flex-wrap: wrap;
  gap: .5rem;
  display: flex;
}

.activity-intro {
  margin: 0 0 1rem;
}

.activity-intro h2 {
  font-size: 1rem;
}

.activity-intro p {
  max-width: 68ch;
  margin: .25rem 0 0;
  font-size: 13px;
}

.page-heading {
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  margin: 0 0 1.25rem;
  display: flex;
}

.step-editor, section.step-editor {
  z-index: 2;
  padding: 1.25rem 1.5rem 1.25rem calc(1rem + var(--occ-time-column) + .75rem + var(--occ-lamp-column) + .75rem);
  background: var(--color-kumo-elevated);
  box-shadow: none;
  border-radius: 0;
  margin: 0;
  position: relative;
}

#view > .step-editor, #view > section.step-editor {
  background: var(--color-kumo-base);
  box-shadow: 0 0 0 1px var(--color-kumo-line), 0 1px 2px #0000000a;
  border-radius: .75rem;
  padding: 1.5rem;
}

.step-editor h3 {
  color: var(--text-color-kumo-subtle);
  margin: 0 0 .75rem;
  font-size: 13px;
  font-weight: 600;
}

.step-editor h4 {
  margin: 1rem 0 .5rem;
  font-size: 14px;
  font-weight: 600;
}

.step-editor h3:not(:first-child), .step-editor :not(.editor-sections) > div + h3 {
  margin-top: 1.75rem;
}

.step-editor .field {
  margin: .75rem 0;
}

.step-editor .error {
  font-size: 13px;
}

.step-editor .step-name-editor .field {
  max-width: none;
  margin: 0 0 1.25rem;
}

.step-editor .step-name-editor input {
  min-height: 2.75rem;
  padding: .5rem .75rem;
  font-size: 1.125rem;
  font-weight: 600;
}

.step-editor .editor-sections {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.75rem;
  display: grid;
}

.step-editor .editor-sections > div {
  min-width: 0;
}

.entity-native-selector {
  width: 100%;
  display: block;
}

.builder-footer {
  border-top: 1px solid var(--color-kumo-hairline);
  flex-wrap: wrap;
  align-items: center;
  gap: .5rem;
  margin-top: 1.5rem;
  padding-top: 1rem;
  display: flex;
}

.builder-footer > button:first-child {
  margin-right: auto;
}

.step-editor-actions {
  flex-wrap: wrap;
  gap: .5rem;
  display: flex;
}

.builder-footer .step-editor-actions {
  margin-top: 0;
}

.source-picker {
  position: relative;
}

.source-picker ha-generic-picker {
  width: 100%;
  display: block;
}

.timing-options {
  border: 0;
  margin: 0 0 .75rem;
  padding: 0;
}

.timing-option-row {
  background: var(--color-kumo-recessed);
  max-width: 100%;
  box-shadow: inset 0 0 0 1px var(--color-kumo-hairline);
  border-radius: .625rem;
  grid-auto-columns: minmax(0, 1fr);
  grid-auto-flow: column;
  gap: 2px;
  padding: 3px;
  display: inline-grid;
}

.timing-option {
  min-height: 2rem;
  color: var(--text-color-kumo-subtle);
  white-space: nowrap;
  cursor: pointer;
  border-radius: .5rem;
  justify-content: center;
  align-items: center;
  padding: 0 .875rem;
  font-weight: 500;
  display: flex;
  position: relative;
}

.timing-options input[type="radio"] {
  border-radius: inherit;
  width: 100%;
  height: 100%;
  box-shadow: none;
  opacity: 0;
  background: none;
  position: absolute;
  inset: 0;
}

.timing-option:has(input:checked) {
  background: var(--color-kumo-base);
  color: var(--text-color-kumo-strong);
  box-shadow: 0 0 0 1px var(--color-kumo-line), 0 1px 2px #00000014;
}

.timing-option:has(input:focus-visible) {
  outline: 2px solid var(--color-kumo-focus);
  outline-offset: 1px;
}

.timing-readout {
  background: var(--color-kumo-tint);
  color: var(--text-color-kumo-default);
  border-radius: .5rem;
  align-items: flex-start;
  gap: .5rem;
  margin: 1rem 0 0;
  padding: .625rem .75rem;
  font-size: 13px;
  display: flex;
}

.timing-readout ha-icon {
  --mdc-icon-size: 16px;
  color: var(--text-color-kumo-subtle);
  flex-shrink: 0;
  margin-top: .0625rem;
}

.step-actions-menu {
  background: var(--color-kumo-base);
  width: 15rem;
  max-width: calc(100vw - 2rem);
  max-height: calc(100vh - 2rem);
  color: var(--text-color-kumo-default);
  box-shadow: 0 0 0 1px var(--color-kumo-line), 0 8px 24px #0000002e;
  border: 0;
  border-radius: .625rem;
  margin: 0;
  padding: .375rem;
  position: fixed;
  inset: auto;
  overflow: auto;
}

.step-actions-menu button, .step-actions-menu button:not([data-kumo-part]) {
  width: 100%;
  min-height: 2rem;
  box-shadow: none;
  text-align: left;
  background: none;
  border-radius: .375rem;
  justify-content: flex-start;
  padding: 0 .625rem;
  font-weight: 400;
  display: flex;
}

.step-actions-menu button:not(:disabled):hover, .step-actions-menu button:focus-visible {
  background: var(--color-kumo-tint);
}

.step-actions-menu [role="separator"] {
  border-top: 1px solid var(--color-kumo-hairline);
  margin: .375rem .5rem;
}

.step-exit-dialog, .step-delete-dialog, .step-advanced-dialog {
  background: var(--color-kumo-base);
  width: 28rem;
  max-width: calc(100vw - 2rem);
  max-height: calc(100vh - 2rem);
  color: var(--text-color-kumo-default);
  box-shadow: 0 0 0 1px var(--color-kumo-line), 0 16px 40px #0000003d;
  border: 0;
  border-radius: .75rem;
  margin: auto;
  padding: 1.5rem;
  overflow: auto;
}

.step-exit-dialog::backdrop, .step-delete-dialog::backdrop, .step-advanced-dialog::backdrop {
  background: #0006;
}

.step-exit-dialog h2, .step-delete-dialog h2, .step-advanced-dialog h2 {
  margin: 0 0 .5rem;
}

.step-delete-actions {
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: .5rem;
  margin-top: 1.5rem;
  display: flex;
}

.step-weekdays {
  padding: .75rem 0;
}

.step-weekday-presets {
  flex-wrap: wrap;
  gap: .5rem;
  margin-bottom: 1rem;
  display: flex;
}

.step-weekday-presets button[aria-pressed="true"] {
  background: var(--color-kumo-info-tint);
  box-shadow: 0 0 0 1px var(--color-kumo-brand);
  color: var(--text-color-kumo-brand);
}

.step-weekday-options {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: .5rem;
  display: grid;
}

.step-weekday-option {
  cursor: pointer;
  align-items: center;
  gap: .5rem;
  min-height: 2.25rem;
  display: flex;
}

@media (max-width: 900px) {
  .step-editor .editor-sections {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }

  .step-editor .editor-sections > div + div {
    border-top: 1px solid var(--color-kumo-hairline);
    padding-top: 1.25rem;
  }

  .step-editor, section.step-editor {
    padding-left: 1.5rem;
  }
}

@media (max-width: 600px) {
  .occ-root {
    --occ-time-column: 5.5rem;
    --occ-lamp-column: 1.125rem;
  }

  main {
    padding: 1rem .75rem 3rem;
  }

  .panel-header {
    margin-bottom: 1rem;
  }

  nav {
    width: 100%;
    display: flex;
  }

  nav button, nav button:not([data-kumo-part]) {
    flex: 1;
    padding: 0 .5rem;
  }

  section {
    padding: 1rem;
  }

  .step-row, .step-row:not([data-kumo-part]) {
    column-gap: .5rem;
    padding: .75rem;
  }

  .step-tree-connectors {
    --rail-x: calc(.75rem + var(--occ-time-column) + .5rem);
  }

  .step-time-primary {
    font-size: 14px;
  }

  .step-row-days {
    display: none;
  }

  .step-editor, section.step-editor, #view > .step-editor, #view > section.step-editor {
    padding: 1rem;
  }

  .builder-footer {
    gap: .375rem;
  }

  .step-empty {
    padding: 1.5rem 1.25rem;
  }

  .ledger-footer {
    padding: .75rem;
  }
}

.settings-heading {
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: .5rem 1rem;
  margin-bottom: .25rem;
  display: flex;
}

.settings-heading h2 {
  margin: 0;
}

.setting-row {
  border-top: 1px solid var(--color-kumo-hairline);
  grid-template-columns: minmax(0, 1fr) minmax(0, 24rem);
  align-items: center;
  gap: .5rem 2rem;
  margin: 0;
  padding: 1rem 0;
  font-weight: 400;
  display: grid;
}

.settings-heading + .setting-row {
  border-top: 0;
}

label.setting-row {
  cursor: pointer;
}

label.setting-row > input.switch {
  justify-self: end;
}

.setting-row-stacked {
  grid-template-columns: minmax(0, 1fr);
}

.setting-text {
  flex-direction: column;
  gap: .125rem;
  min-width: 0;
  display: flex;
}

.setting-label {
  color: var(--text-color-kumo-strong);
  margin: 0;
  font-weight: 500;
}

.setting-hint {
  max-width: 60ch;
  color: var(--text-color-kumo-subtle);
  font-size: 13px;
}

.setting-control {
  flex-direction: column;
  gap: .25rem;
  min-width: 0;
  display: flex;
}

.setting-control ha-selector {
  display: block;
}

.setting-control:has( > .delay-input) {
  align-items: flex-end;
}

input[type="file"] {
  max-width: 100%;
  color: var(--text-color-kumo-subtle);
  font-size: 13px;
}

input[type="file"]::file-selector-button {
  background: var(--color-kumo-base);
  height: 2rem;
  color: var(--text-color-kumo-default);
  box-shadow: 0 0 0 1px var(--color-kumo-line);
  font: inherit;
  cursor: pointer;
  border: 0;
  border-radius: .5rem;
  margin-right: .75rem;
  padding: 0 .75rem;
  font-weight: 500;
}

@media (max-width: 700px) {
  .setting-row {
    grid-template-columns: minmax(0, 1fr);
    gap: .5rem;
  }

  label.setting-row {
    grid-template-columns: minmax(0, 1fr) auto;
  }

  .setting-control:has( > .delay-input) {
    align-items: flex-start;
  }
}

@property --tw-rotate-x {
  syntax: "*";
  inherits: false
}

@property --tw-rotate-y {
  syntax: "*";
  inherits: false
}

@property --tw-rotate-z {
  syntax: "*";
  inherits: false
}

@property --tw-skew-x {
  syntax: "*";
  inherits: false
}

@property --tw-skew-y {
  syntax: "*";
  inherits: false
}

@property --tw-border-style {
  syntax: "*";
  inherits: false;
  initial-value: solid;
}

@property --tw-gradient-position {
  syntax: "*";
  inherits: false
}

@property --tw-gradient-from {
  syntax: "<color>";
  inherits: false;
  initial-value: #0000;
}

@property --tw-gradient-via {
  syntax: "<color>";
  inherits: false;
  initial-value: #0000;
}

@property --tw-gradient-to {
  syntax: "<color>";
  inherits: false;
  initial-value: #0000;
}

@property --tw-gradient-stops {
  syntax: "*";
  inherits: false
}

@property --tw-gradient-via-stops {
  syntax: "*";
  inherits: false
}

@property --tw-gradient-from-position {
  syntax: "<length-percentage>";
  inherits: false;
  initial-value: 0%;
}

@property --tw-gradient-via-position {
  syntax: "<length-percentage>";
  inherits: false;
  initial-value: 50%;
}

@property --tw-gradient-to-position {
  syntax: "<length-percentage>";
  inherits: false;
  initial-value: 100%;
}

@property --tw-leading {
  syntax: "*";
  inherits: false
}

@property --tw-font-weight {
  syntax: "*";
  inherits: false
}

@property --tw-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}

@property --tw-shadow-color {
  syntax: "*";
  inherits: false
}

@property --tw-shadow-alpha {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 100%;
}

@property --tw-inset-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}

@property --tw-inset-shadow-color {
  syntax: "*";
  inherits: false
}

@property --tw-inset-shadow-alpha {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 100%;
}

@property --tw-ring-color {
  syntax: "*";
  inherits: false
}

@property --tw-ring-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}

@property --tw-inset-ring-color {
  syntax: "*";
  inherits: false
}

@property --tw-inset-ring-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}

@property --tw-ring-inset {
  syntax: "*";
  inherits: false
}

@property --tw-ring-offset-width {
  syntax: "<length>";
  inherits: false;
  initial-value: 0;
}

@property --tw-ring-offset-color {
  syntax: "*";
  inherits: false;
  initial-value: #fff;
}

@property --tw-ring-offset-shadow {
  syntax: "*";
  inherits: false;
  initial-value: 0 0 #0000;
}

@property --tw-outline-style {
  syntax: "*";
  inherits: false;
  initial-value: solid;
}

@property --tw-blur {
  syntax: "*";
  inherits: false
}

@property --tw-brightness {
  syntax: "*";
  inherits: false
}

@property --tw-contrast {
  syntax: "*";
  inherits: false
}

@property --tw-grayscale {
  syntax: "*";
  inherits: false
}

@property --tw-hue-rotate {
  syntax: "*";
  inherits: false
}

@property --tw-invert {
  syntax: "*";
  inherits: false
}

@property --tw-opacity {
  syntax: "*";
  inherits: false
}

@property --tw-saturate {
  syntax: "*";
  inherits: false
}

@property --tw-sepia {
  syntax: "*";
  inherits: false
}

@property --tw-drop-shadow {
  syntax: "*";
  inherits: false
}

@property --tw-drop-shadow-color {
  syntax: "*";
  inherits: false
}

@property --tw-drop-shadow-alpha {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 100%;
}

@property --tw-drop-shadow-size {
  syntax: "*";
  inherits: false
}
`;

// node_modules/.pnpm/esm-env@1.2.2/node_modules/esm-env/dev-fallback.js
var node_env = globalThis.process?.env?.NODE_ENV;
var dev_fallback_default =
  node_env && !node_env.toLowerCase().startsWith("prod");

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/shared/utils.js
var is_array = Array.isArray;
var index_of = Array.prototype.indexOf;
var includes = Array.prototype.includes;
var array_from = Array.from;
var object_keys = Object.keys;
var define_property = Object.defineProperty;
var get_descriptor = Object.getOwnPropertyDescriptor;
var get_descriptors = Object.getOwnPropertyDescriptors;
var object_prototype = Object.prototype;
var array_prototype = Array.prototype;
var get_prototype_of = Object.getPrototypeOf;
var is_extensible = Object.isExtensible;
function is_function(thing) {
  return typeof thing === "function";
}
var noop = () => {};
function run_all(arr) {
  for (var i = 0; i < arr.length; i++) {
    arr[i]();
  }
}
function deferred() {
  var resolve;
  var reject;
  var promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}
function fallback(value, fallback2, lazy = false) {
  return value === void 0
    ? lazy
      ? /** @type {() => V} */
        fallback2()
      : /** @type {V} */
        fallback2
    : value;
}
function to_array(value, n) {
  if (Array.isArray(value)) {
    return value;
  }
  if (n === void 0) {
    return Array.from(value);
  }
  if (!(Symbol.iterator in Object(value))) {
    const length = Math.min(
      n,
      /** @type {ArrayLike<T>} */
      value.length,
    );
    return Array.from(
      { length },
      (_, i) =>
        /** @type {ArrayLike<T>} */
        value[i],
    );
  }
  const array = [];
  for (const element2 of /** @type {Iterable<T>} */
  value) {
    array.push(element2);
    if (array.length === n) break;
  }
  return array;
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/constants.js
var DERIVED = 1 << 1;
var EFFECT = 1 << 2;
var RENDER_EFFECT = 1 << 3;
var MANAGED_EFFECT = 1 << 24;
var BLOCK_EFFECT = 1 << 4;
var BRANCH_EFFECT = 1 << 5;
var ROOT_EFFECT = 1 << 6;
var BOUNDARY_EFFECT = 1 << 7;
var PAUSED = 1 << 8;
var CONNECTED = 1 << 9;
var CLEAN = 1 << 10;
var DIRTY = 1 << 11;
var MAYBE_DIRTY = 1 << 12;
var INERT = 1 << 13;
var DESTROYED = 1 << 14;
var REACTION_RAN = 1 << 15;
var DESTROYING = 1 << 25;
var EFFECT_TRANSPARENT = 1 << 16;
var EAGER_EFFECT = 1 << 17;
var HEAD_EFFECT = 1 << 18;
var EFFECT_PRESERVED = 1 << 19;
var USER_EFFECT = 1 << 20;
var EFFECT_OFFSCREEN = 1 << 25;
var REACTION_IS_UPDATING = 1 << 21;
var ASYNC = 1 << 22;
var ERROR_VALUE = 1 << 23;
var HAS_ABORT_CONTROLLER = 1 << 27;
var ASSIGNED = 1 << 26;
var STATE_SYMBOL = /* @__PURE__ */ Symbol("$state");
var COMPONENT_SYMBOL = /* @__PURE__ */ Symbol("component");
var LEGACY_PROPS = /* @__PURE__ */ Symbol("legacy props");
var PROXY_PATH_SYMBOL = /* @__PURE__ */ Symbol("proxy path");
var ATTRIBUTES_CACHE = /* @__PURE__ */ Symbol("attributes");
var CLASS_CACHE = /* @__PURE__ */ Symbol("class");
var STYLE_CACHE = /* @__PURE__ */ Symbol("style");
var TEXT_CACHE = /* @__PURE__ */ Symbol("text");
var FORM_RESET_HANDLER = /* @__PURE__ */ Symbol("form reset");
var HMR_ANCHOR = /* @__PURE__ */ Symbol("hmr anchor");
var STALE_REACTION = new (class StaleReactionError extends Error {
  name = "StaleReactionError";
  message =
    "The reaction that called `getAbortSignal()` was re-run or destroyed";
})();
var IS_XHTML =
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType &&
  /* @__PURE__ */ globalThis.document.contentType.includes("xml");
var ELEMENT_NODE = 1;
var TEXT_NODE = 3;
var COMMENT_NODE = 8;
var DOCUMENT_FRAGMENT_NODE = 11;
var CUSTOM_RENDERER_NODE_TYPE_MAP =
  /** @type {const} */
  {
    fragment: DOCUMENT_FRAGMENT_NODE,
    element: ELEMENT_NODE,
    text: TEXT_NODE,
    comment: COMMENT_NODE,
  };

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/constants.js
var EACH_ITEM_REACTIVE = 1;
var EACH_INDEX_REACTIVE = 1 << 1;
var EACH_IS_CONTROLLED = 1 << 2;
var EACH_IS_ANIMATED = 1 << 3;
var EACH_ITEM_IMMUTABLE = 1 << 4;
var PROPS_IS_IMMUTABLE = 1;
var PROPS_IS_RUNES = 1 << 1;
var PROPS_IS_UPDATED = 1 << 2;
var PROPS_IS_BINDABLE = 1 << 3;
var PROPS_IS_LAZY_INITIAL = 1 << 4;
var TRANSITION_OUT = 1 << 1;
var TRANSITION_GLOBAL = 1 << 2;
var TEMPLATE_FRAGMENT = 1;
var TEMPLATE_USE_SVG = 1 << 2;
var TEMPLATE_USE_MATHML = 1 << 3;
var HYDRATION_START = "[";
var HYDRATION_START_ELSE = "[!";
var HYDRATION_START_FAILED = "[?";
var HYDRATION_END = "]";
var HYDRATION_ERROR = {};
var ELEMENT_PRESERVE_ATTRIBUTE_CASE = 1 << 1;
var ELEMENT_IS_INPUT = 1 << 2;
var UNINITIALIZED = /* @__PURE__ */ Symbol("uninitialized");
var FILENAME = /* @__PURE__ */ Symbol("filename");
var NAMESPACE_HTML = "http://www.w3.org/1999/xhtml";
var NAMESPACE_SVG = "http://www.w3.org/2000/svg";
var ATTACHMENT_KEY = "@attach";

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/warnings.js
var bold = "font-weight: bold";
var normal = "font-weight: normal";
function await_reactivity_loss(name) {
  if (dev_fallback_default) {
    console.warn(
      `%c[svelte] await_reactivity_loss
%cDetected reactivity loss when reading \`${name}\`. This happens when state is read in an async function after an earlier \`await\`
https://svelte.dev/e/await_reactivity_loss`,
      bold,
      normal,
    );
  } else {
    console.warn(`https://svelte.dev/e/await_reactivity_loss`);
  }
}
function await_waterfall(name, location2) {
  if (dev_fallback_default) {
    console.warn(
      `%c[svelte] await_waterfall
%cAn async derived, \`${name}\` (${location2}) was not read immediately after it resolved. This often indicates an unnecessary waterfall, which can slow down your app
https://svelte.dev/e/await_waterfall`,
      bold,
      normal,
    );
  } else {
    console.warn(`https://svelte.dev/e/await_waterfall`);
  }
}
function derived_inert() {
  if (dev_fallback_default) {
    console.warn(
      `%c[svelte] derived_inert
%cReading a derived belonging to a now-destroyed effect may result in stale values
https://svelte.dev/e/derived_inert`,
      bold,
      normal,
    );
  } else {
    console.warn(`https://svelte.dev/e/derived_inert`);
  }
}
function hydration_attribute_changed(attribute, html2, value) {
  if (dev_fallback_default) {
    console.warn(
      `%c[svelte] hydration_attribute_changed
%cThe \`${attribute}\` attribute on \`${html2}\` changed its value between server and client renders. The client value, \`${value}\`, will be ignored in favour of the server value
https://svelte.dev/e/hydration_attribute_changed`,
      bold,
      normal,
    );
  } else {
    console.warn(`https://svelte.dev/e/hydration_attribute_changed`);
  }
}
function hydration_mismatch(location2) {
  if (dev_fallback_default) {
    console.warn(
      `%c[svelte] hydration_mismatch
%c${location2 ? `Hydration failed because the initial UI does not match what was rendered on the server. The error occurred near ${location2}` : "Hydration failed because the initial UI does not match what was rendered on the server"}
https://svelte.dev/e/hydration_mismatch`,
      bold,
      normal,
    );
  } else {
    console.warn(`https://svelte.dev/e/hydration_mismatch`);
  }
}
function lifecycle_double_unmount() {
  if (dev_fallback_default) {
    console.warn(
      `%c[svelte] lifecycle_double_unmount
%cTried to unmount a component that was not mounted
https://svelte.dev/e/lifecycle_double_unmount`,
      bold,
      normal,
    );
  } else {
    console.warn(`https://svelte.dev/e/lifecycle_double_unmount`);
  }
}
function select_multiple_invalid_value() {
  if (dev_fallback_default) {
    console.warn(
      `%c[svelte] select_multiple_invalid_value
%cThe \`value\` property of a \`<select multiple>\` element should be an array, but it received a non-array value. The selection will be kept as is.
https://svelte.dev/e/select_multiple_invalid_value`,
      bold,
      normal,
    );
  } else {
    console.warn(`https://svelte.dev/e/select_multiple_invalid_value`);
  }
}
function state_proxy_equality_mismatch(operator) {
  if (dev_fallback_default) {
    console.warn(
      `%c[svelte] state_proxy_equality_mismatch
%cReactive \`$state(...)\` proxies and the values they proxy have different identities. Because of this, comparisons with \`${operator}\` will produce unexpected results
https://svelte.dev/e/state_proxy_equality_mismatch`,
      bold,
      normal,
    );
  } else {
    console.warn(`https://svelte.dev/e/state_proxy_equality_mismatch`);
  }
}
function svelte_boundary_reset_noop() {
  if (dev_fallback_default) {
    console.warn(
      `%c[svelte] svelte_boundary_reset_noop
%cA \`<svelte:boundary>\` \`reset\` function only resets the boundary the first time it is called
https://svelte.dev/e/svelte_boundary_reset_noop`,
      bold,
      normal,
    );
  } else {
    console.warn(`https://svelte.dev/e/svelte_boundary_reset_noop`);
  }
}
function svelte_element_invalid_namespace(tag2) {
  if (dev_fallback_default) {
    console.warn(
      `%c[svelte] svelte_element_invalid_namespace
%c\`<svelte:element this={'${tag2}'}>\` will be created without the SVG namespace. Add an \`xmlns="http://www.w3.org/2000/svg"\` attribute to this element or an ancestor \`<svelte:element>\`
https://svelte.dev/e/svelte_element_invalid_namespace`,
      bold,
      normal,
    );
  } else {
    console.warn(`https://svelte.dev/e/svelte_element_invalid_namespace`);
  }
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/hydration.js
var hydrating = false;
function set_hydrating(value) {
  hydrating = value;
}
var hydrate_node;
function set_hydrate_node(node) {
  if (node === null) {
    hydration_mismatch();
    throw HYDRATION_ERROR;
  }
  return (hydrate_node = node);
}
function hydrate_next() {
  return set_hydrate_node(get_next_sibling(hydrate_node));
}
function reset(node) {
  if (!hydrating) return;
  if (get_next_sibling(hydrate_node) !== null) {
    hydration_mismatch();
    throw HYDRATION_ERROR;
  }
  hydrate_node = node;
}
function next(count = 1) {
  if (hydrating) {
    var i = count;
    var node = hydrate_node;
    while (i--) {
      node = /** @type {TemplateNode} */ get_next_sibling(node);
    }
    hydrate_node = node;
  }
}
function skip_nodes(remove = true) {
  var depth2 = 0;
  var node = hydrate_node;
  while (true) {
    if (node_type(node) === COMMENT_NODE) {
      var data = get_node_value(node) ?? "";
      if (data === HYDRATION_END) {
        if (depth2 === 0) return node;
        depth2 -= 1;
      } else if (
        data === HYDRATION_START ||
        data === HYDRATION_START_ELSE || // "[?" followed by the serialized error, for failed boundaries
        data.startsWith(HYDRATION_START_FAILED) || // "[1", "[2", etc. for if blocks
        (data[0] === "[" && !isNaN(Number(data.slice(1))))
      ) {
        depth2 += 1;
      }
    }
    var next2 =
      /** @type {TemplateNode} */
      get_next_sibling(node);
    if (remove) remove_node(node);
    node = next2;
  }
}
function read_hydration_instruction(node) {
  if (!node || node_type(node) !== COMMENT_NODE) {
    hydration_mismatch();
    throw HYDRATION_ERROR;
  }
  return get_node_value(node) ?? "";
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/reactivity/equality.js
function equals(value) {
  return value === this.v;
}
function safe_not_equal(a, b) {
  return a != a
    ? b == b
    : a !== b ||
        (a !== null && typeof a === "object") ||
        typeof a === "function";
}
function safe_equals(value) {
  return !safe_not_equal(value, this.v);
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/shared/errors.js
function invalid_snippet() {
  if (dev_fallback_default) {
    const error = new Error(`invalid_snippet
Could not \`{@render}\` a non-snippet value
https://svelte.dev/e/invalid_snippet`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/invalid_snippet`);
  }
}
function invalid_snippet_nullish() {
  if (dev_fallback_default) {
    const error = new Error(`invalid_snippet_nullish
Could not \`{@render}\` snippet due to the expression being \`null\` or \`undefined\`. Consider using optional chaining \`{@render snippet?.()}\`
https://svelte.dev/e/invalid_snippet_nullish`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/invalid_snippet_nullish`);
  }
}
function invariant_violation(message) {
  if (dev_fallback_default) {
    const error = new Error(`invariant_violation
An invariant violation occurred, meaning Svelte's internal assumptions were flawed. This is a bug in Svelte, not your app \u2014 please open an issue at https://github.com/sveltejs/svelte, citing the following message: "${message}"
https://svelte.dev/e/invariant_violation`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/invariant_violation`);
  }
}
function lifecycle_outside_component(name) {
  if (dev_fallback_default) {
    const error = new Error(`lifecycle_outside_component
\`${name}(...)\` can only be used during component initialisation
https://svelte.dev/e/lifecycle_outside_component`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/lifecycle_outside_component`);
  }
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/errors.js
function custom_renderer_unsupported_operation(operation) {
  if (dev_fallback_default) {
    const error = new Error(`custom_renderer_unsupported_operation
\`${operation}\` is not supported when rendering with a custom renderer
https://svelte.dev/e/custom_renderer_unsupported_operation`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(
      `https://svelte.dev/e/custom_renderer_unsupported_operation`,
    );
  }
}
function derived_references_self() {
  if (dev_fallback_default) {
    const error = new Error(`derived_references_self
A derived value cannot reference itself recursively
https://svelte.dev/e/derived_references_self`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/derived_references_self`);
  }
}
function each_key_duplicate(a, b, value) {
  if (dev_fallback_default) {
    const error = new Error(`each_key_duplicate
${value ? `Keyed each block has duplicate key \`${value}\` at indexes ${a} and ${b}` : `Keyed each block has duplicate key at indexes ${a} and ${b}`}
https://svelte.dev/e/each_key_duplicate`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/each_key_duplicate`);
  }
}
function each_key_volatile(index2, a, b) {
  if (dev_fallback_default) {
    const error = new Error(`each_key_volatile
Keyed each block has key that is not idempotent \u2014 the key for item at index ${index2} was \`${a}\` but is now \`${b}\`. Keys must be the same each time for a given item
https://svelte.dev/e/each_key_volatile`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/each_key_volatile`);
  }
}
function effect_in_teardown(rune) {
  if (dev_fallback_default) {
    const error = new Error(`effect_in_teardown
\`${rune}\` cannot be used inside an effect cleanup function
https://svelte.dev/e/effect_in_teardown`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/effect_in_teardown`);
  }
}
function effect_in_unowned_derived() {
  if (dev_fallback_default) {
    const error = new Error(`effect_in_unowned_derived
Effect cannot be created inside a \`$derived\` value that was not itself created inside an effect
https://svelte.dev/e/effect_in_unowned_derived`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/effect_in_unowned_derived`);
  }
}
function effect_orphan(rune) {
  if (dev_fallback_default) {
    const error = new Error(`effect_orphan
\`${rune}\` can only be used inside an effect (e.g. during component initialisation)
https://svelte.dev/e/effect_orphan`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/effect_orphan`);
  }
}
function effect_update_depth_exceeded() {
  if (dev_fallback_default) {
    const error = new Error(`effect_update_depth_exceeded
Maximum update depth exceeded. This typically indicates that an effect reads and writes the same piece of state
https://svelte.dev/e/effect_update_depth_exceeded`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/effect_update_depth_exceeded`);
  }
}
function hydration_failed() {
  if (dev_fallback_default) {
    const error = new Error(`hydration_failed
Failed to hydrate the application
https://svelte.dev/e/hydration_failed`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/hydration_failed`);
  }
}
function invalid_bundler_config() {
  if (dev_fallback_default) {
    const error = new Error(`invalid_bundler_config
Svelte's DOM operations have not been initialized. This can happen if a bundler incorrectly removes side-effect-only imports. Check the \`sideEffects\` setting in your package.json
https://svelte.dev/e/invalid_bundler_config`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/invalid_bundler_config`);
  }
}
function props_invalid_value(key2) {
  if (dev_fallback_default) {
    const error = new Error(`props_invalid_value
Cannot do \`bind:${key2}={undefined}\` when \`${key2}\` has a fallback value
https://svelte.dev/e/props_invalid_value`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/props_invalid_value`);
  }
}
function props_rest_readonly(property) {
  if (dev_fallback_default) {
    const error = new Error(`props_rest_readonly
Rest element properties of \`$props()\` such as \`${property}\` are readonly
https://svelte.dev/e/props_rest_readonly`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/props_rest_readonly`);
  }
}
function rune_outside_svelte(rune) {
  if (dev_fallback_default) {
    const error = new Error(`rune_outside_svelte
The \`${rune}\` rune is only available inside \`.svelte\` and \`.svelte.js/ts\` files
https://svelte.dev/e/rune_outside_svelte`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/rune_outside_svelte`);
  }
}
function state_descriptors_fixed() {
  if (dev_fallback_default) {
    const error = new Error(`state_descriptors_fixed
Property descriptors defined on \`$state\` objects must contain \`value\` and always be \`enumerable\`, \`configurable\` and \`writable\`.
https://svelte.dev/e/state_descriptors_fixed`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/state_descriptors_fixed`);
  }
}
function state_prototype_fixed() {
  if (dev_fallback_default) {
    const error = new Error(`state_prototype_fixed
Cannot set prototype of \`$state\` object
https://svelte.dev/e/state_prototype_fixed`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/state_prototype_fixed`);
  }
}
function state_unsafe_mutation() {
  if (dev_fallback_default) {
    const error = new Error(`state_unsafe_mutation
Updating state inside \`$derived(...)\`, \`$inspect(...)\` or a template expression is forbidden. If the value should not be reactive, declare it without \`$state\`
https://svelte.dev/e/state_unsafe_mutation`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/state_unsafe_mutation`);
  }
}
function svelte_boundary_reset_onerror() {
  if (dev_fallback_default) {
    const error = new Error(`svelte_boundary_reset_onerror
A \`<svelte:boundary>\` \`reset\` function cannot be called while an error is still being handled
https://svelte.dev/e/svelte_boundary_reset_onerror`);
    error.name = "Svelte error";
    throw error;
  } else {
    throw new Error(`https://svelte.dev/e/svelte_boundary_reset_onerror`);
  }
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/flags/index.js
var async_mode_flag = false;
var legacy_mode_flag = false;
var tracing_mode_flag = false;
var custom_renderers_flag = false;

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/task.js
var micro_tasks = [];
function run_micro_tasks() {
  var tasks = micro_tasks;
  micro_tasks = [];
  run_all(tasks);
}
function queue_micro_task(fn) {
  if (micro_tasks.length === 0 && !is_flushing_sync) {
    var tasks = micro_tasks;
    queueMicrotask(() => {
      if (tasks === micro_tasks) run_micro_tasks();
    });
  }
  micro_tasks.push(fn);
}
function flush_tasks() {
  while (micro_tasks.length > 0) {
    run_micro_tasks();
  }
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/reactivity/status.js
var STATUS_MASK = ~(DIRTY | MAYBE_DIRTY | CLEAN);
function set_signal_status(signal, status) {
  signal.f = (signal.f & STATUS_MASK) | status;
}
function update_derived_status(derived3) {
  if ((derived3.f & CONNECTED) !== 0 || derived3.edges === null) {
    set_signal_status(derived3, CLEAN);
  } else {
    set_signal_status(derived3, MAYBE_DIRTY);
  }
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/shared/dev.js
function get_error(label2) {
  const error = new Error();
  const stack2 = get_stack();
  if (stack2.length === 0) {
    return null;
  }
  stack2.unshift("\n");
  define_property(error, "stack", {
    value: stack2.join("\n"),
  });
  define_property(error, "name", {
    value: label2,
  });
  return (
    /** @type {Error & { stack: string }} */
    error
  );
}
function get_stack() {
  const limit = Error.stackTraceLimit;
  Error.stackTraceLimit = Infinity;
  const stack2 = new Error().stack;
  Error.stackTraceLimit = limit;
  if (!stack2) return [];
  const lines = stack2.split("\n");
  const new_lines = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const posixified = line.replaceAll("\\", "/");
    if (line.trim() === "Error") {
      continue;
    }
    if (line.includes("validate_each_keys")) {
      return [];
    }
    if (
      posixified.includes("svelte/src/internal") ||
      posixified.includes("node_modules/.vite")
    ) {
      continue;
    }
    new_lines.push(line);
  }
  return new_lines;
}
function invariant(condition, message) {
  if (!dev_fallback_default) {
    throw new Error("invariant(...) was not guarded by if (DEV)");
  }
  if (!condition) invariant_violation(message);
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/context.js
var component_context = null;
function set_component_context(context) {
  component_context = context;
}
var dev_stack = null;
function set_dev_stack(stack2) {
  dev_stack = stack2;
}
var dev_current_component_function = null;
function set_dev_current_component_function(fn) {
  dev_current_component_function = fn;
}
function push(props, runes = false, fn) {
  component_context = {
    p: component_context,
    i: false,
    c: null,
    e: null,
    s: props,
    x: null,
    r:
      /** @type {Effect} */
      active_effect,
    l: legacy_mode_flag && !runes ? { s: null, u: null, $: [] } : null,
  };
  if (dev_fallback_default) {
    component_context.function = fn;
    dev_current_component_function = fn;
  }
}
function pop(component2) {
  var context =
    /** @type {ComponentContext} */
    component_context;
  var effects = context.e;
  if (effects !== null) {
    context.e = null;
    for (var fn of effects) {
      create_user_effect(fn);
    }
  }
  if (component2 !== void 0) {
    context.x = component2;
  }
  context.i = true;
  component_context = context.p;
  if (dev_fallback_default) {
    dev_current_component_function = component_context?.function ?? null;
  }
  return mark_as_component(component2);
}
function mark_as_component(component2 = {}) {
  define_property(component2, COMPONENT_SYMBOL, { value: true });
  return component2;
}
function is_runes() {
  return (
    !legacy_mode_flag ||
    (component_context !== null && component_context.l === null)
  );
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/custom-renderer/state.js
var current_renderer = null;
function set_renderer(value) {
  current_renderer = value;
}
var depth = 0;
var suspended_hydration_at = [];
function push_renderer(value) {
  var previous = current_renderer;
  current_renderer = value;
  depth += 1;
  if (hydrating && value !== null) {
    set_hydrating(false);
    suspended_hydration_at.push(depth);
  }
  return previous;
}
function pop_renderer(previous) {
  if (suspended_hydration_at[suspended_hydration_at.length - 1] === depth) {
    suspended_hydration_at.pop();
    set_hydrating(true);
  }
  depth -= 1;
  current_renderer = previous;
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/reactivity/async.js
function flatten(blockers, sync, async2, fn) {
  var parent =
    /** @type {Effect} */
    active_effect;
  var deriveds = sync.map(is_runes() ? derived : derived_safe_equal);
  if (dev_fallback_default) {
    deriveds.forEach((d, i) => {
      d.label = sync[i]
        .toString()
        .replace("() => ", "")
        .replaceAll("$.eager(() => ", "$state.eager(")
        .replace(/\$\.get\((.+?)\)/g, (_, id) => id);
    });
  }
  if (!async_mode_flag) {
    fn(deriveds);
    return;
  }
  var pending2 = blockers.filter((b) => !b.settled);
  if (pending2.length > 0) {
    var restore = capture();
    var decrement_pending = increment_pending();
    var p =
      pending2.length === 1
        ? pending2[0].promise
        : Promise.all(pending2.map((b) => b.promise));
    p.then(() => {
      if ((parent.f & DESTROYED) !== 0) {
        return;
      }
      restore(pending2[0].run.get_batch());
      try {
        run3();
      } catch (error) {
        invoke_error_boundary(error, parent);
      }
      unset_context();
    }).finally(decrement_pending);
  } else {
    run3();
  }
  function run3() {
    if (blockers.some((b) => b.failed)) return;
    if (async2.length === 0) {
      fn(deriveds);
      return;
    }
    var signals = async2.map((fn2) => async_expression(fn2));
    var effect2 = null;
    block(() => {
      for (var s of signals) {
        if (is_uninitialized(s)) {
          get(s);
          return;
        }
      }
      if (effect2 !== null) {
        current_batch.revalidate_branch(effect2);
      } else {
        effect2 = branch(() => {
          try {
            fn([...deriveds, ...signals]);
          } catch (error) {
            invoke_error_boundary(error, parent);
          }
        });
      }
    }, EFFECT_TRANSPARENT);
  }
}
function capture() {
  var previous_effect =
    /** @type {Effect} */
    active_effect;
  var previous_reaction = active_reaction;
  var previous_component_context = component_context;
  var previous_batch =
    /** @type {Batch} */
    current_batch;
  var previous_renderer = custom_renderers_flag ? current_renderer : null;
  if (dev_fallback_default) {
    var previous_dev_stack = dev_stack;
  }
  return function restore(batch = previous_batch) {
    set_active_effect(previous_effect);
    set_active_reaction(previous_reaction);
    set_component_context(previous_component_context);
    if (custom_renderers_flag) {
      set_renderer(previous_renderer);
    }
    if (batch !== null && (previous_effect.f & DESTROYED) === 0) {
      merge_target(batch).activate();
    }
    if (dev_fallback_default) {
      set_reactivity_loss_tracker(null);
      set_dev_stack(previous_dev_stack);
    }
  };
}
var restored = false;
function unset_context(deactivate_batch = true) {
  restored = false;
  set_active_effect(null);
  set_active_reaction(null);
  set_component_context(null);
  if (custom_renderers_flag) {
    set_renderer(null);
  }
  if (deactivate_batch) current_batch?.deactivate();
  if (dev_fallback_default) {
    set_reactivity_loss_tracker(null);
    set_dev_stack(null);
  }
}
var current_runner = null;
function increment_pending() {
  var effect2 =
    /** @type {Effect} */
    active_effect;
  var boundary2 = effect2.b;
  var batch = merge_target(
    /** @type {Batch} */
    current_batch,
  );
  batch.increment(effect2);
  boundary2?.update_effect_pending(1);
  return () => {
    boundary2?.update_effect_pending(-1);
    merge_target(batch).decrement(effect2);
  };
}
function merge_target(batch) {
  while (batch.merged !== null) batch = batch.merged;
  return batch;
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dev/debug.js
function stringify_derived(fn) {
  return `{${fn
    .toString()
    .replace(/^async \(\) => /, "")
    .replace(/^\(/, "")
    .replace(/\$\.get\((.+?)\)/g, (_, name) => name)
    .replace(/\$\.track_reactivity_loss\((.+?)\)\(\)/g, (_, name) => name)
    .replace(/\)$/, "")}}`;
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/reactivity/deriveds.js
var reactivity_loss_tracker = null;
function set_reactivity_loss_tracker(v) {
  reactivity_loss_tracker = v;
}
var recent_async_deriveds = /* @__PURE__ */ new Set();
// @__NO_SIDE_EFFECTS__
function derived(fn) {
  var flags2 = DERIVED | DIRTY;
  if (active_effect !== null) {
    active_effect.f |= EFFECT_PRESERVED;
  }
  const signal = {
    ctx: component_context,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals,
    f: flags2,
    fn,
    reactions: null,
    rv: 0,
    v:
      /** @type {V} */
      UNINITIALIZED,
    wv: 0,
    parent: active_effect,
    ac: null,
  };
  if (dev_fallback_default && tracing_mode_flag) {
    signal.created = get_error("created at");
  }
  return signal;
}
var OBSOLETE = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function async_expression(fn, label2, location2, onready) {
  var signal = source(
    /** @type {V} */
    UNINITIALIZED,
  );
  signal.f |= ASYNC;
  if (dev_fallback_default) signal.label = label2 ?? stringify_derived(fn);
  var deferreds = /* @__PURE__ */ new Set();
  var runner = current_runner;
  var resolver = runner && current_batch;
  var waiting = runner && [];
  function flush_waiting(continued = false) {
    var fns = waiting;
    if (fns === null) return;
    waiting = continued ? null : [];
    if (continued) resolver = null;
    for (const fn2 of fns) fn2();
  }
  async_effect(() => {
    var effect2 =
      /** @type {Effect} */
      active_effect;
    if (dev_fallback_default) {
      reactivity_loss_tracker = {
        effect: effect2,
        effect_deps: /* @__PURE__ */ new Set(),
        warned: false,
      };
    }
    var d = deferred();
    try {
      var result = fn();
      if (result === UNINITIALIZED) return;
      var promise = Promise.resolve(result);
      var abort_signal2 = abort_controller?.signal;
      promise.then(
        (value) => {
          unset_context();
          if (!abort_signal2?.aborted) d.resolve(value);
        },
        (e) => {
          unset_context();
          if (
            abort_signal2?.aborted ||
            (e === STALE_REACTION && runner === null)
          ) {
            return;
          }
          d.reject(e === STALE_REACTION ? OBSOLETE : e);
        },
      );
    } catch (error) {
      d.reject(error);
    }
    if (dev_fallback_default) {
      if (reactivity_loss_tracker) {
        if (effect2.deps !== null) {
          for (let i = 0; i < skipped_deps; i += 1) {
            reactivity_loss_tracker.effect_deps.add(effect2.deps[i]);
          }
        }
        if (new_deps !== null) {
          for (let i = 0; i < new_deps.length; i += 1) {
            reactivity_loss_tracker.effect_deps.add(new_deps[i]);
          }
        }
      }
      reactivity_loss_tracker = null;
    }
    var batch =
      /** @type {Batch} */
      current_batch;
    var decrement_pending = increment_pending();
    batch.async_deriveds.get(effect2)?.reject(OBSOLETE);
    deferreds.add(d);
    batch.async_deriveds.set(effect2, d);
    const handler = (value, error = void 0) => {
      if (dev_fallback_default) {
        invariant(view_batch === null, "Batch is currently active");
        reactivity_loss_tracker = null;
      }
      if (waiting !== null && error !== OBSOLETE) {
        resolver ??= batch;
        if (merge_target(batch) !== merge_target(resolver)) {
          waiting.push(() => {
            var obsolete =
              (effect2.f & DESTROYED) !== 0 ||
              (batch.linked
                ? batch.async_deriveds.get(effect2) !== d
                : !merge_target(batch).linked);
            handler(value, obsolete ? OBSOLETE : error);
          });
          return;
        }
      }
      decrement_pending();
      deferreds.delete(d);
      if (error) {
        if (
          waiting !== null &&
          resolver !== null &&
          (deferreds.size > 0 || error === OBSOLETE) &&
          merge_target(resolver) === merge_target(batch) &&
          merge_target(batch).async_deriveds.get(effect2) === d
        ) {
          resolver = null;
          flush_waiting();
          return;
        } else if (error === OBSOLETE) {
          return;
        }
      }
      var same =
        signal.equals(value) && !error && (signal.f & ERROR_VALUE) === 0;
      merge_target(batch).capture(signal, error ?? value, same, !!error);
      if (runner !== null) {
        runner.switch(batch);
        runner.continued.push(() => flush_waiting(true));
        runner = null;
      }
      onready?.(error);
      onready = void 0;
      if (
        dev_fallback_default &&
        location2 !== void 0 &&
        !signal.equals(value)
      ) {
        recent_async_deriveds.add(signal);
        setTimeout(() => {
          if (
            recent_async_deriveds.has(signal) &&
            (effect2.f & DESTROYED) === 0
          ) {
            await_waterfall(
              /** @type {string} */
              signal.label,
              location2,
            );
            recent_async_deriveds.delete(signal);
          }
        });
      }
    };
    d.promise.then(handler, (e) => handler(null, e || "unknown"));
  });
  teardown(() => {
    onready?.(OBSOLETE);
    onready = void 0;
    for (const d of deferreds) {
      d.reject(OBSOLETE);
    }
    if (waiting !== null) queueMicrotask(() => flush_waiting(true));
  });
  return signal;
}
function is_uninitialized(signal) {
  return (batch_values?.get(signal) ?? signal).v === UNINITIALIZED;
}
// @__NO_SIDE_EFFECTS__
function user_derived(fn) {
  const d = /* @__PURE__ */ derived(fn);
  if (!async_mode_flag) push_reaction_value(d);
  return d;
}
// @__NO_SIDE_EFFECTS__
function derived_safe_equal(fn) {
  const signal = /* @__PURE__ */ derived(fn);
  signal.equals = safe_equals;
  return signal;
}
function destroy_derived_effects(derived3) {
  var effects = derived3.effects;
  if (effects !== null) {
    derived3.effects = null;
    for (var i = 0; i < effects.length; i += 1) {
      destroy_effect(
        /** @type {Effect} */
        effects[i],
      );
    }
  }
}
var stack = [];
function execute_derived(derived3) {
  var prev_active_effect = active_effect;
  var parent = derived3.parent;
  if (
    !is_destroying_effect &&
    parent !== null &&
    derived3.v !== UNINITIALIZED && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
    (parent.f & (DESTROYED | INERT)) !== 0
  ) {
    derived_inert();
    update_derived_status(derived3);
    return derived3.v;
  }
  if (dev_fallback_default && includes.call(stack, derived3)) {
    derived_references_self();
  }
  set_active_effect(parent);
  var prev_eager_effects = eager_effects;
  if (dev_fallback_default) {
    set_eager_effects(/* @__PURE__ */ new Set());
    stack.push(derived3);
  }
  try {
    destroy_derived_effects(derived3);
    return update_reaction(derived3);
  } finally {
    set_active_effect(prev_active_effect);
    if (dev_fallback_default) {
      set_eager_effects(prev_eager_effects);
      stack.pop();
    }
  }
}
function update_derived(signal) {
  var derived3 =
    /** @type {Derived} */
    signal;
  if (!is_dirty(derived3)) return;
  var records = view_batch?.records;
  var record = records?.get(derived3);
  if (record !== void 0 && is_current(record.deps, record.dv)) {
    records.delete(derived3);
    promote_record(derived3, record);
  } else {
    execute_derived(derived3);
  }
}
function get_view(derived3) {
  var cache =
    /** @type {Map<Derived, Derived | DerivedRecord | BatchValue>} */
    view_cache;
  var entry = cache.get(derived3);
  if (entry !== void 0) return entry;
  if (derived_checks !== null && (derived3.f & CONNECTED) === 0) {
    entry = get_view_check(derived3);
    if (entry !== void 0) return entry;
  }
  var checks_version = derived_checks_version;
  var batch =
    /** @type {Batch} */
    view_batch;
  var written =
    /** @type {Map<Value, BatchValue>} */
    batch_values.get(derived3);
  var held = written ?? derived3;
  var assigned =
    written === void 0 ? (derived3.f & ASSIGNED) !== 0 : written.assigned;
  var record =
    /** @type {DerivedRecord | undefined} */
    batch.get_record(derived3);
  if (assigned && !changed_since((record ?? derived3).deps, held.wv)) {
    entry = held;
  } else if (record !== void 0 && is_current(record.deps, record.dv)) {
    entry = record;
  } else if (
    written === void 0 &&
    !assigned &&
    derived3.dv !== null &&
    is_current(derived3.deps, derived3.dv)
  ) {
    entry = derived3;
  } else {
    execute_derived(derived3);
    entry =
      /** @type {DerivedRecord | undefined} */
      batch.records?.get(derived3) ?? derived3;
  }
  if ((derived3.f & CONNECTED) !== 0) {
    cache.set(derived3, entry);
  } else if (derived_checks !== null) {
    set_view_check(derived3, entry, checks_version);
  }
  return entry;
}
function freeze_derived_effects(derived3) {
  if (derived3.effects === null) return;
  for (const e of derived3.effects) {
    if (e.teardown || (e.f & HAS_ABORT_CONTROLLER) !== 0) {
      e.teardown?.();
      abort_all(e);
      if (e.fn !== null) e.teardown = noop;
      remove_reactions(e);
      destroy_effect_children(e);
    }
  }
}
function unfreeze_derived_effects(derived3) {
  if (derived3.effects === null) return;
  for (const e of derived3.effects) {
    if (e.teardown && e.fn !== null) {
      update_effect(e);
    }
  }
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/reactivity/batch.js
var first_batch = null;
var last_batch = null;
var current_batch = null;
var processing_batch = null;
var teardown_context = null;
function set_teardown_context(context) {
  teardown_context = context;
}
function push_teardown_context(values) {
  var context = (teardown_context = {
    reverted_values: new Map(teardown_context?.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: teardown_context,
  });
  for (const [source2, value] of values ?? [])
    context.reverted_values.set(source2, value);
  return context;
}
function teardown_write(source2) {
  for (
    var context = teardown_context;
    context !== null;
    context = context.parent
  ) {
    context.reverted_values.delete(source2);
    context.derived_cache.clear();
  }
}
var batch_values = null;
var view_cache = null;
var view_batch = null;
var last_scheduled_effect = null;
var rebases = /* @__PURE__ */ new Set();
var pending_boundaries = /* @__PURE__ */ new Set();
var is_flushing_sync = false;
var collected_effects = null;
var legacy_updates = null;
var flush_count = 0;
var source_stacks = /* @__PURE__ */ new Set();
var seen = null;
var count_deps = 0;
var uid = 1;
var last_processed = null;
var Batch = class _Batch {
  id = uid++;
  /** True as soon as `#process` was called */
  started = false;
  linked = true;
  /** @type {Batch | null} */
  prev = null;
  /** @type {Batch | null} */
  next = null;
  /** @type {Map<Effect, ReturnType<typeof deferred<any>>>} */
  async_deriveds = /* @__PURE__ */ new Map();
  /**
   * The current values (and their versions) of any sources that are updated in this batch,
   * including deriveds that were overridden via assignment — until it commits them (see `#commit`).
   * Its keys are those of `this.previous`, plus the sources this batch gave their first value. `e` says whether
   * the value is an error
   * @type {Map<Value, BatchValue>}
   */
  current = /* @__PURE__ */ new Map();
  /**
   * The values (and their versions) of any sources that are updated in this batch _before_ those updates took place.
   * For a derived, `assigned` says whether its value before was assigned, too (otherwise it was computed).
   * A source that this batch gave its first value (e.g. an async expression that resolved for the first time) has
   * no entry: there's no value from before it, so other views can't undo the write, and teardowns don't revert it.
   * @type {Map<Value, BatchValue>}
   */
  previous = /* @__PURE__ */ new Map();
  /**
   * Results of reactions that belong to this batch rather than to the real world:
   * deriveds evaluated in this batch's view of the world with values that are not the
   * latest ones, and block/async effects that ran while this batch was processed.
   * Effect records become global state when the batch commits (see `promote_record`)
   * @type {Map<Reaction, BatchRecord> | null}
   */
  records = null;
  /**
   * Earlier batches whose changes are part of this batch's view of the world, because
   * they intersect with it (this batch will be merged into them, see `#merge`)
   * @type {Batch[]}
   */
  folded = [];
  /**
   * When the batch is committed (and the DOM is updated), we need to remove old branches
   * and append new ones by calling the functions added inside (if/each/key/etc) blocks.
   * Each callback maps to the writes that apply in the teardowns it causes, if it was added
   * while block effects re-ran eagerly (see `eager_block_writes`)
   * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>}
   */
  #commit_callbacks = /* @__PURE__ */ new Map();
  /**
   * If a fork is discarded, we need to destroy any effects that are no longer needed
   * (see `#commit_callbacks`)
   * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>}
   */
  #discard_callbacks = /* @__PURE__ */ new Map();
  /**
   * Async effects that are currently in flight
   * @type {Map<Effect, number>}
   */
  #pending = /* @__PURE__ */ new Map();
  /**
   * Effects whose async work settled, waiting to be removed from `#pending`
   * when this batch starts processing (so another batch flushing first doesn't
   * treat this batch's boundary work as rendered before it flushes)
   * @type {Effect[]}
   */
  #decremented = [];
  /**
   * A deferred that resolves when the batch is committed, used with `settled()`
   * TODO replace with Promise.withResolvers once supported widely enough
   * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
   */
  #deferred = null;
  /**
   * Effects to (re-)validate when this batch is processed next, and their status (DIRTY or MAYBE_DIRTY):
   * those that were scheduled while it wasn't being processed (see {@link schedule}), and those whose run
   * was deferred because it has pending work (see `#defer_effects`)
   * @type {Map<Effect, number>}
   */
  #unprocessed = /* @__PURE__ */ new Map();
  /**
   * Effects that were scheduled in this batch but not yet 'resolved' into the
   * root effects that need to be flushed. Resolving — the upwards traversal that
   * marks the path to each effect on the shared effect tree (see #resolve) — is
   * deferred until the batch is processed, so that the markers are created and
   * consumed within a single traversal. Scheduling into other batches (which can
   * happen concurrently, e.g. while a batch is committed) can therefore never
   * observe (and be confused by) this batch's markers.
   * May contain duplicates — deduplication happens during resolving
   * @type {Effect[]}
   */
  #scheduled = [];
  /**
   * Branches that still exist, but will be destroyed when this batch
   * is committed — we skip over these during `#process`
   * @type {Set<Effect>}
   */
  #skipped_branches = /* @__PURE__ */ new Set();
  /**
   * Branches that this batch selected (see `unskip_effect`). A branch that is offscreen until
   * it is committed (see `EFFECT_OFFSCREEN`) only exists in the views of the batches that selected it
   * @type {Set<Effect>}
   */
  #unskipped_branches = /* @__PURE__ */ new Set();
  is_fork = false;
  /**
   * The batch that this one was merged into, if any (see `#merge`). Its async work that is still in flight
   * continues as part of that one
   * @type {Batch | null}
   */
  merged = null;
  /**
   * Batches whose runs this batch aborted. Merge into them before waiting for pending work.
   * Requests belong to this batch because a synchronous derived can abort outside traversal,
   * before an unrelated batch is processed (e.g. a fork being committed).
   * @type {Set<Batch>}
   */
  merge_requests = /* @__PURE__ */ new Set();
  #committed = false;
  #decrement_queued = false;
  constructor() {
    if (last_batch === null) {
      first_batch = last_batch = this;
    } else {
      last_batch.next = this;
      this.prev = last_batch;
    }
    last_batch = this;
  }
  #is_deferred() {
    if (!async_mode_flag) return false;
    if (this.is_fork) return true;
    for (const effect2 of this.#pending.keys()) {
      if (this.is_blocked_by(effect2)) {
        return true;
      }
    }
    return false;
  }
  /**
   * Whether `effect` is a branch that this batch skips, or that only exists offscreen for other batches
   * @param {Effect} effect
   */
  #skips(effect2) {
    return (
      this.#skipped_branches.has(effect2) ||
      ((effect2.f & EFFECT_OFFSCREEN) !== 0 &&
        !this.#unskipped_branches.has(effect2))
    );
  }
  /**
   * Whether `effect` is inside a branch that this batch skips, i.e. doesn't exist in its view of the world
   * @param {Effect} effect
   */
  is_skipped(effect2) {
    for (
      var e =
        /** @type {Effect | null} */
        effect2;
      e !== null;
      e = e.parent
    ) {
      if (this.#skips(e)) return true;
    }
    return false;
  }
  /**
   * Whether async work in `effect` holds up this batch — or, with `root`, the boundary whose content `root` is.
   * It doesn't if the effect is inside a branch that this batch skips (the branch is going to be destroyed),
   * or inside a boundary that is pending (which shows its pending snippet in the meantime).
   * Unlike a skipped branch, the content of a pending boundary does exist in the view of the batch: its
   * effects are still re-validated (see `#revalidate`), they just don't keep the batch from committing
   * @param {Effect} effect
   * @param {Effect | null} [root]
   */
  is_blocked_by(effect2, root35 = null) {
    if (!async_mode_flag) return false;
    for (
      var e =
        /** @type {Effect | null} */
        effect2;
      e !== null && e !== root35;
      e = e.parent
    ) {
      if (this.#skips(e)) return false;
      if (
        (e.f & (BOUNDARY_EFFECT | DESTROYED)) === BOUNDARY_EFFECT &&
        /** @type {Boundary} */
        e.b.is_pending
      ) {
        return false;
      }
    }
    return e === root35;
  }
  /**
   * Whether `root` (a boundary's `#main_effect`) exists and has no blocking pending async work in this batch's view
   * @param {Effect} root
   */
  is_boundary_ready(root35) {
    if (!async_mode_flag) return true;
    for (
      var e =
        /** @type {Effect | null} */
        root35;
      e !== null;
      e = e.parent
    ) {
      if ((e.f & (INERT | DESTROYED)) !== 0 || this.#skips(e)) return false;
    }
    for (var b = first_batch; b !== null; b = b.next) {
      if (b !== this && !b.#committed) continue;
      for (const effect2 of b.#pending.keys()) {
        if (this.is_blocked_by(effect2, root35)) {
          return false;
        }
      }
    }
    return true;
  }
  /**
   * @param {Effect} effect
   */
  skip_effect(effect2) {
    this.#skipped_branches.add(effect2);
    this.#unskipped_branches.delete(effect2);
  }
  /**
   * @param {Effect} effect
   */
  unskip_effect(effect2) {
    if (
      this.#skipped_branches.delete(effect2) ||
      (!this.#unskipped_branches.has(effect2) &&
        ((effect2.f & EFFECT_OFFSCREEN) !== 0 ||
          this.folded.some((batch) => batch.#skipped_branches.has(effect2))))
    ) {
      this.revalidate_branch(effect2);
    }
    this.#unskipped_branches.add(effect2);
  }
  /**
   * Like `unskip_effect`, for a branch that was just created offscreen while this batch is processed.
   * Its effects ran in this batch's view of the world when they were created, so there's nothing to re-validate
   * TODO can we skip revalidation in `unskip_effect` in more cases, by detecting whether things changed
   * inside a branch while it was skipped?
   * @param {Effect} effect
   */
  unskip_new_effect(effect2) {
    this.#unskipped_branches.add(effect2);
  }
  /**
   * @param {Effect} effect
   */
  revalidate_branch(effect2) {
    for (var e = effect2.first; e !== null; e = e.next) {
      var flags2 = e.f;
      if ((flags2 & (DESTROYED | INERT)) === 0 && !this.#skips(e)) {
        if (
          (flags2 & (BRANCH_EFFECT | ROOT_EFFECT | EAGER_EFFECT)) === 0 &&
          e.fn !== null
        ) {
          this.schedule(e, MAYBE_DIRTY);
        }
        this.revalidate_branch(e);
      }
    }
  }
  /**
   * Convert the effects that were scheduled in this batch into the root effects
   * that need to be traversed, marking the path to each effect (by clearing the
   * `CLEAN` flag on ancestor branches) so that the traversal can find them.
   * This happens right before traversal rather than at scheduling time, so that
   * the markers left on the (shared) effect tree are created and consumed within
   * a single traversal — scheduling into other batches can never observe them
   * @returns {Effect[]}
   */
  #resolve() {
    var roots = [];
    for (const effect2 of this.#scheduled) {
      if (
        (effect2.f & DESTROYED) !== 0 ||
        (effect2.f & (DIRTY | MAYBE_DIRTY)) === 0
      )
        continue;
      var e = effect2;
      var covered = false;
      while (e.parent !== null) {
        e = e.parent;
        var flags2 = e.f;
        if ((flags2 & (ROOT_EFFECT | BRANCH_EFFECT)) !== 0) {
          if ((flags2 & CLEAN) === 0) {
            covered = true;
            break;
          }
          e.f ^= CLEAN;
        }
      }
      if (!covered) {
        roots.push(e);
      }
    }
    this.#scheduled = [];
    return roots;
  }
  #process() {
    var batch = this;
    while (batch !== null) {
      batch = batch.#process_step();
    }
  }
  /**
   * Processes this batch and returns the batch that needs to be processed next, if any
   * @returns {Batch | null}
   */
  #process_step() {
    current_batch = processing_batch = this;
    if (this.#decremented.length > 0) {
      for (const effect2 of this.#decremented) {
        var count = this.#pending.get(effect2) ?? 0;
        if (count <= 1) {
          this.#pending.delete(effect2);
        } else {
          this.#pending.set(effect2, count - 1);
        }
      }
      this.#decremented.length = 0;
    }
    teardown_context?.derived_cache.clear();
    if (async_mode_flag && this.started && last_processed !== this.id) {
      this.#revalidate(this.current.keys());
    }
    this.started = true;
    last_processed = this.id;
    if (this.#unprocessed.size > 0) {
      for (const [e, status] of this.#unprocessed) this.#add(e, status);
      this.#unprocessed.clear();
    }
    if (dev_fallback_default) {
      for (const value of this.current.keys()) {
        source_stacks.add(value);
      }
    }
    this.activate();
    var effects = (collected_effects = []);
    var render_effects = [];
    var updates = (legacy_updates = []);
    while (this.#scheduled.length > 0) {
      if (flush_count++ > 1e3) {
        this.#unlink();
        infinite_loop_guard();
      }
      for (const root35 of this.#resolve()) {
        try {
          this.#traverse(root35, effects, render_effects);
        } catch (e) {
          reset_branch(root35, true);
          if (!this.#is_deferred()) this.discard();
          throw e;
        }
      }
      if (this.#scheduled.length > 0) {
        for (const effect2 of render_effects) this.#scheduled.push(effect2);
        for (const effect2 of effects) this.#scheduled.push(effect2);
        render_effects.length = 0;
        effects.length = 0;
      }
    }
    current_batch = null;
    if (updates.length > 0) {
      var batch = _Batch.ensure();
      for (const e of updates) {
        if ((e.f & CLEAN) === 0) batch.schedule(e, MAYBE_DIRTY);
      }
    }
    collected_effects = null;
    legacy_updates = null;
    if (this.merge_requests.size > 0) {
      const sorted2 = Array.from(this.merge_requests, merge_target)
        .filter((batch2) => batch2 !== this && batch2.linked && !batch2.is_fork)
        .sort((a, b) => a.id - b.id);
      this.merge_requests.clear();
      if (sorted2.length > 0) {
        this.#defer_effects(render_effects);
        this.#defer_effects(effects);
        var target = this;
        var i = sorted2.length;
        while (i--) {
          var earlier = sorted2[i];
          if (earlier === target) continue;
          earlier.#merge(target);
          target = earlier;
        }
        return target;
      }
    }
    if (this.#is_deferred()) {
      this.#defer_effects(render_effects);
      this.#defer_effects(effects);
      for (const e of this.#skipped_branches) {
        reset_branch(e);
      }
      if (updates.length > 0) {
        return (
          /** @type {Batch} */
          /** @type {unknown} */
          current_batch
        );
      }
      return null;
    }
    const earlier_batch = this.#find_earlier_batch();
    if (earlier_batch) {
      this.#defer_effects(render_effects);
      this.#defer_effects(effects);
      earlier_batch.#merge(this);
      return earlier_batch;
    }
    if (async_mode_flag && pending_boundaries.size > 0) {
      for (const boundary2 of pending_boundaries) {
        if (boundary2.is_ready(this)) {
          boundary2.reveal();
          boundary2.queue_effects(effects);
        }
      }
    }
    this.#release_records(true);
    this.#run_callbacks(this.#commit_callbacks);
    var was_flushing_effects = is_flushing_effects;
    var previous_captured_writes = captured_writes;
    try {
      is_flushing_effects = true;
      var earlier_writes = flush_queued_effects(render_effects);
      if (custom_renderers_flag && before_effects !== null) {
        before_effects();
      }
      flush_queued_effects(effects, earlier_writes);
    } finally {
      is_flushing_effects = was_flushing_effects;
      captured_writes = previous_captured_writes;
    }
    this.#deferred?.resolve();
    var next_batch =
      /** @type {Batch | null} */
      /** @type {unknown} */
      current_batch;
    if (
      this.#pending.size === 0 &&
      (this.#scheduled.length === 0 || next_batch !== null)
    ) {
      this.#unlink();
    }
    if (async_mode_flag) {
      this.commit_writes();
    }
    if (next_batch !== null) {
      if (teardown_context !== null) {
        for (const [source2, snapshot2] of teardown_context.reverted_values) {
          if (next_batch.previous.get(source2)?.wv !== snapshot2.wv) {
            teardown_context.reverted_values.delete(source2);
          }
        }
      }
    }
    return next_batch;
  }
  /**
   * Schedule the reactions that (transitively) depend on `sources` for re-validation in this batch.
   * They are marked MAYBE_DIRTY, which means that they are only re-run if the exact versions
   * of their dependencies differ from the ones they last saw (in this batch's view of the world)
   * @param {Iterable<Source>} sources
   */
  #revalidate(sources) {
    if (!async_mode_flag) return;
    var values = new Set(sources);
    var effects = /* @__PURE__ */ new Set();
    for (const value of values) {
      var reactions = value.reactions;
      if (reactions === null) continue;
      for (const reaction of reactions) {
        var flags2 = reaction.f;
        if ((flags2 & DERIVED) !== 0) {
          if ((flags2 & CLEAN) !== 0) set_signal_status(reaction, MAYBE_DIRTY);
          values.add(
            /** @type {Derived} */
            reaction,
          );
          continue;
        }
        var effect2 =
          /** @type {Effect} */
          reaction;
        if (effects.has(effect2)) continue;
        effects.add(effect2);
        if (
          (flags2 & (EAGER_EFFECT | INERT | DESTROYED)) === 0 && // branches that this batch skips don't exist in its view of the world
          !this.is_skipped(effect2)
        ) {
          this.schedule(effect2, MAYBE_DIRTY);
        }
      }
    }
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   */
  #traverse(root35, effects, render_effects) {
    root35.f ^= CLEAN;
    var effect2 = root35.first;
    while (effect2 !== null) {
      var flags2 = effect2.f;
      var is_branch = (flags2 & (BRANCH_EFFECT | ROOT_EFFECT)) !== 0;
      var is_skippable_branch = is_branch && (flags2 & CLEAN) !== 0;
      var skip =
        is_skippable_branch ||
        (flags2 & (INERT | EAGER_EFFECT)) !== 0 ||
        this.#skips(effect2);
      if (!skip && effect2.fn !== null) {
        if (is_branch) {
          effect2.f ^= CLEAN;
        } else if ((flags2 & EFFECT) !== 0) {
          effects.push(effect2);
        } else if (
          async_mode_flag &&
          (flags2 & (RENDER_EFFECT | MANAGED_EFFECT)) !== 0
        ) {
          render_effects.push(effect2);
        } else if (is_dirty(effect2)) {
          update_effect(effect2);
        }
        var child2 = effect2.first;
        if (child2 !== null) {
          effect2 = child2;
          continue;
        }
      }
      while (effect2 !== null) {
        var next2 = effect2.next;
        if (next2 !== null) {
          effect2 = next2;
          break;
        }
        effect2 = effect2.parent;
      }
    }
  }
  #find_earlier_batch() {
    for (var batch = this.prev; batch !== null; batch = batch.prev) {
      if (!batch.is_fork && this.#intersects(batch)) return batch;
    }
    return null;
  }
  /** @param {Batch} batch */
  #intersects(batch) {
    for (const source2 of this.current.keys()) {
      if (batch.current.has(source2)) return true;
    }
    return false;
  }
  /**
   * Take over the writes of a later batch that depends on this one, because it finished first
   * or aborted one of this batch's runs.
   * Values it produced (async results, deriveds) remain valid; block effects select their
   * branches again for this batch, if needed (their selections are keyed by batch)
   * @param {Batch} batch
   */
  #merge(batch) {
    for (const target of batch.merge_requests) this.merge_requests.add(target);
    batch.merge_requests.clear();
    for (const [source2, entry] of batch.current) {
      if (!this.previous.has(source2)) {
        const previous = batch.previous.get(source2);
        if (previous) this.previous.set(source2, previous);
      }
      this.current.set(source2, entry);
    }
    for (const [effect2, deferred2] of batch.async_deriveds) {
      const d = this.async_deriveds.get(effect2);
      if (d && d !== deferred2) deferred2.promise.then(d.resolve, d.reject);
      this.async_deriveds.set(effect2, deferred2);
    }
    for (const [reaction, record] of batch.records ?? []) {
      if ((reaction.f & BLOCK_EFFECT) === 0) {
        var replaced = this.records?.get(reaction);
        (this.records ??= /* @__PURE__ */ new Map()).set(reaction, record);
        batch.records?.delete(reaction);
        abort_record(reaction, replaced);
      }
    }
    batch.async_deriveds.clear();
    if (batch.#pending.size > 0) {
      for (const [effect2, count] of batch.#pending) {
        this.#pending.set(effect2, (this.#pending.get(effect2) ?? 0) + count);
      }
      batch.#pending.clear();
    }
    if (batch.#decremented.length > 0) {
      for (const effect2 of batch.#decremented) {
        this.#decremented.push(effect2);
      }
      batch.#decremented.length = 0;
    }
    if (batch.#unprocessed.size > 0) {
      for (const [effect2, status] of batch.#unprocessed) {
        this.#add_dirty_effect(effect2, status);
      }
      batch.#unprocessed.clear();
    }
    const discard = () => batch.discard();
    this.oncommit(discard);
    this.ondiscard(discard);
    batch.merged = this;
    batch.#unlink();
  }
  /**
   * Note that `effect` needs to be (re-)validated, without downgrading a DIRTY effect to MAYBE_DIRTY
   * @param {Effect} effect
   * @param {number} status DIRTY or MAYBE_DIRTY
   */
  #add_dirty_effect(effect2, status) {
    if (status === DIRTY || this.#unprocessed.get(effect2) !== DIRTY) {
      this.#unprocessed.set(effect2, status);
    }
  }
  /**
   * @param {Effect[]} effects
   */
  #defer_effects(effects) {
    for (var i = 0; i < effects.length; i += 1) {
      var effect2 = effects[i];
      var status = effect2.f & (DIRTY | MAYBE_DIRTY);
      if (status !== 0) {
        this.#add_dirty_effect(
          effect2,
          effect2.dv === null ? MAYBE_DIRTY : status,
        );
        set_signal_status(effect2, CLEAN);
      }
    }
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values (and versions).
   * The source itself is only updated if this is its latest value, i.e. unless this
   * is a fork (whose writes only exist in its own view of the world) or a later batch
   * already wrote to it (e.g. because an async expression resolved in an earlier batch).
   * @param {Value} source
   * @param {any} value
   * @param {boolean} same whether the value equals the real one (it can, if this batch sees another one, see
   * `internal_set`) — in which case the source isn't updated, and the value gets the same version
   * @param {boolean} [error] whether the value is an error (thrown when read, see `runtime.js#get`)
   * @param {Effect[] | null} [updated_during_traversal]
   */
  capture(
    source2,
    value,
    same,
    error = false,
    updated_during_traversal = null,
  ) {
    var previous = this.previous.get(source2);
    var later = later_writer(this, source2);
    if (previous === void 0) {
      previous = later?.previous.get(source2);
      if (
        previous === void 0 &&
        (source2.v !== UNINITIALIZED || (source2.f & (DERIVED | ASYNC)) === 0)
      ) {
        previous = {
          v: source2.v,
          wv: source2.wv,
          e: (source2.f & ERROR_VALUE) !== 0,
          assigned: (source2.f & ASSIGNED) !== 0,
        };
      }
      if (previous !== void 0) this.previous.set(source2, previous);
    }
    if (is_destroying_effect) {
      teardown_write(source2);
    } else if (previous !== void 0) {
      teardown_context?.reverted_values.set(source2, previous);
      teardown_context?.derived_cache.clear();
    }
    var entry = {
      v: value,
      wv: same ? source2.wv : increment_write_version(),
      e: error,
      // a write to a derived is an assignment
      assigned: (source2.f & DERIVED) !== 0,
      async: (source2.f & ASYNC) !== 0,
    };
    this.current.set(source2, entry);
    if (is_flushing_effects) {
      (captured_writes ??= /* @__PURE__ */ new Set()).add(source2);
    }
    batch_values?.set(source2, entry);
    if (same) invalidate_derived_checks();
    view_cache?.delete(
      /** @type {Derived} */
      source2,
    );
    if (!this.is_fork && later !== null) later.previous.set(source2, entry);
    if (!this.is_fork && !same && later === null) {
      apply(source2, entry);
    }
    if (!same) {
      seen = null;
      count_deps = 0;
      this.mark(source2, DIRTY, updated_during_traversal);
      seen = null;
      if (
        eager_effects_used &&
        eager_effects.size > 0 &&
        eager_effects_deferred === 0
      ) {
        flush_eager_effects();
      }
    }
  }
  deactivate() {
    current_batch =
      processing_batch =
      batch_values =
      view_cache =
      view_batch =
        null;
  }
  flush() {
    var context = push_teardown_context(this.previous);
    try {
      this.#process();
      if (rebases.size > 0) {
        for (const batch of rebases) {
          rebases.delete(batch);
          if (batch.linked && !batch.#decrement_queued) {
            batch.#process();
          }
        }
      }
    } finally {
      flush_count = 0;
      last_scheduled_effect = null;
      collected_effects = null;
      legacy_updates = null;
      teardown_context = context.parent;
      this.deactivate();
      if (dev_fallback_default) {
        for (const source2 of source_stacks) {
          source2.updated = null;
        }
        source_stacks.clear();
      }
    }
  }
  discard() {
    this.#run_callbacks(this.#discard_callbacks);
    for (const deferred2 of this.async_deriveds.values()) {
      deferred2.reject(OBSOLETE);
    }
    this.#unlink();
    this.#deferred?.resolve();
  }
  #commit() {
    if (!async_mode_flag) return;
    for (let batch = first_batch; batch !== null; batch = batch.next) {
      if (batch === this) continue;
      var is_earlier = batch.id < this.id;
      var sources = [];
      for (const [source2, entry] of this.current) {
        var own = batch.current.get(source2);
        if (own !== void 0) {
          if (is_earlier && entry.v !== own.v && !own.async) {
            batch.current.set(source2, entry);
          } else {
            continue;
          }
        }
        sources.push(source2);
      }
      if (!batch.started || batch.current.size === 0) continue;
      var obsolete = true;
      for (const source2 of batch.current.keys()) {
        if (!this.current.has(source2)) {
          obsolete = false;
          break;
        }
      }
      if (obsolete && is_earlier) {
        batch.discard();
      } else if (sources.length > 0) {
        if (dev_fallback_default && !batch.#decrement_queued) {
          invariant(
            batch.#scheduled.length === 0,
            "Batch has scheduled effects",
          );
        }
        batch.#revalidate(sources);
        rebases.add(batch);
      }
    }
    this.current.clear();
    this.previous.clear();
  }
  /**
   * Make this batch's writes the real world, part of every other batch's view (see `#commit`).
   * If it has pending work it stays linked, coming first from now on (see `#move_to_front`)
   */
  commit_writes() {
    if (!async_mode_flag) return;
    this.#committed = true;
    this.#commit();
    if (this.linked && this.prev !== null) this.#move_to_front();
  }
  /**
   * @param {Effect} effect
   */
  increment(effect2) {
    if (!async_mode_flag) return;
    var count = this.#pending.get(effect2) ?? 0;
    this.#pending.set(effect2, count + 1);
  }
  /**
   * @param {Effect} effect
   */
  decrement(effect2) {
    if (!async_mode_flag) return;
    this.#decremented.push(effect2);
    if (this.#decrement_queued) return;
    this.#decrement_queued = true;
    queue_micro_task(() => {
      this.#decrement_queued = false;
      if (this.linked) {
        this.flush();
      }
    });
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(fn) {
    this.#commit_callbacks.set(
      fn,
      eager_block_writes?.size ? eager_block_writes : null,
    );
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(fn) {
    this.#discard_callbacks.set(
      fn,
      eager_block_writes?.size ? eager_block_writes : null,
    );
  }
  /**
   * Runs the commit/discard callbacks.
   * A callback that was added while block effects re-ran eagerly detaches the branches that such a run
   * deselected (see `flush_queued_effects`). The teardowns it causes see the writes that applied in the
   * run's view, like they would have during the run: of the values that the current teardown context
   * reverts, the writes of the effects that ran before the one whose writes caused the run are restored.
   * Callbacks run untracked, because a batch can commit while an effect runs (e.g. one that calls `flushSync`)
   * @param {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>} callbacks
   */
  #run_callbacks(callbacks) {
    untrack(() => {
      for (const [fn, writes] of callbacks) {
        if (writes === null) {
          fn(this);
          continue;
        }
        var context = push_teardown_context();
        for (const [source2, write] of writes) {
          if (context.reverted_values.has(source2))
            context.reverted_values.set(source2, write);
        }
        try {
          fn(this);
        } finally {
          teardown_context = context.parent;
        }
      }
    });
    callbacks.clear();
  }
  settled() {
    return (this.#deferred ??= deferred()).promise;
  }
  static ensure() {
    if (current_batch === null) {
      const batch = (current_batch = new _Batch());
      if (processing_batch === null && !is_flushing_sync) {
        queue_micro_task(() => {
          if (!batch.started) {
            batch.flush();
          }
        });
      }
    }
    return current_batch;
  }
  /**
   * Make this the current batch, and its view of the world the active one
   */
  activate() {
    current_batch = this;
    view_batch = this;
    if (last_processed !== this.id) last_processed = null;
    if (!async_mode_flag) {
      batch_values = view_cache = null;
      return;
    }
    this.folded = [];
    if (!this.is_fork && this.prev === null && this.next === null) {
      batch_values = view_cache = null;
      return;
    }
    batch_values = new Map(this.current);
    view_cache = /* @__PURE__ */ new Map();
    for (let batch = first_batch; batch !== null; batch = batch.next) {
      if (batch === this || batch.is_fork) continue;
      if (batch.id < this.id && batch.#intersects(this)) {
        this.folded.push(batch);
      } else {
        for (const [source2, previous] of batch.previous) {
          if (
            !batch_values.has(source2) &&
            ((source2.f & DERIVED) !== 0 || !source2.equals(previous.v))
          ) {
            batch_values.set(source2, previous);
          }
        }
      }
    }
  }
  /**
   * The record of `reaction` in this batch's view of the world, i.e. that of this batch
   * or of the (earlier) batches whose changes it includes, if any
   * @param {Reaction} reaction
   * @returns {BatchRecord | undefined}
   */
  get_record(reaction) {
    var record = this.records?.get(reaction);
    var i = this.folded.length;
    while (record === void 0 && i--) {
      record = this.folded[i].records?.get(reaction);
    }
    return record;
  }
  /**
   * @param {Value} signal
   * @param {number} status should be DIRTY or MAYBE_DIRTY
   * @param {Effect[] | null} [updated_during_traversal]
   * @returns {void}
   */
  mark(signal, status, updated_during_traversal = null) {
    var reactions = signal.reactions;
    if (reactions === null) return;
    var runes = is_runes();
    var length = reactions.length;
    count_deps += length;
    if (count_deps > 1e5 && seen === null) seen = /* @__PURE__ */ new Set();
    if (seen !== null) {
      if (seen.has(signal)) return;
      seen.add(signal);
    }
    for (var i = 0; i < length; i++) {
      var reaction = reactions[i];
      var flags2 = reaction.f;
      if (!runes && reaction === active_effect) continue;
      var not_dirty = (flags2 & DIRTY) === 0;
      if (eager_effects_used && (flags2 & EAGER_EFFECT) !== 0) {
        if (!this.is_fork) {
          if (not_dirty) {
            set_signal_status(reaction, status);
          }
          eager_effects.add(
            /** @type {Effect} */
            reaction,
          );
        }
      } else if ((flags2 & DERIVED) !== 0) {
        if (not_dirty) {
          set_signal_status(reaction, status);
        }
        var derived3 =
          /** @type {Derived} */
          reaction;
        view_cache?.delete(derived3);
        this.mark(derived3, MAYBE_DIRTY, updated_during_traversal);
      } else if (not_dirty) {
        var effect2 =
          /** @type {Effect} */
          reaction;
        if ((flags2 & BLOCK_EFFECT) !== 0 && eager_block_effects !== null) {
          set_signal_status(effect2, status);
          eager_block_effects.add(effect2);
        }
        if (updated_during_traversal !== null) {
          set_signal_status(effect2, status);
          updated_during_traversal.push(effect2);
        } else {
          this.schedule(effect2, status);
        }
      }
    }
  }
  /**
   * Schedule `effect` to be (re-)validated when this batch is processed. Its status only applies right
   * away if this is the batch that the current flush processes (next), or if a reaction is running (which
   * may have read what changed). Otherwise, whether an effect is dirty depends on this batch's view of the
   * world, so other batches (which may be processed first) mustn't see it: it is kept with this batch until
   * it is processed, and then checked against the exact versions of its dependencies (i.e. MAYBE_DIRTY)
   * @param {Effect} effect
   * @param {number} status DIRTY or MAYBE_DIRTY
   */
  schedule(effect2, status) {
    last_scheduled_effect = effect2;
    if (
      view_batch !== null &&
      view_batch !== this &&
      effect2 !== active_reaction
    ) {
      this.#add_dirty_effect(
        effect2,
        (effect2.f & REACTION_IS_UPDATING) !== 0 ? status : MAYBE_DIRTY,
      );
      return;
    }
    if (processing_batch !== this && active_reaction === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        this.#add_dirty_effect(effect2, MAYBE_DIRTY);
        return;
      }
      status = MAYBE_DIRTY;
    }
    this.#add(effect2, status);
  }
  /**
   * @param {Effect} effect
   * @param {number} status
   */
  #add(effect2, status) {
    if ((effect2.f & DIRTY) === 0) {
      set_signal_status(effect2, status);
    }
    this.#scheduled.push(effect2);
  }
  /** @param {boolean} commit whether the effects' runs become global state */
  #release_records(commit = false) {
    var records = this.records;
    if (records === null) return;
    this.records = null;
    for (const [reaction, record] of records) {
      if ((reaction.f & (DERIVED | DESTROYED)) === 0) {
        var replaced =
          (reaction.f & ASYNC) !== 0 &&
          is_outdated(record) &&
          !is_outdated(reaction);
        if (commit && !replaced) {
          promote_record(reaction, record);
          if ((reaction.f & ASYNC) !== 0) {
            for (let b = first_batch; b !== null; b = b.next) {
              if (b !== this && !b.records?.has(reaction)) {
                b.async_deriveds
                  .get(
                    /** @type {Effect} */
                    reaction,
                  )
                  ?.reject(OBSOLETE);
              }
            }
          }
        }
        prune_edges(reaction);
      }
      abort_record(reaction, record);
    }
  }
  /**
   * A batch that committed while work inside a pending boundary was in flight stays linked, so that the results
   * arrive in it. Its writes are the real world now, part of every other batch's view, so it comes first from now
   * on: This ensures logic about who sees what values in intersects/merge/etc work correctly.
   */
  #move_to_front() {
    if (!async_mode_flag) return;
    var prev =
      /** @type {Batch} */
      this.prev;
    var first =
      /** @type {Batch} */
      first_batch;
    prev.next = this.next;
    if (this.next === null) last_batch = prev;
    else this.next.prev = prev;
    this.prev = null;
    this.next = first;
    first.prev = first_batch = this;
    this.id = first.id - 1;
  }
  #unlink() {
    if (!this.linked) return;
    var prev = this.prev;
    var next2 = this.next;
    if (prev === null) {
      first_batch = next2;
    } else {
      prev.next = next2;
    }
    if (next2 === null) {
      last_batch = prev;
    } else {
      next2.prev = prev;
    }
    this.linked = false;
    this.#release_records();
  }
};
var before_effects = null;
function flushSync(fn) {
  var was_flushing_sync = is_flushing_sync;
  var previous_view_batch = view_batch !== current_batch ? view_batch : null;
  is_flushing_sync = true;
  try {
    var result;
    if (fn) {
      flushSync();
      result = fn();
    }
    while (true) {
      flush_tasks();
      if (current_batch === null) {
        return (
          /** @type {T} */
          result
        );
      }
      current_batch.flush();
    }
  } finally {
    is_flushing_sync = was_flushing_sync;
    view_batch = previous_view_batch;
  }
}
function infinite_loop_guard() {
  if (dev_fallback_default) {
    var updates = /* @__PURE__ */ new Map();
    for (const source2 of /** @type {Batch} */
    current_batch.current.keys()) {
      for (const [stack2, update2] of source2.updated ?? []) {
        var entry = updates.get(stack2);
        if (!entry) {
          entry = { error: update2.error, count: 0 };
          updates.set(stack2, entry);
        }
        entry.count += update2.count;
      }
    }
    for (const update2 of updates.values()) {
      if (update2.error) {
        console.error(update2.error);
      }
    }
  }
  try {
    effect_update_depth_exceeded();
  } catch (error) {
    if (dev_fallback_default) {
      define_property(error, "stack", { value: "" });
    }
    invoke_error_boundary(error, last_scheduled_effect);
  }
}
var is_flushing_effects = false;
var captured_writes = null;
var eager_block_effects = null;
var eager_block_writes = null;
function defer_if_pending(effect2) {
  if ((effect2.f & (EFFECT | REACTION_RAN)) !== EFFECT) return false;
  for (
    var boundary2 = effect2.b;
    boundary2 !== null;
    boundary2 = boundary2.parent
  ) {
    if (boundary2.is_pending) {
      boundary2.defer_effect(effect2);
      return true;
    }
  }
  return false;
}
function flush_queued_effects(effects, earlier_writes = null) {
  var length = effects.length;
  if (length === 0) return earlier_writes;
  var i = 0;
  while (i < length) {
    var effect2 = effects[i++];
    if (
      (effect2.f & (DESTROYED | INERT)) === 0 && // don't run if already marked for destruction in the next batch
      // (this can happen if an effect writes a value which e.g. makes an if block falsy)
      !current_batch?.is_skipped(effect2) &&
      !defer_if_pending(effect2) &&
      is_dirty(effect2)
    ) {
      eager_block_effects = /* @__PURE__ */ new Set();
      var version = write_version;
      update_effect(effect2);
      if (
        effect2.edges === null &&
        effect2.first === null &&
        effect2.nodes === null &&
        effect2.teardown === null &&
        effect2.ac === null
      ) {
        unlink_effect(effect2);
      }
      if (eager_block_effects?.size > 0) {
        var previous_teardown_context = teardown_context;
        if (earlier_writes !== null) push_teardown_context(earlier_writes);
        var previous_eager_block_writes = eager_block_writes;
        eager_block_writes = new Map(earlier_writes);
        try {
          for (const e of eager_block_effects) {
            if (
              (e.f & (DESTROYED | INERT)) !== 0 ||
              current_batch?.is_skipped(e)
            )
              continue;
            const ordered_effects = [e];
            let ancestor = e.parent;
            while (ancestor !== null) {
              if (eager_block_effects.has(ancestor)) {
                eager_block_effects.delete(ancestor);
                ordered_effects.push(ancestor);
              }
              ancestor = ancestor.parent;
            }
            for (let j = ordered_effects.length - 1; j >= 0; j--) {
              const e2 = ordered_effects[j];
              if (
                (e2.f & (DESTROYED | INERT)) !== 0 ||
                current_batch?.is_skipped(e2)
              )
                continue;
              update_effect(e2);
            }
          }
        } finally {
          eager_block_writes = previous_eager_block_writes;
          eager_block_effects?.clear();
          teardown_context = previous_teardown_context;
        }
      }
      if (
        write_version !== version &&
        current_batch !== null &&
        captured_writes !== null
      ) {
        for (const value of captured_writes) {
          var write = current_batch.current.get(value);
          if (write !== void 0 && write.wv > version) {
            (earlier_writes ??= /* @__PURE__ */ new Map()).set(value, write);
          }
        }
      }
    }
    captured_writes?.clear();
  }
  eager_block_effects = null;
  return earlier_writes;
}
function later_writer(batch, source2) {
  var later = batch.next;
  while (later !== null && (later.is_fork || !later.current.has(source2))) {
    later = later.next;
  }
  return later;
}
function apply(source2, entry) {
  invalidate_derived_checks();
  source2.v = entry.v;
  source2.wv = entry.wv;
  source2.f = entry.e ? source2.f | ERROR_VALUE : source2.f & ~ERROR_VALUE;
  if ((source2.f & DERIVED) !== 0) {
    source2.f |= ASSIGNED;
    update_derived_status(
      /** @type {Derived} */
      source2,
    );
  }
}
function in_real_world(fn) {
  var previous_batch_values = batch_values;
  var previous_view_cache = view_cache;
  var previous_view_batch = view_batch;
  batch_values = view_cache = view_batch = null;
  try {
    fn();
  } finally {
    batch_values = previous_batch_values;
    view_cache = previous_view_cache;
    view_batch = previous_view_batch;
  }
}
function reset_branch(effect2, force = false) {
  if (
    !force &&
    (effect2.f & BRANCH_EFFECT) !== 0 &&
    (effect2.f & CLEAN) !== 0
  ) {
    return;
  }
  set_signal_status(effect2, CLEAN);
  var e = effect2.first;
  while (e !== null) {
    reset_branch(e, force);
    e = e.next;
  }
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dev/tracing.js
var tracing_expressions = null;
function tag(source2, label2) {
  source2.label = label2;
  tag_proxy(source2.v, label2);
  return source2;
}
function tag_proxy(value, label2) {
  var update_path;
  try {
    update_path = value?.[PROXY_PATH_SYMBOL];
  } catch {
    return value;
  }
  update_path?.call(value, label2);
  return value;
}
function label(value) {
  if (typeof value === "symbol") return `Symbol(${value.description})`;
  if (typeof value === "function") return "<function>";
  if (typeof value === "object" && value) return "<object>";
  return String(value);
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/reactivity/sources.js
var eager_effects = /* @__PURE__ */ new Set();
function set_eager_effects(v) {
  eager_effects = v;
}
var eager_effects_deferred = 0;
function defer_eager_effects() {
  eager_effects_deferred++;
}
function flush_deferred_eager_effects() {
  if (--eager_effects_deferred === 0 && eager_effects.size > 0) {
    flush_eager_effects();
  }
}
function source(v, stack2) {
  var signal = {
    f: 0,
    v,
    reactions: null,
    equals,
    rv: 0,
    wv: 0,
  };
  if (dev_fallback_default && tracing_mode_flag) {
    signal.created = stack2 ?? get_error("created at");
    signal.updated = null;
    signal.set_during_effect = false;
    signal.trace = null;
  }
  return signal;
}
// @__NO_SIDE_EFFECTS__
function state(v, stack2) {
  const s = source(v, stack2);
  push_reaction_value(s);
  return s;
}
// @__NO_SIDE_EFFECTS__
function mutable_source(initial_value, immutable = false, trackable = true) {
  const s = source(initial_value);
  if (!immutable) {
    s.equals = safe_equals;
  }
  if (
    legacy_mode_flag &&
    trackable &&
    component_context !== null &&
    component_context.l !== null
  ) {
    (component_context.l.s ??= []).push(s);
  }
  return s;
}
function check_mutation(source2) {
  if (
    active_reaction !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
    // to ensure we error if state is set inside an inspect effect
    (!untracking || (active_reaction.f & EAGER_EFFECT) !== 0) &&
    is_runes() &&
    (active_reaction.f & (DERIVED | BLOCK_EFFECT | ASYNC | EAGER_EFFECT)) !==
      0 &&
    (current_sources === null || !current_sources.has(source2))
  ) {
    state_unsafe_mutation();
  }
}
function set2(source2, value, should_proxy = false) {
  check_mutation(source2);
  return unchecked_set(source2, value, should_proxy);
}
function unchecked_set(source2, value, should_proxy = false) {
  let new_value = should_proxy ? proxy(value) : value;
  if (dev_fallback_default) {
    tag_proxy(
      new_value,
      /** @type {string} */
      source2.label,
    );
  }
  return internal_set(source2, new_value, legacy_updates);
}
function set_number(source2, value) {
  check_mutation(source2);
  return internal_set(source2, value, legacy_updates);
}
function internal_set(source2, value, updated_during_traversal = null) {
  var same = source2.equals(value) && (source2.f & ERROR_VALUE) === 0;
  var entry = batch_values?.get(source2);
  if (
    !same ||
    (entry !== void 0 && (entry.e || !source2.equals.call(entry, value)))
  ) {
    var batch = Batch.ensure();
    if ((source2.f & (DERIVED | DIRTY | ASSIGNED)) === (DERIVED | DIRTY)) {
      execute_derived(
        /** @type {Derived} */
        source2,
      );
    }
    batch.capture(source2, value, same, false, updated_during_traversal);
    if (dev_fallback_default) {
      if (tracing_mode_flag || active_effect !== null) {
        source2.updated ??= /* @__PURE__ */ new Map();
        source_stacks.add(source2);
        const count = (source2.updated.get("")?.count ?? 0) + 1;
        source2.updated.set("", {
          error:
            /** @type {any} */
            null,
          count,
        });
        if (tracing_mode_flag || count > 5) {
          const error = get_error("updated at");
          if (error !== null) {
            let entry2 = source2.updated.get(error.stack);
            if (!entry2) {
              entry2 = { error, count: 0 };
              source2.updated.set(error.stack, entry2);
            }
            entry2.count++;
          }
        }
      }
      if (active_effect !== null) {
        source2.set_during_effect = true;
      }
    }
    if (
      is_runes() &&
      active_effect !== null &&
      (active_effect.f & CLEAN) !== 0 &&
      (active_effect.f & (BRANCH_EFFECT | ROOT_EFFECT)) === 0
    ) {
      if (untracked_writes === null) {
        set_untracked_writes([source2]);
      } else {
        untracked_writes.push(source2);
      }
    }
  } else if (is_destroying_effect) {
    teardown_write(source2);
  }
  return value;
}
function flush_eager_effects() {
  in_real_world(run_eager_effects);
}
function run_eager_effects() {
  for (const effect2 of eager_effects) {
    if ((effect2.f & CLEAN) !== 0) {
      set_signal_status(effect2, MAYBE_DIRTY);
    }
    let dirty;
    try {
      dirty = is_dirty(effect2);
    } catch {
      dirty = true;
    }
    if (dirty) {
      update_effect(effect2);
    }
  }
  eager_effects.clear();
}
function update(source2, d = 1) {
  var value = get(source2);
  var result = d === 1 ? value++ : value--;
  set_number(source2, value);
  return result;
}
function unchecked_increment(source2) {
  unchecked_set(source2, source2.v + 1);
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/proxy.js
var regex_is_valid_identifier = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
function batch_value(source2) {
  return (batch_values?.get(source2) ?? source2).v;
}
function observed_value(source2) {
  var entry =
    is_destroying_effect && source2.wv <= teardown_version
      ? teardown_context?.reverted_values.get(source2)
      : void 0;
  return (entry ?? batch_values?.get(source2) ?? source2).v;
}
function proxy(value) {
  if (
    typeof value !== "object" ||
    value === null ||
    STATE_SYMBOL in value ||
    COMPONENT_SYMBOL in value
  ) {
    return value;
  }
  const prototype = get_prototype_of(value);
  if (prototype !== object_prototype && prototype !== array_prototype) {
    return value;
  }
  var sources = /* @__PURE__ */ new Map();
  var is_proxied_array = is_array(value);
  var version = state(0);
  var stack2 =
    dev_fallback_default && tracing_mode_flag ? get_error("created at") : null;
  var parent_version = update_version;
  var with_parent = (fn) => {
    if (update_version === parent_version) {
      return fn();
    }
    var reaction = active_reaction;
    var version2 = update_version;
    set_active_reaction(null);
    set_update_version(parent_version);
    var result = fn();
    set_active_reaction(reaction);
    set_update_version(version2);
    return result;
  };
  if (is_proxied_array) {
    sources.set(
      "length",
      state(
        /** @type {any[]} */
        value.length,
        stack2,
      ),
    );
    if (dev_fallback_default) {
      value =
        /** @type {any} */
        inspectable_array(
          /** @type {any[]} */
          value,
        );
    }
  }
  var path = "";
  let updating = false;
  function update_path(new_path) {
    if (updating) return;
    updating = true;
    path = new_path;
    tag(version, `${path} version`);
    for (const [prop2, source2] of sources) {
      tag(source2, get_label(path, prop2));
    }
    updating = false;
  }
  var initial_source = (prop2, descriptor) =>
    with_parent(() => {
      var value2 = descriptor?.writable ? descriptor.value : UNINITIALIZED;
      var s = state(value2, stack2);
      try {
        s.v = proxy(value2);
      } catch {}
      if (dev_fallback_default) {
        tag(s, get_label(path, prop2));
      }
      return s;
    });
  return new Proxy(
    /** @type {any} */
    value,
    {
      defineProperty(_, prop2, descriptor) {
        if (
          !("value" in descriptor) ||
          descriptor.configurable === false ||
          descriptor.enumerable === false ||
          descriptor.writable === false
        ) {
          state_descriptors_fixed();
        }
        check_mutation(version);
        var s = sources.get(prop2);
        if (s === void 0) {
          with_parent(() => {
            var s2 = state(descriptor.value, stack2);
            sources.set(prop2, s2);
            if (dev_fallback_default && typeof prop2 === "string") {
              tag(s2, get_label(path, prop2));
            }
            return s2;
          });
        } else {
          unchecked_set(s, descriptor.value, true);
        }
        return true;
      },
      deleteProperty(target, prop2) {
        check_mutation(version);
        var s = sources.get(prop2);
        if (s === void 0 && prop2 in target) {
          s = initial_source(prop2, get_descriptor(target, prop2));
          sources.set(prop2, s);
        }
        if (s !== void 0) {
          unchecked_set(s, UNINITIALIZED);
          unchecked_increment(version);
        }
        return true;
      },
      get(target, prop2, receiver) {
        if (prop2 === STATE_SYMBOL) {
          return value;
        }
        if (dev_fallback_default && prop2 === PROXY_PATH_SYMBOL) {
          return update_path;
        }
        var s = sources.get(prop2);
        var exists = prop2 in target;
        if (
          s === void 0 &&
          (!exists || get_descriptor(target, prop2)?.writable)
        ) {
          s = with_parent(() => {
            var p = proxy(exists ? target[prop2] : UNINITIALIZED);
            var s2 = state(p, stack2);
            if (dev_fallback_default) {
              tag(s2, get_label(path, prop2));
            }
            return s2;
          });
          sources.set(prop2, s);
        }
        if (s !== void 0) {
          var v = get(s);
          return v === UNINITIALIZED ? void 0 : v;
        }
        return Reflect.get(target, prop2, receiver);
      },
      getOwnPropertyDescriptor(target, prop2) {
        this.has?.(target, prop2);
        var descriptor = Reflect.getOwnPropertyDescriptor(target, prop2);
        var s = sources.get(prop2);
        if (s !== void 0) {
          var value2 = get(s);
          if (value2 === UNINITIALIZED) {
            return void 0;
          }
          if (descriptor && "value" in descriptor) {
            descriptor.value = value2;
          } else {
            return {
              enumerable: true,
              configurable: true,
              value: value2,
              writable: true,
            };
          }
        }
        return descriptor;
      },
      has(target, prop2) {
        if (prop2 === STATE_SYMBOL) {
          return true;
        }
        var s = sources.get(prop2);
        var has = s === void 0 && Reflect.has(target, prop2);
        if (
          s !== void 0 ||
          ((active_effect !== null || active_reaction !== null) &&
            (!has || get_descriptor(target, prop2)?.writable))
        ) {
          if (s === void 0) {
            s = with_parent(() => {
              var p = has ? proxy(target[prop2]) : UNINITIALIZED;
              var s2 = state(p, stack2);
              if (dev_fallback_default) {
                tag(s2, get_label(path, prop2));
              }
              return s2;
            });
            sources.set(prop2, s);
          }
          var value2 = get(s);
          return value2 !== UNINITIALIZED;
        }
        return has;
      },
      set(target, prop2, value2, receiver) {
        check_mutation(version);
        var s = sources.get(prop2);
        var has = prop2 in target;
        if (is_proxied_array && prop2 === "length") {
          for (
            var i = value2;
            i <
            batch_value(
              /** @type {Source<number>} */
              s,
            );
            i += 1
          ) {
            var other_s = sources.get(i + "");
            if (other_s === void 0 && i in target) {
              other_s = initial_source(i + "", get_descriptor(target, i));
              sources.set(i + "", other_s);
            }
            if (other_s !== void 0) {
              unchecked_set(other_s, UNINITIALIZED);
            }
          }
        }
        var descriptor = get_descriptor(target, prop2);
        if (s === void 0) {
          if (!has || descriptor?.writable) {
            s = initial_source(prop2, descriptor);
            unchecked_set(s, proxy(value2));
            sources.set(prop2, s);
          }
        } else {
          has = batch_value(s) !== UNINITIALIZED;
          var p = with_parent(() => proxy(value2));
          unchecked_set(s, p);
        }
        if (descriptor?.set) {
          descriptor.set.call(receiver, value2);
        }
        if (!has) {
          if (is_proxied_array && typeof prop2 === "string") {
            var ls =
              /** @type {Source<number>} */
              sources.get("length");
            var n = Number(prop2);
            if (Number.isInteger(n) && n >= batch_value(ls)) {
              unchecked_set(ls, n + 1);
            }
          }
          unchecked_increment(version);
        }
        return true;
      },
      ownKeys(target) {
        get(version);
        var own_keys = Reflect.ownKeys(target).filter((key3) => {
          var source3 = sources.get(key3);
          return (
            source3 === void 0 || observed_value(source3) !== UNINITIALIZED
          );
        });
        for (var [key2, source2] of sources) {
          if (observed_value(source2) !== UNINITIALIZED && !(key2 in target)) {
            own_keys.push(key2);
          }
        }
        return own_keys;
      },
      setPrototypeOf() {
        state_prototype_fixed();
      },
    },
  );
}
function get_label(path, prop2) {
  if (typeof prop2 === "symbol")
    return `${path}[Symbol(${prop2.description ?? ""})]`;
  if (regex_is_valid_identifier.test(prop2)) return `${path}.${prop2}`;
  return /^\d+$/.test(prop2) ? `${path}[${prop2}]` : `${path}['${prop2}']`;
}
function get_proxied_value(value) {
  try {
    if (value !== null && typeof value === "object" && STATE_SYMBOL in value) {
      return value[STATE_SYMBOL];
    }
  } catch {}
  return value;
}
function is(a, b) {
  return Object.is(get_proxied_value(a), get_proxied_value(b));
}
var ARRAY_MUTATING_METHODS = /* @__PURE__ */ new Set([
  "copyWithin",
  "fill",
  "pop",
  "push",
  "reverse",
  "shift",
  "sort",
  "splice",
  "unshift",
]);
function inspectable_array(array) {
  return new Proxy(array, {
    get(target, prop2, receiver) {
      var value = Reflect.get(target, prop2, receiver);
      if (
        !ARRAY_MUTATING_METHODS.has(
          /** @type {string} */
          prop2,
        )
      ) {
        return value;
      }
      return function (...args) {
        defer_eager_effects();
        try {
          return value.apply(this, args);
        } finally {
          flush_deferred_eager_effects();
        }
      };
    },
  });
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dev/equality.js
function init_array_prototype_warnings() {
  const array_prototype2 = Array.prototype;
  const cleanup = Array.__svelte_cleanup;
  if (cleanup) {
    cleanup();
  }
  const { indexOf, lastIndexOf, includes: includes2 } = array_prototype2;
  array_prototype2.indexOf = function (item, from_index) {
    const index2 = indexOf.call(this, item, from_index);
    if (index2 === -1) {
      for (let i = from_index ?? 0; i < this.length; i += 1) {
        if (get_proxied_value(this[i]) === item) {
          state_proxy_equality_mismatch("array.indexOf(...)");
          break;
        }
      }
    }
    return index2;
  };
  array_prototype2.lastIndexOf = function (item, from_index) {
    const index2 = lastIndexOf.call(this, item, from_index ?? this.length - 1);
    if (index2 === -1) {
      for (let i = 0; i <= (from_index ?? this.length - 1); i += 1) {
        if (get_proxied_value(this[i]) === item) {
          state_proxy_equality_mismatch("array.lastIndexOf(...)");
          break;
        }
      }
    }
    return index2;
  };
  array_prototype2.includes = function (item, from_index) {
    const has = includes2.call(this, item, from_index);
    if (!has) {
      for (let i = 0; i < this.length; i += 1) {
        if (get_proxied_value(this[i]) === item) {
          state_proxy_equality_mismatch("array.includes(...)");
          break;
        }
      }
    }
    return has;
  };
  Array.__svelte_cleanup = () => {
    array_prototype2.indexOf = indexOf;
    array_prototype2.lastIndexOf = lastIndexOf;
    array_prototype2.includes = includes2;
  };
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/operations.js
var $window;
var $document;
var is_firefox;
var first_child_getter = invalid_bundler_config;
var next_sibling_getter = invalid_bundler_config;
function init_operations() {
  if ($window !== void 0) {
    return;
  }
  $window = window;
  $document = document;
  var element_prototype = Element.prototype;
  var node_prototype = Node.prototype;
  var text_prototype = Text.prototype;
  first_child_getter = get_descriptor(node_prototype, "firstChild").get;
  next_sibling_getter = get_descriptor(node_prototype, "nextSibling").get;
  if (is_extensible(element_prototype)) {
    element_prototype[CLASS_CACHE] = void 0;
    element_prototype[ATTRIBUTES_CACHE] = null;
    element_prototype[STYLE_CACHE] = void 0;
    element_prototype.__e = void 0;
  }
  if (is_extensible(text_prototype)) {
    text_prototype[TEXT_CACHE] = void 0;
  }
  if (dev_fallback_default) {
    is_firefox = /Firefox/.test(navigator.userAgent);
    define_property(element_prototype, "__svelte_meta", {
      value: null,
      enumerable: false,
      writable: true,
      configurable: true,
    });
    init_array_prototype_warnings();
  }
}
function create_text(value) {
  if (current_renderer)
    return (
      /** @type {Text} */
      current_renderer.createText(value)
    );
  return document.createTextNode(value);
}
function create_hydration_text() {
  if (current_renderer)
    return (
      /** @type {Text} */
      current_renderer.createText("")
    );
  return document.createTextNode("");
}
function create_anchor() {
  if (current_renderer)
    return (
      /** @type {Text} */
      current_renderer.createComment("")
    );
  return document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function get_first_child(node) {
  if (current_renderer)
    return (
      /** @type {TemplateNode | null} */
      current_renderer.getFirstChild(node)
    );
  return (
    /** @type {TemplateNode | null} */
    first_child_getter.call(node)
  );
}
// @__NO_SIDE_EFFECTS__
function get_next_sibling(node) {
  if (current_renderer)
    return (
      /** @type {TemplateNode | null} */
      current_renderer.getNextSibling(node)
    );
  return (
    /** @type {TemplateNode | null} */
    next_sibling_getter.call(node)
  );
}
function child(node, is_text) {
  if (!hydrating) {
    return /* @__PURE__ */ get_first_child(node);
  }
  var child2 = /* @__PURE__ */ get_first_child(hydrate_node);
  if (child2 === null) {
    child2 =
      /** @type {TemplateNode} */
      append_child(hydrate_node, create_hydration_text());
  } else if (is_text && node_type(child2) !== TEXT_NODE) {
    var text2 = create_hydration_text();
    insert_before(child2, text2);
    set_hydrate_node(text2);
    return text2;
  }
  if (is_text) {
    merge_text_nodes(
      /** @type {Text} */
      child2,
    );
  }
  set_hydrate_node(child2);
  return child2;
}
function first_child(node, is_text = false) {
  if (!hydrating) {
    var first = /* @__PURE__ */ get_first_child(node);
    if (is_comment(first) && get_node_value(first) === "")
      return /* @__PURE__ */ get_next_sibling(first);
    return first;
  }
  if (is_text) {
    if (node_type(hydrate_node) !== TEXT_NODE) {
      var text2 = create_hydration_text();
      if (hydrate_node) insert_before(hydrate_node, text2);
      set_hydrate_node(text2);
      return text2;
    }
    merge_text_nodes(
      /** @type {Text} */
      hydrate_node,
    );
  }
  return hydrate_node;
}
function only_child(node, is_text = false) {
  if (!hydrating) {
    return /* @__PURE__ */ get_first_child(node);
  }
  var first = child(node, is_text);
  reset(node);
  return first;
}
function sibling(node, count = 1, is_text = false) {
  let next_sibling = hydrating ? hydrate_node : node;
  var last_sibling;
  while (count--) {
    last_sibling = next_sibling;
    next_sibling =
      /** @type {TemplateNode} */
      /* @__PURE__ */ get_next_sibling(next_sibling);
  }
  if (!hydrating) {
    return next_sibling;
  }
  if (is_text) {
    if (node_type(next_sibling) !== TEXT_NODE) {
      var text2 = create_hydration_text();
      if (next_sibling === null) {
        if (last_sibling) insert_after(last_sibling, text2);
      } else {
        insert_before(next_sibling, text2);
      }
      set_hydrate_node(text2);
      return text2;
    }
    merge_text_nodes(
      /** @type {Text} */
      next_sibling,
    );
  }
  set_hydrate_node(next_sibling);
  return next_sibling;
}
function clear_text_content(node) {
  if (current_renderer) {
    var child2 = current_renderer.getFirstChild(node);
    while (child2 !== null) {
      var next2 = current_renderer.getNextSibling(child2);
      current_renderer.remove(child2);
      child2 = next2;
    }
    return;
  }
  node.textContent = "";
}
function should_defer_append() {
  if (!async_mode_flag && eager_block_writes === null) return false;
  var flags2 =
    /** @type {Effect} */
    active_effect.f;
  return (flags2 & REACTION_RAN) !== 0;
}
function create_element(tag2, namespace, is2) {
  if (current_renderer) {
    return current_renderer.createElement(tag2);
  }
  if (namespace == null || namespace === NAMESPACE_HTML) {
    return (
      /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
      is2
        ? document.createElement(tag2, { is: is2 })
        : document.createElement(tag2)
    );
  }
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    is2
      ? document.createElementNS(namespace, tag2, { is: is2 })
      : document.createElementNS(namespace, tag2)
  );
}
function create_fragment() {
  if (current_renderer)
    return (
      /** @type {DocumentFragment} */
      current_renderer.createFragment()
    );
  return document.createDocumentFragment();
}
function create_comment(data = "") {
  if (current_renderer)
    return (
      /** @type {Comment} */
      current_renderer.createComment(data)
    );
  return document.createComment(data);
}
function set_attribute(element2, key2, value = "") {
  if (current_renderer) {
    current_renderer.setAttribute(element2, key2, value);
    return;
  }
  if (key2.startsWith("xlink:")) {
    element2.setAttributeNS("http://www.w3.org/1999/xlink", key2, value);
    return;
  }
  return element2.setAttribute(key2, value);
}
function merge_text_nodes(text2) {
  if (current_renderer) return;
  if (
    /** @type {string} */
    text2.nodeValue.length < 65536
  ) {
    return;
  }
  let next2 = text2.nextSibling;
  while (next2 !== null && node_type(next2) === TEXT_NODE) {
    next2.remove();
    text2.nodeValue += /** @type {string} */ next2.nodeValue;
    next2 = text2.nextSibling;
  }
}
function is_comment(node) {
  if (current_renderer) return !!node && node_type(node) === COMMENT_NODE;
  return node instanceof Comment;
}
function node_type(node) {
  if (node == null) return void 0;
  if (current_renderer) {
    const type = current_renderer.getNodeType(node);
    return CUSTOM_RENDERER_NODE_TYPE_MAP[type];
  }
  return node.nodeType;
}
function node_name(node) {
  if (current_renderer) {
    return "";
  }
  return node.nodeName;
}
function get_last_child(node) {
  if (current_renderer)
    return (
      /** @type {TemplateNode | null} */
      current_renderer.getLastChild(node)
    );
  return (
    /** @type {TemplateNode | null} */
    node.lastChild
  );
}
function get_parent_node(node) {
  if (current_renderer)
    return (
      /** @type {TemplateNode | null} */
      current_renderer.getParent(node)
    );
  return (
    /** @type {TemplateNode | null} */
    node.parentNode
  );
}
function append_child(parent, child2) {
  if (current_renderer) {
    current_renderer.insert(parent, child2, null);
    return child2;
  }
  return parent.appendChild(child2);
}
function insert_before(ref_node, new_node) {
  if (current_renderer) {
    var parent = current_renderer.getParent(ref_node);
    current_renderer.insert(parent, new_node, ref_node);
    return;
  }
  ref_node.before(new_node);
}
function insert_after(ref_node, new_node) {
  if (current_renderer) {
    var parent = current_renderer.getParent(ref_node);
    var next2 = current_renderer.getNextSibling(ref_node);
    current_renderer.insert(parent, new_node, next2);
    return;
  }
  ref_node.after(new_node);
}
function remove_node(node) {
  if (current_renderer) {
    current_renderer.remove(node);
    return;
  }
  node.remove();
}
function remove_child(parent, child2) {
  if (current_renderer) {
    current_renderer.remove(child2);
    return child2;
  }
  return (
    /** @type {ChildNode} */
    parent.removeChild(child2)
  );
}
function set_text_content(node, value) {
  if (current_renderer) {
    custom_renderer_unsupported_operation("textContent");
  }
  node.textContent = value;
}
function set_node_value(node, value) {
  if (current_renderer) {
    current_renderer.setText(node, value);
    return;
  }
  node.nodeValue = value;
}
function get_node_value(node) {
  if (current_renderer) return current_renderer.getText(node);
  return node.nodeValue;
}
function set_renderer_property(renderer, element2, name, value) {
  if (value == null) {
    renderer.removeAttribute(element2, name);
  } else {
    renderer.setAttribute(element2, name, value);
  }
}
function set_element_value(element2, value) {
  if (current_renderer) {
    set_renderer_property(current_renderer, element2, "value", value);
    return;
  }
  element2.value = value ?? "";
}
function set_element_checked(element2, checked) {
  if (current_renderer) {
    set_renderer_property(current_renderer, element2, "checked", checked);
    return;
  }
  element2.checked = checked;
}
function set_element_default_value(element2, value) {
  if (current_renderer) {
    set_renderer_property(current_renderer, element2, "defaultValue", value);
    return;
  }
  const existing_value = element2.value;
  element2.defaultValue = value;
  element2.value = existing_value;
}
function set_element_default_checked(element2, checked) {
  if (current_renderer) {
    set_renderer_property(
      current_renderer,
      element2,
      "defaultChecked",
      checked,
    );
    return;
  }
  const existing_value = element2.checked;
  element2.defaultChecked = checked;
  element2.checked = existing_value;
}
function get_attribute(element2, name) {
  if (current_renderer) return current_renderer.getAttribute(element2, name);
  return element2.getAttribute(name);
}
function remove_attribute(element2, name) {
  if (current_renderer) {
    current_renderer.removeAttribute(element2, name);
    return;
  }
  element2.removeAttribute(name);
}
function has_attribute(element2, name) {
  if (current_renderer) return current_renderer.hasAttribute(element2, name);
  return element2.hasAttribute(name);
}
function set_inner_html(element2, value) {
  if (current_renderer) {
    custom_renderer_unsupported_operation("innerHTML");
  }
  element2.innerHTML = value;
}
function import_node2(node, deep) {
  if (current_renderer) {
    custom_renderer_unsupported_operation("importNode");
  }
  return document.importNode(node, deep);
}
function add_event_listener(target, type, handler, options) {
  if (current_renderer) {
    current_renderer.addEventListener(target, type, handler, options);
    return;
  }
  target.addEventListener(type, handler, options);
}
function remove_event_listener(target, type, handler, options) {
  if (current_renderer) {
    current_renderer.removeEventListener(target, type, handler, options);
    return;
  }
  target.removeEventListener(type, handler, options);
}
function style_set_property(element2, property, value, priority) {
  element2.style.setProperty(property, value, priority);
}
function style_remove_property(element2, property) {
  element2.style.removeProperty(property);
}
function set_css_text(element2, value) {
  if (current_renderer) {
    current_renderer.setAttribute(element2, "style", value);
    return;
  }
  element2.style.cssText = value;
}
function class_list_toggle(element2, name, force) {
  element2.classList.toggle(name, force);
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/error-handling.js
var adjustments = /* @__PURE__ */ new WeakMap();
function handle_error(error) {
  var effect2 = active_effect;
  if (effect2 === null) {
    return error;
  }
  if (
    dev_fallback_default &&
    error instanceof Error &&
    !adjustments.has(error)
  ) {
    adjustments.set(error, get_adjustments(error, effect2));
  }
  if ((effect2.f & REACTION_RAN) === 0 && (effect2.f & EFFECT) === 0) {
    if (dev_fallback_default && !effect2.parent && error instanceof Error) {
      apply_adjustments(error);
    }
    throw error;
  }
  invoke_error_boundary(error, effect2);
}
function invoke_error_boundary(error, effect2) {
  if (error === HYDRATION_ERROR) {
    throw error;
  }
  if (effect2 !== null && (effect2.f & DESTROYED) !== 0) {
    return;
  }
  while (effect2 !== null) {
    if (
      (effect2.f & BOUNDARY_EFFECT) !== 0 &&
      (effect2.f & (DESTROYED | DESTROYING)) === 0
    ) {
      if ((effect2.f & REACTION_RAN) === 0) {
        throw error;
      }
      try {
        effect2.b.error(error);
        return;
      } catch (e) {
        error = e;
      }
    }
    effect2 = effect2.parent;
  }
  if (dev_fallback_default && error instanceof Error) {
    apply_adjustments(error);
  }
  throw error;
}
function get_adjustments(error, effect2) {
  const message_descriptor = get_descriptor(error, "message");
  if (message_descriptor && !message_descriptor.configurable) return;
  var indent = is_firefox ? "  " : "	";
  var component_stack = `
${indent}in ${effect2.fn?.name || "<unknown>"}`;
  var context = effect2.ctx;
  while (context !== null) {
    component_stack += `
${indent}in ${context.function?.[FILENAME].split("/").pop()}`;
    context = context.p;
  }
  return {
    message:
      error.message +
      `
${component_stack}
`,
    stack: error.stack
      ?.split("\n")
      .filter((line) => !line.includes("svelte/src/internal"))
      .join("\n"),
  };
}
function apply_adjustments(error) {
  const adjusted = adjustments.get(error);
  if (adjusted) {
    define_property(error, "message", {
      value: adjusted.message,
    });
    define_property(error, "stack", {
      value: adjusted.stack,
    });
  }
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/reactivity/effects.js
function validate_effect(rune) {
  if (active_effect === null) {
    if (active_reaction === null) {
      effect_orphan(rune);
    }
    effect_in_unowned_derived();
  }
  if (is_destroying_effect) {
    effect_in_teardown(rune);
  }
}
function push_effect(effect2, parent_effect) {
  var parent_last = parent_effect.last;
  if (parent_last === null) {
    parent_effect.last = parent_effect.first = effect2;
  } else {
    parent_last.next = effect2;
    effect2.prev = parent_last;
    parent_effect.last = effect2;
  }
}
function create_effect(type, fn) {
  var parent = active_effect;
  if (dev_fallback_default) {
    while (parent !== null && (parent.f & EAGER_EFFECT) !== 0) {
      parent = parent.parent;
    }
  }
  if (parent !== null && (parent.f & INERT) !== 0) {
    type |= INERT;
  }
  var effect2 = {
    ctx: component_context,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: type | DIRTY | CONNECTED,
    first: null,
    fn,
    last: null,
    next: null,
    parent,
    b: parent && parent.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null,
    r: current_renderer,
  };
  if (dev_fallback_default) {
    effect2.component_function = dev_current_component_function;
  }
  var e = effect2;
  if ((type & EFFECT) !== 0) {
    if (collected_effects !== null) {
      collected_effects.push(effect2);
    } else {
      Batch.ensure().schedule(effect2, DIRTY);
    }
  } else if (fn !== null) {
    try {
      update_effect(effect2);
    } catch (e2) {
      destroy_effect(effect2);
      throw e2;
    }
    if (
      e.edges === null &&
      e.teardown === null &&
      e.nodes === null &&
      e.first === e.last && // either `null`, or a singular child
      (e.f & EFFECT_PRESERVED) === 0
    ) {
      e = e.first;
      if (
        (type & BLOCK_EFFECT) !== 0 &&
        (type & EFFECT_TRANSPARENT) !== 0 &&
        e !== null
      ) {
        e.f |= EFFECT_TRANSPARENT;
      }
    }
  }
  if (e !== null) {
    e.parent = parent;
    if (parent !== null) {
      push_effect(e, parent);
    }
    if (
      active_reaction !== null &&
      (active_reaction.f & DERIVED) !== 0 &&
      (type & ROOT_EFFECT) === 0
    ) {
      var derived3 =
        /** @type {Derived} */
        active_reaction;
      (derived3.effects ??= []).push(e);
    }
  }
  return effect2;
}
function effect_tracking() {
  return active_reaction !== null && !untracking;
}
function teardown(fn) {
  const effect2 = create_effect(RENDER_EFFECT, null);
  set_signal_status(effect2, CLEAN);
  effect2.teardown = fn;
  return effect2;
}
function user_effect(fn) {
  validate_effect("$effect");
  if (dev_fallback_default) {
    define_property(fn, "name", {
      value: "$effect",
    });
  }
  var flags2 =
    /** @type {Effect} */
    active_effect.f;
  var defer =
    !active_reaction &&
    (flags2 & BRANCH_EFFECT) !== 0 &&
    component_context !== null &&
    !component_context.i;
  if (defer) {
    var context =
      /** @type {ComponentContext} */
      component_context;
    (context.e ??= []).push(fn);
  } else {
    return create_user_effect(fn);
  }
}
function create_user_effect(fn) {
  return create_effect(EFFECT | USER_EFFECT, fn);
}
var eager_effects_used = false;
function effect_root(fn) {
  Batch.ensure();
  const effect2 = create_effect(ROOT_EFFECT | EFFECT_PRESERVED, fn);
  return () => {
    destroy_effect(effect2);
  };
}
function component_root(fn) {
  Batch.ensure();
  const effect2 = create_effect(ROOT_EFFECT | EFFECT_PRESERVED, fn);
  return (options = {}) => {
    return new Promise((fulfil) => {
      if (options.outro) {
        pause_effect(effect2, () => {
          destroy_effect(effect2);
          fulfil(void 0);
        });
      } else {
        destroy_effect(effect2);
        fulfil(void 0);
      }
    });
  };
}
function effect(fn) {
  return create_effect(EFFECT, fn);
}
function async_effect(fn) {
  return create_effect(ASYNC | EFFECT_PRESERVED, fn);
}
function render_effect(fn, flags2 = 0) {
  return create_effect(RENDER_EFFECT | flags2, fn);
}
function template_effect(fn, sync = [], async2 = [], blockers = []) {
  flatten(blockers, sync, async2, (values) => {
    create_effect(RENDER_EFFECT, () => {
      fn(...values.map(get));
    });
  });
}
function block(fn, flags2 = 0) {
  var effect2 = create_effect(BLOCK_EFFECT | flags2, fn);
  if (dev_fallback_default) {
    effect2.dev_stack = dev_stack;
  }
  return effect2;
}
function managed(fn, flags2 = 0) {
  var effect2 = create_effect(MANAGED_EFFECT | flags2, fn);
  if (dev_fallback_default) {
    effect2.dev_stack = dev_stack;
  }
  return effect2;
}
function branch(fn) {
  return create_effect(BRANCH_EFFECT | EFFECT_PRESERVED, fn);
}
function execute_effect_teardown(effect2) {
  var teardown2 = effect2.teardown;
  if (teardown2 !== null) {
    const previously_destroying_effect = is_destroying_effect;
    const previous_teardown_version = teardown_version;
    const previous_teardown_context = teardown_context;
    const previous_reaction = active_reaction;
    set_is_destroying_effect(true);
    set_active_reaction(null);
    try {
      teardown2.call(null);
    } catch (error) {
      invoke_error_boundary(error, effect2.parent);
    } finally {
      set_is_destroying_effect(
        previously_destroying_effect,
        previous_teardown_version,
      );
      set_teardown_context(previous_teardown_context);
      set_active_reaction(previous_reaction);
    }
  }
}
function destroy_effect_children(signal, remove_dom = false) {
  var effect2 = signal.first;
  signal.first = signal.last = null;
  while (effect2 !== null) {
    abort_all(effect2);
    var next2 = effect2.next;
    if ((effect2.f & ROOT_EFFECT) !== 0) {
      effect2.parent = null;
    } else {
      destroy_effect(effect2, remove_dom);
    }
    effect2 = next2;
  }
}
function destroy_block_effect_children(signal) {
  var effect2 = signal.first;
  while (effect2 !== null) {
    var next2 = effect2.next;
    if ((effect2.f & BRANCH_EFFECT) === 0) {
      destroy_effect(effect2);
    }
    effect2 = next2;
  }
}
function destroy_effect(effect2, remove_dom = true) {
  var removed = false;
  var previous_renderer = custom_renderers_flag
    ? push_renderer(effect2.r)
    : null;
  try {
    if (
      (remove_dom || (effect2.f & HEAD_EFFECT) !== 0) &&
      effect2.nodes !== null &&
      effect2.nodes.end !== null
    ) {
      remove_effect_dom(
        effect2.nodes.start,
        /** @type {TemplateNode} */
        effect2.nodes.end,
      );
      removed = true;
    }
    effect2.f |= DESTROYING;
    destroy_effect_children(effect2, remove_dom && !removed);
    remove_reactions(effect2);
    var transitions = effect2.nodes && effect2.nodes.t;
    if (transitions !== null) {
      for (const transition2 of transitions) {
        transition2.stop();
      }
    }
    execute_effect_teardown(effect2);
  } finally {
    if (custom_renderers_flag) pop_renderer(previous_renderer);
  }
  effect2.f ^= DESTROYING;
  effect2.f |= DESTROYED;
  var parent = effect2.parent;
  if (parent !== null && parent.first !== null) {
    unlink_effect(effect2);
  }
  if (dev_fallback_default) {
    effect2.component_function = null;
  }
  effect2.next =
    effect2.prev =
    effect2.teardown =
    effect2.ctx =
    effect2.deps =
    effect2.dv =
    effect2.edges =
    effect2.fn =
    effect2.nodes =
    effect2.ac =
    effect2.b =
    effect2.r =
      null;
}
function remove_effect_dom(node, end) {
  while (node !== null) {
    var next2 = node === end ? null : get_next_sibling(node);
    remove_node(
      /** @type {ChildNode} */
      node,
    );
    node = next2;
  }
}
function unlink_effect(effect2) {
  var parent = effect2.parent;
  var prev = effect2.prev;
  var next2 = effect2.next;
  if (prev !== null) prev.next = next2;
  if (next2 !== null) next2.prev = prev;
  if (parent !== null) {
    if (parent.first === effect2) parent.first = next2;
    if (parent.last === effect2) parent.last = prev;
  }
}
function pause_effect(effect2, callback, destroy = true) {
  var transitions = [];
  effect2.f |= PAUSED;
  pause_children(effect2, transitions, true);
  var fn = () => {
    if (destroy) destroy_effect(effect2);
    if (callback) callback();
  };
  var remaining = transitions.length;
  if (remaining > 0) {
    var context = teardown_context;
    var check = () => {
      if (!--remaining) {
        var previous_context = teardown_context;
        try {
          if (context) {
            context.derived_cache.clear();
            set_teardown_context(context);
          }
          fn();
        } finally {
          if (context) set_teardown_context(previous_context);
        }
      }
    };
    for (var transition2 of transitions) {
      transition2.out(check);
    }
  } else {
    fn();
  }
}
function pause_children(effect2, transitions, local) {
  if ((effect2.f & INERT) !== 0) return;
  effect2.f ^= INERT;
  var t = effect2.nodes && effect2.nodes.t;
  if (t !== null) {
    for (const transition2 of t) {
      if (transition2.is_global || local) {
        transitions.push(transition2);
      }
    }
  }
  var child2 = effect2.first;
  while (child2 !== null) {
    var sibling2 = child2.next;
    if ((child2.f & ROOT_EFFECT) === 0) {
      var transparent =
        (child2.f & EFFECT_TRANSPARENT) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        ((child2.f & BRANCH_EFFECT) !== 0 && (effect2.f & BLOCK_EFFECT) !== 0);
      pause_children(child2, transitions, transparent ? local : false);
    }
    child2 = sibling2;
  }
}
function resume_effect(effect2) {
  effect2.f &= ~PAUSED;
  resume_children(effect2, true);
}
function resume_children(effect2, local) {
  if ((effect2.f & PAUSED) !== 0) return;
  if ((effect2.f & INERT) === 0) return;
  effect2.f ^= INERT;
  var needs_reveal =
    async_mode_flag &&
    (effect2.f & BOUNDARY_EFFECT) !== 0 &&
    effect2.b?.is_pending;
  if ((effect2.f & CLEAN) === 0 || needs_reveal) {
    Batch.ensure().schedule(effect2, MAYBE_DIRTY);
  }
  var child2 = effect2.first;
  while (child2 !== null) {
    var sibling2 = child2.next;
    var transparent =
      (child2.f & EFFECT_TRANSPARENT) !== 0 || (child2.f & BRANCH_EFFECT) !== 0;
    resume_children(child2, transparent ? local : false);
    child2 = sibling2;
  }
  var t = effect2.nodes && effect2.nodes.t;
  if (t !== null) {
    for (const transition2 of t) {
      if (transition2.is_global || local) {
        transition2.in();
      }
    }
  }
}
function move_effect(effect2, fragment) {
  if (!effect2.nodes) return;
  var previous_renderer = custom_renderers_flag
    ? push_renderer(effect2.r)
    : null;
  try {
    var node = effect2.nodes.start;
    var end = effect2.nodes.end;
    while (node !== null) {
      var next2 = node === end ? null : get_next_sibling(node);
      append_child(fragment, node);
      node = next2;
    }
  } finally {
    if (custom_renderers_flag) pop_renderer(previous_renderer);
  }
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/legacy.js
var captured_signals = null;

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/elements/misc.js
function autofocus(dom, value) {
  if (value) {
    const body = document.body;
    dom.autofocus = true;
    queue_micro_task(() => {
      if (document.activeElement === body) {
        dom.focus();
      }
    });
  }
}
function remove_textarea_child(dom) {
  if (hydrating && get_first_child(dom) !== null) {
    clear_text_content(dom);
  }
}
var listening_to_form_reset = false;
function add_form_reset_listener() {
  if (!listening_to_form_reset) {
    listening_to_form_reset = true;
    add_event_listener(
      document,
      "reset",
      (evt) => {
        Promise.resolve().then(() => {
          if (!evt.defaultPrevented) {
            for (const e of /**@type {HTMLFormElement} */
            evt.target.elements) {
              e[FORM_RESET_HANDLER]?.();
            }
          }
        });
      },
      // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
      { capture: true },
    );
  }
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/elements/bindings/shared.js
function without_reactive_context(fn) {
  var previous_reaction = active_reaction;
  var previous_effect = active_effect;
  set_active_reaction(null);
  set_active_effect(null);
  try {
    return fn();
  } finally {
    set_active_reaction(previous_reaction);
    set_active_effect(previous_effect);
  }
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/runtime.js
var is_destroying_effect = false;
var teardown_version = 0;
function set_is_destroying_effect(value, version = write_version) {
  is_destroying_effect = value;
  teardown_version = version;
}
var teardown_run = { v: void 0, wv: 0, e: false, assigned: false };
var active_reaction = null;
var untracking = false;
function set_active_reaction(reaction) {
  active_reaction = reaction;
}
var active_effect = null;
function set_active_effect(effect2) {
  active_effect = effect2;
}
var current_sources = null;
function push_reaction_value(value) {
  if (
    active_reaction !== null &&
    ((!async_mode_flag && (active_reaction.f & REACTION_IS_UPDATING) !== 0) ||
      (active_reaction.f & DERIVED) !== 0)
  ) {
    (current_sources ??= /* @__PURE__ */ new Set()).add(value);
  }
}
var new_deps = null;
var skipped_deps = 0;
var view_read_versions = null;
var untracked_writes = null;
function set_untracked_writes(value) {
  untracked_writes = value;
}
var write_version = 1;
var read_version = 0;
var update_version = read_version;
function set_update_version(value) {
  update_version = value;
}
var checked_deps = 0;
var derived_checks = null;
var derived_checks_version = 0;
function invalidate_derived_checks() {
  if (checked_deps !== 0) {
    derived_checks?.clear();
    derived_checks_version++;
  }
}
function end_derived_checks() {
  checked_deps = 0;
  derived_checks = null;
}
function get_view_check(derived3) {
  if (derived_checks === null) return;
  var check = derived_checks.get(derived3);
  if (check && check.entry.wv === check.wv) return check.entry;
}
function set_view_check(derived3, entry, version) {
  if (derived_checks !== null && version === derived_checks_version) {
    derived_checks.set(derived3, { entry, wv: entry.wv });
  }
}
function increment_write_version(is_derived = false) {
  if (!is_derived) invalidate_derived_checks();
  return ++write_version;
}
function version_of(signal) {
  if (batch_values === null) {
    update_derived(signal);
    return signal.wv;
  }
  if ((signal.f & DERIVED) !== 0) {
    return get_view(
      /** @type {Derived} */
      signal,
    ).wv;
  }
  return (batch_values.get(signal) ?? signal).wv;
}
function is_current(deps, dv) {
  if (deps !== null) {
    if (checked_deps !== 0 && batch_values !== null) {
      checked_deps += dv.length;
      if (checked_deps > 1e5) derived_checks ??= /* @__PURE__ */ new Map();
    }
    for (var i = 0; i < dv.length; i++) {
      if (version_of(deps[i]) !== dv[i]) return false;
    }
  }
  return true;
}
function changed_since(deps, wv, unchanged = null) {
  if (deps !== null) {
    for (var i = 0; i < deps.length; i++) {
      var dep = deps[i];
      if ((dep.f & DERIVED) === 0) {
        if (version_of(dep) > wv) return true;
        continue;
      }
      var run3 =
        /** @type {Derived} */
        dep;
      if (batch_values === null) {
        update_derived(
          /** @type {Derived} */
          dep,
        );
      } else {
        run3 = get_view(
          /** @type {Derived} */
          dep,
        );
      }
      if (run3.wv > wv) {
        var assigned =
          run3 === dep ? (dep.f & ASSIGNED) !== 0 : !("dv" in run3);
        if (assigned) return true;
        if (unchanged === null) {
          unchanged = /* @__PURE__ */ new Set();
        } else if (unchanged.has(run3)) {
          continue;
        }
        if (
          changed_since(
            /** @type {DerivedRecord} */
            run3.deps,
            wv,
            unchanged,
          )
        ) {
          return true;
        }
        unchanged.add(run3);
      }
    }
  }
  return false;
}
function run_of(reaction) {
  return (
    ((reaction.f & (BLOCK_EFFECT | ASYNC)) !== 0 &&
      view_batch?.get_record(reaction)) ||
    reaction
  );
}
function is_dirty(reaction) {
  var flags2 = reaction.f;
  if ((flags2 & (DIRTY | MAYBE_DIRTY)) === 0) {
    return false;
  }
  if ((flags2 & ASSIGNED) !== 0) {
    if (changed_since(reaction.deps, reaction.wv)) return true;
  } else if ((flags2 & DIRTY) !== 0) {
    return true;
  } else {
    var run3 = run_of(reaction);
    var deps = run3.deps;
    var dv = run3.dv;
    if (dv === null) return true;
    if (batch_values === null) {
      var checking = checked_deps !== 0;
      var checks_version = derived_checks_version;
      if (checking) {
        checked_deps += dv.length;
        if (checked_deps > 1e5) {
          derived_checks ??= /* @__PURE__ */ new Map();
          if (
            (flags2 & CONNECTED) === 0 &&
            derived_checks.get(
              /** @type {Derived} */
              reaction,
            ) === null
          ) {
            return false;
          }
        }
      }
      for (var i = 0, length = dv.length; i < length; i++) {
        var dependency =
          /** @type {Value[]} */
          deps[i];
        update_derived(dependency);
        if (dependency.wv !== dv[i]) return true;
      }
      if (
        checking &&
        (flags2 & (CONNECTED | DERIVED)) === DERIVED &&
        checks_version === derived_checks_version
      ) {
        derived_checks?.set(
          /** @type {Derived} */
          reaction,
          null,
        );
      }
    } else if (!is_current(deps, dv)) {
      return true;
    }
  }
  if ((flags2 & CONNECTED) !== 0) {
    set_signal_status(reaction, CLEAN);
  }
  return false;
}
function schedule_possible_effect_self_invalidation(value, effect2, seen2) {
  var reactions = value.reactions;
  if (reactions === null) return;
  if (
    !async_mode_flag &&
    current_sources !== null &&
    current_sources.has(value)
  ) {
    return;
  }
  for (var i = 0; i < reactions.length; i++) {
    var reaction = reactions[i];
    if ((reaction.f & DERIVED) !== 0) {
      var derived3 =
        /** @type {Derived} */
        reaction;
      seen2 ??= /* @__PURE__ */ new Set();
      if (seen2.has(derived3)) continue;
      seen2.add(derived3);
      schedule_possible_effect_self_invalidation(derived3, effect2, seen2);
    } else if (effect2 === reaction) {
      var batch =
        /** @type {Batch} */
        current_batch;
      batch.schedule(effect2, seen2 === void 0 ? DIRTY : MAYBE_DIRTY);
    }
  }
}
var abort_controller = null;
var abort_signals_used = false;
function abort_signal(controller) {
  if (abort_signals_used && controller) {
    without_reactive_context(() => controller.abort(STALE_REACTION));
  }
}
function abort_record(reaction, record, rerun = false) {
  if (!abort_signals_used || !record?.ac) return;
  for (var b = first_batch; b !== null; b = b.next) {
    if (
      b.records?.get(reaction) === record &&
      !(rerun && (b === view_batch || supersedes(current_batch, b)))
    ) {
      return;
    }
  }
  abort_signal(record.ac);
  record.ac = null;
}
function abort_replaced(reaction, flags2) {
  var batch = current_batch;
  var is_derived = (flags2 & DERIVED) !== 0;
  if (is_derived && is_destroying_effect) return;
  var real = batch === null || !batch.is_fork;
  abort_record(reaction, view_batch?.records?.get(reaction), true);
  if (
    is_derived ? batch_values === null || (real && is_outdated(reaction)) : real
  ) {
    abort_signal(reaction.ac);
  }
  for (var b = first_batch; b !== null; b = b.next) {
    if (supersedes(batch, b))
      abort_record(reaction, b.records?.get(reaction), true);
  }
}
function set_global_signal(reaction) {
  abort_signal(reaction.ac);
  reaction.ac = abort_controller;
}
function is_outdated({ deps, dv }) {
  return (
    dv === null ||
    dv.some(
      (version, i) =>
        /** @type {Value[]} */
        deps[i].wv !== version,
    )
  );
}
function supersedes(batch, other) {
  return (
    batch !== null &&
    !batch.is_fork &&
    !other.is_fork &&
    other.id < batch.id &&
    (batch_values === null ||
      other.previous.size === 0 ||
      batch.folded.includes(other))
  );
}
function abort_all(reaction) {
  if (!abort_signals_used || (reaction.f & HAS_ABORT_CONTROLLER) === 0)
    return false;
  reaction.f ^= HAS_ABORT_CONTROLLER;
  abort_signal(reaction.ac);
  reaction.ac = null;
  for (var b = first_batch; b !== null; b = b.next) {
    var record = b.records?.get(reaction);
    if (record?.ac) {
      abort_signal(record.ac);
      record.ac = null;
    }
  }
  return true;
}
function is_recorded_effect(flags2) {
  if (
    (flags2 & ASYNC) === 0 &&
    (flags2 & (BLOCK_EFFECT | REACTION_RAN)) !== (BLOCK_EFFECT | REACTION_RAN)
  ) {
    return false;
  }
  return view_batch !== null && view_batch === current_batch;
}
function update_reaction(reaction) {
  const batch = current_batch;
  var previous_deps = new_deps;
  var previous_skipped_deps = skipped_deps;
  var previous_view_read_versions = view_read_versions;
  var previous_untracked_writes = untracked_writes;
  var previous_reaction = active_reaction;
  var previous_sources = current_sources;
  var previous_component_context = component_context;
  var previous_untracking = untracking;
  var previous_update_version = update_version;
  var flags2 = reaction.f;
  new_deps = /** @type {null | Value[]} */ null;
  skipped_deps = 0;
  view_read_versions = null;
  untracked_writes = null;
  active_reaction =
    (flags2 & (BRANCH_EFFECT | ROOT_EFFECT)) === 0 ? reaction : null;
  current_sources = null;
  set_component_context(reaction.ctx);
  untracking = false;
  update_version = ++read_version;
  var previous_abort_controller = abort_controller;
  abort_controller = null;
  if (abort_signals_used && (flags2 & HAS_ABORT_CONTROLLER) !== 0) {
    abort_replaced(reaction, flags2);
  }
  try {
    reaction.f |= REACTION_IS_UPDATING;
    var fn =
      /** @type {Function} */
      reaction.fn;
    var result = fn();
    reaction.f |= REACTION_RAN;
    update_dependencies(reaction, flags2, result, false);
    if (
      is_runes() &&
      untracked_writes !== null &&
      !untracking && // bail out if the effect didn't read anything
      (new_deps !== null || skipped_deps > 0) &&
      (reaction.f & (DERIVED | MAYBE_DIRTY | DIRTY)) === 0
    ) {
      for (
        var i = 0;
        i < /** @type {Source[]} */ untracked_writes.length;
        i++
      ) {
        schedule_possible_effect_self_invalidation(
          untracked_writes[i],
          /** @type {Effect} */
          reaction,
        );
      }
    }
    if (previous_reaction !== null && previous_reaction !== reaction) {
      read_version++;
      if (previous_reaction.deps !== null) {
        for (let i2 = 0; i2 < previous_skipped_deps; i2 += 1) {
          previous_reaction.deps[i2].rv = read_version;
        }
      }
      if (previous_deps !== null) {
        for (const dep of previous_deps) {
          dep.rv = read_version;
        }
      }
      if (untracked_writes !== null) {
        if (previous_untracked_writes === null) {
          previous_untracked_writes = untracked_writes;
        } else {
          previous_untracked_writes.push(
            .../** @type {Source[]} */
            untracked_writes,
          );
        }
      }
    }
    return result;
  } catch (error) {
    var value = error;
    try {
      value = handle_error(error);
    } finally {
      update_dependencies(reaction, flags2, value, value === error);
    }
    return value;
  } finally {
    var signal =
      /** @type {AbortController | null} */
      abort_controller?.signal;
    if (abort_signals_used && batch !== null && signal !== void 0) {
      signal.addEventListener("abort", () => {
        if (current_batch !== null) {
          const target = merge_target(batch);
          if (target !== current_batch && target.linked && !target.is_fork) {
            current_batch.merge_requests.add(target);
          }
        }
      });
    }
    reaction.f ^= REACTION_IS_UPDATING;
    new_deps = previous_deps;
    skipped_deps = previous_skipped_deps;
    view_read_versions = previous_view_read_versions;
    untracked_writes = previous_untracked_writes;
    active_reaction = previous_reaction;
    current_sources = previous_sources;
    set_component_context(previous_component_context);
    untracking = previous_untracking;
    update_version = previous_update_version;
    abort_controller = previous_abort_controller;
  }
}
function update_dependencies(reaction, flags2, value, error) {
  var deps = reaction.deps;
  var length = skipped_deps + (new_deps === null ? 0 : new_deps.length);
  var dv = reaction.dv;
  if ((reaction.f & DESTROYED) !== 0) {
    abort_signal(abort_controller);
    return;
  }
  if (
    abort_signals_used &&
    abort_controller !== null &&
    (reaction.f & HAS_ABORT_CONTROLLER) === 0
  ) {
    abort_signal(abort_controller);
    abort_controller = null;
  }
  if ((flags2 & DERIVED) !== 0 && is_destroying_effect) {
    var wv = 0;
    for (var j = 0; j < length; j++) {
      var dep =
        j < skipped_deps
          ? /** @type {Value[]} */
            deps[j]
          : /** @type {Value[]} */
            new_deps[j - skipped_deps];
      wv = Math.max(wv, teardown_version_of(dep));
    }
    teardown_run = {
      v: value,
      wv,
      e: error,
      assigned: (flags2 & ASSIGNED) !== 0,
    };
    return;
  }
  if (
    (flags2 & DERIVED) !== 0 &&
    batch_values === null &&
    first_batch !== null &&
    first_batch.next !== null
  ) {
    keep_global_run(
      /** @type {Derived} */
      reaction,
      flags2,
    );
  }
  if (
    new_deps === null &&
    batch_values === null &&
    dv !== null &&
    length === deps?.length &&
    reaction.edges === deps &&
    (flags2 & (BLOCK_EFFECT | ASYNC)) === 0
  ) {
    for (var i = 0; i < length; i++) dv[i] = deps[i].wv;
    if (dv.length !== length) dv.length = length;
    if ((flags2 & DERIVED) !== 0)
      set_derived_value(
        /** @type {Derived} */
        reaction,
        value,
        error,
      );
    if (abort_signals_used && (reaction.ac || abort_controller))
      set_global_signal(reaction);
    return;
  }
  update_record(reaction, flags2, length, value, error);
}
function set_derived_value(derived3, value, error) {
  var flags2 = derived3.f & ~ASSIGNED;
  if (error || (flags2 & ERROR_VALUE) !== 0 || !derived3.equals(value)) {
    derived3.v = value;
    derived3.wv = increment_write_version(true);
    flags2 = error ? flags2 | ERROR_VALUE : flags2 & ~ERROR_VALUE;
  }
  derived3.f = flags2;
  update_derived_status(derived3);
}
function update_record(reaction, flags2, length, value, error) {
  var should_record = is_recorded_effect(flags2);
  if (batch_values !== null && (flags2 & DERIVED) !== 0) {
    var written = batch_values.get(
      /** @type {Derived} */
      reaction,
    );
    if (
      written !== void 0 &&
      written.wv !== /** @type {Derived} */ reaction.wv
    ) {
      should_record = true;
    }
  }
  var deps = reaction.deps;
  var read = deps;
  if (new_deps !== null || skipped_deps !== deps?.length) {
    read =
      skipped_deps === 0
        ? new_deps
        : /** @type {Value[]} */
          deps.slice(0, skipped_deps).concat(new_deps ?? []);
  }
  var dv =
    !should_record && batch_values === null && reaction.dv !== null
      ? reaction.dv
      : [];
  for (var i = 0; i < length; i++) {
    var dep =
      /** @type {Value[]} */
      read[i];
    dv[i] = seen_version(dep);
    if (
      batch_values !== null &&
      (flags2 & DERIVED) !== 0 &&
      (dv[i] !== dep.wv || (dep.f & (DERIVED | CLEAN)) === DERIVED)
    ) {
      should_record = true;
    }
  }
  if (dv.length !== length) dv.length = length;
  if (!should_record && batch_values !== null && (flags2 & DERIVED) !== 0) {
    keep_global_run(
      /** @type {Derived} */
      reaction,
      flags2,
    );
  }
  var keep = should_record || has_batch_record(reaction);
  var tracking = effect_tracking() && (reaction.f & CONNECTED) !== 0;
  var edges = reaction.edges;
  if (should_record && edges !== null) {
    if (new_deps !== null) {
      reaction.edges = edges = edges.slice();
      for (dep of new_deps) {
        if (!includes.call(edges, dep)) {
          edges.push(dep);
          if (tracking) (dep.reactions ??= []).push(reaction);
        }
      }
    }
  } else if (!keep && edges === deps) {
    if (edges !== null) {
      for (i = skipped_deps; i < edges.length; i++)
        remove_reaction(reaction, edges[i]);
    }
    if (tracking && new_deps !== null) {
      for (dep of new_deps) (dep.reactions ??= []).push(reaction);
    }
    reaction.edges = read;
  } else {
    var added = new Set(read);
    if (keep) {
      for (var b = first_batch; b !== null; b = b.next) {
        for (dep of b.records?.get(reaction)?.deps ?? []) added.add(dep);
      }
    }
    var next2 = keep ? Array.from(added) : read;
    for (dep of edges ?? []) {
      if (!added.delete(dep)) remove_reaction(reaction, dep);
    }
    if (tracking) {
      for (dep of added) (dep.reactions ??= []).push(reaction);
    }
    reaction.edges = next2;
  }
  if (should_record) {
    var batch =
      /** @type {Batch} */
      view_batch;
    (batch.records ??= /* @__PURE__ */ new Map()).set(
      reaction,
      (flags2 & DERIVED) !== 0
        ? {
            deps: read,
            dv,
            v: value,
            e: error,
            wv: derived_version(
              /** @type {Derived} */
              reaction,
              batch,
              value,
              error,
            ),
            ac: abort_controller,
          }
        : { deps: read, dv, ac: abort_controller },
    );
  } else {
    reaction.deps = read;
    reaction.dv = dv;
    if (abort_signals_used && (reaction.ac || abort_controller))
      set_global_signal(reaction);
    if ((flags2 & DERIVED) !== 0) {
      set_derived_value(
        /** @type {Derived} */
        reaction,
        value,
        error,
      );
      view_batch?.records?.delete(reaction);
    }
  }
}
function keep_global_run(derived3, flags2) {
  var dv = derived3.dv;
  if (
    // no valid run, or one that doesn't depend on anything — which is only run again if it was invalidated
    dv === null ||
    dv.length === 0 || // an assigned value isn't a run, see `get_view`
    (flags2 & ASSIGNED) !== 0
  ) {
    return;
  }
  var record;
  var ac = abort_signals_used ? derived3.ac : null;
  var live =
    ac !== null &&
    current_batch !== null &&
    current_batch.is_fork &&
    !ac.signal.aborted;
  for (var batch = first_batch; batch !== null; batch = batch.next) {
    if (batch !== view_batch && !batch.records?.has(derived3)) {
      if (ac === null || live || supersedes(current_batch, batch)) {
        record ??= {
          deps: derived3.deps,
          dv: dv.slice(),
          v: derived3.v,
          wv: derived3.wv,
          e: (flags2 & ERROR_VALUE) !== 0,
        };
        (batch.records ??= /* @__PURE__ */ new Map()).set(derived3, record);
      }
    }
  }
  if (live && record !== void 0) {
    record.ac = ac;
    derived3.ac = null;
  }
}
function seen_version(signal) {
  if (batch_values === null) return signal.wv;
  if ((signal.f & DERIVED) !== 0) {
    var cache =
      /** @type {Map<Derived, Derived | DerivedRecord | BatchValue>} */
      view_cache;
    var cached = cache.get(
      /** @type {Derived} */
      signal,
    );
    if (cached !== void 0) return cached.wv;
    return (
      view_read_versions?.get(
        /** @type {Derived} */
        signal,
      ) ?? -1
    );
  }
  return (batch_values.get(signal) ?? signal).wv;
}
function derived_version(derived3, batch, value, error) {
  if (!error) {
    var previous =
      /** @type {DerivedRecord | undefined} */
      batch.get_record(derived3);
    if (
      previous !== void 0 &&
      !previous.e &&
      derived3.equals.call(previous, value)
    ) {
      return previous.wv;
    }
    if ((derived3.f & ERROR_VALUE) === 0 && derived3.equals(value))
      return derived3.wv;
  }
  return increment_write_version(true);
}
function promote_record(reaction, record) {
  reaction.deps = record.deps;
  reaction.dv = (reaction.f & DERIVED) !== 0 ? record.dv.slice() : record.dv;
  if ((reaction.f & DERIVED) !== 0) {
    var derived3 =
      /** @type {Derived} */
      reaction;
    derived3.v = record.v;
    derived3.wv = /** @type {number} */ record.wv;
    derived3.f =
      (record.e ? derived3.f | ERROR_VALUE : derived3.f & ~ERROR_VALUE) &
      ~ASSIGNED;
    update_derived_status(derived3);
  }
  if (abort_signals_used) abort_signal(reaction.ac);
  reaction.ac = record.ac ?? null;
  record.ac = null;
}
function has_batch_record(reaction) {
  for (var batch = first_batch; batch !== null; batch = batch.next) {
    if (batch.records?.has(reaction)) return true;
  }
  return false;
}
function prune_edges(effect2) {
  var edges = effect2.edges;
  var deps = effect2.deps;
  if (edges === deps || has_batch_record(effect2)) return;
  for (var dep of /** @type {Value[]} */
  edges) {
    if (deps === null || !includes.call(deps, dep))
      remove_reaction(effect2, dep);
  }
  effect2.edges = deps;
}
function add_reaction(signal, reaction) {
  var reactions = (signal.reactions ??= []);
  if (!includes.call(reactions, reaction)) reactions.push(reaction);
}
function remove_reaction(signal, dependency) {
  let reactions = dependency.reactions;
  if (reactions !== null) {
    var index2 = index_of.call(reactions, signal);
    if (index2 !== -1) {
      var new_length = reactions.length - 1;
      if (new_length === 0) {
        reactions = dependency.reactions = null;
      } else {
        reactions[index2] = reactions[new_length];
        reactions.pop();
      }
    }
  }
  if (
    reactions === null &&
    (dependency.f & DERIVED) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
    // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
    // allows us to skip the expensive work of disconnecting and immediately reconnecting it
    (new_deps === null || !includes.call(new_deps, dependency))
  ) {
    var derived3 =
      /** @type {Derived} */
      dependency;
    if ((derived3.f & CONNECTED) !== 0) {
      derived3.f ^= CONNECTED;
      view_cache?.delete(derived3);
    }
    if (derived3.v !== UNINITIALIZED) {
      update_derived_status(derived3);
    }
    if (abort_signals_used && abort_all(derived3)) {
      invalidate_derived_checks();
      set_signal_status(derived3, DIRTY);
      derived3.dv = null;
      for (var b = first_batch; b !== null; b = b.next)
        b.records?.delete(derived3);
      view_cache?.delete(derived3);
    }
    freeze_derived_effects(derived3);
    remove_reactions(derived3);
  }
}
function remove_reactions(signal) {
  var dependencies = signal.edges;
  if (dependencies === null) return;
  for (var i = 0; i < dependencies.length; i++) {
    remove_reaction(signal, dependencies[i]);
  }
}
function update_effect(effect2) {
  var flags2 = effect2.f;
  if ((flags2 & DESTROYED) !== 0) {
    return;
  }
  set_signal_status(effect2, CLEAN);
  var previous_effect = active_effect;
  active_effect = effect2;
  var previous_renderer = custom_renderers_flag
    ? push_renderer(effect2.r)
    : null;
  if (dev_fallback_default) {
    var previous_component_fn = dev_current_component_function;
    set_dev_current_component_function(effect2.component_function);
    var previous_stack =
      /** @type {any} */
      dev_stack;
    set_dev_stack(effect2.dev_stack ?? dev_stack);
  }
  try {
    if ((flags2 & (BLOCK_EFFECT | MANAGED_EFFECT)) !== 0) {
      destroy_block_effect_children(effect2);
    } else {
      destroy_effect_children(effect2);
    }
    execute_effect_teardown(effect2);
    var teardown2 = update_reaction(effect2);
    effect2.teardown = typeof teardown2 === "function" ? teardown2 : null;
    effect2.wv = write_version;
    if (
      dev_fallback_default &&
      tracing_mode_flag &&
      (effect2.f & DIRTY) !== 0 &&
      effect2.edges !== null
    ) {
      for (var dep of effect2.edges) {
        if (dep.set_during_effect) {
          dep.wv = increment_write_version();
          dep.set_during_effect = false;
        }
      }
    }
  } finally {
    active_effect = previous_effect;
    if (custom_renderers_flag) pop_renderer(previous_renderer);
    if (dev_fallback_default) {
      set_dev_current_component_function(previous_component_fn);
      set_dev_stack(previous_stack);
    }
  }
}
function get(signal) {
  var flags2 = signal.f;
  var is_derived = (flags2 & DERIVED) !== 0;
  var should_connect = false;
  captured_signals?.add(signal);
  var late_reader = null;
  if (active_reaction !== null && !untracking) {
    var destroyed =
      active_effect !== null && (active_effect.f & DESTROYED) !== 0;
    if (
      !destroyed &&
      (current_sources === null || !current_sources.has(signal))
    ) {
      should_connect =
        is_derived &&
        (signal.f & CONNECTED) === 0 &&
        (active_reaction.f & CONNECTED) !== 0;
      var deps = active_reaction.deps;
      if ((active_reaction.f & REACTION_IS_UPDATING) !== 0) {
        if (signal.rv < read_version) {
          signal.rv = read_version;
          if (
            new_deps === null &&
            deps !== null &&
            deps[skipped_deps] === signal
          ) {
            skipped_deps++;
          } else if (new_deps === null) {
            new_deps = [signal];
          } else {
            new_deps.push(signal);
          }
        }
      } else {
        late_reader = active_reaction;
        var edges = active_reaction.edges;
        if (edges === null || !includes.call(edges, signal)) {
          active_reaction.edges =
            edges === null ? [signal] : [...edges, signal];
        }
        add_reaction(signal, active_reaction);
      }
    }
  }
  if (dev_fallback_default) {
    if (
      !untracking && // By checking that no batch is active we filter out false positives.
      // reactivity_loss_tracker is only reset after a microtask, so if a flush happens
      // before that, we get warnings for things we shouldn't warn on.
      view_batch === null &&
      reactivity_loss_tracker &&
      !reactivity_loss_tracker.warned &&
      (reactivity_loss_tracker.effect.f & REACTION_IS_UPDATING) === 0 &&
      !reactivity_loss_tracker.effect_deps.has(signal)
    ) {
      reactivity_loss_tracker.warned = true;
      await_reactivity_loss(
        /** @type {string} */
        signal.label,
      );
      var trace2 = get_error("traced at");
      if (trace2) console.warn(trace2);
    }
    recent_async_deriveds.delete(signal);
    if (
      tracing_mode_flag &&
      !untracking &&
      tracing_expressions !== null &&
      active_reaction !== null &&
      tracing_expressions.reaction === active_reaction
    ) {
      if (signal.trace) {
        signal.trace();
      } else {
        trace2 = get_error("traced at");
        if (trace2) {
          var entry = tracing_expressions.entries.get(signal);
          if (entry === void 0) {
            entry = { traces: [] };
            tracing_expressions.entries.set(signal, entry);
          }
          var last = entry.traces[entry.traces.length - 1];
          if (trace2.stack !== last?.stack) {
            entry.traces.push(trace2);
          }
        }
      }
    }
  }
  if (is_destroying_effect) {
    var held = teardown_view(signal);
    if (held !== void 0) {
      if (held.e) throw held.v;
      return held.v;
    }
  }
  var view;
  if (is_derived) {
    var derived3 =
      /** @type {Derived} */
      signal;
    var is_new = (derived3.f & REACTION_RAN) === 0;
    if (should_connect) {
      derived3.f |= CONNECTED;
    }
    if ((flags2 & CONNECTED) === 0 && !is_new && checked_deps === 0) {
      checked_deps = 1;
      try {
        if (batch_values === null) {
          update_derived(derived3);
        } else {
          view = get_view(derived3);
        }
      } finally {
        end_derived_checks();
      }
    } else if (batch_values === null) {
      update_derived(derived3);
    } else {
      view = get_view(derived3);
    }
    if (
      view !== void 0 &&
      (derived3.f & CONNECTED) === 0 &&
      active_reaction !== null &&
      !untracking &&
      (active_reaction.f & REACTION_IS_UPDATING) !== 0
    ) {
      var seen2 = (view_read_versions ??= /* @__PURE__ */ new Map()).get(
        derived3,
      );
      view_read_versions.set(
        derived3,
        seen2 === void 0 || seen2 === view.wv ? view.wv : -1,
      );
    }
    if (should_connect && !is_new) {
      unfreeze_derived_effects(derived3);
      reconnect(derived3);
    }
  } else if (batch_values !== null) {
    view = batch_values.get(signal);
  }
  if (late_reader !== null) {
    record_late_read(
      late_reader,
      signal,
      view === void 0 ? signal.wv : view.wv,
    );
  }
  if (view !== void 0 && view !== signal) {
    if (view.e) throw view.v;
    return view.v;
  }
  if ((signal.f & ERROR_VALUE) !== 0) {
    throw signal.v;
  }
  return signal.v;
}
function record_late_read(reaction, signal, version) {
  var run3 = run_of(reaction);
  var deps = run3.deps;
  if (run3.dv !== null && (deps === null || !includes.call(deps, signal))) {
    run3.deps = deps === null ? [signal] : [...deps, signal];
    run3.dv.push(version);
  }
}
function reconnect(derived3) {
  derived3.f |= CONNECTED;
  if (derived3.edges === null) return;
  for (const dep of derived3.edges) {
    add_reaction(dep, derived3);
    if ((dep.f & DERIVED) !== 0 && (dep.f & CONNECTED) === 0) {
      unfreeze_derived_effects(
        /** @type {Derived} */
        dep,
      );
      reconnect(
        /** @type {Derived} */
        dep,
      );
    }
  }
}
function teardown_view(signal) {
  var written =
    signal.wv > teardown_version
      ? void 0
      : teardown_context?.reverted_values.get(signal);
  if ((signal.f & DERIVED) === 0) return written;
  var derived3 =
    /** @type {Derived} */
    signal;
  var cache = (teardown_context ?? push_teardown_context()).derived_cache;
  var record = cache.get(derived3);
  if (record !== void 0) return record;
  var held = written ?? batch_values?.get(derived3);
  var assigned =
    held === void 0 ? (derived3.f & ASSIGNED) !== 0 : held.assigned;
  var dv = held === void 0 && !assigned ? derived3.dv : null;
  var deps = derived3.deps ?? [];
  var holds = assigned || dv !== null;
  var length = dv?.length ?? deps.length;
  held ??= {
    v: derived3.v,
    wv: derived3.wv,
    e: (derived3.f & ERROR_VALUE) !== 0,
    assigned: (derived3.f & ASSIGNED) !== 0,
  };
  for (var i = 0; holds && i < length; i++) {
    var version = teardown_version_of(deps[i]);
    holds = dv === null ? version <= held.wv : version === dv[i];
  }
  if (holds) {
    record = held;
  } else {
    execute_derived(derived3);
    record = teardown_run;
    if (
      held.wv < record.wv &&
      !held.e &&
      !record.e &&
      derived3.equals.call(held, record.v)
    ) {
      record.wv = held.wv;
    }
  }
  cache.set(derived3, record);
  return record;
}
function teardown_version_of(signal) {
  return (teardown_view(signal) ?? batch_values?.get(signal) ?? signal).wv;
}
function untrack(fn) {
  var previous_untracking = untracking;
  try {
    untracking = true;
    return fn();
  } finally {
    untracking = previous_untracking;
  }
}
function deep_read_state(value) {
  if (typeof value !== "object" || !value || value instanceof EventTarget) {
    return;
  }
  if (STATE_SYMBOL in value) {
    deep_read(value);
  } else if (!Array.isArray(value)) {
    for (let key2 in value) {
      const prop2 = value[key2];
      if (typeof prop2 === "object" && prop2 && STATE_SYMBOL in prop2) {
        deep_read(prop2);
      }
    }
  }
}
function deep_read(value, visited = /* @__PURE__ */ new Set()) {
  if (
    typeof value === "object" &&
    value !== null && // We don't want to traverse DOM elements
    !(value instanceof EventTarget) &&
    !visited.has(value)
  ) {
    visited.add(value);
    if (value instanceof Date) {
      value.getTime();
    }
    for (let key2 in value) {
      try {
        deep_read(value[key2], visited);
      } catch (e) {}
    }
    const proto = get_prototype_of(value);
    if (
      proto !== Object.prototype &&
      proto !== Array.prototype &&
      proto !== Map.prototype &&
      proto !== Set.prototype &&
      proto !== Date.prototype
    ) {
      const descriptors = get_descriptors(proto);
      for (let key2 in descriptors) {
        const get3 = descriptors[key2].get;
        if (get3) {
          try {
            get3.call(value);
          } catch (e) {}
        }
      }
    }
  }
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/utils.js
function is_capture_event(name) {
  return (
    name.endsWith("capture") &&
    name !== "gotpointercapture" &&
    name !== "lostpointercapture"
  );
}
var DELEGATED_EVENTS = [
  "beforeinput",
  "click",
  "change",
  "dblclick",
  "contextmenu",
  "focusin",
  "focusout",
  "input",
  "keydown",
  "keyup",
  "mousedown",
  "mousemove",
  "mouseout",
  "mouseover",
  "mouseup",
  "pointerdown",
  "pointermove",
  "pointerout",
  "pointerover",
  "pointerup",
  "touchend",
  "touchmove",
  "touchstart",
];
function can_delegate_event(event_name) {
  return DELEGATED_EVENTS.includes(event_name);
}
var DOM_BOOLEAN_ATTRIBUTES = [
  "allowfullscreen",
  "async",
  "autofocus",
  "autoplay",
  "checked",
  "controls",
  "default",
  "disabled",
  "formnovalidate",
  "indeterminate",
  "inert",
  "ismap",
  "loop",
  "multiple",
  "muted",
  "nomodule",
  "novalidate",
  "open",
  "playsinline",
  "readonly",
  "required",
  "reversed",
  "seamless",
  "selected",
  "webkitdirectory",
  "defer",
  "disablepictureinpicture",
  "disableremoteplayback",
];
var ATTRIBUTE_ALIASES = {
  // no `class: 'className'` because we handle that separately
  formnovalidate: "formNoValidate",
  ismap: "isMap",
  nomodule: "noModule",
  playsinline: "playsInline",
  readonly: "readOnly",
  defaultvalue: "defaultValue",
  defaultchecked: "defaultChecked",
  srcobject: "srcObject",
  novalidate: "noValidate",
  allowfullscreen: "allowFullscreen",
  disablepictureinpicture: "disablePictureInPicture",
  disableremoteplayback: "disableRemotePlayback",
};
function normalize_attribute(name) {
  name = name.toLowerCase();
  return ATTRIBUTE_ALIASES[name] ?? name;
}
var DOM_PROPERTIES = [
  ...DOM_BOOLEAN_ATTRIBUTES,
  "formNoValidate",
  "isMap",
  "noModule",
  "playsInline",
  "readOnly",
  "value",
  "volume",
  "defaultValue",
  "defaultChecked",
  "srcObject",
  "noValidate",
  "allowFullscreen",
  "disablePictureInPicture",
  "disableRemotePlayback",
];
var PASSIVE_EVENTS = ["touchstart", "touchmove"];
function is_passive_event(name) {
  return PASSIVE_EVENTS.includes(name);
}
var STATE_CREATION_RUNES =
  /** @type {const} */
  ["$state", "$state.raw", "$derived", "$derived.by"];
var RUNES =
  /** @type {const} */
  [
    ...STATE_CREATION_RUNES,
    "$state.eager",
    "$state.snapshot",
    "$props",
    "$props.id",
    "$bindable",
    "$effect",
    "$effect.pre",
    "$effect.tracking",
    "$effect.root",
    "$effect.pending",
    "$inspect",
    "$inspect().with",
    "$inspect.trace",
    "$host",
  ];
var RAW_TEXT_ELEMENTS =
  /** @type {const} */
  ["textarea", "script", "style", "title"];
function is_raw_text_element(name) {
  return RAW_TEXT_ELEMENTS.includes(
    /** @type {typeof RAW_TEXT_ELEMENTS[number]} */
    name,
  );
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dev/css.js
var all_styles = /* @__PURE__ */ new Map();
function register_style(hash2, style) {
  var styles = all_styles.get(hash2);
  if (!styles) {
    styles = /* @__PURE__ */ new Set();
    all_styles.set(hash2, styles);
  }
  styles.add(style);
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dev/elements.js
function set_dev_metadata(element2, loc, parent = dev_stack) {
  define_property(element2, "__svelte_meta", {
    value: { parent, loc, component: component_context },
    enumerable: false,
    writable: true,
    configurable: true,
  });
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/elements/events.js
var event_symbol = /* @__PURE__ */ Symbol("events");
var propagation_stopped_at = /* @__PURE__ */ Symbol("propagation stopped at");
var all_registered_events = /* @__PURE__ */ new Set();
var root_event_handles = /* @__PURE__ */ new Set();
function create_event(event_name, dom, handler, options = {}) {
  var is_custom_renderer = current_renderer != null;
  function target_handler(...args) {
    if (is_custom_renderer) {
      return without_reactive_context(() => {
        return handler?.apply(
          this,
          /** @type {any} */
          args,
        );
      });
    }
    var event2 =
      /** @type {Event} */
      args[0];
    if (!options.capture) {
      handle_event_propagation.call(dom, event2);
    }
    if (options.capture || event2[propagation_stopped_at] !== dom) {
      return without_reactive_context(() => {
        return handler?.call(this, event2);
      });
    }
  }
  add_event_listener(dom, event_name, target_handler, options);
  return target_handler;
}
function event(event_name, dom, handler, capture2, passive2) {
  var options = { capture: capture2, passive: passive2 };
  var target_handler = create_event(event_name, dom, handler, options);
  if (
    // if there's a renderer we will never add to body, window or document.
    current_renderer == null &&
    (dom === document.body || // @ts-ignore
      dom === window || // @ts-ignore
      dom === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
      dom instanceof HTMLMediaElement)
  ) {
    teardown(() => {
      remove_event_listener(dom, event_name, target_handler, options);
    });
  }
}
function delegated(event_name, element2, handler) {
  (element2[event_symbol] ??= {})[event_name] = handler;
}
function delegate(events) {
  for (var i = 0; i < events.length; i++) {
    all_registered_events.add(events[i]);
  }
  for (var fn of root_event_handles) {
    fn(events);
  }
}
var delegated_listeners = /* @__PURE__ */ new Map();
function listen_to_delegated_events(target) {
  var registered_events = /* @__PURE__ */ new Set();
  var event_handle = (events) => {
    for (var i = 0; i < events.length; i++) {
      var event_name = events[i];
      if (registered_events.has(event_name)) continue;
      registered_events.add(event_name);
      var passive2 = is_passive_event(event_name);
      for (const node of [target, document]) {
        var counts = delegated_listeners.get(node);
        if (counts === void 0) {
          counts = /* @__PURE__ */ new Map();
          delegated_listeners.set(node, counts);
        }
        var count = counts.get(event_name);
        if (count === void 0) {
          node.addEventListener(event_name, handle_event_propagation, {
            passive: passive2,
          });
          counts.set(event_name, 1);
        } else {
          counts.set(event_name, count + 1);
        }
      }
    }
  };
  event_handle(array_from(all_registered_events));
  root_event_handles.add(event_handle);
  return () => {
    for (var event_name of registered_events) {
      for (const node of [target, document]) {
        var counts =
          /** @type {Map<string, number>} */
          delegated_listeners.get(node);
        var count =
          /** @type {number} */
          counts.get(event_name);
        if (--count == 0) {
          node.removeEventListener(event_name, handle_event_propagation);
          counts.delete(event_name);
          if (counts.size === 0) {
            delegated_listeners.delete(node);
          }
        } else {
          counts.set(event_name, count);
        }
      }
    }
    root_event_handles.delete(event_handle);
  };
}
var last_propagated_event = null;
var last_propagated_event_clear_scheduled = false;
function handle_event_propagation(event2) {
  var handler_element = this;
  var was_stopped = event2.cancelBubble;
  if (was_stopped && event2[propagation_stopped_at] === handler_element) return;
  if (!was_stopped) {
    delete event2[propagation_stopped_at];
  }
  var owner_document =
    /** @type {Node} */
    handler_element.ownerDocument;
  var event_name = event2.type;
  var path = event2.composedPath?.() || [];
  var current_target =
    /** @type {null | Element} */
    path[0] || event2.target;
  last_propagated_event = event2;
  if (!last_propagated_event_clear_scheduled) {
    last_propagated_event_clear_scheduled = true;
    setTimeout(() => {
      last_propagated_event_clear_scheduled = false;
      last_propagated_event = null;
    });
  }
  var path_idx = 0;
  var handled_at = last_propagated_event === event2 && event2[event_symbol];
  if (handled_at) {
    var at_idx = path.indexOf(handled_at);
    if (
      at_idx !== -1 &&
      (handler_element === document ||
        handler_element === /** @type {any} */ window)
    ) {
      event2[event_symbol] = handler_element;
      return;
    }
    var handler_idx = path.indexOf(handler_element);
    if (handler_idx === -1) {
      return;
    }
    if (at_idx <= handler_idx) {
      path_idx = at_idx;
    }
  }
  current_target = /** @type {Element} */ path[path_idx] || event2.target;
  if (current_target === handler_element) return;
  define_property(event2, "currentTarget", {
    configurable: true,
    get() {
      return current_target || owner_document;
    },
  });
  var previous_reaction = active_reaction;
  var previous_effect = active_effect;
  set_active_reaction(null);
  set_active_effect(null);
  try {
    var throw_error;
    var other_errors = [];
    while (current_target !== null) {
      if (current_target === handler_element) break;
      try {
        var delegated2 = current_target[event_symbol]?.[event_name];
        if (
          delegated2 != null &&
          (!(/** @type {any} */ current_target.disabled) || // DOM could've been updated already by the time this is reached, so we check this as well
            // -> the target could not have been disabled because it emits the event in the first place
            event2.target === current_target)
        ) {
          delegated2.call(current_target, event2);
        }
      } catch (error) {
        if (throw_error) {
          other_errors.push(error);
        } else {
          throw_error = error;
        }
      }
      if (event2.cancelBubble) {
        if (!was_stopped) {
          event2[propagation_stopped_at] = handler_element;
        }
        break;
      }
      path_idx++;
      current_target =
        path_idx < path.length
          ? /** @type {Element} */
            path[path_idx]
          : null;
    }
    if (throw_error) {
      for (let error of other_errors) {
        queueMicrotask(() => {
          throw error;
        });
      }
      throw throw_error;
    }
  } finally {
    current_target = null;
    event2[event_symbol] = handler_element;
    delete event2.currentTarget;
    set_active_reaction(previous_reaction);
    set_active_effect(previous_effect);
  }
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/reconciler.js
var policy =
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes &&
  /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy(
    "svelte-trusted-html",
    {
      /** @param {string} html */
      createHTML: (html2) => {
        return html2;
      },
    },
  );
function create_trusted_html(html2) {
  return (
    /** @type {string} */
    policy?.createHTML(html2) ?? html2
  );
}
function create_fragment_from_html(html2) {
  var elem = create_element("template");
  set_inner_html(elem, create_trusted_html(html2.replaceAll("<!>", "<!---->")));
  return elem.content;
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/template.js
function assign_nodes(start, end) {
  var effect2 =
    /** @type {Effect} */
    active_effect;
  if (effect2.nodes === null) {
    effect2.nodes = { start, end, a: null, t: null };
  }
}
// @__NO_SIDE_EFFECTS__
function from_html(content, flags2) {
  var is_fragment = (flags2 & TEMPLATE_FRAGMENT) !== 0;
  var node;
  var has_start = !content.startsWith("<!>");
  return () => {
    if (hydrating) {
      assign_nodes(hydrate_node, null);
      return hydrate_node;
    }
    if (node === void 0) {
      node = create_fragment_from_html(has_start ? content : "<!>" + content);
      if (!is_fragment)
        node = /** @type {TemplateNode} */ get_first_child(node);
    }
    var clone =
      /** @type {TemplateNode} */
      import_node2(node, true);
    if (is_fragment) {
      var start =
        /** @type {TemplateNode} */
        get_first_child(clone);
      var end =
        /** @type {TemplateNode} */
        get_last_child(clone);
      assign_nodes(start, end);
    } else {
      assign_nodes(clone, clone);
    }
    return clone;
  };
}
// @__NO_SIDE_EFFECTS__
function from_namespace(content, flags2, ns = "svg") {
  var has_start = !content.startsWith("<!>");
  var is_fragment = (flags2 & TEMPLATE_FRAGMENT) !== 0;
  var wrapped = `<${ns}>${has_start ? content : "<!>" + content}</${ns}>`;
  var node;
  return () => {
    if (hydrating) {
      assign_nodes(hydrate_node, null);
      return hydrate_node;
    }
    if (!node) {
      var fragment =
        /** @type {DocumentFragment} */
        create_fragment_from_html(wrapped);
      var root35 =
        /** @type {Element} */
        get_first_child(fragment);
      if (is_fragment) {
        node = create_fragment();
        while (get_first_child(root35)) {
          append_child(
            node,
            /** @type {TemplateNode} */
            get_first_child(root35),
          );
        }
      } else {
        node = /** @type {Element} */ get_first_child(root35);
      }
    }
    var clone =
      /** @type {TemplateNode} */
      import_node2(node, true);
    if (is_fragment) {
      var start =
        /** @type {TemplateNode} */
        get_first_child(clone);
      var end =
        /** @type {TemplateNode} */
        get_last_child(clone);
      assign_nodes(start, end);
    } else {
      assign_nodes(clone, clone);
    }
    return clone;
  };
}
// @__NO_SIDE_EFFECTS__
function from_svg(content, flags2) {
  return /* @__PURE__ */ from_namespace(content, flags2, "svg");
}
function text(value = "") {
  if (!hydrating) {
    var t = create_text(value + "");
    assign_nodes(t, t);
    return t;
  }
  var node = hydrate_node;
  if (node_type(node) !== TEXT_NODE) {
    insert_before(node, (node = create_hydration_text()));
    set_hydrate_node(node);
  } else {
    merge_text_nodes(
      /** @type {Text} */
      node,
    );
  }
  assign_nodes(node, node);
  return node;
}
function comment() {
  if (hydrating) {
    assign_nodes(hydrate_node, null);
    return hydrate_node;
  }
  var frag = create_fragment();
  var start = create_comment("");
  var anchor = create_anchor();
  append_child(frag, start);
  append_child(frag, anchor);
  assign_nodes(start, anchor);
  return frag;
}
function append(anchor, dom) {
  if (hydrating) {
    var effect2 =
      /** @type {Effect & { nodes: EffectNodes }} */
      active_effect;
    if ((effect2.f & REACTION_RAN) === 0 || effect2.nodes.end === null) {
      effect2.nodes.end = hydrate_node;
    }
    hydrate_next();
    return;
  }
  if (anchor === null) {
    return;
  }
  insert_before(
    anchor,
    /** @type {Node} */
    dom,
  );
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/blocks/boundary.js
var flags = EFFECT_TRANSPARENT | EFFECT_PRESERVED;
var boundaries_used = false;
function boundary(node, props, children, transform_error) {
  boundaries_used = true;
  new Boundary(node, props, children, transform_error);
}
var Boundary = class {
  /** @type {Boundary | null} */
  parent;
  is_pending = false;
  /**
   * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
   * Inherited from parent boundary, or defaults to identity.
   * @type {(error: unknown) => unknown}
   */
  transform_error;
  /** @type {TemplateNode} */
  #anchor;
  /** @type {TemplateNode | null} */
  #hydrate_open = hydrating ? hydrate_node : null;
  /** @type {BoundaryProps} */
  #props;
  /** @type {((anchor: Node) => void)} */
  #children;
  /** @type {Effect} */
  #effect;
  /** @type {Effect | null} */
  #main_effect = null;
  /** @type {Effect | null} */
  #pending_effect = null;
  /** @type {Effect | null} */
  #failed_effect = null;
  /** @type {DocumentFragment | null} */
  #offscreen_fragment = null;
  /**
   * The number of pending async deriveds/expressions. Public so that `pending()` can
   * create the `effect_pending` source with the current count
   */
  local_pending_count = 0;
  #pending_count_update_queued = false;
  /**
   * User effects created inside this boundary. They will run when the boundary is revealed
   * @type {Effect[]}
   */
  #effects = [];
  /**
   * A source containing the number of pending async deriveds/expressions.
   * Only created if `$effect.pending()` is used inside the boundary,
   * otherwise updating the source results in needless `Batch.ensure()`
   * calls followed by no-op flushes. Created and cleared by `pending()` (outside the class, so
   * that `createSubscriber` is tree-shaken when `$effect.pending()` is unused)
   * @type {Source<number> | null}
   */
  effect_pending = null;
  /**
   * Subscribes the current reaction to `effect_pending`. Created by `pending()` on first use
   * @type {(() => void) | null}
   */
  effect_pending_subscriber = null;
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(node, props, children, transform_error) {
    this.#anchor = node;
    this.#props = props;
    this.#children = (anchor) => {
      var effect2 =
        /** @type {Effect} */
        active_effect;
      effect2.b = this;
      effect2.f |= BOUNDARY_EFFECT;
      children(anchor);
    };
    this.parent = /** @type {Effect} */ active_effect.b;
    this.transform_error =
      transform_error ?? this.parent?.transform_error ?? ((e) => e);
    this.#effect = block(() => {
      if (hydrating) {
        const comment_data = read_hydration_instruction(
          /** @type {TemplateNode} */
          this.#hydrate_open,
        );
        hydrate_next();
        const server_rendered_pending =
          async_mode_flag && comment_data === HYDRATION_START_ELSE;
        const server_rendered_failed = comment_data.startsWith(
          HYDRATION_START_FAILED,
        );
        if (server_rendered_failed) {
          const serialized_error = JSON.parse(
            comment_data.slice(HYDRATION_START_FAILED.length),
          );
          this.#hydrate_failed_content(serialized_error);
        } else if (server_rendered_pending) {
          this.#hydrate_pending_content();
        } else {
          this.#hydrate_resolved_content();
        }
      } else {
        this.#render();
      }
      if (async_mode_flag && props.pending) {
        return () => {
          pending_boundaries.delete(this);
        };
      }
    }, flags);
    if (hydrating) {
      this.#anchor = hydrate_node;
    }
  }
  #hydrate_resolved_content() {
    var was_hydrating = hydrating;
    try {
      this.#main_effect = branch(() => this.#children(this.#anchor));
    } catch (error) {
      if (was_hydrating) set_hydrating(true);
      this.error(error);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #hydrate_failed_content(error) {
    const failed = this.#props.failed;
    const { reset: reset2, invoke_onerror } = this.#create_reset(error);
    queue_micro_task(invoke_onerror);
    if (!failed) return;
    this.#failed_effect = branch(() => {
      failed(
        this.#anchor,
        () => error,
        () => reset2,
      );
    });
  }
  /**
   * Creates the `reset` function for a failed boundary, along with a function
   * that invokes `onerror` with it (if provided)
   * @param {unknown} error
   * @returns {{ reset: () => void, invoke_onerror: () => void }}
   */
  #create_reset(error) {
    var did_reset = false;
    var calling_on_error = false;
    const reset2 = () => {
      if (this.#is_destroyed()) return;
      if (did_reset) {
        svelte_boundary_reset_noop();
        return;
      }
      did_reset = true;
      if (calling_on_error) {
        svelte_boundary_reset_onerror();
      }
      if (this.#failed_effect !== null) {
        pause_effect(this.#failed_effect, () => {
          this.#failed_effect = null;
        });
      }
      this.#run(() => {
        this.#render();
      });
    };
    const invoke_onerror = () => {
      if (this.#is_destroyed()) return;
      try {
        calling_on_error = true;
        this.#props.onerror?.(error, reset2);
        calling_on_error = false;
      } catch (err) {
        invoke_error_boundary(err, this.#effect && this.#effect.parent);
      }
    };
    return { reset: reset2, invoke_onerror };
  }
  #is_destroyed() {
    return (this.#effect.f & (DESTROYED | DESTROYING)) !== 0;
  }
  #hydrate_pending_content() {
    const pending2 = this.#props.pending;
    if (!async_mode_flag || !pending2) return;
    this.is_pending = true;
    this.#pending_effect = branch(() => pending2(this.#anchor));
    queue_micro_task(() => {
      if (this.#is_destroyed()) return;
      var previous_renderer = custom_renderers_flag
        ? push_renderer(this.#effect.r)
        : null;
      var fragment = (this.#offscreen_fragment = create_fragment());
      var anchor = create_anchor();
      append_child(fragment, anchor);
      try {
        this.#main_effect = this.#run(() =>
          branch(() => this.#children(anchor)),
        );
        var batch = Batch.ensure();
        if (!async_mode_flag || this.is_ready(batch)) {
          this.reveal();
        } else {
          pending_boundaries.add(this);
        }
      } catch (error) {
        try {
          this.error(error);
        } catch (error2) {
          invoke_error_boundary(error2, this.#effect.parent);
        }
      } finally {
        if (custom_renderers_flag) pop_renderer(previous_renderer);
      }
    });
  }
  #render() {
    try {
      this.local_pending_count = 0;
      this.#main_effect = branch(() => {
        this.#children(this.#anchor);
      });
      const pending2 = async_mode_flag ? this.#props.pending : void 0;
      var batch = Batch.ensure();
      if (pending2 && !this.is_ready(batch)) {
        this.is_pending = true;
        var fragment = (this.#offscreen_fragment = create_fragment());
        move_effect(this.#main_effect, fragment);
        this.#pending_effect = branch(() => pending2(this.#anchor));
        pending_boundaries.add(this);
      }
    } catch (error) {
      this.error(error);
    }
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(effect2) {
    this.#effects.push(effect2);
  }
  /**
   * @template T
   * @param {() => T} fn
   */
  #run(fn) {
    var previous_effect = active_effect;
    var previous_reaction = active_reaction;
    var previous_ctx = component_context;
    set_active_effect(this.#effect);
    set_active_reaction(this.#effect);
    set_component_context(this.#effect.ctx);
    var previous_renderer = custom_renderers_flag
      ? push_renderer(this.#effect.r)
      : null;
    try {
      Batch.ensure();
      return fn();
    } finally {
      set_active_effect(previous_effect);
      set_active_reaction(previous_reaction);
      set_component_context(previous_ctx);
      if (custom_renderers_flag) pop_renderer(previous_renderer);
    }
  }
  /**
   * @param {Batch} batch
   */
  is_ready(batch) {
    return batch.is_boundary_ready(
      /** @type {Effect} */
      this.#main_effect,
    );
  }
  reveal() {
    this.is_pending = false;
    if (async_mode_flag) pending_boundaries.delete(this);
    if (this.#pending_effect) {
      pause_effect(this.#pending_effect, () => {
        this.#pending_effect = null;
      });
    }
    if (this.#offscreen_fragment) {
      var previous_renderer = custom_renderers_flag
        ? push_renderer(this.#effect.r)
        : null;
      try {
        insert_before(this.#anchor, this.#offscreen_fragment);
        this.#offscreen_fragment = null;
      } finally {
        if (custom_renderers_flag) pop_renderer(previous_renderer);
      }
    }
  }
  /**
   * @param {Effect[]} queue
   */
  queue_effects(queue) {
    for (const effect2 of this.#effects) {
      set_signal_status(effect2, DIRTY);
      queue.push(effect2);
    }
    this.#effects.length = 0;
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary.
   * Do not call from inside the class
   * @param {1 | -1} d
   */
  update_effect_pending(d) {
    if (!async_mode_flag) return;
    this.local_pending_count += d;
    if (!this.effect_pending || this.#pending_count_update_queued) return;
    this.#pending_count_update_queued = true;
    queue_micro_task(() => {
      this.#pending_count_update_queued = false;
      if (this.effect_pending) {
        internal_set(this.effect_pending, this.local_pending_count);
      }
    });
  }
  /** @param {unknown} error */
  error(error) {
    if (error === HYDRATION_ERROR) {
      throw error;
    }
    if (!boundaries_used || (!this.#props.onerror && !this.#props.failed)) {
      throw error;
    }
    if (async_mode_flag && current_batch?.is_fork) {
      if (this.#main_effect) current_batch.skip_effect(this.#main_effect);
      if (this.#pending_effect) current_batch.skip_effect(this.#pending_effect);
      if (this.#failed_effect) current_batch.skip_effect(this.#failed_effect);
      current_batch.oncommit(() => {
        if (!this.#is_destroyed()) this.#handle_error(error);
      });
    } else {
      this.#handle_error(error);
    }
  }
  /**
   * @param {unknown} error
   */
  #handle_error(error) {
    if (!boundaries_used) return;
    if (async_mode_flag && this.is_pending) {
      this.is_pending = false;
      pending_boundaries.delete(this);
    }
    if (this.#main_effect) {
      destroy_effect(this.#main_effect);
      this.#main_effect = null;
    }
    if (this.#pending_effect) {
      destroy_effect(this.#pending_effect);
      this.#pending_effect = null;
    }
    if (this.#failed_effect) {
      destroy_effect(this.#failed_effect);
      this.#failed_effect = null;
    }
    if (hydrating) {
      set_hydrate_node(
        /** @type {TemplateNode} */
        this.#hydrate_open,
      );
      next();
      set_hydrate_node(skip_nodes());
    }
    let failed = this.#props.failed;
    const handle_error_result = (transformed_error) => {
      if (this.#is_destroyed()) return;
      const { reset: reset2, invoke_onerror } =
        this.#create_reset(transformed_error);
      invoke_onerror();
      if (failed && !this.#is_destroyed()) {
        this.#failed_effect = this.#run(() => {
          try {
            return branch(() => {
              var effect2 =
                /** @type {Effect} */
                active_effect;
              effect2.b = this;
              effect2.f |= BOUNDARY_EFFECT;
              failed(
                this.#anchor,
                () => transformed_error,
                () => reset2,
              );
            });
          } catch (error2) {
            invoke_error_boundary(
              error2,
              /** @type {Effect} */
              this.#effect.parent,
            );
            return null;
          }
        });
      }
    };
    queue_micro_task(() => {
      if (this.#is_destroyed()) return;
      var result;
      try {
        result = this.transform_error(error);
      } catch (e) {
        invoke_error_boundary(e, this.#effect && this.#effect.parent);
        return;
      }
      if (
        result !== null &&
        typeof result === "object" &&
        typeof (/** @type {any} */ result.then) === "function"
      ) {
        result.then(
          handle_error_result,
          /** @param {unknown} e */
          (e) => invoke_error_boundary(e, this.#effect && this.#effect.parent),
        );
      } else {
        handle_error_result(result);
      }
    });
  }
};

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/render.js
var should_intro = true;
function set_should_intro(value) {
  should_intro = value;
}
function set_text(text2, value) {
  var str = value == null ? "" : typeof value === "object" ? `${value}` : value;
  if (
    str !== /** @type {any} */ (text2[TEXT_CACHE] ??= get_node_value(text2))
  ) {
    text2[TEXT_CACHE] = str;
    set_node_value(text2, `${str}`);
  }
}
function mount(component2, options) {
  return _mount(component2, options);
}
function hydrate(component2, options) {
  options.intro = options.intro ?? false;
  const target = options.target;
  const was_hydrating = hydrating;
  const previous_hydrate_node = hydrate_node;
  try {
    var anchor = get_first_child(target);
    while (
      anchor &&
      (node_type(anchor) !== COMMENT_NODE ||
        get_node_value(anchor) !== HYDRATION_START)
    ) {
      anchor = get_next_sibling(anchor);
    }
    if (!anchor) {
      throw HYDRATION_ERROR;
    }
    set_hydrating(true);
    set_hydrate_node(
      /** @type {Comment} */
      anchor,
    );
    const instance2 = _mount(component2, { ...options, anchor });
    if (async_mode_flag && current_batch !== null) {
      current_batch.commit_writes();
    }
    set_hydrating(false);
    return (
      /**  @type {Exports} */
      instance2
    );
  } catch (error) {
    if (
      error instanceof Error &&
      error.message
        .split("\n")
        .some((line) => line.startsWith("https://svelte.dev/e/"))
    ) {
      throw error;
    }
    if (error !== HYDRATION_ERROR) {
      console.warn("Failed to hydrate: ", error);
    }
    if (options.recover === false) {
      hydration_failed();
    }
    clear_text_content(target);
    set_hydrating(false);
    return mount(component2, options);
  } finally {
    set_hydrating(was_hydrating);
    set_hydrate_node(previous_hydrate_node);
  }
}
function _mount(Component, options) {
  if (custom_renderers_flag && options.renderer) {
    var previous_renderer = push_renderer(options.renderer);
    try {
      return _mount_inner(Component, options);
    } finally {
      pop_renderer(previous_renderer);
    }
  }
  return _mount_inner(Component, options);
}
function _mount_inner(
  Component,
  {
    target,
    anchor,
    props = {},
    events,
    context,
    intro = true,
    transformError,
    renderer,
  },
) {
  var component2 = void 0;
  var unmount2 = component_root(() => {
    var anchor_node =
      anchor ??
      /** @type {Text} */
      append_child(
        /** @type {Node} */
        target,
        create_anchor(),
      );
    new Boundary(
      /** @type {TemplateNode} */
      anchor_node,
      {
        pending: () => {},
      },
      (anchor_node2) => {
        push({});
        var ctx =
          /** @type {ComponentContext} */
          component_context;
        if (context) ctx.c = context;
        if (events) {
          props.$$events = events;
        }
        if (hydrating) {
          assign_nodes(
            /** @type {TemplateNode} */
            anchor_node2,
            null,
          );
        }
        should_intro = intro;
        component2 = Component(anchor_node2, props) || mark_as_component();
        should_intro = true;
        if (hydrating) {
          active_effect.nodes.end = hydrate_node;
          if (
            hydrate_node === null ||
            node_type(hydrate_node) !== COMMENT_NODE ||
            get_node_value(hydrate_node) !== HYDRATION_END
          ) {
            hydration_mismatch();
            throw HYDRATION_ERROR;
          }
        }
        pop();
      },
      transformError,
    );
    var stop_listening = renderer
      ? null
      : listen_to_delegated_events(
          /** @type {EventTarget} */
          target,
        );
    return () => {
      stop_listening?.();
      if (anchor_node !== anchor) {
        var parent = get_parent_node(
          /** @type {Node} */
          anchor_node,
        );
        if (parent)
          remove_child(
            parent,
            /** @type {ChildNode} */
            anchor_node,
          );
      }
    };
  });
  mounted_components.set(component2, unmount2);
  return component2;
}
var mounted_components = /* @__PURE__ */ new WeakMap();
function unmount(component2, options) {
  const fn = mounted_components.get(component2);
  if (fn) {
    mounted_components.delete(component2);
    return fn(options);
  }
  if (dev_fallback_default) {
    lifecycle_double_unmount();
  }
  return Promise.resolve();
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/blocks/branches.js
var BranchManager = class {
  /** @type {TemplateNode} */
  anchor;
  /** @type {Map<Batch, Key>} */
  #batches = /* @__PURE__ */ new Map();
  /**
   * Map of keys to effects that are currently rendered in the DOM.
   * These effects are visible and actively part of the document tree.
   * Example:
   * ```
   * {#if condition}
   * 	foo
   * {:else}
   * 	bar
   * {/if}
   * ```
   * Can result in the entries `true->Effect` and `false->Effect`
   * @type {Map<Key, Effect>}
   */
  #onscreen = /* @__PURE__ */ new Map();
  /**
   * Similar to #onscreen with respect to the keys, but contains branches that are not yet
   * in the DOM, because their insertion is deferred.
   * @type {Map<Key, Branch>}
   */
  #offscreen = /* @__PURE__ */ new Map();
  /**
   * Keys of effects that are currently outroing
   * @type {Set<Key>}
   */
  #outroing = /* @__PURE__ */ new Set();
  /**
   * Whether to pause (i.e. outro) on change, or destroy immediately.
   * This is necessary for `<svelte:element>`
   */
  #transition = true;
  /**
   * The renderer that was active when this BranchManager was created.
   * Needed so that #commit can push the correct renderer when doing DOM operations
   * outside of an effect context (e.g. as a batch commit callback).
   * @type {Renderer | null}
   */
  #renderer = null;
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(anchor, transition2 = true) {
    this.anchor = anchor;
    this.#transition = transition2;
    this.#renderer = current_renderer;
  }
  /**
   * @param {Batch} batch
   */
  #commit = (batch) => {
    if (!this.#batches.has(batch)) return;
    var previous_renderer = custom_renderers_flag
      ? push_renderer(this.#renderer)
      : null;
    try {
      var key2 =
        /** @type {Key} */
        this.#batches.get(batch);
      var onscreen = this.#onscreen.get(key2);
      if (onscreen) {
        resume_effect(onscreen);
        this.#outroing.delete(key2);
      } else {
        var offscreen = this.#offscreen.get(key2);
        if (offscreen) {
          resume_effect(offscreen.effect);
          this.#onscreen.set(key2, offscreen.effect);
          this.#offscreen.delete(key2);
          if (dev_fallback_default) {
            get_last_child(offscreen.fragment)[HMR_ANCHOR] = this.anchor;
          }
          remove_node(
            /** @type {ChildNode} */
            get_last_child(offscreen.fragment),
          );
          insert_before(this.anchor, offscreen.fragment);
          onscreen = offscreen.effect;
          onscreen.f &= ~EFFECT_OFFSCREEN;
        }
      }
      this.#discard(batch);
      for (const [k, effect2] of this.#onscreen) {
        if (k === key2 || this.#outroing.has(k)) continue;
        const on_destroy = () => {
          const keys = Array.from(this.#batches.values());
          if (keys.includes(k)) {
            var fragment = create_fragment();
            move_effect(effect2, fragment);
            append_child(fragment, create_anchor());
            this.#offscreen.set(k, { effect: effect2, fragment });
          } else {
            destroy_effect(effect2);
          }
          this.#outroing.delete(k);
          this.#onscreen.delete(k);
        };
        if (this.#transition || !onscreen) {
          this.#outroing.add(k);
          pause_effect(effect2, on_destroy, false);
        } else {
          on_destroy();
        }
      }
    } finally {
      if (custom_renderers_flag) pop_renderer(previous_renderer);
    }
  };
  /**
   * @param {Batch} batch
   */
  #discard = (batch) => {
    for (const b of this.#batches.keys()) {
      if (b === batch || !b.linked) this.#batches.delete(b);
    }
    const keys = Array.from(this.#batches.values());
    for (const [k, branch2] of this.#offscreen) {
      if (!keys.includes(k)) {
        destroy_effect(branch2.effect);
        this.#offscreen.delete(k);
      }
    }
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(key2, fn) {
    var batch =
      /** @type {Batch} */
      current_batch;
    var defer = should_defer_append();
    if (fn && !this.#onscreen.has(key2) && !this.#offscreen.has(key2)) {
      if (defer) {
        var fragment = create_fragment();
        var target = create_anchor();
        append_child(fragment, target);
        var effect2 = branch(() => fn(target));
        effect2.f |= EFFECT_OFFSCREEN;
        batch.unskip_new_effect(effect2);
        this.#offscreen.set(key2, { effect: effect2, fragment });
      } else {
        this.#onscreen.set(
          key2,
          branch(() => fn(this.anchor)),
        );
      }
    }
    this.#batches.set(batch, key2);
    if (defer) {
      for (const [k, effect3] of this.#onscreen) {
        if (k === key2) {
          batch.unskip_effect(effect3);
        } else {
          batch.skip_effect(effect3);
        }
      }
      for (const [k, branch2] of this.#offscreen) {
        if (k === key2) {
          batch.unskip_effect(branch2.effect);
        } else {
          batch.skip_effect(branch2.effect);
        }
      }
      batch.oncommit(this.#commit);
      batch.ondiscard(this.#discard);
    } else {
      if (hydrating) {
        this.anchor = hydrate_node;
      }
      this.#commit(batch);
    }
  }
};

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/blocks/if.js
function if_block(node, fn, elseif = false) {
  var marker;
  if (hydrating) {
    marker = hydrate_node;
    hydrate_next();
  }
  var branches = new BranchManager(node);
  var flags2 = elseif ? EFFECT_TRANSPARENT : 0;
  function update_branch(key2, fn2) {
    if (hydrating) {
      var data = read_hydration_instruction(
        /** @type {TemplateNode} */
        marker,
      );
      if (key2 !== parseInt(data.substring(1))) {
        var anchor = skip_nodes();
        set_hydrate_node(anchor);
        branches.anchor = anchor;
        set_hydrating(false);
        branches.ensure(key2, fn2);
        set_hydrating(true);
        return;
      }
    }
    branches.ensure(key2, fn2);
  }
  block(() => {
    var has_branch = false;
    fn((fn2, key2 = 0) => {
      has_branch = true;
      update_branch(key2, fn2);
    });
    if (!has_branch) {
      update_branch(-1, null);
    }
  }, flags2);
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/blocks/key.js
var NAN = /* @__PURE__ */ Symbol("NaN");
function key(node, get_key, render_fn) {
  if (hydrating) {
    hydrate_next();
  }
  var branches = new BranchManager(node);
  var legacy = !is_runes();
  block(() => {
    var key2 = get_key();
    if (key2 !== key2) {
      key2 = /** @type {any} */ NAN;
    }
    if (legacy && key2 !== null && typeof key2 === "object") {
      key2 = /** @type {V} */ {};
    }
    branches.ensure(key2, render_fn);
  });
}

// node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
function r(e) {
  var t,
    f,
    n = "";
  if ("string" == typeof e || "number" == typeof e) n += e;
  else if ("object" == typeof e)
    if (Array.isArray(e)) {
      var o = e.length;
      for (t = 0; t < o; t++)
        e[t] && (f = r(e[t])) && (n && (n += " "), (n += f));
    } else for (f in e) e[f] && (n && (n += " "), (n += f));
  return n;
}
function clsx() {
  for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++)
    (e = arguments[f]) && (t = r(e)) && (n && (n += " "), (n += t));
  return n;
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/shared/attributes.js
function clsx2(value) {
  if (typeof value === "object") {
    return clsx(value);
  } else {
    return value ?? "";
  }
}
var whitespace = [..." 	\n\r\f\xA0\v\uFEFF"];
function to_class(value, hash2, directives) {
  var classname = value == null ? "" : "" + value;
  if (hash2) {
    classname = classname ? classname + " " + hash2 : hash2;
  }
  if (directives) {
    for (var key2 of Object.keys(directives)) {
      if (directives[key2]) {
        classname = classname ? classname + " " + key2 : key2;
      } else if (classname.length) {
        var len = key2.length;
        var a = 0;
        while ((a = classname.indexOf(key2, a)) >= 0) {
          var b = a + len;
          if (
            (a === 0 || whitespace.includes(classname[a - 1])) &&
            (b === classname.length || whitespace.includes(classname[b]))
          ) {
            classname =
              (a === 0 ? "" : classname.substring(0, a)) +
              classname.substring(b + 1);
          } else {
            a = b;
          }
        }
      }
    }
  }
  return classname === "" ? null : classname;
}
function append_styles(styles, important = false) {
  var separator = important ? " !important;" : ";";
  var css = "";
  for (var key2 of Object.keys(styles)) {
    var value = styles[key2];
    if (value != null && value !== "") {
      css += " " + key2 + ": " + value + separator;
    }
  }
  return css;
}
function to_css_name(name) {
  if (name[0] !== "-" || name[1] !== "-") {
    return name.toLowerCase();
  }
  return name;
}
function to_style(value, styles) {
  if (styles) {
    var new_style = "";
    var normal_styles;
    var important_styles;
    if (Array.isArray(styles)) {
      normal_styles = styles[0];
      important_styles = styles[1];
    } else {
      normal_styles = styles;
    }
    if (value) {
      value = String(value)
        .replaceAll(/\/\*.*?\*\//g, "")
        .trim();
      var in_str = false;
      var in_apo = 0;
      var in_comment = false;
      var reserved_names = [];
      if (normal_styles) {
        reserved_names.push(...Object.keys(normal_styles).map(to_css_name));
      }
      if (important_styles) {
        reserved_names.push(...Object.keys(important_styles).map(to_css_name));
      }
      var start_index = 0;
      var name_index = -1;
      const len = value.length;
      for (var i = 0; i < len; i++) {
        var c = value[i];
        if (in_comment) {
          if (c === "/" && value[i - 1] === "*") {
            in_comment = false;
          }
        } else if (in_str) {
          if (in_str === c) {
            in_str = false;
          }
        } else if (c === "/" && value[i + 1] === "*") {
          in_comment = true;
        } else if (c === '"' || c === "'") {
          in_str = c;
        } else if (c === "(") {
          in_apo++;
        } else if (c === ")") {
          in_apo--;
        }
        if (!in_comment && in_str === false && in_apo === 0) {
          if (c === ":" && name_index === -1) {
            name_index = i;
          } else if (c === ";" || i === len - 1) {
            if (name_index !== -1) {
              var name = to_css_name(
                value.substring(start_index, name_index).trim(),
              );
              if (!reserved_names.includes(name)) {
                if (c !== ";") {
                  i++;
                }
                var property = value.substring(start_index, i).trim();
                new_style += " " + property + ";";
              }
            }
            start_index = i + 1;
            name_index = -1;
          }
        }
      }
    }
    if (normal_styles) {
      new_style += append_styles(normal_styles);
    }
    if (important_styles) {
      new_style += append_styles(important_styles, true);
    }
    new_style = new_style.trim();
    return new_style === "" ? null : new_style;
  }
  return value == null ? null : String(value);
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/blocks/each.js
function index(_, i) {
  return i;
}
function pause_effects(state2, to_destroy, controlled_anchor) {
  var done = [];
  var length = to_destroy.length;
  var group;
  for (var i = 0; i < length; i++) {
    let effect2 = to_destroy[i];
    pause_effect(
      effect2,
      () => {
        if (group) {
          group.pending.delete(effect2);
          group.done.add(effect2);
          if (group.pending.size === 0) {
            var groups =
              /** @type {Set<EachOutroGroup>} */
              state2.outrogroups;
            destroy_effects(state2, array_from(group.done));
            groups.delete(group);
            if (groups.size === 0) {
              state2.outrogroups = null;
            }
          }
        } else {
          done.push(effect2);
        }
      },
      false,
    );
  }
  if (done.length === length) {
    var fast_path = controlled_anchor !== null && state2.pending.size === 0;
    if (fast_path) {
      var anchor =
        /** @type {Element} */
        controlled_anchor;
      var parent_node =
        /** @type {Element} */
        get_parent_node(anchor);
      clear_text_content(parent_node);
      append_child(parent_node, anchor);
      state2.items.clear();
    }
    destroy_effects(state2, to_destroy, !fast_path);
  } else {
    group = {
      pending: new Set(to_destroy),
      done: new Set(done),
    };
    for (const effect2 of done) {
      group.pending.delete(effect2);
    }
    (state2.outrogroups ??= /* @__PURE__ */ new Set()).add(group);
  }
}
function selected_effects(state2) {
  var selected = /* @__PURE__ */ new Set();
  for (const keys of state2.pending.values()) {
    for (const key2 of keys) {
      selected.add(
        /** @type {EachItem} */
        state2.items.get(key2).e,
      );
    }
  }
  return selected;
}
function destroy_effects(state2, to_destroy, remove_dom = true) {
  var preserved_effects =
    state2.pending.size > 0 ? selected_effects(state2) : void 0;
  for (var i = 0; i < to_destroy.length; i++) {
    var e = to_destroy[i];
    if (preserved_effects?.has(e)) {
      e.f |= EFFECT_OFFSCREEN;
      const fragment = create_fragment();
      move_effect(e, fragment);
      if (e !== state2.effect.last) {
        link(state2, e.prev, e.next);
        link(state2, state2.effect.last, e);
        link(state2, e, null);
      }
    } else {
      destroy_effect(to_destroy[i], remove_dom);
    }
  }
}
function is_outroing(state2, effect2) {
  if (state2.outrogroups !== null) {
    for (const group of state2.outrogroups) {
      if (group.pending.has(effect2) || group.done.has(effect2)) return true;
    }
  }
  return false;
}
var offscreen_anchors = /* @__PURE__ */ new WeakMap();
var dom_weak_key = {};
function get_offscreen_anchor() {
  var cached = offscreen_anchors.get(current_renderer ?? dom_weak_key);
  if (cached) return cached;
  var offscreen_anchor = create_anchor();
  if (current_renderer) {
    var fragment = create_fragment();
    append_child(fragment, offscreen_anchor);
  }
  offscreen_anchors.set(current_renderer ?? dom_weak_key, offscreen_anchor);
  return offscreen_anchor;
}
function each(
  node,
  flags2,
  get_collection,
  get_key,
  render_fn,
  fallback_fn = null,
) {
  var anchor = node;
  var items = /* @__PURE__ */ new Map();
  var is_controlled = (flags2 & EACH_IS_CONTROLLED) !== 0;
  var renderer = current_renderer;
  if (is_controlled) {
    var parent_node =
      /** @type {Element} */
      node;
    anchor = hydrating
      ? set_hydrate_node(get_first_child(parent_node))
      : /** @type {Text} */
        append_child(parent_node, create_anchor());
  }
  if (hydrating) {
    hydrate_next();
  }
  var fallback2 = null;
  var each_array = derived_safe_equal(() => {
    var collection = get_collection();
    return (
      /** @type {V[]} */
      is_array(collection)
        ? collection
        : collection == null
          ? []
          : array_from(collection)
    );
  });
  if (dev_fallback_default) {
    tag(each_array, "{#each ...}");
  }
  var pending2 = /* @__PURE__ */ new Map();
  var first_run = true;
  function commit(batch) {
    if ((state2.effect.f & DESTROYED) !== 0) {
      return;
    }
    var previous_renderer = custom_renderers_flag
      ? push_renderer(renderer)
      : null;
    try {
      state2.pending.delete(batch);
      var array = get(each_array);
      state2.fallback = fallback2;
      reconcile(state2, array, anchor, flags2, get_key);
      if (fallback2 !== null) {
        if (array.length === 0) {
          if ((fallback2.f & EFFECT_OFFSCREEN) === 0) {
            resume_effect(fallback2);
          } else {
            fallback2.f ^= EFFECT_OFFSCREEN;
            move(fallback2, null, anchor);
          }
        } else {
          pause_effect(fallback2, () => {
            fallback2 = null;
          });
        }
      }
    } finally {
      if (custom_renderers_flag) pop_renderer(previous_renderer);
    }
    destroy_unselected();
  }
  function discard(batch) {
    state2.pending.delete(batch);
    if ((state2.effect.f & DESTROYED) === 0) {
      destroy_unselected();
    }
  }
  function destroy_unselected() {
    var selected;
    var effect3 = state2.effect.last;
    while (effect3 !== null) {
      var prev = effect3.prev;
      if ((effect3.f & BRANCH_EFFECT) !== 0 && effect3 !== fallback2) {
        if ((effect3.f & EFFECT_OFFSCREEN) === 0) break;
        selected ??= selected_effects(state2);
        if (!selected.has(effect3) && !is_outroing(state2, effect3)) {
          destroy_effect(effect3);
        }
      }
      effect3 = prev;
    }
  }
  var effect2 = block(() => {
    var array =
      /** @type {V[]} */
      get(each_array);
    var length = array.length;
    let mismatch = false;
    if (hydrating) {
      var is_else = read_hydration_instruction(anchor) === HYDRATION_START_ELSE;
      if (is_else !== (length === 0)) {
        anchor = skip_nodes();
        set_hydrate_node(anchor);
        set_hydrating(false);
        mismatch = true;
      }
    }
    var keys = /* @__PURE__ */ new Set();
    var batch =
      /** @type {Batch} */
      current_batch;
    var defer = should_defer_append();
    for (var index2 = 0; index2 < length; index2 += 1) {
      if (
        hydrating &&
        node_type(hydrate_node) === COMMENT_NODE &&
        get_node_value(hydrate_node) === HYDRATION_END
      ) {
        anchor = /** @type {Comment} */ hydrate_node;
        mismatch = true;
        set_hydrating(false);
      }
      var value = array[index2];
      var key2 = get_key(value, index2);
      if (dev_fallback_default) {
        var key_again = get_key(value, index2);
        if (key2 !== key_again) {
          each_key_volatile(String(index2), String(key2), String(key_again));
        }
      }
      var item = first_run ? null : items.get(key2);
      if (item) {
        if (item.v) internal_set(item.v, value);
        if (item.i) internal_set(item.i, index2);
        if (defer) {
          batch.unskip_effect(item.e);
        }
      } else {
        item = create_item(
          items,
          first_run ? anchor : get_offscreen_anchor(),
          value,
          key2,
          index2,
          render_fn,
          flags2,
          get_collection,
        );
        if (!first_run) {
          item.e.f |= EFFECT_OFFSCREEN;
          if (defer) batch.unskip_new_effect(item.e);
        }
        items.set(key2, item);
      }
      keys.add(key2);
    }
    if (length === 0 && fallback_fn && !fallback2) {
      if (first_run) {
        fallback2 = branch(() => fallback_fn(anchor));
      } else {
        fallback2 = branch(() => fallback_fn(get_offscreen_anchor()));
        fallback2.f |= EFFECT_OFFSCREEN;
        if (defer) batch.unskip_new_effect(fallback2);
      }
    }
    if (defer && fallback2 !== null) {
      if (length === 0) {
        batch.unskip_effect(fallback2);
      } else {
        batch.skip_effect(fallback2);
      }
    }
    if (length > keys.size) {
      if (dev_fallback_default) {
        validate_each_keys(array, get_key);
      } else {
        each_key_duplicate("", "", "");
      }
    }
    if (hydrating && length > 0) {
      set_hydrate_node(skip_nodes());
    }
    if (!first_run) {
      pending2.set(batch, keys);
      if (defer) {
        for (const [key3, item2] of items) {
          if (!keys.has(key3)) {
            batch.skip_effect(item2.e);
          }
        }
        batch.oncommit(commit);
        batch.ondiscard(discard);
      } else {
        commit(batch);
      }
    }
    if (mismatch) {
      set_hydrating(true);
    }
    get(each_array);
  });
  var state2 = {
    effect: effect2,
    flags: flags2,
    items,
    pending: pending2,
    outrogroups: null,
    fallback: fallback2,
  };
  first_run = false;
  if (hydrating) {
    anchor = hydrate_node;
  }
}
function skip_to_branch(effect2) {
  while (effect2 !== null && (effect2.f & BRANCH_EFFECT) === 0) {
    effect2 = effect2.next;
  }
  return effect2;
}
function reconcile(state2, array, anchor, flags2, get_key) {
  var is_animated = (flags2 & EACH_IS_ANIMATED) !== 0;
  var length = array.length;
  var items = state2.items;
  var current = skip_to_branch(state2.effect.first);
  var seen2;
  var prev = null;
  var to_animate;
  var matched = [];
  var stashed = [];
  var value;
  var key2;
  var effect2;
  var i;
  if (is_animated) {
    for (i = 0; i < length; i += 1) {
      value = array[i];
      key2 = get_key(value, i);
      effect2 = /** @type {EachItem} */ items.get(key2).e;
      if ((effect2.f & EFFECT_OFFSCREEN) === 0) {
        effect2.nodes?.a?.measure();
        (to_animate ??= /* @__PURE__ */ new Set()).add(effect2);
      }
    }
  }
  for (i = 0; i < length; i += 1) {
    value = array[i];
    key2 = get_key(value, i);
    effect2 = /** @type {EachItem} */ items.get(key2).e;
    if (state2.outrogroups !== null) {
      for (const group of state2.outrogroups) {
        group.pending.delete(effect2);
        group.done.delete(effect2);
      }
    }
    if ((effect2.f & INERT) !== 0) {
      resume_effect(effect2);
      if (is_animated) {
        effect2.nodes?.a?.unfix();
        (to_animate ??= /* @__PURE__ */ new Set()).delete(effect2);
      }
    }
    if ((effect2.f & EFFECT_OFFSCREEN) !== 0) {
      effect2.f ^= EFFECT_OFFSCREEN;
      if (effect2 === current) {
        move(effect2, null, anchor);
      } else {
        var next2 = prev ? prev.next : current;
        if (effect2 === state2.effect.last) {
          state2.effect.last = effect2.prev;
        }
        if (effect2.prev) effect2.prev.next = effect2.next;
        if (effect2.next) effect2.next.prev = effect2.prev;
        link(state2, prev, effect2);
        link(state2, effect2, next2);
        move(effect2, next2, anchor);
        prev = effect2;
        matched = [];
        stashed = [];
        current = skip_to_branch(prev.next);
        continue;
      }
    }
    if (effect2 !== current) {
      if (seen2 !== void 0 && seen2.has(effect2)) {
        if (matched.length < stashed.length) {
          var start = stashed[0];
          var j;
          prev = start.prev;
          var a = matched[0];
          var b = matched[matched.length - 1];
          for (j = 0; j < matched.length; j += 1) {
            move(matched[j], start, anchor);
          }
          for (j = 0; j < stashed.length; j += 1) {
            seen2.delete(stashed[j]);
          }
          link(state2, a.prev, b.next);
          link(state2, prev, a);
          link(state2, b, start);
          current = start;
          prev = b;
          i -= 1;
          matched = [];
          stashed = [];
        } else {
          seen2.delete(effect2);
          move(effect2, current, anchor);
          link(state2, effect2.prev, effect2.next);
          link(
            state2,
            effect2,
            prev === null ? state2.effect.first : prev.next,
          );
          link(state2, prev, effect2);
          prev = effect2;
        }
        continue;
      }
      matched = [];
      stashed = [];
      while (current !== null && current !== effect2) {
        (seen2 ??= /* @__PURE__ */ new Set()).add(current);
        stashed.push(current);
        current = skip_to_branch(current.next);
      }
      if (current === null) {
        continue;
      }
    }
    if ((effect2.f & EFFECT_OFFSCREEN) === 0) {
      matched.push(effect2);
    }
    prev = effect2;
    current = skip_to_branch(effect2.next);
  }
  if (state2.outrogroups !== null) {
    for (const group of state2.outrogroups) {
      if (group.pending.size === 0) {
        destroy_effects(state2, array_from(group.done));
        state2.outrogroups?.delete(group);
      }
    }
    if (state2.outrogroups.size === 0) {
      state2.outrogroups = null;
    }
  }
  if (current !== null || seen2 !== void 0) {
    var to_destroy = [];
    if (seen2 !== void 0) {
      for (effect2 of seen2) {
        if ((effect2.f & INERT) === 0) {
          to_destroy.push(effect2);
        }
      }
    }
    while (current !== null) {
      if ((current.f & INERT) === 0 && current !== state2.fallback) {
        to_destroy.push(current);
      }
      current = skip_to_branch(current.next);
    }
    var destroy_length = to_destroy.length;
    if (destroy_length > 0) {
      var controlled_anchor =
        (flags2 & EACH_IS_CONTROLLED) !== 0 && length === 0 ? anchor : null;
      if (is_animated) {
        for (i = 0; i < destroy_length; i += 1) {
          var am = to_destroy[i].nodes?.a;
          am?.measure();
          am?.capture_size();
        }
        for (i = 0; i < destroy_length; i += 1)
          to_destroy[i].nodes?.a?.set_position();
        for (i = 0; i < destroy_length; i += 1)
          to_destroy[i].nodes?.a?.set_transform();
      }
      pause_effects(state2, to_destroy, controlled_anchor);
    }
  }
  if (is_animated) {
    queue_micro_task(() => {
      if (to_animate === void 0) return;
      for (effect2 of to_animate) {
        effect2.nodes?.a?.apply();
      }
    });
  }
}
function create_item(
  items,
  anchor,
  value,
  key2,
  index2,
  render_fn,
  flags2,
  get_collection,
) {
  var v =
    (flags2 & EACH_ITEM_REACTIVE) !== 0
      ? (flags2 & EACH_ITEM_IMMUTABLE) === 0
        ? mutable_source(value, false, false)
        : source(value)
      : null;
  var i = (flags2 & EACH_INDEX_REACTIVE) !== 0 ? source(index2) : null;
  if (dev_fallback_default && v) {
    v.trace = () => {
      get_collection()[i?.v ?? index2];
    };
  }
  return {
    v,
    i,
    e: branch(() => {
      render_fn(anchor, v ?? value, i ?? index2, get_collection);
      return () => {
        items.delete(key2);
      };
    }),
  };
}
function move(effect2, next2, anchor) {
  if (!effect2.nodes) return;
  var node = effect2.nodes.start;
  var end = effect2.nodes.end;
  var dest =
    next2 && (next2.f & EFFECT_OFFSCREEN) === 0
      ? /** @type {EffectNodes} */
        next2.nodes.start
      : anchor;
  while (node !== null) {
    var next_node =
      /** @type {TemplateNode} */
      get_next_sibling(node);
    insert_before(dest, node);
    if (node === end) {
      return;
    }
    node = next_node;
  }
}
function link(state2, prev, next2) {
  if (prev === null) {
    state2.effect.first = next2;
  } else {
    prev.next = next2;
  }
  if (next2 === null) {
    state2.effect.last = prev;
  } else {
    next2.prev = prev;
  }
}
function validate_each_keys(array, key_fn) {
  const keys = /* @__PURE__ */ new Map();
  const length = array.length;
  for (let i = 0; i < length; i++) {
    const key2 = key_fn(array[i], i);
    if (keys.has(key2)) {
      const a = String(keys.get(key2));
      const b = String(i);
      let k = String(key2);
      if (k.startsWith("[object ")) k = null;
      each_key_duplicate(a, b, k);
    }
    keys.set(key2, i);
  }
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/shared/validate.js
function validate_snippet(snippet2, optional = false) {
  if (snippet2 == null) {
    if (!optional) {
      invalid_snippet_nullish();
    }
  } else if (
    typeof snippet2 !== "function" ||
    snippet2 === Function.prototype.call ||
    snippet2 === Function.prototype.apply ||
    snippet2 === Function.prototype.bind
  ) {
    invalid_snippet();
  }
  return snippet2;
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/blocks/snippet.js
function snippet(node, get_snippet, ...args) {
  var branches = new BranchManager(node);
  block(() => {
    const snippet2 = get_snippet() ?? null;
    if (dev_fallback_default) {
      validate_snippet(snippet2);
    }
    branches.ensure(
      snippet2,
      snippet2 && ((anchor) => snippet2(anchor, ...args)),
    );
  }, EFFECT_TRANSPARENT);
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/blocks/svelte-component.js
function component(node, get_component, render_fn) {
  var hydration_start_node;
  if (hydrating) {
    hydration_start_node = hydrate_node;
    hydrate_next();
  }
  var branches = new BranchManager(node);
  block(() => {
    var component2 = get_component() ?? null;
    if (hydrating) {
      var data = read_hydration_instruction(
        /** @type {TemplateNode} */
        hydration_start_node,
      );
      var server_had_component = data === HYDRATION_START;
      var client_has_component = component2 !== null;
      if (server_had_component !== client_has_component) {
        var anchor = skip_nodes();
        set_hydrate_node(anchor);
        branches.anchor = anchor;
        set_hydrating(false);
        branches.ensure(
          component2,
          component2 && ((target) => render_fn(target, component2)),
        );
        set_hydrating(true);
        return;
      }
    }
    branches.ensure(
      component2,
      component2 && ((target) => render_fn(target, component2)),
    );
  }, EFFECT_TRANSPARENT);
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/elements/transitions.js
var animation_effect_override = null;
function set_animation_effect_override(v) {
  animation_effect_override = v;
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/blocks/svelte-element.js
function element(node, get_tag, is_svg, render_fn, get_namespace, location2) {
  let was_hydrating = hydrating;
  if (hydrating) {
    hydrate_next();
  }
  var filename =
    dev_fallback_default && location2 && component_context?.function[FILENAME];
  var element2 = null;
  if (hydrating && node_type(hydrate_node) === ELEMENT_NODE) {
    element2 = /** @type {Element} */ hydrate_node;
    hydrate_next();
  }
  var anchor =
    /** @type {TemplateNode} */
    hydrating ? hydrate_node : node;
  var parent_effect =
    /** @type {Effect} */
    active_effect;
  var branches = new BranchManager(anchor, false);
  block(() => {
    const next_tag = get_tag() || null;
    var ns = get_namespace
      ? get_namespace()
      : is_svg || next_tag === "svg"
        ? NAMESPACE_SVG
        : void 0;
    if (next_tag === null) {
      branches.ensure(null, null);
      set_should_intro(true);
      return;
    }
    branches.ensure(next_tag, (anchor2) => {
      if (next_tag) {
        var is_hydrating = hydrating;
        element2 = hydrating
          ? /** @type {Element} */
            element2
          : create_element(next_tag, ns);
        if (dev_fallback_default && location2) {
          set_dev_metadata(element2, {
            file: filename,
            line: location2[0],
            column: location2[1],
          });
        }
        if (
          dev_fallback_default &&
          !current_renderer &&
          (ns == null || ns === NAMESPACE_HTML) &&
          is_svg_tag(next_tag) &&
          create_element(next_tag) instanceof HTMLUnknownElement
        ) {
          svelte_element_invalid_namespace(next_tag);
        }
        assign_nodes(element2, element2);
        if (render_fn) {
          var tmp_comment = null;
          if (hydrating && is_raw_text_element(next_tag)) {
            append_child(element2, (tmp_comment = create_comment("")));
          }
          var child_anchor = hydrating
            ? get_first_child(element2)
            : /** @type {Text} */
              append_child(element2, create_anchor());
          if (hydrating) {
            if (child_anchor === null) {
              set_hydrating(false);
            } else {
              set_hydrate_node(child_anchor);
            }
          }
          set_animation_effect_override(parent_effect);
          render_fn(element2, child_anchor);
          if (tmp_comment) {
            remove_child(element2, tmp_comment);
          }
          set_animation_effect_override(null);
        }
        active_effect.nodes.end = element2;
        if (!is_hydrating) insert_before(anchor2, element2);
      }
      if (hydrating) {
        set_hydrate_node(anchor2);
      }
    });
    set_should_intro(true);
    return () => {
      if (next_tag) {
        set_should_intro(false);
      }
    };
  }, EFFECT_TRANSPARENT);
  teardown(() => {
    set_should_intro(true);
  });
  if (was_hydrating) {
    set_hydrating(true);
    set_hydrate_node(anchor);
  }
}
function is_svg_tag(tag2) {
  try {
    return (
      get_prototype_of(create_element(tag2, NAMESPACE_SVG)) !==
      SVGElement.prototype
    );
  } catch {
    return false;
  }
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/css.js
function append_styles2(anchor, css) {
  effect(() => {
    anchor = active_effect?.parent?.nodes?.start ?? anchor;
    var root35 = anchor.getRootNode();
    var target =
      /** @type {ShadowRoot} */
      root35.host
        ? /** @type {ShadowRoot} */
          root35
        : (/** @type {Document} */
          root35.head ?? /** @type {Document} */ root35.ownerDocument.head);
    if (!(/** @type {Element} */ target.querySelector("#" + css.hash))) {
      const style = create_element("style");
      style.id = css.hash;
      set_text_content(style, css.code);
      append_child(target, style);
      if (dev_fallback_default) {
        register_style(css.hash, style);
      }
    }
  });
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/elements/actions.js
function action(dom, action2, get_value) {
  effect(() => {
    var payload = untrack(() => action2(dom, get_value?.()) || {});
    if (get_value && payload?.update) {
      var inited2 = false;
      var prev =
        /** @type {any} */
        {};
      render_effect(() => {
        var value = get_value();
        deep_read_state(value);
        if (inited2 && safe_not_equal(prev, value)) {
          prev = value;
          payload.update(value);
        }
      });
      inited2 = true;
    }
    if (payload?.destroy) {
      return () =>
        /** @type {Function} */
        payload.destroy();
    }
  });
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/elements/attachments.js
function attach(node, get_fn) {
  var fn = void 0;
  var e;
  managed(() => {
    if (fn !== (fn = get_fn())) {
      if (e) {
        destroy_effect(e);
        e = null;
      }
      if (fn) {
        e = branch(() => {
          effect(() =>
            /** @type {(node: Element) => void} */
            fn(node),
          );
        });
      }
    }
  });
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/elements/class.js
function set_class(dom, is_html, value, hash2, prev_classes, next_classes) {
  var prev =
    /** @type {any} */
    dom[CLASS_CACHE];
  if (
    hydrating ||
    prev !== value ||
    prev === void 0 || // for edge case of `class={undefined}`
    // custom renderers only deal in attributes, so rather than toggling individual classes
    // (which would mean editing the `class` attribute), always set the whole thing
    (custom_renderers_flag && current_renderer !== null)
  ) {
    var next_class_name = to_class(value, hash2, next_classes);
    if (!hydrating || next_class_name !== get_attribute(dom, "class")) {
      if (next_class_name == null) {
        remove_attribute(dom, "class");
      } else if (is_html) {
        dom.className = next_class_name;
      } else {
        set_attribute(dom, "class", next_class_name);
      }
    }
    dom[CLASS_CACHE] = value;
  } else if (next_classes && prev_classes !== next_classes) {
    for (var key2 in next_classes) {
      var is_present = !!next_classes[key2];
      if (prev_classes == null || is_present !== !!prev_classes[key2]) {
        class_list_toggle(
          /** @type {HTMLElement} */
          dom,
          key2,
          is_present,
        );
      }
    }
  }
  return next_classes;
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/elements/style.js
function update_styles(dom, prev = {}, next2, priority) {
  for (var key2 in next2) {
    var value = next2[key2];
    if (prev[key2] !== value) {
      if (next2[key2] == null) {
        style_remove_property(
          /** @type {HTMLElement} */
          dom,
          key2,
        );
      } else {
        style_set_property(
          /** @type {HTMLElement} */
          dom,
          key2,
          value,
          priority,
        );
      }
    }
  }
}
function set_style(dom, value, prev_styles, next_styles) {
  var prev =
    /** @type {any} */
    dom[STYLE_CACHE];
  if (
    hydrating ||
    prev !== value ||
    (custom_renderers_flag && current_renderer !== null)
  ) {
    var next_style_attr = to_style(value, next_styles);
    if (!hydrating || next_style_attr !== get_attribute(dom, "style")) {
      if (next_style_attr == null) {
        remove_attribute(dom, "style");
      } else {
        set_css_text(
          /** @type {HTMLElement} */
          dom,
          next_style_attr,
        );
      }
    }
    dom[STYLE_CACHE] = value;
  } else if (next_styles) {
    if (Array.isArray(next_styles)) {
      update_styles(dom, prev_styles?.[0], next_styles[0]);
      update_styles(dom, prev_styles?.[1], next_styles[1], "important");
    } else {
      update_styles(dom, prev_styles, next_styles);
    }
  }
  return next_styles;
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/elements/bindings/select.js
function set_selected(option, selected) {
  if (current_renderer) {
    set_renderer_property(current_renderer, option, "selected", selected);
    return;
  }
  if (selected) {
    if (!has_attribute(option, "selected")) {
      set_attribute(option, "selected", "");
    }
  } else {
    remove_attribute(option, "selected");
  }
}
function set_default_select_value(select, value) {
  var mounting = !("__defaultValue" in select);
  if (!mounting && select.__defaultValue === value) return;
  select.__defaultValue = value;
  apply_default_select_value(select, !mounting || "__value" in select);
}
function apply_default_select_value(select, preserve) {
  var value = select.__defaultValue;
  var multiple = select.multiple;
  var values = multiple ? (value ?? []) : null;
  if (multiple && !is_array(values)) return;
  var index2 = select.selectedIndex;
  var selected = preserve && multiple ? new Set(select.selectedOptions) : null;
  for (var option of select.options) {
    var option_value = get_option_value(option);
    set_selected(
      option,
      multiple
        ? /** @type {any[]} */
          values.includes(option_value)
        : is(option_value, value),
    );
  }
  if (!preserve) return;
  if (selected !== null) {
    for (option of select.options) {
      var was_selected = selected.has(option);
      if (option.selected !== was_selected) option.selected = was_selected;
    }
  } else if (select.selectedIndex !== index2) {
    select.selectedIndex = index2;
  }
}
function select_option(select, value, mounting = false) {
  if (select.multiple) {
    if (value == void 0) {
      return;
    }
    if (!is_array(value)) {
      return select_multiple_invalid_value();
    }
    for (var option of select.options) {
      option.selected = value.includes(get_option_value(option));
    }
    return;
  }
  for (option of select.options) {
    var option_value = get_option_value(option);
    if (is(option_value, value)) {
      option.selected = true;
      return;
    }
  }
  if (!mounting || value !== void 0) {
    select.selectedIndex = -1;
  }
}
function init_select(select) {
  var observer = new MutationObserver((entries) => {
    if (entries.every(is_selectedcontent_mutation)) return;
    if ("__defaultValue" in select) {
      apply_default_select_value(select, false);
    }
    if ("__value" in select) {
      select_option(select, select.__value);
    }
  });
  observer.observe(select, {
    // Listen to option element changes
    childList: true,
    subtree: true,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: true,
    attributeFilter: ["value"],
  });
  teardown(() => {
    observer.disconnect();
  });
}
function get_option_value(option) {
  if ("__value" in option) {
    return option.__value;
  } else {
    return option.value;
  }
}
function is_selectedcontent_mutation(entry) {
  if (
    /** @type {Element} */
    entry.target.closest("selectedcontent") !== null
  ) {
    return true;
  }
  if (entry.type === "childList") {
    var nodes = [...entry.addedNodes, ...entry.removedNodes];
    return (
      nodes.length > 0 &&
      nodes.every((node) => node.nodeName === "SELECTEDCONTENT")
    );
  }
  return false;
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/elements/attributes.js
var CLASS = /* @__PURE__ */ Symbol("class");
var STYLE = /* @__PURE__ */ Symbol("style");
var IS_CUSTOM_ELEMENT = /* @__PURE__ */ Symbol("is custom element");
var IS_HTML = /* @__PURE__ */ Symbol("is html");
var LINK_TAG = IS_XHTML ? "link" : "LINK";
var INPUT_TAG = IS_XHTML ? "input" : "INPUT";
var OPTION_TAG = IS_XHTML ? "option" : "OPTION";
var SELECT_TAG = IS_XHTML ? "select" : "SELECT";
function remove_input_defaults(input) {
  if (!hydrating) return;
  var already_removed = false;
  var remove_defaults = () => {
    if (already_removed) return;
    already_removed = true;
    if (has_attribute(input, "value")) {
      var value = input.value;
      set_attribute2(input, "value", null);
      input.value = value;
    }
    if (has_attribute(input, "checked")) {
      var checked = input.checked;
      set_attribute2(input, "checked", null);
      input.checked = checked;
    }
  };
  input[FORM_RESET_HANDLER] = remove_defaults;
  queue_micro_task(remove_defaults);
  add_form_reset_listener();
}
function set_value(element2, value) {
  var attributes = get_attributes(element2);
  if (
    attributes.value ===
      (attributes.value = value ?? void 0) || // treat null and undefined the same for the initial value // Only skip when `value` is a string (e.g. `<input>` / `<textarea>`): numeric
    // getters like `progress.value` and `meter.value` return a clamped number (or `0`
    // when unset), so `element.value === value` can match even when the underlying
    // attribute is stale or missing.
    (current_renderer == null &&
      typeof value === "string" &&
      /** @type {any} */
      element2.value === value)
  ) {
    return;
  }
  set_element_value(element2, value);
}
function set_checked(element2, checked) {
  var attributes = get_attributes(element2);
  if (
    attributes.checked ===
    (attributes.checked = checked ?? void 0) // treat null and undefined the same for the initial value
  ) {
    return;
  }
  set_element_checked(element2, checked);
}
function set_attribute2(element2, attribute, value, skip_warning) {
  var attributes = get_attributes(element2);
  if (hydrating) {
    attributes[attribute] = get_attribute(element2, attribute);
    if (
      attribute === "src" ||
      attribute === "srcset" ||
      (attribute === "href" && node_name(element2) === LINK_TAG)
    ) {
      if (!skip_warning) {
        check_src_in_dev_hydration(element2, attribute, value ?? "");
      }
      return;
    }
  }
  var previous = attributes[attribute];
  if (previous === (attributes[attribute] = value)) return;
  if (value == null) {
    remove_attribute(element2, attribute);
  } else if (
    typeof value !== "string" &&
    get_setters(element2).has(attribute)
  ) {
    element2[attribute] = value;
  } else if (
    // while hydrating, skip a number or boolean whose string the server already rendered
    !(
      hydrating &&
      (typeof value === "number" || typeof value === "boolean") &&
      previous === String(value)
    )
  ) {
    set_attribute(element2, attribute, value);
  }
}
function set_custom_element_data(node, prop2, value) {
  var previous_reaction = active_reaction;
  var previous_effect = active_effect;
  let was_hydrating = hydrating;
  if (hydrating) {
    set_hydrating(false);
  }
  set_active_reaction(null);
  set_active_effect(null);
  try {
    if (
      // `style` should use `set_attribute` rather than the setter
      prop2 !== "style" && // Don't compute setters for custom elements while they aren't registered yet,
      // because during their upgrade/instantiation they might add more setters.
      // Instead, fall back to a simple "an object, then set as property" heuristic.
      (setters_cache.has(get_attribute(node, "is") || node_name(node)) || // customElements may not be available in browser extension contexts
      !customElements ||
      customElements.get(
        get_attribute(node, "is") || node_name(node).toLowerCase(),
      )
        ? get_setters(node).has(prop2)
        : value && typeof value === "object")
    ) {
      node[prop2] = value;
    } else {
      set_attribute2(node, prop2, value == null ? value : String(value));
    }
  } finally {
    set_active_reaction(previous_reaction);
    set_active_effect(previous_effect);
    if (was_hydrating) {
      set_hydrating(true);
    }
  }
}
function set_attributes(
  element2,
  prev,
  next2,
  css_hash,
  should_remove_defaults = false,
  skip_warning = false,
) {
  if (
    hydrating &&
    should_remove_defaults &&
    node_name(element2) === INPUT_TAG
  ) {
    if (!("defaultValue" in next2 || "defaultChecked" in next2)) {
      remove_input_defaults(
        /** @type {HTMLInputElement} */
        element2,
      );
    }
  }
  var attributes = get_attributes(element2);
  var is_custom_element = attributes[IS_CUSTOM_ELEMENT];
  var preserve_attribute_case = !attributes[IS_HTML];
  let is_hydrating_custom_element = hydrating && is_custom_element;
  if (is_hydrating_custom_element) {
    set_hydrating(false);
  }
  var current = prev || {};
  var is_option_element = node_name(element2) === OPTION_TAG;
  var is_select_element = node_name(element2) === SELECT_TAG;
  try {
    for (var key2 in prev) {
      if (!(key2 in next2) && key2[0] + key2[1] !== "$$") {
        next2[key2] = null;
      }
    }
    if (next2.class) {
      next2.class = clsx2(next2.class);
    } else if (css_hash || next2[CLASS]) {
      next2.class = null;
    }
    if (next2[STYLE]) {
      next2.style ??= null;
    }
    var setters = get_setters(element2);
    if (
      // the following logic only makes sense in a DOM environment
      current_renderer == null &&
      node_name(element2) === INPUT_TAG &&
      "type" in next2 &&
      ("value" in next2 || "__value" in next2)
    ) {
      var type = next2.type;
      if (
        type !== current.type ||
        (type === void 0 && element2.hasAttribute("type"))
      ) {
        current.type = type;
        set_attribute2(element2, "type", type, skip_warning);
      }
    }
    for (const key3 in next2) {
      let value = next2[key3];
      if (is_option_element && key3 === "value" && value == null) {
        element2.value = element2.__value = "";
        current[key3] = value;
        continue;
      }
      if (key3 === "class") {
        var is_html =
          current_renderer == null && element2.namespaceURI === NAMESPACE_HTML;
        set_class(
          element2,
          is_html,
          value,
          css_hash,
          prev?.[CLASS],
          next2[CLASS],
        );
        current[key3] = value;
        current[CLASS] = next2[CLASS];
        continue;
      }
      if (key3 === "style") {
        set_style(element2, value, prev?.[STYLE], next2[STYLE]);
        current[key3] = value;
        current[STYLE] = next2[STYLE];
        continue;
      }
      var prev_value = current[key3];
      if (
        value === prev_value &&
        !(value === void 0 && has_attribute(element2, key3))
      ) {
        continue;
      }
      current[key3] = value;
      var prefix = key3[0] + key3[1];
      if (prefix === "$$") continue;
      if (prefix !== "on" && key3.length > 2 && prefix.toLowerCase() === "on")
        continue;
      if (prefix === "on") {
        const opts = {};
        const event_handle_key = "$$" + key3;
        let event_name = key3.slice(2);
        var is_delegated =
          current_renderer == null && can_delegate_event(event_name);
        if (is_capture_event(event_name)) {
          event_name = event_name.slice(0, -7);
          opts.capture = true;
        }
        if (!is_delegated && prev_value) {
          if (value != null) continue;
          remove_event_listener(
            element2,
            event_name,
            current[event_handle_key],
            opts,
          );
          current[event_handle_key] = null;
        }
        if (is_delegated) {
          delegated(event_name, element2, value);
          delegate([event_name]);
        } else if (value != null) {
          let handle = function (...args) {
            current[key3].apply(this, args);
          };
          current[event_handle_key] = create_event(
            event_name,
            element2,
            handle,
            opts,
          );
        }
      } else if (key3 === "style") {
        set_attribute2(element2, key3, value);
      } else if (key3 === "autofocus") {
        if (current_renderer == null) {
          autofocus(
            /** @type {HTMLElement} */
            element2,
            Boolean(value),
          );
        } else {
          if (value) {
            set_attribute(element2, key3, value);
          } else {
            remove_attribute(element2, key3);
          }
        }
      } else if (
        !is_custom_element &&
        (key3 === "__value" || (key3 === "value" && value != null))
      ) {
        element2.__value = value;
        if (
          prev_value == null ||
          current_renderer != null || // Only skip when `value` is a string (see `set_value` for why numeric getters
          // like `progress.value` and `meter.value` cannot use this shortcut)
          typeof value !== "string" || // @ts-ignore
          element2.value !== value
        ) {
          set_element_value(element2, value);
        }
      } else if (key3 === "selected" && is_option_element) {
        set_selected(
          /** @type {HTMLOptionElement} */
          element2,
          value,
        );
      } else {
        var name = key3;
        if (!preserve_attribute_case) {
          name = normalize_attribute(name);
        }
        var is_default = name === "defaultValue" || name === "defaultChecked";
        if (is_select_element && name === "defaultValue") continue;
        if (value == null && !is_custom_element && !is_default) {
          attributes[key3] = null;
          if (
            (name === "value" || name === "checked") &&
            current_renderer == null
          ) {
            let input =
              /** @type {HTMLInputElement} */
              element2;
            const use_default = prev === void 0;
            if (name === "value") {
              let previous = input.defaultValue;
              remove_attribute(input, name);
              set_element_default_value(input, previous);
              set_element_value(
                input,
                (input.__value = use_default ? previous : null),
              );
            } else {
              let previous = input.defaultChecked;
              remove_attribute(input, name);
              set_element_default_checked(input, previous);
              set_element_checked(input, use_default ? previous : false);
            }
          } else {
            remove_attribute(element2, key3);
            if (name === "value") {
              element2.__value = null;
            }
          }
        } else if (is_default && current_renderer != null) {
          if (name === "defaultValue") {
            set_element_default_value(element2, value);
          } else {
            set_element_default_checked(element2, value);
          }
          if (name in attributes) attributes[name] = UNINITIALIZED;
        } else if (
          is_default ||
          ((is_custom_element || typeof value !== "string") &&
            setters.has(name))
        ) {
          element2[name] = value;
          if (name in attributes) attributes[name] = UNINITIALIZED;
        } else if (current_renderer != null || typeof value !== "function") {
          set_attribute2(element2, name, value, skip_warning);
        }
      }
    }
  } finally {
    if (is_hydrating_custom_element) {
      set_hydrating(true);
    }
  }
  return current;
}
function attribute_effect(
  element2,
  fn,
  sync = [],
  async2 = [],
  blockers = [],
  css_hash,
  should_remove_defaults = false,
  skip_warning = false,
) {
  flatten(blockers, sync, async2, (values) => {
    var prev = void 0;
    var effects = {};
    var is_select = node_name(element2) === SELECT_TAG;
    var inited2 = false;
    managed(() => {
      var next2 = fn(...values.map(get));
      var current = set_attributes(
        element2,
        prev,
        next2,
        css_hash,
        should_remove_defaults,
        skip_warning,
      );
      if (inited2 && is_select) {
        var select2 =
          /** @type {HTMLSelectElement} */
          element2;
        if ("defaultValue" in next2) {
          set_default_select_value(select2, next2.defaultValue);
        }
        if ("value" in next2) {
          select_option(select2, next2.value);
        }
      }
      for (let symbol of Object.getOwnPropertySymbols(effects)) {
        if (!next2[symbol]) destroy_effect(effects[symbol]);
      }
      for (let symbol of Object.getOwnPropertySymbols(next2)) {
        var n = next2[symbol];
        if (
          symbol.description === ATTACHMENT_KEY &&
          (!prev || n !== prev[symbol])
        ) {
          if (effects[symbol]) destroy_effect(effects[symbol]);
          effects[symbol] = branch(() => attach(element2, () => n));
        }
        current[symbol] = n;
      }
      prev = current;
    });
    if (is_select) {
      var select =
        /** @type {HTMLSelectElement} */
        element2;
      effect(() => {
        var attrs =
          /** @type {Record<string | symbol, any>} */
          prev;
        if ("defaultValue" in attrs) {
          set_default_select_value(select, attrs.defaultValue);
        }
        select_option(select, attrs.value, true);
        init_select(select);
      });
    }
    inited2 = true;
  });
}
function get_attributes(element2) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    element2[ATTRIBUTES_CACHE] ??= {
      [IS_CUSTOM_ELEMENT]: node_name(element2).includes("-"),
      [IS_HTML]:
        current_renderer == null && element2.namespaceURI === NAMESPACE_HTML,
    }
  );
}
var setters_cache = /* @__PURE__ */ new Map();
var empty_setters = /* @__PURE__ */ new Set();
function get_setters(element2) {
  if (current_renderer) return empty_setters;
  var is2 = get_attribute(element2, "is");
  var cache_key = is2 || node_name(element2);
  var setters = setters_cache.get(cache_key);
  if (setters) return setters;
  setters = /* @__PURE__ */ new Set();
  if (
    !customElements ||
    !(is2 || cache_key.includes("-")) ||
    customElements.get(is2 || cache_key.toLowerCase())
  ) {
    setters_cache.set(cache_key, setters);
  }
  var descriptors;
  var proto = element2;
  var element_proto = Element.prototype;
  while (element_proto !== proto) {
    descriptors = get_descriptors(proto);
    for (var key2 in descriptors) {
      if (
        descriptors[key2].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
        key2 !== "innerHTML" &&
        key2 !== "textContent" &&
        key2 !== "innerText"
      ) {
        setters.add(key2);
      }
    }
    proto = get_prototype_of(proto);
  }
  return setters;
}
function check_src_in_dev_hydration(element2, attribute, value) {
  if (!dev_fallback_default || current_renderer != null) return;
  if (attribute === "srcset" && srcset_url_equal(element2, value)) return;
  if (src_url_equal(get_attribute(element2, attribute) ?? "", value)) return;
  hydration_attribute_changed(
    attribute,
    element2.outerHTML.replace(element2.innerHTML, element2.innerHTML && "..."),
    String(value),
  );
}
function src_url_equal(element_src, url) {
  if (element_src === url || current_renderer != null) return true;
  return (
    new URL(element_src, document.baseURI).href ===
    new URL(url, document.baseURI).href
  );
}
function split_srcset(srcset) {
  return srcset.split(",").map((src) => src.trim().split(" ").filter(Boolean));
}
function srcset_url_equal(element2, srcset) {
  if (current_renderer != null) return true;
  var element_urls = split_srcset(element2.srcset);
  var urls = split_srcset(srcset);
  return (
    urls.length === element_urls.length &&
    urls.every(
      ([url, width], i) =>
        width === element_urls[i][1] && // We need to test both ways because Vite will create an a full URL with
        // `new URL(asset, import.meta.url).href` for the client when `base: './'`, and the
        // relative URLs inside srcset are not automatically resolved to absolute URLs by
        // browsers (in contrast to img.src). This means both SSR and DOM code could
        // contain relative or absolute URLs.
        (src_url_equal(element_urls[i][0], url) ||
          src_url_equal(url, element_urls[i][0])),
    )
  );
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/elements/bindings/this.js
function is_bound_this(bound_value, element_or_component) {
  return (
    bound_value === element_or_component ||
    bound_value?.[STATE_SYMBOL] === element_or_component
  );
}
function bind_this(
  element_or_component = mark_as_component(),
  update2,
  get_value,
  get_parts,
) {
  var component_effect =
    /** @type {ComponentContext} */
    component_context.r;
  var parent =
    /** @type {Effect} */
    active_effect;
  effect(() => {
    var old_parts;
    var parts;
    render_effect(() => {
      old_parts = parts;
      parts = get_parts?.() || [];
      untrack(() => {
        if (!is_bound_this(get_value(...parts), element_or_component)) {
          update2(element_or_component, ...parts);
          if (
            old_parts &&
            is_bound_this(get_value(...old_parts), element_or_component)
          ) {
            update2(null, ...old_parts);
          }
        }
      });
    });
    return () => {
      let p = parent;
      while (
        p !== component_effect &&
        p.parent !== null &&
        p.parent.f & DESTROYING
      ) {
        p = p.parent;
      }
      const teardown2 = () => {
        if (parts && is_bound_this(get_value(...parts), element_or_component)) {
          update2(null, ...parts);
        }
      };
      const original_teardown = p.teardown;
      p.teardown = () => {
        teardown2();
        original_teardown?.();
      };
    };
  });
  return element_or_component;
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/store/utils.js
function subscribe_to_store(store, run3, invalidate) {
  if (store == null) {
    run3(void 0);
    if (invalidate) invalidate(void 0);
    return noop;
  }
  const unsub = untrack(() =>
    store.subscribe(
      run3,
      // @ts-expect-error
      invalidate,
    ),
  );
  return unsub.unsubscribe ? () => unsub.unsubscribe() : unsub;
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/store/shared/index.js
var subscriber_queue = [];
function writable(value, start = noop) {
  let stop = null;
  const subscribers = /* @__PURE__ */ new Set();
  function set3(new_value) {
    if (safe_not_equal(value, new_value)) {
      value = new_value;
      if (stop) {
        const run_queue = !subscriber_queue.length;
        for (const subscriber of subscribers) {
          subscriber[1]();
          subscriber_queue.push(subscriber, value);
        }
        if (run_queue) {
          for (let i = 0; i < subscriber_queue.length; i += 2) {
            subscriber_queue[i][0](subscriber_queue[i + 1]);
          }
          subscriber_queue.length = 0;
        }
      }
    }
  }
  function update2(fn) {
    set3(
      fn(
        /** @type {T} */
        value,
      ),
    );
  }
  function subscribe(run3, invalidate = noop) {
    const subscriber = [run3, invalidate];
    subscribers.add(subscriber);
    if (subscribers.size === 1) {
      stop = start(set3, update2) || noop;
    }
    run3(
      /** @type {T} */
      value,
    );
    return () => {
      subscribers.delete(subscriber);
      if (subscribers.size === 0 && stop) {
        stop();
        stop = null;
      }
    };
  }
  return { set: set3, update: update2, subscribe };
}
function get2(store) {
  let value;
  subscribe_to_store(store, (_) => (value = _))();
  return value;
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/reactivity/store.js
var is_store_binding = false;
var IS_UNMOUNTED = /* @__PURE__ */ Symbol("unmounted");
function store_get(store, store_name, stores) {
  const entry = (stores[store_name] ??= {
    store: null,
    source: mutable_source(void 0),
    unsubscribe: noop,
  });
  if (dev_fallback_default) {
    entry.source.label = store_name;
  }
  if (entry.store !== store && !(IS_UNMOUNTED in stores)) {
    entry.unsubscribe();
    entry.store = store ?? null;
    if (store == null) {
      entry.source.v = void 0;
      entry.unsubscribe = noop;
    } else {
      var is_synchronous_callback = true;
      entry.unsubscribe = subscribe_to_store(store, (v) => {
        if (is_synchronous_callback) {
          entry.source.v = v;
        } else {
          set2(entry.source, v);
        }
      });
      is_synchronous_callback = false;
    }
  }
  if (store && IS_UNMOUNTED in stores) {
    return get2(store);
  }
  return get(entry.source);
}
function setup_stores() {
  const stores = {};
  function cleanup() {
    teardown(() => {
      for (var store_name in stores) {
        const ref = stores[store_name];
        ref.unsubscribe();
      }
      define_property(stores, IS_UNMOUNTED, {
        enumerable: false,
        value: true,
      });
    });
  }
  return [stores, cleanup];
}
function capture_store_binding(fn) {
  var previous_is_store_binding = is_store_binding;
  try {
    is_store_binding = false;
    return [fn(), is_store_binding];
  } finally {
    is_store_binding = previous_is_store_binding;
  }
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/reactivity/props.js
var rest_props_handler = {
  get(target, key2) {
    if (target.exclude.has(key2)) return;
    return target.props[key2];
  },
  set(target, key2) {
    if (dev_fallback_default) {
      props_rest_readonly(`${target.name}.${String(key2)}`);
    }
    return false;
  },
  getOwnPropertyDescriptor(target, key2) {
    if (target.exclude.has(key2)) return;
    if (key2 in target.props) {
      return {
        enumerable: true,
        configurable: true,
        value: target.props[key2],
      };
    }
  },
  has(target, key2) {
    if (target.exclude.has(key2)) return false;
    return key2 in target.props;
  },
  ownKeys(target) {
    return Reflect.ownKeys(target.props).filter(
      (key2) => !target.exclude.has(key2),
    );
  },
};
// @__NO_SIDE_EFFECTS__
function rest_props(props, exclude, name) {
  return new Proxy(
    dev_fallback_default ? { props, exclude, name } : { props, exclude },
    rest_props_handler,
  );
}
var spread_props_handler = {
  get(target, key2) {
    let i = target.props.length;
    while (i--) {
      let p = target.props[i];
      if (is_function(p)) p = p();
      if (typeof p === "object" && p !== null && key2 in p) return p[key2];
    }
  },
  set(target, key2, value) {
    let i = target.props.length;
    while (i--) {
      let p = target.props[i];
      if (is_function(p)) p = p();
      const desc = get_descriptor(p, key2);
      if (desc && desc.set) {
        desc.set(value);
        return true;
      }
    }
    return false;
  },
  getOwnPropertyDescriptor(target, key2) {
    let i = target.props.length;
    while (i--) {
      let p = target.props[i];
      if (is_function(p)) p = p();
      if (typeof p === "object" && p !== null && key2 in p) {
        const descriptor = get_descriptor(p, key2);
        if (descriptor && !descriptor.configurable) {
          descriptor.configurable = true;
        }
        return descriptor;
      }
    }
  },
  has(target, key2) {
    if (key2 === STATE_SYMBOL || key2 === LEGACY_PROPS) return false;
    for (let p of target.props) {
      if (is_function(p)) p = p();
      if (p != null && key2 in p) return true;
    }
    return false;
  },
  ownKeys(target) {
    const keys = [];
    for (let p of target.props) {
      if (is_function(p)) p = p();
      if (!p) continue;
      for (const key2 in p) {
        if (!keys.includes(key2)) keys.push(key2);
      }
      for (const key2 of Object.getOwnPropertySymbols(p)) {
        if (!keys.includes(key2)) keys.push(key2);
      }
    }
    return keys;
  },
};
function spread_props(...props) {
  return new Proxy({ props }, spread_props_handler);
}
function prop(props, key2, flags2, fallback2) {
  var runes = !legacy_mode_flag || (flags2 & PROPS_IS_RUNES) !== 0;
  var bindable = (flags2 & PROPS_IS_BINDABLE) !== 0;
  var lazy = (flags2 & PROPS_IS_LAZY_INITIAL) !== 0;
  var fallback_value =
    /** @type {V} */
    fallback2;
  var fallback_dirty = true;
  var fallback_signal =
    /** @type {Derived<V> | undefined} */
    void 0;
  var get_fallback = () => {
    if (lazy && runes) {
      fallback_signal ??= derived(
        /** @type {() => V} */
        fallback2,
      );
      return get(fallback_signal);
    }
    if (fallback_dirty) {
      fallback_dirty = false;
      fallback_value = lazy
        ? untrack(
            /** @type {() => V} */
            fallback2,
          )
        : /** @type {V} */
          fallback2;
    }
    return fallback_value;
  };
  let setter;
  if (bindable) {
    var is_entry_props = STATE_SYMBOL in props || LEGACY_PROPS in props;
    setter =
      get_descriptor(props, key2)?.set ??
      (is_entry_props && key2 in props ? (v) => (props[key2] = v) : void 0);
  }
  var initial_value;
  var is_store_sub = false;
  if (bindable) {
    [initial_value, is_store_sub] = capture_store_binding(
      () =>
        /** @type {V} */
        props[key2],
    );
  } else {
    initial_value = /** @type {V} */ props[key2];
  }
  if (initial_value === void 0 && fallback2 !== void 0) {
    initial_value = get_fallback();
    if (setter) {
      if (runes) props_invalid_value(key2);
      setter(initial_value);
    }
  }
  var getter;
  if (runes) {
    getter = () => {
      var value =
        /** @type {V} */
        props[key2];
      if (value === void 0) return get_fallback();
      fallback_dirty = true;
      return value;
    };
  } else {
    getter = () => {
      var value =
        /** @type {V} */
        props[key2];
      if (value !== void 0) {
        fallback_value = /** @type {V} */ void 0;
      }
      return value === void 0 ? fallback_value : value;
    };
  }
  if (runes && (flags2 & PROPS_IS_UPDATED) === 0) {
    return getter;
  }
  if (setter) {
    var legacy_parent = props.$$legacy;
    return (
      /** @type {() => V} */
      (
        function (value, mutation) {
          if (arguments.length > 0) {
            if (!runes || !mutation || legacy_parent || is_store_sub) {
              setter(mutation ? getter() : value);
            }
            return value;
          }
          return getter();
        }
      )
    );
  }
  var overridden = false;
  var d = ((flags2 & PROPS_IS_IMMUTABLE) !== 0 ? derived : derived_safe_equal)(
    () => {
      overridden = false;
      return getter();
    },
  );
  if (dev_fallback_default) {
    d.label = key2;
  }
  if (bindable) get(d);
  var parent_effect =
    /** @type {Effect} */
    active_effect;
  return (
    /** @type {() => V} */
    (
      function (value, mutation) {
        if (arguments.length > 0) {
          const new_value = mutation
            ? get(d)
            : runes && bindable
              ? proxy(value)
              : value;
          set2(d, new_value);
          overridden = true;
          if (fallback_value !== void 0) {
            fallback_value = new_value;
          }
          return value;
        }
        if (
          (is_destroying_effect && overridden) ||
          (parent_effect.f & DESTROYED) !== 0
        ) {
          return d.v;
        }
        return get(d);
      }
    )
  );
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/legacy/legacy-client.js
function createClassComponent(options) {
  return new Svelte4Component(options);
}
var Svelte4Component = class {
  /** @type {any} */
  #events;
  /** @type {Record<string, any>} */
  #instance;
  /**
   * @param {ComponentConstructorOptions & {
   *  component: any;
   * }} options
   */
  constructor(options) {
    var sources = /* @__PURE__ */ new Map();
    var add_source = (key2, value) => {
      var s = mutable_source(value, false, false);
      sources.set(key2, s);
      return s;
    };
    const props = new Proxy(
      { ...(options.props || {}), $$events: {} },
      {
        get(target, prop2) {
          return get(
            sources.get(prop2) ?? add_source(prop2, Reflect.get(target, prop2)),
          );
        },
        has(target, prop2) {
          if (prop2 === LEGACY_PROPS) return true;
          get(
            sources.get(prop2) ?? add_source(prop2, Reflect.get(target, prop2)),
          );
          return Reflect.has(target, prop2);
        },
        set(target, prop2, value) {
          set2(sources.get(prop2) ?? add_source(prop2, value), value);
          return Reflect.set(target, prop2, value);
        },
      },
    );
    const render_options = {
      target: options.target,
      anchor: options.anchor,
      props,
      context: options.context,
      intro: options.intro ?? false,
      recover: options.recover,
      transformError: options.transformError,
    };
    this.#instance = options.hydrate
      ? hydrate(options.component, render_options)
      : mount(options.component, render_options);
    if (
      !async_mode_flag &&
      (!options?.props?.$$host || options.sync === false)
    ) {
      flushSync();
    }
    this.#events = props.$$events;
    for (const key2 of Object.keys(this.#instance)) {
      if (key2 === "$set" || key2 === "$destroy" || key2 === "$on") continue;
      define_property(this, key2, {
        get() {
          return this.#instance[key2];
        },
        /** @param {any} value */
        set(value) {
          this.#instance[key2] = value;
        },
        enumerable: true,
      });
    }
    this.#instance.$set =
      /** @param {Record<string, any>} next */
      (next2) => {
        Object.assign(props, next2);
      };
    this.#instance.$destroy = () => {
      unmount(this.#instance);
    };
  }
  /** @param {Record<string, any>} props */
  $set(props) {
    this.#instance.$set(props);
  }
  /**
   * @param {string} event
   * @param {(...args: any[]) => any} callback
   * @returns {any}
   */
  $on(event2, callback) {
    this.#events[event2] = this.#events[event2] || [];
    const cb = (...args) => callback.call(this, ...args);
    this.#events[event2].push(cb);
    return () => {
      this.#events[event2] = this.#events[event2].filter(
        /** @param {any} fn */
        (fn) => fn !== cb,
      );
    };
  }
  $destroy() {
    this.#instance.$destroy();
  }
};

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/client/dom/elements/custom-element.js
var SvelteElement;
if (typeof HTMLElement === "function") {
  SvelteElement = class extends HTMLElement {
    /** The Svelte component constructor */
    $$ctor;
    /** Slots */
    $$s;
    /** @type {any} The Svelte component instance */
    $$c;
    /** Whether or not the custom element is connected */
    $$cn = false;
    /** @type {Record<string, any>} Component props data */
    $$d = {};
    /** `true` if currently in the process of reflecting component props back to attributes */
    $$r = false;
    /** @type {Record<string, CustomElementPropDefinition>} Props definition (name, reflected, type etc) */
    $$p_d = {};
    /** @type {Record<string, EventListenerOrEventListenerObject[]>} Event listeners */
    $$l = {};
    /** @type {Map<EventListenerOrEventListenerObject, Function>} Event listener unsubscribe functions */
    $$l_u = /* @__PURE__ */ new Map();
    /** @type {any} The managed render effect for reflecting attributes */
    $$me;
    /** @type {ShadowRoot | null} The ShadowRoot of the custom element */
    $$shadowRoot = null;
    /**
     * @param {*} $$componentCtor
     * @param {*} $$slots
     * @param {ShadowRootInit | undefined} shadow_root_init
     */
    constructor($$componentCtor, $$slots, shadow_root_init) {
      super();
      this.$$ctor = $$componentCtor;
      this.$$s = $$slots;
      if (shadow_root_init) {
        this.$$shadowRoot = this.attachShadow(shadow_root_init);
      }
    }
    /**
     * @param {string} type
     * @param {EventListenerOrEventListenerObject} listener
     * @param {boolean | AddEventListenerOptions} [options]
     */
    addEventListener(type, listener, options) {
      this.$$l[type] = this.$$l[type] || [];
      this.$$l[type].push(listener);
      if (this.$$c) {
        const unsub = this.$$c.$on(type, listener);
        this.$$l_u.set(listener, unsub);
      }
      super.addEventListener(type, listener, options);
    }
    /**
     * @param {string} type
     * @param {EventListenerOrEventListenerObject} listener
     * @param {boolean | AddEventListenerOptions} [options]
     */
    removeEventListener(type, listener, options) {
      super.removeEventListener(type, listener, options);
      if (this.$$c) {
        const unsub = this.$$l_u.get(listener);
        if (unsub) {
          unsub();
          this.$$l_u.delete(listener);
        }
      }
    }
    async connectedCallback() {
      this.$$cn = true;
      if (!this.$$c) {
        let create_slot = function (name) {
          return (anchor) => {
            const slot2 = create_element("slot");
            if (name !== "default") slot2.name = name;
            append(anchor, slot2);
          };
        };
        await Promise.resolve();
        if (!this.$$cn || this.$$c) {
          return;
        }
        const $$slots = {};
        const existing_slots = get_custom_elements_slots(this);
        for (const name of this.$$s) {
          if (name in existing_slots) {
            if (name === "default" && !this.$$d.children) {
              this.$$d.children = create_slot(name);
              $$slots.default = true;
            } else {
              $$slots[name] = create_slot(name);
            }
          }
        }
        for (const attribute of this.attributes) {
          const name = this.$$g_p(attribute.name);
          if (!(name in this.$$d)) {
            this.$$d[name] = get_custom_element_value(
              name,
              attribute.value,
              this.$$p_d,
              "toProp",
            );
          }
        }
        for (const key2 in this.$$p_d) {
          if (!(key2 in this.$$d) && this[key2] !== void 0) {
            this.$$d[key2] = this[key2];
            delete this[key2];
          }
        }
        this.$$c = createClassComponent({
          component: this.$$ctor,
          target: this.$$shadowRoot || this,
          props: {
            ...this.$$d,
            $$slots,
            $$host: this,
          },
        });
        this.$$me = effect_root(() => {
          render_effect(() => {
            this.$$r = true;
            for (const key2 of object_keys(this.$$c)) {
              if (!this.$$p_d[key2]?.reflect) continue;
              this.$$d[key2] = this.$$c[key2];
              const attribute_value = get_custom_element_value(
                key2,
                this.$$d[key2],
                this.$$p_d,
                "toAttribute",
              );
              if (attribute_value == null) {
                this.removeAttribute(this.$$p_d[key2].attribute || key2);
              } else {
                this.setAttribute(
                  this.$$p_d[key2].attribute || key2,
                  attribute_value,
                );
              }
            }
            this.$$r = false;
          });
        });
        for (const type in this.$$l) {
          for (const listener of this.$$l[type]) {
            const unsub = this.$$c.$on(type, listener);
            this.$$l_u.set(listener, unsub);
          }
        }
        this.$$l = {};
      }
    }
    // We don't need this when working within Svelte code, but for compatibility of people using this outside of Svelte
    // and setting attributes through setAttribute etc, this is helpful
    /**
     * @param {string} attr
     * @param {string} _oldValue
     * @param {string} newValue
     */
    attributeChangedCallback(attr2, _oldValue, newValue) {
      if (this.$$r) return;
      attr2 = this.$$g_p(attr2);
      this.$$d[attr2] = get_custom_element_value(
        attr2,
        newValue,
        this.$$p_d,
        "toProp",
      );
      this.$$c?.$set({ [attr2]: this.$$d[attr2] });
    }
    disconnectedCallback() {
      this.$$cn = false;
      Promise.resolve().then(() => {
        if (!this.$$cn && this.$$c) {
          this.$$c.$destroy();
          this.$$me();
          this.$$c = void 0;
        }
      });
    }
    /**
     * @param {string} attribute_name
     */
    $$g_p(attribute_name) {
      return (
        object_keys(this.$$p_d).find(
          (key2) =>
            this.$$p_d[key2].attribute === attribute_name ||
            (!this.$$p_d[key2].attribute &&
              key2.toLowerCase() === attribute_name),
        ) || attribute_name
      );
    }
  };
}
function get_custom_element_value(prop2, value, props_definition, transform) {
  const type = props_definition[prop2]?.type;
  value =
    type === "Boolean" && typeof value !== "boolean" ? value != null : value;
  if (!transform || !props_definition[prop2]) {
    return value;
  } else if (transform === "toAttribute") {
    switch (type) {
      case "Object":
      case "Array":
        return value == null ? null : JSON.stringify(value);
      case "Boolean":
        return value ? "" : null;
      case "Number":
        return value == null ? null : value;
      default:
        return value;
    }
  } else {
    switch (type) {
      case "Object":
      case "Array":
        return value && JSON.parse(value);
      case "Boolean":
        return value;
      // conversion already handled above
      case "Number":
        return value != null ? +value : value;
      default:
        return value;
    }
  }
}
function get_custom_elements_slots(element2) {
  const result = {};
  element2.childNodes.forEach((node) => {
    result[
      /** @type {Element} node */
      node.slot || "default"
    ] = true;
  });
  return result;
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/index-client.js
if (dev_fallback_default) {
  let throw_rune_error = function (rune) {
    if (!(rune in globalThis)) {
      let value;
      Object.defineProperty(globalThis, rune, {
        configurable: true,
        // eslint-disable-next-line getter-return
        get: () => {
          if (value !== void 0) {
            return value;
          }
          rune_outside_svelte(rune);
        },
        set: (v) => {
          value = v;
        },
      });
    }
  };
  throw_rune_error("$state");
  throw_rune_error("$effect");
  throw_rune_error("$derived");
  throw_rune_error("$inspect");
  throw_rune_error("$props");
  throw_rune_error("$bindable");
}
function onMount(fn) {
  if (component_context === null) {
    lifecycle_outside_component("onMount");
  }
  if (legacy_mode_flag && component_context.l !== null) {
    init_update_callbacks(component_context).m.push(fn);
  } else {
    user_effect(() => {
      const cleanup = untrack(fn);
      if (typeof cleanup === "function")
        return (
          /** @type {() => void} */
          cleanup
        );
    });
  }
}
function init_update_callbacks(context) {
  var l =
    /** @type {ComponentContextLegacy} */
    context.l;
  return (l.u ??= { a: [], b: [], m: [] });
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/init-operations.js
init_operations();

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/version.js
var PUBLIC_VERSION = "5";

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/internal/disclose-version.js
if (typeof window !== "undefined") {
  ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(
    PUBLIC_VERSION,
  );
}

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/reactivity/set.js
var read_methods = ["forEach", "isDisjointFrom", "isSubsetOf", "isSupersetOf"];
var set_like_methods = [
  "difference",
  "intersection",
  "symmetricDifference",
  "union",
];
var inited = false;
var SvelteSet = class _SvelteSet extends Set {
  /** @type {Map<T, Source<boolean>>} */
  #sources = /* @__PURE__ */ new Map();
  #version = state(0);
  #size = state(0);
  #update_version = update_version || -1;
  /**
   * @param {Iterable<T> | null | undefined} [value]
   */
  constructor(value) {
    super();
    if (dev_fallback_default) {
      value = new Set(value);
      tag(this.#version, "SvelteSet version");
      tag(this.#size, "SvelteSet.size");
    }
    if (value) {
      for (var element2 of value) {
        super.add(element2);
      }
      this.#size.v = super.size;
    }
    if (!inited) this.#init();
  }
  /**
   * If the source is being created inside the same reaction as the SvelteSet instance,
   * we use `state` so that it will not be a dependency of the reaction. Otherwise we
   * use `source` so it will be.
   *
   * @template T
   * @param {T} value
   * @returns {Source<T>}
   */
  #source(value) {
    return update_version === this.#update_version
      ? state(value)
      : source(value);
  }
  // We init as part of the first instance so that we can treeshake this class
  #init() {
    inited = true;
    var proto = _SvelteSet.prototype;
    var set_proto = Set.prototype;
    for (const method of read_methods) {
      proto[method] = function (...v) {
        get(this.#version);
        return set_proto[method].apply(this, v);
      };
    }
    for (const method of set_like_methods) {
      proto[method] = function (...v) {
        get(this.#version);
        var set3 =
          /** @type {Set<T>} */
          set_proto[method].apply(this, v);
        return new _SvelteSet(set3);
      };
    }
  }
  /** @param {T} value */
  has(value) {
    var has = super.has(value);
    var sources = this.#sources;
    var s = sources.get(value);
    if (s === void 0) {
      if (!has) {
        get(this.#version);
        return false;
      }
      s = this.#source(true);
      if (dev_fallback_default) {
        tag(s, `SvelteSet has(${label(value)})`);
      }
      sources.set(value, s);
    }
    get(s);
    return has;
  }
  /** @param {T} value */
  add(value) {
    check_mutation(this.#version);
    if (!super.has(value)) {
      super.add(value);
      unchecked_set(this.#size, super.size);
      unchecked_increment(this.#version);
    }
    return this;
  }
  /** @param {T} value */
  delete(value) {
    var sources = this.#sources;
    var s = sources.get(value);
    check_mutation(this.#version);
    var deleted = super.delete(value);
    if (s !== void 0) {
      sources.delete(value);
      unchecked_set(s, false);
    }
    if (deleted) {
      unchecked_set(this.#size, super.size);
      unchecked_increment(this.#version);
    }
    return deleted;
  }
  clear() {
    check_mutation(this.#version);
    if (super.size === 0) {
      return;
    }
    super.clear();
    var sources = this.#sources;
    for (var s of sources.values()) {
      unchecked_set(s, false);
    }
    sources.clear();
    unchecked_set(this.#size, 0);
    unchecked_increment(this.#version);
  }
  keys() {
    return this.values();
  }
  values() {
    get(this.#version);
    return super.values();
  }
  entries() {
    get(this.#version);
    return super.entries();
  }
  [Symbol.iterator]() {
    return this.keys();
  }
  get size() {
    return get(this.#size);
  }
};

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/reactivity/url-search-params.js
var REPLACE = /* @__PURE__ */ Symbol("replace");
var SvelteURLSearchParams = class extends URLSearchParams {
  #version = dev_fallback_default
    ? tag(state(0), "SvelteURLSearchParams version")
    : state(0);
  #url = get_current_url();
  #updating = false;
  #update_url() {
    if (!this.#url || this.#updating) return;
    this.#updating = true;
    const search = super.toString();
    this.#url.search = search && `?${search}`;
    this.#updating = false;
  }
  /**
   * @param {URLSearchParams} params
   * @internal
   */
  [REPLACE](params) {
    if (this.#updating) return;
    if (params.toString() === super.toString()) return;
    check_mutation(this.#version);
    this.#updating = true;
    for (const key2 of [...super.keys()]) {
      super.delete(key2);
    }
    for (const [key2, value] of params) {
      super.append(key2, value);
    }
    unchecked_increment(this.#version);
    this.#updating = false;
  }
  /**
   * @param {string} name
   * @param {string} value
   * @returns {void}
   */
  append(name, value) {
    check_mutation(this.#version);
    super.append(name, value);
    this.#update_url();
    unchecked_increment(this.#version);
  }
  /**
   * @param {string} name
   * @param {string=} value
   * @returns {void}
   */
  delete(name, value) {
    check_mutation(this.#version);
    var has_value = super.has(name, value);
    super.delete(name, value);
    if (has_value) {
      this.#update_url();
      unchecked_increment(this.#version);
    }
  }
  /**
   * @param {string} name
   * @returns {string|null}
   */
  get(name) {
    get(this.#version);
    return super.get(name);
  }
  /**
   * @param {string} name
   * @returns {string[]}
   */
  getAll(name) {
    get(this.#version);
    return super.getAll(name);
  }
  /**
   * @param {string} name
   * @param {string=} value
   * @returns {boolean}
   */
  has(name, value) {
    get(this.#version);
    return super.has(name, value);
  }
  keys() {
    get(this.#version);
    return super.keys();
  }
  /**
   * @param {(value: string, key: string, parent: URLSearchParams) => void} callback
   * @param {any} [this_arg]
   * @returns {void}
   */
  forEach(callback, this_arg) {
    get(this.#version);
    super.forEach(callback, this_arg);
  }
  /**
   * @param {string} name
   * @param {string} value
   * @returns {void}
   */
  set(name, value) {
    check_mutation(this.#version);
    var previous = super.getAll(name);
    super.set(name, value);
    var current = super.getAll(name);
    if (
      previous.length !== current.length ||
      previous.some((value2, i) => value2 !== current[i])
    ) {
      this.#update_url();
      unchecked_increment(this.#version);
    }
  }
  sort() {
    check_mutation(this.#version);
    super.sort();
    this.#update_url();
    unchecked_increment(this.#version);
  }
  toString() {
    get(this.#version);
    return super.toString();
  }
  values() {
    get(this.#version);
    return super.values();
  }
  entries() {
    get(this.#version);
    return super.entries();
  }
  [Symbol.iterator]() {
    return this.entries();
  }
  get size() {
    get(this.#version);
    return super.size;
  }
};

// node_modules/.pnpm/svelte@5.60.2_@typescript-eslint+types@8.74.0/node_modules/svelte/src/reactivity/url.js
var current_url = null;
function get_current_url() {
  return current_url;
}

// custom_components/occupied/frontend/src/lib/panel-state.ts
function hasProgram(panel) {
  return !!panel.draft && !!panel.saved && !!panel.document;
}

// custom_components/occupied/frontend/src/lib/utils/remote.ts
function remoteActivities(catalog, entities) {
  if (entities.length === 0 || !catalog) {
    return [];
  }
  const lists = entities.map(
    (id) =>
      catalog.entities.find((entity) => entity.entity_id === id)
        ?.activity_list || [],
  );
  return [...new Set(lists[0])]
    .filter((name) =>
      lists.every((list) =>
        list.some((item) => item.toLowerCase() === name.toLowerCase()),
      ),
    )
    .sort((a, b) => a.localeCompare(b));
}
function remoteErrors(form) {
  if (form.kind !== "remote") {
    return {};
  }
  const errors = {};
  if (form.entities.some((entity) => !entity.startsWith("remote."))) {
    errors.entities = "remote_entities_error";
  }
  if (!["remote.turn_on", "remote.turn_off"].includes(form.service)) {
    errors.service = "remote_command_error";
  }
  return errors;
}

// custom_components/occupied/frontend/src/lib/utils/cover.ts
var coverActions = [
  ["cover.open_cover", "open_cover"],
  ["cover.close_cover", "close_cover"],
  ["cover.stop_cover", "stop_cover"],
  ["cover.set_cover_position", "set_cover_position"],
  ["cover.open_cover_tilt", "open_tilt"],
  ["cover.close_cover_tilt", "close_tilt"],
  ["cover.stop_cover_tilt", "stop_tilt"],
  ["cover.set_cover_tilt_position", "set_tilt_position"],
];
function coverField(action2) {
  if (action2 === "cover.set_cover_position") {
    return "position";
  }
  if (action2 === "cover.set_cover_tilt_position") {
    return "tilt_position";
  }
  return;
}
function isCoverAction(action2) {
  const field = coverField(action2.action || "");
  return (
    coverActions.some(([service]) => service === action2.action) &&
    Object.keys(action2.data || {}).every((key2) => key2 === field) &&
    (!field || validCoverPosition(action2.data?.[field]))
  );
}
function validCoverPosition(value) {
  return (
    isNumber(value) && Number.isSafeInteger(value) && value >= 0 && value <= 100
  );
}
function coverTarget(action2, previous = {}) {
  if (!isCoverAction(action2)) {
    return {};
  }
  const next2 = { ...previous };
  const tilt =
    action2.action?.endsWith("_tilt") ||
    action2.action === "cover.set_cover_tilt_position";
  const field = tilt ? "tilt_position" : "position";
  if (action2.action?.includes(".stop_")) {
    delete next2[field];
  } else if (action2.action?.includes(".open_")) {
    next2[field] = 100;
  } else if (action2.action?.includes(".close_")) {
    next2[field] = 0;
  } else {
    const value = action2.data?.[field];
    if (validCoverPosition(value)) {
      next2[field] = value;
    } else {
      delete next2[field];
    }
  }
  return next2;
}

// custom_components/occupied/frontend/src/lib/utils/entity-settings.ts
function emptyEntitySettings() {
  return { brightness: "", transition: "" };
}
function canSetBrightness(entity, action2) {
  return action2 === "turn_on" && entity.startsWith("light.");
}
function brightnessPercentage(raw) {
  return String(Math.round((raw * 1e3) / 255) / 10);
}
function editableEntityMapping(source2) {
  if (
    source2?.action !== "set_state" ||
    source2.actions ||
    !source2.entities ||
    Array.isArray(source2.entities) ||
    Object.keys(source2.data || {}).length > 0
  ) {
    return;
  }
  const entries = Object.entries(source2.entities);
  const state2 = entries[0]?.[1].state;
  if (
    !["on", "off"].includes(String(state2)) ||
    entries.some(([entity, settings]) => {
      if (!/^(light|switch)\./.test(entity) || settings.state !== state2) {
        return true;
      }
      const allowed = ["state"];
      if (entity.startsWith("light.")) {
        allowed.push("transition");
        if (state2 === "on") {
          allowed.push("brightness", "rgb_color", "color_temp_kelvin");
        }
      }
      return (
        Object.keys(settings).some((key2) => !allowed.includes(key2)) ||
        (settings.brightness !== void 0 &&
          (!isNumber(settings.brightness) ||
            !Number.isSafeInteger(settings.brightness) ||
            settings.brightness < 1 ||
            settings.brightness > 255)) ||
        (settings.transition !== void 0 &&
          (!isNumber(settings.transition) ||
            !Number.isFinite(settings.transition) ||
            settings.transition < 0 ||
            settings.transition > 604800)) ||
        (settings.rgb_color !== void 0 && !validRgbColor(settings.rgb_color)) ||
        (settings.color_temp_kelvin !== void 0 &&
          !validColorTemp(settings.color_temp_kelvin)) ||
        (settings.rgb_color !== void 0 && settings.color_temp_kelvin !== void 0)
      );
    })
  ) {
    return;
  }
  const entitySettings = {};
  for (const [entity, settings] of entries) {
    if (
      settings.brightness === void 0 &&
      settings.transition === void 0 &&
      settings.rgb_color === void 0 &&
      settings.color_temp_kelvin === void 0
    ) {
      continue;
    }
    entitySettings[entity] = {
      brightness:
        settings.brightness === void 0
          ? ""
          : brightnessPercentage(settings.brightness),
      ...(settings.brightness !== void 0 && {
        rawBrightness: settings.brightness,
      }),
      transition: String(settings.transition ?? ""),
      ...(settings.rgb_color !== void 0 && {
        rgbColor: [
          .../* SAFETY: The preceding validation establishes a finite numeric value before constructing the entity setting. */
          settings.rgb_color,
        ],
      }),
      ...(settings.color_temp_kelvin !== void 0 && {
        colorTemp: String(settings.color_temp_kelvin),
      }),
    };
  }
  return { action: state2 === "off" ? "turn_off" : "turn_on", entitySettings };
}
function setActionEntities(form, entities) {
  form.entities = [...new Set(entities)];
  if (!form.entitySettings) {
    return;
  }
  form.entitySettings = Object.fromEntries(
    Object.entries(form.entitySettings).filter(([entity]) =>
      form.entities.includes(entity),
    ),
  );
  if (Object.keys(form.entitySettings).length === 0) {
    delete form.entitySettings;
  }
}
function resetEntitySettings(form, entity) {
  const next2 = { ...form.entitySettings };
  delete next2[entity];
  if (Object.keys(next2).length > 0) {
    form.entitySettings = next2;
  } else {
    delete form.entitySettings;
  }
}
function updateEntitySetting(form, entity, key2, value) {
  const settings = {
    ...(form.entitySettings?.[entity] || emptyEntitySettings()),
    [key2]: value,
  };
  if (key2 === "brightness") {
    delete settings.rawBrightness;
  }
  if (key2 === "colorTemp" && value.trim()) {
    delete settings.rgbColor;
  }
  if (key2 === "colorTemp" && !value.trim()) {
    delete settings.colorTemp;
  }
  saveEntitySettings(form, entity, settings);
}
function updateEntityColor(form, entity, value) {
  const settings = {
    ...(form.entitySettings?.[entity] || emptyEntitySettings()),
  };
  if (value) {
    settings.rgbColor = [...value];
    delete settings.colorTemp;
  } else {
    delete settings.rgbColor;
  }
  saveEntitySettings(form, entity, settings);
}
function saveEntitySettings(form, entity, settings) {
  if (
    !settings.brightness.trim() &&
    !settings.transition.trim() &&
    !settings.rgbColor &&
    !settings.colorTemp?.trim()
  ) {
    resetEntitySettings(form, entity);
    return;
  }
  form.entitySettings = { ...form.entitySettings, [entity]: settings };
}
function validRgbColor(value) {
  return (
    Array.isArray(value) &&
    value.length === 3 &&
    value.every(
      (channel) =>
        Number.isSafeInteger(channel) && channel >= 0 && channel <= 255,
    )
  );
}
function validColorTemp(value) {
  return (
    isNumber(value) && Number.isSafeInteger(value) && value >= 1 && value <= 1e5
  );
}
function entitySettingsErrors(form) {
  const errors = {};
  for (const entity of form.entities) {
    const settings = form.entitySettings?.[entity];
    if (!settings) {
      continue;
    }
    if (
      form.action === "turn_on" &&
      settings.brightness.trim() &&
      (!entity.startsWith("light.") ||
        !Number.isFinite(Number(settings.brightness)) ||
        Number(settings.brightness) <= 0 ||
        Number(settings.brightness) > 100)
    ) {
      errors[`entitySettings.${entity}.brightness`] = "entity_brightness_error";
    }
    if (form.action === "turn_on") {
      if (
        settings.rgbColor &&
        (!entity.startsWith("light.") || !validRgbColor(settings.rgbColor))
      ) {
        errors[`entitySettings.${entity}.rgbColor`] = "entity_color_error";
      }
      if (
        settings.colorTemp?.trim() &&
        (!entity.startsWith("light.") ||
          !validColorTemp(Number(settings.colorTemp)) ||
          settings.rgbColor)
      ) {
        errors[`entitySettings.${entity}.colorTemp`] =
          "entity_color_temp_error";
      }
    }
    if (
      settings.transition.trim() &&
      (!entity.startsWith("light.") ||
        !Number.isFinite(Number(settings.transition)) ||
        Number(settings.transition) < 0 ||
        Number(settings.transition) > 604800)
    ) {
      errors[`entitySettings.${entity}.transition`] = "entity_transition_error";
    }
  }
  return errors;
}
function entitySettingsData(form, entity) {
  const settings = form.entitySettings?.[entity];
  const data = {};
  if (!entity.startsWith("light.") || !settings) {
    return data;
  }
  if (form.action === "turn_on" && settings.brightness.trim()) {
    data.brightness =
      settings.rawBrightness ??
      Math.max(1, Math.round((Number(settings.brightness) * 255) / 100));
  }
  if (form.action === "turn_on") {
    if (settings.rgbColor) {
      data.rgb_color = [...settings.rgbColor];
    }
    if (settings.colorTemp?.trim()) {
      data.color_temp_kelvin = Number(settings.colorTemp);
    }
  }
  if (settings.transition.trim()) {
    data.transition = Number(settings.transition);
  }
  return data;
}

// custom_components/occupied/frontend/src/lib/utils/custom-action.ts
function actionTargets(source2) {
  if (!source2) {
    return [];
  }
  if (source2.actions) {
    return [
      ...new Set(source2.actions.flatMap((action2) => actionTargets(action2))),
    ];
  }
  return Array.isArray(source2.entities)
    ? source2.entities
    : Object.keys(source2.entities || {});
}
function actionTargetSummary(source2, catalog) {
  const targets = actionTargets(source2);
  const first = catalog ? entityName(catalog, targets[0]) : targets[0];
  const remaining = targets.length > 1 ? ` +${targets.length - 1}` : "";
  return `${first}${remaining}`;
}
function actionYaml(value, level = 0) {
  const pad = "  ".repeat(level);
  if (Array.isArray(value)) {
    if (value.length === 0) {
      return "[]";
    }
    return value
      .map((item) => {
        const lines = actionYaml(item, level + 1).split("\n");
        return `${pad}- ${lines[0].trimStart()}${lines.length > 1 ? "\n" + lines.slice(1).join("\n") : ""}`;
      })
      .join("\n");
  }
  if (value !== null && isObject(value)) {
    return Object.entries(value)
      .map(([key2, item]) => {
        const scalar =
          item === null ||
          !isObject(item) ||
          (!Array.isArray(item) && Object.keys(item).length === 0) ||
          (Array.isArray(item) && item.length === 0);
        const name =
          /^[a-z_][a-z0-9_.]*$/.test(key2) &&
          ![
            "on",
            "off",
            "yes",
            "no",
            "y",
            "n",
            "true",
            "false",
            "null",
          ].includes(key2)
            ? key2
            : JSON.stringify(key2);
        return scalar
          ? `${pad}${name}: ${JSON.stringify(item)}`
          : `${pad}${name}:
${actionYaml(item, level + 1)}`;
      })
      .join("\n");
  }
  return JSON.stringify(value);
}
function mappedControl(form) {
  return {
    action: "set_state",
    ...(form.stagger && { stagger: { ...form.stagger } }),
    entities: Object.fromEntries(
      form.entities.map((entity) => [
        entity,
        {
          state: form.action === "turn_off" ? "off" : "on",
          ...entitySettingsData(form, entity),
        },
      ]),
    ),
  };
}
function simpleMapping(source2) {
  if (source2.action !== "set_state" || Array.isArray(source2.entities)) {
    return source2;
  }
  return editableEntityMapping(source2) ? source2 : void 0;
}
async function prepareCustomAction(panel, form) {
  if (form.kind !== "custom") {
    return true;
  }
  const text2 = form.customYaml || "";
  const version = panel.version;
  const editor = panel.activeEditor;
  const result = await panel.ws("action_yaml", { yaml: text2 });
  if (
    form.customYaml !== text2 ||
    panel.version !== version ||
    panel.activeEditor !== editor
  ) {
    throw new Error("submit_newer_edits_hint");
  }
  if (!result.valid) {
    throw new Error(
      result.issues
        .map(
          (issue) =>
            `${issue.line ? `${panel.t("issue_line").replace("{line}", () => String(issue.line))}: ` : ""}${issue.path || ""}: ${issue.message}`,
        )
        .join("\n"),
    );
  }
  form.customActions = result.actions;
  form.customAccepted = text2;
  return true;
}
var customExample = actionYaml({
  action: "set_state",
  entities: { "light.example": { state: "on", brightness: 128 } },
});

// custom_components/occupied/frontend/src/lib/utils/stagger.ts
function staggerPeriodError(settings) {
  const seconds = durationSeconds(settings.period ?? "2m");
  return Number.isFinite(seconds) && seconds >= 1 && seconds <= 1800
    ? void 0
    : "stagger_period_error";
}
function customStaggerAction(form) {
  if (
    form.customAccepted !== form.customYaml ||
    form.customActions?.length !== 1
  ) {
    return;
  }
  const action2 = form.customActions[0];
  if (
    actionTargets(action2).some((entity) => !/^(light|switch)\./.test(entity))
  ) {
    return;
  }
  if (action2.action === "set_state" && !Array.isArray(action2.entities)) {
    return Object.values(action2.entities || {}).every((settings) =>
      ["on", "off"].includes(String(settings.state)),
    )
      ? action2
      : void 0;
  }
  return /^(?:(?:light|switch)\.)?turn_(on|off)$/.test(action2.action || "")
    ? action2
    : void 0;
}
function supportsStagger(form) {
  return (
    form.kind === "entities" ||
    (form.kind === "service" &&
      /^(light|switch)\.turn_(on|off)$/.test(form.service)) ||
    (form.kind === "custom" && !!customStaggerAction(form))
  );
}
function staggerSettings(form) {
  const current =
    form.kind === "custom" ? customStaggerAction(form)?.stagger : form.stagger;
  return {
    enabled: current?.enabled ?? false,
    period: current?.period ?? "2m",
  };
}
function applyStagger(form, settings) {
  const source2 = form.kind === "custom" ? customStaggerAction(form) : form;
  if (!source2) {
    return;
  }
  if (
    (source2.stagger?.enabled ?? false) === (settings.enabled ?? false) &&
    (source2.stagger?.period ?? "2m") === (settings.period ?? "2m")
  ) {
    return;
  }
  source2.stagger = { ...settings };
  if (form.kind !== "custom") {
    return;
  }
  form.customYaml = actionYaml(source2);
  form.customAccepted = form.customYaml;
}

// custom_components/occupied/frontend/src/lib/models/step-model.ts
var sorted = (values) => [...new Set(values)].sort();
var actionLabels = {
  turn_on: "turn_on",
  turn_off: "turn_off",
  "scene.turn_on": "activate_scene",
  ...Object.fromEntries(coverActions),
};
function serviceData(text2) {
  const data = JSON.parse(text2);
  if (!isJsonObject(data)) {
    throw new TypeError("Expected service data to be a JSON object");
  }
  return data;
}
function stepDisplayName(step, catalog, t) {
  const action2 = editableEntityMapping(step)?.action || step.action || "";
  const label2 =
    step.actions || action2 === "set_state"
      ? "custom_yaml"
      : lookup(actionLabels, action2) || action2;
  return `${actionTargetSummary(step, catalog)} \xB7 ${t(label2)}`;
}
function stepEntries(program, catalog, t = translator()) {
  return Object.entries(program.steps || {}).map(([id, step]) => ({
    ...step,
    id,
    path: ["steps", id],
    days: [...(step.days || days)],
    name: step.name || stepDisplayName(step, catalog, t),
  }));
}
var solarEvents = ["midnight", "dawn", "sunrise", "noon", "sunset", "dusk"];
function timeSourceChoices(
  program,
  id,
  catalog = {},
  t = translator(),
  randomId,
) {
  const allowed = new Set(parentSteps(program, id).map((step) => step.id));
  return [
    ...stepEntries(
      program,
      catalog.entities ? { entities: catalog.entities } : void 0,
      t,
    )
      .filter((step) => allowed.has(step.id))
      .map((step) => ({
        value: `step:${step.id}`,
        name: step.name,
        group: t("steps"),
      })),
    ...(randomId
      ? parentRandomEvents(program, randomId).map((event2) => {
          const first = actionTargets(event2.on)[0];
          const name =
            event2.name ||
            (catalog.entities
              ? entityName({ entities: catalog.entities }, first)
              : first);
          return {
            value: `random:${event2.id}`,
            name: `${t("end_of")} ${name}`,
            group: t("random_events"),
          };
        })
      : []),
    ...(catalog.time_sources?.map((source2) => {
      const solarLabels = {
        sunrise: "sunrise_label",
        sunset: "sunset_label",
        dawn: "dawn_label",
        dusk: "dusk_label",
        noon: "solar_noon",
        midnight: "solar_midnight",
      };
      const groupKey = [
        "solar_events",
        "calendars",
        "home_assistant_times",
      ].find((key2) => en[key2] === source2.group);
      return {
        ...source2,
        name: source2.value.startsWith("sun:")
          ? t(lookup(solarLabels, source2.value.slice(4)) || source2.name)
          : source2.name,
        group: groupKey ? t(groupKey) : source2.group,
      };
    }) ||
      solarEvents.map((event2) => ({
        value: `sun:${event2}`,
        name: t(event2),
        group: t("solar_events"),
      }))),
  ];
}
function stepEditor(program, { entry, parent } = {}) {
  const source2 = entry || parent;
  const form = {
    ...actionForm(source2),
    name: entry ? program.steps?.[entry.id]?.name || "" : "",
    enabled: entry?.enabled !== false,
    days: [...(source2?.days || days)],
    timing: timingForm(entry?.timing),
  };
  if (parent) {
    Object.assign(form.timing, {
      mode: "relative",
      anchor: `step:${parent.id}`,
      startOffset: "30m",
    });
  }
  return {
    id: entry?.id || identifier(program, "step"),
    existing: !!entry,
    form,
    original: copy(form),
    changed: false,
    errors: {},
  };
}
function actionForm(source2) {
  const mapping = editableEntityMapping(source2);
  const action2 = mapping?.action || source2?.action;
  let kind = "entities";
  if (source2?.actions || action2 === "set_state") {
    kind = "custom";
  } else if (action2 === "scene.turn_on") {
    kind = "scene";
  } else if (
    source2 &&
    isCoverAction(source2) &&
    actionTargets(source2).every((entity) => entity.startsWith("cover."))
  ) {
    kind = "cover";
  } else if (
    source2 &&
    ["remote.turn_on", "remote.turn_off"].includes(action2 || "") &&
    actionTargets(source2).every((entity) => entity.startsWith("remote.")) &&
    Object.keys(source2.data || {}).every(
      (key2) => key2 === "activity" && action2 === "remote.turn_on",
    ) &&
    (source2.data?.activity === void 0 || isString(source2.data.activity))
  ) {
    kind = "remote";
  } else if (action2?.includes(".")) {
    kind = "service";
  }
  return {
    kind,
    ...(mapping &&
      Object.keys(mapping.entitySettings).length > 0 && {
        entitySettings: mapping.entitySettings,
      }),
    ...(source2?.stagger && { stagger: copy(source2.stagger) }),
    ...(kind === "custom" &&
      source2 && {
        customActions: source2.actions || [
          {
            action: source2.action,
            entities: source2.entities,
            ...(source2.data && { data: source2.data }),
            ...(source2.stagger && { stagger: source2.stagger }),
          },
        ],
        customAccepted: actionYaml(
          source2.actions?.length === 1
            ? source2.actions[0]
            : source2.actions || {
                action: source2.action,
                entities: source2.entities,
                ...(source2.data && { data: source2.data }),
                ...(source2.stagger && { stagger: source2.stagger }),
              },
        ),
        customYaml: actionYaml(
          source2.actions?.length === 1
            ? source2.actions[0]
            : source2.actions || {
                action: source2.action,
                entities: source2.entities,
                ...(source2.data && { data: source2.data }),
                ...(source2.stagger && { stagger: source2.stagger }),
              },
        ),
      }),
    service: action2?.includes(".")
      ? action2
      : `homeassistant.${action2 === "turn_off" ? "turn_off" : "turn_on"}`,
    data: JSON.stringify(source2?.data || {}, null, 2),
    entities: actionTargets(source2),
    action: action2 === "turn_off" ? "turn_off" : "turn_on",
    position: String(source2?.data?.position ?? ""),
    tiltPosition: String(source2?.data?.tilt_position ?? ""),
    activity: String(source2?.data?.activity ?? ""),
  };
}
function hasStepChanges(editor) {
  return JSON.stringify(editor.form) !== JSON.stringify(editor.original);
}
function editorErrors(program, editor) {
  const { form, id } = editor,
    errors = {
      ...actionErrors(form),
      ...timingErrors(program, form.timing, id),
    };
  if (form.days.length === 0) {
    errors.days = "days_required_error";
  }
  return errors;
}
function actionErrors(form) {
  const errors = {};
  if (form.stagger) {
    const error = staggerPeriodError(form.stagger);
    if (error) {
      errors.stagger = error;
    }
  }
  if (form.kind === "custom") {
    if (!form.customYaml?.trim()) {
      errors.customYaml = "custom_yaml_required_error";
    }
    return errors;
  }
  if (form.entities.length === 0) {
    errors.entities =
      form.kind === "scene"
        ? "scene_required_error"
        : "entities_required_error";
  }
  if (form.entities.some((e) => !/^[a-z_][a-z0-9_]*\.[a-z0-9_]+$/.test(e))) {
    errors.entities = "entity_ids_error";
  }
  if (
    form.kind === "scene" &&
    (form.entities.length !== 1 || !form.entities[0]?.startsWith("scene."))
  ) {
    errors.entities = "scene_single_error";
  }
  if (
    form.kind === "entities" &&
    form.entities.some((e) => !/^(light|switch)\./.test(e))
  ) {
    errors.entities = "light_switch_entities_error";
  }
  if (form.kind === "entities") {
    Object.assign(errors, entitySettingsErrors(form));
  }
  if (
    form.kind === "service" &&
    !/^[a-z_][a-z0-9_]*\.[a-z_][a-z0-9_]*$/.test(form.service)
  ) {
    errors.service = "service_error";
  }
  Object.assign(errors, remoteErrors(form));
  if (form.kind === "cover") {
    if (form.entities.some((entity) => !entity.startsWith("cover."))) {
      errors.entities = "cover_entities_error";
    }
    if (coverActions.every(([action2]) => action2 !== form.service)) {
      errors.service = "cover_action_error";
    }
    const field = coverField(form.service);
    if (field) {
      const key2 = field === "position" ? "position" : "tiltPosition";
      const value = Number(form[key2]);
      if (
        !form[key2].trim() ||
        !Number.isSafeInteger(value) ||
        value < 0 ||
        value > 100
      ) {
        errors[key2] = "cover_position_error";
      }
    }
  } else if (form.kind === "scene" || form.kind === "service") {
    try {
      serviceData(form.data);
    } catch {
      errors.data = "service_data_error";
    }
  }
  return errors;
}
function timingErrors(program, time, id, randomId) {
  const errors = {};
  for (const key2 of ["latestAt", "onlyBefore"]) {
    const boundary2 = time[key2];
    if (!boundary2) {
      continue;
    }
    const boundaryErrors = timingErrors(program, {
      ...boundary2,
      end: "",
      endOffset: "",
    });
    if (
      boundary2.mode === "relative" &&
      solarEvents.every((event2) => boundary2.anchor !== `sun:${event2}`)
    ) {
      boundaryErrors.anchor = "time_source_required_error";
    }
    for (const [field, error] of Object.entries(boundaryErrors)) {
      errors[`${key2}.${field}`] = error;
    }
  }
  const clockPattern = /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/;
  if (time.mode === "absolute") {
    if (!clockPattern.test(time.start)) {
      errors.start = "start_time_required_error";
    }
    if (time.end && !clockPattern.test(time.end)) {
      errors.end = "end_time_error";
    }
  } else if (time.mode === "relative") {
    Object.assign(errors, offsetErrors(time));
    if (time.anchor.startsWith("step:")) {
      const parent = stepEntries(program).find(
        (e) => e.id === time.anchor.slice(5),
      );
      if (
        !parent ||
        parentSteps(program, id).every((e) => e.id !== parent.id)
      ) {
        errors.anchor = "step_reference_error";
      }
    } else if (time.anchor.startsWith("random:")) {
      if (
        !randomId ||
        parentRandomEvents(program, randomId).every(
          (event2) => event2.id !== time.anchor.slice(7),
        )
      ) {
        errors.anchor = "random_reference_error";
      }
    } else if (
      !solarEvents.map((event2) => `sun:${event2}`).includes(time.anchor) &&
      !/^entity:[a-z_][a-z0-9_]*\.[a-z0-9_]+(?::(?:start_time|end_time))?$/.test(
        time.anchor,
      )
    ) {
      errors.anchor = "time_source_required_error";
    }
  } else {
    errors.mode = "timing_mode_error";
  }
  return errors;
}
function formTiming(time) {
  const timing = baseFormTiming(time);
  for (const [key2, field] of [
    ["latestAt", "latest_at"],
    ["onlyBefore", "only_before"],
  ]) {
    const boundary2 = time[key2];
    if (boundary2) {
      timing[field] =
        boundary2.mode === "absolute"
          ? { absolute_time: { start: boundary2.start } }
          : {
              relative_to: {
                sun: boundary2.anchor.slice(4),
                start_offset: String(boundary2.startOffset || "0s"),
              },
            };
    }
  }
  return timing;
}
function baseFormTiming(time) {
  if (time.mode === "duration") {
    return {
      duration: {
        min: time.minDuration || "",
        ...(time.maxDuration &&
          durationSeconds(time.maxDuration) !==
            durationSeconds(time.minDuration || "") && {
            max: time.maxDuration,
          }),
      },
    };
  }
  if (time.mode === "absolute") {
    return {
      absolute_time: { start: time.start, ...(time.end && { end: time.end }) },
    };
  }
  const offsets = {
    start_offset: String(
      time.startOffset === "0" ? "0s" : time.startOffset || "0s",
    ),
    ...(time.endOffset && {
      end_offset: String(time.endOffset === "0" ? "0s" : time.endOffset),
    }),
  };
  if (time.anchor.startsWith("random:")) {
    return { relative_to: { random: time.anchor.slice(7), ...offsets } };
  }
  if (time.anchor.startsWith("step:")) {
    return { relative_to: { step: time.anchor.slice(5), ...offsets } };
  }
  if (time.anchor.startsWith("entity:")) {
    const [, entity, attribute] = time.anchor.split(":", 3);
    return {
      relative_to: {
        entity,
        ...(attribute && {
          attribute,
        }),
        ...offsets,
      },
    };
  }
  return { relative_to: { sun: time.anchor.slice(4), ...offsets } };
}
function buildStep(program, editor) {
  const errors = editorErrors(program, editor);
  if (Object.keys(errors).length > 0) {
    throw new Error(Object.values(errors)[0]);
  }
  if (editor.existing && !program.steps?.[editor.id]) {
    throw new Error("step_changed_error");
  }
  const next2 = copy(program),
    { form } = editor;
  (next2.steps ||= {})[editor.id] = {
    ...(form.name.trim() && { name: form.name.trim() }),
    ...(!form.enabled && { enabled: false }),
    days: [...form.days],
    timing: formTiming(form.timing),
    ...buildAction(form),
  };
  return next2;
}
function buildAction(form) {
  if (form.kind === "custom") {
    if (!form.customActions || form.customAccepted !== form.customYaml) {
      throw new Error("custom_yaml_validation_error");
    }
    return { actions: copy(form.customActions) };
  }
  if (
    form.kind === "entities" &&
    form.entities.some(
      (entity) => Object.keys(entitySettingsData(form, entity)).length > 0,
    )
  ) {
    return mappedControl(form);
  }
  let action2 = form.action;
  if (form.kind === "scene") {
    action2 = "scene.turn_on";
  } else if (["service", "cover", "remote"].includes(form.kind)) {
    action2 = form.service;
  }
  if (form.kind === "remote") {
    return {
      action: action2,
      entities: sorted(form.entities),
      ...(action2 === "remote.turn_on" &&
        form.activity && { data: { activity: form.activity } }),
    };
  }
  if (form.kind === "cover") {
    const field = coverField(action2);
    return {
      action: action2,
      entities: sorted(form.entities),
      ...(field && {
        data: {
          [field]: Number(
            field === "position" ? form.position : form.tiltPosition,
          ),
        },
      }),
    };
  }
  return {
    action: action2,
    entities: sorted(form.entities),
    ...([
      "turn_on",
      "turn_off",
      "light.turn_on",
      "light.turn_off",
      "switch.turn_on",
      "switch.turn_off",
    ].includes(action2) &&
      form.stagger && { stagger: copy(form.stagger) }),
    ...(form.kind !== "entities" && { data: serviceData(form.data) }),
  };
}
function dependentNames(program, id) {
  const paths = references(program, id);
  return [
    ...stepEntries(program)
      .filter((e) => paths.some((p) => p[0] === "steps" && p[1] === e.id))
      .map((e) => e.name),
    ...Object.entries(program.random || {})
      .filter(([key2]) => paths.some((p) => p[0] === "random" && p[1] === key2))
      .map(([key2, event2]) => event2.name || key2),
  ];
}

// custom_components/occupied/frontend/src/lib/models/random-model.ts
function canShareEntities(on2, off) {
  return (
    on2.kind === off.kind &&
    ["entities", "cover", "service", "remote"].includes(on2.kind)
  );
}
function countBounds(count) {
  return isObject(count) ? count : { min: count ?? 3, max: count ?? 3 };
}
function randomEntries(program, catalog) {
  return Object.entries(program.random || {}).map(([id, event2]) => ({
    ...event2,
    id,
    path: ["random", id],
    days: [...(event2.days || days)],
    name: event2.name || actionTargetSummary(event2.on, catalog),
  }));
}
function randomEditor(program, entry) {
  const source2 = entry ? program.random?.[entry.id] : void 0;
  const on2 = actionForm(source2?.on);
  const off = actionForm(source2?.off || { action: "turn_off", entities: [] });
  const count = countBounds(source2?.count);
  const form = {
    name: source2?.name || "",
    enabled: source2?.enabled !== false,
    days: [...(source2?.days || days)],
    start: timingForm(source2?.start),
    end: timingForm(source2?.end || { absolute_time: { start: "23:00" } }),
    minDuration: source2?.min_duration || "5m",
    maxDuration: source2?.max_duration || "15m",
    minCount: String(count.min),
    maxCount: String(count.max),
    on: on2,
    off,
    sameEntities:
      canShareEntities(on2, off) &&
      JSON.stringify([...on2.entities].sort()) ===
        JSON.stringify([...off.entities].sort()),
  };
  return {
    id: entry?.id || identifier(program, "random", "random"),
    existing: !!entry,
    form,
    original: copy(form),
    errors: {},
    startOptions: {},
    endOptions: {},
  };
}
function hasRandomChanges(editor) {
  return JSON.stringify(editor.form) !== JSON.stringify(editor.original);
}
function prefixedErrors(errors, prefix) {
  return Object.fromEntries(
    Object.entries(errors).map(([field, message]) => [
      `${prefix}${field}`,
      message,
    ]),
  );
}
function randomErrors(program, editor) {
  const { form } = editor;
  const errors = {
    ...prefixedErrors(
      timingErrors(program, form.start, void 0, editor.id),
      "start.",
    ),
    ...prefixedErrors(windowEndErrors(program, form.end), "end."),
    ...prefixedErrors(actionErrors(form.on), "on."),
    ...prefixedErrors(
      actionErrors(
        form.sameEntities
          ? { ...form.off, entities: form.on.entities }
          : form.off,
      ),
      "off.",
    ),
  };
  const minimum = durationSeconds(form.minDuration),
    maximum = durationSeconds(form.maxDuration);
  if (!Number.isFinite(minimum) || minimum <= 0 || minimum > 604800) {
    errors.minDuration = "duration_error";
  }
  if (!Number.isFinite(maximum) || maximum <= 0 || maximum > 604800) {
    errors.maxDuration = "duration_error";
  } else if (maximum < minimum) {
    errors.maxDuration = "duration_order_error";
  }
  const minCount = Number(form.minCount),
    maxCount = Number(form.maxCount);
  for (const field of ["minCount", "maxCount"]) {
    const count = Number(form[field]);
    if (
      !form[field].trim() ||
      !Number.isSafeInteger(count) ||
      count < 0 ||
      count > 1e3
    ) {
      errors[field] = "random_count_error";
    }
  }
  if (!errors.minCount && !errors.maxCount && maxCount < minCount) {
    errors.maxCount = "random_count_order_error";
  }
  if (form.days.length === 0) {
    errors.days = "days_required_error";
  }
  if (
    maxCount > 0 &&
    form.end.mode === "duration" &&
    !errors["end.minDuration"] &&
    !errors["end.maxDuration"] &&
    minimum >
      durationSeconds(form.end.maxDuration || form.end.minDuration || "")
  ) {
    errors.minDuration = "duration_exceeds_window_error";
  }
  if (
    maxCount > 0 &&
    form.start.mode === "absolute" &&
    form.end.mode === "absolute" &&
    !form.start.end &&
    !form.end.end &&
    !errors["start.start"] &&
    !errors["end.start"]
  ) {
    const seconds = (clock) =>
      clock
        .split(":")
        .reduce((total, part, i) => total + Number(part) * [3600, 60, 1][i], 0);
    let span = seconds(form.end.start) - seconds(form.start.start);
    if (span < 0) {
      span += 86400;
    }
    if (span === 0) {
      errors["end.start"] = "window_end_order_error";
    } else if (minimum > span) {
      errors.minDuration = "duration_exceeds_window_error";
    }
  }
  return errors;
}
function windowEndErrors(program, time) {
  if (time.mode !== "duration") {
    return timingErrors(program, time);
  }
  const errors = {};
  const minimum = durationSeconds(time.minDuration || "");
  const maximum = durationSeconds(time.maxDuration || time.minDuration || "");
  if (!Number.isFinite(minimum) || minimum <= 0 || minimum > 604800) {
    errors.minDuration = "window_duration_error";
  }
  if (!Number.isFinite(maximum) || maximum <= 0 || maximum > 604800) {
    errors.maxDuration = "window_duration_error";
  } else if (maximum < minimum) {
    errors.maxDuration = "window_duration_order_error";
  }
  return errors;
}
function buildRandom(program, editor) {
  const errors = randomErrors(program, editor);
  if (Object.keys(errors).length > 0) {
    throw new Error(Object.values(errors)[0]);
  }
  if (editor.existing && !program.random?.[editor.id]) {
    throw new Error("random_changed_error");
  }
  const next2 = copy(program),
    { form } = editor;
  (next2.random ||= {})[editor.id] = {
    ...(form.name.trim() && { name: form.name.trim() }),
    ...(!form.enabled && { enabled: false }),
    days: [...form.days],
    start: formTiming(form.start),
    end: formTiming(form.end),
    min_duration: form.minDuration,
    max_duration: form.maxDuration,
    count:
      Number(form.minCount) === Number(form.maxCount)
        ? Number(form.minCount)
        : { min: Number(form.minCount), max: Number(form.maxCount) },
    on: buildAction(form.on),
    off: buildAction(
      form.sameEntities
        ? { ...form.off, entities: form.on.entities }
        : form.off,
    ),
  };
  return next2;
}

// custom_components/occupied/frontend/src/lib/utils/step-issues.ts
function warningEntryId(issue, entries) {
  if (issue.severity !== "warning" && issue.code !== "off_entity_conflict") {
    return;
  }
  return entries.find((entry) =>
    issue.model_path
      ? entry.path.every((key2, index2) => issue.model_path?.[index2] === key2)
      : issue.path === `$.${entry.path.join(".")}` ||
        issue.path?.startsWith(`$.${entry.path.join(".")}.`),
  )?.id;
}
function warningStepId(issue, entries) {
  return warningEntryId(issue, entries);
}
function warningRandomId(issue, entries) {
  return warningEntryId(issue, entries);
}

// custom_components/occupied/frontend/src/lib/controllers/step-editor-controller.ts
function focusEditor(panel, key2) {
  const target = key2
    ? panel.shadowRoot.querySelector(
        `[data-builder-field="${CSS.escape(key2)}"]`,
      )
    : panel.shadowRoot.querySelector('.step-editor [aria-invalid="true"]') ||
      panel.shadowRoot.querySelector(
        '.step-editor [data-builder-field="days"][aria-describedby]',
      ) ||
      panel.shadowRoot.querySelector(
        '.step-editor [data-builder-field="name"]',
      );
  target?.focus();
}
function createStepEditorContext(panel) {
  const editor = required(panel.stepEditor),
    form = editor.form,
    time = form.timing,
    t = panel.t,
    editing = editor.existing;
  const epoch = panel.epoch;
  const isCurrent = () =>
    panel.epoch === epoch && panel.activeEditor === editor;
  const refresh = (key2) => {
    panel.flush();
    focusEditor(panel, key2);
  };
  const changed = (key2) => {
    editor.changed = true;
    panel.version++;
    panel.validatedVersion = -1;
    delete editor.errors[key2];
    if (key2 === "entities" || key2 === "kind") {
      const errors = actionErrors(form);
      for (const field of Object.keys(editor.errors)) {
        if (field.startsWith("entitySettings.") && !errors[field]) {
          delete editor.errors[field];
        }
      }
    } else if (key2 === "days") {
      const { anchor } = editorErrors(panel.draft, editor);
      if (anchor) {
        editor.errors.anchor = anchor;
      } else {
        delete editor.errors.anchor;
      }
    }
    if (["startOffset", "endOffset"].includes(key2)) {
      const errors = offsetErrors(time);
      for (const offset of ["startOffset", "endOffset"]) {
        if (errors[offset]) {
          editor.errors[offset] = errors[offset];
        } else {
          delete editor.errors[offset];
        }
      }
    }
    panel.flush();
  };
  const submit = async () => {
    if (!isCurrent()) {
      return;
    }
    editor.errors = editorErrors(panel.draft, editor);
    if (Object.keys(editor.errors).length > 0) {
      return refresh();
    }
    try {
      try {
        await prepareCustomAction(panel, form);
      } catch (error) {
        if (!isCurrent()) {
          return;
        }
        editor.errors.customYaml =
          error instanceof Error ? error.message : String(error);
        return refresh("customYaml");
      }
      if (!isCurrent()) {
        return;
      }
      const candidate = buildStep(panel.draft, editor);
      editor.candidatePath = required(
        stepEntries(candidate).find((entry) => entry.id === editor.id),
      ).path;
      const conflicts = offEntityConflictIssues(candidate, panel.t);
      if (conflicts.length > 0) {
        panel.showIssues({ valid: false, issues: conflicts });
        const ownConflict = conflicts.find(
          (issue) =>
            issue.model_path?.[0] === "steps" &&
            issue.model_path[1] === editor.id,
        );
        if (ownConflict) {
          panel.focusIssue(ownConflict);
        }
        return;
      }
      if (panel.document?.source === "file") {
        if (form.kind === "custom") {
          const version = panel.version;
          const validation = await panel.ws("editor_validate", {
            program: candidate,
          });
          if (panel.version !== version || !isCurrent()) {
            return;
          }
          if (!validation.valid) {
            panel.showIssues(validation);
            if (validation.issues.length > 0) {
              panel.focusIssue(validation.issues[0]);
            }
            return;
          }
        }
        panel.change([], candidate);
        panel.selectedStep = editor.id;
        panel.stepEditor = null;
        panel.renderView();
      } else {
        await panel.save(candidate);
      }
    } catch (error) {
      if (isCurrent()) {
        panel.fail(error);
      }
    }
  };
  const cancel = () => {
    panel.requestStepExit(() => {
      panel.shadowRoot.getElementById(`step-card-${editor.id}`)?.focus();
    });
  };
  return {
    panel,
    // New facades notify Svelte of in-place form and validation changes.
    editor: new Proxy(editor, {}),
    form: new Proxy(form, {}),
    time: new Proxy(time, {}),
    t,
    editing,
    stepId: editor.id,
    refresh,
    changed,
    submit,
    setErrors: (errors) => {
      Object.assign(editor.errors, errors);
    },
    cancel,
  };
}

// custom_components/occupied/frontend/src/lib/utils/timing-order.ts
function offsetMinutes(value) {
  if (!value) {
    return 0;
  }
  const match =
    /^([+-]?)(?:(\d+(?:\.\d+)?)h)?(?:(\d+(?:\.\d+)?)m)?(?:(\d+(?:\.\d+)?)s)?$/.exec(
      value,
    );
  if (!match || !/[hms]/.test(value)) {
    return void 0;
  }
  const amount =
    Number(match[2] || 0) * 60 +
    Number(match[3] || 0) +
    Number(match[4] || 0) / 60;
  return match[1] === "-" ? -amount : amount;
}
function clockMinutes(value) {
  if (!value || !/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(value)) {
    return void 0;
  }
  const [hours, minutes2, seconds = 0] = value.split(":").map(Number);
  return hours * 60 + minutes2 + seconds / 60;
}
function timingOrder(entries, sources = []) {
  const byId = new Map(entries.map((entry) => [entry.id, entry]));
  const sourceTimes = new Map(
    sources.flatMap((source2) => {
      const minutes2 = clockMinutes(source2.today_time || void 0);
      return minutes2 === void 0 ? [] : [[source2.value, minutes2]];
    }),
  );
  const memo = /* @__PURE__ */ new Map();
  const visiting = /* @__PURE__ */ new Set();
  const resolve = (entry) => {
    if (memo.has(entry.id)) {
      return memo.get(entry.id);
    }
    if (visiting.has(entry.id)) {
      return void 0;
    }
    visiting.add(entry.id);
    const timing = entry.timing || entry.start;
    let base;
    if (timing?.absolute_time) {
      base = clockMinutes(timing.absolute_time.start);
    } else if (timing?.relative_to) {
      const relative = timing.relative_to;
      if (relative.sun) {
        base = sourceTimes.get(`sun:${relative.sun}`);
      } else if (relative.step) {
        const parent = byId.get(relative.step);
        base = parent && resolve(parent);
      } else if (relative.random) {
        const parent = byId.get(`random:${relative.random}`);
        base = parent?.end
          ? resolve({ id: `${parent.id}:end`, timing: parent.end })
          : parent && resolve(parent);
      } else if (relative.entity) {
        base = sourceTimes.get(
          `entity:${relative.entity}${relative.attribute ? `:${relative.attribute}` : ""}`,
        );
      }
      const offset = offsetMinutes(relative.start_offset);
      if (base === void 0 || offset === void 0) {
        base = void 0;
      } else {
        base += offset;
      }
    }
    const latest = timing?.latest_at?.absolute_time?.start;
    const latestMinutes = clockMinutes(latest);
    if (base !== void 0 && latestMinutes !== void 0 && base > latestMinutes) {
      base = latestMinutes;
    }
    visiting.delete(entry.id);
    const normalized = base === void 0 ? void 0 : ((base % 1440) + 1440) % 1440;
    memo.set(entry.id, normalized);
    return normalized;
  };
  return (left, right) => {
    const a = resolve(left);
    const b = resolve(right);
    if (a === void 0 || b === void 0) {
      return a === void 0 ? (b === void 0 ? 0 : 1) : -1;
    }
    return a - b;
  };
}

// custom_components/occupied/frontend/src/lib/controllers/steps.ts
async function deleteStep(panel, id) {
  if (
    !panel.document ||
    panel.busy ||
    panel.stale ||
    dependentNames(panel.draft, id).length > 0
  ) {
    return false;
  }
  const entry = stepEntries(panel.draft, panel.catalog, panel.t).find(
    (step) => step.id === id,
  );
  if (!entry) {
    return true;
  }
  const candidate = copy(panel.draft);
  removeStep(candidate, entry.path);
  if (panel.document.source === "file") {
    panel.selectedStep = null;
    panel.stepEditor = null;
    panel.change([], candidate, true);
    return true;
  }
  if (await panel.save(candidate)) {
    panel.selectedStep = null;
    panel.stepEditor = null;
    return true;
  }
  return false;
}
function startStep(panel, { entry, parent } = {}) {
  if (panel.activeEditor) {
    panel.requestStepExit(() => startStep(panel, { entry, parent }));
    return;
  }
  showStep(panel, { entry, parent });
}
function showStep(panel, { entry, parent } = {}) {
  panel.stepEditor = stepEditor(panel.draft, { entry, parent });
  panel.tab = "steps";
  panel.error = "";
  panel.issues = [];
  panel.renderView();
  focusEditor(panel);
  if (entry) {
    scrollStepEditorIntoView(panel, entry.id);
  }
}
function scrollStepEditorIntoView(panel, id) {
  panel.shadowRoot
    .getElementById(`step-editor-${id}`)
    ?.querySelector(".step-editor")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}
function openStep(panel, entry) {
  if (panel.busy) {
    return;
  }
  if (panel.stepEditor?.id === entry.id) {
    panel.requestStepExit(() => {
      panel.selectedStep = null;
      panel.shadowRoot.getElementById(`step-card-${entry.id}`)?.focus();
    });
    return;
  }
  if (panel.activeEditor) {
    panel.requestStepExit(() => openStep(panel, entry));
    return;
  }
  showEntry(panel, entry);
}
function showEntry(panel, entry) {
  showStep(panel, { entry });
}
function actionSummary(entry, t) {
  const mapping = editableEntityMapping(entry);
  if (mapping) {
    return t(mapping.action);
  }
  if (entry.actions || entry.action === "set_state") {
    return `${t("custom_yaml")} \xB7 ${entry.actions?.length || 1} ${t("actions")}`;
  }
  if (entry.action === "scene.turn_on") {
    return t("activate_scene");
  }
  if (entry.action === "turn_on" || entry.action === "turn_off") {
    return t(entry.action === "turn_off" ? "turn_off" : "turn_on");
  }
  return entry.action;
}
function stepTree(entries, sources = [], relatedEntries = []) {
  const sortedEntries = [...entries].sort(
    timingOrder([...entries, ...relatedEntries], sources),
  );
  const seen2 = /* @__PURE__ */ new Set(),
    ordered = [];
  const parentId = (entry) => {
    const relative = (entry.timing || entry.start)?.relative_to;
    return (
      relative?.step ||
      (relative?.random ? `random:${relative.random}` : void 0)
    );
  };
  const append2 = (entry, branches) => {
    if (seen2.has(entry.id)) {
      return;
    }
    seen2.add(entry.id);
    ordered.push({ entry, depth: branches.length, branches });
    const children = sortedEntries.filter(
      (child2) => parentId(child2) === entry.id && !seen2.has(child2.id),
    );
    for (const [index2, child2] of children.entries()) {
      append2(child2, [...branches, index2 < children.length - 1]);
    }
  };
  const isRoot = (entry) =>
    !parentId(entry) ||
    entries.every((parent) => parent.id !== parentId(entry));
  for (const step of sortedEntries) {
    if (isRoot(step)) {
      append2(step, []);
    }
  }
  for (const step of sortedEntries) {
    append2(step, []);
  }
  return ordered;
}

// custom_components/occupied/frontend/src/lib/actions/dom.ts
function properties(node, values) {
  const target = node;
  const apply3 = (next2) => {
    for (const key2 in next2) {
      if (target[key2] !== next2[key2]) {
        Reflect.set(target, key2, next2[key2]);
      }
    }
  };
  apply3(values);
  return { update: apply3 };
}
function reference(node, callback) {
  callback(node);
  return {
    update(next2) {
      next2(node);
    },
  };
}
function validity(node, message) {
  node.setCustomValidity(message);
  return {
    update(next2) {
      node.setCustomValidity(next2);
    },
  };
}

// custom_components/occupied/frontend/src/lib/components/steps/DeleteStepDialog.svelte
var root = from_html(`<li> </li>`);
var root_1 = from_html(`<p> </p> <ul></ul> <p class="hint"> </p>`, 1);
var root_2 = from_html(`<p class="hint"> </p>`);
var root_3 = from_html(
  `<dialog class="step-delete-dialog" aria-labelledby="step-delete-title" aria-describedby="step-delete-description"><h2 id="step-delete-title"> </h2> <div id="step-delete-description"><p> </p> <!></div> <div class="step-delete-actions"><button type="button"> </button> <button type="button" class="danger"> </button></div></dialog>`,
);
function DeleteStepDialog($$anchor, $$props) {
  push($$props, true);
  let t = user_derived(() => $$props.panel.t);
  let dependents = user_derived(() =>
    dependentNames($$props.panel.draft, $$props.entry.id),
  );
  let dialog;
  onMount(() => {
    dialog.showModal();
    dialog.querySelector("button")?.focus();
  });
  var dialog_1 = root_3();
  var h2 = child(dialog_1);
  var text2 = only_child(h2, true);
  var div = sibling(h2, 2);
  var p = child(div);
  var text_1 = only_child(p, true);
  var node_1 = sibling(p, 2);
  {
    var consequent = ($$anchor2) => {
      var fragment = root_1();
      var p_1 = first_child(fragment);
      var text_2 = only_child(p_1);
      var ul = sibling(p_1, 2);
      each(
        ul,
        21,
        () => get(dependents),
        index,
        ($$anchor3, name) => {
          var li = root();
          var text_3 = only_child(li, true);
          template_effect(() => set_text(text_3, get(name)));
          append($$anchor3, li);
        },
      );
      reset(ul);
      var p_2 = sibling(ul, 2);
      var text_4 = only_child(p_2, true);
      template_effect(
        ($0, $1) => {
          set_text(text_2, `${$0 ?? ""}:`);
          set_text(text_4, $1);
        },
        [() => get(t)("used_by"), () => get(t)("delete_dependents_hint")],
      );
      append($$anchor2, fragment);
    };
    var alternate = ($$anchor2) => {
      var p_3 = root_2();
      var text_5 = only_child(p_3, true);
      template_effect(
        ($0) => set_text(text_5, $0),
        [
          () =>
            get(t)(
              $$props.panel.document.source === "file"
                ? "delete_step_file_hint"
                : "delete_step_hint",
            ),
        ],
      );
      append($$anchor2, p_3);
    };
    if_block(node_1, ($$render) => {
      if (get(dependents).length > 0) $$render(consequent);
      else $$render(alternate, -1);
    });
  }
  reset(div);
  var div_1 = sibling(div, 2);
  var button = child(div_1);
  var text_6 = only_child(button, true);
  var button_1 = sibling(button, 2);
  var text_7 = only_child(button_1, true);
  reset(div_1);
  reset(dialog_1);
  action(
    dialog_1,
    ($$node, $$action_arg) => reference?.($$node, $$action_arg),
    () => (node) => {
      if (node) {
        dialog =
          /* SAFETY: The queried native HA element owns these documented DOM members; optional extension methods are checked before use. */
          node;
      }
    },
  );
  template_effect(
    ($0, $1, $2) => {
      set_text(text2, $0);
      set_text(text_1, $$props.entry.name);
      set_text(text_6, $1);
      button_1.disabled =
        get(dependents).length > 0 || $$props.panel.busy || $$props.panel.stale;
      set_text(text_7, $2);
    },
    [
      () => get(t)("delete_step_confirm"),
      () => get(t)("cancel"),
      () => get(t)("delete_step"),
    ],
  );
  event("close", dialog_1, function (...$$args) {
    $$props.onClose?.apply(this, $$args);
  });
  delegated("click", button, () => dialog.close());
  delegated("click", button_1, async () => {
    try {
      if (await deleteStep($$props.panel, $$props.entry.id)) {
        dialog.close();
      }
    } catch (error) {
      $$props.panel.fail(error);
    }
  });
  append($$anchor, dialog_1);
  pop();
}
delegate(["click"]);

// custom_components/occupied/frontend/src/lib/components/shared/StaggerSettings.svelte
var root2 = from_html(`<p class="error" role="alert"> </p>`);
var root_12 = from_html(
  `<fieldset class="stagger-settings svelte-a733qf"><label class="stagger-option svelte-a733qf"><input type="checkbox" class="svelte-a733qf"/> <span> </span></label> <p class="hint"> </p> <label> </label> <input type="text" placeholder="2m"/> <p class="hint"> </p> <!></fieldset>`,
);
var $$css = {
  hash: "svelte-a733qf",
  code: ".stagger-settings.svelte-a733qf {border:0;padding:0;margin-top:24px;}.stagger-option.svelte-a733qf {display:flex;align-items:center;gap:8px;cursor:pointer;min-height:42px;}.stagger-option.svelte-a733qf input:where(.svelte-a733qf) {flex:0 0 auto;accent-color:var(--primary-color, #167b94);}",
};
function StaggerSettings($$anchor, $$props) {
  push($$props, true);
  append_styles2($$anchor, $$css);
  let settings = prop($$props, "settings", 15),
    disabled = prop($$props, "disabled", 3, false);
  let error = user_derived(() => staggerPeriodError(settings()));
  var fieldset = root_12();
  var label2 = child(fieldset);
  var input = child(label2);
  remove_input_defaults(input);
  var span = sibling(input, 2);
  var text2 = only_child(span, true);
  reset(label2);
  var p = sibling(label2, 2);
  var text_1 = only_child(p, true);
  var label_1 = sibling(p, 2);
  var text_2 = only_child(label_1, true);
  var input_1 = sibling(label_1, 2);
  remove_input_defaults(input_1);
  var p_1 = sibling(input_1, 2);
  var text_3 = only_child(p_1, true);
  var node = sibling(p_1, 2);
  {
    var consequent = ($$anchor2) => {
      var p_2 = root2();
      var text_4 = only_child(p_2, true);
      template_effect(
        ($0) => {
          set_attribute2(p_2, "id", `${$$props.id}-error`);
          set_text(text_4, $0);
        },
        [() => $$props.t(get(error))],
      );
      append($$anchor2, p_2);
    };
    if_block(node, ($$render) => {
      if (get(error)) $$render(consequent);
    });
  }
  reset(fieldset);
  template_effect(
    ($0, $1, $2, $3) => {
      fieldset.disabled = disabled();
      set_checked(input, settings().enabled === true);
      set_attribute2(input, "aria-describedby", `${$$props.id}-description`);
      set_text(text2, $0);
      set_attribute2(p, "id", `${$$props.id}-description`);
      set_text(text_1, $1);
      set_attribute2(label_1, "for", `${$$props.id}-period`);
      set_text(text_2, $2);
      set_attribute2(input_1, "id", `${$$props.id}-period`);
      set_value(input_1, settings().period ?? "2m");
      input_1.disabled = disabled() || !settings().enabled;
      set_attribute2(input_1, "aria-invalid", !!get(error));
      set_attribute2(
        input_1,
        "aria-describedby",
        `${$$props.id}-period-help${get(error) ? ` ${$$props.id}-error` : ""}`,
      );
      set_attribute2(p_1, "id", `${$$props.id}-period-help`);
      set_text(text_3, $3);
    },
    [
      () => $$props.t("staggered_action"),
      () => $$props.t("stagger_hint"),
      () => $$props.t("time_window"),
      () => $$props.t("stagger_period_hint"),
    ],
  );
  delegated("change", input, (event2) =>
    settings((settings().enabled = event2.currentTarget.checked), true),
  );
  delegated("input", input_1, (event2) =>
    settings((settings().period = event2.currentTarget.value), true),
  );
  append($$anchor, fieldset);
  pop();
}
delegate(["change", "input"]);

// custom_components/occupied/frontend/src/lib/components/steps/AdvancedStepSettings.svelte
var root3 = from_html(`<button type="button"> </button>`);
var root_13 = from_html(
  `<label class="step-weekday-option"><input type="checkbox"/> <span> </span></label>`,
);
var root_22 = from_html(
  `<p id="step-weekdays-error" class="error" role="alert"> </p>`,
);
var root_32 = from_html(
  `<dialog class="step-advanced-dialog" aria-labelledby="step-advanced-title" aria-describedby="step-weekdays-description"><h2 id="step-advanced-title"> </h2> <p id="step-weekdays-description" class="hint"> </p> <fieldset class="step-weekdays"><legend> </legend> <div class="step-weekday-presets"></div> <div class="step-weekday-options"></div></fieldset> <!> <!> <p class="hint"> </p> <div class="step-delete-actions"><button type="button"> </button> <button type="button" class="primary"> </button></div></dialog>`,
);
function AdvancedStepSettings($$anchor, $$props) {
  push($$props, true);
  let editor = user_derived(() => $$props.context.editor),
    form = user_derived(() => $$props.context.form),
    t = user_derived(() => $$props.context.t),
    changed = user_derived(() => $$props.context.changed);
  let selectedDays = state(proxy([]));
  let selectedStagger = state(proxy(untrack(() => staggerSettings(get(form)))));
  let canStagger = user_derived(() => supportsStagger(get(form)));
  let staggerError = user_derived(() =>
    get(canStagger) ? staggerPeriodError(get(selectedStagger)) : void 0,
  );
  let dialog;
  const presets = [
    ["every_day_label", days],
    ["weekdays", days.slice(0, 5)],
    ["weekends", days.slice(5)],
  ];
  const weekdayNames = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
  ];
  let dayError = user_derived(() => {
    const errors = editorErrors($$props.panel.draft, {
      ...get(editor),
      form: { ...get(form), days: get(selectedDays) },
    });
    return (
      errors.days ||
      (get(form).timing.anchor.startsWith("step:") &&
      get(form).timing.mode === "relative"
        ? errors.anchor
        : void 0)
    );
  });
  onMount(() => {
    set2(selectedDays, [...get(form).days], true);
    dialog.showModal();
    dialog.querySelector("input")?.focus();
  });
  function apply3() {
    if (get(dayError) || get(staggerError) || $$props.panel.busy) {
      return;
    }
    get(form).days = [...get(selectedDays)];
    get(changed)("days");
    if (get(canStagger)) {
      applyStagger(get(form), get(selectedStagger));
      get(changed)("stagger");
    }
    dialog.close();
  }
  var dialog_1 = root_32();
  var h2 = child(dialog_1);
  var text2 = only_child(h2, true);
  var p = sibling(h2, 2);
  var text_1 = only_child(p, true);
  var fieldset = sibling(p, 2);
  var legend = child(fieldset);
  var text_2 = only_child(legend, true);
  var div = sibling(legend, 2);
  each(
    div,
    21,
    () => presets,
    ([label2, selection]) => label2,
    ($$anchor2, $$item) => {
      var $$array = user_derived(() => to_array(get($$item), 2));
      let label2 = () => get($$array)[0];
      let selection = () => get($$array)[1];
      var button = root3();
      var text_3 = only_child(button, true);
      template_effect(
        ($0, $1) => {
          set_attribute2(button, "aria-pressed", $0);
          set_text(text_3, $1);
        },
        [
          () =>
            get(selectedDays).length === selection().length &&
            selection().every((day) => get(selectedDays).includes(day)),
          () => get(t)(label2()),
        ],
      );
      delegated("click", button, () =>
        set2(selectedDays, [...selection()], true),
      );
      append($$anchor2, button);
    },
  );
  reset(div);
  var div_1 = sibling(div, 2);
  each(
    div_1,
    22,
    () => days,
    (day) => day,
    ($$anchor2, day, index2) => {
      var label_1 = root_13();
      var input = child(label_1);
      remove_input_defaults(input);
      var span = sibling(input, 2);
      var text_4 = only_child(span, true);
      reset(label_1);
      template_effect(
        ($0, $1) => {
          set_value(input, day);
          set_checked(input, $0);
          set_text(text_4, $1);
        },
        [
          () => get(selectedDays).includes(day),
          () => get(t)(weekdayNames[get(index2)]),
        ],
      );
      delegated("change", input, (event2) => {
        const checked = event2.currentTarget.checked;
        set2(
          selectedDays,
          days.filter((candidate) =>
            candidate === day ? checked : get(selectedDays).includes(candidate),
          ),
          true,
        );
      });
      append($$anchor2, label_1);
    },
  );
  reset(div_1);
  reset(fieldset);
  var node = sibling(fieldset, 2);
  {
    var consequent = ($$anchor2) => {
      var p_1 = root_22();
      var text_5 = only_child(p_1, true);
      template_effect(
        ($0) => set_text(text_5, $0),
        [() => get(t)(get(dayError))],
      );
      append($$anchor2, p_1);
    };
    if_block(node, ($$render) => {
      if (get(dayError)) $$render(consequent);
    });
  }
  var node_1 = sibling(node, 2);
  {
    var consequent_1 = ($$anchor2) => {
      StaggerSettings($$anchor2, {
        get t() {
          return get(t);
        },
        id: "step-stagger",
        get disabled() {
          return $$props.panel.busy;
        },
        get settings() {
          return get(selectedStagger);
        },
        set settings($$value) {
          set2(selectedStagger, $$value, true);
        },
      });
    };
    if_block(node_1, ($$render) => {
      if (get(canStagger)) $$render(consequent_1);
    });
  }
  var p_2 = sibling(node_1, 2);
  var text_6 = only_child(p_2, true);
  var div_2 = sibling(p_2, 2);
  var button_1 = child(div_2);
  var text_7 = only_child(button_1, true);
  var button_2 = sibling(button_1, 2);
  var text_8 = only_child(button_2, true);
  reset(div_2);
  reset(dialog_1);
  bind_this(
    dialog_1,
    ($$value) => (dialog = $$value),
    () => dialog,
  );
  template_effect(
    ($0, $1, $2, $3, $4, $5) => {
      set_text(text2, $0);
      set_text(text_1, $1);
      set_attribute2(
        fieldset,
        "aria-describedby",
        get(dayError) ? "step-weekdays-error" : void 0,
      );
      fieldset.disabled = $$props.panel.busy;
      set_text(text_2, $2);
      set_text(text_6, $3);
      set_text(text_7, $4);
      button_2.disabled =
        $$props.panel.busy || !!get(dayError) || !!get(staggerError);
      set_text(text_8, $5);
    },
    [
      () => get(t)("advanced_settings"),
      () => get(t)("step_days_hint"),
      () => get(t)("run_on"),
      () => get(t)("step_settings_hint"),
      () => get(t)("cancel"),
      () => get(t)("apply"),
    ],
  );
  event("close", dialog_1, function (...$$args) {
    $$props.onClose?.apply(this, $$args);
  });
  delegated("click", button_1, () => dialog.close());
  delegated("click", button_2, apply3);
  append($$anchor, dialog_1);
  pop();
}
delegate(["click", "change"]);

// custom_components/occupied/frontend/src/lib/controllers/action-preview-controller.ts
function previewAction(panel, form) {
  return panel.run(async (epoch) => {
    const editor = panel.activeEditor;
    const snapshot2 = copy({ ...form });
    const errors = Object.values(actionErrors(snapshot2));
    if (errors.length > 0) {
      throw new Error(errors.map((key2) => panel.t(key2)).join("\n"));
    }
    await prepareCustomAction(panel, snapshot2);
    if (panel.epoch !== epoch || panel.activeEditor !== editor) {
      return;
    }
    const result = await panel.ws("action_preview", {
      action: buildAction(snapshot2),
      execute: true,
    });
    if (panel.epoch !== epoch || panel.activeEditor !== editor) {
      return;
    }
    if (!result.valid) {
      throw new Error(result.issues.map((issue) => issue.message).join("\n"));
    }
    const failures = result.outcomes.filter(
      (outcome) => outcome.status !== "dispatched",
    );
    if (failures.length > 0) {
      throw new Error(
        failures
          .map((outcome) =>
            `${panel.t(`action_test_${outcome.status}`)} ${outcome.detail || ""}`.trim(),
          )
          .join("\n"),
      );
    }
    return panel.t("action_test_dispatched");
  });
}

// custom_components/occupied/frontend/src/lib/components/steps/StepActions.svelte
var root4 = from_html(`<p role="status"> </p>`);
var root_14 = from_html(
  `<button type="button" role="menuitem" tabindex="-1"> </button> <button type="button" role="menuitem" tabindex="-1"> </button>`,
  1,
);
var root_23 = from_html(
  `<button type="button" role="menuitem" tabindex="-1"> </button>`,
);
var root_33 = from_html(
  `<div role="separator"></div> <button type="button" role="menuitem" tabindex="-1" class="danger"> </button>`,
  1,
);
var root_4 = from_html(
  `<div class="step-editor-actions"><!> <button type="button" aria-haspopup="menu" data-builder-field="days"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"></path></svg></button> <div class="step-actions-menu" popover="auto" role="menu" tabindex="-1"><!> <!> <!> <!></div></div> <!> <!>`,
  1,
);
function StepActions($$anchor, $$props) {
  push($$props, true);
  let context = prop($$props, "context", 7);
  let menuOpen = state(false);
  let deleteOpen = state(false);
  let advancedOpen = state(false);
  let previewStatus = state("");
  let trigger;
  let menu;
  let menuId = user_derived(
    () => `step-actions-${$$props.entry?.id || context()?.editor.id}`,
  );
  function closeDialog() {
    flushSync(() => {
      set2(deleteOpen, false);
      set2(advancedOpen, false);
    });
    if (trigger?.isConnected) {
      trigger.focus();
    }
  }
  function closeMenu(restoreFocus = true) {
    menu.hidePopover();
    set2(menuOpen, false);
    if (restoreFocus) {
      trigger.focus();
    }
  }
  function positionMenu() {
    if (!menu.matches(":popover-open")) {
      return;
    }
    const anchor = trigger.getBoundingClientRect();
    const bounds = menu.getBoundingClientRect();
    const above = anchor.top - bounds.height - 8;
    const top = above >= 16 ? above : anchor.bottom + 8;
    menu.style.left = `${Math.max(16, Math.min(anchor.right - bounds.width, window.innerWidth - bounds.width - 16))}px`;
    menu.style.top = `${Math.max(16, Math.min(top, window.innerHeight - bounds.height - 16))}px`;
  }
  function openMenu(last = false) {
    menu.showPopover();
    set2(menuOpen, true);
    positionMenu();
    const items = [...menu.querySelectorAll("button:not(:disabled)")];
    (last ? items.at(-1) : items[0])?.focus({ preventScroll: true });
  }
  function menuKeydown(event2) {
    const items = [...menu.querySelectorAll("button:not(:disabled)")];
    const index2 = items.indexOf($$props.panel.shadowRoot.activeElement);
    if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event2.key)) {
      event2.preventDefault();
      let next2 =
        (index2 + (event2.key === "ArrowDown" ? 1 : -1) + items.length) %
        items.length;
      if (event2.key === "Home") {
        next2 = 0;
      } else if (event2.key === "End") {
        next2 = items.length - 1;
      }
      items[next2]?.focus();
    } else if (event2.key === "Escape") {
      event2.preventDefault();
      closeMenu();
    } else if (event2.key === "Tab") {
      closeMenu();
    }
  }
  var fragment = root_4();
  event("resize", $window, positionMenu);
  event("scroll", $window, positionMenu);
  var div = first_child(fragment);
  var node = child(div);
  {
    var consequent = ($$anchor2) => {
      var p = root4();
      var text2 = only_child(p, true);
      template_effect(() => set_text(text2, get(previewStatus)));
      append($$anchor2, p);
    };
    if_block(node, ($$render) => {
      if (get(previewStatus)) $$render(consequent);
    });
  }
  var button = sibling(node, 2);
  let classes;
  bind_this(
    button,
    ($$value) => (trigger = $$value),
    () => trigger,
  );
  var div_1 = sibling(button, 2);
  var node_1 = child(div_1);
  {
    var consequent_1 = ($$anchor2) => {
      var fragment_1 = root_14();
      var button_1 = first_child(fragment_1);
      var text_1 = only_child(button_1, true);
      var button_2 = sibling(button_1, 2);
      var text_2 = only_child(button_2, true);
      template_effect(
        ($0, $1) => {
          button_1.disabled = $$props.panel.busy;
          set_text(text_1, $0);
          button_2.disabled = $$props.panel.busy;
          set_text(text_2, $1);
        },
        [
          () => $$props.panel.t("preview"),
          () => $$props.panel.t(context().form.enabled ? "disable" : "enable"),
        ],
      );
      delegated("click", button_1, async () => {
        closeMenu();
        set2(previewStatus, $$props.panel.t("running"), true);
        if (!context()) {
          return;
        }
        set2(
          previewStatus,
          (await previewAction($$props.panel, context().form)) || "",
          true,
        );
        if (trigger.isConnected) {
          trigger.focus();
        }
      });
      delegated("click", button_2, () => {
        closeMenu();
        if (!context()) {
          return;
        }
        context().form.enabled = !context().form.enabled;
        context().changed("enabled");
      });
      append($$anchor2, fragment_1);
    };
    if_block(node_1, ($$render) => {
      if (context()) $$render(consequent_1);
    });
  }
  var node_2 = sibling(node_1, 2);
  {
    var consequent_2 = ($$anchor2) => {
      var button_3 = root_23();
      var text_3 = only_child(button_3, true);
      template_effect(
        ($0) => {
          button_3.disabled = $$props.panel.busy;
          set_text(text_3, $0);
        },
        [() => $$props.panel.t("add_related_step")],
      );
      delegated("click", button_3, () => {
        closeMenu();
        if ($$props.entry) {
          startStep($$props.panel, { entry: null, parent: $$props.entry });
        }
      });
      append($$anchor2, button_3);
    };
    if_block(node_2, ($$render) => {
      if ($$props.entry) $$render(consequent_2);
    });
  }
  var node_3 = sibling(node_2, 2);
  {
    var consequent_3 = ($$anchor2) => {
      var button_4 = root_23();
      var text_4 = only_child(button_4, true);
      template_effect(
        ($0) => {
          button_4.disabled = $$props.panel.busy;
          set_text(text_4, $0);
        },
        [() => $$props.panel.t("advanced_settings")],
      );
      delegated("click", button_4, () => {
        closeMenu(false);
        flushSync(() => set2(advancedOpen, true));
      });
      append($$anchor2, button_4);
    };
    if_block(node_3, ($$render) => {
      if (context()) $$render(consequent_3);
    });
  }
  var node_4 = sibling(node_3, 2);
  {
    var consequent_4 = ($$anchor2) => {
      var fragment_2 = root_33();
      var button_5 = sibling(first_child(fragment_2), 2);
      var text_5 = only_child(button_5, true);
      template_effect(
        ($0) => {
          button_5.disabled = $$props.panel.busy;
          set_text(text_5, $0);
        },
        [() => $$props.panel.t("delete_step")],
      );
      delegated("click", button_5, () => {
        closeMenu(false);
        flushSync(() => set2(deleteOpen, true));
      });
      append($$anchor2, fragment_2);
    };
    if_block(node_4, ($$render) => {
      if ($$props.entry) $$render(consequent_4);
    });
  }
  reset(div_1);
  bind_this(
    div_1,
    ($$value) => (menu = $$value),
    () => menu,
  );
  reset(div);
  var node_5 = sibling(div, 2);
  {
    var consequent_5 = ($$anchor2) => {
      DeleteStepDialog($$anchor2, {
        get panel() {
          return $$props.panel;
        },
        get entry() {
          return $$props.entry;
        },
        onClose: closeDialog,
      });
    };
    if_block(node_5, ($$render) => {
      if (get(deleteOpen) && $$props.entry) $$render(consequent_5);
    });
  }
  var node_6 = sibling(node_5, 2);
  {
    var consequent_6 = ($$anchor2) => {
      AdvancedStepSettings($$anchor2, {
        get panel() {
          return $$props.panel;
        },
        get context() {
          return context();
        },
        onClose: closeDialog,
      });
    };
    if_block(node_6, ($$render) => {
      if (get(advancedOpen) && context()) $$render(consequent_6);
    });
  }
  template_effect(
    ($0, $1, $2) => {
      classes = set_class(button, 1, "icon-button", null, classes, {
        error: !!context()?.editor.errors.days,
      });
      set_attribute2(button, "aria-label", $0);
      set_attribute2(button, "title", $1);
      set_attribute2(button, "aria-expanded", get(menuOpen));
      set_attribute2(button, "aria-controls", get(menuId));
      set_attribute2(
        button,
        "aria-describedby",
        context()?.editor.errors.days ? "step-error-days" : void 0,
      );
      button.disabled = $$props.panel.busy;
      set_attribute2(div_1, "id", get(menuId));
      set_attribute2(div_1, "aria-label", $2);
    },
    [
      () => $$props.panel.t("step_actions"),
      () => $$props.panel.t("step_actions"),
      () => $$props.panel.t("step_actions"),
    ],
  );
  delegated("click", button, () => (get(menuOpen) ? closeMenu() : openMenu()));
  delegated("keydown", button, (event2) => {
    if (!(event2.key === "ArrowDown" || event2.key === "ArrowUp")) {
      return;
    }
    event2.preventDefault();
    openMenu(event2.key === "ArrowUp");
  });
  event("toggle", div_1, (event2) =>
    set2(menuOpen, event2.newState === "open"),
  );
  delegated("keydown", div_1, menuKeydown);
  append($$anchor, fragment);
  pop();
}
delegate(["click", "keydown"]);

// custom_components/occupied/frontend/src/lib/components/shared/FieldError.svelte
var root5 = from_html(`<p class="error" role="alert"> </p>`);
function FieldError($$anchor, $$props) {
  push($$props, true);
  let fieldPrefix = prop($$props, "fieldPrefix", 3, "");
  var fragment = comment();
  var node = first_child(fragment);
  {
    var consequent = ($$anchor2) => {
      var p = root5();
      var text2 = only_child(p, true);
      template_effect(
        ($0) => {
          set_attribute2(p, "id", `step-error-${fieldPrefix()}${$$props.key}`);
          set_attribute2(
            p,
            "data-builder-error",
            `${fieldPrefix()}${$$props.key}`,
          );
          set_text(text2, $0);
        },
        [() => $$props.t($$props.errors[$$props.key])],
      );
      append($$anchor2, p);
    };
    if_block(node, ($$render) => {
      if ($$props.errors[$$props.key]) $$render(consequent);
    });
  }
  append($$anchor, fragment);
  pop();
}

// custom_components/occupied/frontend/src/lib/components/shared/EditorField.svelte
var root6 = from_html(`<div><label> </label> <!></div>`);
var root_15 = from_html(`<ha-selector></ha-selector>`);
var root_24 = from_html(`<option> </option>`);
var root_34 = from_html(`<select></select>`);
var root_42 = from_html(`<textarea></textarea>`);
var root_5 = from_html(`<input/>`);
var root_6 = from_html(`<div class="field"><!> <!> <!></div>`);
function EditorField($$anchor, $$props) {
  push($$props, true);
  let accessibleLabel = prop(
      $$props,
      "accessibleLabel",
      19,
      () => $$props.label,
    ),
    options = prop($$props, "options", 19, () => ({}));
  let editor = user_derived(() => $$props.context.editor),
    t = user_derived(() => $$props.context.t),
    changed = user_derived(() => $$props.context.changed);
  let fieldPrefix = user_derived(() => $$props.context.fieldPrefix || "");
  let field = user_derived(() => `${get(fieldPrefix)}${$$props.key}`);
  let id = user_derived(() => `step-${get(field)}`);
  let invalid = user_derived(() =>
    get(editor).errors[$$props.key] ? true : void 0,
  );
  let described = user_derived(() =>
    get(editor).errors[$$props.key] ? `step-error-${get(field)}` : void 0,
  );
  let nativeTime = user_derived(() => options().type === "time");
  function input(event2) {
    const control = event2.currentTarget;
    if (get(nativeTime)) {
      if (!isValueChangedEvent(event2)) {
        return;
      }
      const next2 = String(event2.detail.value || "");
      if (
        next2.replace(/^(\d{2}:\d{2}):00$/, "$1") ===
        String($$props.value).replace(/^(\d{2}:\d{2}):00$/, "$1")
      ) {
        return;
      }
      control.value = event2.detail.value || "";
    }
    $$props.update(String(control.value ?? ""));
    get(changed)($$props.key);
    if (!get(nativeTime) && options().choices) {
      control.value = String($$props.value);
    }
    if (options().render) {
      focusEditor($$props.panel, get(field));
    }
  }
  var div = root_6();
  var node = child(div);
  {
    var consequent = ($$anchor2) => {
      var div_1 = root6();
      var label_1 = child(div_1);
      var text2 = only_child(label_1, true);
      var node_1 = sibling(label_1, 2);
      snippet(node_1, () => $$props.trailing ?? noop);
      reset(div_1);
      template_effect(
        ($0) => {
          set_class(div_1, 1, clsx2($$props.trailing ? "field-label-row" : ""));
          set_attribute2(label_1, "for", get(id));
          set_text(text2, $0);
        },
        [() => get(t)($$props.label)],
      );
      append($$anchor2, div_1);
    };
    if_block(node, ($$render) => {
      if ((!get(nativeTime) || options().externalLabel) && !options().hideLabel)
        $$render(consequent);
    });
  }
  var node_2 = sibling(node, 2);
  {
    var consequent_1 = ($$anchor2) => {
      var ha_selector = root_15();
      template_effect(() =>
        set_custom_element_data(ha_selector, "id", get(id)),
      );
      template_effect(() =>
        set_custom_element_data(ha_selector, "data-builder-field", get(field)),
      );
      template_effect(
        ($0) => set_custom_element_data(ha_selector, "aria-label", $0),
        [() => get(t)(accessibleLabel())],
      );
      template_effect(() =>
        set_custom_element_data(ha_selector, "aria-invalid", get(invalid)),
      );
      template_effect(() =>
        set_custom_element_data(
          ha_selector,
          "aria-describedby",
          get(described),
        ),
      );
      set_custom_element_data(ha_selector, "tabindex", "0");
      action(
        ha_selector,
        ($$node, $$action_arg) => properties?.($$node, $$action_arg),
        () => ({
          hass: $$props.panel._hass,
          selector: { time: {} },
          label:
            options().hideLabel || options().externalLabel
              ? void 0
              : get(t)($$props.label),
          required: !options().optional,
          value: $$props.value || void 0,
        }),
      );
      event("value-changed", ha_selector, input);
      append($$anchor2, ha_selector);
    };
    var consequent_2 = ($$anchor2) => {
      var select = root_34();
      each(
        select,
        21,
        () => options().choices,
        ([v, name]) => v,
        ($$anchor3, $$item) => {
          var $$array = user_derived(() => to_array(get($$item), 2));
          let v = () => get($$array)[0];
          let name = () => get($$array)[1];
          var option = root_24();
          var text_1 = only_child(option, true);
          var option_value = {};
          template_effect(
            ($0) => {
              set_text(text_1, $0);
              if (option_value !== (option_value = v())) {
                option.value = (option.__value = option_value) ?? "";
              }
            },
            [() => get(t)(name())],
          );
          append($$anchor3, option);
        },
      );
      reset(select);
      var select_value;
      init_select(select);
      template_effect(
        ($0, $1) => {
          set_attribute2(select, "id", get(id));
          set_attribute2(select, "data-builder-field", get(field));
          set_attribute2(select, "aria-label", $0);
          set_attribute2(select, "aria-invalid", get(invalid));
          set_attribute2(select, "aria-describedby", get(described));
          if (select_value !== (select_value = $1)) {
            ((select.value = (select.__value = select_value) ?? ""),
              select_option(select, select_value));
          }
        },
        [
          () => (options().hideLabel ? get(t)($$props.label) : void 0),
          () => String($$props.value),
        ],
      );
      delegated("change", select, input);
      append($$anchor2, select);
    };
    var consequent_3 = ($$anchor2) => {
      var textarea = root_42();
      remove_textarea_child(textarea);
      template_effect(
        ($0, $1) => {
          set_attribute2(textarea, "id", get(id));
          set_attribute2(textarea, "data-builder-field", get(field));
          set_attribute2(textarea, "aria-label", $0);
          set_attribute2(textarea, "aria-invalid", get(invalid));
          set_attribute2(textarea, "aria-describedby", get(described));
          set_value(textarea, $1);
        },
        [
          () => (options().hideLabel ? get(t)($$props.label) : void 0),
          () => String($$props.value),
        ],
      );
      delegated("input", textarea, input);
      append($$anchor2, textarea);
    };
    var alternate = ($$anchor2) => {
      var input_1 = root_5();
      remove_input_defaults(input_1);
      action(
        input_1,
        ($$node, $$action_arg) => validity?.($$node, $$action_arg),
        () =>
          ["startOffset", "endOffset"].includes($$props.key)
            ? get(t)(get(editor).errors[$$props.key] || "")
            : "",
      );
      template_effect(
        ($0, $1) => {
          set_attribute2(input_1, "id", get(id));
          set_attribute2(input_1, "data-builder-field", get(field));
          set_attribute2(input_1, "type", options().type || "text");
          set_attribute2(input_1, "aria-label", $0);
          set_attribute2(input_1, "aria-invalid", get(invalid));
          set_attribute2(input_1, "aria-describedby", get(described));
          set_attribute2(input_1, "min", options().min);
          set_attribute2(input_1, "max", options().max);
          set_attribute2(input_1, "step", options().step);
          set_attribute2(input_1, "placeholder", options().placeholder);
          set_value(input_1, $1);
        },
        [
          () => (options().hideLabel ? get(t)($$props.label) : void 0),
          () => String($$props.value),
        ],
      );
      delegated("input", input_1, input);
      append($$anchor2, input_1);
    };
    if_block(node_2, ($$render) => {
      if (get(nativeTime)) $$render(consequent_1);
      else if (options().choices) $$render(consequent_2, 1);
      else if (options().multiline) $$render(consequent_3, 2);
      else $$render(alternate, -1);
    });
  }
  var node_3 = sibling(node_2, 2);
  {
    let $0 = user_derived(() => ({ ...get(editor).errors }));
    FieldError(node_3, {
      get t() {
        return get(t);
      },
      get key() {
        return $$props.key;
      },
      get fieldPrefix() {
        return get(fieldPrefix);
      },
      get errors() {
        return get($0);
      },
    });
  }
  reset(div);
  append($$anchor, div);
  pop();
}
delegate(["change", "input"]);

// custom_components/occupied/frontend/src/lib/components/shared/SourcePicker.svelte
var root7 = from_html(`<ha-selector></ha-selector>`);
var root_16 = from_html(`<ha-generic-picker></ha-generic-picker>`);
var root_25 = from_html(`<div class="field source-picker"><!> <!></div>`);
function SourcePicker($$anchor, $$props) {
  push($$props, true);
  let error = prop($$props, "error", 3, ""),
    fieldPrefix = prop($$props, "fieldPrefix", 3, "");
  let items = user_derived(() => {
    const items2 = [];
    let group;
    for (const choice of $$props.choices) {
      if (group !== choice.group) {
        group = choice.group;
        items2.push(group);
      }
      items2.push({
        id: choice.value,
        primary: choice.name,
        secondary: choice.entity_id,
        group: choice.group,
      });
    }
    return items2;
  });
  function valueRenderer(id) {
    const headline = document.createElement("span");
    headline.slot = "headline";
    headline.textContent =
      $$props.choices.find((choice) => choice.value === id)?.name || id;
    return headline;
  }
  function rowRenderer(item) {
    const row = document.createElement("ha-combo-box-item");
    const headline = document.createElement("span");
    headline.slot = "headline";
    headline.textContent = item.primary;
    row.append(headline);
    if (item.secondary) {
      const secondary = document.createElement("span");
      secondary.slot = "supporting-text";
      secondary.textContent = item.secondary;
      row.append(secondary);
    }
    const choice = $$props.choices.find((choice2) => choice2.value === item.id);
    if (choice?.value.startsWith("sun:")) {
      const time = document.createElement("span");
      time.slot = "end";
      time.textContent = choice.today_time || $$props.t("unavailable");
      time.title = $$props.t("today");
      time.style.cssText =
        "font-variant-numeric: tabular-nums; white-space: nowrap; text-align: right;";
      row.append(time);
    }
    return row;
  }
  function select(event2) {
    if (!isValueChangedEvent(event2)) {
      return;
    }
    const next2 = isString(event2.detail.value) ? event2.detail.value : "";
    if (next2 && $$props.choices.every((choice) => choice.value !== next2)) {
      return;
    }
    const control = event2.currentTarget;
    control.value = next2 || void 0;
    $$props.onChange(next2);
  }
  var div = root_25();
  var node = child(div);
  {
    var consequent = ($$anchor2) => {
      var ha_selector = root7();
      template_effect(() =>
        set_custom_element_data(
          ha_selector,
          "id",
          `step-${fieldPrefix()}anchor`,
        ),
      );
      template_effect(() =>
        set_custom_element_data(
          ha_selector,
          "data-builder-field",
          `${fieldPrefix()}anchor`,
        ),
      );
      template_effect(
        ($0) => set_custom_element_data(ha_selector, "aria-label", $0),
        [() => $$props.t("relative_to")],
      );
      template_effect(() =>
        set_custom_element_data(
          ha_selector,
          "aria-invalid",
          error() ? "true" : void 0,
        ),
      );
      template_effect(() =>
        set_custom_element_data(
          ha_selector,
          "aria-describedby",
          error() ? `step-error-${fieldPrefix()}anchor` : void 0,
        ),
      );
      action(
        ha_selector,
        ($$node, $$action_arg) => properties?.($$node, $$action_arg),
        () => ({
          hass: $$props.hass,
          value: $$props.value || void 0,
          label: $$props.t("relative_to"),
          selector: {
            select: {
              options: $$props.choices.map((choice) => ({
                value: choice.value,
                label: choice.name,
              })),
              mode: "dropdown",
              custom_value: false,
            },
          },
          required: true,
          invalid: !!error(),
        }),
      );
      event("value-changed", ha_selector, select);
      append($$anchor2, ha_selector);
    };
    var alternate = ($$anchor2) => {
      var ha_generic_picker = root_16();
      template_effect(() =>
        set_custom_element_data(
          ha_generic_picker,
          "id",
          `step-${fieldPrefix()}anchor`,
        ),
      );
      template_effect(() =>
        set_custom_element_data(
          ha_generic_picker,
          "data-builder-field",
          `${fieldPrefix()}anchor`,
        ),
      );
      template_effect(
        ($0) => set_custom_element_data(ha_generic_picker, "aria-label", $0),
        [() => $$props.t("relative_to")],
      );
      template_effect(() =>
        set_custom_element_data(
          ha_generic_picker,
          "aria-invalid",
          error() ? "true" : void 0,
        ),
      );
      template_effect(() =>
        set_custom_element_data(
          ha_generic_picker,
          "aria-describedby",
          error() ? `step-error-${fieldPrefix()}anchor` : void 0,
        ),
      );
      set_custom_element_data(ha_generic_picker, "tabindex", "0");
      action(
        ha_generic_picker,
        ($$node, $$action_arg) => properties?.($$node, $$action_arg),
        () => ({
          hass: $$props.hass,
          value: $$props.value || void 0,
          label: $$props.t("relative_to"),
          searchLabel: $$props.t("search_steps_or_time_sources"),
          placeholder: $$props.t("choose_a_step_or_event"),
          notFoundLabel: $$props.t("time_sources_no_matches"),
          getItems: () => get(items),
          searchKeys: ["primary", "secondary", "id", "group"],
          valueRenderer,
          rowRenderer,
          allowCustomValue: false,
          noSort: true,
          required: true,
          invalid: !!error(),
          errorMessage: $$props.t(error()),
        }),
      );
      event("value-changed", ha_generic_picker, select);
      append($$anchor2, ha_generic_picker);
    };
    if_block(node, ($$render) => {
      if (!customElements.get("ha-generic-picker")) $$render(consequent);
      else $$render(alternate, -1);
    });
  }
  var node_1 = sibling(node, 2);
  {
    let $0 = user_derived(() => ({ anchor: error() }));
    FieldError(node_1, {
      get t() {
        return $$props.t;
      },
      key: "anchor",
      get fieldPrefix() {
        return fieldPrefix();
      },
      get errors() {
        return get($0);
      },
    });
  }
  reset(div);
  append($$anchor, div);
  pop();
}

// custom_components/occupied/frontend/src/lib/components/shared/TimingBoundaryEditor.svelte
var root8 = from_html(`<!> <!>`, 1);
function TimingBoundaryEditor($$anchor, $$props) {
  push($$props, true);
  let boundary2 = user_derived(
    () => new Proxy(required($$props.context.time[$$props.modifier]), {}),
  );
  let fields = user_derived(() => ({
    editor: {
      ...$$props.context.editor,
      errors: Object.fromEntries(
        Object.entries($$props.context.editor.errors)
          .filter(([key2]) => key2.startsWith(`${$$props.modifier}.`))
          .map(([key2, value]) => [
            key2.slice($$props.modifier.length + 1),
            value,
          ]),
      ),
    },
    t: $$props.context.t,
    fieldPrefix: `${$$props.modifier}.`,
    changed: (key2) => $$props.context.changed(`${$$props.modifier}.${key2}`),
  }));
  var fragment = comment();
  var node = first_child(fragment);
  {
    var consequent = ($$anchor2) => {
      EditorField($$anchor2, {
        get panel() {
          return $$props.panel;
        },
        get context() {
          return get(fields);
        },
        key: "start",
        label: "boundary_clock",
        get value() {
          return get(boundary2).start;
        },
        update: (value) => (get(boundary2).start = value),
        options: { type: "time", step: 1, hideLabel: true },
      });
    };
    var alternate = ($$anchor2) => {
      var fragment_2 = root8();
      var node_1 = first_child(fragment_2);
      {
        let $0 = user_derived(() => ({
          choices: solarEvents.map((event2) => [`sun:${event2}`, event2]),
        }));
        EditorField(node_1, {
          get panel() {
            return $$props.panel;
          },
          get context() {
            return get(fields);
          },
          key: "anchor",
          label: "solar_events",
          get value() {
            return get(boundary2).anchor;
          },
          update: (value) => (get(boundary2).anchor = value),
          get options() {
            return get($0);
          },
        });
      }
      var node_2 = sibling(node_1, 2);
      {
        let $0 = user_derived(() => ({
          placeholder: $$props.context.t("signed_offset_example"),
        }));
        EditorField(node_2, {
          get panel() {
            return $$props.panel;
          },
          get context() {
            return get(fields);
          },
          key: "startOffset",
          label: "start_offset",
          get value() {
            return get(boundary2).startOffset;
          },
          update: (value) => (get(boundary2).startOffset = value),
          get options() {
            return get($0);
          },
        });
      }
      append($$anchor2, fragment_2);
    };
    if_block(node, ($$render) => {
      if (get(boundary2).mode === "absolute") $$render(consequent);
      else $$render(alternate, -1);
    });
  }
  append($$anchor, fragment);
  pop();
}

// custom_components/occupied/frontend/src/lib/components/shared/TimingEditor.svelte
var root9 = from_html(
  `<label class="timing-option"><input type="radio"/><span> </span></label>`,
);
var root_17 = from_html(`<button type="button"> </button>`);
var root_26 = from_html(`<div><!> <!> <!></div>`);
var root_35 = from_html(
  `<button type="button" class="text-button svelte-o15vly"> </button>`,
);
var root_43 = from_html(`<button type="button" class="text-button"> </button>`);
var root_52 = from_html(`<!> <!>`, 1);
var root_62 = from_html(`<p class="hint"> </p>`);
var root_7 = from_html(
  `<button type="button" class="icon-button remove-offset svelte-o15vly"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12Z"></path></svg></button>`,
);
var root_8 = from_html(`<!> <!> <!> <!> <!>`, 1);
var root_9 = from_html(
  `<div class="timing-options"><label class="timing-limit-toggle svelte-o15vly"><input type="checkbox" class="switch"/> <span> </span></label> <!></div>`,
);
var root_10 = from_html(
  `<p class="timing-readout" data-timing-explanation="" aria-live="polite"><ha-icon></ha-icon> <span> </span></p>`,
);
var root_11 = from_html(
  `<div data-editor-section="time"><!> <fieldset class="timing-options"><div class="timing-option-row"></div> <!></fieldset> <!> <!> <!></div>`,
);
var $$css2 = {
  hash: "svelte-o15vly",
  code: ".timing-limit-toggle.svelte-o15vly {display:flex;align-items:center;gap:8px;min-height:44px;cursor:pointer;}h4.svelte-o15vly {font-size:14px;margin:0 0 0.5rem;}.remove-offset.svelte-o15vly {width:28px;min-height:28px;padding:4px;}.time-controls-inline.svelte-o15vly {display:flex;align-items:flex-end;flex-wrap:wrap;gap:16px;margin:18px 0;}.time-controls-inline.svelte-o15vly .field {margin:0;}.time-controls-inline.svelte-o15vly > button:where(.svelte-o15vly) {flex:0 0 auto;margin-bottom:7px;}",
};
function TimingEditor($$anchor, $$props) {
  push($$props, true);
  append_styles2($$anchor, $$css2);
  let heading = prop($$props, "heading", 3, "timing"),
    clockLabel = prop($$props, "clockLabel", 3, "start_time_window"),
    windowEndLabel = prop(
      $$props,
      "windowEndLabel",
      3,
      "end_of_window_optional",
    ),
    addWindowEndLabel = prop(
      $$props,
      "addWindowEndLabel",
      3,
      "add_end_of_window",
    ),
    showExplanation = prop($$props, "showExplanation", 3, true),
    explanationSubject = prop($$props, "explanationSubject", 3, "runs"),
    modes = prop($$props, "modes", 19, () => [
      ["absolute", "absolute_time"],
      ["relative", "relative_to"],
    ]);
  let editor = user_derived(() => $$props.context.editor),
    form = user_derived(() => $$props.context.form),
    time = user_derived(() => $$props.context.time),
    t = user_derived(() => $$props.context.t),
    refresh = user_derived(() => $$props.context.refresh),
    changed = user_derived(() => $$props.context.changed);
  let fieldPrefix = user_derived(() => $$props.context.fieldPrefix || "");
  let endTimeVisible = user_derived(
    () =>
      !!(get(time).end || get(editor).showEndTime || get(editor).errors.end),
  );
  let endOffsetVisible = user_derived(
    () =>
      !!(
        get(time).endOffset ||
        get(editor).showEndOffset ||
        get(editor).errors.endOffset
      ),
  );
  let showMaxDuration = state(false);
  let maxDurationVisible = user_derived(
    () =>
      get(showMaxDuration) ||
      (!!get(time).maxDuration &&
        get(time).maxDuration !== get(time).minDuration &&
        durationSeconds(get(time).maxDuration) !==
          durationSeconds(get(time).minDuration || "")) ||
      !!get(editor).errors.maxDuration,
  );
  let choices = user_derived(() => {
    void $$props.context;
    let choices2 = timeSourceChoices(
      $$props.panel.draft,
      $$props.context.stepId,
      $$props.panel.catalog,
      get(t),
      $$props.context.randomId,
    );
    if (
      get(time).anchor &&
      choices2.every((choice) => choice.value !== get(time).anchor)
    ) {
      choices2 = [
        ...choices2,
        {
          value: get(time).anchor,
          name: get(time).anchor,
          group: get(t)("unavailable_sources"),
        },
      ];
    }
    return choices2;
  });
  var div = root_11();
  var node = child(div);
  element(
    node,
    () => ($$props.rangeEdge ? "h4" : "h3"),
    false,
    ($$element, $$anchor2) => {
      attribute_effect(
        $$element,
        () => ({ id: `step-${get(fieldPrefix)}timing-heading`, class: "" }),
        void 0,
        void 0,
        void 0,
        "svelte-o15vly",
      );
      var text2 = text();
      template_effect(($0) => set_text(text2, $0), [() => get(t)(heading())]);
      append($$anchor2, text2);
    },
  );
  var fieldset = sibling(node, 2);
  var div_1 = child(fieldset);
  each(
    div_1,
    21,
    modes,
    ([value, label2]) => value,
    ($$anchor2, $$item) => {
      var $$array = user_derived(() => to_array(get($$item), 2));
      let value = () => get($$array)[0];
      let label2 = () => get($$array)[1];
      var label_1 = root9();
      var input = child(label_1);
      remove_input_defaults(input);
      var span = sibling(input);
      var text_1 = only_child(span, true);
      reset(label_1);
      template_effect(
        ($0) => {
          set_attribute2(input, "name", `step-${get(fieldPrefix)}timing-mode`);
          set_value(input, value());
          set_attribute2(
            input,
            "data-builder-field",
            `${get(fieldPrefix)}mode`,
          );
          set_checked(input, get(time).mode === value());
          set_text(text_1, $0);
        },
        [() => get(t)(label2())],
      );
      delegated("change", input, (event2) => {
        if (
          !(
            /* SAFETY: This handler is attached to the control whose native element type is asserted here. */
            event2.currentTarget.checked
          )
        ) {
          return;
        }
        get(time).mode = value();
        if (value() === "relative" && !get(time).anchor) {
          get(time).anchor = "sun:sunrise";
        }
        if (value() === "duration") {
          get(time).minDuration ||= "1h";
          get(time).maxDuration ||= get(time).minDuration;
        }
        get(changed)("mode");
        $$props.panel.shadowRoot
          .querySelector(
            `[data-builder-field="${CSS.escape(get(fieldPrefix))}mode"]:checked`,
          )
          ?.focus();
      });
      append($$anchor2, label_1);
    },
  );
  reset(div_1);
  var node_1 = sibling(div_1, 2);
  {
    let $0 = user_derived(() => ({ ...get(editor).errors }));
    FieldError(node_1, {
      get t() {
        return get(t);
      },
      key: "mode",
      get fieldPrefix() {
        return get(fieldPrefix);
      },
      get errors() {
        return get($0);
      },
    });
  }
  reset(fieldset);
  var node_2 = sibling(fieldset, 2);
  {
    var consequent_2 = ($$anchor2) => {
      var div_2 = root_26();
      let classes;
      var node_3 = child(div_2);
      {
        let $0 = user_derived(() =>
          $$props.rangeEdge
            ? `${$$props.rangeEdge}_${get(endTimeVisible) ? "between" : "at"}`
            : clockLabel(),
        );
        let $1 = user_derived(() =>
          $$props.rangeEdge && get(endTimeVisible) ? clockLabel() : void 0,
        );
        let $2 = user_derived(() => ({
          type: "time",
          step: 1,
          externalLabel: !!$$props.rangeEdge,
        }));
        EditorField(node_3, {
          get panel() {
            return $$props.panel;
          },
          get context() {
            return $$props.context;
          },
          key: "start",
          get label() {
            return get($0);
          },
          get accessibleLabel() {
            return get($1);
          },
          get value() {
            return get(time).start;
          },
          update: (value) => (get(time).start = value),
          get options() {
            return get($2);
          },
        });
      }
      var node_4 = sibling(node_3, 2);
      {
        var consequent = ($$anchor3) => {
          var button = root_17();
          let classes_1;
          var text_2 = only_child(button, true);
          template_effect(
            ($0) => {
              button.disabled = $$props.panel.busy;
              classes_1 = set_class(
                button,
                1,
                "svelte-o15vly",
                null,
                classes_1,
                { "text-button": !$$props.rangeEdge },
              );
              set_text(text_2, $0);
            },
            [() => get(t)(addWindowEndLabel())],
          );
          delegated("click", button, () => {
            get(time).end = get(time).start;
            get(editor).showEndTime = true;
            get(changed)("end");
            get(refresh)("end");
          });
          append($$anchor3, button);
        };
        if_block(node_4, ($$render) => {
          if (!get(endTimeVisible)) $$render(consequent);
        });
      }
      var node_5 = sibling(node_4, 2);
      {
        var consequent_1 = ($$anchor3) => {
          {
            let $0 = user_derived(() =>
              $$props.rangeEdge ? "and" : windowEndLabel(),
            );
            let $1 = user_derived(() =>
              $$props.rangeEdge ? windowEndLabel() : void 0,
            );
            let $2 = user_derived(() => ({
              type: "time",
              step: 1,
              optional: true,
              externalLabel: !!$$props.rangeEdge,
            }));
            EditorField($$anchor3, {
              get panel() {
                return $$props.panel;
              },
              get context() {
                return $$props.context;
              },
              key: "end",
              get label() {
                return get($0);
              },
              get accessibleLabel() {
                return get($1);
              },
              get value() {
                return get(time).end;
              },
              update: (value) => {
                get(time).end = value;
                if (!value) {
                  get(editor).showEndTime = false;
                }
              },
              get options() {
                return get($2);
              },
            });
          }
        };
        if_block(node_5, ($$render) => {
          if (get(endTimeVisible)) $$render(consequent_1);
        });
      }
      reset(div_2);
      template_effect(
        () =>
          (classes = set_class(div_2, 1, "svelte-o15vly", null, classes, {
            "time-controls-inline": !!$$props.rangeEdge,
          })),
      );
      append($$anchor2, div_2);
    };
    var consequent_4 = ($$anchor2) => {
      var fragment_2 = root_52();
      var node_6 = first_child(fragment_2);
      {
        let $0 = user_derived(() =>
          get(maxDurationVisible)
            ? "minimum_window_duration"
            : "window_duration",
        );
        let $1 = user_derived(() => get(time).minDuration || "");
        EditorField(node_6, {
          get panel() {
            return $$props.panel;
          },
          get context() {
            return $$props.context;
          },
          key: "minDuration",
          get label() {
            return get($0);
          },
          get value() {
            return get($1);
          },
          update: (value) => {
            if (!get(maxDurationVisible)) {
              get(time).maxDuration = value;
            }
            get(time).minDuration = value;
          },
          options: { placeholder: "1h" },
        });
      }
      var node_7 = sibling(node_6, 2);
      {
        var consequent_3 = ($$anchor3) => {
          {
            const trailing = ($$anchor4) => {
              var button_1 = root_35();
              var text_3 = only_child(button_1, true);
              template_effect(
                ($02) => {
                  button_1.disabled = $$props.panel.busy;
                  set_text(text_3, $02);
                },
                [() => get(t)("remove_maximum_window_duration")],
              );
              delegated("click", button_1, () => {
                get(time).maxDuration = "";
                set2(showMaxDuration, false);
                get(changed)("maxDuration");
                get(refresh)("minDuration");
              });
              append($$anchor4, button_1);
            };
            let $0 = user_derived(() => get(time).maxDuration || "");
            EditorField($$anchor3, {
              get panel() {
                return $$props.panel;
              },
              get context() {
                return $$props.context;
              },
              key: "maxDuration",
              label: "maximum_window_duration",
              get value() {
                return get($0);
              },
              update: (value) => {
                get(time).maxDuration = value;
                if (!value) {
                  set2(showMaxDuration, false);
                }
              },
              options: { placeholder: "2h", optional: true },
              trailing,
              $$slots: { trailing: true },
            });
          }
        };
        var alternate = ($$anchor3) => {
          var button_2 = root_43();
          var text_4 = only_child(button_2, true);
          template_effect(
            ($0) => {
              button_2.disabled = $$props.panel.busy;
              set_text(text_4, $0);
            },
            [() => get(t)("add_randomness")],
          );
          delegated("click", button_2, () => {
            get(time).maxDuration = get(time).minDuration;
            set2(showMaxDuration, true);
            get(changed)("maxDuration");
            get(refresh)("maxDuration");
          });
          append($$anchor3, button_2);
        };
        if_block(node_7, ($$render) => {
          if (get(maxDurationVisible)) $$render(consequent_3);
          else $$render(alternate, -1);
        });
      }
      append($$anchor2, fragment_2);
    };
    var consequent_8 = ($$anchor2) => {
      var fragment_4 = root_8();
      var node_8 = first_child(fragment_4);
      SourcePicker(
        node_8,
        spread_props(() => ({
          hass: $$props.panel._hass,
          choices: get(choices),
          value: get(time).anchor,
          t: get(t),
          error: get(editor).errors.anchor,
          fieldPrefix: get(fieldPrefix),
          onChange: (value) => {
            get(time).anchor = value;
            if (!get(editor).existing && value.startsWith("step:")) {
              const parent = stepEntries(
                $$props.panel.draft,
                $$props.panel.catalog,
                $$props.panel.t,
              ).find((step) => step.id === value.slice(5));
              if (parent) {
                get(form).days = [...parent.days];
              }
            }
            if (!get(editor).existing && value.startsWith("random:")) {
              const parent = randomEntries($$props.panel.draft).find(
                (entry) => entry.id === value.slice(7),
              );
              if (parent) {
                get(form).days = [...parent.days];
              }
            }
            get(changed)("anchor");
            const picker = $$props.panel.shadowRoot.querySelector(
              `[data-builder-field="${CSS.escape(get(fieldPrefix))}anchor"]`,
            );
            if (picker && $$props.panel.shadowRoot.activeElement !== picker) {
              picker.focus();
            }
          },
        })),
      );
      var node_9 = sibling(node_8, 2);
      {
        var consequent_5 = ($$anchor3) => {
          var p = root_62();
          var text_5 = only_child(p, true);
          template_effect(
            ($0) => set_text(text_5, $0),
            [() => get(t)("random_relative_start_hint")],
          );
          append($$anchor3, p);
        };
        var d = user_derived(() => get(time).anchor.startsWith("random:"));
        if_block(node_9, ($$render) => {
          if (get(d)) $$render(consequent_5);
        });
      }
      var node_10 = sibling(node_9, 2);
      {
        var consequent_6 = ($$anchor3) => {
          var p_1 = root_62();
          var text_6 = only_child(p_1, true);
          template_effect(
            ($0) => set_text(text_6, $0),
            [() => get(t)("ha_time_source_hint")],
          );
          append($$anchor3, p_1);
        };
        var d_1 = user_derived(() => get(time).anchor.startsWith("entity:"));
        if_block(node_10, ($$render) => {
          if (get(d_1)) $$render(consequent_6);
        });
      }
      var node_11 = sibling(node_10, 2);
      {
        let $0 = user_derived(() =>
          get(endOffsetVisible) ? "start_offset" : "offset",
        );
        let $1 = user_derived(() => ({
          placeholder: $$props.context.t("offset_example"),
        }));
        EditorField(node_11, {
          get panel() {
            return $$props.panel;
          },
          get context() {
            return $$props.context;
          },
          key: "startOffset",
          get label() {
            return get($0);
          },
          get value() {
            return get(time).startOffset;
          },
          update: (value) => (get(time).startOffset = value),
          get options() {
            return get($1);
          },
        });
      }
      var node_12 = sibling(node_11, 2);
      {
        var consequent_7 = ($$anchor3) => {
          {
            const trailing = ($$anchor4) => {
              var button_3 = root_7();
              template_effect(
                ($0, $1) => {
                  set_attribute2(button_3, "aria-label", $0);
                  set_attribute2(button_3, "title", $1);
                  button_3.disabled = $$props.panel.busy;
                },
                [
                  () => get(t)("remove_end_offset"),
                  () => get(t)("remove_end_offset"),
                ],
              );
              delegated("click", button_3, () => {
                get(time).endOffset = "";
                get(editor).showEndOffset = false;
                get(changed)("endOffset");
                get(refresh)("startOffset");
              });
              append($$anchor4, button_3);
            };
            EditorField($$anchor3, {
              get panel() {
                return $$props.panel;
              },
              get context() {
                return $$props.context;
              },
              key: "endOffset",
              label: "end_offset",
              get value() {
                return get(time).endOffset;
              },
              update: (value) => (get(time).endOffset = value),
              options: {},
              trailing,
              $$slots: { trailing: true },
            });
          }
        };
        var alternate_1 = ($$anchor3) => {
          var button_4 = root_17();
          var text_7 = only_child(button_4, true);
          template_effect(
            ($0) => {
              button_4.disabled = $$props.panel.busy;
              set_text(text_7, $0);
            },
            [() => get(t)("add_randomness")],
          );
          delegated("click", button_4, () => {
            get(editor).showEndOffset = true;
            get(refresh)("endOffset");
          });
          append($$anchor3, button_4);
        };
        if_block(node_12, ($$render) => {
          if (get(endOffsetVisible)) $$render(consequent_7);
          else $$render(alternate_1, -1);
        });
      }
      append($$anchor2, fragment_4);
    };
    var d_2 = user_derived(() => modes().some(([mode]) => mode === "relative"));
    var alternate_2 = ($$anchor2) => {
      var p_2 = root_62();
      var text_8 = only_child(p_2, true);
      template_effect(
        ($0) => set_text(text_8, $0),
        [() => get(t)("random_relative_end_hint")],
      );
      append($$anchor2, p_2);
    };
    if_block(node_2, ($$render) => {
      if (get(time).mode === "absolute") $$render(consequent_2);
      else if (get(time).mode === "duration") $$render(consequent_4, 1);
      else if (get(d_2)) $$render(consequent_8, 2);
      else $$render(alternate_2, -1);
    });
  }
  var node_13 = sibling(node_2, 2);
  {
    var consequent_10 = ($$anchor2) => {
      var fragment_6 = comment();
      var node_14 = first_child(fragment_6);
      each(
        node_14,
        16,
        () => [
          ["latestAt", "no_later_than"],
          ["onlyBefore", "only_run_before"],
        ],
        ([modifier, label2]) => modifier,
        ($$anchor3, $$item) => {
          var $$array_1 = user_derived(() => to_array($$item, 2));
          let modifier = () => get($$array_1)[0];
          let label2 = () => get($$array_1)[1];
          const key2 = user_derived(modifier);
          var div_3 = root_9();
          var label_2 = child(div_3);
          var input_1 = child(label_2);
          remove_input_defaults(input_1);
          var span_1 = sibling(input_1, 2);
          var text_9 = only_child(span_1, true);
          reset(label_2);
          var node_15 = sibling(label_2, 2);
          {
            var consequent_9 = ($$anchor4) => {
              TimingBoundaryEditor($$anchor4, {
                get panel() {
                  return $$props.panel;
                },
                get context() {
                  return $$props.context;
                },
                get modifier() {
                  return get(key2);
                },
              });
            };
            if_block(node_15, ($$render) => {
              if (get(time)[get(key2)]) $$render(consequent_9);
            });
          }
          reset(div_3);
          template_effect(
            ($0, $1) => {
              set_attribute2(input_1, "data-builder-field", get(key2));
              set_checked(input_1, $0);
              set_text(text_9, $1);
            },
            [() => Boolean(get(time)[get(key2)]), () => get(t)(label2())],
          );
          delegated("change", input_1, (event2) => {
            get(time)[get(key2)] = event2.currentTarget.checked
              ? {
                  mode: "absolute",
                  start: "18:00",
                  anchor: "sun:sunrise",
                  startOffset: "0s",
                }
              : void 0;
            for (const field of Object.keys(get(editor).errors)) {
              if (field.startsWith(`${get(key2)}.`)) {
                delete get(editor).errors[field];
              }
            }
            get(changed)(get(key2));
          });
          append($$anchor3, div_3);
        },
      );
      append($$anchor2, fragment_6);
    };
    if_block(node_13, ($$render) => {
      if ($$props.context.stepId !== void 0 && get(time).mode === "relative")
        $$render(consequent_10);
    });
  }
  var node_16 = sibling(node_13, 2);
  {
    var consequent_11 = ($$anchor2) => {
      var p_3 = root_10();
      var ha_icon = child(p_3);
      set_custom_element_data(ha_icon, "icon", "mdi:clock-outline");
      set_custom_element_data(ha_icon, "aria-hidden", "true");
      var span_2 = sibling(ha_icon, 2);
      var text_10 = only_child(span_2, true);
      reset(p_3);
      template_effect(
        ($0) => set_text(text_10, $0),
        [
          () =>
            timingExplanation(get(time), {
              entries: [
                ...stepEntries(
                  $$props.panel.draft,
                  $$props.panel.catalog,
                  $$props.panel.t,
                ),
                ...randomEntries(
                  $$props.panel.draft,
                  $$props.panel.catalog,
                ).map((entry) => ({
                  id: `random:${entry.id}`,
                  name: entry.name,
                })),
              ],
              t: get(t),
              sources: $$props.panel.catalog.time_sources,
              locale: $$props.panel._hass.locale,
              days: get(form).days,
              subject: explanationSubject(),
              includeHints: explanationSubject() === "runs",
            }),
        ],
      );
      append($$anchor2, p_3);
    };
    if_block(node_16, ($$render) => {
      if (showExplanation()) $$render(consequent_11);
    });
  }
  reset(div);
  template_effect(() =>
    set_attribute2(
      fieldset,
      "aria-labelledby",
      `step-${get(fieldPrefix)}timing-heading`,
    ),
  );
  append($$anchor, div);
  pop();
}
delegate(["change", "click"]);

// custom_components/occupied/frontend/src/lib/components/shared/EntityRow.svelte
var root10 = from_html(`<span class="entity-name svelte-1oqxmbq"> </span>`);
var root_18 = from_html(
  `<ha-selector></ha-selector> <button type="button" class="icon-button svelte-1oqxmbq">\xD7</button>`,
  1,
);
var root_27 = from_html(
  `<button type="button" role="menuitem" tabindex="-1"> </button>`,
);
var root_36 = from_html(
  `<button type="button" class="icon-button property-menu-trigger svelte-1oqxmbq" aria-haspopup="menu"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"></path></svg></button> <div class="step-actions-menu" popover="auto" role="menu" tabindex="-1"></div>`,
  1,
);
var root_44 = from_html(`<state-badge></state-badge>`);
var root_53 = from_html(
  `<div class="entity-property svelte-1oqxmbq"><div class="field svelte-1oqxmbq"><div class="property-control svelte-1oqxmbq" role="group"><!>  <ha-selector></ha-selector></div> <!></div> <button type="button" class="icon-button remove-property svelte-1oqxmbq">\xD7</button></div>`,
);
var root_63 = from_html(
  `<div><div class="entity-target svelte-1oqxmbq"><!> <!></div> <!></div>`,
);
var $$css3 = {
  hash: "svelte-1oqxmbq",
  code: '.entity-row.svelte-1oqxmbq {margin-bottom:16px;min-width:0;}.entity-row.entity-warning.svelte-1oqxmbq {background:color-mix(\n      in srgb,\n      var(--warning-color, #ffa600) 10%,\n      var(--card-background-color, #fff)\n    );}.entity-target.svelte-1oqxmbq,\n  .entity-property.svelte-1oqxmbq {display:grid;grid-template-columns:minmax(0, 1fr) 36px 36px;align-items:center;gap:8px;}ha-selector.svelte-1oqxmbq,\n  .entity-name.svelte-1oqxmbq,\n  .field.svelte-1oqxmbq {min-width:0;}.entity-name.svelte-1oqxmbq {overflow-wrap:anywhere;}.entity-property.svelte-1oqxmbq {margin-top:8px;}.entity-property.svelte-1oqxmbq .field:where(.svelte-1oqxmbq) {margin:0;max-width:none;}.property-control.svelte-1oqxmbq {display:flex;align-items:center;gap:12px;min-width:0;}.property-control.svelte-1oqxmbq state-badge:where(.svelte-1oqxmbq) {flex:0 0 24px;width:24px;height:24px;}.property-control.svelte-1oqxmbq ha-selector:where(.svelte-1oqxmbq) {flex:1;}\n\n  /* HA\u2019s RGB selector adds this spacing as an inner input margin. */.entity-property[data-property="rgbColor"].svelte-1oqxmbq ha-selector:where(.svelte-1oqxmbq) {--ha-space-1: 0px;}.property-menu-trigger.svelte-1oqxmbq {grid-column:3;}.entity-row.svelte-1oqxmbq .icon-button:where(.svelte-1oqxmbq) {width:36px;height:36px;padding:4px;border:0;background:transparent;}ha-selector.svelte-1oqxmbq {display:block;}',
};
function EntityRow($$anchor, $$props) {
  push($$props, true);
  append_styles2($$anchor, $$css3);
  let readOnlyTarget = prop($$props, "readOnlyTarget", 3, false);
  let form = user_derived(() => $$props.context.form),
    t = user_derived(() => $$props.context.t),
    editor = user_derived(() => $$props.context.editor);
  let menuOpen = state(false);
  let trigger = state(void 0);
  let menu = state(void 0);
  let row;
  let unresolved = user_derived(() => {
    void $$props.context;
    const state2 = $$props.panel._hass.states?.[$$props.entity]?.state;
    return [void 0, "unknown", "unavailable"].includes(state2);
  });
  let conflict = user_derived(() => {
    void $$props.context;
    return (
      ($$props.panel.runConditionForm
        ? $$props.panel.runConditionForm.enabled &&
          $$props.panel.runConditionForm.offEntities.includes($$props.entity)
        : $$props.panel.draft.run_condition?.off_entities?.includes(
            $$props.entity,
          )) ?? false
    );
  });
  let fieldPrefix = user_derived(() => $$props.context.fieldPrefix || "");
  let name = user_derived(() =>
    entityName($$props.panel.catalog, $$props.entity),
  );
  let settings = user_derived(
    () => get(form).entitySettings?.[$$props.entity] || emptyEntitySettings(),
  );
  let brightness = user_derived(() =>
    canSetBrightness($$props.entity, get(form).action),
  );
  let brightnessState = user_derived(() => ({
    entity_id: $$props.entity,
    state: "on",
    attributes: {
      brightness:
        get(settings).rawBrightness ??
        Math.max(
          1,
          Math.min(
            255,
            Math.round(((Number(get(settings).brightness) || 0) * 255) / 100),
          ),
        ),
      ...(get(settings).rgbColor && { rgb_color: get(settings).rgbColor }),
    },
  }));
  let field = user_derived(() => `entitySettings.${$$props.entity}`);
  let light = user_derived(() => $$props.entity.startsWith("light."));
  let menuId = user_derived(
    () => `entity-properties-${get(fieldPrefix)}${$$props.entity}`,
  );
  let fields = user_derived(() => [
    {
      key: "brightness",
      label: get(t)("entity_brightness"),
      available: get(brightness),
      value: get(settings).brightness,
      initial: "100",
      selector: { number: { min: 1, max: 100, step: 1, mode: "slider" } },
    },
    {
      key: "rgbColor",
      label: get(t)("entity_color"),
      available: get(brightness),
      value: get(settings).rgbColor,
      initial: [255, 255, 255],
      selector: { color_rgb: {} },
    },
    {
      key: "colorTemp",
      label: get(t)("entity_color_temp"),
      available: get(brightness),
      value: get(settings).colorTemp,
      initial: "3000",
      selector: { number: { min: 1, max: 1e5, step: 1, mode: "box" } },
    },
    {
      key: "transition",
      label: get(t)("entity_transition"),
      available: get(light),
      value: get(settings).transition,
      initial: "1",
      selector: { number: { min: 0, max: 604800, step: 0.1, mode: "box" } },
    },
  ]);
  function setValue(key2, value) {
    if (key2 === "rgbColor") {
      updateEntityColor(
        get(form),
        $$props.entity,
        Array.isArray(value) ? value : void 0,
      );
    } else {
      updateEntitySetting(
        get(form),
        $$props.entity,
        key2,
        isString(value) ? value : "",
      );
    }
    $$props.context.changed(`${get(field)}.${key2}`);
  }
  function closeMenu() {
    get(menu)?.hidePopover();
    set2(menuOpen, false);
    get(trigger)?.focus();
  }
  function positionMenu() {
    if (!get(menu)?.matches(":popover-open") || !get(trigger)) {
      return;
    }
    const anchor = get(trigger).getBoundingClientRect();
    const bounds = get(menu).getBoundingClientRect();
    get(menu).style.left =
      `${Math.max(16, Math.min(anchor.right - bounds.width, window.innerWidth - bounds.width - 16))}px`;
    get(menu).style.top =
      `${Math.max(16, Math.min(anchor.bottom + 8, window.innerHeight - bounds.height - 16))}px`;
  }
  function openMenu(last = false) {
    if (!get(menu)) {
      return;
    }
    get(menu).showPopover();
    set2(menuOpen, true);
    positionMenu();
    const items = [...get(menu).querySelectorAll("button:not(:disabled)")];
    (last ? items.at(-1) : items[0])?.focus({ preventScroll: true });
  }
  function menuKeydown(event2) {
    if (!get(menu)) {
      return;
    }
    const items = [...get(menu).querySelectorAll("button:not(:disabled)")];
    const index2 = items.indexOf($$props.panel.shadowRoot.activeElement);
    if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event2.key)) {
      event2.preventDefault();
      let next2 =
        (index2 + (event2.key === "ArrowDown" ? 1 : -1) + items.length) %
        items.length;
      if (event2.key === "Home") {
        next2 = 0;
      } else if (event2.key === "End") {
        next2 = items.length - 1;
      }
      items[next2]?.focus();
    } else if (event2.key === "Escape" || event2.key === "Tab") {
      if (event2.key === "Escape") {
        event2.preventDefault();
      }
      closeMenu();
    }
  }
  var div = root_63();
  event("resize", $window, positionMenu);
  event("scroll", $window, positionMenu);
  let classes;
  var div_1 = child(div);
  var node = child(div_1);
  {
    var consequent = ($$anchor2) => {
      var span = root10();
      var text2 = only_child(span, true);
      template_effect(() => set_text(text2, get(name)));
      append($$anchor2, span);
    };
    var alternate = ($$anchor2) => {
      var fragment = root_18();
      var ha_selector = first_child(fragment);
      template_effect(
        ($0) => set_custom_element_data(ha_selector, "aria-label", $0),
        [() => `${get(t)("entity")}: ${get(name)}`],
      );
      template_effect(() =>
        set_custom_element_data(
          ha_selector,
          "data-builder-field",
          `${get(fieldPrefix)}entity.${$$props.entity}`,
        ),
      );
      set_class(ha_selector, 1, "svelte-1oqxmbq");
      action(
        ha_selector,
        ($$node, $$action_arg) => properties?.($$node, $$action_arg),
        () => ({
          hass: $$props.panel._hass,
          selector: { entity: { filter: { domain: ["light", "switch"] } } },
          value: $$props.entity,
          required: true,
          narrow: $$props.panel.hasAttribute("narrow"),
        }),
      );
      var button = sibling(ha_selector, 2);
      template_effect(
        ($0) => set_attribute2(button, "aria-label", $0),
        [() => `${get(t)("remove_entity")}: ${get(name)}`],
      );
      event("value-changed", ha_selector, (event2) => {
        if (!isValueChangedEvent(event2)) {
          return;
        }
        const value = event2.detail.value;
        if (isString(value) && value) {
          $$props.replace(value);
        } else {
          $$props.remove();
        }
        event2.currentTarget.value = $$props.entity;
      });
      delegated("click", button, function (...$$args) {
        $$props.remove?.apply(this, $$args);
      });
      append($$anchor2, fragment);
    };
    if_block(node, ($$render) => {
      if (readOnlyTarget()) $$render(consequent);
      else $$render(alternate, -1);
    });
  }
  var node_1 = sibling(node, 2);
  {
    var consequent_1 = ($$anchor2) => {
      var fragment_1 = root_36();
      var button_1 = first_child(fragment_1);
      bind_this(
        button_1,
        ($$value) => set2(trigger, $$value),
        () => get(trigger),
      );
      var div_2 = sibling(button_1, 2);
      each(
        div_2,
        21,
        () => get(fields).filter((item) => item.available),
        (item) => item.key,
        ($$anchor3, item) => {
          var button_2 = root_27();
          var text_1 = only_child(button_2, true);
          template_effect(
            ($0) => {
              button_2.disabled = $0;
              set_text(text_1, get(item).label);
            },
            [() => Boolean(get(item).value)],
          );
          delegated("click", button_2, () => {
            closeMenu();
            flushSync(() => setValue(get(item).key, get(item).initial));
            row
              .querySelector(
                `[data-property="${CSS.escape(get(item).key)}"] ha-selector`,
              )
              ?.focus();
          });
          append($$anchor3, button_2);
        },
      );
      reset(div_2);
      bind_this(
        div_2,
        ($$value) => set2(menu, $$value),
        () => get(menu),
      );
      template_effect(
        ($0, $1, $2) => {
          set_attribute2(button_1, "aria-label", $0);
          set_attribute2(button_1, "title", $1);
          set_attribute2(button_1, "aria-expanded", get(menuOpen));
          set_attribute2(button_1, "aria-controls", get(menuId));
          set_attribute2(div_2, "id", get(menuId));
          set_attribute2(div_2, "aria-label", $2);
        },
        [
          () => `${get(t)("entity_add_property")}: ${get(name)}`,
          () => get(t)("entity_add_property"),
          () => get(t)("entity_add_property"),
        ],
      );
      delegated("click", button_1, () =>
        get(menuOpen) ? closeMenu() : openMenu(),
      );
      delegated("keydown", button_1, (event2) => {
        if (!(event2.key === "ArrowDown" || event2.key === "ArrowUp")) {
          return;
        }
        event2.preventDefault();
        openMenu(event2.key === "ArrowUp");
      });
      event("toggle", div_2, (event2) =>
        set2(menuOpen, event2.newState === "open"),
      );
      delegated("keydown", div_2, menuKeydown);
      append($$anchor2, fragment_1);
    };
    if_block(node_1, ($$render) => {
      if (get(light)) $$render(consequent_1);
    });
  }
  reset(div_1);
  var node_2 = sibling(div_1, 2);
  each(
    node_2,
    17,
    () => get(fields).filter((item) => item.available && !!item.value),
    (item) => item.key,
    ($$anchor2, item) => {
      const fieldKey = user_derived(() => `${get(field)}.${get(item).key}`);
      var div_3 = root_53();
      var div_4 = child(div_3);
      var div_5 = child(div_4);
      var node_3 = child(div_5);
      {
        var consequent_2 = ($$anchor3) => {
          var state_badge = root_44();
          set_custom_element_data(state_badge, "aria-hidden", "true");
          set_class(state_badge, 1, "svelte-1oqxmbq");
          action(
            state_badge,
            ($$node, $$action_arg) => properties?.($$node, $$action_arg),
            () => ({
              hass: $$props.panel._hass,
              stateObj: get(brightnessState),
              stateColor: true,
              overrideIcon: "mdi:lightbulb",
            }),
          );
          append($$anchor3, state_badge);
        };
        if_block(node_3, ($$render) => {
          if (get(item).key === "brightness") $$render(consequent_2);
        });
      }
      var ha_selector_1 = sibling(node_3, 2);
      set_custom_element_data(ha_selector_1, "tabindex", "0");
      template_effect(() =>
        set_custom_element_data(ha_selector_1, "aria-label", get(item).label),
      );
      template_effect(() =>
        set_custom_element_data(
          ha_selector_1,
          "data-builder-field",
          `${get(fieldPrefix)}${get(fieldKey)}`,
        ),
      );
      template_effect(() =>
        set_custom_element_data(
          ha_selector_1,
          "aria-invalid",
          get(editor).errors[get(fieldKey)] ? "true" : void 0,
        ),
      );
      template_effect(() =>
        set_custom_element_data(
          ha_selector_1,
          "aria-describedby",
          get(editor).errors[get(fieldKey)]
            ? `step-error-${get(fieldPrefix)}${get(fieldKey)}`
            : void 0,
        ),
      );
      set_class(ha_selector_1, 1, "svelte-1oqxmbq");
      action(
        ha_selector_1,
        ($$node, $$action_arg) => properties?.($$node, $$action_arg),
        () => ({
          hass: $$props.panel._hass,
          label: ["brightness", "rgbColor"].includes(get(item).key)
            ? void 0
            : get(item).label,
          required: false,
          selector: get(item).selector,
          value:
            get(item).key === "rgbColor"
              ? get(item).value
              : Number(get(item).value),
        }),
      );
      reset(div_5);
      var node_4 = sibling(div_5, 2);
      {
        let $0 = user_derived(() => ({ ...get(editor).errors }));
        FieldError(node_4, {
          get t() {
            return get(t);
          },
          get key() {
            return get(fieldKey);
          },
          get fieldPrefix() {
            return get(fieldPrefix);
          },
          get errors() {
            return get($0);
          },
        });
      }
      reset(div_4);
      var button_3 = sibling(div_4, 2);
      reset(div_3);
      template_effect(
        ($0, $1) => {
          set_attribute2(div_3, "data-property", get(item).key);
          set_attribute2(div_5, "aria-label", get(item).label);
          set_attribute2(button_3, "aria-label", $0);
          set_attribute2(button_3, "title", $1);
        },
        [
          () =>
            get(t)("entity_remove_property").replace(
              "{property}",
              () => get(item).label,
            ),
          () =>
            get(t)("entity_remove_property").replace(
              "{property}",
              () => get(item).label,
            ),
        ],
      );
      event("value-changed", ha_selector_1, (event2) => {
        if (!isValueChangedEvent(event2)) {
          return;
        }
        const value = event2.detail.value;
        if (get(item).key === "rgbColor") {
          if (
            Array.isArray(value) &&
            value.length === 3 &&
            value.every((channel) => isNumber(channel))
          ) {
            setValue(get(item).key, value);
          }
        } else if (value == null || isNumber(value)) {
          setValue(get(item).key, value == null ? "" : String(value));
        }
      });
      delegated("click", button_3, () => {
        setValue(get(item).key);
        get(trigger)?.focus();
      });
      append($$anchor2, div_3);
    },
  );
  reset(div);
  bind_this(
    div,
    ($$value) => (row = $$value),
    () => row,
  );
  template_effect(() => {
    classes = set_class(div, 1, "entity-row svelte-1oqxmbq", null, classes, {
      "entity-warning": get(unresolved) || get(conflict),
    });
    set_attribute2(div, "aria-invalid", get(conflict) ? "true" : void 0);
    set_attribute2(div, "data-entity-row", $$props.entity);
  });
  append($$anchor, div);
  pop();
}
delegate(["click", "keydown"]);

// custom_components/occupied/frontend/src/lib/components/shared/EntitiesEditor.svelte
var root11 = from_html(`<span class="step-warning-message"> </span>`);
var root_19 = from_html(`<p class="entity-conflict-message" role="alert"></p>`);
var root_28 = from_html(`<ha-selector></ha-selector>`);
var root_37 = from_html(`<button type="button"> </button>`);
var root_45 = from_html(`<!> <!>`, 1);
var root_54 = from_html(`<p class="hint"> </p>`);
var root_64 = from_html(
  `<div data-editor-section="entities"><h4> </h4> <!> <!> <!> <!></div>`,
);
function EntitiesEditor($$anchor, $$props) {
  push($$props, true);
  let label2 = prop($$props, "label", 3, "entities_label"),
    readOnlyTargets = prop($$props, "readOnlyTargets", 3, false);
  let editor = user_derived(() => $$props.context.editor),
    form = user_derived(() => $$props.context.form),
    t = user_derived(() => $$props.context.t),
    changed = user_derived(() => $$props.context.changed);
  let fieldPrefix = user_derived(() => $$props.context.fieldPrefix || "");
  let conflicts = user_derived(() =>
    get(form).entities.filter((entity) =>
      $$props.panel.runConditionForm
        ? $$props.panel.runConditionForm.enabled &&
          $$props.panel.runConditionForm.offEntities.includes(entity)
        : $$props.panel.draft.run_condition?.off_entities?.includes(entity),
    ),
  );
  let adding = state(false);
  let domains = user_derived(() => {
    if (get(form).kind === "scene") {
      return ["scene"];
    }
    return ["cover", "remote"].includes(get(form).kind)
      ? [get(form).kind]
      : ["light", "switch"];
  });
  var div = root_64();
  let classes;
  var h4 = child(div);
  var text2 = only_child(h4, true);
  var node = sibling(h4, 2);
  {
    var consequent = ($$anchor2) => {
      var p = root_19();
      each(
        p,
        20,
        () => get(conflicts),
        (entity) => entity,
        ($$anchor3, entity) => {
          var span = root11();
          var text_1 = only_child(span, true);
          template_effect(
            ($0) => set_text(text_1, $0),
            [
              () =>
                get(t)("off_entity_action_conflict").replace(
                  "{entity}",
                  () => entity,
                ),
            ],
          );
          append($$anchor3, span);
        },
      );
      reset(p);
      append($$anchor2, p);
    };
    if_block(node, ($$render) => {
      if (get(conflicts).length > 0) $$render(consequent);
    });
  }
  var node_1 = sibling(node, 2);
  {
    var consequent_3 = ($$anchor2) => {
      var fragment = root_45();
      var node_2 = first_child(fragment);
      each(
        node_2,
        16,
        () => get(form).entities,
        (entity) => entity,
        ($$anchor3, entity) => {
          EntityRow($$anchor3, {
            get panel() {
              return $$props.panel;
            },
            get context() {
              return $$props.context;
            },
            get entity() {
              return entity;
            },
            get readOnlyTarget() {
              return readOnlyTargets();
            },
            replace: (value) => {
              if (value === entity || get(form).entities.includes(value)) {
                return;
              }
              setActionEntities(
                get(form),
                get(form).entities.map((id) => (id === entity ? value : id)),
              );
              get(changed)("entities");
            },
            remove: () => {
              setActionEntities(
                get(form),
                get(form).entities.filter((id) => id !== entity),
              );
              get(changed)("entities");
            },
          });
        },
      );
      var node_3 = sibling(node_2, 2);
      {
        var consequent_2 = ($$anchor3) => {
          var fragment_2 = comment();
          var node_4 = first_child(fragment_2);
          {
            var consequent_1 = ($$anchor4) => {
              var ha_selector = root_28();
              set_custom_element_data(ha_selector, "tabindex", "0");
              template_effect(
                ($0) => set_custom_element_data(ha_selector, "aria-label", $0),
                [() => get(t)("add_entity")],
              );
              template_effect(() =>
                set_custom_element_data(
                  ha_selector,
                  "data-builder-field",
                  `${get(fieldPrefix)}entities`,
                ),
              );
              template_effect(() =>
                set_custom_element_data(
                  ha_selector,
                  "aria-invalid",
                  get(editor).errors.entities ? "true" : void 0,
                ),
              );
              template_effect(() =>
                set_custom_element_data(
                  ha_selector,
                  "aria-describedby",
                  get(editor).errors.entities
                    ? `step-error-${get(fieldPrefix)}entities`
                    : void 0,
                ),
              );
              action(
                ha_selector,
                ($$node, $$action_arg) => properties?.($$node, $$action_arg),
                () => ({
                  hass: $$props.panel._hass,
                  selector: {
                    entity: {
                      filter: { domain: ["light", "switch"] },
                      exclude_entities: get(form).entities,
                    },
                  },
                  value: "",
                  label: get(t)("add_entity"),
                  narrow: $$props.panel.hasAttribute("narrow"),
                }),
              );
              event("value-changed", ha_selector, (event2) => {
                if (
                  !isValueChangedEvent(event2) ||
                  !isString(event2.detail.value) ||
                  !event2.detail.value
                ) {
                  return;
                }
                setActionEntities(get(form), [
                  ...get(form).entities,
                  event2.detail.value,
                ]);
                event2.currentTarget.value = "";
                set2(adding, false);
                get(changed)("entities");
              });
              append($$anchor4, ha_selector);
            };
            var alternate = ($$anchor4) => {
              var button = root_37();
              var text_2 = only_child(button, true);
              template_effect(
                ($0) => set_text(text_2, $0),
                [() => get(t)("add_entity")],
              );
              delegated("click", button, () => {
                flushSync(() => set2(adding, true));
                focusEditor($$props.panel, `${get(fieldPrefix)}entities`);
              });
              append($$anchor4, button);
            };
            if_block(node_4, ($$render) => {
              if (get(adding) || get(form).entities.length === 0)
                $$render(consequent_1);
              else $$render(alternate, -1);
            });
          }
          append($$anchor3, fragment_2);
        };
        if_block(node_3, ($$render) => {
          if (!readOnlyTargets()) $$render(consequent_2);
        });
      }
      append($$anchor2, fragment);
    };
    var alternate_1 = ($$anchor2) => {
      var ha_selector_1 = root_28();
      set_class(ha_selector_1, 1, "entity-native-selector");
      template_effect(() =>
        set_custom_element_data(
          ha_selector_1,
          "data-builder-field",
          `${get(fieldPrefix)}entities`,
        ),
      );
      template_effect(
        ($0) => set_custom_element_data(ha_selector_1, "aria-label", $0),
        [() => get(t)(label2())],
      );
      template_effect(() =>
        set_custom_element_data(
          ha_selector_1,
          "aria-invalid",
          get(editor).errors.entities ? "true" : void 0,
        ),
      );
      template_effect(() =>
        set_custom_element_data(
          ha_selector_1,
          "aria-describedby",
          get(editor).errors.entities
            ? `step-error-${get(fieldPrefix)}entities`
            : void 0,
        ),
      );
      action(
        ha_selector_1,
        ($$node, $$action_arg) => properties?.($$node, $$action_arg),
        () => ({
          hass: $$props.panel._hass,
          selector: {
            entity: {
              multiple: get(form).kind !== "scene",
              ...(get(form).kind !== "service" && {
                filter: { domain: get(domains) },
              }),
            },
          },
          value:
            get(form).kind === "scene"
              ? get(form).entities[0] || ""
              : get(form).entities,
          required: true,
          narrow: $$props.panel.hasAttribute("narrow"),
        }),
      );
      event("value-changed", ha_selector_1, (event2) => {
        if (!isValueChangedEvent(event2)) {
          return;
        }
        event2.currentTarget.value = event2.detail.value;
        const value = event2.detail.value;
        if (Array.isArray(value)) {
          get(form).entities = value;
        } else {
          get(form).entities = isString(value) && value ? [value] : [];
        }
        get(changed)("entities");
      });
      append($$anchor2, ha_selector_1);
    };
    if_block(node_1, ($$render) => {
      if (get(form).kind === "entities") $$render(consequent_3);
      else $$render(alternate_1, -1);
    });
  }
  var node_5 = sibling(node_1, 2);
  {
    let $0 = user_derived(() => ({ ...get(editor).errors }));
    FieldError(node_5, {
      get t() {
        return get(t);
      },
      key: "entities",
      get fieldPrefix() {
        return get(fieldPrefix);
      },
      get errors() {
        return get($0);
      },
    });
  }
  var node_6 = sibling(node_5, 2);
  {
    var consequent_4 = ($$anchor2) => {
      var p_1 = root_54();
      var text_3 = only_child(p_1, true);
      template_effect(
        ($0) => set_text(text_3, $0),
        [() => get(t)("custom_entity_hint")],
      );
      append($$anchor2, p_1);
    };
    var d = user_derived(
      () =>
        get(form).kind === "entities" &&
        get(form).entities.some((id) => !/^(light|switch)\./.test(id)),
    );
    if_block(node_6, ($$render) => {
      if (get(d)) $$render(consequent_4);
    });
  }
  reset(div);
  template_effect(
    ($0) => {
      classes = set_class(div, 1, "", null, classes, {
        "entity-conflict":
          get(form).kind !== "entities" && get(conflicts).length > 0,
      });
      set_text(text2, $0);
    },
    [() => get(t)(label2())],
  );
  append($$anchor, div);
  pop();
}
delegate(["click"]);

// custom_components/occupied/frontend/src/lib/utils/services.ts
function serviceOptions(catalog, entities, current = "") {
  const values = /* @__PURE__ */ new Set([
    "homeassistant.turn_on",
    "homeassistant.turn_off",
    "homeassistant.toggle",
  ]);
  for (const [domain, services] of Object.entries(catalog.services)) {
    for (const [service, description] of Object.entries(services)) {
      const target = description.target?.entity;
      if (!target) {
        continue;
      }
      const filters = Array.isArray(target) ? target : [target];
      if (
        entities.every((entity) =>
          filters.some((filter) => {
            const domains = filter.domain;
            return (
              !domains ||
              (Array.isArray(domains) ? domains : [domains]).includes(
                entity.split(".", 1)[0],
              )
            );
          }),
        )
      ) {
        values.add(`${domain}.${service}`);
      }
    }
  }
  if (current) {
    values.add(current);
  }
  return [...values]
    .sort((a, b) => a.localeCompare(b))
    .map((value) => {
      const [domain, service] = value.split(".", 2);
      const name = catalog.services[domain]?.[service]?.name;
      return { value, label: name ? `${value} \u2014 ${name}` : value };
    });
}
function serviceExample(description) {
  return Object.fromEntries(
    Object.entries(description?.fields || {}).flatMap(([key2, field]) =>
      field.required && field.example !== void 0
        ? [[key2, structuredClone(field.example)]]
        : [],
    ),
  );
}
function emptyServiceData(data) {
  try {
    const value = JSON.parse(data);
    return (
      value !== null &&
      isObject(value) &&
      !Array.isArray(value) &&
      Object.keys(value).length === 0
    );
  } catch {
    return false;
  }
}

// custom_components/occupied/frontend/src/lib/utils/action-kind.ts
function changeActionKind(form, value, confirmReplace) {
  const kind = value === "turn_on" || value === "turn_off" ? "entities" : value;
  if (kind === "custom" && form.kind !== "custom") {
    const errors = actionErrors(form);
    if (Object.keys(errors).length > 0) {
      if (form.entities.length === 0 && form.kind === "entities") {
        form.customYaml ||= customExample;
        form.kind = "custom";
        return {};
      }
      return errors;
    }
    if (!form.customYaml) {
      const source2 =
        form.kind === "entities" ? mappedControl(form) : buildAction(form);
      form.customYaml = actionYaml(source2);
      form.customAccepted = form.customYaml;
      form.customActions = [source2];
    }
    form.kind = "custom";
    return {};
  }
  if (form.kind === "custom" && kind !== "custom") {
    const accepted =
      form.customAccepted === form.customYaml &&
      form.customActions?.length === 1
        ? simpleMapping(form.customActions[0])
        : void 0;
    const next2 = accepted ? actionForm(accepted) : void 0;
    const compatible =
      next2 &&
      next2.kind === kind &&
      (kind !== "entities" || next2.action === value);
    if (compatible) {
      delete form.entitySettings;
      Object.assign(form, next2);
      delete form.customYaml;
      delete form.customAccepted;
      delete form.customActions;
      return {};
    }
    if (!confirmReplace("custom_yaml_replace_confirm")) {
      return {};
    }
  }
  if (form.kind !== kind) {
    setActionEntities(form, acceptedEntities(kind, form.entities));
    delete form.entitySettings;
  }
  form.kind = kind;
  if (!(kind === "entities" && ["turn_on", "turn_off"].includes(value))) {
    delete form.stagger;
  }
  if (kind === "entities") {
    form.action = value;
    if (value === "turn_off" && form.entitySettings) {
      for (const entity of Object.keys(form.entitySettings)) {
        updateEntitySetting(form, entity, "brightness", "");
        updateEntitySetting(form, entity, "colorTemp", "");
        updateEntityColor(form, entity);
      }
    }
  }
  if (kind === "service" && !form.service.includes(".")) {
    form.service = `homeassistant.${form.action}`;
  }
  if (
    kind === "remote" &&
    !["remote.turn_on", "remote.turn_off"].includes(form.service)
  ) {
    form.service = `remote.${form.action === "turn_off" ? "turn_off" : "turn_on"}`;
  }
  if (
    kind === "cover" &&
    coverActions.every(([action2]) => action2 !== form.service)
  ) {
    form.service = "cover.open_cover";
  }
  return {};
}
function acceptedEntities(kind, entities) {
  if (kind === "service") {
    return [...entities];
  }
  const domains = {
    entities: ["light", "switch"],
    cover: ["cover"],
    remote: ["remote"],
    scene: ["scene"],
  };
  const accepted = entities.filter((entity) =>
    lookup(domains, kind)?.includes(entity.split(".", 1)[0]),
  );
  return kind === "scene" ? accepted.slice(0, 1) : accepted;
}

// custom_components/occupied/frontend/src/lib/components/shared/ActionEditor.svelte
var root12 = from_html(`<p class="entity-conflict-message" role="alert"> </p>`);
var root_110 = from_html(
  `<div><ha-code-editor></ha-code-editor> <!></div> <!> <p class="hint"> </p>`,
  1,
);
var root_29 = from_html(`<ha-selector></ha-selector> <!>`, 1);
var root_38 = from_html(`<ha-selector></ha-selector> <p class="hint"> </p>`, 1);
var root_46 = from_html(`<!> <!>`, 1);
var root_55 = from_html(
  `<!> <!> <p class="hint"> </p> <p class="hint"> </p>`,
  1,
);
var root_65 = from_html(`<p> </p>`);
var root_72 = from_html(`<p> <code> </code></p>`);
var root_82 = from_html(`<dt><code> </code> </dt> <dd><!> <!></dd>`, 1);
var root_92 = from_html(`<button type="button"> </button>`);
var root_102 = from_html(
  `<div class="service-fields"><h4> </h4> <dl></dl> <!></div>`,
);
var root_112 = from_html(
  `<div data-editor-section="action"><h3> </h3> <!> <!> <!> <!> <!> <!> <!> <!></div>`,
);
var $$css4 = {
  hash: "svelte-10b0fum",
  code: "ha-code-editor.svelte-10b0fum {display:block;width:100%;margin:8px 0;--code-mirror-height: 280px;--code-mirror-max-height: 60vh;}",
};
function ActionEditor($$anchor, $$props) {
  push($$props, true);
  append_styles2($$anchor, $$css4);
  let heading = prop($$props, "heading", 3, "action"),
    kindLabel = prop($$props, "kindLabel", 3, "step_type"),
    entityLabel = prop($$props, "entityLabel", 3, "entities_label"),
    hideEntities = prop($$props, "hideEntities", 3, false);
  let form = user_derived(() => $$props.context.form),
    t = user_derived(() => $$props.context.t);
  let customConflicts = user_derived(() => {
    if (get(form).kind !== "custom") {
      return [];
    }
    let extras = $$props.panel.draft.run_condition?.off_entities ?? [];
    if ($$props.panel.runConditionForm) {
      extras = $$props.panel.runConditionForm.enabled
        ? $$props.panel.runConditionForm.offEntities
        : [];
    }
    return managedOffEntities(
      {
        steps: { action: { timing: {}, ...actionFormTargets(get(form)) } },
      },
      extras,
    );
  });
  let serviceDescription = user_derived(() => {
    const [domain, service] = get(form).service.split(".", 2);
    return $$props.panel.catalog.services[domain]?.[service];
  });
  let example = user_derived(() => serviceExample(get(serviceDescription)));
  var div = root_112();
  var h3 = child(div);
  var text2 = only_child(h3, true);
  var node = sibling(h3, 2);
  {
    let $0 = user_derived(() =>
      get(form).kind === "entities" ? get(form).action : get(form).kind,
    );
    EditorField(node, {
      get panel() {
        return $$props.panel;
      },
      get context() {
        return $$props.context;
      },
      key: "kind",
      get label() {
        return kindLabel();
      },
      get value() {
        return get($0);
      },
      update: (value) => {
        const errors = changeActionKind(get(form), value, (message) =>
          globalThis.confirm(get(t)(message)),
        );
        $$props.context.setErrors(errors);
      },
      options: {
        hideLabel: true,
        choices: [
          ["turn_on", "turn_on_lights_switches"],
          ["turn_off", "turn_off_lights_switches"],
          ["cover", "control_covers"],
          ["remote", "remote_activity_action"],
          ["service", "entity_service_action"],
          ["scene", "activate_home_assistant_scene"],
          ["custom", "custom_yaml"],
        ],
        render: true,
      },
    });
  }
  var node_1 = sibling(node, 2);
  {
    var consequent = ($$anchor2) => {
      EntitiesEditor($$anchor2, {
        get panel() {
          return $$props.panel;
        },
        get context() {
          return $$props.context;
        },
        get label() {
          return entityLabel();
        },
      });
    };
    if_block(node_1, ($$render) => {
      if (get(form).kind !== "custom" && !hideEntities()) $$render(consequent);
    });
  }
  var node_2 = sibling(node_1, 2);
  {
    var consequent_1 = ($$anchor2) => {
      var fragment_1 = root_110();
      var div_1 = first_child(fragment_1);
      let classes;
      var ha_code_editor = child(div_1);
      set_custom_element_data(ha_code_editor, "role", "group");
      template_effect(
        ($0) => set_custom_element_data(ha_code_editor, "aria-label", $0),
        [() => get(t)("action_yaml")],
      );
      template_effect(() =>
        set_custom_element_data(
          ha_code_editor,
          "aria-describedby",
          $$props.context.editor.errors.customYaml
            ? `step-error-${$$props.context.fieldPrefix || ""}customYaml`
            : void 0,
        ),
      );
      template_effect(() =>
        set_custom_element_data(
          ha_code_editor,
          "data-builder-field",
          `${$$props.context.fieldPrefix || ""}customYaml`,
        ),
      );
      set_custom_element_data(ha_code_editor, "dir", "ltr");
      set_class(ha_code_editor, 1, "svelte-10b0fum");
      action(
        ha_code_editor,
        ($$node, $$action_arg) => properties?.($$node, $$action_arg),
        () => ({
          mode: "yaml",
          value: get(form).customYaml || "",
          linewrap: true,
        }),
      );
      var node_3 = sibling(ha_code_editor, 2);
      each(
        node_3,
        16,
        () => get(customConflicts),
        (entity) => entity,
        ($$anchor3, entity) => {
          var p = root12();
          var text_1 = only_child(p, true);
          template_effect(
            ($0) => set_text(text_1, $0),
            [
              () =>
                get(t)("off_entity_action_conflict").replace(
                  "{entity}",
                  () => entity,
                ),
            ],
          );
          append($$anchor3, p);
        },
      );
      reset(div_1);
      var node_4 = sibling(div_1, 2);
      {
        let $0 = user_derived(() => $$props.context.fieldPrefix || "");
        let $1 = user_derived(() => ({ ...$$props.context.editor.errors }));
        FieldError(node_4, {
          get t() {
            return get(t);
          },
          key: "customYaml",
          get fieldPrefix() {
            return get($0);
          },
          get errors() {
            return get($1);
          },
        });
      }
      var p_1 = sibling(node_4, 2);
      var text_2 = only_child(p_1, true);
      template_effect(
        ($0) => {
          classes = set_class(div_1, 1, "", null, classes, {
            "entity-conflict": get(customConflicts).length > 0,
          });
          ha_code_editor.dir = ha_code_editor.dir;
          set_text(text_2, $0);
        },
        [() => get(t)("custom_yaml_hint")],
      );
      event("value-changed", ha_code_editor, (event2) => {
        if (!isValueChangedEvent(event2) || !isString(event2.detail.value)) {
          return;
        }
        get(form).customYaml = event2.detail.value;
        $$props.context.changed("customYaml");
      });
      append($$anchor2, fragment_1);
    };
    if_block(node_2, ($$render) => {
      if (get(form).kind === "custom") $$render(consequent_1);
    });
  }
  var node_5 = sibling(node_2, 2);
  {
    var consequent_2 = ($$anchor2) => {
      var fragment_2 = root_29();
      var ha_selector = first_child(fragment_2);
      template_effect(() =>
        set_custom_element_data(
          ha_selector,
          "data-builder-field",
          `${$$props.context.fieldPrefix || ""}service`,
        ),
      );
      template_effect(
        ($0) => set_custom_element_data(ha_selector, "aria-label", $0),
        [() => get(t)("service")],
      );
      template_effect(() =>
        set_custom_element_data(
          ha_selector,
          "aria-invalid",
          $$props.context.editor.errors.service ? "true" : void 0,
        ),
      );
      template_effect(() =>
        set_custom_element_data(
          ha_selector,
          "aria-describedby",
          $$props.context.editor.errors.service
            ? `step-error-${$$props.context.fieldPrefix || ""}service`
            : void 0,
        ),
      );
      action(
        ha_selector,
        ($$node, $$action_arg) => properties?.($$node, $$action_arg),
        () => ({
          hass: $$props.panel._hass,
          label: get(t)("service"),
          required: true,
          value: get(form).service,
          selector: {
            select: {
              options: serviceOptions(
                $$props.panel.catalog,
                get(form).entities,
                get(form).service,
              ),
              custom_value: true,
            },
          },
        }),
      );
      var node_6 = sibling(ha_selector, 2);
      {
        let $0 = user_derived(() => $$props.context.fieldPrefix || "");
        let $1 = user_derived(() => ({ ...$$props.context.editor.errors }));
        FieldError(node_6, {
          get t() {
            return get(t);
          },
          key: "service",
          get fieldPrefix() {
            return get($0);
          },
          get errors() {
            return get($1);
          },
        });
      }
      event("value-changed", ha_selector, (event2) => {
        if (
          !isValueChangedEvent(event2) ||
          (event2.detail.value != null && !isString(event2.detail.value))
        ) {
          return;
        }
        get(form).service = event2.detail.value || "";
        $$props.context.changed("service");
      });
      append($$anchor2, fragment_2);
    };
    if_block(node_5, ($$render) => {
      if (get(form).kind === "service") $$render(consequent_2);
    });
  }
  var node_7 = sibling(node_5, 2);
  {
    var consequent_4 = ($$anchor2) => {
      var fragment_3 = root_46();
      var node_8 = first_child(fragment_3);
      EditorField(node_8, {
        get panel() {
          return $$props.panel;
        },
        get context() {
          return $$props.context;
        },
        key: "service",
        label: "remote_command",
        get value() {
          return get(form).service;
        },
        update: (value) => (get(form).service = value),
        options: {
          choices: [
            ["remote.turn_on", "start_activity"],
            ["remote.turn_off", "turn_off"],
          ],
          render: true,
        },
      });
      var node_9 = sibling(node_8, 2);
      {
        var consequent_3 = ($$anchor3) => {
          var fragment_4 = root_38();
          var ha_selector_1 = first_child(fragment_4);
          template_effect(() =>
            set_custom_element_data(
              ha_selector_1,
              "data-builder-field",
              `${$$props.context.fieldPrefix || ""}activity`,
            ),
          );
          template_effect(
            ($0) => set_custom_element_data(ha_selector_1, "aria-label", $0),
            [() => get(t)("remote_activity")],
          );
          action(
            ha_selector_1,
            ($$node, $$action_arg) => properties?.($$node, $$action_arg),
            () => ({
              hass: $$props.panel._hass,
              label: get(t)("remote_activity"),
              selector: {
                select: {
                  options: remoteActivities(
                    $$props.panel.catalog,
                    get(form).entities,
                  ),
                  custom_value: true,
                },
              },
              value: get(form).activity,
            }),
          );
          var p_2 = sibling(ha_selector_1, 2);
          var text_3 = only_child(p_2, true);
          template_effect(
            ($0) => set_text(text_3, $0),
            [() => get(t)("remote_default_activity_hint")],
          );
          event("value-changed", ha_selector_1, (event2) => {
            if (
              !isValueChangedEvent(event2) ||
              (event2.detail.value != null && !isString(event2.detail.value))
            ) {
              return;
            }
            get(form).activity = event2.detail.value || "";
            $$props.context.changed("activity");
          });
          append($$anchor3, fragment_4);
        };
        if_block(node_9, ($$render) => {
          if (get(form).service === "remote.turn_on") $$render(consequent_3);
        });
      }
      append($$anchor2, fragment_3);
    };
    if_block(node_7, ($$render) => {
      if (get(form).kind === "remote") $$render(consequent_4);
    });
  }
  var node_10 = sibling(node_7, 2);
  {
    var consequent_7 = ($$anchor2) => {
      var fragment_5 = root_55();
      var node_11 = first_child(fragment_5);
      {
        let $0 = user_derived(() => ({ choices: coverActions, render: true }));
        EditorField(node_11, {
          get panel() {
            return $$props.panel;
          },
          get context() {
            return $$props.context;
          },
          key: "service",
          label: "cover_action",
          get value() {
            return get(form).service;
          },
          update: (value) => (get(form).service = value),
          get options() {
            return get($0);
          },
        });
      }
      var node_12 = sibling(node_11, 2);
      {
        var consequent_5 = ($$anchor3) => {
          EditorField($$anchor3, {
            get panel() {
              return $$props.panel;
            },
            get context() {
              return $$props.context;
            },
            key: "position",
            label: "position",
            get value() {
              return get(form).position;
            },
            update: (value) => (get(form).position = value),
            options: { type: "number", min: 0, max: 100, step: 1 },
          });
        };
        var consequent_6 = ($$anchor3) => {
          EditorField($$anchor3, {
            get panel() {
              return $$props.panel;
            },
            get context() {
              return $$props.context;
            },
            key: "tiltPosition",
            label: "tilt_position",
            get value() {
              return get(form).tiltPosition;
            },
            update: (value) => (get(form).tiltPosition = value),
            options: { type: "number", min: 0, max: 100, step: 1 },
          });
        };
        if_block(node_12, ($$render) => {
          if (get(form).service === "cover.set_cover_position")
            $$render(consequent_5);
          else if (get(form).service === "cover.set_cover_tilt_position")
            $$render(consequent_6, 1);
        });
      }
      var p_3 = sibling(node_12, 2);
      var text_4 = only_child(p_3, true);
      var p_4 = sibling(p_3, 2);
      var text_5 = only_child(p_4, true);
      template_effect(
        ($0, $1) => {
          set_text(text_4, $0);
          set_text(text_5, $1);
        },
        [
          () => get(t)("cover_position_hint"),
          () => get(t)("cover_schedule_hint"),
        ],
      );
      append($$anchor2, fragment_5);
    };
    if_block(node_10, ($$render) => {
      if (get(form).kind === "cover") $$render(consequent_7);
    });
  }
  var node_13 = sibling(node_10, 2);
  {
    var consequent_8 = ($$anchor2) => {
      EditorField($$anchor2, {
        get panel() {
          return $$props.panel;
        },
        get context() {
          return $$props.context;
        },
        key: "data",
        label: "service_data",
        get value() {
          return get(form).data;
        },
        update: (value) => (get(form).data = value),
        options: { multiline: true },
      });
    };
    if_block(node_13, ($$render) => {
      if (get(form).kind === "scene" || get(form).kind === "service")
        $$render(consequent_8);
    });
  }
  var node_14 = sibling(node_13, 2);
  {
    var consequent_12 = ($$anchor2) => {
      var div_2 = root_102();
      var h4 = child(div_2);
      var text_6 = only_child(h4, true);
      var dl = sibling(h4, 2);
      each(
        dl,
        21,
        () => Object.entries(get(serviceDescription)?.fields || {}),
        ([key2, field]) => key2,
        ($$anchor3, $$item) => {
          var $$array = user_derived(() => to_array(get($$item), 2));
          let key2 = () => get($$array)[0];
          let field = () => get($$array)[1];
          var fragment_9 = root_82();
          var dt = first_child(fragment_9);
          var code = child(dt);
          var text_7 = only_child(code, true);
          var text_8 = sibling(code, 1, true);
          reset(dt);
          var dd = sibling(dt, 2);
          var node_15 = child(dd);
          {
            var consequent_9 = ($$anchor4) => {
              var p_5 = root_65();
              var text_9 = only_child(p_5, true);
              template_effect(() => set_text(text_9, field().description));
              append($$anchor4, p_5);
            };
            if_block(node_15, ($$render) => {
              if (field().description) $$render(consequent_9);
            });
          }
          var node_16 = sibling(node_15, 2);
          {
            var consequent_10 = ($$anchor4) => {
              var p_6 = root_72();
              var text_10 = child(p_6);
              var code_1 = sibling(text_10);
              var text_11 = only_child(code_1, true);
              reset(p_6);
              template_effect(
                ($0, $1) => {
                  set_text(text_10, `${$0 ?? ""}: `);
                  set_text(text_11, $1);
                },
                [
                  () => get(t)("field_example"),
                  () => JSON.stringify(field().example),
                ],
              );
              append($$anchor4, p_6);
            };
            if_block(node_16, ($$render) => {
              if (field().example !== void 0) $$render(consequent_10);
            });
          }
          reset(dd);
          template_effect(
            ($0) => {
              set_text(text_7, key2());
              set_text(text_8, $0);
            },
            [
              () =>
                field().required ? ` \xB7 ${get(t)("required_field")}` : "",
            ],
          );
          append($$anchor3, fragment_9);
        },
      );
      reset(dl);
      var node_17 = sibling(dl, 2);
      {
        var consequent_11 = ($$anchor3) => {
          var button = root_92();
          var text_12 = only_child(button, true);
          template_effect(
            ($0, $1) => {
              button.disabled = $0;
              set_text(text_12, $1);
            },
            [
              () => !emptyServiceData(get(form).data),
              () => get(t)("insert_service_example"),
            ],
          );
          delegated("click", button, () => {
            if (!emptyServiceData(get(form).data)) {
              return;
            }
            get(form).data = JSON.stringify(get(example), null, 2);
            $$props.context.changed("data");
          });
          append($$anchor3, button);
        };
        var d = user_derived(() => Object.keys(get(example)).length > 0);
        if_block(node_17, ($$render) => {
          if (get(d)) $$render(consequent_11);
        });
      }
      reset(div_2);
      template_effect(
        ($0) => set_text(text_6, $0),
        [() => get(t)("service_fields")],
      );
      append($$anchor2, div_2);
    };
    var d_1 = user_derived(
      () =>
        get(form).kind === "service" &&
        Object.keys(get(serviceDescription)?.fields || {}).length > 0,
    );
    if_block(node_14, ($$render) => {
      if (get(d_1)) $$render(consequent_12);
    });
  }
  reset(div);
  template_effect(($0) => set_text(text2, $0), [() => get(t)(heading())]);
  append($$anchor, div);
  pop();
}
delegate(["click"]);

// node_modules/.pnpm/cn@0.5.2/node_modules/cn/dist/tables.js
var P = 48;
var U = (s, o = 0) => {
  const out = new Int32Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i) - P - o;
  return out;
};
var PS = (counts) => {
  const out = new Int32Array(counts.length + 1);
  for (let i = 0; i < counts.length; i++) out[i + 1] = out[i] + counts[i];
  return out;
};
var DZ = (s) => {
  const out = new Int32Array(s.length);
  let a = 0;
  for (let i = 0; i < s.length; i++) {
    const z = s.charCodeAt(i) - P;
    a += (z >>> 1) ^ -(z & 1);
    out[i] = a;
  }
  return out;
};
var GROUP_COUNT = 384;
var customValidatorNames = [];
var edgeStart = PS(
  U(
    "E0500002005282000000002000150000020021820000011200000003022202000300004200120000200420001200021200301200010400162000010000220021010:2192001200220012000220012000200200200400010200040000000000400200108200110100000022010313000162002000020020012020080213000228200000000082000000000120002000120020020040101020300130001001010",
  ),
);
var labelStart = PS(
  U(
    ":11111111211111119311546544411119731869:671397415686432441111111111161114151214313433415:78311132233313187211117221449443411141111151152226611131111112212518142224214215421421542142424242516171151615616347111111111197911327451111111111111111111113134714133513411111311111111111111111111112444411111342312715245411117:3",
  ),
);
var labelText =
  "@containerabcdefghinlmoprstunderlineviawzccentlignnimatespectuto-colsrowsaglorightnessckdrop-sisbcontrastfiltergrayscalehue-rotateinvertopacityslurrightnessaturateepia-coniclinearpositionradialsizeockurrderttom-belrstxyespacing-xyaretoursorlnt-umnsendspantartainentrasteividerop-shadowurationcorationlay-xyasendillexontromlter-featuresstretchapr-xyayscaleidow-colsrowsue-rotatedentlinesetvert-beringsxyeshadoweiadingftnest-clamp-imageabein-lrstxyskx--b-coniclpositionrsizet-x-y-fromto-fromto-inearfromto-fromto-adialfromto-fromtofromtofromtofromtoblockhinlinew-screenesblockhinlinewbjectpacityrutlinederigin-offsetbelrstxyesrspective-originaceholderioghtng-offsettateundedw-xyz-belrstlreseslr-endspantartaturatecepiahizekewpace-taleroll-xyz-barmpbelrstxyesbelrstxyes-thumbrackadowrink-xyxyartrokeabextora-shadowpckingnsformitionlate-xyz-offsetill-changeoom";
var edgeTarget = (() => {
  const N = edgeStart.length - 1;
  const sizes = new Int32Array(N);
  for (let i = N - 1; i >= 0; i--) {
    let s = 1;
    let c = i + 1;
    for (let k = edgeStart[i]; k < edgeStart[i + 1]; k++) {
      s += sizes[c];
      c += sizes[c];
    }
    sizes[i] = s;
  }
  const out = new Int32Array(edgeStart[N]);
  let e = 0;
  for (let i = 0; i < N; i++) {
    let c = i + 1;
    for (let k = edgeStart[i]; k < edgeStart[i + 1]; k++) {
      out[e++] = c;
      c += sizes[c];
    }
  }
  return out;
})();
var nodeGroup = U(
  "02000000000000900<=0?000B000F00F00\u014FI0J0LNPRTVX0000]_a00000000000000000000000rst0000000z\u014F00000000000\x85\u014F000\x880000\u014F000000\x900000\x970000000000000000000000000000000000000000000000000000\xCB000000000000000000000\xDE000000000000000000\xF00000000\xF80\xF9\xFA\xFB\xFC\xFD\xFE\xFF\u0100\u0101\u0102\u0103\u0104\u0105\u0106000000000000000000000000000000000000000000\u01270\u0128\u012A00000000000000000000\u013C\u013D00000\u016C000000",
  1,
);
var vlistPat = PS(U("123333359346463635126536711576"));
var vlistOps = U(
  "93203242332583253248325D>E?F@03263243255B:032523853:0325B:8GA032542H<C=12727B:0328432553;D>E?3257D>032585:0325B:;0328B:032",
);
var vlistRef = U(
  "012113445661666666789111:5;;;;;;;;444;;;:62999<1161=62>>?61:21@ABCD4446996:64E:::;:?::64:F114GHHIHHHHIHH1HH1HH1HHHHHH::EEJ4444::EE4444441691;644444114244444:;K6666555555555555555999666664444444444444444444444226?6:66644L9M?D:111::::6DE199",
);
var vlistGroup = DZ(
  "020200202020020020020020020020200200200200200200200002020202001003040106000200200200200200200200200200200200200200200200200200200200200200200200200200200200020020020020020020002020200202002002002002002002002002002020002002020020200220200200200200200200200200200200020020020000200020002000200200200020020020002000200200200020020202002020202000200200020022000200200020020002002000200220002002000200W0Z00020020002002020002002000200g0j0002002000200200020020002002000200200020020002000200002000002002002002002000200020000200002002002002002002002020020020200200200200200200200200202020020020020020020020020002002002020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020002002002002002002000200200200200200200200200200020202020002000200020002002002002000020200200",
);
var nodeVlist = (() => {
  const out = /* @__PURE__ */ new Int32Array(319).fill(-1);
  const A = DZ(
    "02422242:222222242224222242442222222422222244442242226224222426222422442462222422622222222626222462242622422622422424242422222222422222222242422222222222222222622442224222222222222224424442262222222222222222222226224222424242422224422422422222",
  );
  const V = DZ(
    "02222222222222222222202222222222222222222222221422222222222222222222222222222222222Y\\222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222221422222222222222222222222222222222222222\u013F\u0142222222222222222222",
  );
  for (let i = 0; i < A.length; i++) out[A[i]] = V[i];
  return out;
})();
var SETS =
  "container |break-after- all auto avoid avoid-page column left page right|break-before- all auto avoid avoid-page column left page right|break-inside-a uto void void-column void-page|box-decoration- clone slice|box- border content| contents flow-root hidden table table-caption table-cell table-column table-column-group table-footer-group table-header-group table-row table-row-group| not-sr-only sr-only|float- end left none right start|clear- both end left none right start|isolat e ion-auto|overflow- auto clip hidden scroll visible|overflow-x- auto clip hidden scroll visible|overflow-y- auto clip hidden scroll visible|overscroll- auto contain none|overscroll-x- auto contain none|overscroll-y- auto contain none| absolute fixed relative static sticky| collapse invisible visible|justify- around baseline between center center-safe end end-safe evenly normal start stretch|justify-items- center center-safe end end-safe normal start stretch|justify-self- auto center center-safe end end-safe start stretch|items- baseline baseline-last center center-safe end end-safe start stretch|self- auto baseline baseline-last center center-safe end end-safe start stretch|place-content- around baseline between center center-safe end end-safe evenly start stretch|place-items- baseline center center-safe end end-safe start stretch|place-self- auto center center-safe end end-safe start stretch| antialiased subpixel-antialiased| italic not-italic|normal-nums |ordinal |slashed-zero | lining-nums oldstyle-nums| proportional-nums tabular-nums| diagonal-fractions stacked-fractions| no-underline overline| capitalize lowercase normal-case uppercase|truncate |whitespace- break-spaces normal nowrap pre pre-line pre-wrap|break- all keep normal words|wrap- anywhere break-word normal|hyphens- auto manual none|mix-blend- color color-burn color-dodge darken difference exclusion hard-light hue lighten luminosity multiply normal overlay plus-darker plus-lighter saturation screen soft-light|table- auto fixed|caption- bottom top|backface- hidden visible|appearance- auto none|scheme- dark light light-dark normal only-dark only-light|field-sizing- content fixed|pointer-events- auto none|resize  -none -x -y|snap- align-none center end start|snap- always normal|snap- both none x y|snap- mandatory proximity|touch- auto manipulation none|touch-pan- left right x|touch-pan- down up y|touch-pinch-zoom |select- all auto none text|forced-color-adjust- auto none| normal size| baseline bottom middle sub super text-bottom text-top top| bounce none ping pulse spin| auto square video| auto fr max min px|none | auto full px| fixed local scroll|clip- border content padding text|origin- border content padding| bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right| no-repeat repeat repeat-round repeat-space repeat-x repeat-y| auto contain cover|blend- color color-burn color-dodge darken difference exclusion hard-light hue lighten luminosity multiply normal overlay saturation screen soft-light|to- b bl br l r t tl tr| auto dvh fit full lh lvh max min px screen svh| dashed dotted double hidden none solid| collapse separate|px |auto |full | content none strict| inline-size size|layout |paint |style | around baseline between center center-safe end end-safe evenly normal start stretch| alias all-scroll auto cell col-resize context-menu copy crosshair default e-resize ew-resize grab grabbing help move n-resize ne-resize nesw-resize no-drop none not-allowed ns-resize nw-resize nwse-resize pointer progress row-resize s-resize se-resize sw-resize text vertical-text w-resize wait zoom-in zoom-out| dashed dotted double solid wavy| auto from-font|reverse |initial | in in-out initial linear out| col col-reverse row row-reverse| nowrap wrap wrap-reverse| auto initial none| black bold extrabold extralight light medium normal semibold thin| condensed expanded extra-condensed extra-expanded normal semi-condensed semi-expanded ultra-condensed ultra-expanded|flow- col col-dense dense row row-dense| none subgrid| auto dvh dvw fit full lh lvh lvw max min px screen svh svw| block flex grid table| auto dvw fit full lvw max min px screen svw| loose none normal px relaxed snug tight|through |item | inside outside| decimal disc none| auto px| clip-border clip-content clip-fill clip-padding clip-stroke clip-view no-clip| add exclude intersect subtract| alpha luminance match|origin- border content fill padding stroke view|type- alpha luminance| circle ellipse| closest-corner closest-side farthest-corner farthest-side|at- bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right| dvh fit full lh lvh max min none px screen svh| auto dvh dvw fit full lh lvh lvw max min none px screen svh svw| dvw fit full lvw max min none px screen svw| auto dvh dvw fit full lvh lvw max min none prose px svh svw| auto dvh dvw fit full lvh lvw max min none px screen svh svw| contain cover fill none scale-down| first last none| distant dramatic midrange near none normal|inset | full none|3d | auto smooth|gutter- auto both stable| auto none thin| inner none| auto dvh dvw fit full lvh lvw max min px svh svw|base | center end justify left right start| clip ellipsis| balance nowrap pretty wrap| normal tight tighter wide wider widest| cpu gpu none| 3d flat| all colors none opacity shadow transform| discrete normal| full px| auto dvh dvw fit full lvh lvw max min px screen svh svw| auto contents scroll transform"
    .split("|")
    .map((s) => {
      const tails = s.split(" ");
      const prefix = tails.shift();
      for (let i = 0; i < tails.length; i++) tails[i] = prefix + tails[i];
      return tails;
    });
var AA = DZ(
  "0000000000000000000000000000000000000000000000000000000000000262242:6@200000006:240B428:4422400002046044222426220026642642462026224222824220022400000000\\00N222422242222222224062242222222422226264222422222222222222442804222422222222222222222222220<4<0204260002444020204224422",
);
var AG = DZ(
  "\u0260222222222222222222222222222222222222222222222222222222222222\u02D54222226>6\u02B022\u02B7\u02BA\u02B7\u02BA\u02B742\u02B42\u029322>621422\u0276222\u0279\u027C\u0277\u027A\u0277\u027A22\u027142222\u02682\u026726622\u0258\u0253244\u01B8\u01B5222]d24242\u01D6\u01D3\u019A\xC4\u022B2263\u0228\u0225\u02282222222\u01E3222222222222222222\u01C2\u01BD2\u01BE\u01B52222222422222\u019C\u019122222222222222222222144\u0166\u016322\u0162\u015F222222222222222222222\u01382\u013168\u0126\u0123\u0126\u0261\u01704\u0120\xAB\xAE\u011D822\u0114\u0111\u01142\u01132222622",
);
var AS = DZ(
  "02222222222222222222222222222222222222222222222222222222222222222202021422222222CF2200GJ021042222WZ222IL0ad2c10h2222U00X202[^2w0000120zy|}\x8022\x83\x86\x85:22z22222222222G000q\x86OVI00000{\x982\x99<40000\x8C\x9B@00000G\xA6\xA7000\xAA00000000000000\x8D021K\xAC\xAB00\xAE\x93000000000000000000000\x96222\x9BHGH_1\xB8222\xBD2\xBE2222\xC7\xCA000\xAD\xB02\xB1",
);
var litAnchor = /* @__PURE__ */ new Int32Array(987);
var litGroup = /* @__PURE__ */ new Int32Array(987);
var litPool = /* @__PURE__ */ new Int32Array(987);
var poolText = "";
var poolOffsets = /* @__PURE__ */ new Int32Array(1022);
{
  const tailRef = /* @__PURE__ */ new Map();
  let nextRef = 0;
  let e = 0;
  for (let i = 0; i < AA.length; i++)
    for (const tail of SETS[AS[i]]) {
      let r2 = tailRef.get(tail);
      if (r2 === void 0) {
        r2 = nextRef++;
        tailRef.set(tail, r2);
        poolOffsets[r2 * 2] = poolText.length;
        poolOffsets[r2 * 2 + 1] = tail.length;
        poolText += tail;
      }
      litAnchor[e] = AA[i];
      litGroup[e] = AG[i];
      litPool[e] = r2;
      e++;
    }
}
var adjGid = DZ("0b2N:222@R>F@286\xA62@H2D266226FB22B2>BD\\6N22222Z222D222p");
var adjStart = PS(U("1::24444432:442:44:44>222222:44:4421322511111311111114"));
var adjTgt = DZ(
  "2\x8A4A;33N=C@H4A;33N=C@<27;83:;8393NQ:3NQ\u02B0222\u02C9\xBA\u0174\u017D2R2=18c\u01B4\xC5\u0147\x9C=c\u011E\xDBC1\u0188\u01DD\u0208:\u012725=11D3A@4=<1;1DEr25;11B3?<6;:371BCn9@7=<8192>2E121@9@EHE@9>2T25511<398454131<=V25511<398454131<=\x84\u01A7N\u017E2\u0110\xE5242L222290000f22500\u025B000\u01D8222",
);
var patGid = U("\u0133");
var patTgt = U("\x97");
var postfixLookupGroups = U("1");
var orderSensitiveModifiers =
  "* ** after backdrop before details-content file first-letter first-line marker placeholder selection";
var tables_generated_default = {
  GROUP_COUNT,
  customValidatorNames,
  edgeStart,
  labelStart,
  labelText,
  edgeTarget,
  nodeGroup,
  nodeVlist,
  vlistPat,
  vlistOps,
  vlistRef,
  vlistGroup,
  litAnchor,
  litGroup,
  litPool,
  poolOffsets,
  poolText,
  adjGid,
  adjStart,
  adjTgt,
  patGid,
  patTgt,
  postfixLookupGroups,
  orderSensitiveModifiers,
};

// node_modules/.pnpm/cn@0.5.2/node_modules/cn/dist/engine.js
var IS_JSC = "line" in /* @__PURE__ */ new Error();
var EXTERNAL = -1;
var DEAD = -1;
var fnv = (str, s, e) => {
  let h = 2166136261;
  for (let p = s; p < e; p++) h = Math.imul(h ^ str.charCodeAt(p), 16777619);
  return h;
};
var spanHash = (str, s, e) => {
  const len = e - s;
  let h = Math.imul(len, 2654435761) ^ str.charCodeAt(s);
  if (len > 3) {
    const q = len >> 2;
    const m = len >> 1;
    h = Math.imul(
      h ^
        (str.charCodeAt(s + 1) << 8) ^
        (str.charCodeAt(s + 2) << 16) ^
        str.charCodeAt(s + q),
      2246822507,
    );
    h = Math.imul(
      h ^
        (str.charCodeAt(s + m) << 8) ^
        (str.charCodeAt(s + m + q) << 16) ^
        str.charCodeAt(e - 3),
      3266489909,
    );
    h ^= (str.charCodeAt(e - 2) << 8) ^ (str.charCodeAt(e - 1) << 16);
    for (let p = s + 3, q2 = e - 4; p < s + 8 && p < q2; p++, q2--)
      h = Math.imul(
        h ^ str.charCodeAt(p) ^ (str.charCodeAt(q2) << 8),
        16777619,
      );
  }
  return (h ^ (h >>> 15)) | 0;
};
var createEngine = (T, validatorImpls, options = {}) => {
  const {
    GROUP_COUNT: GROUP_COUNT2,
    edgeStart: edgeStart2,
    labelStart: labelStart2,
    labelText: labelText2,
    edgeTarget: edgeTarget2,
    nodeGroup: nodeGroup2,
    nodeVlist: nodeVlist2,
    vlistPat: vlistPat2,
    vlistOps: vlistOps2,
    vlistRef: vlistRef2,
    vlistGroup: vlistGroup2,
    litAnchor: litAnchor2,
    litGroup: litGroup2,
    litPool: litPool2,
    poolOffsets: poolOffsets2,
    poolText: poolText2,
    adjGid: adjGid2,
    adjStart: adjStart2,
    adjTgt: adjTgt2,
    patGid: patGid2,
    patTgt: patTgt2,
    postfixLookupGroups: postfixLookupGroups2,
    customValidatorNames: customValidatorNames2,
    orderSensitiveModifiers: orderSensitiveModifiers2,
  } = T;
  const adjRow = new Int32Array(GROUP_COUNT2).fill(-1);
  for (let i = 0; i < adjGid2.length; i++) adjRow[adjGid2[i]] = i;
  let maxAdj = 0;
  for (let r2 = 0; r2 + 1 < adjStart2.length; r2++) {
    const n = adjStart2[r2 + 1] - adjStart2[r2];
    if (n > maxAdj) maxAdj = n;
  }
  let CLAIM_PER_TOKEN = 32;
  while (CLAIM_PER_TOKEN < 2 * (1 + maxAdj + patGid2.length))
    CLAIM_PER_TOKEN <<= 1;
  const vgStart = new Int32Array(vlistRef2.length + 1);
  for (let l = 0; l < vlistRef2.length; l++)
    vgStart[l + 1] =
      vgStart[l] + vlistPat2[vlistRef2[l] + 1] - vlistPat2[vlistRef2[l]];
  const postfixLookupSet = new Uint8Array(GROUP_COUNT2);
  for (let i = 0; i < postfixLookupGroups2.length; i++)
    postfixLookupSet[postfixLookupGroups2[i]] = 1;
  const nodeCount = edgeStart2.length - 1;
  const nodeHasLit = new Uint8Array(nodeCount);
  let litMaxLen = 0;
  let litNoArb = true;
  for (let i = 0; i < litAnchor2.length; i++) {
    nodeHasLit[litAnchor2[i]] = 1;
    const len = poolOffsets2[litPool2[i] * 2 + 1];
    if (len > litMaxLen) litMaxLen = len;
    const c0 = poolText2.charCodeAt(poolOffsets2[litPool2[i] * 2]);
    if (c0 === 91 || c0 === 40) litNoArb = false;
  }
  let LIT_SIZE = 1;
  while (LIT_SIZE < litAnchor2.length * 2) LIT_SIZE <<= 1;
  const litTable = new Int32Array(LIT_SIZE).fill(-1);
  for (let i = 0; i < litAnchor2.length; i++) {
    const off = poolOffsets2[litPool2[i] * 2];
    let idx =
      ((fnv(poolText2, off, off + poolOffsets2[litPool2[i] * 2 + 1]) ^
        Math.imul(litAnchor2[i], 2654435761)) |
        0) &
      (LIT_SIZE - 1);
    while (litTable[idx] !== -1) idx = (idx + 1) & (LIT_SIZE - 1);
    litTable[idx] = i;
  }
  const litProbe = (anchor, input, s, e) => {
    let idx =
      ((fnv(input, s, e) ^ Math.imul(anchor, 2654435761)) | 0) & (LIT_SIZE - 1);
    const len = e - s;
    for (;;) {
      const entry = litTable[idx];
      if (entry === -1) return -1;
      if (
        litAnchor2[entry] === anchor &&
        poolOffsets2[litPool2[entry] * 2 + 1] === len
      ) {
        const off = poolOffsets2[litPool2[entry] * 2];
        let ok = true;
        for (let k = 0; k < len; k++)
          if (poolText2.charCodeAt(off + k) !== input.charCodeAt(s + k)) {
            ok = false;
            break;
          }
        if (ok) return litGroup2[entry];
      }
      idx = (idx + 1) & (LIT_SIZE - 1);
    }
  };
  const cacheSize = options.cacheSize ?? 8192;
  const RAW_PREFIX = options.prefix ?? T.prefix ?? "";
  const FULL_PREFIX = RAW_PREFIX === "" ? "" : RAW_PREFIX + ":";
  const FPL = FULL_PREFIX.length;
  const vCustom = (customValidatorNames2 ?? []).map((name) => {
    const fn = validatorImpls && validatorImpls[name];
    if (!fn) throw new Error("cn: missing validator " + name);
    return fn;
  });
  const lengthUnitRegex =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/;
  const colorFunctionRegex =
    /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/;
  const shadowRegex =
    /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/;
  const imageRegex =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/;
  let aKind = 0;
  let aLabelS = -1;
  let aLabelE = -1;
  let aValS = -1;
  let aValE = -1;
  const isWordCode = (c) =>
    (c >= 97 && c <= 122) ||
    (c >= 65 && c <= 90) ||
    (c >= 48 && c <= 57) ||
    c === 95;
  const isUniWS = (c) => /\s/.test(String.fromCharCode(c));
  const analyzeArb = (input, s, e) => {
    aKind = 0;
    aLabelS = -1;
    if (e - s < 3) return;
    const c0 = input.charCodeAt(s);
    const cl = input.charCodeAt(e - 1);
    if (c0 === 91 && cl === 93) aKind = 1;
    else if (c0 === 40 && cl === 41) aKind = 2;
    else return;
    aValS = s + 1;
    aValE = e - 1;
    let p = s + 1;
    if (isWordCode(input.charCodeAt(p))) {
      p++;
      while (p < e - 1) {
        const c = input.charCodeAt(p);
        if (!isWordCode(c) && c !== 45) break;
        p++;
      }
      if (p < e - 2 && input.charCodeAt(p) === 58) {
        aLabelS = s + 1;
        aLabelE = p;
        aValS = p + 1;
      }
    }
  };
  const spanEq = (input, s, e, str) => {
    if (e - s !== str.length) return false;
    for (let i = 0; i < str.length; i++)
      if (input.charCodeAt(s + i) !== str.charCodeAt(i)) return false;
    return true;
  };
  const fractionRegex = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/;
  const tshirtRegex = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/;
  const isNumStr = (v) => !!v && !Number.isNaN(Number(v));
  const spanIsNamedContainerQuery = (input, s, e) => {
    if (e - s < 11 || !spanEq(input, s, s + 10, "@container")) return false;
    if (input.charCodeAt(s + 10) === 47) return e - s >= 12;
    const c11 = input.charCodeAt(s + 11);
    return (
      (c11 === 115 && e - s >= 17 && spanEq(input, s + 10, s + 16, "-size/")) ||
      (c11 === 110 && e - s >= 19 && spanEq(input, s + 10, s + 18, "-normal/"))
    );
  };
  const VKIND = [1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2];
  const VLABELS =
    "length|number|number weight|family-name|position percentage|length size bg-size|image url|shadow|length|family-name|position percentage|length size bg-size|image url|shadow|number weight"
      .split("|")
      .map((s) => s.split(" "));
  const VFALL = [2, 3, 1, 0, 0, 0, 4, 5, 0, 0, 0, 0, 0, 1, 1];
  const runValidator = (op, input, s, e) => {
    if (op >= 10) {
      if (op >= 25) return vCustom[op - 25](input.slice(s, e));
      const i = op - 10;
      if (aKind !== VKIND[i]) return false;
      if (aLabelS >= 0) {
        for (const L of VLABELS[i])
          if (spanEq(input, aLabelS, aLabelE, L)) return true;
        return false;
      }
      switch (VFALL[i]) {
        case 0:
          return false;
        case 1:
          return true;
        case 2: {
          const v = input.slice(aValS, aValE);
          return lengthUnitRegex.test(v) && !colorFunctionRegex.test(v);
        }
        case 3:
          return isNumStr(input.slice(aValS, aValE));
        case 4:
          return imageRegex.test(input.slice(aValS, aValE));
        default:
          return shadowRegex.test(input.slice(aValS, aValE));
      }
    }
    switch (op) {
      case 0:
        return true;
      case 1:
        return aKind === 0;
      case 2:
        return aKind === 1;
      case 3:
        return aKind === 2;
      case 4:
        return fractionRegex.test(input.slice(s, e));
      case 5:
        return isNumStr(input.slice(s, e));
      case 6: {
        const v = input.slice(s, e);
        return !!v && Number.isInteger(Number(v));
      }
      case 7:
        return (
          e > s &&
          input.charCodeAt(e - 1) === 37 &&
          isNumStr(input.slice(s, e - 1))
        );
      case 8:
        return tshirtRegex.test(input.slice(s, e));
      default:
        return spanIsNamedContainerQuery(input, s, e);
    }
  };
  const orderSensitive = new Set(
    typeof orderSensitiveModifiers2 === "string"
      ? orderSensitiveModifiers2.split(" ")
      : orderSensitiveModifiers2,
  );
  const internSpan = (map, input, s, e, imp, make) => {
    const h = (fnv(input, s, e) ^ (imp ? 2654435769 : 0)) | 0;
    let bucket = map.get(h);
    if (bucket !== void 0)
      outer: for (let b = 0; b < bucket.length; b++) {
        const en2 = bucket[b];
        if (en2.imp !== imp || en2.k.length !== e - s) continue;
        for (let i = 0; i < en2.k.length; i++)
          if (en2.k.charCodeAt(i) !== input.charCodeAt(s + i)) continue outer;
        return en2.id;
      }
    else map.set(h, (bucket = []));
    const k = input.slice(s, e);
    const id = make(k);
    bucket.push({
      k,
      imp,
      id,
    });
    return id;
  };
  let ctxByHash = /* @__PURE__ */ new Map();
  let ctxByCanon = /* @__PURE__ */ new Map();
  let nextCtxId = 2;
  const MAX_CTX = 4096;
  const canonicalizeContext = (raw, important) => {
    const mods = [];
    let dB = 0,
      dP = 0,
      start = 0;
    for (let i = 0; i < raw.length; i++) {
      const c = raw.charCodeAt(i);
      if (dB === 0 && dP === 0 && c === 58) {
        mods.push(raw.slice(start, i));
        start = i + 1;
      } else if (c === 91) dB++;
      else if (c === 93) dB--;
      else if (c === 40) dP++;
      else if (c === 41) dP--;
    }
    mods.push(raw.slice(start));
    let canonical = mods[0];
    if (mods.length > 1) {
      const result = [];
      let segment = [];
      for (const mod of mods)
        if (mod.charCodeAt(0) === 91 || orderSensitive.has(mod)) {
          if (segment.length) {
            result.push(...segment.sort());
            segment = [];
          }
          result.push(mod);
        } else segment.push(mod);
      if (segment.length) result.push(...segment.sort());
      canonical = result.join(":");
    }
    const key2 = important ? canonical + " !" : canonical;
    let id = ctxByCanon.get(key2);
    if (id === void 0) ctxByCanon.set(key2, (id = nextCtxId++));
    return id;
  };
  let dynByHash = /* @__PURE__ */ new Map();
  let nextDynId = GROUP_COUNT2;
  const MAX_DYN = GROUP_COUNT2 + 4096;
  const newDynId = () => nextDynId++;
  const ID_LIMIT = 2097152;
  const TOKEN_TABLE = 8192;
  const memoHash = new Int32Array(TOKEN_TABLE);
  const memoStr = new Array(TOKEN_TABLE).fill(null);
  const memoGid = new Int32Array(TOKEN_TABLE);
  const memoCtx = new Int32Array(TOKEN_TABLE);
  const memoFlags = new Uint8Array(TOKEN_TABLE);
  let memoTick = 0;
  const memoPut = (way0, input, ts, te, h, gid, ctxId, flags2) => {
    let slot2 = way0;
    if (memoStr[way0] !== null) {
      if (memoStr[way0 | 1] === null) slot2 = way0 | 1;
      else if ((memoTick++ & 3) === 0) slot2 = way0 | ((memoTick >> 2) & 1);
      else return;
    }
    memoStr[slot2] = input.slice(ts, te);
    memoHash[slot2] = h;
    memoGid[slot2] = gid;
    memoCtx[slot2] = ctxId;
    memoFlags[slot2] = flags2;
  };
  const memoReset = () => memoStr.fill(null);
  let cap = 256;
  let tokI32 = [
    new Int32Array(cap),
    new Int32Array(cap),
    new Int32Array(cap),
    new Int32Array(cap),
  ];
  let [tokStart, tokEnd, tokGid, tokCtx] = tokI32;
  let tokFlags = new Uint8Array(cap);
  let keep = new Uint8Array(cap);
  const growTokens = () => {
    cap *= 2;
    tokI32 = tokI32.map((a) => {
      const n = new Int32Array(cap);
      n.set(a);
      return n;
    });
    [tokStart, tokEnd, tokGid, tokCtx] = tokI32;
    const nf = new Uint8Array(cap);
    nf.set(tokFlags);
    tokFlags = nf;
    keep = new Uint8Array(cap);
  };
  let ckptCap = 64;
  let ckptNode = new Int32Array(ckptCap);
  let ckptTail = new Int32Array(ckptCap);
  const claim0 = new Int32Array(GROUP_COUNT2);
  let CLAIM_TABLE = 2048;
  let claimShift = 21;
  let claimKeys = new Float64Array(CLAIM_TABLE);
  let claimEpochs = new Int32Array(CLAIM_TABLE);
  let epoch = 0;
  const claimTest = (ctx, gid) => {
    if (ctx === 0 && gid < GROUP_COUNT2) {
      if (claim0[gid] === epoch) return 1;
      claim0[gid] = epoch;
      return 0;
    }
    const key2 = ctx * 2097152 + gid + 1;
    let idx = Math.imul(key2, 2654435761) >>> claimShift;
    for (;;) {
      if (claimEpochs[idx] !== epoch) break;
      if (claimKeys[idx] === key2) return 1;
      idx = (idx + 1) & (CLAIM_TABLE - 1);
    }
    claimKeys[idx] = key2;
    claimEpochs[idx] = epoch;
    return 0;
  };
  const resolveAt = (input, bs, endPos, nodeAt, ckptAt) => {
    if (
      endPos - bs >= 2 &&
      input.charCodeAt(bs) === 91 &&
      input.charCodeAt(endPos - 1) === 93
    ) {
      let colon = -1;
      for (let p = bs + 1; p < endPos - 1; p++)
        if (input.charCodeAt(p) === 58) {
          colon = p;
          break;
        }
      if (colon === -1 || colon === bs + 1) return EXTERNAL;
      return internSpan(dynByHash, input, bs + 1, colon, 0, newDynId);
    }
    if (nodeAt >= 0 && nodeGroup2[nodeAt] >= 0) return nodeGroup2[nodeAt];
    for (let k = ckptAt - 1; k >= 0; k--) {
      const tailStart = ckptTail[k];
      if (tailStart > endPos) continue;
      const nodeId = ckptNode[k];
      const tlen = endPos - tailStart;
      if (nodeHasLit[nodeId] === 1 && tlen > 0 && tlen <= litMaxLen) {
        const c0 = input.charCodeAt(tailStart);
        if (litNoArb === false || (c0 !== 91 && c0 !== 40)) {
          const g = litProbe(nodeId, input, tailStart, endPos);
          if (g >= 0) return g;
        }
      }
      const vl = nodeVlist2[nodeId];
      if (vl < 0) continue;
      const pat = vlistRef2[vl];
      const vs = vlistPat2[pat];
      const ve = vlistPat2[pat + 1];
      if (vs === ve) continue;
      analyzeArb(input, tailStart, endPos);
      const g0 = vgStart[vl] - vs;
      for (let v = vs; v < ve; v++)
        if (runValidator(vlistOps2[v], input, tailStart, endPos))
          return vlistGroup2[g0 + v];
    }
    return EXTERNAL;
  };
  const mergeClassList = (input) => {
    const n = input.length;
    let tokenCount = 0;
    let totalTokenChars = 0;
    let sawNonSpaceWS = false;
    if (nextCtxId > MAX_CTX || ctxByHash.size > MAX_CTX) {
      ctxByHash = /* @__PURE__ */ new Map();
      ctxByCanon = /* @__PURE__ */ new Map();
      nextCtxId = 2;
      memoReset();
    }
    if (nextDynId > MAX_DYN) {
      dynByHash = /* @__PURE__ */ new Map();
      nextDynId = GROUP_COUNT2;
      memoReset();
    }
    let i = 0;
    while (i < n) {
      let c = input.charCodeAt(i);
      if (c === 32 || (c >= 9 && c <= 13) || (c >= 160 && isUniWS(c))) {
        if (c !== 32) sawNonSpaceWS = true;
        i++;
        continue;
      }
      const ts = i;
      let th = 0;
      while (i < n) {
        c = input.charCodeAt(i);
        if (c <= 32) {
          if (c === 32) break;
          if (c >= 9 && c <= 13) {
            sawNonSpaceWS = true;
            break;
          }
        } else if (c >= 160 && isUniWS(c)) {
          sawNonSpaceWS = true;
          break;
        }
        th = Math.imul(th ^ c, 16777619);
        i++;
      }
      const te = i;
      const len = te - ts;
      if (tokenCount === cap) growTokens();
      const t2 = tokenCount++;
      tokStart[t2] = ts;
      tokEnd[t2] = te;
      totalTokenChars += len;
      th ^= Math.imul(len, 2654435761);
      const h = (th ^ (th >>> 15)) | 0;
      const way0 = h & 8190;
      {
        let hitAt = -1;
        if (
          memoHash[way0] === h &&
          memoStr[way0] !== null &&
          memoStr[way0].length === len
        )
          hitAt = way0;
        else if (
          memoHash[way0 | 1] === h &&
          memoStr[way0 | 1] !== null &&
          memoStr[way0 | 1].length === len
        )
          hitAt = way0 | 1;
        if (hitAt >= 0) {
          const s = memoStr[hitAt];
          let ok = true;
          for (let k = 0; k < len; k++)
            if (s.charCodeAt(k) !== input.charCodeAt(ts + k)) {
              ok = false;
              break;
            }
          if (ok) {
            tokGid[t2] = memoGid[hitAt];
            tokCtx[t2] = memoCtx[hitAt];
            tokFlags[t2] = memoFlags[hitAt];
            continue;
          }
        }
      }
      let pts = ts;
      if (FPL !== 0) {
        if (te - ts <= FPL || !input.startsWith(FULL_PREFIX, ts)) {
          tokGid[t2] = EXTERNAL;
          memoPut(way0, input, ts, te, h, EXTERNAL, 0, 0);
          continue;
        }
        pts = ts + FPL;
      }
      let depthB = 0,
        depthP = 0;
      let lastColon = -1,
        lastSlash = -1;
      for (let p = pts; p < te; p++) {
        const pc = input.charCodeAt(p);
        if (depthB === 0 && depthP === 0) {
          if (pc === 58) {
            lastColon = p;
            continue;
          }
          if (pc === 47) {
            lastSlash = p;
            continue;
          }
        }
        if (pc === 91) depthB++;
        else if (pc === 93) depthB--;
        else if (pc === 40) depthP++;
        else if (pc === 41) depthP--;
      }
      const modStart = lastColon >= pts ? lastColon + 1 : pts;
      let bs = modStart;
      let be = te;
      let important = false;
      let prefixShift = 0;
      if (be > bs && input.charCodeAt(be - 1) === 33) {
        important = true;
        be--;
      } else if (be > bs && input.charCodeAt(bs) === 33) {
        important = true;
        bs++;
        prefixShift = 1;
      }
      let postfixEnd = -1;
      if (lastSlash > modStart) {
        postfixEnd = lastSlash + prefixShift;
        if (postfixEnd >= be) postfixEnd = -1;
      }
      let feedStart = bs;
      if (be - bs > 1 && input.charCodeAt(bs) === 45) feedStart = bs + 1;
      let node = 0;
      let lp = 0;
      let le = 0;
      let pending2 = -1;
      let ckptTop = 0;
      if (nodeVlist2[0] >= 0 || nodeHasLit[0] === 1) {
        ckptNode[0] = 0;
        ckptTail[0] = feedStart;
        ckptTop = 1;
      }
      let slashNode = DEAD;
      let slashCkpt = 0;
      for (let p = feedStart; p < be; p++) {
        if (p === postfixEnd) {
          slashNode = lp < le ? DEAD : node;
          slashCkpt = ckptTop;
        }
        if (node !== DEAD) {
          const cc = input.charCodeAt(p);
          let arrived = -1;
          if (lp < le) {
            if (labelText2.charCodeAt(lp) === cc) {
              lp++;
              if (lp === le) arrived = node = pending2;
            } else node = DEAD;
          } else {
            const es = edgeStart2[node];
            const ee = edgeStart2[node + 1];
            let next2 = DEAD;
            for (let e = es; e < ee; e++) {
              const ls = labelStart2[e];
              if (labelText2.charCodeAt(ls) === cc) {
                if (labelStart2[e + 1] - ls === 1)
                  arrived = next2 = edgeTarget2[e];
                else {
                  lp = ls + 1;
                  le = labelStart2[e + 1];
                  pending2 = edgeTarget2[e];
                  next2 = node;
                }
                break;
              }
            }
            node = next2;
          }
          if (
            arrived >= 0 &&
            (nodeVlist2[arrived] >= 0 || nodeHasLit[arrived] === 1) &&
            p + 1 < be &&
            input.charCodeAt(p + 1) === 45
          ) {
            if (ckptTop === ckptCap) {
              ckptCap *= 2;
              const nv = new Int32Array(ckptCap);
              nv.set(ckptNode);
              ckptNode = nv;
              const nt = new Int32Array(ckptCap);
              nt.set(ckptTail);
              ckptTail = nt;
            }
            ckptNode[ckptTop] = arrived;
            ckptTail[ckptTop] = p + 2;
            ckptTop++;
          }
        }
      }
      if (postfixEnd === be) {
        slashNode = lp < le ? DEAD : node;
        slashCkpt = ckptTop;
      }
      const endNode = lp < le ? DEAD : node;
      let gid;
      let hasPostfix = false;
      if (postfixEnd >= 0) {
        hasPostfix = true;
        gid = resolveAt(input, bs, postfixEnd, slashNode, slashCkpt);
        if (gid !== EXTERNAL && gid < GROUP_COUNT2 && postfixLookupSet[gid]) {
          const gidFull = resolveAt(input, bs, be, endNode, ckptTop);
          if (gidFull !== EXTERNAL && gidFull !== gid) {
            gid = gidFull;
            hasPostfix = false;
          }
        } else if (gid === EXTERNAL) {
          gid = resolveAt(input, bs, be, endNode, ckptTop);
          hasPostfix = false;
        }
      } else gid = resolveAt(input, bs, be, endNode, ckptTop);
      let ctxId = 0;
      let flags2 = 0;
      if (gid === EXTERNAL) tokGid[t2] = EXTERNAL;
      else {
        flags2 = hasPostfix ? 1 : 0;
        ctxId =
          pts >= lastColon
            ? important
              ? 1
              : 0
            : internSpan(
                ctxByHash,
                input,
                pts,
                lastColon,
                important ? 1 : 0,
                (k) => canonicalizeContext(k, important),
              );
        tokGid[t2] = gid;
        tokFlags[t2] = flags2;
        tokCtx[t2] = ctxId;
      }
      memoPut(way0, input, ts, te, h, gid, ctxId, flags2);
    }
    if (tokenCount === 0) return "";
    if (tokenCount === 1)
      return tokStart[0] === 0 && tokEnd[0] === n
        ? input
        : input.slice(tokStart[0], tokEnd[0]);
    if (tokenCount * CLAIM_PER_TOKEN > CLAIM_TABLE) {
      while (tokenCount * CLAIM_PER_TOKEN > CLAIM_TABLE) {
        CLAIM_TABLE <<= 1;
        claimShift--;
      }
      claimKeys = new Float64Array(CLAIM_TABLE);
      claimEpochs = new Int32Array(CLAIM_TABLE);
    }
    if (nextCtxId >= ID_LIMIT || nextDynId >= ID_LIMIT)
      throw new Error("cn: too many distinct classes in one merge");
    epoch = (epoch + 1) | 0;
    if (epoch === 0) {
      claim0.fill(0);
      claimEpochs.fill(0);
      epoch = 1;
    }
    let didDrop = false;
    for (let t2 = tokenCount - 1; t2 >= 0; t2--) {
      const gid = tokGid[t2];
      if (gid === EXTERNAL) {
        keep[t2] = 1;
        continue;
      }
      const ctxId = tokCtx[t2];
      if (claimTest(ctxId, gid) === 1) {
        keep[t2] = 0;
        didDrop = true;
        continue;
      }
      keep[t2] = 1;
      if (gid < GROUP_COUNT2) {
        const r2 = adjRow[gid];
        if (r2 >= 0)
          for (let k = adjStart2[r2]; k < adjStart2[r2 + 1]; k++)
            claimTest(ctxId, adjTgt2[k]);
        if (tokFlags[t2] & 1) {
          for (let k = 0; k < patGid2.length; k++)
            if (patGid2[k] === gid) claimTest(ctxId, patTgt2[k]);
        }
      }
    }
    if (!didDrop && !sawNonSpaceWS && n === totalTokenChars + tokenCount - 1)
      return input;
    let out = "";
    let t = 0;
    while (t < tokenCount) {
      if (!keep[t]) {
        t++;
        continue;
      }
      const runStart = tokStart[t];
      let runEnd = tokEnd[t];
      let u = t + 1;
      while (
        u < tokenCount &&
        keep[u] &&
        tokStart[u] === runEnd + 1 &&
        input.charCodeAt(runEnd) === 32
      ) {
        runEnd = tokEnd[u];
        u++;
      }
      if (out.length > 0) out += " ";
      out += input.slice(runStart, runEnd);
      t = u;
    }
    return out;
  };
  const DOOR_SIZE = 16384;
  const door = new Int32Array(DOOR_SIZE * 2);
  let doorBase = 0;
  let doorEpoch = 1;
  let cache = /* @__PURE__ */ Object.create(null);
  let prevCache = /* @__PURE__ */ Object.create(null);
  let cacheMap = /* @__PURE__ */ new Map();
  let prevCacheMap = /* @__PURE__ */ new Map();
  let cacheCount = 0;
  let doorMarks = 0;
  const rotateDoor = () => {
    doorBase ^= DOOR_SIZE;
    doorEpoch = (doorEpoch + 1) | 0;
    doorMarks = 0;
  };
  const mergeCached = (input) => {
    let merged = cache[input];
    if (merged !== void 0) return merged;
    const hash2 = spanHash(input, 0, input.length);
    const slot2 = (hash2 & 16383) + doorBase;
    const wasSeen =
      door[slot2] === (hash2 ^ doorEpoch) ||
      door[slot2 ^ DOOR_SIZE] === (hash2 ^ (doorEpoch - 1));
    if (wasSeen) {
      merged = prevCache[input];
      if (merged !== void 0) {
        cache[input] = merged;
        return merged;
      }
    }
    merged = mergeClassList(input);
    if (wasSeen) {
      cache[input] = merged;
      if (++cacheCount > cacheSize) {
        cacheCount = 0;
        prevCache = cache;
        cache = /* @__PURE__ */ Object.create(null);
        rotateDoor();
      }
    } else {
      door[slot2] = hash2 ^ doorEpoch;
      if (++doorMarks > DOOR_SIZE) rotateDoor();
    }
    return merged;
  };
  const mergeCachedMap = (input) => {
    let merged = cacheMap.get(input);
    if (merged !== void 0) return merged;
    const hash2 = spanHash(input, 0, input.length);
    const slot2 = (hash2 & 16383) + doorBase;
    const wasSeen =
      door[slot2] === (hash2 ^ doorEpoch) ||
      door[slot2 ^ DOOR_SIZE] === (hash2 ^ (doorEpoch - 1));
    if (wasSeen) {
      merged = prevCacheMap.get(input);
      if (merged !== void 0) {
        cacheMap.set(input, merged);
        return merged;
      }
    }
    merged = mergeClassList(input);
    if (wasSeen) {
      cacheMap.set(input, merged);
      if (++cacheCount > cacheSize) {
        cacheCount = 0;
        prevCacheMap = cacheMap;
        cacheMap = /* @__PURE__ */ new Map();
        rotateDoor();
      }
    } else {
      door[slot2] = hash2 ^ doorEpoch;
      if (++doorMarks > DOOR_SIZE) rotateDoor();
    }
    return merged;
  };
  const seenBefore = (input) => {
    const hash2 = spanHash(input, 0, input.length);
    const slot2 = (hash2 & 16383) + doorBase;
    if (
      door[slot2] === (hash2 ^ doorEpoch) ||
      door[slot2 ^ DOOR_SIZE] === (hash2 ^ (doorEpoch - 1))
    )
      return true;
    door[slot2] = hash2 ^ doorEpoch;
    if (++doorMarks > DOOR_SIZE) rotateDoor();
    return false;
  };
  const mergeString =
    cacheSize === 0
      ? mergeClassList
      : IS_JSC
        ? (input) => {
            const merged = cacheMap.get(input);
            return merged !== void 0 ? merged : mergeCachedMap(input);
          }
        : mergeCached;
  const merge = function () {
    return arguments.length === 1 && typeof arguments[0] === "string"
      ? mergeString(arguments[0])
      : mergeString(twJoin.apply(null, arguments));
  };
  return {
    merge,
    mergeString,
    seenBefore: cacheSize === 0 ? () => false : seenBefore,
    mergeUncached: mergeClassList,
  };
};
var resolveValue = (v, clsxMode) => {
  if (!v) return "";
  if (typeof v === "string") return v;
  let out = "";
  if (typeof v.length === "number" && (clsxMode ? Array.isArray(v) : true)) {
    const arr = v;
    for (let i = 0; i < arr.length; i++) {
      const item = arr[i];
      if (!item) continue;
      const r2 = typeof item === "string" ? item : resolveValue(item, clsxMode);
      if (r2) {
        if (out) out += " ";
        out += r2;
      }
    }
    return out;
  }
  if (clsxMode) {
    if (typeof v === "number") return "" + v;
    if (typeof v === "object") {
      for (const k in v)
        if (v[k]) {
          if (out) out += " ";
          out += k;
        }
    }
  }
  return out;
};
var joinArgs = (args, clsxMode) => {
  let s = "";
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (!a) continue;
    const r2 = typeof a === "string" ? a : resolveValue(a, clsxMode);
    if (r2) {
      if (s) s += " ";
      s += r2;
    }
  }
  return s;
};
var twJoin = function () {
  return joinArgs(arguments, false);
};
var BUCKET_CAP = 256;
var BUCKET_MISS_CAP = 16;
var BUCKET_SKIP = 1024;
var CHURN_SIZE = 4096;
var wrapClsx = (mergeString, fresh) => {
  const seenBefore = fresh === void 0 ? () => true : fresh.seenBefore;
  const mergeUncached = fresh === void 0 ? mergeString : fresh.mergeUncached;
  let argCache = /* @__PURE__ */ new Map();
  let prevArgCache = /* @__PURE__ */ new Map();
  let argCount = 0;
  let lastHit = null;
  let churnKey = null;
  let churnOwn = [];
  let churnVal = [];
  let churnTick = 0;
  const churnLookup = (key2, own, join) => {
    if (churnKey === null) {
      churnKey = new Array(CHURN_SIZE).fill("");
      churnOwn = new Array(CHURN_SIZE).fill("");
      churnVal = new Array(CHURN_SIZE).fill("");
    }
    const way0 = spanHash(key2, 0, key2.length) & 4094;
    if (churnKey[way0] === key2 && churnOwn[way0] === own)
      return churnVal[way0];
    if (churnKey[way0 | 1] === key2 && churnOwn[way0 | 1] === own)
      return churnVal[way0 | 1];
    const merged = mergeString(join ? own + " " + key2 : key2);
    const slot2 =
      churnKey[way0] === ""
        ? way0
        : way0 | (churnKey[way0 | 1] === "" ? 1 : churnTick++ & 1);
    churnKey[slot2] = key2;
    churnOwn[slot2] = own;
    churnVal[slot2] = merged;
    return merged;
  };
  const match3 = (e, v0, v1, v2) => {
    let k = 0;
    if (v0) {
      if (v0 !== e.a0) return false;
      k = 1;
    }
    if (v1) {
      if (v1 !== (k === 0 ? e.a0 : e.a1)) return false;
      k++;
    }
    if (v2) {
      if (v2 !== (k === 0 ? e.a0 : k === 1 ? e.a1 : e.a2)) return false;
      k++;
    }
    return k === e.t;
  };
  const matchN = (e, vals) => {
    const ea = e.a;
    let k = 0;
    for (let i = 0; i < vals.length; i++) {
      const v = vals[i];
      if (!v) continue;
      if (v !== ea[k]) return false;
      k++;
    }
    return k === e.t;
  };
  const resolveArgs = (vals, probed) => {
    const nArgs = vals.length;
    const pred = lastHit === null ? null : lastHit.n;
    if (!probed) {
      if (pred !== null && matchN(pred, vals)) {
        lastHit = pred;
        return pred.r;
      }
      if (lastHit !== null && lastHit !== pred && matchN(lastHit, vals))
        return lastHit.r;
    }
    let first = "";
    let firstIdx = -1;
    let truthy = 0;
    let hasResolvedValue = false;
    for (let i = 0; i < nArgs; i++) {
      let v = vals[i];
      if (!v) continue;
      if (typeof v !== "string") {
        v = vals[i] = resolveValue(v, true);
        if (!v) continue;
        hasResolvedValue = true;
      }
      if (firstIdx < 0) {
        first = v;
        firstIdx = i;
      }
      truthy++;
    }
    if (truthy === 0) return "";
    if (truthy === 1) return mergeString(first);
    if (hasResolvedValue) {
      if (pred !== null && matchN(pred, vals)) {
        lastHit = pred;
        return pred.r;
      }
      if (lastHit !== null && lastHit !== pred && matchN(lastHit, vals))
        return lastHit.r;
    }
    let bucket = argCache.get(first);
    if (bucket === void 0) {
      bucket = prevArgCache.get(first);
      if (bucket !== void 0) argCache.set(first, bucket);
    }
    let hit = null;
    if (bucket !== void 0) {
      if (bucket.skip > 0) {
        bucket.skip--;
        lastHit = null;
        let joined = first;
        for (let i = firstIdx + 1; i < nArgs; i++) {
          const v = vals[i];
          if (v) joined += " " + v;
        }
        return churnLookup(joined, "", false);
      }
      const entries = bucket.e;
      outer: for (let b = 0; b < entries.length; b++) {
        const e = entries[b];
        if (e.t !== truthy) continue;
        const ea = e.a;
        let k = 1;
        for (let i = firstIdx + 1; i < nArgs; i++) {
          const v = vals[i];
          if (v && v !== ea[k++]) continue outer;
        }
        hit = e;
        break;
      }
      if (hit !== null) bucket.miss = 0;
    }
    if (hit === null) {
      let joined = first;
      const a = [first];
      for (let i = firstIdx + 1; i < nArgs; i++) {
        const v = vals[i];
        if (!v) continue;
        joined += " " + v;
        a.push(v);
      }
      if (!seenBefore(joined)) return mergeUncached(joined);
      hit = {
        r: mergeString(joined),
        t: a.length,
        a0: a[0],
        a1: a[1],
        a2: a[2] ?? "",
        a,
        n: null,
      };
      if (bucket === void 0)
        argCache.set(
          first,
          (bucket = {
            e: [],
            miss: 0,
            skip: 0,
            at: 0,
          }),
        );
      else if (++bucket.miss > BUCKET_MISS_CAP) {
        bucket.miss = BUCKET_MISS_CAP;
        bucket.skip = BUCKET_SKIP;
        bucket.e.length = 0;
        bucket.at = 0;
      }
      const entries = bucket.e;
      if (entries.length < BUCKET_CAP) entries.push(hit);
      else {
        entries[bucket.at] = hit;
        bucket.at = (bucket.at + 1) & 255;
      }
      if (++argCount > 1e3) {
        argCount = 0;
        prevArgCache = argCache;
        argCache = /* @__PURE__ */ new Map();
      }
    }
    if (lastHit !== null && lastHit !== hit) lastHit.n = hit;
    lastHit = hit;
    return hit.r;
  };
  const mergeSingleValue = (value) =>
    Array.isArray(value)
      ? resolveArgs(value.slice(), false)
      : mergeString(resolveValue(value, true));
  return function (v0, v1, v2) {
    const nArgs = arguments.length;
    if ((nArgs | 1) === 3) {
      const lh2 = lastHit;
      if (lh2 !== null) {
        const pred = lh2.n;
        if (pred !== null && match3(pred, v0, v1, v2)) {
          lastHit = pred;
          return pred.r;
        }
        if (lh2 !== pred && match3(lh2, v0, v1, v2)) return lh2.r;
      }
      if (nArgs === 2 && typeof v1 === "string" && v1 !== "") {
        const bucket = argCache.get(v0);
        if (bucket !== void 0 && bucket.skip > 0) {
          bucket.skip--;
          lastHit = null;
          return churnLookup(v1, v0, true);
        }
      }
      return resolveArgs([v0, v1, v2], true);
    }
    if (nArgs === 1)
      return typeof v0 === "string" ? mergeString(v0) : mergeSingleValue(v0);
    const lh = lastHit;
    if (lh !== null) {
      const pred = lh.n;
      if (pred !== null) {
        const pa = pred.a;
        let k = 0;
        let ok = true;
        for (let i = 0; i < nArgs; i++) {
          const v = arguments[i];
          if (!v) continue;
          if (v !== pa[k]) {
            ok = false;
            break;
          }
          k++;
        }
        if (ok && k === pred.t) {
          lastHit = pred;
          return pred.r;
        }
      }
      if (lh !== pred) {
        const la = lh.a;
        let k = 0;
        let ok = true;
        for (let i = 0; i < nArgs; i++) {
          const v = arguments[i];
          if (!v) continue;
          if (v !== la[k]) {
            ok = false;
            break;
          }
          k++;
        }
        if (ok && k === lh.t) return lh.r;
      }
    }
    const vals = [];
    for (let i = 0; i < nArgs; i++) vals.push(arguments[i]);
    return resolveArgs(vals, true);
  };
};

// node_modules/.pnpm/cn@0.5.2/node_modules/cn/dist/index.js
var instance = /* @__PURE__ */ createEngine(tables_generated_default);
var cn = /* @__PURE__ */ wrapClsx(instance.mergeString, instance);
var twMerge = instance.merge;

// node_modules/.pnpm/kumo-svelte@0.19.1_svelte@5.60.2_@typescript-eslint+types@8.74.0_/node_modules/kumo-svelte/dist/components/loader/Loader.svelte
var KUMO_LOADER_VARIANTS = {
  size: {
    xs: {
      value: 12,
      description: "Extra small loader for compact controls",
    },
    sm: { value: 16, description: "Small loader for inline use" },
    base: { value: 24, description: "Default loader size" },
    lg: {
      value: 32,
      description: "Large loader for prominent loading states",
    },
  },
};
var KUMO_LOADER_DEFAULT_VARIANTS = { size: "base" };
function loaderVariants(size = KUMO_LOADER_DEFAULT_VARIANTS.size) {
  if (typeof size === "number") return size;
  return (
    KUMO_LOADER_VARIANTS.size[size]?.value ??
    KUMO_LOADER_VARIANTS.size[KUMO_LOADER_DEFAULT_VARIANTS.size].value
  );
}
var rest_excludes = /* @__PURE__ */ new Set([
  "$$slots",
  "$$events",
  "$$legacy",
  "class",
  "size",
  "aria-label",
]);
var root13 = from_svg(
  `<svg><circle cx="12" cy="12" r="9.5" fill="none" stroke-width="2" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="2s" repeatCount="indefinite"></animateTransform><animate attributeName="stroke-dasharray" values="0 150;42 150;42 150" keyTimes="0;0.5;1" dur="1.5s" repeatCount="indefinite"></animate><animate attributeName="stroke-dashoffset" values="0;-16;-59" keyTimes="0;0.5;1" dur="1.5s" repeatCount="indefinite"></animate></circle><circle cx="12" cy="12" r="9.5" fill="none" opacity="0.1" stroke-width="2" stroke-linecap="round"></circle></svg>`,
);
function Loader($$anchor, $$props) {
  let size = prop($$props, "size", 19, () => KUMO_LOADER_DEFAULT_VARIANTS.size),
    ariaLabel = prop($$props, "aria-label", 3, "Loading"),
    rest = rest_props($$props, rest_excludes);
  let sizeValue = user_derived(() => loaderVariants(size()));
  var svg = root13();
  attribute_effect(svg, () => ({
    width: get(sizeValue),
    height: get(sizeValue),
    viewBox: "0 0 24 24",
    xmlns: "http://www.w3.org/2000/svg",
    stroke: "currentColor",
    class: $$props.class,
    role: "status",
    "aria-label": ariaLabel(),
    ...rest,
  }));
  append($$anchor, svg);
}

// custom_components/occupied/frontend/src/lib/components/kumo/Tooltip.svelte
function Tooltip($$anchor, $$props) {
  var fragment = comment();
  var node = first_child(fragment);
  snippet(
    node,
    () => $$props.trigger ?? noop,
    () => ({}),
  );
  append($$anchor, fragment);
}

// custom_components/occupied/frontend/src/lib/components/kumo/TooltipProvider.svelte
function TooltipProvider($$anchor, $$props) {
  var fragment = comment();
  var node = first_child(fragment);
  snippet(node, () => $$props.children ?? noop);
  append($$anchor, fragment);
}

// node_modules/.pnpm/kumo-svelte@0.19.1_svelte@5.60.2_@typescript-eslint+types@8.74.0_/node_modules/kumo-svelte/dist/components/button/Button.svelte
var rest_excludes2 = /* @__PURE__ */ new Set([
  "$$slots",
  "$$events",
  "$$legacy",
  "children",
  "class",
  "icon",
  "href",
  "external",
  "type",
  "disabled",
  "shape",
  "size",
  "variant",
  "loading",
  "title",
  "componentName",
  "aria-label",
  "aria-labelledby",
]);
var root14 = from_html(`<span class="contents"><!></span>`);
var root_111 = from_html(
  `<span aria-hidden="true" class="absolute inset-0 rounded-[inherit] bg-linear-to-b from-(--kumo-button-emphasis-gradient-start) to-(--kumo-button-emphasis-gradient-end) shadow-[inset_0_1px_0_0_var(--kumo-button-emphasis-bg)] group-hover:from-(--kumo-button-emphasis-bg)"></span> <span class="relative flex items-center gap-1.5"><!> <!></span>`,
  1,
);
var root_210 = from_html(`<!> <!>`, 1);
var root_39 = from_html(`<span><!></span>`);
function Button($$anchor, $$props) {
  push($$props, true);
  const buttonElement = ($$anchor2, $$arg0) => {
    let triggerProps = derived_safe_equal(() =>
      fallback($$arg0?.(), () => ({}), true),
    );
    var fragment = comment();
    var node = first_child(fragment);
    element(
      node,
      () => (get(rendersAsButton) ? "button" : "a"),
      false,
      ($$element, $$anchor3) => {
        attribute_effect($$element, () => ({
          class: get(classes),
          href: get(rendersAsButton) ? void 0 : $$props.href,
          type: get(rendersAsButton) ? type() : void 0,
          disabled: get(rendersAsButton) ? disabled() || loading() : void 0,
          "aria-busy": loading() || void 0,
          "data-kumo-component": componentName(),
          "data-kumo-part": get(rendersAsButton) ? "button" : "link-button",
          "aria-label": get(resolvedAriaLabel),
          "aria-labelledby": $$props["aria-labelledby"],
          ...rest,
          ...get(renderedExternalProps),
          ...get(triggerProps),
          [STYLE]: {
            "--kumo-button-emphasis-ring": get(emphasisRing),
            "--kumo-button-emphasis-bg": get(emphasisBg),
            "--kumo-button-emphasis-gradient-start": get(emphasisGradientStart),
            "--kumo-button-emphasis-gradient-end": get(emphasisGradientEnd),
          },
        }));
        var fragment_1 = comment();
        var node_1 = first_child(fragment_1);
        {
          var consequent_3 = ($$anchor4) => {
            var fragment_2 = root_111();
            var span = sibling(first_child(fragment_2), 2);
            var node_2 = child(span);
            {
              var consequent = ($$anchor5) => {
                Loader($$anchor5, {
                  get size() {
                    return get(loaderSize);
                  },
                });
              };
              var consequent_1 = ($$anchor5) => {
                var fragment_4 = comment();
                var node_3 = first_child(fragment_4);
                component(
                  node_3,
                  () => $$props.icon,
                  ($$anchor6, IconComponent_1) => {
                    IconComponent_1($$anchor6, {});
                  },
                );
                append($$anchor5, fragment_4);
              };
              if_block(node_2, ($$render) => {
                if (loading()) $$render(consequent);
                else if ($$props.icon) $$render(consequent_1, 1);
              });
            }
            var node_4 = sibling(node_2, 2);
            {
              var consequent_2 = ($$anchor5) => {
                var span_1 = root14();
                var node_5 = child(span_1);
                snippet(node_5, () => $$props.children);
                reset(span_1);
                append($$anchor5, span_1);
              };
              if_block(node_4, ($$render) => {
                if ($$props.children) $$render(consequent_2);
              });
            }
            reset(span);
            append($$anchor4, fragment_2);
          };
          var alternate = ($$anchor4) => {
            var fragment_5 = root_210();
            var node_6 = first_child(fragment_5);
            {
              var consequent_4 = ($$anchor5) => {
                Loader($$anchor5, {
                  get size() {
                    return get(loaderSize);
                  },
                });
              };
              var consequent_5 = ($$anchor5) => {
                var fragment_7 = comment();
                var node_7 = first_child(fragment_7);
                component(
                  node_7,
                  () => $$props.icon,
                  ($$anchor6, IconComponent_2) => {
                    IconComponent_2($$anchor6, {});
                  },
                );
                append($$anchor5, fragment_7);
              };
              if_block(node_6, ($$render) => {
                if (loading()) $$render(consequent_4);
                else if ($$props.icon) $$render(consequent_5, 1);
              });
            }
            var node_8 = sibling(node_6, 2);
            {
              var consequent_6 = ($$anchor5) => {
                var span_2 = root14();
                var node_9 = child(span_2);
                snippet(node_9, () => $$props.children);
                reset(span_2);
                append($$anchor5, span_2);
              };
              if_block(node_8, ($$render) => {
                if ($$props.children) $$render(consequent_6);
              });
            }
            append($$anchor4, fragment_5);
          };
          if_block(node_1, ($$render) => {
            if (get(emphasisToken)) $$render(consequent_3);
            else $$render(alternate, -1);
          });
        }
        append($$anchor3, fragment_1);
      },
    );
    append($$anchor2, fragment);
  };
  const KUMO_BUTTON_VARIANTS = {
    shape: {
      base: { classes: "", description: "Default rectangular button shape" },
      square: {
        classes: "items-center justify-center p-0",
        description: "Square button for icon-only actions",
      },
      circle: {
        classes: "items-center justify-center p-0 rounded-full",
        description: "Circular button for icon-only actions",
      },
    },
    size: {
      xs: {
        classes: "h-5 gap-1 rounded-sm px-1.5 text-xs",
        description: "Extra small button for compact UIs",
      },
      sm: {
        classes: "h-6.5 gap-1 rounded-md px-2 text-xs",
        description: "Small button for secondary actions",
      },
      base: {
        classes: "h-9 gap-1.5 rounded-lg px-3 text-base leading-5",
        description: "Default button size",
      },
      lg: {
        classes: "h-10 gap-2 rounded-lg px-4 text-base leading-5",
        description: "Large button for primary CTAs",
      },
    },
    compactSize: {
      xs: { classes: "size-3.5" },
      sm: { classes: "size-6.5" },
      base: { classes: "size-9" },
      lg: { classes: "size-10" },
    },
    variant: {
      primary: {
        classes:
          "relative overflow-hidden bg-(--kumo-button-emphasis-bg) !text-white ring ring-(--kumo-button-emphasis-ring) focus:ring-(--kumo-button-emphasis-ring) focus-visible:ring-(--kumo-button-emphasis-ring) active:ring-(--kumo-button-emphasis-ring) disabled:opacity-50",
        description: "High-emphasis button for primary actions",
      },
      secondary: {
        classes:
          "bg-kumo-base !text-kumo-default ring not-disabled:hover:bg-kumo-tint disabled:bg-kumo-base/50 disabled:!text-kumo-default/70 ring-kumo-line data-[state=open]:bg-kumo-base",
        description: "Default button style for most actions",
      },
      ghost: {
        classes: "text-kumo-default hover:bg-kumo-tint shadow-none",
        description: "Minimal button with no background",
      },
      destructive: {
        classes:
          "relative overflow-hidden bg-(--kumo-button-emphasis-bg) !text-white ring ring-(--kumo-button-emphasis-ring) focus:ring-(--kumo-button-emphasis-ring) focus-visible:ring-(--kumo-button-emphasis-ring) active:ring-(--kumo-button-emphasis-ring) disabled:opacity-50",
        description: "Danger button for destructive actions like delete",
      },
      "secondary-destructive": {
        classes:
          "bg-kumo-base !text-kumo-danger ring not-disabled:hover:!text-kumo-danger not-disabled:hover:ring-kumo-danger/30 disabled:bg-kumo-base/50 disabled:!text-kumo-danger/70 ring-kumo-line data-[state=open]:bg-kumo-base",
        description:
          "Secondary button with destructive text for less prominent dangerous actions",
      },
      outline: {
        classes:
          "bg-transparent text-kumo-default ring ring-kumo-line transition-colors not-disabled:hover:text-kumo-strong not-disabled:hover:ring-kumo-focus/25",
        description: "Bordered button with transparent background",
      },
    },
  };
  const KUMO_BUTTON_DEFAULT_VARIANTS = {
    shape: "base",
    size: "base",
    variant: "secondary",
  };
  function buttonVariants({
    variant: variant2 = KUMO_BUTTON_DEFAULT_VARIANTS.variant,
    size: size2 = KUMO_BUTTON_DEFAULT_VARIANTS.size,
    shape: shape2 = KUMO_BUTTON_DEFAULT_VARIANTS.shape,
  } = {}) {
    const isCompactShape = shape2 === "square" || shape2 === "circle";
    return cn(
      "group flex w-max shrink-0 items-center font-medium select-none",
      "border-0 shadow-xs",
      "focus:outline-hidden focus:ring-kumo-focus/50 focus-visible:ring-2 focus-visible:ring-kumo-brand",
      "cursor-pointer",
      "disabled:cursor-not-allowed disabled:text-kumo-subtle",
      KUMO_BUTTON_VARIANTS.size[size2].classes,
      KUMO_BUTTON_VARIANTS.shape[shape2].classes,
      isCompactShape && KUMO_BUTTON_VARIANTS.compactSize[size2].classes,
      KUMO_BUTTON_VARIANTS.variant[variant2].classes,
    );
  }
  let external = prop($$props, "external", 3, false),
    type = prop($$props, "type", 3, "button"),
    disabled = prop($$props, "disabled", 3, false),
    shape = prop($$props, "shape", 3, "base"),
    size = prop($$props, "size", 3, "base"),
    variant = prop($$props, "variant", 3, "secondary"),
    loading = prop($$props, "loading", 3, false),
    componentName = prop($$props, "componentName", 3, "Button"),
    rest = rest_props($$props, rest_excludes2);
  let classes = user_derived(() =>
    cn(
      buttonVariants({ variant: variant(), size: size(), shape: shape() }),
      shape() === "base" &&
        $$props.children &&
        ($$props.icon || loading()) &&
        { xs: "pl-1", sm: "pl-1.5", base: "pl-2.5", lg: "pl-3.5" }[size()],
      disabled() && "cursor-not-allowed opacity-50",
      $$props.href && "flex items-center no-underline!",
      $$props.class,
    ),
  );
  const loaderSize = user_derived(() => (size() === "lg" ? 16 : 14));
  const externalProps = user_derived(() =>
    external() ? { target: "_blank", rel: "noopener noreferrer" } : {},
  );
  const emphasisToken = user_derived(() =>
    variant() === "primary"
      ? "var(--color-kumo-brand)"
      : variant() === "destructive"
        ? "var(--color-kumo-danger)"
        : void 0,
  );
  const emphasisRing = user_derived(() =>
    get(emphasisToken)
      ? `color-mix(in oklch, ${get(emphasisToken)}, black 10%)`
      : void 0,
  );
  const emphasisBg = user_derived(() =>
    get(emphasisToken)
      ? `color-mix(in oklch, ${get(emphasisToken)}, white 30%)`
      : void 0,
  );
  const emphasisGradientStart = user_derived(() =>
    get(emphasisToken)
      ? `color-mix(in oklch, ${get(emphasisToken)}, white 15%)`
      : void 0,
  );
  const emphasisGradientEnd = user_derived(() => get(emphasisToken));
  const titleLabel = user_derived(() =>
    typeof $$props.title === "string"
      ? $$props.title.trim()
        ? $$props.title
        : void 0
      : $$props.title !== void 0
        ? String($$props.title)
        : void 0,
  );
  const resolvedAriaLabel = user_derived(
    () =>
      $$props["aria-label"] ??
      (!$$props.children && !$$props["aria-labelledby"]
        ? get(titleLabel)
        : void 0),
  );
  const rendersAsButton = user_derived(
    () => !$$props.href || disabled() || loading(),
  );
  const renderedExternalProps = user_derived(() =>
    get(rendersAsButton) ? {} : get(externalProps),
  );
  var $$exports = {
    KUMO_BUTTON_VARIANTS,
    KUMO_BUTTON_DEFAULT_VARIANTS,
    buttonVariants,
  };
  var fragment_8 = comment();
  var node_10 = first_child(fragment_8);
  {
    var consequent_8 = ($$anchor2) => {
      TooltipProvider($$anchor2, {
        children: ($$anchor3, $$slotProps) => {
          var fragment_10 = comment();
          var node_11 = first_child(fragment_10);
          {
            var consequent_7 = ($$anchor4) => {
              const disabledTrigger = ($$anchor5, triggerProps = noop) => {
                var span_3 = root_39();
                attribute_effect(span_3, () => ({
                  ...triggerProps(),
                  class: "inline-flex",
                }));
                var node_12 = child(span_3);
                buttonElement(node_12, () => ({}));
                reset(span_3);
                append($$anchor5, span_3);
              };
              Tooltip($$anchor4, {
                get trigger() {
                  return disabledTrigger;
                },
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text2 = text();
                  template_effect(() => set_text(text2, $$props.title));
                  append($$anchor5, text2);
                },
                $$slots: { default: true },
              });
            };
            var alternate_1 = ($$anchor4) => {
              Tooltip($$anchor4, {
                get trigger() {
                  return buttonElement;
                },
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_1 = text();
                  template_effect(() => set_text(text_1, $$props.title));
                  append($$anchor5, text_1);
                },
                $$slots: { default: true },
              });
            };
            if_block(node_11, ($$render) => {
              if (
                get(rendersAsButton) &&
                ($$props.href || disabled() || loading())
              )
                $$render(consequent_7);
              else $$render(alternate_1, -1);
            });
          }
          append($$anchor3, fragment_10);
        },
        $$slots: { default: true },
      });
    };
    var alternate_2 = ($$anchor2) => {
      buttonElement($$anchor2, () => ({}));
    };
    if_block(node_10, ($$render) => {
      if ($$props.title) $$render(consequent_8);
      else $$render(alternate_2, -1);
    });
  }
  append($$anchor, fragment_8);
  return pop($$exports);
}

// custom_components/occupied/frontend/src/lib/components/steps/StepEditor.svelte
var root15 = from_html(
  `<section><div class="step-name-editor"><!></div> <div class="editor-sections"><!> <!></div> <!> <div class="builder-footer"><!> <!> <!></div></section>`,
);
function StepEditor($$anchor, $$props) {
  push($$props, true);
  let context = user_derived(() => {
    void $$props.revision;
    return createStepEditorContext($$props.panel);
  });
  let editor = user_derived(() => get(context).editor),
    form = user_derived(() => get(context).form),
    t = user_derived(() => get(context).t),
    editing = user_derived(() => get(context).editing),
    submit = user_derived(() => get(context).submit),
    cancel = user_derived(() => get(context).cancel);
  var section = root15();
  let classes;
  var div = child(section);
  var node = child(div);
  {
    let $0 = user_derived(() => ({
      hideLabel: true,
      placeholder: get(editing) ? void 0 : get(t)("optional_title"),
    }));
    EditorField(node, {
      get panel() {
        return $$props.panel;
      },
      get context() {
        return get(context);
      },
      key: "name",
      label: "step_name",
      get value() {
        return get(form).name;
      },
      update: (value) => (get(form).name = value),
      get options() {
        return get($0);
      },
    });
  }
  reset(div);
  var div_1 = sibling(div, 2);
  var node_1 = child(div_1);
  TimingEditor(node_1, {
    get panel() {
      return $$props.panel;
    },
    get context() {
      return get(context);
    },
  });
  var node_2 = sibling(node_1, 2);
  ActionEditor(node_2, {
    get panel() {
      return $$props.panel;
    },
    get context() {
      return get(context);
    },
  });
  reset(div_1);
  var node_3 = sibling(div_1, 2);
  {
    let $0 = user_derived(() => ({ ...get(editor).errors }));
    FieldError(node_3, {
      get t() {
        return get(t);
      },
      key: "days",
      get errors() {
        return get($0);
      },
    });
  }
  var div_2 = sibling(node_3, 2);
  var node_4 = child(div_2);
  Button(node_4, {
    variant: "ghost",
    get disabled() {
      return $$props.panel.busy;
    },
    get onclick() {
      return get(cancel);
    },
    children: ($$anchor2, $$slotProps) => {
      next();
      var text2 = text();
      template_effect(($0) => set_text(text2, $0), [() => get(t)("cancel")]);
      append($$anchor2, text2);
    },
    $$slots: { default: true },
  });
  var node_5 = sibling(node_4, 2);
  {
    var consequent_1 = ($$anchor2) => {
      const entry = user_derived(() =>
        stepEntries(
          $$props.panel.draft,
          $$props.panel.catalog,
          $$props.panel.t,
        ).find((item) => item.id === get(editor).id),
      );
      var fragment_1 = comment();
      var node_6 = first_child(fragment_1);
      {
        var consequent = ($$anchor3) => {
          StepActions($$anchor3, {
            get panel() {
              return $$props.panel;
            },
            get entry() {
              return get(entry);
            },
            get context() {
              return get(context);
            },
          });
        };
        if_block(node_6, ($$render) => {
          if (get(entry)) $$render(consequent);
        });
      }
      append($$anchor2, fragment_1);
    };
    var alternate = ($$anchor2) => {
      StepActions($$anchor2, {
        get panel() {
          return $$props.panel;
        },
        get context() {
          return get(context);
        },
      });
    };
    if_block(node_5, ($$render) => {
      if (get(editing)) $$render(consequent_1);
      else $$render(alternate, -1);
    });
  }
  var node_7 = sibling(node_5, 2);
  {
    let $0 = user_derived(() => $$props.panel.busy || $$props.panel.stale);
    Button(node_7, {
      variant: "primary",
      "data-step-submit": true,
      get disabled() {
        return get($0);
      },
      get onclick() {
        return get(submit);
      },
      children: ($$anchor2, $$slotProps) => {
        next();
        var text_1 = text();
        template_effect(
          ($02) => set_text(text_1, $02),
          [() => get(t)("save_step")],
        );
        append($$anchor2, text_1);
      },
      $$slots: { default: true },
    });
  }
  reset(div_2);
  reset(section);
  template_effect(
    ($0) =>
      (classes = set_class(section, 1, "step-editor", null, classes, {
        "entity-conflict": $0,
      })),
    [
      () =>
        $$props.panel
          .offEntityConflicts()
          .some(
            (issue) =>
              issue.model_path?.[0] === "steps" &&
              issue.model_path[1] === get(editor).id,
          ),
    ],
  );
  append($$anchor, section);
  pop();
}

// custom_components/occupied/frontend/src/lib/controllers/random-editor-controller.ts
function openRandom(panel, entry) {
  if (panel.busy) {
    return;
  }
  if (panel.activeEditor) {
    const same = !!entry && panel.randomEditor?.id === entry.id;
    panel.requestStepExit(() => {
      if (!same) {
        openRandom(panel, entry);
      }
    });
    return;
  }
  panel.randomEditor = randomEditor(panel.draft, entry);
  panel.tab = "steps";
  panel.error = "";
  panel.issues = [];
  panel.renderView();
  focusEditor(panel, "name");
  if (entry) {
    panel.shadowRoot
      .getElementById(`random-editor-${entry.id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
function createRandomEditorContext(panel) {
  const editor = required(panel.randomEditor),
    form = editor.form,
    t = panel.t;
  const epoch = panel.epoch;
  const isCurrent = () =>
    panel.epoch === epoch && panel.activeEditor === editor;
  const refresh = (key2) => {
    panel.flush();
    focusEditor(panel, key2);
  };
  const changed = (key2) => {
    if (!canShareEntities(form.on, form.off)) {
      form.sameEntities = false;
    }
    if (form.sameEntities) {
      setActionEntities(form.off, form.on.entities);
    }
    panel.version++;
    panel.validatedVersion = -1;
    const errors = randomErrors(panel.draft, editor);
    for (const field of Object.keys(editor.errors)) {
      if (errors[field]) {
        editor.errors[field] = errors[field];
      } else {
        delete editor.errors[field];
      }
    }
    delete editor.errors[key2];
    if (key2 === "minCount" || key2 === "maxCount") {
      if (errors[key2]) {
        editor.errors[key2] = errors[key2];
      }
      if (errors.maxCount === "random_count_order_error") {
        editor.errors.maxCount = errors.maxCount;
      }
    }
    panel.flush();
  };
  const scopedEditor = (prefix, options) =>
    new Proxy(editor, {
      get(target, key2) {
        if (key2 === "errors") {
          return Object.fromEntries(
            Object.entries(target.errors)
              .filter(([field]) => field.startsWith(prefix))
              .map(([field, message]) => [field.slice(prefix.length), message]),
          );
        }
        return options && (key2 === "showEndTime" || key2 === "showEndOffset")
          ? options[key2]
          : target[key2];
      },
      set(target, key2, value) {
        if (options && (key2 === "showEndTime" || key2 === "showEndOffset")) {
          options[key2] = isBoolean(value) ? value : void 0;
          return true;
        }
        return Reflect.set(target, key2, value);
      },
    });
  const timing = (edge) => ({
    editor: scopedEditor(`${edge}.`, editor[`${edge}Options`]),
    form: new Proxy(form, {}),
    time: new Proxy(form[edge], {}),
    t,
    fieldPrefix: `${edge}.`,
    ...(edge === "start" && { randomId: editor.id }),
    changed: (key2) => changed(`${edge}.${key2}`),
    refresh: (key2) => refresh(key2 ? `${edge}.${key2}` : void 0),
  });
  const action2 = (phase) => ({
    editor: scopedEditor(`${phase}.`),
    setErrors: (errors) => {
      for (const [key2, message] of Object.entries(errors)) {
        editor.errors[`${phase}.${key2}`] = message;
      }
    },
    form: new Proxy(form[phase], {}),
    t,
    fieldPrefix: `${phase}.`,
    changed: (key2) => changed(`${phase}.${key2}`),
  });
  const submit = async () => {
    if (!isCurrent()) {
      return;
    }
    editor.errors = randomErrors(panel.draft, editor);
    if (Object.keys(editor.errors).length > 0) {
      return refresh(Object.keys(editor.errors)[0]);
    }
    try {
      for (const phase of ["on", "off"]) {
        try {
          await prepareCustomAction(panel, form[phase]);
          if (!isCurrent()) {
            return;
          }
        } catch (error) {
          if (!isCurrent()) {
            return;
          }
          editor.errors[`${phase}.customYaml`] =
            error instanceof Error ? error.message : String(error);
          return refresh(`${phase}.customYaml`);
        }
      }
      const candidate = buildRandom(panel.draft, editor);
      editor.candidatePath = ["random", editor.id];
      const conflicts = offEntityConflictIssues(candidate, panel.t);
      if (conflicts.length > 0) {
        panel.showIssues({ valid: false, issues: conflicts });
        const ownConflict = conflicts.find(
          (issue) =>
            issue.model_path?.[0] === "random" &&
            issue.model_path[1] === editor.id,
        );
        if (ownConflict) {
          panel.focusIssue(ownConflict);
        }
        return;
      }
      if (panel.document?.source === "file") {
        if (form.on.kind === "custom" || form.off.kind === "custom") {
          const version = panel.version;
          const validation = await panel.ws("editor_validate", {
            program: candidate,
          });
          if (panel.version !== version || !isCurrent()) {
            return;
          }
          if (!validation.valid) {
            panel.showIssues(validation);
            if (validation.issues.length > 0) {
              panel.focusIssue(validation.issues[0]);
            }
            return;
          }
        }
        panel.randomEditor = null;
        panel.change([], candidate, true);
      } else {
        await panel.save(candidate);
      }
    } catch (error) {
      if (isCurrent()) {
        panel.fail(error);
      }
    }
  };
  const cancel = () =>
    panel.requestStepExit(() =>
      panel.shadowRoot.getElementById(`random-card-${editor.id}`)?.focus(),
    );
  const context = { editor: new Proxy(editor, {}), t, changed };
  return {
    ...context,
    form: new Proxy(form, {}),
    timing,
    action: action2,
    submit,
    cancel,
  };
}
async function deleteRandom(panel) {
  const editor = panel.randomEditor;
  if (!editor || panel.busy) {
    return;
  }
  const candidate = copy(panel.draft);
  if (randomReferences(candidate, editor.id).length > 0) {
    panel.error = panel.t("random_dependents_error");
    panel.flush();
    return;
  }
  delete candidate.random?.[editor.id];
  if (panel.document?.source === "file") {
    panel.randomEditor = null;
    panel.change([], candidate, true);
    return;
  }
  await panel.save(candidate);
}

// custom_components/occupied/frontend/src/lib/utils/time-mark.ts
function compactOffset(value, signed) {
  const seconds = durationSeconds(String(value ?? ""));
  if (!Number.isFinite(seconds) || seconds === 0) {
    return "";
  }
  let remaining = Math.round(Math.abs(seconds));
  const parts = [];
  for (const [size, unit] of [
    [3600, "h"],
    [60, "m"],
    [1, "s"],
  ]) {
    if (!(remaining >= size)) {
      continue;
    }
    parts.push(`${Math.floor(remaining / size)}${unit}`);
    remaining %= size;
  }
  const sign = seconds < 0 ? "\u2212" : "+";
  return `${signed ? sign : ""}${parts.join(" ")}`;
}
function capitalize(value) {
  return value.charAt(0).toLocaleUpperCase() + value.slice(1);
}
function until(value, t) {
  return t("time_range_to").replace("{time}", () => value);
}
function offsetRange(time, t) {
  const start = compactOffset(time.startOffset, true);
  const end = compactOffset(time.endOffset, true);
  return end ? `${start || "0"} ${until(end, t)}` : start;
}
function timeMark(time, t, locale) {
  if (!time) {
    return { kind: "repeat", primary: "", secondary: "" };
  }
  if (time.mode === "absolute" && time.start) {
    const end2 = time.end && time.end !== time.start ? time.end : "";
    return {
      kind: "clock",
      primary: formatClock(time.start, locale),
      secondary: end2 ? until(formatClock(end2, locale), t) : "",
    };
  }
  if (time.mode === "duration") {
    return {
      kind: "duration",
      primary: compactOffset(time.minDuration, false),
      secondary:
        time.maxDuration && time.maxDuration !== time.minDuration
          ? until(compactOffset(time.maxDuration, false), t)
          : "",
    };
  }
  if (time.anchor.startsWith("sun:")) {
    return {
      kind: "sun",
      primary: capitalize(t(time.anchor.slice(4))),
      secondary: offsetRange(time, t),
    };
  }
  const end = compactOffset(time.endOffset, true);
  return {
    kind: "after",
    primary: compactOffset(time.startOffset, true) || "+0",
    secondary: end ? until(end, t) : "",
  };
}
function lampState(action2) {
  if (!action2) {
    return "mixed";
  }
  const mapping = editableEntityMapping(action2);
  const name = mapping?.action ?? action2.action ?? "";
  if (/(^|\.)turn_on$/.test(name)) {
    return "on";
  }
  return /(^|\.)turn_off$/.test(name) ? "off" : "mixed";
}

// custom_components/occupied/frontend/src/lib/components/shared/TimeMark.svelte
var root16 = from_html(`<ha-icon></ha-icon>`);
var root_113 = from_html(`<span class="step-time-secondary"> </span>`);
var root_211 = from_html(
  `<span class="step-time" aria-hidden="true"><span class="step-time-primary"><!> </span> <!></span>`,
);
function TimeMark($$anchor, $$props) {
  push($$props, true);
  let mark = user_derived(() =>
    timeMark($$props.timing, $$props.t, $$props.locale),
  );
  let endMark = user_derived(() =>
    $$props.end ? timeMark($$props.end, $$props.t, $$props.locale) : void 0,
  );
  const icons = {
    sun: "mdi:weather-sunset",
    after: "mdi:subdirectory-arrow-right",
    duration: "mdi:timer-outline",
    repeat: "mdi:repeat",
  };
  let secondary = user_derived(() =>
    get(endMark) && get(endMark).kind !== "after"
      ? $$props.t("time_range_to").replace("{time}", () => get(endMark).primary)
      : get(mark).secondary,
  );
  var span = root_211();
  var span_1 = child(span);
  var node = child(span_1);
  {
    var consequent = ($$anchor2) => {
      var ha_icon = root16();
      template_effect(
        ($0) => set_custom_element_data(ha_icon, "icon", $0),
        [
          () =>
            get(mark).kind === "sun" && $$props.timing?.anchor.endsWith("rise")
              ? "mdi:weather-sunset-up"
              : icons[get(mark).kind],
        ],
      );
      append($$anchor2, ha_icon);
    };
    if_block(node, ($$render) => {
      if (get(mark).kind !== "clock") $$render(consequent);
    });
  }
  var text2 = sibling(node);
  reset(span_1);
  var node_1 = sibling(span_1, 2);
  {
    var consequent_1 = ($$anchor2) => {
      var span_2 = root_113();
      var text_1 = only_child(span_2, true);
      template_effect(() => set_text(text_1, get(secondary)));
      append($$anchor2, span_2);
    };
    if_block(node_1, ($$render) => {
      if (get(secondary)) $$render(consequent_1);
    });
  }
  reset(span);
  template_effect(() => {
    set_attribute2(span, "data-kind", get(mark).kind);
    set_text(text2, ` ${get(mark).primary ?? ""}`);
  });
  append($$anchor, span);
  pop();
}

// custom_components/occupied/frontend/src/lib/components/shared/WarningMessages.svelte
var root17 = from_html(`<span class="step-warning-message"> </span>`);
var root_114 = from_html(`<!> <!>`, 1);
function WarningMessages($$anchor, $$props) {
  push($$props, true);
  let unresolved = user_derived(() =>
    $$props.warnings.filter((warning) => warning.code === "entity_unavailable"),
  );
  let visible = user_derived(() =>
    $$props.warnings.filter(
      (warning) =>
        warning.code !== "entity_unavailable" ||
        get(unresolved).indexOf(warning) < 2,
    ),
  );
  var fragment = root_114();
  var node = first_child(fragment);
  each(
    node,
    16,
    () => get(visible),
    (warning) => warning,
    ($$anchor2, warning) => {
      var span = root17();
      var text2 = only_child(span, true);
      template_effect(() => set_text(text2, warning.message));
      append($$anchor2, span);
    },
  );
  var node_1 = sibling(node, 2);
  {
    var consequent = ($$anchor2) => {
      var span_1 = root17();
      var text_1 = only_child(span_1, true);
      template_effect(
        ($0) => set_text(text_1, $0),
        [
          () =>
            $$props
              .t("warnings_more")
              .replace("{count}", () => String(get(unresolved).length - 2)),
        ],
      );
      append($$anchor2, span_1);
    };
    if_block(node_1, ($$render) => {
      if (get(unresolved).length > 2) $$render(consequent);
    });
  }
  append($$anchor, fragment);
  pop();
}

// custom_components/occupied/frontend/src/lib/components/steps/StepCard.svelte
var root18 = from_html(`<span class="step-status-badge"> </span>`);
var root_115 = from_html(
  `<span class="step-row-warning"><ha-icon></ha-icon> <span><!></span></span>`,
);
var root_212 = from_html(`<span class="sr-only"> </span>`);
var root_310 = from_html(`<div><!></div>`);
var root_47 = from_html(
  `<div><button type="button"><!> <span class="step-lamp" aria-hidden="true"></span> <span class="step-row-content"><span class="step-row-heading"><strong> </strong> <!></span> <span class="hint"> </span> <!></span> <span class="step-row-aside" aria-hidden="true"><span class="step-row-days"> </span> <ha-icon></ha-icon></span></button> <!></div>`,
);
function StepCard($$anchor, $$props) {
  push($$props, true);
  let t = user_derived(() => $$props.panel.t);
  let editing = user_derived(
    () =>
      $$props.panel.stepEditor?.existing &&
      $$props.panel.stepEditor.id === $$props.entry.id,
  );
  let stepDisabled = user_derived(
    () =>
      (get(editing)
        ? $$props.panel.stepEditor?.form.enabled
        : $$props.entry.enabled) === false,
  );
  let expanded = user_derived(
    () =>
      get(editing) ||
      (!$$props.panel.activeEditor &&
        $$props.panel.selectedStep === $$props.entry.id),
  );
  var div = root_47();
  let classes;
  var button = child(div);
  let classes_1;
  var node = child(button);
  {
    let $0 = user_derived(() =>
      $$props.entry.timing ? timingForm($$props.entry.timing) : void 0,
    );
    TimeMark(node, {
      get timing() {
        return get($0);
      },
      get t() {
        return get(t);
      },
      get locale() {
        return $$props.panel._hass.locale;
      },
    });
  }
  var span = sibling(node, 2);
  var span_1 = sibling(span, 2);
  var span_2 = child(span_1);
  var strong = child(span_2);
  var text2 = only_child(strong, true);
  var node_1 = sibling(strong, 2);
  {
    var consequent = ($$anchor2) => {
      var span_3 = root18();
      var text_1 = only_child(span_3, true);
      template_effect(($0) => set_text(text_1, $0), [() => get(t)("disabled")]);
      append($$anchor2, span_3);
    };
    if_block(node_1, ($$render) => {
      if (get(stepDisabled)) $$render(consequent);
    });
  }
  reset(span_2);
  var span_4 = sibling(span_2, 2);
  var text_2 = only_child(span_4);
  var node_2 = sibling(span_4, 2);
  {
    var consequent_1 = ($$anchor2) => {
      var span_5 = root_115();
      var ha_icon = child(span_5);
      set_custom_element_data(ha_icon, "icon", "mdi:alert-outline");
      set_custom_element_data(ha_icon, "aria-hidden", "true");
      var span_6 = sibling(ha_icon, 2);
      var node_3 = child(span_6);
      WarningMessages(node_3, {
        get warnings() {
          return $$props.warnings;
        },
        get t() {
          return get(t);
        },
      });
      reset(span_6);
      reset(span_5);
      template_effect(() =>
        set_attribute2(span_5, "id", `step-warning-${$$props.entry.id}`),
      );
      append($$anchor2, span_5);
    };
    var consequent_2 = ($$anchor2) => {
      var span_7 = root_212();
      var text_3 = only_child(span_7, true);
      template_effect(
        ($0) => set_text(text_3, $0),
        [
          () =>
            timingSummary($$props.entry, $$props.entries, {
              t: get(t),
              sources: $$props.panel.catalog.time_sources,
              locale: $$props.panel._hass.locale,
            }),
        ],
      );
      append($$anchor2, span_7);
    };
    if_block(node_2, ($$render) => {
      if ($$props.warnings.length > 0) $$render(consequent_1);
      else if (!get(editing)) $$render(consequent_2, 1);
    });
  }
  reset(span_1);
  var span_8 = sibling(span_1, 2);
  var span_9 = child(span_8);
  var text_4 = only_child(span_9, true);
  var ha_icon_1 = sibling(span_9, 2);
  set_class(ha_icon_1, 1, "step-chevron");
  set_custom_element_data(ha_icon_1, "icon", "mdi:chevron-right");
  reset(span_8);
  reset(button);
  var node_4 = sibling(button, 2);
  {
    var consequent_4 = ($$anchor2) => {
      var div_1 = root_310();
      var node_5 = child(div_1);
      {
        var consequent_3 = ($$anchor3) => {
          StepEditor($$anchor3, {
            get panel() {
              return $$props.panel;
            },
            get revision() {
              return $$props.revision;
            },
          });
        };
        if_block(node_5, ($$render) => {
          if ($$props.panel.stepEditor) $$render(consequent_3);
        });
      }
      reset(div_1);
      template_effect(() =>
        set_attribute2(div_1, "id", `step-editor-${$$props.entry.id}`),
      );
      append($$anchor2, div_1);
    };
    if_block(node_4, ($$render) => {
      if (get(expanded)) $$render(consequent_4);
    });
  }
  reset(div);
  template_effect(
    ($0, $1, $2, $3, $4) => {
      classes = set_class(div, 1, "step-card", null, classes, {
        "step-disabled": get(stepDisabled),
        "step-warning": $$props.warnings.length > 0,
      });
      set_attribute2(div, "data-step-id", $$props.entry.id);
      set_style(div, $0);
      set_attribute2(button, "id", `step-card-${$$props.entry.id}`);
      classes_1 = set_class(button, 1, "step-row", null, classes_1, {
        editing: get(editing) && $$props.warnings.length === 0,
      });
      button.disabled = $$props.panel.busy;
      set_attribute2(button, "aria-expanded", get(expanded));
      set_attribute2(
        button,
        "aria-controls",
        `step-editor-${$$props.entry.id}`,
      );
      set_attribute2(
        button,
        "aria-describedby",
        $$props.warnings.length > 0
          ? `step-warning-${$$props.entry.id}`
          : void 0,
      );
      set_attribute2(span, "data-lamp", $1);
      set_text(text2, $$props.entry.name);
      set_text(
        text_2,
        `${$2 ?? ""} \xB7
        ${$3 ?? ""}`,
      );
      set_text(text_4, $4);
    },
    [
      () => `--depth:${Math.min($$props.depth, 3)}`,
      () => lampState($$props.entry),
      () => actionSummary($$props.entry, get(t)),
      () =>
        entitySummary(
          $$props.panel.catalog,
          actionTargets($$props.entry),
          get(t),
        ),
      () => scheduleDaysLabel($$props.entry.days, get(t)),
    ],
  );
  delegated("click", button, () => openStep($$props.panel, $$props.entry));
  append($$anchor, div);
  pop();
}
delegate(["click"]);

// custom_components/occupied/frontend/src/lib/components/random/DeleteRandomDialog.svelte
var root19 = from_html(`<li> </li>`);
var root_116 = from_html(`<p> </p> <ul></ul> <p class="hint"> </p>`, 1);
var root_213 = from_html(
  `<dialog class="step-delete-dialog" aria-labelledby="random-delete-title"><h2 id="random-delete-title"> </h2> <p> </p> <!> <div class="step-delete-actions"><button type="button"> </button> <button type="button" class="danger"> </button></div></dialog>`,
);
function DeleteRandomDialog($$anchor, $$props) {
  push($$props, true);
  let dialog;
  let dependents = user_derived(() =>
    randomEntries($$props.panel.draft, $$props.panel.catalog).filter((entry) =>
      randomReferences(
        $$props.panel.draft,
        $$props.panel.randomEditor?.id || "",
      ).some((path) => path[1] === entry.id),
    ),
  );
  onMount(() => {
    dialog.showModal();
    dialog.querySelector("button")?.focus();
  });
  var dialog_1 = root_213();
  var h2 = child(dialog_1);
  var text2 = only_child(h2, true);
  var p = sibling(h2, 2);
  var text_1 = only_child(p, true);
  var node = sibling(p, 2);
  {
    var consequent = ($$anchor2) => {
      var fragment = root_116();
      var p_1 = first_child(fragment);
      var text_2 = only_child(p_1);
      var ul = sibling(p_1, 2);
      each(
        ul,
        21,
        () => get(dependents),
        (entry) => entry.id,
        ($$anchor3, entry) => {
          var li = root19();
          var text_3 = only_child(li, true);
          template_effect(() => set_text(text_3, get(entry).name));
          append($$anchor3, li);
        },
      );
      reset(ul);
      var p_2 = sibling(ul, 2);
      var text_4 = only_child(p_2, true);
      template_effect(
        ($0, $1) => {
          set_text(text_2, `${$0 ?? ""}:`);
          set_text(text_4, $1);
        },
        [
          () => $$props.panel.t("used_by"),
          () => $$props.panel.t("delete_dependents_hint"),
        ],
      );
      append($$anchor2, fragment);
    };
    if_block(node, ($$render) => {
      if (get(dependents).length > 0) $$render(consequent);
    });
  }
  var div = sibling(node, 2);
  var button = child(div);
  var text_5 = only_child(button, true);
  var button_1 = sibling(button, 2);
  var text_6 = only_child(button_1, true);
  reset(div);
  reset(dialog_1);
  bind_this(
    dialog_1,
    ($$value) => (dialog = $$value),
    () => dialog,
  );
  template_effect(
    ($0, $1, $2, $3) => {
      set_text(text2, $0);
      set_text(text_1, $1);
      button.disabled = $$props.panel.busy;
      set_text(text_5, $2);
      button_1.disabled =
        $$props.panel.busy || $$props.panel.stale || get(dependents).length > 0;
      set_text(text_6, $3);
    },
    [
      () => $$props.panel.t("delete_random_event_confirm"),
      () => $$props.panel.t("delete_random_event_hint"),
      () => $$props.panel.t("cancel"),
      () => $$props.panel.t("delete_random_event"),
    ],
  );
  event("close", dialog_1, function (...$$args) {
    $$props.onClose?.apply(this, $$args);
  });
  delegated("click", button, () => dialog.close());
  delegated("click", button_1, async () => {
    await deleteRandom($$props.panel);
    if (!$$props.panel.error && !$$props.panel.randomEditor) {
      dialog.close();
    }
  });
  append($$anchor, dialog_1);
  pop();
}
delegate(["click"]);

// custom_components/occupied/frontend/src/lib/components/random/AdvancedRandomSettings.svelte
var root20 = from_html(`<h3> </h3> <!>`, 1);
var root_117 = from_html(
  `<dialog class="step-advanced-dialog" aria-labelledby="random-advanced-title"><h2 id="random-advanced-title"> </h2> <!> <!> <p class="hint"> </p> <div class="step-delete-actions"><button type="button"> </button> <button type="button" class="primary"> </button></div></dialog>`,
);
function AdvancedRandomSettings($$anchor, $$props) {
  push($$props, true);
  let form = user_derived(() => $$props.context.form),
    t = user_derived(() => $$props.context.t),
    changed = user_derived(() => $$props.context.changed);
  let startStagger = state(proxy(untrack(() => staggerSettings(get(form).on))));
  let endStagger = state(proxy(untrack(() => staggerSettings(get(form).off))));
  let canStartStagger = user_derived(() => supportsStagger(get(form).on));
  let canEndStagger = user_derived(() => supportsStagger(get(form).off));
  let staggerError = user_derived(
    () =>
      (get(canStartStagger) && staggerPeriodError(get(startStagger))) ||
      (get(canEndStagger) && staggerPeriodError(get(endStagger))),
  );
  let dialog;
  onMount(() => {
    dialog.showModal();
    dialog.querySelector("input")?.focus();
  });
  function apply3() {
    if ($$props.panel.busy || get(staggerError)) {
      return;
    }
    if (get(canStartStagger)) {
      applyStagger(get(form).on, get(startStagger));
      get(changed)("on.stagger");
    }
    if (get(canEndStagger)) {
      applyStagger(get(form).off, get(endStagger));
      get(changed)("off.stagger");
    }
    dialog.close();
  }
  var dialog_1 = root_117();
  var h2 = child(dialog_1);
  var text2 = only_child(h2, true);
  var node = sibling(h2, 2);
  {
    var consequent = ($$anchor2) => {
      var fragment = root20();
      var h3 = first_child(fragment);
      var text_1 = only_child(h3, true);
      var node_1 = sibling(h3, 2);
      StaggerSettings(node_1, {
        get t() {
          return get(t);
        },
        id: "random-start-stagger",
        get disabled() {
          return $$props.panel.busy;
        },
        get settings() {
          return get(startStagger);
        },
        set settings($$value) {
          set2(startStagger, $$value, true);
        },
      });
      template_effect(
        ($0) => set_text(text_1, $0),
        [() => get(t)("start_action")],
      );
      append($$anchor2, fragment);
    };
    if_block(node, ($$render) => {
      if (get(canStartStagger)) $$render(consequent);
    });
  }
  var node_2 = sibling(node, 2);
  {
    var consequent_1 = ($$anchor2) => {
      var fragment_1 = root20();
      var h3_1 = first_child(fragment_1);
      var text_2 = only_child(h3_1, true);
      var node_3 = sibling(h3_1, 2);
      StaggerSettings(node_3, {
        get t() {
          return get(t);
        },
        id: "random-end-stagger",
        get disabled() {
          return $$props.panel.busy;
        },
        get settings() {
          return get(endStagger);
        },
        set settings($$value) {
          set2(endStagger, $$value, true);
        },
      });
      template_effect(
        ($0) => set_text(text_2, $0),
        [() => get(t)("end_action")],
      );
      append($$anchor2, fragment_1);
    };
    if_block(node_2, ($$render) => {
      if (get(canEndStagger)) $$render(consequent_1);
    });
  }
  var p = sibling(node_2, 2);
  var text_3 = only_child(p, true);
  var div = sibling(p, 2);
  var button = child(div);
  var text_4 = only_child(button, true);
  var button_1 = sibling(button, 2);
  var text_5 = only_child(button_1, true);
  reset(div);
  reset(dialog_1);
  bind_this(
    dialog_1,
    ($$value) => (dialog = $$value),
    () => dialog,
  );
  template_effect(
    ($0, $1, $2, $3) => {
      set_text(text2, $0);
      set_text(text_3, $1);
      set_text(text_4, $2);
      button_1.disabled = $$props.panel.busy || !!get(staggerError);
      set_text(text_5, $3);
    },
    [
      () => get(t)("advanced_settings"),
      () => get(t)("random_settings_hint"),
      () => get(t)("cancel"),
      () => get(t)("apply"),
    ],
  );
  event("close", dialog_1, function (...$$args) {
    $$props.onClose?.apply(this, $$args);
  });
  delegated("click", button, () => dialog.close());
  delegated("click", button_1, apply3);
  append($$anchor, dialog_1);
  pop();
}
delegate(["click"]);

// custom_components/occupied/frontend/src/lib/components/random/RandomActions.svelte
var root21 = from_html(`<p role="status"> </p>`);
var root_118 = from_html(
  `<button type="button" role="menuitem" tabindex="-1"> </button>`,
);
var root_214 = from_html(
  `<div role="separator"></div> <button type="button" role="menuitem" tabindex="-1" class="danger"> </button>`,
  1,
);
var root_311 = from_html(
  `<div class="step-editor-actions"><!> <button type="button" class="icon-button" aria-haspopup="menu" data-random-actions=""><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"></path></svg></button> <div class="step-actions-menu" popover="auto" role="menu" tabindex="-1"><!> <button type="button" role="menuitem" tabindex="-1"> </button> <button type="button" role="menuitem" tabindex="-1"> </button> <!></div></div> <!> <!>`,
  1,
);
function RandomActions($$anchor, $$props) {
  push($$props, true);
  let context = prop($$props, "context", 7);
  let menuOpen = state(false);
  let advancedOpen = state(false);
  let deleteOpen = state(false);
  let previewStatus = state("");
  let trigger;
  let menu;
  let menuId = user_derived(() => `random-actions-${context().editor.id}`);
  function closeDialog() {
    flushSync(() => {
      set2(deleteOpen, false);
      set2(advancedOpen, false);
    });
    if (trigger.isConnected) {
      trigger.focus();
    }
  }
  function closeMenu(restoreFocus = true) {
    menu.hidePopover();
    set2(menuOpen, false);
    if (restoreFocus) {
      trigger.focus();
    }
  }
  function positionMenu() {
    if (!menu.matches(":popover-open")) {
      return;
    }
    const anchor = trigger.getBoundingClientRect();
    const bounds = menu.getBoundingClientRect();
    const above = anchor.top - bounds.height - 8;
    const top = above >= 16 ? above : anchor.bottom + 8;
    menu.style.left = `${Math.max(16, Math.min(anchor.right - bounds.width, window.innerWidth - bounds.width - 16))}px`;
    menu.style.top = `${Math.max(16, Math.min(top, window.innerHeight - bounds.height - 16))}px`;
  }
  function openMenu(last = false) {
    menu.showPopover();
    set2(menuOpen, true);
    positionMenu();
    const items = [...menu.querySelectorAll("button:not(:disabled)")];
    (last ? items.at(-1) : items[0])?.focus({ preventScroll: true });
  }
  function menuKeydown(event2) {
    const items = [...menu.querySelectorAll("button:not(:disabled)")];
    const index2 = items.indexOf($$props.panel.shadowRoot.activeElement);
    if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event2.key)) {
      event2.preventDefault();
      let next2 =
        (index2 + (event2.key === "ArrowDown" ? 1 : -1) + items.length) %
        items.length;
      if (event2.key === "Home") {
        next2 = 0;
      } else if (event2.key === "End") {
        next2 = items.length - 1;
      }
      items[next2]?.focus();
    } else if (event2.key === "Escape") {
      event2.preventDefault();
      closeMenu();
    } else if (event2.key === "Tab") {
      closeMenu();
    }
  }
  var fragment = root_311();
  event("resize", $window, positionMenu);
  event("scroll", $window, positionMenu);
  var div = first_child(fragment);
  var node = child(div);
  {
    var consequent = ($$anchor2) => {
      var p = root21();
      var text2 = only_child(p, true);
      template_effect(() => set_text(text2, get(previewStatus)));
      append($$anchor2, p);
    };
    if_block(node, ($$render) => {
      if (get(previewStatus)) $$render(consequent);
    });
  }
  var button = sibling(node, 2);
  bind_this(
    button,
    ($$value) => (trigger = $$value),
    () => trigger,
  );
  var div_1 = sibling(button, 2);
  var node_1 = child(div_1);
  each(
    node_1,
    16,
    () => ["on", "off"],
    (phase) => phase,
    ($$anchor2, phase) => {
      var button_1 = root_118();
      var text_1 = only_child(button_1, true);
      template_effect(
        ($0) => {
          button_1.disabled = $$props.panel.busy;
          set_text(text_1, $0);
        },
        [
          () =>
            $$props.panel.t(
              phase === "on" ? "preview_event_start" : "preview_event_end",
            ),
        ],
      );
      delegated("click", button_1, async () => {
        closeMenu();
        set2(previewStatus, $$props.panel.t("running"), true);
        const form = context().form;
        let action2 = phase === "on" ? form.on : form.off;
        if (phase === "off" && form.sameEntities) {
          action2 = { ...form.off, entities: [...form.on.entities] };
        }
        set2(
          previewStatus,
          (await previewAction($$props.panel, action2)) || "",
          true,
        );
        if (trigger.isConnected) {
          trigger.focus();
        }
      });
      append($$anchor2, button_1);
    },
  );
  var button_2 = sibling(node_1, 2);
  var text_2 = only_child(button_2, true);
  var button_3 = sibling(button_2, 2);
  var text_3 = only_child(button_3, true);
  var node_2 = sibling(button_3, 2);
  {
    var consequent_1 = ($$anchor2) => {
      var fragment_1 = root_214();
      var button_4 = sibling(first_child(fragment_1), 2);
      var text_4 = only_child(button_4, true);
      template_effect(
        ($0) => {
          button_4.disabled = $$props.panel.busy || $$props.panel.stale;
          set_text(text_4, $0);
        },
        [() => $$props.panel.t("delete_random_event")],
      );
      delegated("click", button_4, () => {
        closeMenu(false);
        flushSync(() => set2(deleteOpen, true));
      });
      append($$anchor2, fragment_1);
    };
    if_block(node_2, ($$render) => {
      if (context().editor.existing) $$render(consequent_1);
    });
  }
  reset(div_1);
  bind_this(
    div_1,
    ($$value) => (menu = $$value),
    () => menu,
  );
  reset(div);
  var node_3 = sibling(div, 2);
  {
    var consequent_2 = ($$anchor2) => {
      DeleteRandomDialog($$anchor2, {
        get panel() {
          return $$props.panel;
        },
        onClose: closeDialog,
      });
    };
    if_block(node_3, ($$render) => {
      if (get(deleteOpen)) $$render(consequent_2);
    });
  }
  var node_4 = sibling(node_3, 2);
  {
    var consequent_3 = ($$anchor2) => {
      AdvancedRandomSettings($$anchor2, {
        get panel() {
          return $$props.panel;
        },
        get context() {
          return context();
        },
        onClose: closeDialog,
      });
    };
    if_block(node_4, ($$render) => {
      if (get(advancedOpen)) $$render(consequent_3);
    });
  }
  template_effect(
    ($0, $1, $2, $3, $4) => {
      set_attribute2(button, "aria-label", $0);
      set_attribute2(button, "title", $1);
      set_attribute2(button, "aria-expanded", get(menuOpen));
      set_attribute2(button, "aria-controls", get(menuId));
      button.disabled = $$props.panel.busy;
      set_attribute2(div_1, "id", get(menuId));
      set_attribute2(div_1, "aria-label", $2);
      button_2.disabled = $$props.panel.busy;
      set_text(text_2, $3);
      button_3.disabled = $$props.panel.busy;
      set_text(text_3, $4);
    },
    [
      () => $$props.panel.t("random_event_actions"),
      () => $$props.panel.t("random_event_actions"),
      () => $$props.panel.t("random_event_actions"),
      () => $$props.panel.t(context().form.enabled ? "disable" : "enable"),
      () => $$props.panel.t("advanced_settings"),
    ],
  );
  delegated("click", button, () => (get(menuOpen) ? closeMenu() : openMenu()));
  delegated("keydown", button, (event2) => {
    if (!(event2.key === "ArrowDown" || event2.key === "ArrowUp")) {
      return;
    }
    event2.preventDefault();
    openMenu(event2.key === "ArrowUp");
  });
  event("toggle", div_1, (event2) =>
    set2(menuOpen, event2.newState === "open"),
  );
  delegated("keydown", div_1, menuKeydown);
  delegated("click", button_2, () => {
    closeMenu();
    context().form.enabled = !context().form.enabled;
    context().changed("enabled");
  });
  delegated("click", button_3, () => {
    closeMenu(false);
    flushSync(() => set2(advancedOpen, true));
  });
  append($$anchor, fragment);
  pop();
}
delegate(["click", "keydown"]);

// custom_components/occupied/frontend/src/lib/components/random/RandomWeekdaysDialog.svelte
var root22 = from_html(`<button type="button"> </button>`);
var root_119 = from_html(
  `<label class="step-weekday-option"><input type="checkbox"/><span> </span></label>`,
);
var root_215 = from_html(
  `<p id="random-weekdays-error" class="error" role="alert"> </p>`,
);
var root_312 = from_html(
  `<dialog class="step-advanced-dialog" aria-labelledby="random-weekdays-title" aria-describedby="random-weekdays-description"><h2 id="random-weekdays-title"> </h2> <p id="random-weekdays-description" class="hint"> </p> <fieldset class="step-weekdays"><legend> </legend> <div class="step-weekday-presets"></div> <div class="step-weekday-options"></div></fieldset> <!> <div class="step-delete-actions"><button type="button"> </button> <button type="button" class="primary"> </button></div></dialog>`,
);
function RandomWeekdaysDialog($$anchor, $$props) {
  push($$props, true);
  let form = user_derived(() => $$props.context.form),
    t = user_derived(() => $$props.context.t),
    changed = user_derived(() => $$props.context.changed);
  let selectedDays = state(proxy(untrack(() => [...get(form).days])));
  let dayError = user_derived(() =>
    get(selectedDays).length > 0 ? void 0 : get(t)("days_required_error"),
  );
  let dialog;
  const presets = [
    ["every_day_label", days],
    ["weekdays", days.slice(0, 5)],
    ["weekends", days.slice(5)],
  ];
  const weekdays = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
  ];
  onMount(() => {
    dialog.showModal();
    dialog.querySelector("input")?.focus();
  });
  function apply3() {
    if ($$props.panel.busy || get(dayError)) {
      return;
    }
    get(form).days = [...get(selectedDays)];
    get(changed)("days");
    dialog.close();
  }
  var dialog_1 = root_312();
  var h2 = child(dialog_1);
  var text2 = only_child(h2, true);
  var p = sibling(h2, 2);
  var text_1 = only_child(p, true);
  var fieldset = sibling(p, 2);
  var legend = child(fieldset);
  var text_2 = only_child(legend, true);
  var div = sibling(legend, 2);
  each(
    div,
    21,
    () => presets,
    ([label2, selection]) => label2,
    ($$anchor2, $$item) => {
      var $$array = user_derived(() => to_array(get($$item), 2));
      let label2 = () => get($$array)[0];
      let selection = () => get($$array)[1];
      var button = root22();
      var text_3 = only_child(button, true);
      template_effect(
        ($0, $1) => {
          set_attribute2(button, "aria-pressed", $0);
          set_text(text_3, $1);
        },
        [
          () =>
            get(selectedDays).length === selection().length &&
            selection().every((day) => get(selectedDays).includes(day)),
          () => get(t)(label2()),
        ],
      );
      delegated("click", button, () =>
        set2(selectedDays, [...selection()], true),
      );
      append($$anchor2, button);
    },
  );
  reset(div);
  var div_1 = sibling(div, 2);
  each(
    div_1,
    22,
    () => days,
    (day) => day,
    ($$anchor2, day, index2) => {
      var label_1 = root_119();
      var input = child(label_1);
      remove_input_defaults(input);
      var span = sibling(input);
      var text_4 = only_child(span, true);
      reset(label_1);
      template_effect(
        ($0, $1) => {
          set_checked(input, $0);
          set_text(text_4, $1);
        },
        [
          () => get(selectedDays).includes(day),
          () => get(t)(weekdays[get(index2)]),
        ],
      );
      delegated("change", input, (event2) => {
        const checked = event2.currentTarget.checked;
        set2(
          selectedDays,
          days.filter((candidate) =>
            candidate === day ? checked : get(selectedDays).includes(candidate),
          ),
          true,
        );
      });
      append($$anchor2, label_1);
    },
  );
  reset(div_1);
  reset(fieldset);
  var node = sibling(fieldset, 2);
  {
    var consequent = ($$anchor2) => {
      var p_1 = root_215();
      var text_5 = only_child(p_1, true);
      template_effect(() => set_text(text_5, get(dayError)));
      append($$anchor2, p_1);
    };
    if_block(node, ($$render) => {
      if (get(dayError)) $$render(consequent);
    });
  }
  var div_2 = sibling(node, 2);
  var button_1 = child(div_2);
  var text_6 = only_child(button_1, true);
  var button_2 = sibling(button_1, 2);
  var text_7 = only_child(button_2, true);
  reset(div_2);
  reset(dialog_1);
  bind_this(
    dialog_1,
    ($$value) => (dialog = $$value),
    () => dialog,
  );
  template_effect(
    ($0, $1, $2, $3, $4) => {
      set_text(text2, $0);
      set_text(text_1, $1);
      set_attribute2(
        fieldset,
        "aria-describedby",
        get(dayError) ? "random-weekdays-error" : void 0,
      );
      fieldset.disabled = $$props.panel.busy;
      set_text(text_2, $2);
      set_text(text_6, $3);
      button_2.disabled = $$props.panel.busy || !!get(dayError);
      set_text(text_7, $4);
    },
    [
      () => get(t)("weekdays"),
      () => get(t)("random_days_hint"),
      () => get(t)("run_on"),
      () => get(t)("cancel"),
      () => get(t)("apply"),
    ],
  );
  event("close", dialog_1, function (...$$args) {
    $$props.onClose?.apply(this, $$args);
  });
  delegated("click", button_1, () => dialog.close());
  delegated("click", button_2, apply3);
  append($$anchor, dialog_1);
  pop();
}
delegate(["click", "change"]);

// custom_components/occupied/frontend/src/lib/utils/random-explanation.ts
function randomExplanation(
  form,
  program,
  catalog,
  t = translator(),
  locale,
  section = "all",
) {
  const say = (text2, values = {}) => {
    let message = t(text2);
    for (const [key2, value] of Object.entries(values)) {
      message = message.replaceAll(`{${key2}}`, () => String(value));
    }
    return message;
  };
  const entries = [
    ...stepEntries(program, catalog, t),
    ...randomEntries(program, catalog).map((entry) => ({
      id: `random:${entry.id}`,
      name: entry.name,
    })),
  ];
  const start = timingExplanation(form.start, {
    entries,
    t,
    sources: catalog.time_sources,
    includeHints: false,
    subject: "window_starts",
    days: form.days,
    locale,
  });
  let end = timingExplanation(form.end, {
    entries,
    t,
    sources: catalog.time_sources,
    includeHints: false,
    subject: "window_ends",
    locale,
  });
  let windowSeconds;
  const clockSeconds2 = (value) =>
    /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(value)
      ? value
          .split(":")
          .reduce(
            (total, part, index2) =>
              total + Number(part) * [3600, 60, 1][index2],
            0,
          )
      : NaN;
  if (
    form.start.mode === "absolute" &&
    form.end.mode === "absolute" &&
    !form.start.end &&
    !form.end.end
  ) {
    const difference =
      clockSeconds2(form.end.start) - clockSeconds2(form.start.start);
    if (Number.isFinite(difference)) {
      windowSeconds = difference < 0 ? difference + 86400 : difference;
      if (difference < 0) {
        end += ` ${t("the_next_day")}`;
      }
    }
  }
  if (form.end.mode === "duration") {
    const duration2 = durationSeconds(
      form.end.maxDuration || form.end.minDuration || "",
    );
    if (Number.isFinite(duration2) && duration2 > 0) {
      windowSeconds = duration2;
    }
  }
  const periodSentences = [
    ...(form.enabled ? [] : [t("random_disabled_hint")]),
    `${start}.`,
    `${end}.`,
  ];
  if (section === "active-period") {
    return periodSentences.join(" ");
  }
  const minDuration = durationSeconds(form.minDuration);
  const maxDuration = durationSeconds(form.maxDuration);
  const cannotFit =
    windowSeconds !== void 0 &&
    Number.isFinite(minDuration) &&
    minDuration > windowSeconds;
  const sentences = section === "all" ? periodSentences : [];
  const minimum = Number(form.minCount);
  const maximum = Number(form.maxCount);
  const validCount = (value) =>
    Number.isSafeInteger(value) && value >= 0 && value <= 1e3;
  const validCounts =
    !!form.minCount.trim() &&
    !!form.maxCount.trim() &&
    validCount(minimum) &&
    validCount(maximum) &&
    maximum >= minimum;
  if (validCounts && maximum === 0) {
    sentences.push(
      t("random_zero_count_hint"),
      t("random_dependents_skip_hint"),
    );
    return section === "actions" ? "" : sentences.join(" ");
  }
  if (cannotFit) {
    sentences.push(t("random_duration_exceeds_window"));
  } else if (!validCounts) {
    sentences.push(t("random_counts_prompt"));
  } else if (minimum === maximum) {
    sentences.push(
      minimum === 1
        ? t("random_single_event_summary")
        : say("random_count_summary", {
            count: minimum,
          }),
    );
  } else {
    sentences.push(
      say("random_count_range_summary", {
        min: minimum,
        max: maximum,
      }),
    );
  }
  if (validCounts && minimum === 0) {
    sentences.push(t("random_empty_window_hint"));
  }
  const duration = (seconds) => durationLabel(seconds, t);
  if (
    !Number.isFinite(minDuration) ||
    !Number.isFinite(maxDuration) ||
    minDuration <= 0 ||
    maxDuration < minDuration ||
    maxDuration > 604800
  ) {
    sentences.push(t("random_durations_prompt"));
  } else if (windowSeconds !== void 0 && minDuration > windowSeconds) {
    sentences.push(t("random_duration_fit_hint"));
  } else {
    const longest =
      windowSeconds === void 0
        ? maxDuration
        : Math.min(maxDuration, windowSeconds);
    sentences.push(
      minDuration === longest
        ? say("random_duration_summary", {
            duration: duration(minDuration),
          })
        : say("random_duration_range_summary", {
            min: duration(minDuration),
            max: duration(longest),
          }),
    );
  }
  if (section === "actions") {
    sentences.length = 0;
  }
  const action2 = (selected) => {
    if (selected.kind === "custom") {
      return t("custom_yaml_summary");
    }
    const names = [...new Set(selected.entities)].map((id) =>
      entityName(catalog, id),
    );
    if (names.length === 0) {
      return "";
    }
    const last = required(names.pop());
    const entities =
      names.length > 0 ? `${names.join(", ")} ${t("and")} ${last}` : last;
    if (selected.kind === "scene") {
      return say("action_activate_summary", { entities });
    }
    if (selected.kind === "cover") {
      const descriptions = {
        "cover.open_cover": "action_open_summary",
        "cover.close_cover": "action_close_summary",
        "cover.stop_cover": "action_stop_summary",
        "cover.set_cover_position": "action_position_summary",
        "cover.open_cover_tilt": "action_open_tilt_summary",
        "cover.close_cover_tilt": "action_close_tilt_summary",
        "cover.stop_cover_tilt": "action_stop_tilt_summary",
        "cover.set_cover_tilt_position": "action_tilt_position_summary",
      };
      const description = lookup(descriptions, selected.service);
      if (!description) {
        return "";
      }
      const position =
        selected.service === "cover.set_cover_position"
          ? selected.position
          : selected.tiltPosition;
      return t(description).includes("{position}") &&
        (!position.trim() ||
          !Number.isSafeInteger(Number(position)) ||
          Number(position) < 0 ||
          Number(position) > 100)
        ? ""
        : say(description, { entities, position });
    }
    if (selected.kind === "remote") {
      if (selected.service === "remote.turn_off") {
        return say("action_turn_off_summary", { entities });
      }
      return selected.activity
        ? say("action_remote_activity_summary", {
            activity: selected.activity,
            entities,
          })
        : say("action_remote_default_summary", { entities });
    }
    if (selected.kind === "service") {
      return selected.service.trim()
        ? say("action_service_summary", {
            service: selected.service.trim(),
            entities,
          })
        : "";
    }
    return say(
      selected.action === "turn_off"
        ? "action_turn_off_summary"
        : "action_turn_on_summary",
      { entities },
    );
  };
  const on2 = action2(form.on);
  const off = action2(
    form.sameEntities ? { ...form.off, entities: form.on.entities } : form.off,
  );
  if (on2 && !cannotFit && section !== "frequency") {
    sentences.push(say("random_start_action_summary", { action: on2 }));
  }
  if (off && !cannotFit && section !== "frequency") {
    sentences.push(say("random_end_action_summary", { action: off }));
  }
  if (cannotFit && section !== "actions") {
    sentences.push(t("random_duration_priority_hint"));
  } else if (section !== "actions" && validCounts && maximum === 1) {
    sentences.push(t("random_single_finish_hint"));
  }
  return sentences.join(" ");
}

// custom_components/occupied/frontend/src/lib/components/random/RandomEventEditor.svelte
var root23 = from_html(
  `<button type="button" class="randomize-count svelte-1n39iyr"> </button>`,
);
var root_120 = from_html(
  `<label class="maximum-count-label svelte-1n39iyr" for="step-maxCount"> </label> <div class="maximum-count-control count-control svelte-1n39iyr"><!> <button type="button" class="icon-button"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12Z"></path></svg></button></div>`,
  1,
);
var root_216 = from_html(
  `<label class="same-entities svelte-1n39iyr"><input type="checkbox"/> </label>`,
);
var root_313 = from_html(
  `<p class="timing-readout" data-random-actions-explanation="" aria-live="polite"> </p>`,
);
var root_48 = from_html(
  `<section><div class="step-name-editor"><!></div> <div class="active-period-header svelte-1n39iyr"><h3 class="svelte-1n39iyr"> </h3> <button type="button" aria-haspopup="dialog" data-builder-field="days" data-random-weekdays=""> </button></div> <!> <p class="hint"> </p> <div class="editor-sections"><!> <!></div> <p class="timing-readout" data-random-period-explanation="" aria-live="polite"> </p> <h3> </h3> <div><label class="minimum-count-label svelte-1n39iyr" for="step-minCount"> </label> <div class="minimum-count-control count-control svelte-1n39iyr"><!></div> <!></div> <div class="random-frequency svelte-1n39iyr"><!> <!></div> <p class="timing-readout" data-random-explanation="" aria-live="polite"> </p> <div class="editor-sections"><!> <div><!> <!></div></div> <!> <div class="builder-footer"><!> <!> <!></div></section> <!>`,
  1,
);
var $$css5 = {
  hash: "svelte-1n39iyr",
  code: '.active-period-header.svelte-1n39iyr {display:flex;align-items:center;justify-content:space-between;gap:16px;}.active-period-header.svelte-1n39iyr h3:where(.svelte-1n39iyr) {margin:0;}.random-frequency.svelte-1n39iyr {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:16px;}.random-counts.svelte-1n39iyr {display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));grid-template-areas:"minimum-label ."\n      "minimum-control randomness";gap:5px 16px;margin:14px 0;}.random-counts.with-maximum.svelte-1n39iyr {grid-template-areas:"minimum-label maximum-label"\n      "minimum-control maximum-control";}.minimum-count-label.svelte-1n39iyr {grid-area:minimum-label;}.maximum-count-label.svelte-1n39iyr {grid-area:maximum-label;}.minimum-count-control.svelte-1n39iyr {grid-area:minimum-control;}.maximum-count-control.svelte-1n39iyr {grid-area:maximum-control;}.count-control.svelte-1n39iyr {display:flex;align-items:flex-start;gap:8px;min-width:0;}.count-control.svelte-1n39iyr .field {flex:1;min-width:0;margin:0;}.randomize-count.svelte-1n39iyr {grid-area:randomness;justify-self:start;align-self:start;max-width:100%;}.same-entities.svelte-1n39iyr {display:flex;align-items:center;gap:8px;margin-top:16px;}\n\n  @media (max-width: 600px) {.random-counts.svelte-1n39iyr {grid-template-columns:minmax(96px, 1fr) minmax(0, max-content);grid-template-areas:"minimum-label minimum-label"\n        "minimum-control randomness";}.random-counts.with-maximum.svelte-1n39iyr {grid-template-columns:minmax(0, 1fr);grid-template-areas:"minimum-label"\n        "minimum-control"\n        "maximum-label"\n        "maximum-control";}.with-maximum.svelte-1n39iyr .minimum-count-control:where(.svelte-1n39iyr) {margin-bottom:12px;}.random-frequency.svelte-1n39iyr {grid-template-columns:1fr;gap:0;}\n  }',
};
function RandomEventEditor($$anchor, $$props) {
  push($$props, true);
  append_styles2($$anchor, $$css5);
  let context = user_derived(() => {
    void $$props.revision;
    return createRandomEditorContext($$props.panel);
  });
  let editor = user_derived(() => get(context).editor),
    form = user_derived(() => get(context).form),
    t = user_derived(() => get(context).t),
    changed = user_derived(() => get(context).changed),
    submit = user_derived(() => get(context).submit),
    cancel = user_derived(() => get(context).cancel);
  let actionExplanation = user_derived(() =>
    randomExplanation(
      get(form),
      $$props.panel.draft,
      $$props.panel.catalog,
      get(t),
      $$props.panel._hass.locale,
      "actions",
    ),
  );
  let weekdaysOpen = state(false);
  let weekdaysButton;
  let showMaxCount = state(
    proxy(
      untrack(() => Number(get(form).minCount) !== Number(get(form).maxCount)),
    ),
  );
  let maxCountVisible = user_derived(
    () =>
      get(showMaxCount) ||
      Number(get(form).minCount) !== Number(get(form).maxCount) ||
      !!get(editor).errors.maxCount,
  );
  async function save2() {
    await get(submit)();
    if (!$$props.panel.randomEditor?.errors.days) {
      return;
    }
    set2(weekdaysOpen, true);
  }
  function closeWeekdays() {
    flushSync(() => set2(weekdaysOpen, false));
    if (weekdaysButton.isConnected) {
      weekdaysButton.focus();
    }
  }
  var fragment = root_48();
  var section = first_child(fragment);
  let classes;
  var div = child(section);
  var node = child(div);
  {
    let $0 = user_derived(() => ({
      hideLabel: true,
      placeholder: get(t)("optional_title"),
    }));
    EditorField(node, {
      get panel() {
        return $$props.panel;
      },
      get context() {
        return get(context);
      },
      key: "name",
      label: "random_event_name",
      get value() {
        return get(form).name;
      },
      update: (value) => (get(form).name = value),
      get options() {
        return get($0);
      },
    });
  }
  reset(div);
  var div_1 = sibling(div, 2);
  var h3 = child(div_1);
  var text2 = only_child(h3, true);
  var button = sibling(h3, 2);
  let classes_1;
  var text_1 = only_child(button, true);
  bind_this(
    button,
    ($$value) => (weekdaysButton = $$value),
    () => weekdaysButton,
  );
  reset(div_1);
  var node_1 = sibling(div_1, 2);
  {
    let $0 = user_derived(() => ({ ...get(editor).errors }));
    FieldError(node_1, {
      get t() {
        return get(t);
      },
      key: "days",
      get errors() {
        return get($0);
      },
    });
  }
  var p = sibling(node_1, 2);
  var text_2 = only_child(p, true);
  var div_2 = sibling(p, 2);
  var node_2 = child(div_2);
  {
    let $0 = user_derived(() => get(context).timing("start"));
    TimingEditor(node_2, {
      get panel() {
        return $$props.panel;
      },
      get context() {
        return get($0);
      },
      heading: "period_start",
      clockLabel: "earliest_start",
      windowEndLabel: "latest_start",
      addWindowEndLabel: "randomize_window_start",
      rangeEdge: "start",
      showExplanation: false,
    });
  }
  var node_3 = sibling(node_2, 2);
  {
    let $0 = user_derived(() => get(context).timing("end"));
    TimingEditor(node_3, {
      get panel() {
        return $$props.panel;
      },
      get context() {
        return get($0);
      },
      heading: "period_end",
      clockLabel: "earliest_end",
      windowEndLabel: "latest_end",
      addWindowEndLabel: "randomize_window_end",
      rangeEdge: "end",
      showExplanation: false,
      modes: [
        ["absolute", "absolute_time"],
        ["relative", "relative_to"],
        ["duration", "duration"],
      ],
    });
  }
  reset(div_2);
  var p_1 = sibling(div_2, 2);
  var text_3 = only_child(p_1, true);
  var h3_1 = sibling(p_1, 2);
  var text_4 = only_child(h3_1, true);
  var div_3 = sibling(h3_1, 2);
  let classes_2;
  var label2 = child(div_3);
  var text_5 = only_child(label2, true);
  var div_4 = sibling(label2, 2);
  var node_4 = child(div_4);
  {
    let $0 = user_derived(() =>
      get(maxCountVisible)
        ? "minimum_events_per_window"
        : "events_per_active_period",
    );
    EditorField(node_4, {
      get panel() {
        return $$props.panel;
      },
      get context() {
        return get(context);
      },
      key: "minCount",
      get label() {
        return get($0);
      },
      get value() {
        return get(form).minCount;
      },
      update: (value) => {
        if (!get(maxCountVisible)) {
          get(form).maxCount = value;
        }
        get(form).minCount = value;
      },
      options: { type: "number", min: 0, max: 1e3, step: 1, hideLabel: true },
    });
  }
  reset(div_4);
  var node_5 = sibling(div_4, 2);
  {
    var consequent = ($$anchor2) => {
      var button_1 = root23();
      var text_6 = only_child(button_1, true);
      template_effect(
        ($0) => {
          button_1.disabled = $$props.panel.busy;
          set_text(text_6, $0);
        },
        [() => get(t)("add_randomness")],
      );
      delegated("click", button_1, () => {
        set2(showMaxCount, true);
        get(changed)("maxCount");
        focusEditor($$props.panel, "maxCount");
      });
      append($$anchor2, button_1);
    };
    var alternate = ($$anchor2) => {
      var fragment_1 = root_120();
      var label_1 = first_child(fragment_1);
      var text_7 = only_child(label_1, true);
      var div_5 = sibling(label_1, 2);
      var node_6 = child(div_5);
      {
        let $0 = user_derived(() => ({
          type: "number",
          min: Number.isSafeInteger(Number(get(form).minCount))
            ? Math.max(0, Number(get(form).minCount))
            : 0,
          max: 1e3,
          step: 1,
          hideLabel: true,
        }));
        EditorField(node_6, {
          get panel() {
            return $$props.panel;
          },
          get context() {
            return get(context);
          },
          key: "maxCount",
          label: "maximum_events_per_window",
          get value() {
            return get(form).maxCount;
          },
          update: (value) => (get(form).maxCount = value),
          get options() {
            return get($0);
          },
        });
      }
      var button_2 = sibling(node_6, 2);
      reset(div_5);
      template_effect(
        ($0, $1, $2) => {
          set_text(text_7, $0);
          set_attribute2(button_2, "aria-label", $1);
          set_attribute2(button_2, "title", $2);
          button_2.disabled = $$props.panel.busy;
        },
        [
          () => get(t)("maximum_events_per_window"),
          () => get(t)("remove_maximum_events"),
          () => get(t)("remove_maximum_events"),
        ],
      );
      delegated("click", button_2, () => {
        get(form).maxCount = get(form).minCount;
        set2(showMaxCount, false);
        delete get(editor).errors.maxCount;
        get(changed)("minCount");
        focusEditor($$props.panel, "minCount");
      });
      append($$anchor2, fragment_1);
    };
    if_block(node_5, ($$render) => {
      if (!get(maxCountVisible)) $$render(consequent);
      else $$render(alternate, -1);
    });
  }
  reset(div_3);
  var div_6 = sibling(div_3, 2);
  var node_7 = child(div_6);
  EditorField(node_7, {
    get panel() {
      return $$props.panel;
    },
    get context() {
      return get(context);
    },
    key: "minDuration",
    label: "minimum_duration",
    get value() {
      return get(form).minDuration;
    },
    update: (value) => (get(form).minDuration = value),
    options: { placeholder: "5m" },
  });
  var node_8 = sibling(node_7, 2);
  EditorField(node_8, {
    get panel() {
      return $$props.panel;
    },
    get context() {
      return get(context);
    },
    key: "maxDuration",
    label: "maximum_duration",
    get value() {
      return get(form).maxDuration;
    },
    update: (value) => (get(form).maxDuration = value),
    options: { placeholder: "15m" },
  });
  reset(div_6);
  var p_2 = sibling(div_6, 2);
  var text_8 = only_child(p_2, true);
  var div_7 = sibling(p_2, 2);
  var node_9 = child(div_7);
  {
    let $0 = user_derived(() => get(context).action("on"));
    ActionEditor(node_9, {
      get panel() {
        return $$props.panel;
      },
      get context() {
        return get($0);
      },
      heading: "when_event_starts",
      kindLabel: "start_action",
      entityLabel: "start_entities",
    });
  }
  var div_8 = sibling(node_9, 2);
  var node_10 = child(div_8);
  {
    let $0 = user_derived(() => get(context).action("off"));
    ActionEditor(node_10, {
      get panel() {
        return $$props.panel;
      },
      get context() {
        return get($0);
      },
      heading: "when_event_ends",
      kindLabel: "end_action",
      entityLabel: "end_entities",
      get hideEntities() {
        return get(form).sameEntities;
      },
    });
  }
  var node_11 = sibling(node_10, 2);
  {
    var consequent_1 = ($$anchor2) => {
      var label_2 = root_216();
      var input = child(label_2);
      remove_input_defaults(input);
      var text_9 = sibling(input, 1, true);
      reset(label_2);
      template_effect(
        ($0) => {
          set_checked(input, get(form).sameEntities);
          set_text(text_9, $0);
        },
        [() => get(t)("use_the_same_entities")],
      );
      delegated("change", input, (event2) => {
        get(form).sameEntities = event2.currentTarget.checked;
        get(changed)("sameEntities");
      });
      append($$anchor2, label_2);
    };
    var d = user_derived(() => canShareEntities(get(form).on, get(form).off));
    if_block(node_11, ($$render) => {
      if (get(d)) $$render(consequent_1);
    });
  }
  reset(div_8);
  reset(div_7);
  var node_12 = sibling(div_7, 2);
  {
    var consequent_2 = ($$anchor2) => {
      var p_3 = root_313();
      var text_10 = only_child(p_3, true);
      template_effect(() => set_text(text_10, get(actionExplanation)));
      append($$anchor2, p_3);
    };
    if_block(node_12, ($$render) => {
      if (get(actionExplanation)) $$render(consequent_2);
    });
  }
  var div_9 = sibling(node_12, 2);
  var node_13 = child(div_9);
  Button(node_13, {
    variant: "ghost",
    get disabled() {
      return $$props.panel.busy;
    },
    get onclick() {
      return get(cancel);
    },
    children: ($$anchor2, $$slotProps) => {
      next();
      var text_11 = text();
      template_effect(($0) => set_text(text_11, $0), [() => get(t)("cancel")]);
      append($$anchor2, text_11);
    },
    $$slots: { default: true },
  });
  var node_14 = sibling(node_13, 2);
  RandomActions(node_14, {
    get panel() {
      return $$props.panel;
    },
    get context() {
      return get(context);
    },
  });
  var node_15 = sibling(node_14, 2);
  {
    let $0 = user_derived(
      () =>
        $$props.panel.busy ||
        $$props.panel.stale ||
        !!get(editor).errors.minCount ||
        !!get(editor).errors.maxCount,
    );
    Button(node_15, {
      variant: "primary",
      "data-random-submit": true,
      get disabled() {
        return get($0);
      },
      onclick: save2,
      children: ($$anchor2, $$slotProps) => {
        next();
        var text_12 = text();
        template_effect(
          ($02) => set_text(text_12, $02),
          [() => get(t)("save_random_event")],
        );
        append($$anchor2, text_12);
      },
      $$slots: { default: true },
    });
  }
  reset(div_9);
  reset(section);
  var node_16 = sibling(section, 2);
  {
    var consequent_3 = ($$anchor2) => {
      RandomWeekdaysDialog($$anchor2, {
        get panel() {
          return $$props.panel;
        },
        get context() {
          return get(context);
        },
        onClose: closeWeekdays,
      });
    };
    if_block(node_16, ($$render) => {
      if (get(weekdaysOpen)) $$render(consequent_3);
    });
  }
  template_effect(
    ($0, $1, $2, $3, $4, $5, $6, $7) => {
      classes = set_class(
        section,
        1,
        "step-editor random-editor",
        null,
        classes,
        { "entity-conflict": $0 },
      );
      set_text(text2, $1);
      set_attribute2(button, "aria-expanded", get(weekdaysOpen));
      set_attribute2(
        button,
        "aria-describedby",
        get(editor).errors.days ? "step-error-days" : void 0,
      );
      button.disabled = $$props.panel.busy;
      classes_1 = set_class(button, 1, "", null, classes_1, {
        error: !!get(editor).errors.days,
      });
      set_text(text_1, $2);
      set_text(text_2, $3);
      set_text(text_3, $4);
      set_text(text_4, $5);
      classes_2 = set_class(
        div_3,
        1,
        "random-counts svelte-1n39iyr",
        null,
        classes_2,
        { "with-maximum": get(maxCountVisible) },
      );
      set_text(text_5, $6);
      set_text(text_8, $7);
    },
    [
      () =>
        $$props.panel
          .offEntityConflicts()
          .some(
            (issue) =>
              issue.model_path?.[0] === "random" &&
              issue.model_path[1] === get(editor).id,
          ),
      () => get(t)("active_period"),
      () => get(t)("weekdays"),
      () => get(t)("active_period_hint"),
      () =>
        randomExplanation(
          get(form),
          $$props.panel.draft,
          $$props.panel.catalog,
          get(t),
          $$props.panel._hass.locale,
          "active-period",
        ),
      () => get(t)("frequency_and_duration"),
      () =>
        get(t)(
          get(maxCountVisible)
            ? "minimum_events_per_window"
            : "events_per_active_period",
        ),
      () =>
        randomExplanation(
          get(form),
          $$props.panel.draft,
          $$props.panel.catalog,
          get(t),
          $$props.panel._hass.locale,
          "frequency",
        ),
    ],
  );
  delegated("click", button, () => set2(weekdaysOpen, true));
  append($$anchor, fragment);
  pop();
}
delegate(["click", "change"]);

// custom_components/occupied/frontend/src/lib/components/random/RandomCard.svelte
var root24 = from_html(`<span class="step-status-badge"> </span>`);
var root_121 = from_html(
  `<span class="step-row-warning"><ha-icon></ha-icon> <span><!></span></span>`,
);
var root_217 = from_html(`<span class="sr-only"> </span>`);
var root_314 = from_html(
  `<div><button type="button"><!> <span class="step-lamp" data-lamp="mixed" aria-hidden="true"></span> <span class="step-row-content"><span class="step-row-heading"><strong> </strong><!></span> <span class="hint"> </span> <!></span> <span class="step-row-aside" aria-hidden="true"><span class="step-row-days"> </span> <ha-icon></ha-icon></span></button> <div><!></div></div>`,
);
function RandomCard($$anchor, $$props) {
  push($$props, true);
  let t = user_derived(() => $$props.panel.t);
  let editing = user_derived(
    () =>
      $$props.panel.randomEditor?.existing &&
      $$props.panel.randomEditor.id === $$props.entry.id,
  );
  let disabled = user_derived(
    () =>
      (get(editing)
        ? $$props.panel.randomEditor?.form.enabled
        : $$props.entry.enabled) === false,
  );
  var div = root_314();
  let classes;
  var button = child(div);
  let classes_1;
  var node = child(button);
  {
    let $0 = user_derived(() => timingForm($$props.entry.start));
    let $1 = user_derived(() => timingForm($$props.entry.end));
    TimeMark(node, {
      get timing() {
        return get($0);
      },
      get end() {
        return get($1);
      },
      get t() {
        return get(t);
      },
      get locale() {
        return $$props.panel._hass.locale;
      },
    });
  }
  var span = sibling(node, 4);
  var span_1 = child(span);
  var strong = child(span_1);
  var text2 = only_child(strong, true);
  var node_1 = sibling(strong);
  {
    var consequent = ($$anchor2) => {
      var span_2 = root24();
      var text_1 = only_child(span_2, true);
      template_effect(($0) => set_text(text_1, $0), [() => get(t)("disabled")]);
      append($$anchor2, span_2);
    };
    if_block(node_1, ($$render) => {
      if (get(disabled)) $$render(consequent);
    });
  }
  reset(span_1);
  var span_3 = sibling(span_1, 2);
  var text_2 = only_child(span_3);
  var node_2 = sibling(span_3, 2);
  {
    var consequent_1 = ($$anchor2) => {
      var span_4 = root_121();
      var ha_icon = child(span_4);
      set_custom_element_data(ha_icon, "icon", "mdi:alert-outline");
      set_custom_element_data(ha_icon, "aria-hidden", "true");
      var span_5 = sibling(ha_icon, 2);
      var node_3 = child(span_5);
      WarningMessages(node_3, {
        get warnings() {
          return $$props.warnings;
        },
        get t() {
          return get(t);
        },
      });
      reset(span_5);
      reset(span_4);
      template_effect(() =>
        set_attribute2(span_4, "id", `random-warning-${$$props.entry.id}`),
      );
      append($$anchor2, span_4);
    };
    var consequent_2 = ($$anchor2) => {
      var span_6 = root_217();
      var text_3 = only_child(span_6);
      template_effect(
        ($0, $1) => set_text(text_3, `${$0 ?? ""}, ${$1 ?? ""}`),
        [
          () =>
            timingExplanation(timingForm($$props.entry.start), {
              entries: $$props.entries,
              t: get(t),
              sources: $$props.panel.catalog.time_sources,
              subject: "starts",
              includeHints: false,
              locale: $$props.panel._hass.locale,
            }),
          () =>
            timingExplanation(timingForm($$props.entry.end), {
              entries: $$props.entries,
              t: get(t),
              sources: $$props.panel.catalog.time_sources,
              subject: "ends",
              includeHints: false,
              locale: $$props.panel._hass.locale,
            }),
        ],
      );
      append($$anchor2, span_6);
    };
    if_block(node_2, ($$render) => {
      if ($$props.warnings.length > 0) $$render(consequent_1);
      else if (!get(editing)) $$render(consequent_2, 1);
    });
  }
  reset(span);
  var span_7 = sibling(span, 2);
  var span_8 = child(span_7);
  var text_4 = only_child(span_8, true);
  var ha_icon_1 = sibling(span_8, 2);
  set_class(ha_icon_1, 1, "step-chevron");
  set_custom_element_data(ha_icon_1, "icon", "mdi:chevron-right");
  reset(span_7);
  reset(button);
  var div_1 = sibling(button, 2);
  var node_4 = child(div_1);
  {
    var consequent_3 = ($$anchor2) => {
      RandomEventEditor($$anchor2, {
        get panel() {
          return $$props.panel;
        },
        get revision() {
          return $$props.revision;
        },
      });
    };
    if_block(node_4, ($$render) => {
      if (get(editing)) $$render(consequent_3);
    });
  }
  reset(div_1);
  reset(div);
  template_effect(
    ($0, $1, $2, $3, $4) => {
      classes = set_class(div, 1, "step-card", null, classes, {
        "step-disabled": get(disabled),
        "step-warning": $$props.warnings.length > 0,
      });
      set_attribute2(div, "data-random-id", $$props.entry.id);
      set_style(div, $0);
      set_attribute2(button, "id", `random-card-${$$props.entry.id}`);
      classes_1 = set_class(button, 1, "step-row", null, classes_1, {
        editing: get(editing) && $$props.warnings.length === 0,
      });
      set_attribute2(button, "aria-label", $1);
      set_attribute2(button, "aria-expanded", get(editing));
      set_attribute2(
        button,
        "aria-controls",
        `random-editor-${$$props.entry.id}`,
      );
      set_attribute2(
        button,
        "aria-describedby",
        $$props.warnings.length > 0
          ? `random-warning-${$$props.entry.id}`
          : void 0,
      );
      button.disabled = $$props.panel.busy;
      set_text(text2, $$props.entry.name);
      set_text(
        text_2,
        `${$2 ?? ""} \xB7
        ${$3 ?? ""}`,
      );
      set_text(text_4, $4);
      set_attribute2(div_1, "id", `random-editor-${$$props.entry.id}`);
    },
    [
      () => `--depth:${Math.min($$props.depth, 3)}`,
      () =>
        get(disabled)
          ? `${$$props.entry.name} \xB7 ${get(t)("disabled")}`
          : $$props.entry.name,
      () => get(t)("random_event"),
      () =>
        entitySummary(
          $$props.panel.catalog,
          [
            .../* @__PURE__ */ new Set([
              ...actionTargets($$props.entry.on),
              ...actionTargets($$props.entry.off),
            ]),
          ],
          get(t),
        ),
      () => scheduleDaysLabel($$props.entry.days, get(t)),
    ],
  );
  delegated("click", button, () => openRandom($$props.panel, $$props.entry));
  append($$anchor, div);
  pop();
}
delegate(["click"]);

// custom_components/occupied/frontend/src/lib/components/steps/StepsView.svelte
var root25 = from_html(`<div class="activity-add-buttons"><!> <!></div>`);
var root_122 = from_html(
  `<section class="step-empty"><h2> </h2> <p class="hint"> </p> <!></section>`,
);
var root_218 = from_html(`<span></span>`);
var root_315 = from_html(`<span class="step-tree-stem"></span>`);
var root_49 = from_html(
  `<div class="step-tree-item"><span class="step-tree-connectors" aria-hidden="true"><!> <!></span> <!></div>`,
);
var root_56 = from_html(
  `<div class="step-list"><!> <div class="ledger-footer"><!></div></div>`,
);
function StepsView($$anchor, $$props) {
  push($$props, true);
  const addButtons = ($$anchor2, empty = noop) => {
    var div = root25();
    var node = child(div);
    Button(node, {
      variant: "primary",
      "data-create-step": true,
      get disabled() {
        return $$props.panel.busy;
      },
      onclick: () => startStep($$props.panel),
      children: ($$anchor3, $$slotProps) => {
        next();
        var text2 = text();
        template_effect(
          ($0) => set_text(text2, $0),
          [() => get(t)(empty() ? "create_your_first_step" : "create_step")],
        );
        append($$anchor3, text2);
      },
      $$slots: { default: true },
    });
    var node_1 = sibling(node, 2);
    Button(node_1, {
      "data-create-random": true,
      get disabled() {
        return $$props.panel.busy;
      },
      onclick: () => openRandom($$props.panel),
      children: ($$anchor3, $$slotProps) => {
        next();
        var text_1 = text();
        template_effect(
          ($0) => set_text(text_1, $0),
          [() => get(t)("create_random_event")],
        );
        append($$anchor3, text_1);
      },
      $$slots: { default: true },
    });
    reset(div);
    append($$anchor2, div);
  };
  let data = user_derived(() => {
    void $$props.revision;
    const steps = stepEntries(
      $$props.panel.draft,
      $$props.panel.catalog,
      $$props.panel.t,
    );
    const random = randomEntries($$props.panel.draft, $$props.panel.catalog);
    const entries2 = [
      ...steps.map((entry) => ({ kind: "step", ...entry })),
      ...random.map((entry) => ({
        kind: "random",
        ...entry,
        id: `random:${entry.id}`,
        randomEntry: entry,
        timing: entry.start,
      })),
    ];
    return {
      t: $$props.panel.t,
      entries: entries2,
      tree: stepTree(entries2, $$props.panel.catalog.time_sources),
      issues: $$props.panel.visibleIssues().map((issue) => ({
        issue,
        stepId: warningStepId(issue, steps),
        randomId: warningRandomId(issue, random),
      })),
    };
  });
  let t = user_derived(() => get(data).t),
    entries = user_derived(() => get(data).entries),
    tree = user_derived(() => get(data).tree),
    issues = user_derived(() => get(data).issues);
  var fragment_2 = comment();
  var node_2 = first_child(fragment_2);
  {
    var consequent = ($$anchor2) => {
      var section = root_122();
      var h2 = child(section);
      var text_2 = only_child(h2, true);
      var p = sibling(h2, 2);
      var text_3 = only_child(p, true);
      var node_3 = sibling(p, 2);
      addButtons(node_3, () => true);
      reset(section);
      template_effect(
        ($0, $1) => {
          set_text(text_2, $0);
          set_text(text_3, $1);
        },
        [() => get(t)("activity"), () => get(t)("activity_hint")],
      );
      append($$anchor2, section);
    };
    var alternate_1 = ($$anchor2) => {
      var div_1 = root_56();
      var node_4 = child(div_1);
      each(
        node_4,
        19,
        () => get(tree),
        ({ entry, depth: depth2, branches }) => entry.id,
        ($$anchor3, $$item, index2) => {
          let entry = () => get($$item).entry;
          let depth2 = () => get($$item).depth;
          let branches = () => get($$item).branches;
          const stem = user_derived(
            () =>
              (get(tree)[get(index2) + 1]?.depth ?? 0) > depth2() &&
              depth2() < 3,
          );
          var div_2 = root_49();
          var span = child(div_2);
          var node_5 = child(span);
          each(
            node_5,
            17,
            () => branches().slice(0, 3),
            index,
            ($$anchor4, continues, level) => {
              var fragment_3 = comment();
              var node_6 = first_child(fragment_3);
              {
                var consequent_1 = ($$anchor5) => {
                  var span_1 = root_218();
                  let classes;
                  set_style(span_1, `--level:${level}`);
                  template_effect(
                    () =>
                      (classes = set_class(
                        span_1,
                        1,
                        "step-tree-line",
                        null,
                        classes,
                        {
                          "step-tree-branch": level === depth2() - 1,
                          "step-tree-last": !get(continues),
                        },
                      )),
                  );
                  append($$anchor5, span_1);
                };
                if_block(node_6, ($$render) => {
                  if (get(continues) || level === depth2() - 1)
                    $$render(consequent_1);
                });
              }
              append($$anchor4, fragment_3);
            },
          );
          var node_7 = sibling(node_5, 2);
          {
            var consequent_2 = ($$anchor4) => {
              var span_2 = root_315();
              template_effect(() => set_style(span_2, `--level:${depth2()}`));
              append($$anchor4, span_2);
            };
            if_block(node_7, ($$render) => {
              if (get(stem)) $$render(consequent_2);
            });
          }
          reset(span);
          var node_8 = sibling(span, 2);
          {
            var consequent_3 = ($$anchor4) => {
              {
                let $0 = user_derived(() =>
                  get(issues)
                    .filter(
                      ({ randomId }) => randomId === entry().randomEntry.id,
                    )
                    .map(({ issue }) => issue),
                );
                RandomCard($$anchor4, {
                  get panel() {
                    return $$props.panel;
                  },
                  get revision() {
                    return $$props.revision;
                  },
                  get entry() {
                    return entry().randomEntry;
                  },
                  get depth() {
                    return depth2();
                  },
                  get entries() {
                    return get(entries);
                  },
                  get warnings() {
                    return get($0);
                  },
                });
              }
            };
            var alternate = ($$anchor4) => {
              {
                let $0 = user_derived(() =>
                  get(issues)
                    .filter(({ stepId }) => stepId === entry().id)
                    .map(({ issue }) => issue),
                );
                StepCard($$anchor4, {
                  get panel() {
                    return $$props.panel;
                  },
                  get revision() {
                    return $$props.revision;
                  },
                  get entry() {
                    return entry();
                  },
                  get depth() {
                    return depth2();
                  },
                  get entries() {
                    return get(entries);
                  },
                  get warnings() {
                    return get($0);
                  },
                });
              }
            };
            if_block(node_8, ($$render) => {
              if (entry().kind === "random") $$render(consequent_3);
              else $$render(alternate, -1);
            });
          }
          reset(div_2);
          append($$anchor3, div_2);
        },
      );
      var div_3 = sibling(node_4, 2);
      var node_9 = child(div_3);
      addButtons(node_9, () => false);
      reset(div_3);
      reset(div_1);
      template_effect(
        ($0) => set_attribute2(div_1, "aria-label", $0),
        [() => get(t)("activity")],
      );
      append($$anchor2, div_1);
    };
    if_block(node_2, ($$render) => {
      if (get(entries).length === 0) $$render(consequent);
      else $$render(alternate_1, -1);
    });
  }
  append($$anchor, fragment_2);
  pop();
}

// node_modules/.pnpm/kumo-svelte@0.19.1_svelte@5.60.2_@typescript-eslint+types@8.74.0_/node_modules/kumo-svelte/dist/components/badge/Badge.svelte
var KUMO_BADGE_BASE_STYLES =
  "inline-flex w-fit flex-none shrink-0 items-center justify-self-start gap-1 rounded-full px-2 py-0.5 text-xs/4 font-medium whitespace-nowrap [a:hover_&]:ring [a:hover_&]:ring-current";
var KUMO_BADGE_VARIANTS = {
  primary: "bg-kumo-badge-inverted text-kumo-badge-inverted",
  secondary: "bg-kumo-badge-secondary text-kumo-badge-neutral-subtle",
  error: "bg-kumo-danger-tint text-kumo-danger",
  warning: "bg-kumo-warning-tint text-kumo-warning",
  success: "bg-kumo-success-tint text-kumo-success",
  destructive: "bg-kumo-badge-red text-white",
  info: "bg-kumo-info-tint text-kumo-info",
  beta: "border border-dashed border-kumo-brand bg-transparent text-kumo-link",
  outline: "border border-kumo-fill bg-kumo-base text-kumo-default",
  red: "bg-kumo-badge-red text-white",
  green: "bg-kumo-badge-green text-white",
  neutral: "bg-kumo-badge-neutral text-white",
  orange: "bg-kumo-badge-orange text-black",
  purple: "bg-kumo-badge-purple text-white",
  teal: "bg-kumo-badge-teal text-white",
  "teal-subtle": "bg-kumo-badge-teal-subtle text-kumo-badge-teal-subtle",
  blue: "bg-kumo-badge-blue text-white",
};
var KUMO_BADGE_APPEARANCES = {
  filled: "",
  dot: "gap-1.5 bg-transparent text-kumo-default ring ring-kumo-hairline",
};
var KUMO_BADGE_DOT_COLORS = {
  success: "bg-kumo-success",
  warning: "bg-kumo-badge-orange",
  error: "bg-kumo-badge-red",
  neutral: "bg-kumo-badge-neutral",
};
var rest_excludes3 = /* @__PURE__ */ new Set([
  "$$slots",
  "$$events",
  "$$legacy",
  "children",
  "class",
  "variant",
  "appearance",
  "icon",
]);
var root26 = from_html(
  `<span data-kumo-component="Badge" aria-hidden="true"></span>`,
);
var root_123 = from_html(
  `<span data-kumo-component="Badge" class="flex h-lh w-3 shrink-0 items-center justify-center [&amp;>svg]:size-3"><!></span>`,
);
var root_219 = from_html(`<span><!> <!> <!></span>`);
function Badge($$anchor, $$props) {
  push($$props, true);
  let variant = prop($$props, "variant", 3, "primary"),
    appearance = prop($$props, "appearance", 3, "filled"),
    rest = rest_props($$props, rest_excludes3);
  const dotColor = user_derived(() =>
    appearance() === "dot" ? KUMO_BADGE_DOT_COLORS[variant()] : void 0,
  );
  var span = root_219();
  attribute_effect(
    span,
    ($0) => ({ "data-kumo-component": "Badge", class: $0, ...rest }),
    [
      () =>
        cn(
          KUMO_BADGE_BASE_STYLES,
          appearance() === "dot" ? void 0 : KUMO_BADGE_VARIANTS[variant()],
          KUMO_BADGE_APPEARANCES[appearance()],
          $$props.icon && appearance() === "filled" && "pl-1.5",
          $$props.class,
        ),
    ],
  );
  var node = child(span);
  {
    var consequent = ($$anchor2) => {
      var span_1 = root26();
      template_effect(
        ($0) => set_class(span_1, 1, $0),
        [() => clsx2(cn("size-1.75 shrink-0 rounded-full", get(dotColor)))],
      );
      append($$anchor2, span_1);
    };
    if_block(node, ($$render) => {
      if (get(dotColor)) $$render(consequent);
    });
  }
  var node_1 = sibling(node, 2);
  {
    var consequent_1 = ($$anchor2) => {
      var span_2 = root_123();
      var node_2 = child(span_2);
      component(
        node_2,
        () => $$props.icon,
        ($$anchor3, Icon_1) => {
          Icon_1($$anchor3, {});
        },
      );
      reset(span_2);
      append($$anchor2, span_2);
    };
    if_block(node_1, ($$render) => {
      if ($$props.icon && appearance() === "filled") $$render(consequent_1);
    });
  }
  var node_3 = sibling(node_1, 2);
  snippet(node_3, () => $$props.children ?? noop);
  reset(span);
  append($$anchor, span);
  pop();
}

// custom_components/occupied/frontend/src/lib/components/settings/RunConditionSettings.svelte
var root27 = from_html(
  `<div><ha-selector></ha-selector> <button type="button" class="icon-button svelte-111t7iy"><ha-icon></ha-icon></button></div>`,
);
var root_124 = from_html(
  `<p class="managed-warning svelte-111t7iy" id="off-entities-conflict" role="alert"> </p>`,
);
var root_220 = from_html(
  `<div class="setting-row"><label class="setting-label" for="run-condition-delay"> </label> <div class="setting-control"><input class="delay-input svelte-111t7iy" id="run-condition-delay" type="text"/> <!></div></div> <div class="setting-row setting-row-stacked"><p class="setting-label" id="run-condition-offEntities-label"> </p> <div id="run-condition-offEntities" role="group" aria-labelledby="run-condition-offEntities-label"><!> <ha-selector></ha-selector></div> <!> <!></div>`,
  1,
);
var root_316 = from_html(
  `<fieldset class="svelte-111t7iy"><legend class="sr-only"> </legend> <div class="setting-row"><label class="setting-label" for="run-condition-entity"> </label> <div class="setting-control"><ha-selector></ha-selector> <!></div></div> <div class="setting-row"><label class="setting-label" for="run-condition-states"> </label> <div class="setting-control"><ha-selector></ha-selector> <!></div></div> <label class="setting-row"><span class="setting-label"> </span> <input type="checkbox" class="switch"/></label> <!></fieldset>`,
);
var root_410 = from_html(`<p class="hint"> </p>`);
var root_57 = from_html(`<p class="svelte-111t7iy"> </p>`);
var root_66 = from_html(`<p class="sr-only" role="status"> </p>`);
var root_73 = from_html(
  `<section><div class="settings-heading"><h2> </h2> <!></div> <label class="setting-row"><span class="setting-text"><span class="setting-label"> </span> <span class="setting-hint"> </span></span> <input type="checkbox" class="switch"/></label> <!> <!> <div class="actions svelte-111t7iy"><!> <!> <!></div> <!></section>`,
);
var $$css6 = {
  hash: "svelte-111t7iy",
  code: "fieldset.svelte-111t7iy {margin:0;padding:0;border:0;}.delay-input.svelte-111t7iy {width:8rem;}.actions.svelte-111t7iy {display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:0.5rem;margin-top:1rem;padding-top:1rem;border-top:1px solid var(--color-kumo-hairline);}.actions.svelte-111t7iy p:where(.svelte-111t7iy) {margin:0 auto 0 0;font-size:13px;color:var(--text-color-kumo-subtle);}.managed-warning.svelte-111t7iy {color:var(--text-color-kumo-warning);}.off-entity-row.svelte-111t7iy {display:flex;align-items:center;gap:0.5rem;margin-bottom:0.5rem;}.off-entity-row.svelte-111t7iy ha-selector:where(.svelte-111t7iy) {flex:1;min-width:0;}.off-entity-row.svelte-111t7iy .icon-button:where(.svelte-111t7iy) {--mdc-icon-size: 18px;}.off-entity-row.entity-conflict.svelte-111t7iy {padding:0.25rem;border-radius:0.5rem;}",
};
function RunConditionSettings($$anchor, $$props) {
  push($$props, true);
  append_styles2($$anchor, $$css6);
  let data = user_derived(() => {
    void $$props.revision;
    return {
      t: $$props.panel.t,
      form: $$props.panel.runConditionForm,
      errors: $$props.panel.runConditionErrors,
      snapshot: $$props.panel.runtimeSnapshot,
      managedExtras: managedOffEntities(
        $$props.panel.draft,
        $$props.panel.runConditionForm?.offEntities ?? [],
      ),
    };
  });
  let t = user_derived(() => get(data).t),
    form = user_derived(() => get(data).form),
    errors = user_derived(() => get(data).errors),
    snapshot2 = user_derived(() => get(data).snapshot),
    managedExtras = user_derived(() => get(data).managedExtras);
  let current = user_derived(() =>
    $$props.panel.catalog.entities.find(
      (item) => item.entity_id === get(form)?.entityId,
    ),
  );
  let now = state(proxy(Date.now()));
  let deadline = user_derived(
    () => get(snapshot2).run_condition?.activation_deadline,
  );
  let remaining = user_derived(() =>
    get(deadline)
      ? Math.max(0, Math.ceil((Date.parse(get(deadline)) - get(now)) / 1e3))
      : 0,
  );
  user_effect(() => {
    if ($$props.panel.runConditionForm) {
      return;
    }
    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) {
        $$props.panel.openRunCondition();
      }
    });
    return () => {
      cancelled = true;
    };
  });
  user_effect(() => {
    if (!get(deadline)) {
      return;
    }
    const timer = setInterval(() => {
      set2(now, Date.now(), true);
    }, 1e3);
    return () => clearInterval(timer);
  });
  var fragment = comment();
  var node = first_child(fragment);
  {
    var consequent_7 = ($$anchor2) => {
      var section = root_73();
      let classes;
      var div = child(section);
      var h2 = child(div);
      var text2 = only_child(h2, true);
      var node_1 = sibling(h2, 2);
      {
        var consequent = ($$anchor3) => {
          {
            let $0 = user_derived(() =>
              get(snapshot2).run_condition.matches ? "success" : "neutral",
            );
            Badge($$anchor3, {
              appearance: "dot",
              get variant() {
                return get($0);
              },
              children: ($$anchor4, $$slotProps) => {
                next();
                var text_1 = text();
                template_effect(() => set_text(text_1, get(snapshot2).reason));
                append($$anchor4, text_1);
              },
              $$slots: { default: true },
            });
          }
        };
        if_block(node_1, ($$render) => {
          if (get(snapshot2).run_condition && get(snapshot2).reason)
            $$render(consequent);
        });
      }
      reset(div);
      var label2 = sibling(div, 2);
      var span = child(label2);
      var span_1 = child(span);
      var text_2 = only_child(span_1, true);
      var span_2 = sibling(span_1, 2);
      var text_3 = only_child(span_2, true);
      reset(span);
      var input = sibling(span, 2);
      remove_input_defaults(input);
      reset(label2);
      var node_2 = sibling(label2, 2);
      {
        var consequent_3 = ($$anchor3) => {
          var fieldset = root_316();
          var legend = child(fieldset);
          var text_4 = only_child(legend, true);
          var div_1 = sibling(legend, 2);
          var label_1 = child(div_1);
          var text_5 = only_child(label_1, true);
          var div_2 = sibling(label_1, 2);
          var ha_selector = child(div_2);
          set_custom_element_data(ha_selector, "id", "run-condition-entity");
          template_effect(
            ($0) => set_custom_element_data(ha_selector, "aria-label", $0),
            [() => get(t)("run_condition_entity")],
          );
          action(
            ha_selector,
            ($$node, $$action_arg) => properties?.($$node, $$action_arg),
            () => ({
              hass: $$props.panel._hass,
              selector: { entity: {} },
              value: get(form).entityId,
              disabled: $$props.panel.busy || $$props.panel.yamlDirty,
            }),
          );
          var node_3 = sibling(ha_selector, 2);
          FieldError(node_3, {
            get t() {
              return get(t);
            },
            get errors() {
              return get(errors);
            },
            key: "entityId",
            fieldPrefix: "run-condition-",
          });
          reset(div_2);
          reset(div_1);
          var div_3 = sibling(div_1, 2);
          var label_2 = child(div_3);
          var text_6 = only_child(label_2, true);
          var div_4 = sibling(label_2, 2);
          var ha_selector_1 = child(div_4);
          set_custom_element_data(ha_selector_1, "id", "run-condition-states");
          template_effect(
            ($0) => set_custom_element_data(ha_selector_1, "aria-label", $0),
            [() => get(t)("run_condition_states")],
          );
          action(
            ha_selector_1,
            ($$node, $$action_arg) => properties?.($$node, $$action_arg),
            () => ({
              hass: $$props.panel._hass,
              selector: {
                select: {
                  multiple: true,
                  custom_value: true,
                  options: runConditionStateOptions(
                    get(form).entityId,
                    get(form).states,
                    get(current)?.state,
                  ),
                },
              },
              value: get(form).states,
              disabled: $$props.panel.busy || $$props.panel.yamlDirty,
            }),
          );
          var node_4 = sibling(ha_selector_1, 2);
          FieldError(node_4, {
            get t() {
              return get(t);
            },
            get errors() {
              return get(errors);
            },
            key: "states",
            fieldPrefix: "run-condition-",
          });
          reset(div_4);
          reset(div_3);
          var label_3 = sibling(div_3, 2);
          var span_3 = child(label_3);
          var text_7 = only_child(span_3, true);
          var input_1 = sibling(span_3, 2);
          remove_input_defaults(input_1);
          reset(label_3);
          var node_5 = sibling(label_3, 2);
          {
            var consequent_2 = ($$anchor4) => {
              var fragment_3 = root_220();
              var div_5 = first_child(fragment_3);
              var label_4 = child(div_5);
              var text_8 = only_child(label_4, true);
              var div_6 = sibling(label_4, 2);
              var input_2 = child(div_6);
              remove_input_defaults(input_2);
              var node_6 = sibling(input_2, 2);
              FieldError(node_6, {
                get t() {
                  return get(t);
                },
                get errors() {
                  return get(errors);
                },
                key: "startDelay",
                fieldPrefix: "run-condition-",
              });
              reset(div_6);
              reset(div_5);
              var div_7 = sibling(div_5, 2);
              var p = child(div_7);
              var text_9 = only_child(p, true);
              var div_8 = sibling(p, 2);
              var node_7 = child(div_8);
              each(
                node_7,
                18,
                () => get(form).offEntities,
                (entity) => entity,
                ($$anchor5, entity, index2) => {
                  const conflict = user_derived(() =>
                    get(managedExtras).includes(entity),
                  );
                  var div_9 = root27();
                  let classes_1;
                  var ha_selector_2 = child(div_9);
                  template_effect(
                    ($0) =>
                      set_custom_element_data(ha_selector_2, "aria-label", $0),
                    [
                      () =>
                        `${get(t)("entity")}: ${entityName($$props.panel.catalog, entity)}`,
                    ],
                  );
                  template_effect(() =>
                    set_custom_element_data(
                      ha_selector_2,
                      "aria-invalid",
                      get(conflict) ? "true" : void 0,
                    ),
                  );
                  template_effect(() =>
                    set_custom_element_data(
                      ha_selector_2,
                      "aria-describedby",
                      get(conflict) ? "off-entities-conflict" : void 0,
                    ),
                  );
                  set_class(ha_selector_2, 1, "svelte-111t7iy");
                  action(
                    ha_selector_2,
                    ($$node, $$action_arg) =>
                      properties?.($$node, $$action_arg),
                    () => ({
                      hass: $$props.panel._hass,
                      selector: {
                        entity: {
                          filter: { domain: ["light", "switch"] },
                          exclude_entities: get(form).offEntities.filter(
                            (id) => id !== entity,
                          ),
                        },
                      },
                      value: entity,
                      disabled: $$props.panel.busy || $$props.panel.yamlDirty,
                    }),
                  );
                  var button = sibling(ha_selector_2, 2);
                  var ha_icon = child(button);
                  set_custom_element_data(ha_icon, "icon", "mdi:close");
                  set_custom_element_data(ha_icon, "aria-hidden", "true");
                  reset(button);
                  reset(div_9);
                  template_effect(
                    ($0, $1) => {
                      classes_1 = set_class(
                        div_9,
                        1,
                        "off-entity-row svelte-111t7iy",
                        null,
                        classes_1,
                        { "entity-conflict": get(conflict) },
                      );
                      set_attribute2(div_9, "data-off-entity", entity);
                      set_attribute2(button, "title", $0);
                      set_attribute2(button, "aria-label", $1);
                    },
                    [
                      () => get(t)("remove_entity"),
                      () =>
                        `${get(t)("remove_entity")}: ${entityName($$props.panel.catalog, entity)}`,
                    ],
                  );
                  event("value-changed", ha_selector_2, (event2) => {
                    if (!isValueChangedEvent(event2)) {
                      return;
                    }
                    const value = event2.detail.value;
                    if (
                      isString(value) &&
                      value &&
                      !get(form).offEntities.includes(value)
                    ) {
                      get(form).offEntities = get(form).offEntities.map(
                        (id, i) => (i === get(index2) ? value : id),
                      );
                    } else if (!value) {
                      get(form).offEntities = get(form).offEntities.filter(
                        (id) => id !== entity,
                      );
                    }
                    $$props.panel.updateRunCondition();
                  });
                  delegated("click", button, () => {
                    get(form).offEntities = get(form).offEntities.filter(
                      (id) => id !== entity,
                    );
                    $$props.panel.updateRunCondition();
                  });
                  append($$anchor5, div_9);
                },
              );
              var ha_selector_3 = sibling(node_7, 2);
              template_effect(
                ($0) =>
                  set_custom_element_data(ha_selector_3, "aria-label", $0),
                [() => get(t)("add_entity")],
              );
              action(
                ha_selector_3,
                ($$node, $$action_arg) => properties?.($$node, $$action_arg),
                () => ({
                  hass: $$props.panel._hass,
                  selector: {
                    entity: {
                      filter: { domain: ["light", "switch"] },
                      exclude_entities: get(form).offEntities,
                    },
                  },
                  value: "",
                  label: get(t)("add_entity"),
                  disabled: $$props.panel.busy || $$props.panel.yamlDirty,
                }),
              );
              reset(div_8);
              var node_8 = sibling(div_8, 2);
              FieldError(node_8, {
                get t() {
                  return get(t);
                },
                get errors() {
                  return get(errors);
                },
                key: "offEntities",
                fieldPrefix: "run-condition-",
              });
              var node_9 = sibling(node_8, 2);
              {
                var consequent_1 = ($$anchor5) => {
                  var p_1 = root_124();
                  var text_10 = only_child(p_1);
                  template_effect(
                    ($0, $1) =>
                      set_text(
                        text_10,
                        `${$0 ?? ""}
                ${$1 ?? ""}`,
                      ),
                    [
                      () => get(t)("run_condition_off_entities_warning"),
                      () => get(managedExtras).join(", "),
                    ],
                  );
                  append($$anchor5, p_1);
                };
                if_block(node_9, ($$render) => {
                  if (get(managedExtras).length > 0) $$render(consequent_1);
                });
              }
              reset(div_7);
              template_effect(
                ($0, $1) => {
                  set_text(text_8, $0);
                  set_value(input_2, get(form).startDelay);
                  set_attribute2(
                    input_2,
                    "aria-invalid",
                    !!get(errors).startDelay,
                  );
                  set_text(text_9, $1);
                },
                [
                  () => get(t)("run_condition_delay"),
                  () => get(t)("run_condition_off_entities"),
                ],
              );
              delegated("input", input_2, (event2) => {
                get(form).startDelay = event2.currentTarget.value;
                $$props.panel.updateRunCondition();
              });
              event("value-changed", ha_selector_3, (event2) => {
                if (!isValueChangedEvent(event2)) {
                  return;
                }
                const value = event2.detail.value;
                if (
                  !isString(value) ||
                  !value ||
                  get(form).offEntities.includes(value)
                ) {
                  return;
                }
                get(form).offEntities = [...get(form).offEntities, value];
                event2.currentTarget.value = "";
                $$props.panel.updateRunCondition();
              });
              append($$anchor4, fragment_3);
            };
            if_block(node_5, ($$render) => {
              if (get(form).enforceState) $$render(consequent_2);
            });
          }
          reset(fieldset);
          template_effect(
            ($0, $1, $2, $3) => {
              fieldset.disabled = $$props.panel.busy || $$props.panel.yamlDirty;
              set_text(text_4, $0);
              set_text(text_5, $1);
              set_text(text_6, $2);
              set_text(text_7, $3);
              set_checked(input_1, get(form).enforceState);
            },
            [
              () => get(t)("run_condition"),
              () => get(t)("run_condition_entity"),
              () => get(t)("run_condition_states"),
              () => get(t)("run_condition_enforce"),
            ],
          );
          event("value-changed", ha_selector, (event2) => {
            if (!isValueChangedEvent(event2)) {
              return;
            }
            get(form).entityId = isString(event2.detail.value)
              ? event2.detail.value
              : "";
            $$props.panel.updateRunCondition();
          });
          event("value-changed", ha_selector_1, (event2) => {
            if (!(
              isValueChangedEvent(event2) && Array.isArray(event2.detail.value)
            )) {
              return;
            }
            get(form).states =
              /* SAFETY: The multiple-selection control emits an array of selected string values. */
              event2.detail.value;
            $$props.panel.updateRunCondition();
          });
          delegated("change", input_1, (event2) => {
            get(form).enforceState = event2.currentTarget.checked;
            $$props.panel.updateRunCondition();
          });
          append($$anchor3, fieldset);
        };
        if_block(node_2, ($$render) => {
          if (get(form).enabled) $$render(consequent_3);
        });
      }
      var node_10 = sibling(node_2, 2);
      {
        var consequent_4 = ($$anchor3) => {
          var p_2 = root_410();
          var text_11 = only_child(p_2, true);
          template_effect(
            ($0) => set_text(text_11, $0),
            [() => get(t)("run_condition_yaml_hint")],
          );
          append($$anchor3, p_2);
        };
        if_block(node_10, ($$render) => {
          if ($$props.panel.yamlDirty) $$render(consequent_4);
        });
      }
      var div_10 = sibling(node_10, 2);
      var node_11 = child(div_10);
      {
        var consequent_5 = ($$anchor3) => {
          var p_3 = root_57();
          var text_12 = only_child(p_3, true);
          template_effect(
            ($0) => set_text(text_12, $0),
            [
              () =>
                get(t)("run_condition_countdown").replace("{seconds}", () =>
                  String(get(remaining)),
                ),
            ],
          );
          append($$anchor3, p_3);
        };
        if_block(node_11, ($$render) => {
          if (get(deadline)) $$render(consequent_5);
        });
      }
      var node_12 = sibling(node_11, 2);
      {
        let $0 = user_derived(
          () => $$props.panel.busy || !$$props.panel.hasRunConditionChanges,
        );
        Button(node_12, {
          variant: "ghost",
          get disabled() {
            return get($0);
          },
          onclick: () => $$props.panel.openRunCondition(),
          children: ($$anchor3, $$slotProps) => {
            next();
            var text_13 = text();
            template_effect(
              ($02) => set_text(text_13, $02),
              [() => get(t)("discard_changes")],
            );
            append($$anchor3, text_13);
          },
          $$slots: { default: true },
        });
      }
      var node_13 = sibling(node_12, 2);
      {
        let $0 = user_derived(
          () =>
            $$props.panel.busy ||
            $$props.panel.stale ||
            $$props.panel.yamlDirty ||
            !$$props.panel.hasRunConditionChanges,
        );
        Button(node_13, {
          variant: "primary",
          get disabled() {
            return get($0);
          },
          onclick: () => $$props.panel.saveRunCondition(),
          children: ($$anchor3, $$slotProps) => {
            next();
            var text_14 = text();
            template_effect(
              ($02) => set_text(text_14, $02),
              [() => get(t)("save_changes")],
            );
            append($$anchor3, text_14);
          },
          $$slots: { default: true },
        });
      }
      reset(div_10);
      var node_14 = sibling(div_10, 2);
      {
        var consequent_6 = ($$anchor3) => {
          var p_4 = root_66();
          var text_15 = only_child(p_4, true);
          template_effect(() => set_text(text_15, get(snapshot2).reason));
          append($$anchor3, p_4);
        };
        if_block(node_14, ($$render) => {
          if (get(snapshot2).run_condition && get(snapshot2).reason)
            $$render(consequent_6);
        });
      }
      reset(section);
      template_effect(
        ($0, $1, $2) => {
          classes = set_class(section, 1, "settings-card", null, classes, {
            "entity-conflict":
              get(managedExtras).length > 0 && get(form).enabled,
          });
          set_text(text2, $0);
          set_text(text_2, $1);
          set_text(text_3, $2);
          set_checked(input, get(form).enabled);
          input.disabled = $$props.panel.busy || $$props.panel.yamlDirty;
        },
        [
          () => get(t)("run_condition"),
          () => get(t)("run_condition_enable"),
          () => get(t)("run_condition_hint"),
        ],
      );
      delegated("change", input, (event2) => {
        get(form).enabled = event2.currentTarget.checked;
        $$props.panel.updateRunCondition();
      });
      append($$anchor2, section);
    };
    if_block(node, ($$render) => {
      if (get(form)) $$render(consequent_7);
    });
  }
  append($$anchor, fragment);
  pop();
}
delegate(["change", "input", "click"]);

// custom_components/occupied/frontend/src/lib/components/settings/SettingsView.svelte
var root28 = from_html(
  `<!> <section><div class="settings-heading"><h2> </h2> <!></div> <p class="hint yaml-hint svelte-g0xj3p"> </p> <input type="file" accept=".yaml,.yml,.json"/> <ha-code-editor></ha-code-editor> <div class="yaml-actions svelte-g0xj3p"><!> <span class="spacer svelte-g0xj3p"></span> <!> <!> <!></div></section>`,
  1,
);
var $$css7 = {
  hash: "svelte-g0xj3p",
  code: ".yaml-hint.svelte-g0xj3p {max-width:68ch;margin:0 0 1rem;font-size:13px;}.yaml-actions.svelte-g0xj3p {display:flex;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-top:1rem;}.yaml-actions.svelte-g0xj3p .spacer:where(.svelte-g0xj3p) {flex:1;}ha-code-editor.svelte-g0xj3p {display:block;width:100%;margin:0.75rem 0 0;overflow:hidden;border-radius:0.5rem;box-shadow:0 0 0 1px var(--color-kumo-line);--code-mirror-height: 420px;--code-mirror-max-height: 60vh;}section.yaml-panel.has-changes.svelte-g0xj3p {box-shadow:0 0 0 1px var(--color-kumo-warning),\n      0 1px 2px rgb(0 0 0 / 4%);}",
};
function SettingsView($$anchor, $$props) {
  push($$props, true);
  append_styles2($$anchor, $$css7);
  let panel = prop($$props, "panel", 7);
  let data = user_derived(() => {
    void $$props.revision;
    return { t: panel().t };
  });
  let t = user_derived(() => get(data).t);
  let yamlDirty = user_derived(() => panel().yamlDirty);
  let autoExportStarted = false;
  user_effect(() => {
    void $$props.revision;
    if (autoExportStarted || panel().busy) {
      return;
    }
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) {
        return;
      }
      autoExportStarted = true;
      void panel().exportYaml();
    });
    return () => {
      cancelled = true;
    };
  });
  var fragment = root28();
  var node = first_child(fragment);
  {
    var consequent = ($$anchor2) => {
      RunConditionSettings($$anchor2, {
        get panel() {
          return panel();
        },
        get revision() {
          return $$props.revision;
        },
      });
    };
    if_block(node, ($$render) => {
      if (!panel().recovering) $$render(consequent);
    });
  }
  var section = sibling(node, 2);
  let classes;
  var div = child(section);
  var h2 = child(div);
  var text2 = only_child(h2, true);
  var node_1 = sibling(h2, 2);
  {
    var consequent_1 = ($$anchor2) => {
      Badge($$anchor2, {
        variant: "warning",
        children: ($$anchor3, $$slotProps) => {
          next();
          var text_1 = text();
          template_effect(
            ($0) => set_text(text_1, $0),
            [() => get(t)("changes")],
          );
          append($$anchor3, text_1);
        },
        $$slots: { default: true },
      });
    };
    if_block(node_1, ($$render) => {
      if (get(yamlDirty)) $$render(consequent_1);
    });
  }
  reset(div);
  var p = sibling(div, 2);
  var text_2 = only_child(p, true);
  var input = sibling(p, 2);
  var ha_code_editor = sibling(input, 2);
  set_custom_element_data(ha_code_editor, "role", "group");
  template_effect(
    ($0) => set_custom_element_data(ha_code_editor, "aria-label", $0),
    [() => get(t)("occupied_yaml")],
  );
  set_custom_element_data(ha_code_editor, "dir", "ltr");
  set_class(ha_code_editor, 1, "svelte-g0xj3p");
  action(
    ha_code_editor,
    ($$node, $$action_arg) => properties?.($$node, $$action_arg),
    () => ({ mode: "yaml", value: panel().yaml, linewrap: true }),
  );
  var div_1 = sibling(ha_code_editor, 2);
  var node_2 = child(div_1);
  {
    let $0 = user_derived(() => panel().busy || !panel().yaml);
    Button(node_2, {
      variant: "outline",
      get disabled() {
        return get($0);
      },
      onclick: () => download("occupied.yaml", panel().yaml, "text/yaml"),
      children: ($$anchor2, $$slotProps) => {
        next();
        var text_3 = text();
        template_effect(
          ($02) => set_text(text_3, $02),
          [() => get(t)("download")],
        );
        append($$anchor2, text_3);
      },
      $$slots: { default: true },
    });
  }
  var node_3 = sibling(node_2, 4);
  {
    var consequent_2 = ($$anchor2) => {
      {
        let $0 = user_derived(() => panel().busy || panel().stale);
        Button($$anchor2, {
          variant: "secondary-destructive",
          get disabled() {
            return get($0);
          },
          onclick: () => panel().discardRecovery(),
          children: ($$anchor3, $$slotProps) => {
            next();
            var text_4 = text();
            template_effect(
              ($02) => set_text(text_4, $02),
              [() => get(t)("discard_preserved_program")],
            );
            append($$anchor3, text_4);
          },
          $$slots: { default: true },
        });
      }
    };
    if_block(node_3, ($$render) => {
      if (panel().recovering) $$render(consequent_2);
    });
  }
  var node_4 = sibling(node_3, 2);
  {
    let $0 = user_derived(() => panel().busy || !get(yamlDirty));
    Button(node_4, {
      variant: "ghost",
      get disabled() {
        return get($0);
      },
      onclick: () => panel().discardYaml(),
      children: ($$anchor2, $$slotProps) => {
        next();
        var text_5 = text();
        template_effect(
          ($02) => set_text(text_5, $02),
          [() => get(t)("discard_changes")],
        );
        append($$anchor2, text_5);
      },
      $$slots: { default: true },
    });
  }
  var node_5 = sibling(node_4, 2);
  {
    let $0 = user_derived(
      () =>
        panel().busy ||
        panel().stale ||
        panel().document.source === "file" ||
        !get(yamlDirty) ||
        !panel().yaml ||
        panel().hasRunConditionChanges,
    );
    Button(node_5, {
      variant: "primary",
      get disabled() {
        return get($0);
      },
      onclick: () => panel().saveYaml(),
      children: ($$anchor2, $$slotProps) => {
        next();
        var text_6 = text();
        template_effect(
          ($02) => set_text(text_6, $02),
          [() => get(t)("save_changes")],
        );
        append($$anchor2, text_6);
      },
      $$slots: { default: true },
    });
  }
  reset(div_1);
  reset(section);
  template_effect(
    ($0, $1, $2) => {
      classes = set_class(
        section,
        1,
        "yaml-panel svelte-g0xj3p",
        null,
        classes,
        { "has-changes": get(yamlDirty) },
      );
      set_text(text2, $0);
      set_text(text_2, $1);
      set_attribute2(input, "aria-label", $2);
      ha_code_editor.dir = ha_code_editor.dir;
    },
    [
      () => get(t)("yaml"),
      () => get(t)("yaml_editor_hint"),
      () => get(t)("choose_configuration_file"),
    ],
  );
  delegated("change", input, async (event2) => {
    const file =
      /* SAFETY: This handler is attached to the control whose native element type is asserted here. */
      event2.currentTarget.files?.[0];
    if (!file) {
      return;
    }
    const epoch = panel().epoch;
    const yaml = await file.text();
    if (epoch !== panel().epoch) {
      return;
    }
    panel().yaml = yaml;
    panel().flush();
  });
  event("value-changed", ha_code_editor, (event2) => {
    if (!isValueChangedEvent(event2) || !isString(event2.detail.value)) {
      return;
    }
    panel().yaml = event2.detail.value;
    panel().flush();
  });
  append($$anchor, fragment);
  pop();
}
delegate(["change"]);

// custom_components/occupied/frontend/src/lib/actions/timeline-now.ts
function timelineNow(node, options) {
  const chart = node;
  const generate = chart._generateData;
  if (!isFunction(generate)) {
    return;
  }
  let current = isString(options) ? { label: options } : options;
  const markerId = "occupied-now";
  const eventMarkerId = "occupied-event";
  const refresh = () => {
    const now = Date.now();
    const showNow =
      (current.startTime === void 0 || now >= Date.parse(current.startTime)) &&
      (current.endTime === void 0 || now < Date.parse(current.endTime));
    if (!showNow) {
      current.onNowPosition?.(null);
    }
    if (!chart._chartData) {
      return;
    }
    const color =
      getComputedStyle(node).getPropertyValue("--primary-text-color").trim() ||
      "#333";
    const eventTime = current.eventTime ? Date.parse(current.eventTime) : NaN;
    const markers = [
      ...(showNow
        ? [
            {
              id: markerId,
              time: now,
              text: current.onNowPosition ? "" : current.label,
              color,
              dashed: true,
            },
          ]
        : []),
      ...(Number.isFinite(eventTime)
        ? [
            {
              id: eventMarkerId,
              time: eventTime,
              text: "",
              color:
                getComputedStyle(node)
                  .getPropertyValue("--info-color")
                  .trim() || "#039be5",
              dashed: false,
            },
          ]
        : []),
    ];
    chart._chartData = [
      ...chart._chartData.filter(
        (series) => series.id !== markerId && series.id !== eventMarkerId,
      ),
      ...markers.map((marker) => ({
        id: marker.id,
        type: "custom",
        silent: true,
        animation: false,
        z: 10,
        tooltip: { show: false },
        encode: { x: 0 },
        data: [[marker.time]],
        renderItem: (params, api) => {
          const { x, y, width, height } = params.coordSys;
          const position = api.coord([api.value(0), 0])[0];
          if (position < x || position > x + width) {
            if (marker.id === markerId) {
              current.onNowPosition?.(null);
            }
            return { type: "group", children: [] };
          }
          const alignRight = position > x + width - 40;
          if (marker.id === markerId) {
            current.onNowPosition?.({ x: position, alignRight });
          }
          return {
            type: "group",
            children: [
              {
                type: "line",
                ["shape"]: {
                  x1: position,
                  x2: position,
                  y1: y,
                  y2: y + height,
                },
                style: {
                  stroke: marker.color,
                  lineWidth: 2,
                  lineDash: marker.dashed ? [4, 3] : [],
                },
              },
              {
                type: "text",
                style: {
                  x: position + (alignRight ? -4 : 4),
                  y: y + 2,
                  text: marker.text,
                  fill: marker.color,
                  fontSize: 12,
                  fontWeight: "bold",
                  align: alignRight ? "right" : "left",
                  verticalAlign: "top",
                },
              },
            ],
          };
        },
      })),
    ];
  };
  chart._generateData = () => {
    if ("isConnected" in node && !node.isConnected) {
      return;
    }
    generate.call(chart);
    refresh();
  };
  refresh();
  const timer = globalThis.setInterval(refresh, 3e4);
  return {
    update(next2) {
      current = isString(next2) ? { label: next2 } : next2;
      refresh();
    },
    destroy() {
      globalThis.clearInterval(timer);
      chart._generateData = generate;
      chart._chartData = chart._chartData?.filter(
        (series) => series.id !== markerId && series.id !== eventMarkerId,
      );
    },
  };
}

// custom_components/occupied/frontend/src/lib/actions/timeline-tooltip.ts
function timelineTooltip(node, data) {
  const chart = node;
  const render = chart._renderTooltip;
  if (!isFunction(render)) {
    return;
  }
  let histories = data;
  const adapt = (point) => {
    const [entity, start] = point.value;
    const end = histories
      .find((history2) => history2.entity_id === entity)
      ?.data.find((state2) => state2.last_changed === Number(start))?.end_time;
    return end === void 0
      ? point
      : {
          ...point,
          value: [entity, start, new Date(end), ...point.value.slice(3)],
        };
  };
  chart._renderTooltip = (point) =>
    render.call(
      chart,
      Array.isArray(point) ? point.map((item) => adapt(item)) : adapt(point),
    );
  return {
    update(next2) {
      histories = next2;
    },
    destroy() {
      chart._renderTooltip = render;
    },
  };
}

// custom_components/occupied/frontend/src/lib/actions/timeline-markers.ts
function timelineMarkers(node, data) {
  const chart = node;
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
      const row = histories.find(
        (history2) => history2.entity_id === series.id,
      );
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
        renderItem: (params, api) => {
          const [x, y] = api.coord([api.value(1), api.value(0)]);
          const plot = params.coordSys;
          if (
            x < plot.x ||
            x > plot.x + plot.width ||
            y < plot.y ||
            y > plot.y + plot.height
          ) {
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
          formatter: (point) => {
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
    update(next2) {
      histories = next2;
      refresh();
    },
    destroy() {
      chart._generateData = generate;
    },
  };
}

// custom_components/occupied/frontend/src/lib/actions/history-chart.ts
function historyChartProperties(node, values) {
  const known = /* @__PURE__ */ new Map();
  const retainSeries = (next2) => {
    const data = next2.data;
    if (!Array.isArray(data)) {
      return next2;
    }
    const current = data;
    const ids = new Set(current.map((entity) => entity.entity_id));
    for (const entity of current) {
      known.set(entity.entity_id, entity);
    }
    const removed = [...known.values()].flatMap((entity) => {
      if (ids.has(entity.entity_id)) {
        return [];
      }
      const empty = { ...entity, data: [] };
      if (entity.markers) {
        empty.markers = [];
      } else {
        delete empty.markers;
      }
      return empty;
    });
    return { ...next2, data: [...current, ...removed] };
  };
  const binding = properties(node, retainSeries(values));
  return {
    update(next2) {
      binding.update(retainSeries(next2));
    },
  };
}

// custom_components/occupied/frontend/src/lib/services/ha-controls.ts
async function loadHaControls() {
  if (
    customElements.get("ha-selector") &&
    customElements.get("ha-top-app-bar-fixed") &&
    customElements.get("ha-code-editor")
  ) {
    return;
  }
  await customElements.whenDefined("partial-panel-resolver");
  const resolver = document.createElement("partial-panel-resolver");
  await resolver
    ._getRoutes([{ url_path: "config", component_name: "config" }])
    .routes.config.load();
  await customElements.whenDefined("ha-panel-config");
  const config = document.createElement("ha-panel-config");
  await Promise.all([
    config.routerOptions.routes.automation.load(),
    config.routerOptions.routes.integrations.load(),
  ]);
  if (!customElements.get("ha-top-app-bar-fixed")) {
    await resolver
      ._getRoutes([{ url_path: "history", component_name: "history" }])
      .routes.history.load();
  }
  await Promise.all([
    customElements.whenDefined("ha-selector"),
    customElements.whenDefined("ha-top-app-bar-fixed"),
    customElements.whenDefined("ha-code-editor"),
  ]);
}
var historyChartLoad;
function loadHaHistoryChart() {
  if (customElements.get("state-history-chart-timeline")) {
    return Promise.resolve();
  }
  historyChartLoad ??= (async () => {
    await customElements.whenDefined("partial-panel-resolver");
    const resolver = document.createElement("partial-panel-resolver");
    await resolver
      ._getRoutes([{ url_path: "history", component_name: "history" }])
      .routes.history.load();
    if (!customElements.get("state-history-chart-timeline")) {
      throw new Error("Home Assistant history chart is unavailable");
    }
  })().catch((cause) => {
    historyChartLoad = void 0;
    throw cause;
  });
  return historyChartLoad;
}

// custom_components/occupied/frontend/src/lib/utils/timeline.ts
function calendarDayPlan(plans, date) {
  const current = plans.find((plan) => plan.simulation_date === date);
  if (!current) {
    return void 0;
  }
  const { start, end } = current;
  const within = (time) =>
    Date.parse(time) >= Date.parse(start) && Date.parse(time) < Date.parse(end);
  return {
    ...current,
    start,
    end,
    events: plans
      .flatMap((plan) => plan.events)
      .filter((event2) => within(event2.time))
      .sort((a, b) => Date.parse(a.time) - Date.parse(b.time)),
    issues: plans.flatMap((plan) => plan.issues),
  };
}
function onOffState(event2, entity) {
  const [domain, service] = event2.action.action.split(".", 2);
  const targetDomain = entity.split(".", 1)[0];
  if (
    ["scene", "script", "cover"].includes(targetDomain) ||
    (domain !== "homeassistant" && domain !== targetDomain)
  ) {
    return;
  }
  if (service === "turn_on") {
    return "on";
  }
  if (service === "turn_off") {
    return "off";
  }
  return;
}
function isStateEvent(event2) {
  return (
    event2.action.entities.length > 0 &&
    event2.action.entities.every((entity) =>
      entity.startsWith("cover.")
        ? isCoverAction(event2.action) &&
          !event2.action.action.includes(".stop_")
        : onOffState(event2, entity) !== void 0,
    )
  );
}
function previewTimelineData(
  plan,
  program,
  { names = {}, t = translator(), locale } = {},
) {
  const states = previewStateHistory(plan, program, names, t);
  const rows = /* @__PURE__ */ new Map();
  const start = Date.parse(plan.start),
    end = Date.parse(plan.end);
  for (const group of groupPreviewEvents(
    plan.events.filter(
      (event2) =>
        !event2.superseded &&
        !isStateEvent(event2) &&
        Date.parse(event2.time) >= start &&
        Date.parse(event2.time) < end,
    ),
  )) {
    const event2 = group.event;
    const random = event2.kind.startsWith("random_");
    const id = `occupied-${random ? "random" : "step"}:${event2.source_id}`;
    const source2 = (random ? program.random : program.steps)?.[
      event2.source_id
    ];
    let row = rows.get(id);
    if (!row) {
      row = {
        entity_id: id,
        name: source2?.name || event2.source_id,
        data: [],
        markers: [],
      };
      rows.set(id, row);
    }
    const actions = group.actions.map((action2) => {
      const targets = action2.entities
        .map((entity) => names[entity] || entity)
        .join(", ");
      return [
        action2.event.action.action,
        targets,
        JSON.stringify(action2.event.action.data),
      ]
        .filter(Boolean)
        .join(" \xB7 ");
    });
    (row.markers ??= []).push({
      time: Date.parse(event2.time),
      description: [
        row.name,
        formatEventTime(event2.time, { zone: plan.timezone, locale }),
        ...actions,
      ].join("\n"),
    });
  }
  return [...states, ...rows.values()];
}
function previewStateHistory(plan, program, names = {}, t = translator()) {
  const start = Date.parse(plan.start),
    end = Date.parse(plan.end);
  const entities = /* @__PURE__ */ new Map();
  const covers = /* @__PURE__ */ new Map();
  const stateLabels = {
    on: "on_label",
    off: "off_label",
  };
  const label2 = (state2) => t(lookup(stateLabels, state2) || "unknown");
  const extraEntities = program.run_condition?.off_entities ?? [];
  const managedExtras = new Set(managedOffEntities(program, extraEntities));
  for (const entity of extraEntities) {
    if (managedExtras.has(entity)) {
      continue;
    }
    const state2 = "off";
    entities.set(entity, {
      entity_id: entity,
      name: names[entity] || entity,
      data: [
        { state: state2, state_localize: label2(state2), last_changed: start },
      ],
    });
  }
  const events = [
    ...(plan.history_events || []),
    ...plan.events,
    ...(plan.future_events || []),
  ]
    .filter((event2) => !event2.superseded)
    .sort((a, b) => Date.parse(a.time) - Date.parse(b.time));
  const onOffEntities = new Set(
    events.flatMap((event2) =>
      event2.action.entities.filter(
        (entity) => onOffState(event2, entity) !== void 0,
      ),
    ),
  );
  for (const event2 of events) {
    const at = Date.parse(event2.time);
    for (const entity of event2.action.entities) {
      if (
        !/^(light|switch|cover)\./.test(entity) &&
        !onOffEntities.has(entity)
      ) {
        continue;
      }
      let history2 = entities.get(entity);
      if (
        at >= end &&
        (!history2 || history2.data.at(-1)?.end_time !== void 0)
      ) {
        continue;
      }
      if (!history2) {
        const initialState = entity.startsWith("cover.") ? "unknown" : "off";
        history2 = {
          entity_id: entity,
          name: names[entity] || entity,
          data: [
            {
              state: initialState,
              state_localize: label2(initialState),
              last_changed: start,
            },
          ],
        };
        entities.set(entity, history2);
      }
      let state2 = onOffState(event2, entity) ?? "unknown";
      let localized = label2(state2);
      if (entity.startsWith("cover.")) {
        const target = coverTarget(event2.action, covers.get(entity));
        covers.set(entity, target);
        const parts = [];
        if (target.position !== void 0) {
          let position = t("cover_position_summary").replace("{position}", () =>
            String(target.position),
          );
          if (target.position === 100) {
            position = t("open");
          } else if (target.position === 0) {
            position = t("closed");
          }
          parts.push(position);
        }
        if (target.tilt_position !== void 0) {
          parts.push(
            t("cover_tilt_summary").replace("{position}", () =>
              String(target.tilt_position),
            ),
          );
        }
        state2 = parts.length > 0 ? JSON.stringify(target) : "unknown";
        localized = parts.length > 0 ? parts.join(" \xB7 ") : label2("unknown");
      }
      const previous = required(history2.data.at(-1));
      if (at >= end) {
        if (previous.state !== state2) {
          previous.end_time = at;
        }
        continue;
      }
      const time = Math.max(start, at);
      if (previous.last_changed === time) {
        previous.state = state2;
        previous.state_localize = localized;
      } else if (previous.state !== state2) {
        history2.data.push({
          state: state2,
          state_localize: localized,
          last_changed: time,
        });
      }
    }
  }
  for (const entity of managedExtras) {
    if (!entities.has(entity)) {
      entities.set(entity, {
        entity_id: entity,
        name: names[entity] || entity,
        data: [
          {
            state: "unknown",
            state_localize: label2("unknown"),
            last_changed: start,
          },
        ],
      });
    }
  }
  return [...entities.values()].sort((a, b) => a.name.localeCompare(b.name));
}
function eventDetails(
  event2,
  label2,
  timezone,
  t,
  { locale, entityNames = {} } = {},
) {
  const kinds = {
    random_start: "random_start",
    random_end: "random_end",
  };
  const actionLabels2 = {
    turn_on: "on_label",
    turn_off: "off_label",
    "scene.turn_on": "activate_scene",
    ...Object.fromEntries(coverActions),
  };
  const service = event2.action.action;
  const shortService = service.slice(service.lastIndexOf(".") + 1);
  const actionLabel =
    lookup(actionLabels2, service) || lookup(actionLabels2, shortService);
  let action2 = actionLabel ? t(actionLabel) : service;
  const positionFields = {
    "cover.set_cover_position": "position",
    "cover.set_cover_tilt_position": "tilt_position",
  };
  const positionField = lookup(positionFields, service);
  if (positionField && event2.action.data?.[positionField] !== void 0) {
    action2 += ` \xB7 ${event2.action.data[positionField]}%`;
  }
  if (event2.superseded) {
    action2 += ` \xB7 ${t("superseded")}`;
  }
  return {
    time: formatEventTime(event2.time, { zone: timezone, locale }),
    source: `${label2} \xB7 ${t(lookup(kinds, event2.kind) || event2.kind)}`,
    action: action2,
    actionState: ["on_label", "off_label"].includes(actionLabel || "")
      ? shortService.slice(5)
      : void 0,
    targets: event2.action.entities
      .map((entity) => entityNames[entity] || entity)
      .join(", "),
  };
}
function previewNowIndex(plan, groups, now) {
  if (
    !plan ||
    groups.length === 0 ||
    !(now >= Date.parse(plan.start) && now < Date.parse(plan.end))
  ) {
    return -1;
  }
  const index2 = groups.findIndex(
    ({ event: event2 }) => Date.parse(event2.time) > now,
  );
  return index2 === -1 ? groups.length : index2;
}
function groupPreviewEvents(events) {
  const groups = /* @__PURE__ */ new Map();
  const actionKeys = /* @__PURE__ */ new Map();
  for (const event2 of events) {
    const key2 = JSON.stringify([
      Date.parse(event2.time),
      event2.source_id,
      event2.kind,
      event2.source_date,
    ]);
    let group = groups.get(key2);
    if (!group) {
      group = { key: key2, event: event2, actions: [] };
      groups.set(key2, group);
    }
    const service = /^(?:light|switch|homeassistant)\.turn_(on|off)$/.test(
      event2.action.action,
    )
      ? event2.action.action.split(".", 2)[1]
      : event2.action.action;
    const actionKey = JSON.stringify([
      service,
      Object.entries(event2.action.data || {}).sort(([a], [b]) =>
        a.localeCompare(b),
      ),
      !!event2.superseded,
    ]);
    let keys = actionKeys.get(key2);
    if (!keys) {
      keys = /* @__PURE__ */ new Map();
      actionKeys.set(key2, keys);
    }
    let index2 = keys.get(actionKey);
    if (index2 === void 0) {
      index2 = group.actions.length;
      keys.set(actionKey, index2);
      group.actions.push({
        key: actionKey,
        event: event2,
        events: [],
        entities: [],
      });
    }
    const action2 = group.actions[index2];
    action2.events.push(event2);
    for (const entity of event2.action.entities) {
      if (!action2.entities.includes(entity)) {
        action2.entities.push(entity);
      }
    }
  }
  return [...groups.values()];
}

// custom_components/occupied/frontend/src/lib/components/preview/PreviewStateGraph.svelte
var root29 = from_html(`<p class="hint"> </p>`);
var root_125 = from_html(
  `<span class="now-label svelte-1kps2qf" aria-hidden="true"> </span>`,
);
var root_221 = from_html(
  `<div><!> <state-history-chart-timeline></state-history-chart-timeline></div>`,
);
var root_317 = from_html(`<p role="status"> </p>`);
var root_411 = from_html(`<!> <!> <!>`, 1);
var $$css8 = {
  hash: "svelte-1kps2qf",
  code: ".preview-graph.svelte-1kps2qf {position:relative;padding-top:18px;}.preview-graph.empty.svelte-1kps2qf {display:none;}.now-label.svelte-1kps2qf {position:absolute;top:0;color:var(--secondary-text-color, #727272);font-size:12px;line-height:16px;transform:translateX(-50%);pointer-events:none;}state-history-chart-timeline.svelte-1kps2qf {display:block;width:100%;}state-history-chart-timeline[hidden].svelte-1kps2qf {display:none;}",
};
function PreviewStateGraph($$anchor, $$props) {
  push($$props, true);
  append_styles2($$anchor, $$css8);
  let names = prop($$props, "names", 19, () => ({})),
    eventTime = prop($$props, "eventTime", 3, null);
  let ready = state(false);
  let failed = state(false);
  let narrow = state(false);
  let nowPosition = state(null);
  function updateNowPosition(position) {
    if (
      position?.x !== get(nowPosition)?.x ||
      position?.alignRight !== get(nowPosition)?.alignRight
    ) {
      set2(nowPosition, position, true);
    }
  }
  let locale = user_derived(() => $$props.hass.locale);
  let data = user_derived(() =>
    previewTimelineData(
      $$props.schedulePlans
        ? (calendarDayPlan(
            $$props.schedulePlans,
            $$props.plan.simulation_date,
          ) ?? $$props.plan)
        : $$props.plan,
      $$props.program,
      { names: names(), t: $$props.t, locale: get(locale) },
    ),
  );
  let config = user_derived(() => $$props.hass.config);
  let zone = user_derived(() => $$props.plan.timezone);
  let start = user_derived(() => $$props.plan.start);
  let end = user_derived(() => $$props.plan.end);
  let startTime = user_derived(() => new Date(get(start)));
  let endTime = user_derived(() => new Date(get(end)));
  let chartHass = user_derived(() => ({
    ...untrack(() => $$props.hass),
    config: { ...get(config), time_zone: get(zone) },
    locale: { ...get(locale), time_zone: "server" },
    get states() {
      return $$props.hass.states;
    },
  }));
  onMount(() => {
    let disposed = false;
    const media = globalThis.matchMedia("(max-width: 600px)");
    const updateNarrow = () => {
      set2(narrow, media.matches, true);
    };
    updateNarrow();
    media.addEventListener("change", updateNarrow);
    void loadHaHistoryChart()
      .then(() => {
        if (!disposed) {
          set2(ready, true);
        }
      })
      .catch(() => {
        if (!disposed) {
          set2(failed, true);
        }
      });
    return () => {
      disposed = true;
      media.removeEventListener("change", updateNarrow);
    };
  });
  var fragment = root_411();
  var node = first_child(fragment);
  {
    var consequent = ($$anchor2) => {
      var p = root29();
      var text2 = only_child(p, true);
      template_effect(
        ($0) => set_text(text2, $0),
        [
          () =>
            $$props.t(
              $$props.plan.events.length === 0
                ? "schedule_empty_hint"
                : "preview_devices_empty_hint",
            ),
        ],
      );
      append($$anchor2, p);
    };
    if_block(node, ($$render) => {
      if (get(data).length === 0) $$render(consequent);
    });
  }
  var node_1 = sibling(node, 2);
  {
    var consequent_1 = ($$anchor2) => {
      var p_1 = root29();
      var text_1 = only_child(p_1, true);
      template_effect(
        ($0) => set_text(text_1, $0),
        [() => $$props.t("preview_covers_hint")],
      );
      append($$anchor2, p_1);
    };
    var d = user_derived(() =>
      get(data).some((entity) => entity.entity_id.startsWith("cover.")),
    );
    if_block(node_1, ($$render) => {
      if (get(d)) $$render(consequent_1);
    });
  }
  var node_2 = sibling(node_1, 2);
  {
    var consequent_2 = ($$anchor2) => {
      var p_2 = root29();
      var text_2 = only_child(p_2, true);
      template_effect(
        ($0) => set_text(text_2, $0),
        [() => $$props.t("preview_graph_error")],
      );
      append($$anchor2, p_2);
    };
    var consequent_4 = ($$anchor2) => {
      var div = root_221();
      let classes;
      var node_3 = child(div);
      {
        var consequent_3 = ($$anchor3) => {
          var span = root_125();
          let styles;
          var text_3 = only_child(span, true);
          template_effect(
            ($0) => {
              styles = set_style(span, "", styles, {
                left: `${get(nowPosition).x}px`,
              });
              set_text(text_3, $0);
            },
            [() => $$props.t("preview_now")],
          );
          append($$anchor3, span);
        };
        if_block(node_3, ($$render) => {
          if (get(nowPosition)) $$render(consequent_3);
        });
      }
      var state_history_chart_timeline = sibling(node_3, 2);
      template_effect(() =>
        set_custom_element_data(
          state_history_chart_timeline,
          "hidden",
          get(data).length === 0,
        ),
      );
      template_effect(
        ($0) =>
          set_custom_element_data(
            state_history_chart_timeline,
            "aria-label",
            $0,
          ),
        [() => $$props.t("planned_device_states")],
      );
      set_class(state_history_chart_timeline, 1, "svelte-1kps2qf");
      action(
        state_history_chart_timeline,
        ($$node, $$action_arg) => timelineTooltip?.($$node, $$action_arg),
        () => get(data),
      );
      action(
        state_history_chart_timeline,
        ($$node, $$action_arg) => timelineMarkers?.($$node, $$action_arg),
        () => get(data),
      );
      action(
        state_history_chart_timeline,
        ($$node, $$action_arg) => timelineNow?.($$node, $$action_arg),
        () => ({
          label: $$props.t("preview_now"),
          eventTime: eventTime(),
          startTime: $$props.plan.start,
          endTime: $$props.plan.end,
          onNowPosition: updateNowPosition,
        }),
      );
      action(
        state_history_chart_timeline,
        ($$node, $$action_arg) =>
          historyChartProperties?.($$node, $$action_arg),
        () => ({
          hass: get(chartHass),
          data: get(data),
          names: names(),
          startTime: get(startTime),
          endTime: get(endTime),
          showNames: true,
          narrow: get(narrow),
          paddingYAxis: 0,
          clickForMoreInfo: false,
        }),
      );
      reset(div);
      template_effect(
        () =>
          (classes = set_class(
            div,
            1,
            "preview-graph svelte-1kps2qf",
            null,
            classes,
            { empty: get(data).length === 0 },
          )),
      );
      append($$anchor2, div);
    };
    var consequent_5 = ($$anchor2) => {
      var p_3 = root_317();
      var text_4 = only_child(p_3, true);
      template_effect(
        ($0) => set_text(text_4, $0),
        [() => $$props.t("loading_graph")],
      );
      append($$anchor2, p_3);
    };
    if_block(node_2, ($$render) => {
      if (get(failed) && get(data).length > 0) $$render(consequent_2);
      else if (get(ready)) $$render(consequent_4, 1);
      else if (get(data).length > 0) $$render(consequent_5, 2);
    });
  }
  append($$anchor, fragment);
  pop();
}

// custom_components/occupied/frontend/src/lib/utils/live-preview.ts
function liveRunning(session) {
  return (
    !!session && ["ready", "executing", "stopping"].includes(session.state)
  );
}
function liveSessionStatus(session) {
  if (session.state === "ready") {
    return session.cursor === 0 ? "ready_to_start" : "ready_for_next_event";
  }
  const labels = {
    completed: "day_complete",
    executing: "running",
    stopping: "stopping",
    stopped: "stopped",
    interrupted: "interrupted",
  };
  return labels[session.state];
}
function mergeLiveSession(previous, incoming) {
  if (!incoming || previous?.id !== incoming.id) {
    return incoming;
  }
  if (incoming.cursor < previous.cursor) {
    return previous;
  }
  const states = [
    "ready",
    "executing",
    "stopping",
    "completed",
    "stopped",
    "interrupted",
  ];
  if (
    incoming.cursor === previous.cursor &&
    states.indexOf(incoming.state) < states.indexOf(previous.state)
  ) {
    return previous;
  }
  const terminal = /* @__PURE__ */ new Set([
    "completed",
    "stopped",
    "interrupted",
  ]);
  if (terminal.has(previous.state) && !terminal.has(incoming.state)) {
    return previous;
  }
  return {
    ...incoming,
    outcomes: { ...previous.outcomes, ...incoming.outcomes },
  };
}
function eventLiveResult(event2, session) {
  if (!session || !event2.group_id) {
    return;
  }
  const outcome = event2.id ? session.outcomes[event2.id] : void 0;
  const current =
    session.next_group?.id === event2.group_id && liveRunning(session);
  return { current, outcome };
}
function lastGroupResult(session) {
  const outcomes = Object.values(session.outcomes).filter(
    (outcome) => outcome.group_id === session.last_group_id,
  );
  if (outcomes.length === 0) {
    return "";
  }
  const succeeded = outcomes.filter(
    (outcome) => outcome.status === "dispatched",
  ).length;
  if (succeeded === outcomes.length) {
    return "dispatched_label";
  }
  return succeeded > 0 ? "partial_success" : "event_failed_or_interrupted";
}

// custom_components/occupied/frontend/src/lib/components/preview/Timeline.svelte
var root30 = from_html(
  `<tbody class="event-now svelte-1iz1525"><tr class="svelte-1iz1525"><td class="svelte-1iz1525"><div class="now-marker svelte-1iz1525"><span> </span></div></td></tr></tbody>`,
);
var root_126 = from_html(`<h2> </h2>`);
var root_222 = from_html(`<th scope="col" class="svelte-1iz1525"> </th>`);
var root_318 = from_html(
  `<td class="planned-time svelte-1iz1525"><svg class="hover-indicator svelte-1iz1525" viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2 8 6 4 10"></path></svg> </td>`,
);
var root_412 = from_html(`<span aria-hidden="true"></span>`);
var root_58 = from_html(`<span> </span>`);
var root_67 = from_html(`<div><!> <span> </span> <div> </div></div>`);
var root_74 = from_html(`<div> </div>`);
var root_83 = from_html(`<td class="svelte-1iz1525"></td>`);
var root_93 = from_html(
  `<button type="button" class="text-button source-link svelte-1iz1525"> </button>`,
);
var root_103 = from_html(`<td class="svelte-1iz1525"><!></td>`);
var root_1110 = from_html(
  `<tr><!><td class="svelte-1iz1525"> </td><td class="svelte-1iz1525"><span class="event-action svelte-1iz1525"><!> </span></td><!><!></tr>`,
);
var root_127 = from_html(`<!> <tbody class="svelte-1iz1525"></tbody>`, 1);
var root_132 = from_html(
  `<div class="row"><button type="button"> </button> <span> </span> <button type="button"> </button></div>`,
);
var root_142 = from_html(
  `<div class="event-details"><div><div class="table-wrap"><table><thead class="svelte-1iz1525"><tr><!><!><th scope="col" class="svelte-1iz1525"> </th></tr></thead><!><!></table></div> <!></div></div>`,
);
var root_152 = from_html(`<p> </p>`);
var root_162 = from_html(`<!> <!> <!>`, 1);
var root_172 = from_html(`<p role="status"> </p>`);
var root_182 = from_html(`<section><!> <!></section>`);
var $$css9 = {
  hash: "svelte-1iz1525",
  code: 'th.svelte-1iz1525,\n  td.svelte-1iz1525 {padding:6px 9px;}tbody.svelte-1iz1525 tr:where(.svelte-1iz1525):not(:last-child) td:where(.svelte-1iz1525):not([rowspan]) {border-bottom:0;}td[rowspan].svelte-1iz1525:not([rowspan="1"]) {vertical-align:top;}th.svelte-1iz1525:first-child,\n  .planned-time.svelte-1iz1525 {padding-left:24px;}.planned-time.svelte-1iz1525 {position:relative;font-variant-numeric:tabular-nums;font-weight:500;white-space:nowrap;color:var(--text-color-kumo-strong);}thead.svelte-1iz1525 th:where(.svelte-1iz1525) {border-bottom:1px solid var(--color-kumo-line);}.event-now.svelte-1iz1525 td:where(.svelte-1iz1525) {padding:8px 9px 8px 24px;border-bottom:0;}.now-marker.svelte-1iz1525 {display:flex;align-items:center;gap:12px;color:var(--color-kumo-brand);font-size:12px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap;}.now-marker.svelte-1iz1525::after {content:"";flex:1;min-width:24px;border-top:2px solid currentColor;}.hover-indicator.svelte-1iz1525 {position:absolute;left:6px;top:50%;transform:translateY(-50%);width:12px;height:12px;fill:none;stroke:var(--info-color, #039be5);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;opacity:0;pointer-events:none;}tbody.svelte-1iz1525:hover .hover-indicator:where(.svelte-1iz1525),\n  tbody.svelte-1iz1525:focus-within .hover-indicator:where(.svelte-1iz1525) {opacity:0.7;}.source-link.svelte-1iz1525 {min-height:30px;padding:3px 4px;margin:0;text-align:left;}.event-action.svelte-1iz1525 {display:inline-flex;align-items:center;gap:7px;}\n\n  /* The same lamp as the activity list: lit turns on, dark turns off. */.action-indicator.svelte-1iz1525 {display:inline-block;width:0.5rem;height:0.625rem;flex:0 0 0.5rem;border-radius:2px;box-shadow:inset 0 0 0 1.5px var(--text-color-kumo-subtle);}.action-indicator.on.svelte-1iz1525 {background:var(--occ-lamp);box-shadow:0 0 8px 1px var(--occ-lamp-glow);}tr.current.svelte-1iz1525 {background:var(--color-kumo-info-tint);box-shadow:inset 3px 0 0 var(--color-kumo-brand);}tr.completed.svelte-1iz1525 {background:var(--color-kumo-success-tint);}tr.completed.svelte-1iz1525 td:where(.svelte-1iz1525) {color:var(--text-color-kumo-subtle);}',
};
function Timeline($$anchor, $$props) {
  push($$props, true);
  append_styles2($$anchor, $$css9);
  const nowMarker = ($$anchor2) => {
    var tbody = root30();
    var tr = child(tbody);
    var td = child(tr);
    var div = child(td);
    var span = child(div);
    var text2 = only_child(span);
    reset(div);
    reset(td);
    reset(tr);
    reset(tbody);
    template_effect(
      ($0, $1) => {
        set_attribute2(td, "colspan", liveSession() ? 5 : 4);
        set_text(text2, `${$0 ?? ""} \xB7 ${$1 ?? ""}`);
      },
      [
        () => t()("preview_now"),
        () =>
          formatEventTime(new Date(get(now)).toISOString(), {
            zone: $$props.plan?.timezone,
            locale: $$props.locale,
          }),
      ],
    );
    append($$anchor2, tbody);
  };
  let t = prop($$props, "t", 19, translator),
    entityNames = prop($$props, "entityNames", 19, () => ({})),
    loading = prop($$props, "loading", 3, false),
    showLoading = prop($$props, "showLoading", 19, loading),
    liveSession = prop($$props, "liveSession", 3, null);
  let catalog = user_derived(() => ({
    entities: Object.entries(entityNames()).map(([entity_id, name]) => ({
      entity_id,
      name,
    })),
  }));
  let labels = user_derived(
    () =>
      new Map([
        ...stepEntries($$props.program || {}, get(catalog), t()).map(
          (resource) => [`step:${resource.id}`, resource.name],
        ),
        ...randomEntries($$props.program || {}, get(catalog)).map(
          (resource) => [`random:${resource.id}`, resource.name],
        ),
      ]),
  );
  function eventLabel(event2) {
    return (
      get(labels).get(
        `${event2.kind.startsWith("random_") ? "random" : "step"}:${event2.source_id}`,
      ) || event2.source_id
    );
  }
  let page = state(0);
  let hoveredEventTime = state(null);
  let now = state(proxy(Date.now()));
  onMount(() => {
    const timer = globalThis.setInterval(
      () => set2(now, Date.now(), true),
      1e3,
    );
    return () => globalThis.clearInterval(timer);
  });
  let scheduleDate = user_derived(() => $$props.plan?.simulation_date);
  user_effect(() => {
    void get(scheduleDate);
    set2(hoveredEventTime, null);
    set2(page, 0);
  });
  let events = user_derived(() => $$props.plan?.events ?? []);
  let groups = user_derived(() => groupPreviewEvents(get(events)));
  let nowIndex = user_derived(() =>
    previewNowIndex($$props.plan, get(groups), get(now)),
  );
  let currentPage = user_derived(() =>
    Math.max(0, Math.min(get(page), Math.ceil(get(groups).length / 50) - 1)),
  );
  var section = root_182();
  var node = child(section);
  {
    var consequent = ($$anchor2) => {
      var fragment = comment();
      var node_1 = first_child(fragment);
      snippet(node_1, () => $$props.heading);
      append($$anchor2, fragment);
    };
    var consequent_1 = ($$anchor2) => {
      var h2 = root_126();
      var text_1 = only_child(h2, true);
      template_effect(
        ($0) => set_text(text_1, $0),
        [
          () =>
            formatScheduleDate($$props.plan.simulation_date, $$props.locale),
        ],
      );
      append($$anchor2, h2);
    };
    if_block(node, ($$render) => {
      if ($$props.heading) $$render(consequent);
      else if ($$props.plan) $$render(consequent_1, 1);
    });
  }
  var node_2 = sibling(node, 2);
  {
    var consequent_15 = ($$anchor2) => {
      var fragment_1 = root_162();
      var node_3 = first_child(fragment_1);
      PreviewStateGraph(node_3, {
        get plan() {
          return $$props.plan;
        },
        get schedulePlans() {
          return $$props.schedulePlans;
        },
        get program() {
          return $$props.program;
        },
        get hass() {
          return $$props.hass;
        },
        get names() {
          return entityNames();
        },
        get t() {
          return t();
        },
        get eventTime() {
          return get(hoveredEventTime);
        },
      });
      var node_4 = sibling(node_3, 2);
      {
        var consequent_14 = ($$anchor3) => {
          var div_1 = root_142();
          var div_2 = child(div_1);
          var div_3 = child(div_2);
          var table = child(div_3);
          var thead = child(table);
          var tr_1 = child(thead);
          var node_5 = child(tr_1);
          each(
            node_5,
            16,
            () => ["planned_time", "targets", "action"],
            (label2) => label2,
            ($$anchor4, label2) => {
              var th = root_222();
              var text_2 = only_child(th, true);
              template_effect(
                ($0) => set_text(text_2, $0),
                [() => t()(label2)],
              );
              append($$anchor4, th);
            },
          );
          var node_6 = sibling(node_5);
          {
            var consequent_2 = ($$anchor4) => {
              var th_1 = root_222();
              var text_3 = only_child(th_1, true);
              template_effect(
                ($0) => set_text(text_3, $0),
                [() => t()("result")],
              );
              append($$anchor4, th_1);
            };
            if_block(node_6, ($$render) => {
              if (liveSession()) $$render(consequent_2);
            });
          }
          var th_2 = sibling(node_6);
          var text_4 = only_child(th_2, true);
          reset(tr_1);
          reset(thead);
          var node_7 = sibling(thead);
          each(
            node_7,
            19,
            () =>
              get(groups).slice(
                get(currentPage) * 50,
                get(currentPage) * 50 + 50,
              ),
            (group) => group.key,
            ($$anchor4, group, groupIndex) => {
              var fragment_2 = root_127();
              var node_8 = first_child(fragment_2);
              {
                var consequent_3 = ($$anchor5) => {
                  nowMarker($$anchor5);
                };
                if_block(node_8, ($$render) => {
                  if (get(nowIndex) === get(currentPage) * 50 + get(groupIndex))
                    $$render(consequent_3);
                });
              }
              var tbody_1 = sibling(node_8, 2);
              each(
                tbody_1,
                23,
                () => get(group).actions,
                (action2) => action2.key,
                ($$anchor5, action2, index2) => {
                  const event2 = user_derived(() => get(action2).event);
                  const results = user_derived(() =>
                    get(action2).events.map((event3) => ({
                      event: event3,
                      live: eventLiveResult(event3, liveSession()),
                    })),
                  );
                  const current = user_derived(() =>
                    get(results).some(({ live }) => live?.current),
                  );
                  const details = user_derived(() =>
                    eventDetails(
                      {
                        ...get(event2),
                        action: {
                          ...get(event2).action,
                          entities: get(action2).entities,
                        },
                      },
                      eventLabel(get(event2)),
                      $$props.plan.timezone,
                      t(),
                      { locale: $$props.locale, entityNames: entityNames() },
                    ),
                  );
                  var tr_2 = root_1110();
                  let classes;
                  var node_9 = child(tr_2);
                  {
                    var consequent_4 = ($$anchor6) => {
                      var td_1 = root_318();
                      var text_5 = sibling(child(td_1));
                      reset(td_1);
                      template_effect(() => {
                        set_attribute2(
                          td_1,
                          "rowspan",
                          get(group).actions.length,
                        );
                        set_text(text_5, ` ${get(details).time ?? ""}`);
                      });
                      append($$anchor6, td_1);
                    };
                    if_block(node_9, ($$render) => {
                      if (get(index2) === 0) $$render(consequent_4);
                    });
                  }
                  var td_2 = sibling(node_9);
                  var text_6 = only_child(td_2, true);
                  var td_3 = sibling(td_2);
                  var span_1 = child(td_3);
                  var node_10 = child(span_1);
                  {
                    var consequent_5 = ($$anchor6) => {
                      var span_2 = root_412();
                      let classes_1;
                      template_effect(
                        () =>
                          (classes_1 = set_class(
                            span_2,
                            1,
                            "action-indicator svelte-1iz1525",
                            null,
                            classes_1,
                            { on: get(details).actionState === "on" },
                          )),
                      );
                      append($$anchor6, span_2);
                    };
                    if_block(node_10, ($$render) => {
                      if (get(details).actionState) $$render(consequent_5);
                    });
                  }
                  var text_7 = sibling(node_10);
                  reset(span_1);
                  reset(td_3);
                  var node_11 = sibling(td_3);
                  {
                    var consequent_9 = ($$anchor6) => {
                      var td_4 = root_83();
                      each(
                        td_4,
                        23,
                        () => get(results),
                        (result, resultIndex) => result.event.id || resultIndex,
                        ($$anchor7, result) => {
                          var fragment_4 = comment();
                          var node_12 = first_child(fragment_4);
                          {
                            var consequent_7 = ($$anchor8) => {
                              var div_4 = root_67();
                              var node_13 = child(div_4);
                              {
                                var consequent_6 = ($$anchor9) => {
                                  var span_3 = root_58();
                                  var text_8 = only_child(span_3);
                                  template_effect(
                                    ($0) => set_text(text_8, `${$0 ?? ""}:`),
                                    [
                                      () =>
                                        get(result)
                                          .event.action.entities.map(
                                            (entity) =>
                                              entityNames()[entity] || entity,
                                          )
                                          .join(", "),
                                    ],
                                  );
                                  append($$anchor9, span_3);
                                };
                                if_block(node_13, ($$render) => {
                                  if (get(results).length > 1)
                                    $$render(consequent_6);
                                });
                              }
                              var span_4 = sibling(node_13, 2);
                              var text_9 = only_child(span_4, true);
                              var div_5 = sibling(span_4, 2);
                              var text_10 = only_child(div_5, true);
                              reset(div_4);
                              template_effect(
                                ($0) => {
                                  set_class(
                                    span_4,
                                    1,
                                    clsx2(
                                      get(result).live.outcome.status ===
                                        "dispatched"
                                        ? "hint"
                                        : "error",
                                    ),
                                  );
                                  set_text(text_9, $0);
                                  set_text(
                                    text_10,
                                    get(result).live.outcome.detail,
                                  );
                                },
                                [() => t()(get(result).live.outcome.status)],
                              );
                              append($$anchor8, div_4);
                            };
                            var consequent_8 = ($$anchor8) => {
                              var div_6 = root_74();
                              var text_11 = only_child(div_6, true);
                              template_effect(
                                ($0) => set_text(text_11, $0),
                                [() => t()("next_event")],
                              );
                              append($$anchor8, div_6);
                            };
                            if_block(node_12, ($$render) => {
                              if (get(result).live?.outcome)
                                $$render(consequent_7);
                              else if (get(result).live?.current)
                                $$render(consequent_8, 1);
                            });
                          }
                          append($$anchor7, fragment_4);
                        },
                      );
                      reset(td_4);
                      append($$anchor6, td_4);
                    };
                    if_block(node_11, ($$render) => {
                      if (liveSession()) $$render(consequent_9);
                    });
                  }
                  var node_14 = sibling(node_11);
                  {
                    var consequent_11 = ($$anchor6) => {
                      var td_5 = root_103();
                      var node_15 = child(td_5);
                      {
                        var consequent_10 = ($$anchor7) => {
                          var button = root_93();
                          var text_12 = only_child(button, true);
                          template_effect(() => {
                            button.disabled = loading();
                            set_text(text_12, get(details).source);
                          });
                          delegated("click", button, () =>
                            $$props.onOpenSource?.(get(group).event),
                          );
                          append($$anchor7, button);
                        };
                        var alternate = ($$anchor7) => {
                          var text_13 = text();
                          template_effect(() =>
                            set_text(text_13, get(details).source),
                          );
                          append($$anchor7, text_13);
                        };
                        if_block(node_15, ($$render) => {
                          if ($$props.onOpenSource) $$render(consequent_10);
                          else $$render(alternate, -1);
                        });
                      }
                      reset(td_5);
                      template_effect(() =>
                        set_attribute2(
                          td_5,
                          "rowspan",
                          get(group).actions.length,
                        ),
                      );
                      append($$anchor6, td_5);
                    };
                    if_block(node_14, ($$render) => {
                      if (get(index2) === 0) $$render(consequent_11);
                    });
                  }
                  reset(tr_2);
                  template_effect(
                    ($0) => {
                      set_attribute2(
                        tr_2,
                        "aria-current",
                        get(current) ? "step" : void 0,
                      );
                      classes = set_class(
                        tr_2,
                        1,
                        "svelte-1iz1525",
                        null,
                        classes,
                        { current: get(current), completed: $0 },
                      );
                      set_text(text_6, get(details).targets);
                      set_text(text_7, ` ${get(details).action ?? ""}`);
                    },
                    [
                      () =>
                        get(results).every(
                          ({ live }) => live?.outcome?.status === "dispatched",
                        ),
                    ],
                  );
                  append($$anchor5, tr_2);
                },
              );
              reset(tbody_1);
              event("pointerenter", tbody_1, () =>
                set2(hoveredEventTime, get(group).event.time, true),
              );
              event("pointerleave", tbody_1, () =>
                set2(hoveredEventTime, null),
              );
              delegated("focusin", tbody_1, () =>
                set2(hoveredEventTime, get(group).event.time, true),
              );
              delegated("focusout", tbody_1, () =>
                set2(hoveredEventTime, null),
              );
              append($$anchor4, fragment_2);
            },
          );
          var node_16 = sibling(node_7);
          {
            var consequent_12 = ($$anchor4) => {
              nowMarker($$anchor4);
            };
            var d = user_derived(
              () =>
                get(nowIndex) === get(groups).length &&
                get(currentPage) === Math.ceil(get(groups).length / 50) - 1,
            );
            if_block(node_16, ($$render) => {
              if (get(d)) $$render(consequent_12);
            });
          }
          reset(table);
          reset(div_3);
          var node_17 = sibling(div_3, 2);
          {
            var consequent_13 = ($$anchor4) => {
              var div_7 = root_132();
              var button_1 = child(div_7);
              var text_14 = only_child(button_1, true);
              var span_5 = sibling(button_1, 2);
              var text_15 = only_child(span_5);
              var button_2 = sibling(span_5, 2);
              var text_16 = only_child(button_2, true);
              reset(div_7);
              template_effect(
                ($0, $1, $2, $3) => {
                  button_1.disabled = get(currentPage) === 0;
                  set_text(text_14, $0);
                  set_text(
                    text_15,
                    `${get(events).length ?? ""}
                ${$1 ?? ""} \xB7 ${get(currentPage) + 1}/${$2 ?? ""}`,
                  );
                  button_2.disabled =
                    (get(currentPage) + 1) * 50 >= get(groups).length;
                  set_text(text_16, $3);
                },
                [
                  () => t()("previous"),
                  () => t()("events"),
                  () => Math.max(1, Math.ceil(get(groups).length / 50)),
                  () => t()("next"),
                ],
              );
              delegated("click", button_1, () =>
                set2(page, get(currentPage) - 1),
              );
              delegated("click", button_2, () =>
                set2(page, get(currentPage) + 1),
              );
              append($$anchor4, div_7);
            };
            if_block(node_17, ($$render) => {
              if (get(groups).length > 50) $$render(consequent_13);
            });
          }
          reset(div_2);
          reset(div_1);
          template_effect(($0) => set_text(text_4, $0), [() => t()("source")]);
          append($$anchor3, div_1);
        };
        if_block(node_4, ($$render) => {
          if ($$props.plan.events.length > 0) $$render(consequent_14);
        });
      }
      var node_18 = sibling(node_4, 2);
      each(
        node_18,
        16,
        () =>
          $$props.plan.issues.filter(
            (issue) =>
              issue.severity !== "info" ||
              ["latest_at_applied", "only_before_skipped"].includes(
                issue.code || "",
              ),
          ),
        (issue) => issue,
        ($$anchor3, issue) => {
          var p = root_152();
          var text_17 = only_child(p);
          template_effect(() => {
            set_class(
              p,
              1,
              clsx2(issue.severity === "error" ? "error" : "hint"),
            );
            set_text(text_17, `${issue.code ?? ""}: ${issue.message ?? ""}`);
          });
          append($$anchor3, p);
        },
      );
      append($$anchor2, fragment_1);
    };
    var consequent_16 = ($$anchor2) => {
      var p_1 = root_172();
      var text_18 = only_child(p_1, true);
      template_effect(
        ($0) => set_text(text_18, $0),
        [() => t()("loading_schedule")],
      );
      append($$anchor2, p_1);
    };
    if_block(node_2, ($$render) => {
      if ($$props.plan) $$render(consequent_15);
      else if (showLoading()) $$render(consequent_16, 1);
    });
  }
  reset(section);
  template_effect(() => set_attribute2(section, "aria-busy", loading()));
  append($$anchor, section);
  pop();
}
delegate(["focusin", "focusout", "click"]);

// custom_components/occupied/frontend/src/lib/components/preview/LivePreviewControls.svelte
var root31 = from_html(
  `<span class="live-clock svelte-jw9j7k"><ha-icon></ha-icon> <span class="sr-only"> </span> </span>`,
);
var root_128 = from_html(`<span class="hint"> </span>`);
var root_223 = from_html(
  `<p class="live-next svelte-jw9j7k"><span class="hint"> </span> <strong class="svelte-jw9j7k"> </strong> <!> <!></p>`,
);
var root_319 = from_html(
  `<div class="live-summary svelte-jw9j7k" role="status" aria-live="polite" aria-atomic="true"><div class="live-line svelte-jw9j7k"><strong> </strong> <!></div> <div class="live-line live-meta svelte-jw9j7k"><span class="live-progress svelte-jw9j7k"><span class="live-meter svelte-jw9j7k" aria-hidden="true"><span class="svelte-jw9j7k"></span></span> </span> <!></div> <!></div>`,
);
var root_413 = from_html(`<!> <!>`, 1);
var root_59 = from_html(`<p class="live-note error svelte-jw9j7k"> </p>`);
var root_68 = from_html(`<p class="live-note hint svelte-jw9j7k"> </p>`);
var root_75 = from_html(
  `<p role="status" class="live-note hint svelte-jw9j7k"> </p>`,
);
var root_84 = from_html(
  `<section><!> <div class="live-actions svelte-jw9j7k"><!></div> <!> <!> <!> <!> <!></section>`,
);
var $$css10 = {
  hash: "svelte-jw9j7k",
  code: ".live-strip.svelte-jw9j7k {display:grid;grid-template-columns:minmax(0, 1fr) auto;align-items:center;gap:0.5rem 1.5rem;padding:0.875rem 1rem;}.live-strip.svelte-jw9j7k:not(.active) .live-actions:where(.svelte-jw9j7k) {grid-column:1 / -1;justify-content:flex-end;}.live-summary.svelte-jw9j7k {display:flex;flex-direction:column;gap:0.25rem;min-width:0;}.live-line.svelte-jw9j7k {display:flex;flex-wrap:wrap;align-items:center;gap:0.25rem 0.75rem;}.live-meta.svelte-jw9j7k {font-size:13px;color:var(--text-color-kumo-subtle);font-variant-numeric:tabular-nums;}.live-progress.svelte-jw9j7k,\n  .live-clock.svelte-jw9j7k {display:inline-flex;align-items:center;gap:0.5rem;}.live-clock.svelte-jw9j7k {gap:0.25rem;--mdc-icon-size: 14px;}.live-meter.svelte-jw9j7k {position:relative;width:7rem;height:0.25rem;overflow:hidden;border-radius:999px;background:var(--color-kumo-fill);}.live-meter.svelte-jw9j7k > span:where(.svelte-jw9j7k) {position:absolute;inset:0 auto 0 0;border-radius:inherit;background:var(--color-kumo-brand);transition:width 200ms;}.live-next.svelte-jw9j7k {margin:0.125rem 0 0;font-size:13px;overflow-wrap:anywhere;}.live-next.svelte-jw9j7k strong:where(.svelte-jw9j7k) {font-weight:500;}.live-actions.svelte-jw9j7k {display:flex;flex-wrap:wrap;gap:0.5rem;}.live-note.svelte-jw9j7k {grid-column:1 / -1;margin:0;font-size:13px;}\n\n  @media (max-width: 600px) {.live-strip.svelte-jw9j7k {grid-template-columns:minmax(0, 1fr);}.live-actions.svelte-jw9j7k {justify-content:stretch;}.live-actions.svelte-jw9j7k > * {flex:1;justify-content:center;}\n  }",
};
function LivePreviewControls($$anchor, $$props) {
  push($$props, true);
  append_styles2($$anchor, $$css10);
  let t = user_derived(() => $$props.panel.t);
  let session = user_derived(() =>
    $$props.panel.liveVisible ? $$props.panel.liveSession : null,
  );
  let running = user_derived(() => $$props.panel.liveRunning);
  let executing = user_derived(
    () => $$props.panel.liveBusy || get(session)?.state === "executing",
  );
  let lastResult = user_derived(() =>
    get(session) ? lastGroupResult(get(session)) : "",
  );
  let canStart = user_derived(
    () =>
      $$props.panel.liveReady &&
      !$$props.panel.busy &&
      !$$props.panel.liveBusy &&
      !get(running) &&
      (get(session)
        ? !get(session).storage_failed
        : !!$$props.panel.preview?.valid &&
          !!$$props.panel.preview?.plans[0]?.events.length),
  );
  let currentOutcomes = user_derived(() =>
    Object.values(get(session)?.outcomes || {}).filter(
      (outcome) => outcome.group_id === get(session)?.last_group_id,
    ),
  );
  function resultVariant(result) {
    if (result === "dispatched_label") {
      return "success";
    }
    return result === "partial_success" ? "warning" : "error";
  }
  let nextTargets = user_derived(() =>
    get(session)?.next_group
      ? [
          ...new Set(
            get(session).next_group.calls.flatMap(
              (call) => call.action.entities,
            ),
          ),
        ]
          .map((entity) => entityName($$props.panel.catalog, entity))
          .join(", ")
      : "",
  );
  let tick2 = user_derived(() =>
    get(session)?.next_group?.calls.find((call) => call.tick),
  );
  let progress = user_derived(() =>
    get(session) && get(session).total > 0
      ? Math.round((get(session).cursor / get(session).total) * 100)
      : 0,
  );
  var section = root_84();
  let classes;
  var node = child(section);
  {
    var consequent_5 = ($$anchor2) => {
      var div = root_319();
      var div_1 = child(div);
      var strong = child(div_1);
      var text2 = only_child(strong, true);
      var node_1 = sibling(strong, 2);
      {
        var consequent = ($$anchor3) => {
          {
            let $0 = user_derived(() => resultVariant(get(lastResult)));
            Badge($$anchor3, {
              appearance: "dot",
              get variant() {
                return get($0);
              },
              children: ($$anchor4, $$slotProps) => {
                next();
                var text_1 = text();
                template_effect(
                  ($02) => set_text(text_1, $02),
                  [() => get(t)(get(lastResult))],
                );
                append($$anchor4, text_1);
              },
              $$slots: { default: true },
            });
          }
        };
        if_block(node_1, ($$render) => {
          if (get(lastResult)) $$render(consequent);
        });
      }
      reset(div_1);
      var div_2 = sibling(div_1, 2);
      var span = child(div_2);
      var span_1 = child(span);
      var span_2 = only_child(span_1);
      var text_2 = sibling(span_1);
      reset(span);
      var node_2 = sibling(span, 2);
      {
        var consequent_1 = ($$anchor3) => {
          var span_3 = root31();
          var ha_icon = child(span_3);
          set_custom_element_data(ha_icon, "icon", "mdi:clock-outline");
          set_custom_element_data(ha_icon, "aria-hidden", "true");
          var span_4 = sibling(ha_icon, 2);
          var text_3 = only_child(span_4);
          var text_4 = sibling(span_4);
          reset(span_3);
          template_effect(
            ($0, $1, $2) => {
              set_attribute2(span_3, "title", $0);
              set_text(text_3, `${$1 ?? ""}:`);
              set_text(text_4, ` ${$2 ?? ""}`);
            },
            [
              () => get(t)("simulated_time"),
              () => get(t)("simulated_time"),
              () =>
                formatEventTime(get(session).simulated_time, {
                  zone: $$props.panel.livePlan.timezone,
                  locale: $$props.panel._hass.locale,
                }),
            ],
          );
          append($$anchor3, span_3);
        };
        if_block(node_2, ($$render) => {
          if (get(session).simulated_time && $$props.panel.livePlan)
            $$render(consequent_1);
        });
      }
      reset(div_2);
      var node_3 = sibling(div_2, 2);
      {
        var consequent_4 = ($$anchor3) => {
          var p = root_223();
          var span_5 = child(p);
          var text_5 = only_child(span_5);
          var strong_1 = sibling(span_5, 2);
          var text_6 = only_child(strong_1, true);
          var node_4 = sibling(strong_1, 2);
          {
            var consequent_2 = ($$anchor4) => {
              var span_6 = root_128();
              var text_7 = only_child(span_6);
              template_effect(() =>
                set_text(text_7, `\xB7 ${get(nextTargets) ?? ""}`),
              );
              append($$anchor4, span_6);
            };
            if_block(node_4, ($$render) => {
              if (get(nextTargets)) $$render(consequent_2);
            });
          }
          var node_5 = sibling(node_4, 2);
          {
            var consequent_3 = ($$anchor4) => {
              var span_7 = root_128();
              var text_8 = only_child(span_7);
              template_effect(
                ($0) => set_text(text_8, `\xB7 ${$0 ?? ""}`),
                [
                  () =>
                    get(t)("tick_progress")
                      .replace("{tick}", () => String(get(tick2).tick))
                      .replace("{count}", () => String(get(tick2).tick_count)),
                ],
              );
              append($$anchor4, span_7);
            };
            if_block(node_5, ($$render) => {
              if (get(tick2)?.tick) $$render(consequent_3);
            });
          }
          reset(p);
          template_effect(
            ($0) => {
              set_text(text_5, `${$0 ?? ""}:`);
              set_text(text_6, get(session).next_group.title);
            },
            [() => get(t)("next_event")],
          );
          append($$anchor3, p);
        };
        if_block(node_3, ($$render) => {
          if (get(session).next_group && get(running)) $$render(consequent_4);
        });
      }
      reset(div);
      template_effect(
        ($0, $1) => {
          set_text(text2, $0);
          set_style(span_2, `width:${get(progress)}%`);
          set_text(text_2, ` ${$1 ?? ""}`);
        },
        [
          () => get(t)(liveSessionStatus(get(session))),
          () =>
            get(t)("live_preview_progress")
              .replace("{done}", () => String(get(session).cursor))
              .replace("{total}", () => String(get(session).total)),
        ],
      );
      append($$anchor2, div);
    };
    if_block(node, ($$render) => {
      if (get(session)) $$render(consequent_5);
    });
  }
  var div_3 = sibling(node, 2);
  var node_6 = child(div_3);
  {
    var consequent_6 = ($$anchor2) => {
      var fragment_2 = root_413();
      var node_7 = first_child(fragment_2);
      {
        let $0 = user_derived(
          () =>
            $$props.panel.liveStopping || get(session)?.state === "stopping",
        );
        Button(node_7, {
          get disabled() {
            return get($0);
          },
          onclick: () => $$props.panel.stopLivePreview(),
          children: ($$anchor3, $$slotProps) => {
            next();
            var text_9 = text();
            template_effect(
              ($02) => set_text(text_9, $02),
              [() => get(t)($$props.panel.liveStopping ? "stopping" : "stop")],
            );
            append($$anchor3, text_9);
          },
          $$slots: { default: true },
        });
      }
      var node_8 = sibling(node_7, 2);
      {
        let $0 = user_derived(
          () =>
            !$$props.panel.liveReady ||
            !$$props.panel.liveCanAdvance ||
            get(executing) ||
            $$props.panel.liveStopping ||
            get(session)?.state !== "ready",
        );
        Button(node_8, {
          variant: "primary",
          get disabled() {
            return get($0);
          },
          onclick: () => $$props.panel.nextLiveEvent(),
          children: ($$anchor3, $$slotProps) => {
            next();
            var text_10 = text();
            template_effect(
              ($02) => set_text(text_10, $02),
              [() => get(t)(get(executing) ? "running" : "next_event")],
            );
            append($$anchor3, text_10);
          },
          $$slots: { default: true },
        });
      }
      append($$anchor2, fragment_2);
    };
    var alternate = ($$anchor2) => {
      var fragment_5 = root_413();
      var node_9 = first_child(fragment_5);
      {
        var consequent_7 = ($$anchor3) => {
          {
            let $0 = user_derived(
              () =>
                $$props.panel.busy ||
                $$props.panel.liveBusy ||
                !$$props.panel.liveReady,
            );
            Button($$anchor3, {
              get disabled() {
                return get($0);
              },
              onclick: () => $$props.panel.resumeScheduling(),
              children: ($$anchor4, $$slotProps) => {
                next();
                var text_11 = text();
                template_effect(
                  ($02) => set_text(text_11, $02),
                  [() => get(t)("resume_scheduling")],
                );
                append($$anchor4, text_11);
              },
              $$slots: { default: true },
            });
          }
        };
        if_block(node_9, ($$render) => {
          if ($$props.panel.schedulingPaused) $$render(consequent_7);
        });
      }
      var node_10 = sibling(node_9, 2);
      {
        let $0 = user_derived(() => !get(canStart));
        Button(node_10, {
          variant: "primary",
          get disabled() {
            return get($0);
          },
          onclick: () => $$props.panel.startLivePreview(),
          children: ($$anchor3, $$slotProps) => {
            next();
            var text_12 = text();
            template_effect(
              ($02) => set_text(text_12, $02),
              [() => get(t)(get(session) ? "run_again" : "start_live_preview")],
            );
            append($$anchor3, text_12);
          },
          $$slots: { default: true },
        });
      }
      append($$anchor2, fragment_5);
    };
    if_block(node_6, ($$render) => {
      if (get(running)) $$render(consequent_6);
      else $$render(alternate, -1);
    });
  }
  reset(div_3);
  var node_11 = sibling(div_3, 2);
  {
    var consequent_8 = ($$anchor2) => {
      var p_1 = root_59();
      var text_13 = only_child(p_1, true);
      template_effect(() => set_text(text_13, get(session).detail));
      append($$anchor2, p_1);
    };
    if_block(node_11, ($$render) => {
      if (get(session)?.state === "interrupted") $$render(consequent_8);
    });
  }
  var node_12 = sibling(node_11, 2);
  {
    var consequent_9 = ($$anchor2) => {
      var p_2 = root_68();
      var text_14 = only_child(p_2, true);
      template_effect(
        ($0) => set_text(text_14, $0),
        [() => get(t)("live_preview_revision_hint")],
      );
      append($$anchor2, p_2);
    };
    if_block(node_12, ($$render) => {
      if (get(session)?.earlier_revision) $$render(consequent_9);
    });
  }
  var node_13 = sibling(node_12, 2);
  {
    var consequent_10 = ($$anchor2) => {
      var p_3 = root_68();
      var text_15 = only_child(p_3, true);
      template_effect(
        ($0) => set_text(text_15, $0),
        [() => get(t)("live_preview_owner_hint")],
      );
      append($$anchor2, p_3);
    };
    if_block(node_13, ($$render) => {
      if (get(session) && !$$props.panel.liveCanAdvance && get(running))
        $$render(consequent_10);
    });
  }
  var node_14 = sibling(node_13, 2);
  each(
    node_14,
    16,
    () =>
      get(currentOutcomes).filter((outcome) => outcome.status !== "dispatched"),
    (outcome) => outcome,
    ($$anchor2, outcome) => {
      var p_4 = root_59();
      var text_16 = only_child(p_4);
      template_effect(() =>
        set_text(
          text_16,
          `${(outcome.action?.action || "") ?? ""}: ${outcome.detail ?? ""}`,
        ),
      );
      append($$anchor2, p_4);
    },
  );
  var node_15 = sibling(node_14, 2);
  {
    var consequent_11 = ($$anchor2) => {
      var p_5 = root_75();
      var text_17 = only_child(p_5, true);
      template_effect(
        ($0) => set_text(text_17, $0),
        [() => get(t)("recovering_live_preview")],
      );
      append($$anchor2, p_5);
    };
    if_block(node_15, ($$render) => {
      if (!$$props.panel.liveReady) $$render(consequent_11);
    });
  }
  reset(section);
  template_effect(
    ($0, $1) => {
      classes = set_class(
        section,
        1,
        "live-strip svelte-jw9j7k",
        null,
        classes,
        { active: !!get(session) },
      );
      set_attribute2(section, "aria-label", $0);
      set_attribute2(div_3, "aria-label", $1);
    },
    [() => get(t)("live_preview"), () => get(t)("live_preview_controls")],
  );
  append($$anchor, section);
  pop();
}

// custom_components/occupied/frontend/src/lib/components/preview/PreviewView.svelte
var root32 = from_html(
  `<button type="button" class="refresh-button svelte-1gez8n9"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1gez8n9"><path></path></svg></button>`,
);
var root_129 = from_html(`<span class="hint" role="status"> </span>`);
var root_224 = from_html(
  `<div class="schedule-heading svelte-1gez8n9"><div class="schedule-title svelte-1gez8n9"><h2 aria-live="polite" class="svelte-1gez8n9"> </h2> <!></div> <!> <div class="day-navigation svelte-1gez8n9" role="group"><ha-icon-button></ha-icon-button> <button type="button" class="text-button svelte-1gez8n9"> </button>  <ha-icon-button></ha-icon-button></div></div>`,
);
var root_320 = from_html(`<!> <!>`, 1);
var $$css11 = {
  hash: "svelte-1gez8n9",
  code: ".schedule-heading.svelte-1gez8n9 {display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;margin-bottom:20px;}h2.svelte-1gez8n9 {margin:0;font-size:1.125rem;line-height:1.3;font-variant-numeric:tabular-nums;}.schedule-title.svelte-1gez8n9 {display:flex;align-items:center;gap:8px;}.refresh-button.svelte-1gez8n9 {flex:0 0 2rem;width:2rem;min-height:2rem;padding:0;border-radius:999px;background:transparent;box-shadow:none;color:var(--text-color-kumo-subtle);}.refresh-button.svelte-1gez8n9 svg:where(.svelte-1gez8n9) {width:1.125rem;height:1.125rem;fill:currentColor;}.day-navigation.svelte-1gez8n9 {display:flex;align-items:center;gap:2px;margin-left:auto;padding:2px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--color-kumo-line);--mdc-icon-button-size: 2rem;--mdc-icon-size: 1.125rem;}.day-navigation.svelte-1gez8n9 .text-button:where(.svelte-1gez8n9) {min-height:2rem;padding:0 0.5rem;border-radius:999px;color:var(--text-color-kumo-default);font-weight:500;}.day-navigation.svelte-1gez8n9 button:where(.svelte-1gez8n9) {margin:0;}",
};
function PreviewView($$anchor, $$props) {
  push($$props, true);
  append_styles2($$anchor, $$css11);
  const dayHeading = ($$anchor2) => {
    var div = root_224();
    var div_1 = child(div);
    var h2 = child(div_1);
    var text2 = only_child(h2, true);
    var node = sibling(h2, 2);
    {
      var consequent = ($$anchor3) => {
        var button = root32();
        var svg = child(button);
        var path = child(svg);
        set_attribute2(path, "d", refreshIcon);
        reset(svg);
        reset(button);
        template_effect(
          ($0, $1) => {
            set_attribute2(button, "title", $0);
            set_attribute2(button, "aria-label", $1);
            button.disabled = $$props.panel.busy || $$props.panel.liveBusy;
          },
          [() => get(t)("refresh_preview"), () => get(t)("refresh_preview")],
        );
        delegated("click", button, () =>
          $$props.panel.refreshPreviewSchedule(),
        );
        append($$anchor3, button);
      };
      if_block(node, ($$render) => {
        if (!$$props.panel.liveRunning) $$render(consequent);
      });
    }
    reset(div_1);
    var node_1 = sibling(div_1, 2);
    {
      var consequent_1 = ($$anchor3) => {
        var span = root_129();
        var text_1 = only_child(span, true);
        template_effect(
          ($0) => set_text(text_1, $0),
          [() => get(t)("loading_schedule")],
        );
        append($$anchor3, span);
      };
      if_block(node_1, ($$render) => {
        if (get(showLoading) && get(plan)) $$render(consequent_1);
      });
    }
    var div_2 = sibling(node_1, 2);
    var ha_icon_button = child(div_2);
    template_effect(
      ($0) => set_custom_element_data(ha_icon_button, "title", $0),
      [() => get(t)("previous_day")],
    );
    action(
      ha_icon_button,
      ($$node, $$action_arg) => properties?.($$node, $$action_arg),
      () => ({
        path: previousIcon,
        label: get(t)("previous_day"),
        disabled:
          $$props.panel.busy ||
          $$props.panel.liveRunning ||
          $$props.panel.liveBusy,
      }),
    );
    var button_1 = sibling(ha_icon_button, 2);
    var text_2 = only_child(button_1, true);
    var ha_icon_button_1 = sibling(button_1, 2);
    template_effect(
      ($0) => set_custom_element_data(ha_icon_button_1, "title", $0),
      [() => get(t)("next_day")],
    );
    action(
      ha_icon_button_1,
      ($$node, $$action_arg) => properties?.($$node, $$action_arg),
      () => ({
        path: nextIcon,
        label: get(t)("next_day"),
        disabled:
          $$props.panel.busy ||
          $$props.panel.liveRunning ||
          $$props.panel.liveBusy,
      }),
    );
    reset(div_2);
    reset(div);
    template_effect(
      ($0, $1, $2) => {
        set_text(text2, $0);
        set_attribute2(div_2, "aria-label", $1);
        button_1.disabled =
          $$props.panel.busy ||
          $$props.panel.liveRunning ||
          $$props.panel.liveBusy ||
          get(date) === get(today);
        set_text(text_2, $2);
      },
      [
        () =>
          formatPreviewDate(
            get(date),
            get(today),
            $$props.panel._hass.locale,
            get(t),
          ),
        () => get(t)("schedule_day"),
        () => get(t)("today"),
      ],
    );
    delegated("click", ha_icon_button, () => $$props.panel.movePreviewDay(-1));
    delegated("click", button_1, () =>
      $$props.panel.selectPreviewDate(get(today)),
    );
    delegated("click", ha_icon_button_1, () => $$props.panel.movePreviewDay(1));
    append($$anchor2, div);
  };
  let showLoading = state(false);
  let clock = state(0);
  let today = user_derived(() => {
    void get(clock);
    void $$props.revision;
    return $$props.panel.today;
  });
  user_effect(() => {
    const timer = globalThis.setInterval(() => {
      update(clock);
    }, 3e4);
    return () => globalThis.clearInterval(timer);
  });
  user_effect(() => {
    void $$props.revision;
    if (!$$props.panel.busy) {
      set2(showLoading, false);
      return;
    }
    set2(showLoading, false);
    const timeout = globalThis.setTimeout(() => {
      set2(showLoading, true);
    }, 250);
    return () => globalThis.clearTimeout(timeout);
  });
  let t = user_derived(() => $$props.panel.t);
  let preview = user_derived(() => $$props.panel.preview);
  let previewDate = user_derived(() => $$props.panel.previewDate);
  let liveVisible = user_derived(() => $$props.panel.liveVisible);
  let livePlan = user_derived(() => $$props.panel.livePlan);
  let liveProgram = user_derived(() => $$props.panel.liveProgram);
  let previewProgram = user_derived(() => $$props.panel.previewProgram);
  let schedulePlans = user_derived(() =>
    get(liveVisible) && get(livePlan) ? [get(livePlan)] : get(preview)?.plans,
  );
  let program = user_derived(() =>
    get(liveVisible) && get(liveProgram)
      ? get(liveProgram)
      : (get(previewProgram) ?? $$props.panel.document.program),
  );
  let plan = user_derived(() =>
    get(liveVisible) && get(livePlan)
      ? get(livePlan)
      : calendarDayPlan(
          get(preview)?.plans || [],
          get(preview)?.plans.at(-1)?.simulation_date || get(previewDate),
        ),
  );
  let date = user_derived(
    () => get(plan)?.simulation_date || $$props.panel.previewDate || get(today),
  );
  function openSource(event2) {
    if (event2.kind.startsWith("random_")) {
      const entry = randomEntries(
        $$props.panel.draft,
        $$props.panel.catalog,
      ).find((entry2) => entry2.id === event2.source_id);
      if (entry) {
        openRandom($$props.panel, entry);
      }
    } else {
      const entry = stepEntries(
        $$props.panel.draft,
        $$props.panel.catalog,
        $$props.panel.t,
      ).find((entry2) => entry2.id === event2.source_id);
      if (entry) {
        openStep($$props.panel, entry);
      }
    }
  }
  const previousIcon =
    "M15.41,16.59L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.59Z";
  const nextIcon =
    "M8.59,16.59L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.59Z";
  const refreshIcon =
    "M17.65,6.35C16.2,4.9 14.21,4 12,4C7.58,4 4,7.58 4,12C4,16.42 7.58,20 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18C8.69,18 6,15.31 6,12C6,8.69 8.69,6 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z";
  let entities = user_derived(() => $$props.panel.catalog.entities);
  let entityNames = user_derived(() =>
    Object.fromEntries(
      get(entities).map((entity) => [entity.entity_id, entity.name]),
    ),
  );
  var fragment = root_320();
  var node_2 = first_child(fragment);
  {
    let $0 = user_derived(() =>
      $$props.panel.liveVisible ? $$props.panel.liveSession : null,
    );
    Timeline(node_2, {
      get plan() {
        return get(plan);
      },
      get schedulePlans() {
        return get(schedulePlans);
      },
      get program() {
        return get(program);
      },
      get liveSession() {
        return get($0);
      },
      get t() {
        return get(t);
      },
      get locale() {
        return $$props.panel._hass.locale;
      },
      get hass() {
        return $$props.panel._hass;
      },
      get entityNames() {
        return get(entityNames);
      },
      onOpenSource: openSource,
      get heading() {
        return dayHeading;
      },
      get loading() {
        return $$props.panel.busy;
      },
      get showLoading() {
        return get(showLoading);
      },
    });
  }
  var node_3 = sibling(node_2, 2);
  LivePreviewControls(node_3, {
    get panel() {
      return $$props.panel;
    },
  });
  append($$anchor, fragment);
  pop();
}
delegate(["click"]);

// custom_components/occupied/frontend/src/lib/components/shared/UnsavedStepDialog.svelte
var root33 = from_html(
  `<dialog class="step-exit-dialog" role="alertdialog" aria-modal="true" aria-labelledby="step-exit-title" aria-describedby="step-exit-description"><h2 id="step-exit-title"> </h2> <p id="step-exit-description"> </p> <div class="step-delete-actions"><button type="button"> </button> <button type="button" class="danger"> </button></div></dialog>`,
);
function UnsavedStepDialog($$anchor, $$props) {
  push($$props, true);
  let t = user_derived(() => $$props.panel.t);
  let keepEditing;
  let discard;
  let dialog;
  function keydown(event2) {
    if (!(
      event2.key === "Tab" &&
      event2.target === (event2.shiftKey ? keepEditing : discard)
    )) {
      return;
    }
    event2.preventDefault();
    (event2.shiftKey ? discard : keepEditing).focus();
  }
  onMount(() => {
    dialog.showModal();
    keepEditing.focus();
    return () => dialog.close();
  });
  var dialog_1 = root33();
  var h2 = child(dialog_1);
  var text2 = only_child(h2, true);
  var p = sibling(h2, 2);
  var text_1 = only_child(p, true);
  var div = sibling(p, 2);
  var button = child(div);
  var text_2 = only_child(button, true);
  bind_this(
    button,
    ($$value) => (keepEditing = $$value),
    () => keepEditing,
  );
  var button_1 = sibling(button, 2);
  var text_3 = only_child(button_1, true);
  bind_this(
    button_1,
    ($$value) => (discard = $$value),
    () => discard,
  );
  reset(div);
  reset(dialog_1);
  bind_this(
    dialog_1,
    ($$value) => (dialog = $$value),
    () => dialog,
  );
  template_effect(
    ($0, $1, $2, $3) => {
      set_text(text2, $0);
      set_text(text_1, $1);
      set_text(text_2, $2);
      set_text(text_3, $3);
    },
    [
      () => get(t)("unsaved_changes"),
      () =>
        get(t)(
          $$props.panel.randomEditor
            ? "random_unsaved_confirm"
            : "step_unsaved_confirm",
        ),
      () => get(t)("keep_editing"),
      () => get(t)("discard_changes"),
    ],
  );
  delegated("keydown", dialog_1, keydown);
  event("cancel", dialog_1, (event2) => {
    event2.preventDefault();
    $$props.panel.cancelStepExit();
  });
  delegated("click", button, () => $$props.panel.cancelStepExit());
  delegated("click", button_1, () => $$props.panel.confirmStepExit());
  append($$anchor, dialog_1);
  pop();
}
delegate(["keydown", "click"]);

// custom_components/occupied/frontend/src/App.svelte
var root34 = from_html(`<button type="button"> </button>`);
var root_130 = from_html(`<div id="toolbar" class="toolbar"><!></div>`);
var root_225 = from_html(`<p> </p>`);
var root_321 = from_html(`<p class="banner" role="status"> </p>`);
var root_414 = from_html(`<div class="panel-title"><h1> </h1> <!></div>`);
var root_510 = from_html(
  `<button type="button" class="text-button"> </button>`,
);
var root_69 = from_html(`<p class="error"> </p> <p class="error"> </p>`, 1);
var root_76 = from_html(`<p role="status" aria-live="polite"> </p>`);
var root_85 = from_html(
  `<div class="occ-root"><ha-top-app-bar-fixed><div slot="title">Occupied</div> <main><!> <!> <div id="notice" class="banner" role="status"> </div> <header class="panel-header"><!> <nav></nav></header> <div id="secondary-nav"><!></div> <div id="issues"></div> <div id="view"><!></div></main></ha-top-app-bar-fixed> <!></div>`,
);
function App($$anchor, $$props) {
  push($$props, true);
  const $updates = () => store_get($$props.updates, "$updates", $$stores);
  const [$$stores, $$cleanup] = setup_stores();
  const toolbar = ($$anchor2) => {
    var div = root_130();
    var node = child(div);
    {
      var consequent = ($$anchor3) => {
        var button = root34();
        var text_1 = only_child(button, true);
        template_effect(
          ($0) => {
            button.disabled = get(panel).busy;
            set_text(text_1, $0);
          },
          [() => get(t)("reload_saved_program")],
        );
        delegated("click", button, () => get(panel).reloadSaved(true));
        append($$anchor3, button);
      };
      if_block(node, ($$render) => {
        if (get(panel).stale) $$render(consequent);
      });
    }
    reset(div);
    template_effect(() =>
      set_attribute2(
        div,
        "hidden",
        !get(panel).selectedInstance?.loaded || !get(panel).stale,
      ),
    );
    append($$anchor2, div);
  };
  const renderIssue = ($$anchor2, item = noop, primary2 = noop) => {
    const severityClass = user_derived(() =>
      item().severity === "warning" ? "hint" : "error",
    );
    const className = user_derived(() =>
      item().code === "off_entity_conflict"
        ? "entity-conflict-message"
        : get(severityClass),
    );
    const text2 = user_derived(() =>
      primary2()
        ? item().message
        : `${get(t)(`issue_${item().severity || "error"}`)} \xB7 ${item().path || "$"}: ${item().message}`,
    );
    var fragment = comment();
    var node_1 = first_child(fragment);
    {
      var consequent_1 = ($$anchor3) => {
        var button_1 = root34();
        var text_2 = only_child(button_1, true);
        template_effect(() => {
          set_class(button_1, 1, clsx2(get(className)));
          set_text(text_2, get(text2));
        });
        delegated("click", button_1, () => get(panel).focusIssue(item()));
        append($$anchor3, button_1);
      };
      var alternate = ($$anchor3) => {
        var p = root_225();
        var text_3 = only_child(p, true);
        template_effect(() => {
          set_class(p, 1, clsx2(get(className)));
          set_text(text_3, get(text2));
        });
        append($$anchor3, p);
      };
      if_block(node_1, ($$render) => {
        if (get(panel).activeEditor && item().severity !== "warning")
          $$render(consequent_1);
        else $$render(alternate, -1);
      });
    }
    append($$anchor2, fragment);
  };
  const methods = {};
  let panel = user_derived(() => {
    void $updates();
    return new Proxy($$props.panel, {
      get(target, key2) {
        const value = target[key2];
        if (isFunction(value)) {
          const previous = methods[key2];
          if (previous?.target === target && previous.value === value) {
            return previous.bound;
          }
          const bound = value.bind(target);
          methods[key2] = { target, value, bound };
          return bound;
        }
        return value;
      },
    });
  });
  let revision = user_derived($updates);
  let state2 = user_derived(() => {
    void get(revision);
    const showingCards =
      hasProgram(get(panel)) &&
      (!get(panel).stepEditor || get(panel).stepEditor.existing) &&
      (!get(panel).randomEditor || get(panel).randomEditor.existing);
    const entries =
      showingCards && get(panel).tab === "steps"
        ? stepEntries(get(panel).draft)
        : [];
    const random =
      showingCards && get(panel).tab === "steps"
        ? randomEntries(get(panel).draft)
        : [];
    const visibleIssues = get(panel).visibleIssues();
    const issueTabs2 = new SvelteSet();
    for (const issue of visibleIssues) {
      if (issue.severity === "info") {
        continue;
      }
      const section = issue.model_path
        ? issue.model_path[0]
        : issue.path?.match(/^\$\.(steps|random)(?:\.|\[|$)/)?.[1];
      issueTabs2.add(
        section === "steps" || section === "random" ? "steps" : "settings",
      );
    }
    for (const [tab, errors] of [
      ["steps", get(panel).stepEditor?.errors],
      ["steps", get(panel).randomEditor?.errors],
      ["settings", get(panel).runConditionErrors],
    ]) {
      if (errors && Object.keys(errors).length > 0) {
        issueTabs2.add(tab);
      }
    }
    const previewPlans =
      get(panel).liveVisible && get(panel).livePlan
        ? [get(panel).livePlan]
        : get(panel).preview?.plans;
    if (
      (!(get(panel).liveVisible && get(panel).livePlan) &&
        get(panel).preview?.valid === false) ||
      previewPlans?.some((plan) =>
        plan.issues.some((issue) => issue.severity !== "info"),
      )
    ) {
      issueTabs2.add("preview");
    }
    return {
      t: get(panel).t,
      notices: get(panel).notices(),
      primary: primaryTabs.some(([id]) => id === get(panel).tab),
      issueTabs: issueTabs2,
      issues: visibleIssues.filter(
        (issue) =>
          (!(
            issue.code === "off_entity_conflict" &&
            get(panel).tab === "settings"
          ) ||
            get(panel).yamlDirty) &&
          !warningStepId(issue, entries) &&
          !warningRandomId(issue, random),
      ),
    };
  });
  let t = user_derived(() => get(state2).t),
    notices = user_derived(() => get(state2).notices),
    primary = user_derived(() => get(state2).primary),
    issues = user_derived(() => get(state2).issues),
    issueTabs = user_derived(() => get(state2).issueTabs);
  function instanceStatus(instance2) {
    if (instance2.paused) {
      return { variant: "warning", label: "paused" };
    }
    return instance2.enabled
      ? { variant: "success", label: "enabled" }
      : { variant: "neutral", label: "disabled" };
  }
  const primaryTabs = [
    ["steps", "activity"],
    ["preview", "preview"],
    ["settings", "settings"],
  ];
  var div_1 = root_85();
  var ha_top_app_bar_fixed = child(div_1);
  set_custom_element_data(ha_top_app_bar_fixed, "back-button", true);
  template_effect(
    ($0) => set_custom_element_data(ha_top_app_bar_fixed, "narrow", $0),
    [() => get(panel).hasAttribute("narrow")],
  );
  var main = sibling(child(ha_top_app_bar_fixed), 2);
  var node_2 = child(main);
  each(
    node_2,
    17,
    () => get(panel).selectedInstance?.overlaps || [],
    (overlap) => overlap.config_entry_id,
    ($$anchor2, overlap) => {
      var p_1 = root_321();
      var text_4 = only_child(p_1);
      template_effect(
        ($0, $1, $2) =>
          set_text(
            text_4,
            `${$0 ?? ""}
          ${get(overlap).name ?? ""}: ${$1 ?? ""}. ${$2 ?? ""}`,
          ),
        [
          () => get(t)("shared_devices_with"),
          () => get(overlap).entities.join(", "),
          () => get(t)("instance_overlap_hint"),
        ],
      );
      append($$anchor2, p_1);
    },
  );
  var node_3 = sibling(node_2, 2);
  toolbar(node_3);
  var div_2 = sibling(node_3, 2);
  var text_5 = only_child(div_2, true);
  var header = sibling(div_2, 2);
  var node_4 = child(header);
  {
    var consequent_2 = ($$anchor2) => {
      const instance2 = user_derived(() => get(panel).selectedInstance);
      const status = user_derived(() => instanceStatus(get(instance2)));
      var div_3 = root_414();
      var h1 = child(div_3);
      var text_6 = only_child(h1, true);
      var node_5 = sibling(h1, 2);
      Badge(node_5, {
        appearance: "dot",
        get variant() {
          return get(status).variant;
        },
        children: ($$anchor3, $$slotProps) => {
          next();
          var text_7 = text();
          template_effect(
            ($0) => set_text(text_7, $0),
            [() => get(t)(get(status).label)],
          );
          append($$anchor3, text_7);
        },
        $$slots: { default: true },
      });
      reset(div_3);
      template_effect(() => set_text(text_6, get(instance2).name));
      append($$anchor2, div_3);
    };
    if_block(node_4, ($$render) => {
      if (get(panel).selectedInstance) $$render(consequent_2);
    });
  }
  var nav = sibling(node_4, 2);
  each(
    nav,
    21,
    () => primaryTabs,
    ([id, label2]) => id,
    ($$anchor2, $$item) => {
      var $$array = user_derived(() => to_array(get($$item), 2));
      let id = () => get($$array)[0];
      let label2 = () => get($$array)[1];
      var button_2 = root34();
      let classes;
      var text_8 = only_child(button_2, true);
      template_effect(
        ($0, $1) => {
          set_attribute2(button_2, "data-tab", id());
          set_attribute2(
            button_2,
            "aria-current",
            get(panel).tab === id() ? "page" : "false",
          );
          button_2.disabled =
            get(panel).starting ||
            !get(panel).selectedInstance?.loaded ||
            (get(panel).recovering && id() !== "settings");
          classes = set_class(button_2, 1, "", null, classes, {
            "tab-warning": $0,
          });
          set_text(text_8, $1);
        },
        [() => get(issueTabs).has(id()), () => get(t)(label2())],
      );
      delegated("click", button_2, () => get(panel).navigate(id()));
      append($$anchor2, button_2);
    },
  );
  reset(nav);
  reset(header);
  var div_4 = sibling(header, 2);
  var node_6 = child(div_4);
  {
    var consequent_3 = ($$anchor2) => {
      var button_3 = root_510();
      var text_9 = only_child(button_3, true);
      template_effect(
        ($0) => set_text(text_9, $0),
        [() => get(t)("back_to_steps")],
      );
      delegated("click", button_3, () => get(panel).navigate("steps"));
      append($$anchor2, button_3);
    };
    if_block(node_6, ($$render) => {
      if (!get(primary)) $$render(consequent_3);
    });
  }
  reset(div_4);
  var div_5 = sibling(div_4, 2);
  each(
    div_5,
    20,
    () => get(issues),
    (issue) => issue,
    ($$anchor2, issue) => {
      renderIssue(
        $$anchor2,
        () => issue,
        () => get(primary),
      );
    },
  );
  reset(div_5);
  var div_6 = sibling(div_5, 2);
  var node_7 = child(div_6);
  key(
    node_7,
    () => `${get(panel).selectedEntry}:${get(panel).tab}`,
    ($$anchor2) => {
      var fragment_3 = comment();
      var node_8 = first_child(fragment_3);
      {
        const failed = ($$anchor3, error = noop) => {
          var fragment_4 = root_69();
          var p_2 = first_child(fragment_4);
          var text_10 = only_child(p_2, true);
          var p_3 = sibling(p_2, 2);
          var text_11 = only_child(p_3, true);
          template_effect(
            ($0, $1) => {
              set_text(text_10, $0);
              set_text(text_11, $1);
            },
            [
              () => get(t)(errorMessage(error())),
              () => get(t)("draft_invalid_hint"),
            ],
          );
          append($$anchor3, fragment_4);
        };
        boundary(node_8, { failed }, ($$anchor3) => {
          var fragment_5 = comment();
          var node_9 = first_child(fragment_5);
          {
            var consequent_4 = ($$anchor4) => {
              var p_4 = root_76();
              var text_12 = only_child(p_4, true);
              template_effect(
                ($0) => set_text(text_12, $0),
                [() => get(t)("waiting_for_home_assistant")],
              );
              append($$anchor4, p_4);
            };
            var d = user_derived(
              () => !hasProgram(get(panel)) && get(panel).starting,
            );
            var consequent_5 = ($$anchor4) => {
              var p_5 = root_225();
              var text_13 = only_child(p_5, true);
              template_effect(
                ($0) => set_text(text_13, $0),
                [() => get(t)("instance_unavailable_hint")],
              );
              append($$anchor4, p_5);
            };
            var d_1 = user_derived(
              () =>
                !hasProgram(get(panel)) &&
                get(panel).selectedEntry &&
                !get(panel).selectedInstance?.loaded,
            );
            var consequent_6 = ($$anchor4) => {};
            var d_2 = user_derived(() => !hasProgram(get(panel)));
            var consequent_7 = ($$anchor4) => {
              var button_4 = root34();
              var text_14 = only_child(button_4, true);
              template_effect(
                ($0) => set_text(text_14, $0),
                [() => get(t)("settings")],
              );
              delegated("click", button_4, () =>
                get(panel).navigate("settings"),
              );
              append($$anchor4, button_4);
            };
            var consequent_8 = ($$anchor4) => {
              StepEditor($$anchor4, {
                get panel() {
                  return get(panel);
                },
                get revision() {
                  return get(revision);
                },
              });
            };
            var consequent_9 = ($$anchor4) => {
              RandomEventEditor($$anchor4, {
                get panel() {
                  return get(panel);
                },
                get revision() {
                  return get(revision);
                },
              });
            };
            var consequent_10 = ($$anchor4) => {
              StepsView($$anchor4, {
                get panel() {
                  return get(panel);
                },
                get revision() {
                  return get(revision);
                },
              });
            };
            var consequent_11 = ($$anchor4) => {
              SettingsView($$anchor4, {
                get panel() {
                  return get(panel);
                },
                get revision() {
                  return get(revision);
                },
              });
            };
            var consequent_12 = ($$anchor4) => {
              PreviewView($$anchor4, {
                get panel() {
                  return get(panel);
                },
                get revision() {
                  return get(revision);
                },
              });
            };
            if_block(node_9, ($$render) => {
              if (get(d)) $$render(consequent_4);
              else if (get(d_1)) $$render(consequent_5, 1);
              else if (get(d_2)) $$render(consequent_6, 2);
              else if (get(panel).recovering && get(panel).tab !== "settings")
                $$render(consequent_7, 3);
              else if (get(panel).stepEditor && !get(panel).stepEditor.existing)
                $$render(consequent_8, 4);
              else if (
                get(panel).randomEditor &&
                !get(panel).randomEditor.existing
              )
                $$render(consequent_9, 5);
              else if (get(panel).tab === "steps") $$render(consequent_10, 6);
              else if (get(panel).tab === "settings")
                $$render(consequent_11, 7);
              else if (get(panel).tab === "preview") $$render(consequent_12, 8);
            });
          }
          append($$anchor3, fragment_5);
        });
      }
      append($$anchor2, fragment_3);
    },
  );
  reset(div_6);
  reset(main);
  reset(ha_top_app_bar_fixed);
  var node_10 = sibling(ha_top_app_bar_fixed, 2);
  {
    var consequent_13 = ($$anchor2) => {
      UnsavedStepDialog($$anchor2, {
        get panel() {
          return get(panel);
        },
      });
    };
    var d_3 = user_derived(
      () => get(panel).pendingStepExit && hasProgram(get(panel)),
    );
    if_block(node_10, ($$render) => {
      if (get(d_3)) $$render(consequent_13);
    });
  }
  reset(div_1);
  template_effect(
    ($0) => {
      set_attribute2(
        div_1,
        "data-mode",
        get(panel)._hass?.themes?.darkMode ? "dark" : "light",
      );
      set_attribute2(div_2, "hidden", !get(notices));
      set_text(text_5, get(notices));
      set_attribute2(nav, "aria-label", $0);
    },
    [() => get(t)("occupied")],
  );
  append($$anchor, div_1);
  pop();
  $$cleanup();
}
delegate(["click"]);

// custom_components/occupied/frontend/src/lib/controllers/preview-controller.ts
var PreviewController = class {
  constructor(panel, getEntryId) {
    this.panel = panel;
    this.getEntryId = getEntryId;
  }
  panel;
  getEntryId;
  recoveryEpoch = 0;
  connection;
  invalidate() {
    this.panel.liveReady = false;
    this.recoveryEpoch++;
  }
  connect(connection) {
    this.connection = connection;
    connection.addEventListener?.("ready", this.connected);
    connection.addEventListener?.("disconnected", this.disconnected);
  }
  disconnect() {
    this.connection?.removeEventListener?.("ready", this.connected);
    this.connection?.removeEventListener?.("disconnected", this.disconnected);
    this.connection = void 0;
    this.invalidate();
  }
  movePreviewDay(days2) {
    if (!this.panel.document) {
      return;
    }
    return this.selectPreviewDate(
      shiftScheduleDate(this.panel.previewDate || this.panel.today, days2),
    );
  }
  selectPreviewDate(date) {
    if (
      this.panel.busy ||
      this.panel.liveBusy ||
      this.panel.liveRunning ||
      this.panel.tab !== "preview" ||
      date === this.panel.previewDate
    ) {
      return;
    }
    this.panel.previewDate = date;
    this.panel.liveVisible = false;
    return this.loadPreview();
  }
  loadPreview() {
    if (
      this.panel.busy ||
      !this.panel.document ||
      this.panel.liveRunning ||
      (this.panel.liveVisible && this.panel.livePlan)
    ) {
      return;
    }
    const version = this.panel.version,
      date = this.panel.previewDate || this.panel.today;
    this.panel.previewDate = date;
    return this.panel.run(async (epoch) => {
      const result = await this.panel.ws("preview", {
        date,
        days: 1,
      });
      if (
        epoch !== this.panel.epoch ||
        version !== this.panel.version ||
        date !== this.panel.previewDate
      ) {
        return;
      }
      this.panel.preview = result;
      this.panel.previewProgram = result.program;
      this.panel.showIssues(result);
    });
  }
  disconnected = () => {
    this.invalidate();
    this.panel.flush();
  };
  connected = () => void this.recoverLivePreview();
  visibilityChanged = () => {
    if (document.visibilityState === "visible") {
      void this.recoverLivePreview();
    } else {
      this.disconnected();
    }
  };
  adoptLive(result) {
    this.panel.liveSession = mergeLiveSession(
      this.panel.liveSession,
      result.session,
    );
    if (this.panel.liveSession && result.call_outcomes) {
      this.panel.liveSession.outcomes = {
        ...this.panel.liveSession.outcomes,
        ...result.call_outcomes,
      };
    }
    this.panel.liveCanAdvance = result.can_advance;
    this.panel.schedulingPaused =
      this.panel.liveSession?.paused ?? this.panel.schedulingPaused;
    if (result.plan && result.program) {
      this.panel.livePlan = result.plan;
      this.panel.liveProgram = result.program;
      const session = result.session;
      this.panel.liveVisible =
        !!session && (this.panel.liveRunning || session.paused);
      if (session && this.panel.liveVisible) {
        this.panel.previewDate = session.date;
      }
    }
    this.panel.flush();
  }
  async recoverLivePreview() {
    if (!this.getEntryId() || !this.panel.isConnected) {
      return;
    }
    const epoch = this.panel.epoch,
      recovery = ++this.recoveryEpoch;
    this.panel.liveReady = false;
    this.panel.flush();
    try {
      const result = await this.panel.ws("live_preview/status");
      if (epoch !== this.panel.epoch || recovery !== this.recoveryEpoch) {
        return;
      }
      this.adoptLive(result);
      this.panel.liveReady = true;
    } catch (error) {
      if (epoch === this.panel.epoch && recovery === this.recoveryEpoch) {
        this.panel.fail(error);
      }
    } finally {
      if (epoch === this.panel.epoch && recovery === this.recoveryEpoch) {
        this.panel.flush();
      }
    }
  }
  async startLivePreview() {
    if (
      this.panel.liveBusy ||
      this.panel.liveRunning ||
      !this.panel.liveReady ||
      this.panel.busy
    ) {
      return;
    }
    const frozen = this.panel.liveVisible && this.panel.liveSession;
    const program = frozen ? this.panel.liveProgram : this.panel.previewProgram;
    const fingerprint = frozen
      ? this.panel.liveSession?.plan_fingerprint
      : this.panel.preview?.plan_fingerprint;
    if (!program || !fingerprint) {
      return;
    }
    const epoch = this.panel.epoch;
    this.panel.liveBusy = true;
    this.panel.error = "";
    this.panel.flush();
    try {
      const result = await this.panel.ws("live_preview/start", {
        date: this.panel.previewDate,
        expected_plan_fingerprint: fingerprint,
        request_id: crypto.randomUUID(),
      });
      if (epoch === this.panel.epoch) {
        this.adoptLive(result);
      }
    } catch (error) {
      if (epoch === this.panel.epoch) {
        this.panel.fail(error);
        await this.recoverLivePreview();
      }
    } finally {
      if (epoch === this.panel.epoch) {
        this.panel.liveBusy = false;
        this.panel.flush();
      }
    }
  }
  async nextLiveEvent() {
    const session = this.panel.liveSession;
    if (
      !session?.next_group ||
      session.state !== "ready" ||
      !this.panel.liveReady ||
      !this.panel.liveCanAdvance ||
      this.panel.liveBusy ||
      this.panel.liveStopping
    ) {
      return;
    }
    const epoch = this.panel.epoch;
    this.panel.liveBusy = true;
    this.panel.error = "";
    this.panel.flush();
    try {
      const result = await this.panel.ws("live_preview/next", {
        session_id: session.id,
        expected_group_id: session.next_group.id,
        request_id: crypto.randomUUID(),
      });
      if (
        epoch === this.panel.epoch &&
        this.panel.liveSession?.id === session.id
      ) {
        this.adoptLive(result);
      }
    } catch (error) {
      if (epoch === this.panel.epoch) {
        this.panel.fail(error);
        await this.recoverLivePreview();
      }
    } finally {
      if (epoch === this.panel.epoch) {
        this.panel.liveBusy = false;
        this.panel.flush();
      }
    }
  }
  async stopLivePreview() {
    const session = this.panel.liveSession;
    if (!session || !this.panel.liveRunning || this.panel.liveStopping) {
      return;
    }
    const epoch = this.panel.epoch;
    this.panel.liveStopping = true;
    this.panel.flush();
    try {
      const result = await this.panel.ws("live_preview/stop", {
        session_id: session.id,
      });
      if (
        epoch === this.panel.epoch &&
        this.panel.liveSession?.id === session.id
      ) {
        this.adoptLive(result);
      }
    } catch (error) {
      if (epoch === this.panel.epoch) {
        this.panel.fail(error);
        await this.recoverLivePreview();
      }
    } finally {
      if (epoch === this.panel.epoch) {
        this.panel.liveStopping = false;
        this.panel.flush();
      }
    }
  }
  resumeScheduling() {
    return this.panel.run(async (epoch) => {
      await this.panel._hass.callWS({
        type: "call_service",
        domain: "occupied",
        service: "resume",
        service_data: { config_entry_id: this.getEntryId() },
      });
      if (epoch === this.panel.epoch) {
        await this.recoverLivePreview();
      }
    });
  }
  refreshPreviewSchedule() {
    if (this.panel.liveRunning || this.panel.liveBusy) {
      return;
    }
    this.panel.liveVisible = false;
    return this.loadPreview();
  }
};

// custom_components/occupied/frontend/src/lib/services/subscription.ts
var PanelSubscription = class {
  constructor(isConnected, onError) {
    this.isConnected = isConnected;
    this.onError = onError;
  }
  isConnected;
  onError;
  epoch = 0;
  pending = false;
  unsubscribe = null;
  get active() {
    return this.pending || this.unsubscribe !== null;
  }
  dispose() {
    this.epoch++;
    void this.unsubscribe?.().catch(() => {});
    this.unsubscribe = null;
    this.pending = false;
  }
  async subscribe(connection, message, onValue, onSubscribed) {
    if (this.active || !this.isConnected()) {
      return;
    }
    this.pending = true;
    const epoch = this.epoch;
    const isCurrent = () => epoch === this.epoch && this.isConnected();
    try {
      const unsubscribe = await connection.subscribeMessage((value) => {
        if (isCurrent()) {
          onValue(value);
        }
      }, message);
      if (isCurrent()) {
        this.unsubscribe = unsubscribe;
        await onSubscribed?.();
      } else {
        void unsubscribe().catch(() => {});
      }
    } catch (error) {
      if (epoch === this.epoch) {
        this.onError(error);
      }
    } finally {
      if (epoch === this.epoch) {
        this.pending = false;
      }
    }
  }
};

// custom_components/occupied/frontend/src/lib/services/panel-recovery.ts
function entityAvailability(states, programs) {
  const entities = /* @__PURE__ */ new Set();
  for (const program of programs) {
    for (const step of Object.values(program?.steps || {})) {
      for (const entity of actionTargets(step)) {
        entities.add(entity);
      }
    }
    for (const event2 of Object.values(program?.random || {})) {
      for (const entity of [
        ...actionTargets(event2.on),
        ...actionTargets(event2.off),
      ]) {
        entities.add(entity);
      }
    }
  }
  return JSON.stringify(
    [...entities].sort().map((entity) => {
      const state2 = states?.[entity]?.state;
      const availability = state2 === void 0 ? "missing" : "available";
      return [
        entity,
        state2 === "unknown" || state2 === "unavailable"
          ? state2
          : availability,
      ];
    }),
  );
}
var PanelRecovery = class {
  constructor(refresh, reconnect2, disconnect = () => {}) {
    this.refresh = refresh;
    this.reconnect = reconnect2;
    this.disconnect = disconnect;
  }
  refresh;
  reconnect;
  disconnect;
  connection;
  timer;
  generation = 0;
  pending = false;
  running = false;
  offline = false;
  delay = 1e3;
  availability;
  connect(connection) {
    if (this.connection === connection) {
      return;
    }
    this.dispose();
    this.connection = connection;
    connection.addEventListener?.("ready", this.ready);
    connection.addEventListener?.("disconnected", this.disconnected);
  }
  dispose() {
    this.connection?.removeEventListener?.("ready", this.ready);
    this.connection?.removeEventListener?.("disconnected", this.disconnected);
    this.connection = void 0;
    this.reset();
  }
  reset() {
    this.generation++;
    clearTimeout(this.timer);
    this.timer = void 0;
    this.pending = this.running = this.offline = false;
    this.delay = 1e3;
    this.availability = void 0;
  }
  observe(states, programs) {
    if (!states) {
      return;
    }
    const availability = entityAvailability(states, programs);
    if (this.availability !== void 0 && availability !== this.availability) {
      this.schedule();
    }
    this.availability = availability;
  }
  schedule(delay = 250) {
    if (!this.connection) {
      return;
    }
    this.pending = true;
    if (this.offline || this.running || this.timer !== void 0) {
      return;
    }
    this.timer = setTimeout(() => {
      this.timer = void 0;
      void this.run();
    }, delay);
  }
  disconnected = () => {
    this.reset();
    this.offline = true;
    this.disconnect();
  };
  ready = () => {
    this.reset();
    this.reconnect();
    this.schedule(0);
  };
  async run() {
    const generation = this.generation;
    this.pending = false;
    this.running = true;
    let success = false;
    try {
      success = await this.refresh();
    } catch {
    } finally {
      if (generation === this.generation) {
        this.running = false;
        if (success) {
          this.delay = 1e3;
          if (this.pending) {
            this.schedule();
          }
        } else {
          this.schedule(this.delay);
          this.delay = Math.min(this.delay * 2, 3e4);
        }
      }
    }
  }
};

// custom_components/occupied/frontend/src/occupied-panel.ts
function registerStyleProperties() {
  const id = "occupied-style-properties";
  if (document.getElementById(id)) {
    return;
  }
  const properties2 = app_default.match(/@property\s+[\w-]+\s*\{[^}]*\}/g);
  if (!properties2) {
    return;
  }
  const style = document.createElement("style");
  style.id = id;
  style.textContent = properties2.join("\n");
  document.head.append(style);
}
function isInstalledWarning(issue) {
  return (
    issue.severity === "warning" &&
    [
      "entity_unavailable",
      "service_missing",
      "service_unsupported_entities",
      "remote_activity_unknown",
    ].includes(issue.code || "")
  );
}
var OccupiedPanel = class extends HTMLElement {
  draft;
  saved;
  document;
  catalog = { entities: [], services: {} };
  revision = "";
  stale = false;
  dirty = false;
  // Draft edits bump version; validatedVersion records the last valid one.
  version = 0;
  validatedVersion = -1;
  issues = [];
  error = "";
  busy = false;
  // Incremented on reload/disconnect so late responses are discarded.
  epoch = 0;
  // View state
  tab = "steps";
  t = translator("en");
  stepEditor = null;
  randomEditor = null;
  get activeEditor() {
    return this.stepEditor || this.randomEditor;
  }
  get hasEditorChanges() {
    return this.stepEditor
      ? hasStepChanges(this.stepEditor)
      : this.hasRunConditionChanges ||
          (!!this.randomEditor && hasRandomChanges(this.randomEditor));
  }
  pendingStepExit = null;
  selectedStep = null;
  preview;
  previewProgram;
  previewDate = "";
  liveSession = null;
  livePlan;
  liveProgram;
  liveVisible = false;
  liveReady = false;
  liveBusy = false;
  liveStopping = false;
  liveCanAdvance = false;
  schedulingPaused = false;
  runtimeSnapshot = {};
  runtimeSubscriptionError = "";
  runConditionForm = null;
  runConditionOriginal = null;
  runConditionErrors = {};
  get hasRunConditionChanges() {
    return (
      JSON.stringify(this.runConditionForm) !==
      JSON.stringify(this.runConditionOriginal)
    );
  }
  openRunCondition() {
    if (!this.draft) {
      return;
    }
    this.runConditionForm = runConditionForm(this.draft.run_condition);
    this.runConditionOriginal = copy(this.runConditionForm);
    this.runConditionErrors = {};
    this.flush();
  }
  updateRunCondition() {
    if (this.runConditionForm) {
      this.runConditionForm = {
        ...this.runConditionForm,
        states: [...this.runConditionForm.states],
      };
    }
    this.version++;
    this.runConditionErrors = {};
    this.flush();
  }
  async saveRunCondition() {
    if (
      !this.draft ||
      !this.document ||
      !this.runConditionForm ||
      this.yamlDirty ||
      this.busy
    ) {
      return;
    }
    this.runConditionErrors = runConditionErrors(
      this.runConditionForm,
      this.draft,
    );
    if (Object.keys(this.runConditionErrors).length > 0) {
      this.flush();
      return;
    }
    const candidate = copy(this.draft);
    const config = runConditionValue(this.runConditionForm);
    if (config) {
      candidate.run_condition = config;
    } else {
      delete candidate.run_condition;
    }
    if (this.document.source === "file") {
      this.change([], candidate);
      this.openRunCondition();
      await this.exportYaml();
      return;
    }
    await this.save(candidate);
    if (
      this.dirty ||
      this.error ||
      this.issues.some((issue) => issue.severity === "error")
    ) {
      return;
    }
    this.openRunCondition();
    await this.exportYaml();
  }
  get liveRunning() {
    return liveRunning(this.liveSession);
  }
  yaml = "";
  yamlSaved = "";
  yamlRevision = "";
  get yamlDirty() {
    return this.yaml !== this.yamlSaved;
  }
  _hass;
  _loading = false;
  instances = [];
  get today() {
    return scheduleToday(
      this._hass?.config?.time_zone || this.document?.timezone,
    );
  }
  selectedEntry = null;
  _instancesReady = false;
  _instancesFailed = false;
  _instancesRequest;
  _instancesEpoch = 0;
  _panel;
  _loadedEntry = null;
  _failedEntry = null;
  updates = writable(0);
  updateRevision = 0;
  component;
  instanceSubscription = new PanelSubscription(
    () => this.isConnected,
    (error) => {
      this._instancesReady = false;
      this._instancesFailed = true;
      this.fail(error);
      this.recovery.schedule(1e3);
    },
  );
  runtimeSubscription = new PanelSubscription(
    () => this.isConnected,
    (error) => {
      this.runtimeSubscriptionError = this.t(errorMessage(error));
      this.recovery.schedule(1e3);
      this.previewController.invalidate();
      this.flush();
    },
  );
  previewController = new PreviewController(this, () => this._loadedEntry);
  startupComplete = false;
  startupGeneration = 0;
  startupSubscription = new PanelSubscription(
    () => this.isConnected,
    () => this.recovery.schedule(1e3),
  );
  get starting() {
    const state2 = this._hass?.config?.state;
    return !this.startupComplete && state2 !== void 0 && state2 !== "RUNNING";
  }
  async _waitForStartup() {
    if (!this.starting) {
      return false;
    }
    this.flush();
    const generation = this.startupGeneration;
    await this.startupSubscription.subscribe(
      this._hass.connection,
      { type: "subscribe_events", event_type: "homeassistant_started" },
      () => this._startupFinished(),
      async () => {
        const config = await this._hass.callWS({
          type: "get_config",
        });
        if (
          generation === this.startupGeneration &&
          config.state === "RUNNING"
        ) {
          this._startupFinished();
        }
      },
    );
    return this.starting;
  }
  _startupFinished() {
    this.startupComplete = true;
    this.startupSubscription.dispose();
    this.flush();
    this.recovery.schedule(0);
  }
  recovery = new PanelRecovery(
    () => this._refreshEnvironment(),
    () => this._reconnect(),
    () => this._reconnect(),
  );
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }
  set hass(value) {
    const localeChanged =
      this._hass?.locale?.language !== value?.locale?.language ||
      this._hass?.locale?.time_format !== value?.locale?.time_format;
    const changed = this._hass?.connection !== value?.connection;
    const languageChanged = this._hass?.language !== value?.language;
    this._hass = value;
    if (languageChanged) {
      this.t = translator(value?.language);
    }
    for (const selector of this.shadowRoot.querySelectorAll(
      "ha-selector,ha-generic-picker",
    )) {
      selector.hass = value;
    }
    if (localeChanged) {
      this.flush();
    }
    if (changed) {
      this._reconnect();
    }
    if (this.isConnected) {
      this.recovery.connect(value.connection);
      this.recovery.observe(value.states, [this.saved, this.draft]);
      if (changed && this.document) {
        this.recovery.schedule();
      }
    }
    void this._load();
  }
  set panel(value) {
    this._panel = value;
    void this._load();
  }
  set narrow(value) {
    const narrow = value;
    if (this.hasAttribute("narrow") === narrow) {
      return;
    }
    this.toggleAttribute("narrow", narrow);
    this.flush();
  }
  set route(_value) {
    void this._load();
  }
  get selectedInstance() {
    return this.instances.find(
      (item) => item.config_entry_id === this.selectedEntry,
    );
  }
  get entryLoaded() {
    return this._loadedEntry === this.selectedEntry;
  }
  connectedCallback() {
    if (this._hass?.connection) {
      this.recovery.connect(this._hass.connection);
    }
    if (!this.component) {
      registerStyleProperties();
      const style = document.createElement("style");
      style.textContent = app_default;
      this.shadowRoot.append(style);
      this.component = mount(App, {
        target: this.shadowRoot,
        props: { panel: this, updates: this.updates },
      });
      this.flush();
    }
    void this._load();
    window.addEventListener("beforeunload", this._beforeUnload);
    globalThis.addEventListener("location-changed", this._locationChanged);
    globalThis.addEventListener("popstate", this._locationChanged);
    document.addEventListener(
      "visibilitychange",
      this.previewController.visibilityChanged,
    );
  }
  disconnectedCallback() {
    this.recovery.dispose();
    this.startupSubscription.dispose();
    this.startupComplete = false;
    this.startupGeneration++;
    if (this.component) {
      void unmount(this.component);
      this.component = void 0;
    }
    this.shadowRoot.replaceChildren();
    this._invalidateRequests();
    this._loadedEntry = null;
    this._disposeSubscription();
    this._disposeInstances();
    this._instancesReady = false;
    window.removeEventListener("beforeunload", this._beforeUnload);
    globalThis.removeEventListener("location-changed", this._locationChanged);
    globalThis.removeEventListener("popstate", this._locationChanged);
    document.removeEventListener(
      "visibilitychange",
      this.previewController.visibilityChanged,
    );
  }
  _locationChanged = () => void this._load();
  _beforeUnload = (event2) => {
    if (!(this.dirty || this.yamlDirty || this.hasEditorChanges)) {
      return;
    }
    event2.preventDefault();
    event2.returnValue = "";
  };
  _reconnect() {
    this.startupSubscription.dispose();
    this.startupComplete = false;
    this.startupGeneration++;
    this._invalidateRequests();
    this._loadedEntry = null;
    this._disposeSubscription();
    this._disposeInstances();
    this._instancesReady = false;
  }
  async _refreshEnvironment() {
    if (!this.isConnected || !this._hass || !this._panel) {
      return true;
    }
    if (this.starting && (await this._waitForStartup())) {
      return false;
    }
    if (this.busy || this._loading) {
      return false;
    }
    this._failedEntry = null;
    this._instancesFailed = false;
    await this._load();
    if (!this._instancesReady) {
      return false;
    }
    if (!this.selectedEntry) {
      return true;
    }
    if (!this._loadedEntry || !this.draft || !this.document) {
      return false;
    }
    const epoch = this.epoch;
    const version = this.version;
    const revision = this.revision;
    const issues = this.issues;
    try {
      await this._subscribeInstances();
      await this._subscribe();
      const [doc, catalog, validation] = await Promise.all([
        this.ws("program"),
        this.ws("catalog"),
        this.ws("editor_validate", { program: copy(this.draft) }),
      ]);
      if (epoch !== this.epoch) {
        return true;
      }
      if (
        version !== this.version ||
        revision !== this.revision ||
        this.busy ||
        issues !== this.issues
      ) {
        return false;
      }
      this.document = doc;
      this.saved = doc.program;
      this.catalog = catalog;
      this.stale = doc.revision !== this.revision;
      this.issues = [
        ...this.issues.filter((issue) => !isInstalledWarning(issue)),
        ...(validation.issues || []).filter((issue) =>
          isInstalledWarning(issue),
        ),
      ];
      this.flush();
      if (
        this.stale &&
        !this.dirty &&
        !this.yamlDirty &&
        !this.activeEditor &&
        !this.hasRunConditionChanges
      ) {
        await this.reloadSaved();
      }
      return this.instanceSubscription.active && !this.runtimeSubscriptionError;
    } catch {
      return epoch !== this.epoch;
    }
  }
  _disposeInstances() {
    this._instancesEpoch++;
    this._instancesRequest = void 0;
    this._instancesFailed = false;
    this._failedEntry = null;
    this.instanceSubscription.dispose();
  }
  _subscribeInstances() {
    return this.instanceSubscription.subscribe(
      this._hass.connection,
      { type: "occupied/instances_subscribe" },
      (instances) => {
        const wasLoaded = this.selectedInstance?.loaded;
        this.instances = instances;
        if (!wasLoaded && this.selectedInstance?.loaded) {
          this._failedEntry = null;
        }
        this.flush();
        if (!this.selectedInstance?.loaded && this._loadedEntry) {
          this._invalidateRequests();
          this._loadedEntry = null;
          this._disposeSubscription();
        }
        void this._load();
      },
    );
  }
  _writeSelection(entry, replace = false) {
    const url = new URL(location.href);
    url.searchParams.set("config_entry", entry);
    history[replace ? "replaceState" : "pushState"](null, "", url);
    globalThis.dispatchEvent(new Event("location-changed"));
  }
  _canSwitchInstance() {
    return (
      !(this.dirty || this.yamlDirty || this.hasEditorChanges) ||
      globalThis.confirm(this.t("instance_switch_confirm"))
    );
  }
  _invalidateRequests() {
    this.epoch++;
    this._loading = this.busy = this.liveBusy = this.liveStopping = false;
  }
  _resetInstance(entry) {
    if (this.selectedEntry) {
      this.recovery.reset();
    }
    this._invalidateRequests();
    this._disposeSubscription();
    this._loadedEntry = null;
    this._failedEntry = null;
    this.selectedEntry = entry;
    Object.assign(this, {
      draft: void 0,
      saved: void 0,
      document: void 0,
      catalog: { entities: [], services: {} },
      revision: "",
      stale: false,
      dirty: false,
      version: 0,
      validatedVersion: -1,
      issues: [],
      error: "",
      tab: "steps",
      stepEditor: null,
      randomEditor: null,
      pendingStepExit: null,
      selectedStep: null,
      preview: void 0,
      previewProgram: void 0,
      previewDate: "",
      liveSession: null,
      livePlan: void 0,
      liveProgram: void 0,
      liveVisible: false,
      liveReady: false,
      liveCanAdvance: false,
      schedulingPaused: false,
      runtimeSnapshot: {},
      runtimeSubscriptionError: "",
      runConditionForm: null,
      runConditionOriginal: null,
      runConditionErrors: {},
      yaml: "",
      yamlSaved: "",
      yamlRevision: "",
    });
    this.renderView();
  }
  ws(type, data = {}) {
    return this._hass.callWS({
      type: `occupied/${type}`,
      config_entry_id: this._loadedEntry,
      ...data,
    });
  }
  _disposeSubscription() {
    this.previewController.disconnect();
    this.runtimeSubscription.dispose();
  }
  async _subscribe() {
    if (
      !this.isConnected ||
      !this._loadedEntry ||
      !this._hass?.connection ||
      this.runtimeSubscription.active
    ) {
      return;
    }
    this.runtimeSubscriptionError = "";
    this.previewController.disconnect();
    this.previewController.connect(this._hass.connection);
    await this.runtimeSubscription.subscribe(
      this._hass.connection,
      { type: "occupied/subscribe", config_entry_id: this._loadedEntry },
      (snapshot2) => this._onSnapshot(snapshot2),
      () => this.recoverLivePreview(),
    );
    this.flush();
  }
  _onSnapshot(snapshot2) {
    this.runtimeSnapshot = snapshot2;
    if (snapshot2.loaded === false) {
      this.previewController.invalidate();
    }
    this.schedulingPaused = snapshot2.paused ?? this.schedulingPaused;
    if (snapshot2.live_preview !== void 0) {
      const changedSession =
        this.liveSession?.id !== snapshot2.live_preview?.id;
      this.liveSession = mergeLiveSession(
        this.liveSession,
        snapshot2.live_preview,
      );
      if (changedSession) {
        this.liveReady = false;
        void this.recoverLivePreview();
      }
    }
    if (snapshot2.configuration_source && this.document) {
      this.document.configuration_source = snapshot2.configuration_source;
      this.document.source = snapshot2.configuration_source.mode;
    }
    this.stale = !!(
      snapshot2.source_revision &&
      this.revision &&
      snapshot2.source_revision !== this.revision
    );
    this.flush();
    if (
      this.stale &&
      !this.dirty &&
      !this.busy &&
      !this.activeEditor &&
      !this.hasRunConditionChanges
    ) {
      void this.reloadSaved();
    }
  }
  async _loadInstances() {
    if (this._instancesReady) {
      return true;
    }
    if (this._instancesFailed) {
      return false;
    }
    if (!this._instancesRequest) {
      const epoch = this._instancesEpoch;
      this._instancesRequest = (async () => {
        try {
          const instances = await this._hass.callWS({
            type: "occupied/instances",
          });
          if (epoch !== this._instancesEpoch || !this.isConnected) {
            return false;
          }
          this.instances = instances;
          this._instancesReady = true;
          this.error = "";
          void this._subscribeInstances();
          return true;
        } catch (error) {
          if (epoch === this._instancesEpoch) {
            this._instancesFailed = true;
            this.fail(error);
            this.recovery.schedule(1e3);
          }
          return false;
        }
      })();
    }
    const request = this._instancesRequest;
    try {
      return await request;
    } finally {
      if (this._instancesRequest === request) {
        this._instancesRequest = void 0;
      }
    }
  }
  async _load() {
    if (!this.isConnected || !this._hass || !this._panel) {
      return;
    }
    if (this.starting && (await this._waitForStartup())) {
      return;
    }
    if (!this._instancesReady && !(await this._loadInstances())) {
      return;
    }
    const entry =
      new URLSearchParams(location.search).get("config_entry") ||
      this._panel.config?.config_entry_id ||
      this.selectedEntry ||
      this.instances.find((item) => item.loaded)?.config_entry_id ||
      this.instances[0]?.config_entry_id;
    if (!entry) {
      this.flush();
      return;
    }
    if (entry !== this.selectedEntry) {
      if (this.busy || !this._canSwitchInstance()) {
        if (this.selectedEntry) {
          this._writeSelection(this.selectedEntry, true);
        }
        return;
      }
      this._resetInstance(entry);
    }
    if (
      !this.selectedInstance?.loaded ||
      this._loading ||
      this._failedEntry === entry ||
      this._loadedEntry === entry
    ) {
      if (
        this._loadedEntry === entry &&
        !this._loading &&
        !this.runtimeSubscriptionError
      ) {
        void this._subscribe();
      }
      return;
    }
    this._loading = true;
    this.flush();
    this._disposeSubscription();
    const epoch = ++this.epoch;
    this._loadedEntry = entry;
    try {
      const [doc, catalog] = await Promise.all([
        this.ws("program"),
        this.ws("catalog"),
        loadHaControls(),
      ]);
      if (epoch !== this.epoch) {
        return;
      }
      if (
        this.draft &&
        (doc.revision === this.revision ||
          this.dirty ||
          this.yamlDirty ||
          this.activeEditor ||
          this.hasRunConditionChanges)
      ) {
        this.document = doc;
        this.saved = doc.program;
        this.stale = doc.revision !== this.revision;
      } else {
        this.adopt(doc);
        this.resetDraft();
      }
      this.catalog = catalog;
      this.recovery.observe(this._hass.states, [this.saved, this.draft]);
      this._failedEntry = null;
      this.error = "";
      this.renderView();
      void this._subscribe();
    } catch (error) {
      if (epoch === this.epoch) {
        this._loadedEntry = null;
        this._failedEntry = entry;
        this.fail(error);
        this.recovery.schedule(1e3);
      }
    } finally {
      if (epoch === this.epoch) {
        this._loading = false;
        this.flush();
      }
    }
  }
  flush() {
    if (this.component) {
      flushSync(() => this.updates.set(++this.updateRevision));
    }
  }
  renderView() {
    if (this.tab === "preview") {
      void this.previewController.loadPreview();
    }
    this.flush();
  }
  navigate(tab) {
    if (this.activeEditor) {
      this.requestStepExit(() => {
        this.navigate(tab);
      });
      return;
    }
    if (this.tab === tab) {
      return;
    }
    if (this.yamlDirty || this.hasRunConditionChanges) {
      if (!globalThis.confirm(this.t("view_switch_confirm"))) {
        return;
      }
      this.yaml = this.yamlSaved;
      this.runConditionForm = null;
      this.runConditionOriginal = null;
      this.runConditionErrors = {};
      this.error = "";
      this.issues = [];
    }
    this.tab = tab;
    if (tab === "preview") {
      void this.recoverLivePreview();
    }
    this.renderView();
  }
  requestStepExit(action2) {
    const editor = this.activeEditor;
    if (!editor) {
      action2();
      return;
    }
    if (this.hasEditorChanges) {
      this.pendingStepExit = action2;
      this.flush();
      return;
    }
    this.finishStepExit(action2);
  }
  cancelStepExit() {
    this.pendingStepExit = null;
    this.flush();
  }
  confirmStepExit() {
    const action2 = this.pendingStepExit;
    if (action2) {
      this.finishStepExit(action2);
    }
  }
  finishStepExit(action2) {
    this.pendingStepExit = null;
    this.stepEditor = null;
    this.randomEditor = null;
    this.selectedStep = null;
    this.error = "";
    this.issues = [];
    this.version++;
    action2();
    this.renderView();
  }
  retry() {
    this._failedEntry = null;
    this._instancesFailed = false;
    this._instancesReady = false;
    if (this._loadedEntry && this.selectedInstance?.loaded) {
      void this._subscribe();
    }
    void this._load();
  }
  get recovering() {
    const recoveryYaml = this.document?.recovery_yaml;
    return recoveryYaml !== null && recoveryYaml !== void 0;
  }
  notices() {
    const t = this.t;
    const programNotice = this.stale ? t("draft_revision_conflict_hint") : "";
    return [
      programNotice,
      this.runtimeSubscriptionError
        ? t("runtime_subscription_failed_hint")
        : "",
      this.recovering ? t("stored_program_invalid_hint") : "",
      this.document?.source === "file" &&
      this.document.configuration_source?.status === "error"
        ? t("managed_file_error")
        : "",
    ]
      .filter(Boolean)
      .join(" \xB7 ");
  }
  adopt(doc) {
    this.preview = void 0;
    this.previewProgram = void 0;
    this.document = doc;
    this.saved = doc.program;
    this.revision = doc.revision;
    this.yamlRevision ||= doc.revision;
    this.stale = false;
  }
  resetDraft() {
    this.draft = copy(this.saved);
    this.runConditionForm = null;
    this.runConditionOriginal = null;
    this.runConditionErrors = {};
    this.dirty = false;
    this.version++;
    this.validatedVersion = -1;
    this.issues = [];
  }
  discardEdits(render = true) {
    this.resetDraft();
    this.yaml = this.yamlSaved;
    this.error = "";
    if (render) {
      this.renderView();
    }
  }
  discardYaml() {
    this.yaml = this.yamlSaved;
    this.error = "";
    this.issues = [];
    this.flush();
  }
  change(path, value, rerender = false) {
    if (this.recovering) {
      return;
    }
    if (path.length === 0) {
      this.draft = value;
    } else {
      set(required(this.draft), path, value);
    }
    this.edited(rerender);
  }
  edited(rerender = false) {
    this.version++;
    this.dirty = true;
    this.validatedVersion = -1;
    if (rerender) {
      this.renderView();
    } else {
      this.flush();
    }
  }
  fail(cause) {
    this.error = this.t(errorMessage(cause));
    this.flush();
  }
  attempt(action2) {
    try {
      action2();
    } catch (error) {
      this.fail(error);
    }
  }
  async run(action2) {
    if (this.busy) {
      return;
    }
    this.busy = true;
    this.error = "";
    this.flush();
    const epoch = this.epoch;
    try {
      return await action2(epoch);
    } catch (error) {
      if (epoch === this.epoch) {
        if (isRevisionConflict(error)) {
          this.stale = true;
        }
        this.fail(error);
      }
    } finally {
      if (epoch === this.epoch) {
        this.busy = false;
        this.flush();
      }
    }
  }
  showIssues(result) {
    this.issues = result.issues || [];
    this.flush();
    if (result.valid === false && this.issues.length === 0) {
      this.fail(this.t("preview_infeasible_error"));
    }
  }
  visibleIssues() {
    if (this.starting) {
      return [];
    }
    const issues = /* @__PURE__ */ new Map();
    for (const issue of [
      ...(this.document?.warnings || []),
      ...this.issues.filter(
        (issue2) => this.yamlDirty || issue2.code !== "off_entity_conflict",
      ),
      ...this.offEntityConflicts(),
    ]) {
      const key2 = JSON.stringify([
        issue.severity,
        issue.code,
        issue.model_path || issue.path || "$",
        issue.message,
      ]);
      issues.set(key2, issue);
    }
    return [...issues.values()];
  }
  offEntityConflicts() {
    if (!this.draft) {
      return [];
    }
    const program = copy(this.draft);
    if (this.runConditionForm) {
      program.run_condition = runConditionValue(this.runConditionForm);
    }
    if (this.stepEditor) {
      (program.steps ||= {})[this.stepEditor.id] = {
        timing: {},
        ...actionFormTargets(this.stepEditor.form),
      };
    }
    if (this.randomEditor) {
      const { form, id } = this.randomEditor;
      (program.random ||= {})[id] = {
        start: {},
        end: {},
        on: actionFormTargets(form.on),
        off: actionFormTargets(
          form.sameEntities
            ? { ...form.off, entities: form.on.entities }
            : form.off,
        ),
      };
    }
    return offEntityConflictIssues(program, this.t);
  }
  focusIssue(issue) {
    const editor = this.activeEditor;
    if (!editor) {
      return;
    }
    const path = issue.model_path || [],
      prefix = editor.candidatePath || [];
    if (prefix.length === 0 || prefix.some((key2, i) => path[i] !== key2)) {
      this.fail(this.t("step_edit_in_progress_hint"));
      return;
    }
    const field = this.randomEditor
      ? randomEditorField(path.slice(prefix.length), this.randomEditor.form)
      : editorField(path.slice(prefix.length), required(this.stepEditor).form);
    editor.errors[field] = issue.message;
    this.renderView();
    this.shadowRoot
      .querySelector(`[data-builder-field="${CSS.escape(field)}"]`)
      ?.focus();
  }
  validate() {
    const version = this.version,
      draft = copy(this.draft);
    return this.run(async (epoch) => {
      const result = await this.ws("editor_validate", { program: draft });
      if (epoch !== this.epoch || version !== this.version) {
        return;
      }
      this.showIssues(result);
      if (result.valid) {
        this.validatedVersion = version;
      }
    });
  }
  save(candidate) {
    if (this.document?.source === "file" || this.stale || this.recovering) {
      return;
    }
    const version = this.version,
      draft = copy(candidate || this.draft),
      expected = this.revision,
      editor = this.activeEditor,
      editorKind = this.randomEditor ? "random" : "step",
      submittedForm = editor ? copy(editor.form) : null;
    return this.run(async (epoch) => {
      const validation = await this.ws("editor_validate", { program: draft });
      if (epoch !== this.epoch) {
        return;
      }
      if (version !== this.version) {
        this.fail(this.t("save_newer_edits_hint"));
        return;
      }
      this.showIssues(validation);
      if (!validation.valid) {
        if (editor && this.issues.length > 0) {
          this.focusIssue(
            this.issues.find((i) => i.severity !== "warning") || this.issues[0],
          );
        }
        return;
      }
      this.validatedVersion = version;
      const result = await this.ws("save", {
        program: draft,
        expected_revision: expected,
      });
      if (epoch !== this.epoch) {
        return;
      }
      if (!result.valid) {
        return this.showIssues(result);
      }
      this.adopt({ ...this.document, ...result, needs_apply: false });
      if (editor && this.activeEditor === editor) {
        this.draft = copy(result.program);
        this.dirty = false;
        if (this.stepEditor) {
          this.selectedStep = editor.id;
        }
        editor.existing = true;
        if (this.randomEditor) {
          this.randomEditor.original = submittedForm;
        } else {
          required(this.stepEditor).original = submittedForm;
        }
        if (version !== this.version) {
          this.fail(this.t("saved_newer_edits_hint"));
          return;
        }
        this.stepEditor = null;
        this.randomEditor = null;
      }
      if (version === this.version) {
        this.draft = copy(result.program);
        this.dirty = false;
        this.renderView();
        if (editor) {
          this.shadowRoot
            .getElementById(`${editorKind}-card-${editor.id}`)
            ?.focus({ preventScroll: true });
        }
        return true;
      }
      this.dirty = true;
    });
  }
  async reloadSaved(discard = false) {
    if (
      this.busy ||
      ((this.dirty ||
        this.yamlDirty ||
        this.activeEditor ||
        this.hasRunConditionChanges) &&
        !discard)
    ) {
      return;
    }
    const version = this.version;
    const epoch = this.epoch;
    let reloaded = false;
    await this.run(async (epoch2) => {
      const doc = await this.ws("program");
      if (epoch2 !== this.epoch || version !== this.version) {
        return;
      }
      this.adopt(doc);
      this.resetDraft();
      this.stepEditor = null;
      this.randomEditor = null;
      reloaded = true;
    });
    if (!(reloaded && epoch === this.epoch)) {
      return;
    }
    if (!this.yamlDirty) {
      await this.exportYaml();
    }
    if (epoch === this.epoch) {
      this.renderView();
    }
  }
  movePreviewDay(days2) {
    return this.previewController.movePreviewDay(days2);
  }
  selectPreviewDate(date) {
    return this.previewController.selectPreviewDate(date);
  }
  recoverLivePreview() {
    return this.previewController.recoverLivePreview();
  }
  startLivePreview() {
    return this.previewController.startLivePreview();
  }
  nextLiveEvent() {
    return this.previewController.nextLiveEvent();
  }
  stopLivePreview() {
    return this.previewController.stopLivePreview();
  }
  resumeScheduling() {
    return this.previewController.resumeScheduling();
  }
  refreshPreviewSchedule() {
    return this.previewController.refreshPreviewSchedule();
  }
  discardRecovery() {
    const document2 = this.document;
    if (
      !document2 ||
      !this.recovering ||
      this.stale ||
      this.busy ||
      !globalThis.confirm(this.t("discard_preserved_program_confirm"))
    ) {
      return;
    }
    const yaml = this.yaml;
    const program = copy(document2.program);
    const expected = this.revision;
    return this.run(async (epoch) => {
      const result = await this.ws("save", {
        program,
        expected_revision: expected,
        discard_recovery: true,
      });
      if (epoch !== this.epoch) {
        return;
      }
      if (!result.valid) {
        return this.showIssues(result);
      }
      const hasNewerYaml = this.yaml !== yaml;
      const newerYaml = hasNewerYaml ? this.yaml : "";
      this.adopt({ ...this.document, ...result, needs_apply: false });
      this.resetDraft();
      this.yamlSaved = "";
      this.yaml = newerYaml;
      this.yamlRevision = result.revision;
      this.tab = hasNewerYaml ? "settings" : "steps";
      this.renderView();
    });
  }
  saveYaml() {
    if (this.document?.source === "file" || this.stale || !this.yamlDirty) {
      return;
    }
    const yaml = this.yaml,
      version = this.version,
      expected = this.yamlRevision;
    return this.run(async (epoch) => {
      const result = await this.ws("save", {
        program: yaml,
        expected_revision: expected,
      });
      if (epoch !== this.epoch) {
        return;
      }
      if (!result.valid) {
        return this.showIssues(result);
      }
      this.adopt({ ...this.document, ...result, needs_apply: false });
      this.yamlSaved = yaml;
      this.yamlRevision = result.revision;
      this.issues = [];
      if (version === this.version) {
        this.draft = copy(result.program);
        this.dirty = false;
        this.version++;
        this.validatedVersion = this.version;
        this.openRunCondition();
      }
      this.flush();
    });
  }
  exportYaml() {
    if (this.yamlDirty || this.busy) {
      return;
    }
    const current = this.document;
    const recoveryYaml = current?.recovery_yaml;
    if (current && recoveryYaml !== null && recoveryYaml !== void 0) {
      this.yaml = this.yamlSaved = recoveryYaml;
      this.yamlRevision = current.revision;
      this.flush();
      return;
    }
    const yaml = this.yaml,
      revision = this.revision,
      version = this.version;
    return this.run(async (epoch) => {
      const result = await this.ws("export", { program: copy(this.draft) });
      if (epoch !== this.epoch) {
        return;
      }
      this.showIssues(result);
      if (
        !result.valid ||
        this.yaml !== yaml ||
        this.revision !== revision ||
        this.version !== version
      ) {
        return;
      }
      this.yaml = result.yaml;
      this.yamlSaved = result.yaml;
      this.yamlRevision = revision;
    });
  }
};
function isRevisionConflict(cause) {
  return (
    isObject(cause) &&
    cause !== null &&
    "code" in cause &&
    cause.code === "revision_conflict"
  );
}
function editorField(tail, form) {
  if (
    form.kind === "custom" &&
    ["actions", "action", "entities", "data"].includes(String(tail[0]))
  ) {
    return "customYaml";
  }
  const has = (key2) => tail.includes(key2),
    head2 = tail[0];
  if (["name", "days", "entities", "data"].includes(String(head2))) {
    return String(head2);
  }
  if (head2 === "action") {
    return form.kind === "service" ? "service" : "kind";
  }
  if (head2 === "timing") {
    for (const [field, key2] of [
      ["latest_at", "latestAt"],
      ["only_before", "onlyBefore"],
    ]) {
      if (has(field)) {
        let boundaryField = "anchor";
        if (has("absolute_time")) {
          boundaryField = "start";
        } else if (has("start_offset")) {
          boundaryField = "startOffset";
        }
        return `${key2}.${boundaryField}`;
      }
    }
    if (has("absolute_time")) {
      return has("end") ? "end" : "start";
    }
    if (has("start_offset")) {
      return "startOffset";
    }
    return has("end_offset") ? "endOffset" : "anchor";
  }
  return "name";
}
function randomEditorField(tail, form) {
  const head2 = tail[0];
  if (head2 === "start" || head2 === "end") {
    if (tail[1] === "duration") {
      return `${head2}.${tail[2] === "max" ? "maxDuration" : "minDuration"}`;
    }
    if (tail.length === 1) {
      let field = "anchor";
      if (form[head2].mode === "absolute") {
        field = "start";
      } else if (form[head2].mode === "duration") {
        field = "minDuration";
      }
      return `${head2}.${field}`;
    }
    return `${head2}.${editorField(["timing", ...tail.slice(1)], form.on)}`;
  }
  if (head2 === "on" || head2 === "off") {
    return `${head2}.${editorField(tail.slice(1), form[head2])}`;
  }
  if (head2 === "count") {
    return tail[1] === "max" ? "maxCount" : "minCount";
  }
  return (
    lookup(
      {
        min_duration: "minDuration",
        max_duration: "maxDuration",
        days: "days",
      },
      String(head2),
    ) || "name"
  );
}
if (!customElements.get("occupied-panel")) {
  customElements.define("occupied-panel", OccupiedPanel);
}
export { OccupiedPanel, hasProgram };
