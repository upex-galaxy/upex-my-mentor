import type { Metadata } from "next";
import {
  buildQaGuideConfig,
  QA_GUIDE_METADATA,
  QaShell,
} from "@/features/qa-guide";

export const metadata: Metadata = {
  title: QA_GUIDE_METADATA.title,
  description: QA_GUIDE_METADATA.description,
};

export default function QaGuidePage() {
  const environmentLabel =
    process.env.VERCEL_ENV === "production"
      ? "Producción"
      : process.env.VERCEL_ENV === "preview"
        ? "Staging / Preview"
        : "Staging";

  const config = buildQaGuideConfig({
    commitSha: process.env.VERCEL_GIT_COMMIT_SHA,
    environmentLabel,
  });

  return <QaShell config={config} />;
}
