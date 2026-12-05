import {
  Component,
  Input,
  computed,
  init_core,
  input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-Z4P4KNOJ.js";

// src/content/examples/built-in-directives/src/app/item-switch.component.ts
init_core();
init_core();
var StoutItemComponent = class _StoutItemComponent {
  item = input.required(...ngDevMode ? [{ debugName: "item" }] : (
    /* istanbul ignore next */
    []
  ));
  static \u0275fac = function StoutItemComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _StoutItemComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _StoutItemComponent, selectors: [["app-stout-item"]], inputs: { item: [1, "item"] }, decls: 1, vars: 1, template: function StoutItemComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275text(0);
    }
    if (rf & 2) {
      \u0275\u0275textInterpolate1("I'm a little ", ctx.item().name, ", short and stout!");
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(StoutItemComponent, [{
    type: Component,
    args: [{
      selector: "app-stout-item",
      template: "I'm a little {{item().name}}, short and stout!"
    }]
  }], null, { item: [{ type: Input, args: [{ isSignal: true, alias: "item", required: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(StoutItemComponent, { className: "StoutItemComponent", filePath: "src/content/examples/built-in-directives/src/app/item-switch.component.ts", lineNumber: 10 });
})();
var BestItemComponent = class _BestItemComponent {
  item = input.required(...ngDevMode ? [{ debugName: "item" }] : (
    /* istanbul ignore next */
    []
  ));
  static \u0275fac = function BestItemComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BestItemComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _BestItemComponent, selectors: [["app-best-item"]], inputs: { item: [1, "item"] }, decls: 1, vars: 1, template: function BestItemComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275text(0);
    }
    if (rf & 2) {
      \u0275\u0275textInterpolate1("This is the brightest ", ctx.item().name, " in town.");
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BestItemComponent, [{
    type: Component,
    args: [{
      selector: "app-best-item",
      template: "This is the brightest {{item().name}} in town."
    }]
  }], null, { item: [{ type: Input, args: [{ isSignal: true, alias: "item", required: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(BestItemComponent, { className: "BestItemComponent", filePath: "src/content/examples/built-in-directives/src/app/item-switch.component.ts", lineNumber: 19 });
})();
var DeviceItemComponent = class _DeviceItemComponent {
  item = input.required(...ngDevMode ? [{ debugName: "item" }] : (
    /* istanbul ignore next */
    []
  ));
  static \u0275fac = function DeviceItemComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DeviceItemComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DeviceItemComponent, selectors: [["app-device-item"]], inputs: { item: [1, "item"] }, decls: 1, vars: 1, template: function DeviceItemComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275text(0);
    }
    if (rf & 2) {
      \u0275\u0275textInterpolate1("Which is the slimmest ", ctx.item().name, "?");
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DeviceItemComponent, [{
    type: Component,
    args: [{
      selector: "app-device-item",
      template: "Which is the slimmest {{item().name}}?"
    }]
  }], null, { item: [{ type: Input, args: [{ isSignal: true, alias: "item", required: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DeviceItemComponent, { className: "DeviceItemComponent", filePath: "src/content/examples/built-in-directives/src/app/item-switch.component.ts", lineNumber: 27 });
})();
var LostItemComponent = class _LostItemComponent {
  item = input.required(...ngDevMode ? [{ debugName: "item" }] : (
    /* istanbul ignore next */
    []
  ));
  static \u0275fac = function LostItemComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LostItemComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LostItemComponent, selectors: [["app-lost-item"]], inputs: { item: [1, "item"] }, decls: 1, vars: 1, template: function LostItemComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275text(0);
    }
    if (rf & 2) {
      \u0275\u0275textInterpolate1("Has anyone seen my ", ctx.item().name, "?");
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LostItemComponent, [{
    type: Component,
    args: [{
      selector: "app-lost-item",
      template: "Has anyone seen my {{item().name}}?"
    }]
  }], null, { item: [{ type: Input, args: [{ isSignal: true, alias: "item", required: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LostItemComponent, { className: "LostItemComponent", filePath: "src/content/examples/built-in-directives/src/app/item-switch.component.ts", lineNumber: 35 });
})();
var UnknownItemComponent = class _UnknownItemComponent {
  item = input(void 0, ...ngDevMode ? [{ debugName: "item" }] : (
    /* istanbul ignore next */
    []
  ));
  message = computed(() => {
    const itemName = this.item()?.name;
    return itemName ? `${itemName} is strange and mysterious.` : "A mystery wrapped in a fishbowl.";
  }, ...ngDevMode ? [{ debugName: "message" }] : (
    /* istanbul ignore next */
    []
  ));
  static \u0275fac = function UnknownItemComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UnknownItemComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UnknownItemComponent, selectors: [["app-unknown-item"]], inputs: { item: [1, "item"] }, decls: 1, vars: 1, template: function UnknownItemComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275text(0);
    }
    if (rf & 2) {
      \u0275\u0275textInterpolate(ctx.message());
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UnknownItemComponent, [{
    type: Component,
    args: [{
      selector: "app-unknown-item",
      template: "{{message()}}"
    }]
  }], null, { item: [{ type: Input, args: [{ isSignal: true, alias: "item", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UnknownItemComponent, { className: "UnknownItemComponent", filePath: "src/content/examples/built-in-directives/src/app/item-switch.component.ts", lineNumber: 43 });
})();
var ItemSwitchComponents = [
  StoutItemComponent,
  BestItemComponent,
  DeviceItemComponent,
  LostItemComponent,
  UnknownItemComponent
];

export {
  StoutItemComponent,
  BestItemComponent,
  DeviceItemComponent,
  LostItemComponent,
  UnknownItemComponent,
  ItemSwitchComponents
};
//# sourceMappingURL=chunk-ZQAKE655.js.map
