import type { ComponentType } from "react";
import LoadFailed from "./LoadFailed";

const RELOADED_AT = "reloaded-for-update";
const ONE_MINUTE = 60_000;

// Publishing a new version replaces these files, so a tab left open on the old
// one can't find them. Reloading gets the new version. If it has only just done
// that, something else is wrong, so it says so instead of reloading again.
export const loadOrRefresh =
  <Props>(load: () => Promise<{ default: ComponentType<Props> }>) =>
  async (): Promise<{ default: ComponentType<Props> }> => {
    try {
      return await load();
    } catch (error) {
      const reloadedAt = Number(sessionStorage.getItem(RELOADED_AT));
      if (!navigator.onLine || Date.now() - reloadedAt < ONE_MINUTE) {
        console.error(error);
        return { default: LoadFailed as ComponentType<Props> };
      }
      sessionStorage.setItem(RELOADED_AT, String(Date.now()));
      window.location.reload();
      // Nothing to show while the page reloads
      return new Promise(() => {});
    }
  };
