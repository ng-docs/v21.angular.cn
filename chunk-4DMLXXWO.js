import {
  Toolbar,
  ToolbarWidget,
  ToolbarWidgetGroup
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

// src/content/examples/aria/toolbar/src/disabled/retro/app/app.ts
init_core();
init_core();
var App = class _App {
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 28, vars: 6, consts: [["bold", "ngToolbarWidget"], ["italic", "ngToolbarWidget"], ["underlined", "ngToolbarWidget"], ["leftAlign", "ngToolbarWidget"], ["centerAlign", "ngToolbarWidget"], ["rightAlign", "ngToolbarWidget"], ["ngToolbar", "", "aria-label", "Text Formatting Tools", 1, "retro-toolbar"], [1, "group"], ["ngToolbarWidget", "", "value", "undo", "type", "button", "aria-label", "undo", "translate", "no", 1, "material-symbols-outlined"], ["disabled", "", "ngToolbarWidget", "", "value", "redo", "type", "button", "aria-label", "redo", "translate", "no", 1, "material-symbols-outlined"], ["role", "separator", 1, "separator"], ["ngToolbarWidget", "", "value", "bold", "type", "button", "aria-label", "bold", "translate", "no", 1, "material-symbols-outlined", 3, "aria-pressed"], ["ngToolbarWidget", "", "value", "italic", "type", "button", "aria-label", "italic", "translate", "no", 1, "material-symbols-outlined", 3, "aria-pressed"], ["ngToolbarWidget", "", "value", "underlined", "type", "button", "aria-label", "underlined", "translate", "no", 1, "material-symbols-outlined", 3, "aria-pressed"], ["ngToolbarWidgetGroup", "", "role", "radiogroup", "aria-label", "Text alignment options", "disabled", "", 1, "group"], ["ngToolbarWidget", "", "role", "radio", "type", "button", "value", "align left", "aria-label", "align left", "translate", "no", 1, "material-symbols-outlined", 3, "aria-checked"], ["ngToolbarWidget", "", "role", "radio", "type", "button", "value", "align center", "aria-label", "align center", "translate", "no", 1, "material-symbols-outlined", 3, "aria-checked"], ["ngToolbarWidget", "", "role", "radio", "type", "button", "value", "align right", "aria-label", "align right", "translate", "no", 1, "material-symbols-outlined", 3, "aria-checked"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 6)(1, "div", 7)(2, "button", 8);
      \u0275\u0275text(3, " undo ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "button", 9);
      \u0275\u0275text(5, " redo ");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(6, "div", 10);
      \u0275\u0275elementStart(7, "div", 7)(8, "button", 11, 0);
      \u0275\u0275text(10, " format_bold ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "button", 12, 1);
      \u0275\u0275text(13, " format_italic ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "button", 13, 2);
      \u0275\u0275text(16, " format_underlined ");
      \u0275\u0275elementEnd()();
      \u0275\u0275element(17, "div", 10);
      \u0275\u0275elementStart(18, "div", 14)(19, "button", 15, 3);
      \u0275\u0275text(21, " format_align_left ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "button", 16, 4);
      \u0275\u0275text(24, " format_align_center ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(25, "button", 17, 5);
      \u0275\u0275text(27, " format_align_right ");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      const bold_r1 = \u0275\u0275reference(9);
      const italic_r2 = \u0275\u0275reference(12);
      const underlined_r3 = \u0275\u0275reference(15);
      const leftAlign_r4 = \u0275\u0275reference(20);
      const centerAlign_r5 = \u0275\u0275reference(23);
      const rightAlign_r6 = \u0275\u0275reference(26);
      \u0275\u0275advance(8);
      \u0275\u0275ariaProperty("aria-pressed", bold_r1.selected());
      \u0275\u0275advance(3);
      \u0275\u0275ariaProperty("aria-pressed", italic_r2.selected());
      \u0275\u0275advance(3);
      \u0275\u0275ariaProperty("aria-pressed", underlined_r3.selected());
      \u0275\u0275advance(5);
      \u0275\u0275ariaProperty("aria-checked", leftAlign_r4.selected());
      \u0275\u0275advance(3);
      \u0275\u0275ariaProperty("aria-checked", centerAlign_r5.selected());
      \u0275\u0275advance(3);
      \u0275\u0275ariaProperty("aria-checked", rightAlign_r6.selected());
    }
  }, dependencies: [Toolbar, ToolbarWidget, ToolbarWidgetGroup], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: center;\n  font-family: "Press Start 2P";\n  --retro-button-color: color-mix(in srgb, var(--vivid-pink) 80%, var(--page-background));\n  --retro-shadow-light: color-mix(in srgb, var(--retro-button-color) 90%, #fff);\n  --retro-shadow-dark: color-mix(in srgb, var(--retro-button-color) 90%, #000);\n  --retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-flat-shadow:\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-clickable-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    8px 8px 0px 0px var(--tertiary-contrast);\n  --retro-pressed-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-dark),\n    inset -4px -4px 0px 0px var(--retro-shadow-light),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    0px 0px 0px 0px var(--tertiary-contrast);\n}\n[ngToolbar][_ngcontent-%COMP%] {\n  gap: 1.5rem;\n  display: flex;\n  padding: 1rem;\n}\n.group[_ngcontent-%COMP%] {\n  gap: 1rem;\n  display: flex;\n}\n.separator[_ngcontent-%COMP%] {\n  width: 1px;\n  align-self: center;\n  height: calc(100% - 1rem);\n  background-color: var(--quinary-contrast);\n}\n[ngToolbarWidget][_ngcontent-%COMP%] {\n  border: none;\n  outline: none;\n  cursor: pointer;\n  padding: 0.5rem;\n  font-size: 1.25rem;\n  color: var(--page-background);\n  background-color: var(--retro-button-color);\n  box-shadow: var(--retro-clickable-shadow);\n  transition: transform 0.1s, box-shadow 0.1s;\n}\n[ngToolbarWidget][_ngcontent-%COMP%]:focus, \n[ngToolbarWidget][_ngcontent-%COMP%]:hover {\n  transform: translate(1px, 1px);\n}\n[ngToolbarWidget][_ngcontent-%COMP%]:active, \n[ngToolbarWidget][aria-pressed=true][_ngcontent-%COMP%], \n[ngToolbarWidget][aria-checked=true][_ngcontent-%COMP%] {\n  transform: translate(4px, 4px);\n  box-shadow: var(--retro-pressed-shadow);\n  background-color: color-mix(in srgb, var(--retro-button-color) 60%, var(--gray-50));\n}\n[ngToolbarWidget][_ngcontent-%COMP%]:focus {\n  outline-offset: 4px;\n  outline: 4px dashed var(--retro-button-color);\n}\n[ngToolbarWidget][aria-disabled=true][_ngcontent-%COMP%] {\n  cursor: default;\n  opacity: 0.45;\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [Toolbar, ToolbarWidget, ToolbarWidgetGroup], template: '<div ngToolbar class="retro-toolbar" aria-label="Text Formatting Tools">\n  <div class="group">\n    <button\n      ngToolbarWidget\n      value="undo"\n      type="button"\n      aria-label="undo"\n      class="material-symbols-outlined"\n      translate="no"\n    >\n      undo\n    </button>\n\n    <button\n      disabled\n      ngToolbarWidget\n      value="redo"\n      type="button"\n      aria-label="redo"\n      class="material-symbols-outlined"\n      translate="no"\n    >\n      redo\n    </button>\n  </div>\n\n  <div class="separator" role="separator"></div>\n\n  <div class="group">\n    <button\n      ngToolbarWidget\n      value="bold"\n      type="button"\n      aria-label="bold"\n      #bold="ngToolbarWidget"\n      class="material-symbols-outlined"\n      [aria-pressed]="bold.selected()"\n      translate="no"\n    >\n      format_bold\n    </button>\n\n    <button\n      ngToolbarWidget\n      value="italic"\n      type="button"\n      aria-label="italic"\n      #italic="ngToolbarWidget"\n      class="material-symbols-outlined"\n      [aria-pressed]="italic.selected()"\n      translate="no"\n    >\n      format_italic\n    </button>\n\n    <button\n      ngToolbarWidget\n      value="underlined"\n      type="button"\n      aria-label="underlined"\n      #underlined="ngToolbarWidget"\n      class="material-symbols-outlined"\n      [aria-pressed]="underlined.selected()"\n      translate="no"\n    >\n      format_underlined\n    </button>\n  </div>\n\n  <div class="separator" role="separator"></div>\n\n  <div\n    ngToolbarWidgetGroup\n    role="radiogroup"\n    class="group"\n    aria-label="Text alignment options"\n    disabled\n  >\n    <button\n      ngToolbarWidget\n      role="radio"\n      type="button"\n      value="align left"\n      aria-label="align left"\n      #leftAlign="ngToolbarWidget"\n      class="material-symbols-outlined"\n      [aria-checked]="leftAlign.selected()"\n      translate="no"\n    >\n      format_align_left\n    </button>\n\n    <button\n      ngToolbarWidget\n      role="radio"\n      type="button"\n      value="align center"\n      aria-label="align center"\n      #centerAlign="ngToolbarWidget"\n      class="material-symbols-outlined"\n      [aria-checked]="centerAlign.selected()"\n      translate="no"\n    >\n      format_align_center\n    </button>\n\n    <button\n      ngToolbarWidget\n      role="radio"\n      type="button"\n      value="align right"\n      aria-label="align right"\n      #rightAlign="ngToolbarWidget"\n      class="material-symbols-outlined"\n      [aria-checked]="rightAlign.selected()"\n      translate="no"\n    >\n      format_align_right\n    </button>\n  </div>\n</div>\n', styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n/* src/content/examples/aria/toolbar/src/disabled/retro/app/app.css */\n:host {\n  display: flex;\n  justify-content: center;\n  font-family: "Press Start 2P";\n  --retro-button-color: color-mix(in srgb, var(--vivid-pink) 80%, var(--page-background));\n  --retro-shadow-light: color-mix(in srgb, var(--retro-button-color) 90%, #fff);\n  --retro-shadow-dark: color-mix(in srgb, var(--retro-button-color) 90%, #000);\n  --retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-flat-shadow:\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-clickable-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    8px 8px 0px 0px var(--tertiary-contrast);\n  --retro-pressed-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-dark),\n    inset -4px -4px 0px 0px var(--retro-shadow-light),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    0px 0px 0px 0px var(--tertiary-contrast);\n}\n[ngToolbar] {\n  gap: 1.5rem;\n  display: flex;\n  padding: 1rem;\n}\n.group {\n  gap: 1rem;\n  display: flex;\n}\n.separator {\n  width: 1px;\n  align-self: center;\n  height: calc(100% - 1rem);\n  background-color: var(--quinary-contrast);\n}\n[ngToolbarWidget] {\n  border: none;\n  outline: none;\n  cursor: pointer;\n  padding: 0.5rem;\n  font-size: 1.25rem;\n  color: var(--page-background);\n  background-color: var(--retro-button-color);\n  box-shadow: var(--retro-clickable-shadow);\n  transition: transform 0.1s, box-shadow 0.1s;\n}\n[ngToolbarWidget]:focus,\n[ngToolbarWidget]:hover {\n  transform: translate(1px, 1px);\n}\n[ngToolbarWidget]:active,\n[ngToolbarWidget][aria-pressed=true],\n[ngToolbarWidget][aria-checked=true] {\n  transform: translate(4px, 4px);\n  box-shadow: var(--retro-pressed-shadow);\n  background-color: color-mix(in srgb, var(--retro-button-color) 60%, var(--gray-50));\n}\n[ngToolbarWidget]:focus {\n  outline-offset: 4px;\n  outline: 4px dashed var(--retro-button-color);\n}\n[ngToolbarWidget][aria-disabled=true] {\n  cursor: default;\n  opacity: 0.45;\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/toolbar/src/disabled/retro/app/app.ts", lineNumber: 10 });
})();
export {
  App
};
//# sourceMappingURL=chunk-4DMLXXWO.js.map
