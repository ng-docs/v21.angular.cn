import {
  OpenCloseChild
} from "./chunk-TL2M3OLQ.js";
import "./chunk-BVFO2N3S.js";
import {
  Component,
  init_core,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵtext
} from "./chunk-Z4P4KNOJ.js";
import "./chunk-R327OCYJ.js";

// src/content/examples/animations/src/app/toggle-animations-page.ts
init_core();
init_core();
var ToggleAnimationsPage = class _ToggleAnimationsPage {
  static \u0275fac = function ToggleAnimationsPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ToggleAnimationsPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ToggleAnimationsPage, selectors: [["app-toggle-animations-child-page"]], decls: 4, vars: 0, template: function ToggleAnimationsPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "section")(1, "h2");
      \u0275\u0275text(2, "Toggle Animations");
      \u0275\u0275elementEnd();
      \u0275\u0275element(3, "app-open-close-toggle");
      \u0275\u0275elementEnd();
    }
  }, dependencies: [OpenCloseChild], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ToggleAnimationsPage, [{
    type: Component,
    args: [{
      selector: "app-toggle-animations-child-page",
      template: `
    <section>
      <h2>Toggle Animations</h2>

      <app-open-close-toggle />
    </section>
  `,
      imports: [OpenCloseChild]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ToggleAnimationsPage, { className: "ToggleAnimationsPage", filePath: "src/content/examples/animations/src/app/toggle-animations-page.ts", lineNumber: 15 });
})();
export {
  ToggleAnimationsPage
};
//# sourceMappingURL=chunk-2IJFYS5X.js.map
