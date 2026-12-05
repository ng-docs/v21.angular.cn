import {
  ActorFormComponent
} from "./chunk-F5W57P27.js";
import "./chunk-KLFCZDIT.js";
import "./chunk-O377YNYL.js";
import {
  Component,
  init_core,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement
} from "./chunk-Z4P4KNOJ.js";
import "./chunk-R327OCYJ.js";

// src/content/examples/forms/src/app/app.component.ts
init_core();
init_core();
var AppComponent = class _AppComponent {
  static \u0275fac = function AppComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], decls: 1, vars: 0, template: function AppComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "app-actor-form");
    }
  }, dependencies: [ActorFormComponent], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppComponent, [{
    type: Component,
    args: [{ selector: "app-root", imports: [ActorFormComponent], template: "<app-actor-form />\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/content/examples/forms/src/app/app.component.ts", lineNumber: 9 });
})();
export {
  AppComponent
};
//# sourceMappingURL=chunk-2HPKC362.js.map
