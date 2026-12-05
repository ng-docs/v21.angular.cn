import {
  Toolbar,
  ToolbarWidget
} from "./chunk-4ALHOUHY.js";
import "./chunk-YPWB45Z3.js";
import "./chunk-I7LYFJPQ.js";
import "./chunk-FOG7UO3T.js";
import "./chunk-EHXI2UJT.js";
import "./chunk-KUQAUNBA.js";
import "./chunk-ROSAJFP3.js";
import "./chunk-FVAHI5WK.js";
import "./chunk-O377YNYL.js";
import {
  Component,
  init_core,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵariaProperty,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵreference,
  ɵɵtext
} from "./chunk-Z4P4KNOJ.js";
import "./chunk-R327OCYJ.js";

// src/content/examples/aria/toolbar/src/vertical/material/app/app.ts
init_core();
init_core();
var App = class _App {
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 17, vars: 3, consts: [["bold", "ngToolbarWidget"], ["italic", "ngToolbarWidget"], ["underlined", "ngToolbarWidget"], ["ngToolbar", "", "orientation", "vertical", "aria-label", "Text Formatting Tools", 1, "vertical-material-toolbar"], [1, "group"], ["ngToolbarWidget", "", "value", "undo", "type", "button", "aria-label", "undo", "translate", "no", 1, "material-symbols-outlined"], ["ngToolbarWidget", "", "value", "redo", "type", "button", "aria-label", "redo", "translate", "no", 1, "material-symbols-outlined"], ["role", "separator", 1, "separator"], ["ngToolbarWidget", "", "value", "bold", "type", "button", "aria-label", "bold", "translate", "no", 1, "material-symbols-outlined", 3, "aria-pressed"], ["ngToolbarWidget", "", "value", "italic", "type", "button", "aria-label", "italic", "translate", "no", 1, "material-symbols-outlined", 3, "aria-pressed"], ["ngToolbarWidget", "", "value", "underlined", "type", "button", "aria-label", "underlined", "translate", "no", 1, "material-symbols-outlined", 3, "aria-pressed"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 3)(1, "div", 4)(2, "button", 5);
      \u0275\u0275text(3, " undo ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "button", 6);
      \u0275\u0275text(5, " redo ");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(6, "div", 7);
      \u0275\u0275elementStart(7, "div", 4)(8, "button", 8, 0);
      \u0275\u0275text(10, " format_bold ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "button", 9, 1);
      \u0275\u0275text(13, " format_italic ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "button", 10, 2);
      \u0275\u0275text(16, " format_underlined ");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      const bold_r1 = \u0275\u0275reference(9);
      const italic_r2 = \u0275\u0275reference(12);
      const underlined_r3 = \u0275\u0275reference(15);
      \u0275\u0275advance(8);
      \u0275\u0275ariaProperty("aria-pressed", bold_r1.selected());
      \u0275\u0275advance(3);
      \u0275\u0275ariaProperty("aria-pressed", italic_r2.selected());
      \u0275\u0275advance(3);
      \u0275\u0275ariaProperty("aria-pressed", underlined_r3.selected());
    }
  }, dependencies: [Toolbar, ToolbarWidget], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: flex-start;\n}\n[ngToolbar][_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n[ngToolbarWidget][_ngcontent-%COMP%] {\n  border: none;\n  outline: none;\n  cursor: pointer;\n  width: 3rem;\n  height: 3rem;\n  font-size: 1.25rem;\n  border-radius: 2rem;\n  color: color-mix(in srgb, var(--vivid-pink) 70%, var(--full-contrast));\n  background-color: color-mix(in srgb, var(--vivid-pink) 20%, transparent);\n  transition:\n    height 0.2s ease-in-out,\n    background-color 0.15s ease-in-out,\n    color 0.15s ease-in-out;\n}\n[ngToolbarWidget][_ngcontent-%COMP%]:focus {\n  outline-offset: 2px;\n  outline: 2px solid var(--vivid-pink);\n}\n[ngToolbarWidget][_ngcontent-%COMP%]:active, \n[ngToolbarWidget][aria-pressed=true][_ngcontent-%COMP%], \n[ngToolbarWidget][aria-checked=true][_ngcontent-%COMP%] {\n  background-color: var(--vivid-pink);\n  color: var(--page-background);\n}\n[ngToolbarWidget][aria-checked=true][_ngcontent-%COMP%] {\n  height: 4.5rem;\n}\n.group[_ngcontent-%COMP%] {\n  gap: 0.5rem;\n  display: flex;\n  flex-direction: column;\n}\n.separator[_ngcontent-%COMP%] {\n  width: 1px;\n  margin: 1rem 0;\n  height: calc(100% - 2rem);\n  background-color: var(--quinary-contrast);\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [Toolbar, ToolbarWidget], template: '<div\n  ngToolbar\n  orientation="vertical"\n  class="vertical-material-toolbar"\n  aria-label="Text Formatting Tools"\n>\n  <div class="group">\n    <button\n      ngToolbarWidget\n      value="undo"\n      type="button"\n      aria-label="undo"\n      class="material-symbols-outlined"\n      translate="no"\n    >\n      undo\n    </button>\n\n    <button\n      ngToolbarWidget\n      value="redo"\n      type="button"\n      aria-label="redo"\n      class="material-symbols-outlined"\n      translate="no"\n    >\n      redo\n    </button>\n  </div>\n\n  <div class="separator" role="separator"></div>\n\n  <div class="group">\n    <button\n      ngToolbarWidget\n      value="bold"\n      type="button"\n      aria-label="bold"\n      #bold="ngToolbarWidget"\n      class="material-symbols-outlined"\n      [aria-pressed]="bold.selected()"\n      translate="no"\n    >\n      format_bold\n    </button>\n\n    <button\n      ngToolbarWidget\n      value="italic"\n      type="button"\n      aria-label="italic"\n      #italic="ngToolbarWidget"\n      class="material-symbols-outlined"\n      [aria-pressed]="italic.selected()"\n      translate="no"\n    >\n      format_italic\n    </button>\n\n    <button\n      ngToolbarWidget\n      value="underlined"\n      type="button"\n      aria-label="underlined"\n      #underlined="ngToolbarWidget"\n      class="material-symbols-outlined"\n      [aria-pressed]="underlined.selected()"\n      translate="no"\n    >\n      format_underlined\n    </button>\n  </div>\n</div>\n', styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n/* src/content/examples/aria/toolbar/src/vertical/material/app/app.css */\n:host {\n  display: flex;\n  justify-content: flex-start;\n}\n[ngToolbar] {\n  display: flex;\n  flex-direction: column;\n}\n[ngToolbarWidget] {\n  border: none;\n  outline: none;\n  cursor: pointer;\n  width: 3rem;\n  height: 3rem;\n  font-size: 1.25rem;\n  border-radius: 2rem;\n  color: color-mix(in srgb, var(--vivid-pink) 70%, var(--full-contrast));\n  background-color: color-mix(in srgb, var(--vivid-pink) 20%, transparent);\n  transition:\n    height 0.2s ease-in-out,\n    background-color 0.15s ease-in-out,\n    color 0.15s ease-in-out;\n}\n[ngToolbarWidget]:focus {\n  outline-offset: 2px;\n  outline: 2px solid var(--vivid-pink);\n}\n[ngToolbarWidget]:active,\n[ngToolbarWidget][aria-pressed=true],\n[ngToolbarWidget][aria-checked=true] {\n  background-color: var(--vivid-pink);\n  color: var(--page-background);\n}\n[ngToolbarWidget][aria-checked=true] {\n  height: 4.5rem;\n}\n.group {\n  gap: 0.5rem;\n  display: flex;\n  flex-direction: column;\n}\n.separator {\n  width: 1px;\n  margin: 1rem 0;\n  height: calc(100% - 2rem);\n  background-color: var(--quinary-contrast);\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/toolbar/src/vertical/material/app/app.ts", lineNumber: 10 });
})();
export {
  App
};
//# sourceMappingURL=chunk-ENMX2YTG.js.map
