import {
  Component,
  init_core,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵtext
} from "./chunk-Z4P4KNOJ.js";
import "./chunk-R327OCYJ.js";

// src/content/examples/aria/menu/src/menu-context/app/app.ts
init_core();
init_core();
var App = class _App {
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 2, vars: 0, template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "h1");
      \u0275\u0275text(1, "Coming Soon");
      \u0275\u0275domElementEnd();
    }
  }, styles: ["\nh1[_ngcontent-%COMP%] {\n  background: var(--tertiary-contrast);\n  color: #e0e0e0;\n  padding: 2rem;\n  margin: 0;\n  font-family:\n    system-ui,\n    -apple-system,\n    sans-serif;\n  font-size: 2rem;\n  text-align: center;\n}\n/*# sourceMappingURL=app.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", template: "<h1>Coming Soon</h1>\n", styles: ["/* src/content/examples/aria/menu/src/menu-context/app/app.css */\nh1 {\n  background: var(--tertiary-contrast);\n  color: #e0e0e0;\n  padding: 2rem;\n  margin: 0;\n  font-family:\n    system-ui,\n    -apple-system,\n    sans-serif;\n  font-size: 2rem;\n  text-align: center;\n}\n/*# sourceMappingURL=app.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/menu/src/menu-context/app/app.ts", lineNumber: 8 });
})();
export {
  App
};
//# sourceMappingURL=chunk-VBZ7ZWWY.js.map
