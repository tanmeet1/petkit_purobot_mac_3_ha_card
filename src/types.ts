export interface LovelaceCardConfig {
  type: string;
  [key: string]: unknown;
}

export interface CardConfig extends LovelaceCardConfig {
  type: "custom:purobot-max-3-card";
  device_id: string;
  title?: string;
}

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown> & {
    friendly_name?: string;
    unit_of_measurement?: string;
    icon?: string;
    options?: string[];
    min?: number;
    max?: number;
    step?: number;
  };
}

export interface EntityRegistryEntry {
  entity_id: string;
  device_id?: string | null;
  unique_id?: string;
  translation_key?: string | null;
  platform?: string;
  entity_category?: string | null;
  disabled_by?: string | null;
  hidden_by?: string | null;
  name?: string | null;
  original_name?: string | null;
}

export interface DeviceRegistryEntry {
  id: string;
  name?: string | null;
  name_by_user?: string | null;
  model?: string | null;
  manufacturer?: string | null;
  area_id?: string | null;
  identifiers?: [string, string][];
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  entities: Record<string, EntityRegistryEntry>;
  devices: Record<string, DeviceRegistryEntry>;
  localize: (key: string, ...args: unknown[]) => string;
  language: string;
  callService: (
    domain: string,
    service: string,
    serviceData?: Record<string, unknown>,
  ) => Promise<unknown>;
  formatEntityState?: (stateObj: HassEntity, state?: string) => string;
}

export type EntityRole =
  | "state"
  | "error"
  | "power"
  | "rssi"
  | "litter_level"
  | "litter"
  | "litter_weight"
  | "wastebin"
  | "wastebin_presence"
  | "bag_state"
  | "package_used"
  | "total_package"
  | "n50"
  | "n60"
  | "purification"
  | "sand_tray"
  | "last_pack"
  | "last_bag"
  | "toilet_occupied"
  | "frequent_use"
  | "litter_tray"
  | "low_power"
  | "n60_module"
  | "weight_error"
  | "deodorizing"
  | "last_event"
  | "last_used_by"
  | "times_used"
  | "average_use"
  | "total_use"
  | "clean"
  | "dump"
  | "level"
  | "deodorize"
  | "resume"
  | "reset_cycle"
  | "start_maintenance"
  | "exit_maintenance"
  | "reset_n50"
  | "reset_n60"
  | "pause_cleaning"
  | "pause_dumping"
  | "pause_exit_maintenance"
  | "resume_dumping"
  | "resume_exit_maintenance"
  | "auto_clean"
  | "avoid_repeat"
  | "periodic_cleaning"
  | "auto_deodor"
  | "periodic_deodorizing"
  | "deep_deodor"
  | "cleaning_delay"
  | "cleaning_interval"
  | "continuous_rotation"
  | "deep_cleaning"
  | "enhanced_adsorption"
  | "light_weight"
  | "child_lock"
  | "display"
  | "do_not_disturb"
  | "kitten_mode"
  | "litter_type"
  | "waste_covering"
  | "light_assist"
  | "camera_light"
  | "toilet_light"
  | "privacy_mode"
  | "privacy_camera_off"
  | "privacy_camera_inward"
  | "privacy_mic_off"
  | "camera"
  | "microphone"
  | "night_vision"
  | "video_timestamp"
  | "pet_tracking"
  | "system_sound"
  | "lack_liquid_notify"
  | "pet_visit_notify"
  | "litter_full_notify"
  | "pet_in_notify"
  | "work_notify"
  | "n50_notify"
  | "n60_notify"
  | "sand_notify"
  | "work_log_notify"
  | "toileting_notify"
  | "ai_ph"
  | "ai_yowling"
  | "soft_stool"
  | "soft_stool_stop"
  | "camera_feed"
  | "ptz_left"
  | "ptz_right"
  | "ptz_stop"
  | "ptz_flip";

export type RoleMap = Partial<Record<EntityRole, string>>;

declare global {
  interface Window {
    customCards: Array<{
      type: string;
      name: string;
      description: string;
      preview?: boolean;
      documentationURL?: string;
    }>;
  }

  interface HTMLElementTagNameMap {
    "purobot-max-3-card": HTMLElement;
    "purobot-max-3-card-editor": HTMLElement;
    "hui-error-card": HTMLElement;
    "ha-card": HTMLElement;
    "ha-icon": HTMLElement;
  }
}
