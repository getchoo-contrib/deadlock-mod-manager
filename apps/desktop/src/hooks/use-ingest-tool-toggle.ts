import { toast } from "@deadlock-mods/ui/components/sonner";
import { useMutation } from "@tanstack/react-query";
import { invoke } from "@tauri-apps/api/core";
import { useTranslation } from "react-i18next";
import logger from "@/lib/logger";
import { usePersistedStore } from "@/lib/store";

export const useIngestToolToggle = () => {
  const { t } = useTranslation();
  const setIngestToolEnabled = usePersistedStore(
    (state) => state.setIngestToolEnabled,
  );

  return useMutation({
    mutationFn: (enabled: boolean) =>
      invoke<void>(enabled ? "start_cache_watcher" : "stop_cache_watcher"),
    meta: { skipGlobalErrorHandler: true },
    onSuccess: (_, enabled) => setIngestToolEnabled(enabled),
    onError: (error, enabled) => {
      logger
        .withMetadata({ enabled })
        .withError(error)
        .error("Failed to update cache watcher");
      toast.error(t("settings.ingestTool.syncFailed"));
    },
  });
};
