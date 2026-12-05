import {
  Directive,
  ElementRef,
  Input,
  init_core,
  inject,
  input,
  setClassMetadata,
  ɵɵdefineDirective,
  ɵɵlistener
} from "./chunk-Z4P4KNOJ.js";

// src/content/examples/attribute-directives/src/app/highlight.directive.ts
init_core();
init_core();
var HighlightDirective = class _HighlightDirective {
  el = inject(ElementRef);
  // #docregion defaultColor
  defaultColor = input("", ...ngDevMode ? [{ debugName: "defaultColor" }] : (
    /* istanbul ignore next */
    []
  ));
  // #enddocregion defaultColor
  appHighlight = input("", ...ngDevMode ? [{ debugName: "appHighlight" }] : (
    /* istanbul ignore next */
    []
  ));
  // #docregion mouse-enter
  onMouseEnter() {
    this.highlight(this.appHighlight() || this.defaultColor() || "red");
  }
  // #enddocregion mouse-enter
  onMouseLeave() {
    this.highlight("");
  }
  highlight(color) {
    this.el.nativeElement.style.backgroundColor = color;
  }
  static \u0275fac = function HighlightDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HighlightDirective)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({ type: _HighlightDirective, selectors: [["", "appHighlight", ""]], hostBindings: function HighlightDirective_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("mouseenter", function HighlightDirective_mouseenter_HostBindingHandler() {
        return ctx.onMouseEnter();
      })("mouseleave", function HighlightDirective_mouseleave_HostBindingHandler() {
        return ctx.onMouseLeave();
      });
    }
  }, inputs: { defaultColor: [1, "defaultColor"], appHighlight: [1, "appHighlight"] } });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HighlightDirective, [{
    type: Directive,
    args: [{
      selector: "[appHighlight]",
      host: {
        "(mouseenter)": "onMouseEnter()",
        "(mouseleave)": "onMouseLeave()"
      }
    }]
  }], null, { defaultColor: [{ type: Input, args: [{ isSignal: true, alias: "defaultColor", required: false }] }], appHighlight: [{ type: Input, args: [{ isSignal: true, alias: "appHighlight", required: false }] }] });
})();

export {
  HighlightDirective
};
//# sourceMappingURL=chunk-PC3HRPVS.js.map
