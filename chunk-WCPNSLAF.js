import {
  Component,
  Input,
  init_core,
  input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-Z4P4KNOJ.js";

// src/content/examples/built-in-directives/src/app/item-detail/item-detail.component.ts
init_core();
init_core();
var ItemDetailComponent = class _ItemDetailComponent {
  item = input(...ngDevMode ? [void 0, { debugName: "item" }] : (
    /* istanbul ignore next */
    []
  ));
  static \u0275fac = function ItemDetailComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ItemDetailComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ItemDetailComponent, selectors: [["app-item-detail"]], inputs: { item: [1, "item"] }, decls: 3, vars: 1, template: function ItemDetailComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div")(1, "span");
      \u0275\u0275text(2);
      \u0275\u0275domElementEnd()();
    }
    if (rf & 2) {
      let tmp_0_0;
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate((tmp_0_0 = ctx.item()) == null ? null : tmp_0_0.name);
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ItemDetailComponent, [{
    type: Component,
    args: [{ selector: "app-item-detail", template: "<div>\n  <span>{{ item()?.name }}</span>\n</div>\n" }]
  }], null, { item: [{ type: Input, args: [{ isSignal: true, alias: "item", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ItemDetailComponent, { className: "ItemDetailComponent", filePath: "src/content/examples/built-in-directives/src/app/item-detail/item-detail.component.ts", lineNumber: 10 });
})();

export {
  ItemDetailComponent
};
//# sourceMappingURL=chunk-WCPNSLAF.js.map
