import { apiClient } from "@/lib/api-client";
import type { HealthStatus } from "@/types";

export const healthService = {
  check: () => apiClient.get<HealthStatus>("/health"),
};
