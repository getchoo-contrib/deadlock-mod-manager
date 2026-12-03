import { useTranslation } from "react-i18next";
import { useThemeOverride } from "@/components/providers/theme-overrides";
import { SettingToggleRow } from "@/components/settings/setting-row";
import { useIngestToolToggle } from "@/hooks/use-ingest-tool-toggle";
import { usePersistedStore } from "@/lib/store";

export const IngestToolToggle = () => {
  const { t } = useTranslation();
  const ingestToolEnabled = usePersistedStore(
    (state) => state.ingestToolEnabled,
  );
  const SettingsIngestExtra = useThemeOverride("settingsIngestExtra");
  const toggleMutation = useIngestToolToggle();

  return (
    <SettingToggleRow
      checked={ingestToolEnabled}
      description={t("settings.ingestTool.description")}
      disabled={toggleMutation.isPending}
      extra={SettingsIngestExtra ? <SettingsIngestExtra /> : null}
      id='toggle-setting-ingest-tool'
      onCheckedChange={(enabled) => toggleMutation.mutate(enabled)}
      title={t("settings.ingestTool.title")}
    />
  );
};
