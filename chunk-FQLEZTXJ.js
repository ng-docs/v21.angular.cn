import {
  JsonPipe
} from "./chunk-O377YNYL.js";
import {
  Component,
  Directive,
  Input,
  TemplateRef,
  ViewContainerRef,
  effect,
  init_core,
  input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdirectiveInject,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-Z4P4KNOJ.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-R327OCYJ.js";

// src/content/examples/structural-directives/src/app/hero.component.ts
init_core();

// src/content/examples/structural-directives/src/app/if-loaded.directive.ts
init_core();
init_core();
var IfLoadedDirective = class _IfLoadedDirective {
  viewContainerRef;
  templateRef;
  isViewCreated = false;
  state = input.required(__spreadProps(__spreadValues({}, ngDevMode ? { debugName: "state" } : (
    /* istanbul ignore next */
    {}
  )), { alias: "appIfLoaded" }));
  constructor(viewContainerRef, templateRef) {
    this.viewContainerRef = viewContainerRef;
    this.templateRef = templateRef;
    effect(() => {
      if (!this.isViewCreated && this.state().type === "loaded") {
        this.viewContainerRef.createEmbeddedView(this.templateRef);
        this.isViewCreated = true;
      } else if (this.isViewCreated && this.state().type !== "loaded") {
        this.viewContainerRef.clear();
        this.isViewCreated = false;
      }
    });
  }
  static ngTemplateGuard_appIfLoaded(dir, state) {
    return true;
  }
  static \u0275fac = function IfLoadedDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _IfLoadedDirective)(\u0275\u0275directiveInject(ViewContainerRef), \u0275\u0275directiveInject(TemplateRef));
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _IfLoadedDirective, selectors: [["", "appIfLoaded", ""]], inputs: { state: [1, "appIfLoaded", "state"] } });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IfLoadedDirective, [{
    type: Directive,
    args: [{
      selector: "[appIfLoaded]"
    }]
  }], () => [{ type: ViewContainerRef }, { type: TemplateRef }], { state: [{ type: Input, args: [{ isSignal: true, alias: "appIfLoaded", required: true }] }] });
})();

// src/content/examples/structural-directives/src/app/hero.ts
var heroes = [
  { id: 1, name: "Dr. Nice", emotion: "happy" },
  { id: 2, name: "RubberMan", emotion: "sad" },
  { id: 3, name: "Windstorm", emotion: "confused" },
  { id: 4, name: "Magneta" }
];

// src/content/examples/structural-directives/src/app/hero.component.ts
init_core();
function HeroComponent_p_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "json");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(2, 1, ctx_r0.heroLoadingState.data));
  }
}
var HeroComponent = class _HeroComponent {
  heroLoadingState = { type: "loading" };
  onLoadHero() {
    this.heroLoadingState = { type: "loaded", data: heroes[0] };
  }
  static \u0275fac = function HeroComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HeroComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HeroComponent, selectors: [["app-hero"]], decls: 3, vars: 1, consts: [[3, "click"], [4, "appIfLoaded"]], template: function HeroComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "button", 0);
      \u0275\u0275listener("click", function HeroComponent_Template_button_click_0_listener() {
        return ctx.onLoadHero();
      });
      \u0275\u0275text(1, "Load Hero");
      \u0275\u0275elementEnd();
      \u0275\u0275template(2, HeroComponent_p_2_Template, 3, 3, "p", 1);
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275property("appIfLoaded", ctx.heroLoadingState);
    }
  }, dependencies: [IfLoadedDirective, JsonPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HeroComponent, [{
    type: Component,
    args: [{
      selector: "app-hero",
      template: `
    <button (click)="onLoadHero()">Load Hero</button>
    <p *appIfLoaded="heroLoadingState">{{ heroLoadingState.data | json }}</p>
  `,
      imports: [IfLoadedDirective, JsonPipe]
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HeroComponent, { className: "HeroComponent", filePath: "src/content/examples/structural-directives/src/app/hero.component.ts", lineNumber: 17 });
})();

export {
  heroes,
  HeroComponent
};
//# sourceMappingURL=chunk-FQLEZTXJ.js.map
