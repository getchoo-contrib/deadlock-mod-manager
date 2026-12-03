import { invoke } from "@tauri-apps/api/core";
import { useEffect, useRef } from "react";
import logger from "@/lib/logger";
import { usePersistedStore } from "@/lib/store";

/**
 * Hook to initialize the ingest tool on app startup if enabled. Waits for
 * onboarding to finish so the user can decline match data sharing first.
 */
export const useIngestToolInit = (integrationEnabled = true) => {
  const ingestToolEnabled = usePersistedStore(
    (state) => state.ingestToolEnabled,
  );
  const hasCompletedOnboarding = usePersistedStore(
    (state) => state.hasCompletedOnboarding,
  );
  const hasInitialized = useRef(false);

  useEffect(() => {
    const initializeIngestTool = async () => {
      if (
        !integrationEnabled ||
        !ingestToolEnabled ||
        !hasCompletedOnboarding
      ) {
        logger.debug(
          "Ingest tool is disabled or onboarding is unfinished, skipping initialization",
        );
        return;
      }

      if (hasInitialized.current) {
        return;
      }
      hasInitialized.current = true;

      try {
        await invoke("initialize_ingest_tool");
        logger.info("Ingest tool initialized successfully");
      } catch (error) {
        logger.withError(error).error("Failed to initialize ingest tool");
      }
    };

    initializeIngestTool();
  }, [ingestToolEnabled, integrationEnabled, hasCompletedOnboarding]);
};
