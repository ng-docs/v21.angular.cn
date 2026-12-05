import {
  LOCAL_STORAGE
} from "./chunk-KKTVAZN4.js";
import {
  isPlatformBrowser
} from "./chunk-O377YNYL.js";
import {
  DOCUMENT,
  Injectable,
  PLATFORM_ID,
  init_core,
  inject,
  setClassMetadata,
  signal,
  ɵɵdefineInjectable
} from "./chunk-Z4P4KNOJ.js";

// src/app/core/services/theme-manager.service.ts
init_core();
init_core();
/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
var THEME_PREFERENCE_LOCAL_STORAGE_KEY = "themePreference";
var DARK_MODE_CLASS_NAME = "docs-dark-mode";
var LIGHT_MODE_CLASS_NAME = "docs-light-mode";
var PREFERS_COLOR_SCHEME_DARK = "(prefers-color-scheme: dark)";
var ThemeManager = class _ThemeManager {
  document = inject(DOCUMENT);
  localStorage = inject(LOCAL_STORAGE);
  platformId = inject(PLATFORM_ID);
  theme = signal(this.getThemeFromLocalStorageValue(), ...ngDevMode ? [{ debugName: "theme" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.loadThemePreference();
    this.watchPreferredColorScheme();
  }
  setTheme(theme) {
    this.theme.set(theme);
    this.setThemeInLocalStorage();
    this.setThemeBodyClasses(theme === "auto" ? preferredScheme() : theme);
  }
  // 1. Read theme preferences stored in localStorage
  // 2. In case when there are no stored user preferences, then read them from device preferences.
  loadThemePreference() {
    const savedUserPreference = this.getThemeFromLocalStorageValue();
    const useTheme = savedUserPreference ?? "auto";
    this.theme.set(useTheme);
    this.setThemeBodyClasses(useTheme === "auto" ? preferredScheme() : useTheme);
  }
  // Set theme classes on the body element
  setThemeBodyClasses(theme) {
    const documentClassList = this.document.documentElement.classList;
    if (theme === "dark") {
      documentClassList.add(DARK_MODE_CLASS_NAME);
      documentClassList.remove(LIGHT_MODE_CLASS_NAME);
    } else {
      documentClassList.add(LIGHT_MODE_CLASS_NAME);
      documentClassList.remove(DARK_MODE_CLASS_NAME);
    }
  }
  getThemeFromLocalStorageValue() {
    const theme = this.localStorage?.getItem(THEME_PREFERENCE_LOCAL_STORAGE_KEY);
    return theme ?? null;
  }
  setThemeInLocalStorage() {
    if (this.theme()) {
      this.localStorage?.setItem(THEME_PREFERENCE_LOCAL_STORAGE_KEY, this.theme());
    }
  }
  watchPreferredColorScheme() {
    window.matchMedia(PREFERS_COLOR_SCHEME_DARK).addEventListener("change", (event) => {
      const preferredScheme2 = event.matches ? "dark" : "light";
      this.setThemeBodyClasses(preferredScheme2);
    });
  }
  static \u0275fac = function ThemeManager_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ThemeManager)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ThemeManager, factory: _ThemeManager.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ThemeManager, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();
function preferredScheme() {
  return window.matchMedia(PREFERS_COLOR_SCHEME_DARK).matches ? "dark" : "light";
}

export {
  ThemeManager
};
//# sourceMappingURL=chunk-NNQ5QXFK.js.map
