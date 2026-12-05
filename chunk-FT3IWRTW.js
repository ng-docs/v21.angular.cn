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

// src/content/examples/structural-directives/src/app/hero-switch.components.ts
init_core();
init_core();
var HappyHeroComponent = class _HappyHeroComponent {
  hero = input.required(...ngDevMode ? [{ debugName: "hero" }] : (
    /* istanbul ignore next */
    []
  ));
  static \u0275fac = function HappyHeroComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HappyHeroComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HappyHeroComponent, selectors: [["app-happy-hero"]], inputs: { hero: [1, "hero"] }, decls: 1, vars: 1, template: function HappyHeroComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275text(0);
    }
    if (rf & 2) {
      \u0275\u0275textInterpolate1("Wow. You like ", ctx.hero().name, ". What a happy hero ... just like you.");
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HappyHeroComponent, [{
    type: Component,
    args: [{
      selector: "app-happy-hero",
      template: "Wow. You like {{hero().name}}. What a happy hero ... just like you."
    }]
  }], null, { hero: [{ type: Input, args: [{ isSignal: true, alias: "hero", required: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HappyHeroComponent, { className: "HappyHeroComponent", filePath: "src/content/examples/structural-directives/src/app/hero-switch.components.ts", lineNumber: 9 });
})();
var SadHeroComponent = class _SadHeroComponent {
  hero = input.required(...ngDevMode ? [{ debugName: "hero" }] : (
    /* istanbul ignore next */
    []
  ));
  static \u0275fac = function SadHeroComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SadHeroComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SadHeroComponent, selectors: [["app-sad-hero"]], inputs: { hero: [1, "hero"] }, decls: 1, vars: 1, template: function SadHeroComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275text(0);
    }
    if (rf & 2) {
      \u0275\u0275textInterpolate1("You like ", ctx.hero().name, "? Such a sad hero. Are you sad too?");
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SadHeroComponent, [{
    type: Component,
    args: [{
      selector: "app-sad-hero",
      template: "You like {{hero().name}}? Such a sad hero. Are you sad too?"
    }]
  }], null, { hero: [{ type: Input, args: [{ isSignal: true, alias: "hero", required: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SadHeroComponent, { className: "SadHeroComponent", filePath: "src/content/examples/structural-directives/src/app/hero-switch.components.ts", lineNumber: 17 });
})();
var ConfusedHeroComponent = class _ConfusedHeroComponent {
  hero = input.required(...ngDevMode ? [{ debugName: "hero" }] : (
    /* istanbul ignore next */
    []
  ));
  static \u0275fac = function ConfusedHeroComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ConfusedHeroComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ConfusedHeroComponent, selectors: [["app-confused-hero"]], inputs: { hero: [1, "hero"] }, decls: 1, vars: 1, template: function ConfusedHeroComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275text(0);
    }
    if (rf & 2) {
      \u0275\u0275textInterpolate1("Are you as confused as ", ctx.hero().name, "?");
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ConfusedHeroComponent, [{
    type: Component,
    args: [{
      selector: "app-confused-hero",
      template: "Are you as confused as {{hero().name}}?"
    }]
  }], null, { hero: [{ type: Input, args: [{ isSignal: true, alias: "hero", required: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ConfusedHeroComponent, { className: "ConfusedHeroComponent", filePath: "src/content/examples/structural-directives/src/app/hero-switch.components.ts", lineNumber: 25 });
})();
var UnknownHeroComponent = class _UnknownHeroComponent {
  hero = input.required(...ngDevMode ? [{ debugName: "hero" }] : (
    /* istanbul ignore next */
    []
  ));
  message = computed(() => {
    const heroName = this.hero()?.name;
    return heroName ? `${heroName} is strange and mysterious.` : "Are you feeling indecisive?";
  }, ...ngDevMode ? [{ debugName: "message" }] : (
    /* istanbul ignore next */
    []
  ));
  static \u0275fac = function UnknownHeroComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UnknownHeroComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UnknownHeroComponent, selectors: [["app-unknown-hero"]], inputs: { hero: [1, "hero"] }, decls: 1, vars: 1, template: function UnknownHeroComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275text(0);
    }
    if (rf & 2) {
      \u0275\u0275textInterpolate(ctx.message());
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UnknownHeroComponent, [{
    type: Component,
    args: [{
      selector: "app-unknown-hero",
      template: "{{message()}}"
    }]
  }], null, { hero: [{ type: Input, args: [{ isSignal: true, alias: "hero", required: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UnknownHeroComponent, { className: "UnknownHeroComponent", filePath: "src/content/examples/structural-directives/src/app/hero-switch.components.ts", lineNumber: 33 });
})();
var heroSwitchComponents = [
  HappyHeroComponent,
  SadHeroComponent,
  ConfusedHeroComponent,
  UnknownHeroComponent
];

export {
  HappyHeroComponent,
  SadHeroComponent,
  ConfusedHeroComponent,
  UnknownHeroComponent,
  heroSwitchComponents
};
//# sourceMappingURL=chunk-FT3IWRTW.js.map
