# PP DATA personal Store

This repository serves the manually added `Boostedda13/PP-ID8-APPS` GitHub Branch source on `main`. It contains only approved PP DATA releases and the required PP DATA Overlays, PP DATA Widgets and PP DATA Diagnostics tools. Preserve the root README and current package IDs. Keep only the current versioned archive in `apps/pp_engine_preview/` and remove the previous one when publishing: MGU Store refuses a source whose branch download is larger than 64 MiB (`More than expected 67108864 bytes`), and each archive is about 4 MB. Every removed archive stays in this repository's history.

Develop, test, and build in [Boostedda13/car-apps/apps/pp_engine_preview/source](https://github.com/Boostedda13/car-apps/tree/main/apps/pp_engine_preview/source). Generate branch staging files with the builder and follow [the release runbook](https://github.com/Boostedda13/car-apps/blob/main/apps/pp_engine_preview/source/docs/WORKFLOW.md#publish-to-the-personal-store).

Review the app manifest, versioned source archive, icon, three required tool versions, and companion source paths together. Keep the generated USB/HTTPS catalog, fixtures, previews, SDK donor material, and unrelated packages out of this branch. Push only this repository's `main`, then verify the remote commit. Documentation-only edits do not require a version bump or new archive.
