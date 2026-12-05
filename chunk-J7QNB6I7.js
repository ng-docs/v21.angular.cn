import {
  CdkConnectedOverlay,
  OverlayModule
} from "./chunk-J6CKSWTO.js";
import "./chunk-JCLLU2DW.js";
import {
  Listbox,
  Option
} from "./chunk-66JVRGAJ.js";
import "./chunk-YPWB45Z3.js";
import "./chunk-HA6LGROH.js";
import "./chunk-7WF2PSPB.js";
import {
  Combobox,
  ComboboxInput,
  ComboboxPopup,
  ComboboxPopupContainer
} from "./chunk-J7FJCXWS.js";
import "./chunk-I7LYFJPQ.js";
import "./chunk-7FCNAJGT.js";
import "./chunk-BODWXLDW.js";
import "./chunk-FOG7UO3T.js";
import "./chunk-EHXI2UJT.js";
import "./chunk-KUQAUNBA.js";
import "./chunk-ROSAJFP3.js";
import "./chunk-FVAHI5WK.js";
import "./chunk-O377YNYL.js";
import {
  ChangeDetectionStrategy,
  Component,
  ViewChild,
  ViewChildren,
  afterRenderEffect,
  computed,
  forwardRef,
  init_core,
  setClassMetadata,
  viewChild,
  viewChildren,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryAdvance,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵviewQuerySignal
} from "./chunk-Z4P4KNOJ.js";
import "./chunk-R327OCYJ.js";

// src/content/examples/aria/multiselect/src/icons/retro/app/app.ts
init_core();
init_core();
var _c0 = (a0) => ({ origin: a0, usePopover: "inline", matchWidth: true });
var _forTrack0 = ($index, $item) => $item.value;
function App_ng_template_11_ng_template_0_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "span", 13);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 14);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 15);
    \u0275\u0275text(6, "check");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const label_r1 = ctx.$implicit;
    \u0275\u0275property("value", label_r1.value)("label", label_r1.value);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(label_r1.icon);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(label_r1.value);
  }
}
function App_ng_template_11_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "div", 11);
    \u0275\u0275repeaterCreate(2, App_ng_template_11_ng_template_0_For_3_Template, 7, 4, "div", 12, _forTrack0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.labels);
  }
}
function App_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, App_ng_template_11_ng_template_0_Template, 4, 0, "ng-template", 9);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const origin_r3 = \u0275\u0275reference(2);
    \u0275\u0275property("cdkConnectedOverlay", \u0275\u0275pureFunction1(2, _c0, origin_r3))("cdkConnectedOverlayOpen", true);
  }
}
var App = class _App {
  /** The combobox listbox popup. */
  listbox = viewChild(Listbox, ...ngDevMode ? [{ debugName: "listbox" }] : (
    /* istanbul ignore next */
    []
  ));
  /** The options available in the listbox. */
  options = viewChildren(Option, ...ngDevMode ? [{ debugName: "options" }] : (
    /* istanbul ignore next */
    []
  ));
  /** A reference to the ng aria combobox. */
  combobox = viewChild(Combobox, ...ngDevMode ? [{ debugName: "combobox" }] : (
    /* istanbul ignore next */
    []
  ));
  /** The icon that is displayed in the combobox. */
  displayIcon = computed(() => {
    const values = this.listbox()?.values() || [];
    const label = this.labels.find((label2) => label2.value === values[0]);
    return label ? label.icon : "";
  }, ...ngDevMode ? [{ debugName: "displayIcon" }] : (
    /* istanbul ignore next */
    []
  ));
  /** The string that is displayed in the combobox. */
  displayValue = computed(() => {
    const values = this.listbox()?.values() || [];
    if (values.length === 0) {
      return "Select a label";
    }
    if (values.length === 1) {
      return values[0];
    }
    return `${values[0]} + ${values.length - 1} more`;
  }, ...ngDevMode ? [{ debugName: "displayValue" }] : (
    /* istanbul ignore next */
    []
  ));
  /** The labels that are available for selection. */
  labels = [
    { value: "Important", icon: "label" },
    { value: "Starred", icon: "star" },
    { value: "Work", icon: "work" },
    { value: "Personal", icon: "person" },
    { value: "To Do", icon: "checklist" },
    { value: "Later", icon: "schedule" },
    { value: "Read", icon: "menu_book" },
    { value: "Travel", icon: "flight" }
  ];
  constructor() {
    afterRenderEffect(() => {
      const option = this.options().find((opt) => opt.active());
      setTimeout(() => option?.element.scrollIntoView({ block: "nearest" }), 50);
    });
    afterRenderEffect(() => {
      if (!this.combobox()?.expanded()) {
        setTimeout(() => this.listbox()?.element.scrollTo(0, 0), 150);
      }
    });
  }
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], viewQuery: function App_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.listbox, Listbox, 5)(ctx.options, Option, 5)(ctx.combobox, Combobox, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance(3);
    }
  }, decls: 12, vars: 2, consts: [["origin", ""], ["ngCombobox", "", "readonly", "", 1, "retro-select"], [1, "select"], [1, "combobox-label"], ["translate", "no", "aria-hidden", "true", 1, "selected-label-icon", "material-symbols-outlined"], [1, "selected-label-text"], ["aria-label", "Label dropdown", "placeholder", "Select a label", "ngComboboxInput", ""], ["translate", "no", "aria-hidden", "true", 1, "example-arrow", "material-symbols-outlined"], ["ngComboboxPopupContainer", ""], [3, "cdkConnectedOverlay", "cdkConnectedOverlayOpen"], [1, "example-popup-container"], ["ngListbox", "", "multi", ""], ["ngOption", "", 3, "value", "label"], ["translate", "no", "aria-hidden", "true", 1, "example-option-icon", "material-symbols-outlined"], [1, "example-option-text"], ["translate", "no", "aria-hidden", "true", 1, "example-option-check", "material-symbols-outlined"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1)(1, "div", 2, 0)(3, "span", 3)(4, "span", 4);
      \u0275\u0275text(5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "span", 5);
      \u0275\u0275text(7);
      \u0275\u0275elementEnd()();
      \u0275\u0275element(8, "input", 6);
      \u0275\u0275elementStart(9, "span", 7);
      \u0275\u0275text(10, "arrow_drop_down");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(11, App_ng_template_11_Template, 1, 4, "ng-template", 8);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(ctx.displayIcon());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.displayValue());
    }
  }, dependencies: [
    Combobox,
    ComboboxInput,
    ComboboxPopupContainer,
    Listbox,
    Option,
    OverlayModule,
    CdkConnectedOverlay
  ], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n@import "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: center;\n  font-size: 0.8rem;\n  font-family: "Press Start 2P";\n  --retro-button-color: color-mix(in srgb, var(--hot-pink) 80%, var(--page-background));\n  --retro-shadow-light: color-mix(in srgb, var(--retro-button-color) 90%, #fff);\n  --retro-shadow-dark: color-mix(in srgb, var(--retro-button-color) 90%, #000);\n  --retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-flat-shadow:\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-clickable-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    8px 8px 0px 0px var(--tertiary-contrast);\n  --retro-pressed-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-dark),\n    inset -4px -4px 0px 0px var(--retro-shadow-light),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    0px 0px 0px 0px var(--tertiary-contrast);\n}\n.select[_ngcontent-%COMP%] {\n  display: flex;\n  position: relative;\n  align-items: center;\n  color: var(--page-background);\n  background-color: var(--hot-pink);\n  box-shadow: var(--retro-clickable-shadow);\n}\n.select[_ngcontent-%COMP%]:hover, \n.select[_ngcontent-%COMP%]:focus-within {\n  transform: translate(1px, 1px);\n}\n.select[_ngcontent-%COMP%]:active {\n  transform: translate(4px, 4px);\n  box-shadow: var(--retro-pressed-shadow);\n  background-color: color-mix(in srgb, var(--retro-button-color) 60%, var(--gray-50));\n}\n.select[_ngcontent-%COMP%]:has([ngComboboxInput][aria-disabled=true]) {\n  opacity: 0.6;\n  cursor: default;\n}\n.selected-label-icon[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n}\n[ngComboboxInput][_ngcontent-%COMP%] {\n  opacity: 0;\n  cursor: pointer;\n  padding: 0 6rem;\n  height: 2.5rem;\n  border: none;\n}\n.select[_ngcontent-%COMP%]:has([ngComboboxInput][aria-expanded=false]):focus-within {\n  outline-offset: 8px;\n  outline: 4px dashed var(--hot-pink);\n}\n.combobox-label[_ngcontent-%COMP%] {\n  gap: 1rem;\n  left: 1rem;\n  display: flex;\n  position: absolute;\n  align-items: center;\n  pointer-events: none;\n}\n.example-arrow[_ngcontent-%COMP%] {\n  right: 1rem;\n  position: absolute;\n  pointer-events: none;\n  transition: transform 150ms ease-in-out;\n}\n[ngComboboxInput][aria-expanded=true][_ngcontent-%COMP%]    ~ .example-arrow[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n.example-popup-container[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.5rem;\n  margin-top: 20px;\n  box-shadow: var(--retro-flat-shadow);\n  background-color: var(--septenary-contrast);\n  max-height: 11rem;\n  opacity: 1;\n  visibility: visible;\n  transition:\n    max-height 150ms ease-out,\n    visibility 0s,\n    opacity 25ms ease-out;\n}\n[ngListbox][_ngcontent-%COMP%] {\n  gap: 2px;\n  height: 100%;\n  display: flex;\n  overflow: auto;\n  flex-direction: column;\n}\n[ngCombobox][_ngcontent-%COMP%]:has([ngComboboxInput][aria-expanded=false])   .example-popup-container[_ngcontent-%COMP%] {\n  max-height: 0;\n  opacity: 0;\n  visibility: hidden;\n  transition:\n    max-height 150ms ease-in,\n    visibility 0s 150ms,\n    opacity 150ms ease-in;\n}\n[ngCombobox][_ngcontent-%COMP%]:has([ngComboboxInput][aria-expanded=true])   [ngListbox][_ngcontent-%COMP%] {\n  display: flex;\n}\n[ngOption][_ngcontent-%COMP%] {\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  padding: 0 1rem;\n  font-size: 0.6rem;\n  min-height: 2.25rem;\n}\n[ngOption][_ngcontent-%COMP%]:hover {\n  background-color: color-mix(in srgb, var(--primary-contrast) 5%, transparent);\n}\n[ngOption][data-active=true][_ngcontent-%COMP%] {\n  outline-offset: -2px;\n  outline: 2px dashed var(--hot-pink);\n}\n[ngOption][aria-selected=true][_ngcontent-%COMP%] {\n  color: var(--hot-pink);\n  background-color: color-mix(in srgb, var(--hot-pink) 5%, transparent);\n}\n.example-option-icon[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  padding-right: 1rem;\n}\n[ngOption][_ngcontent-%COMP%]:not([aria-selected=true])   .example-option-check[_ngcontent-%COMP%] {\n  display: none;\n}\n.example-option-icon[_ngcontent-%COMP%], \n.example-option-check[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n}\n.example-option-text[_ngcontent-%COMP%] {\n  flex: 1;\n}\n/*# sourceMappingURL=app.css.map */'], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [
      Combobox,
      ComboboxInput,
      ComboboxPopup,
      ComboboxPopupContainer,
      Listbox,
      Option,
      OverlayModule
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div ngCombobox class="retro-select" readonly>
  <div #origin class="select">
    <span class="combobox-label">
      <span
        class="selected-label-icon material-symbols-outlined"
        translate="no"
        aria-hidden="true"
        >{{ displayIcon() }}</span
      >
      <span class="selected-label-text">{{ displayValue() }}</span>
    </span>
    <input aria-label="Label dropdown" placeholder="Select a label" ngComboboxInput />
    <span class="example-arrow material-symbols-outlined" translate="no" aria-hidden="true"
      >arrow_drop_down</span
    >
  </div>

  <ng-template ngComboboxPopupContainer>
    <ng-template
      [cdkConnectedOverlay]="{origin, usePopover: 'inline', matchWidth: true}"
      [cdkConnectedOverlayOpen]="true"
    >
      <div class="example-popup-container">
        <div ngListbox multi>
          @for (label of labels; track label.value) {
            <div ngOption [value]="label.value" [label]="label.value">
              <span
                class="example-option-icon material-symbols-outlined"
                translate="no"
                aria-hidden="true"
                >{{ label.icon }}</span
              >
              <span class="example-option-text">{{ label.value }}</span>
              <span
                class="example-option-check material-symbols-outlined"
                translate="no"
                aria-hidden="true"
                >check</span
              >
            </div>
          }
        </div>
      </div>
    </ng-template>
  </ng-template>
</div>
`, styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n@import "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";\n\n/* src/content/examples/aria/multiselect/src/icons/retro/app/app.css */\n:host {\n  display: flex;\n  justify-content: center;\n  font-size: 0.8rem;\n  font-family: "Press Start 2P";\n  --retro-button-color: color-mix(in srgb, var(--hot-pink) 80%, var(--page-background));\n  --retro-shadow-light: color-mix(in srgb, var(--retro-button-color) 90%, #fff);\n  --retro-shadow-dark: color-mix(in srgb, var(--retro-button-color) 90%, #000);\n  --retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-flat-shadow:\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-clickable-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    8px 8px 0px 0px var(--tertiary-contrast);\n  --retro-pressed-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-dark),\n    inset -4px -4px 0px 0px var(--retro-shadow-light),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    0px 0px 0px 0px var(--tertiary-contrast);\n}\n.select {\n  display: flex;\n  position: relative;\n  align-items: center;\n  color: var(--page-background);\n  background-color: var(--hot-pink);\n  box-shadow: var(--retro-clickable-shadow);\n}\n.select:hover,\n.select:focus-within {\n  transform: translate(1px, 1px);\n}\n.select:active {\n  transform: translate(4px, 4px);\n  box-shadow: var(--retro-pressed-shadow);\n  background-color: color-mix(in srgb, var(--retro-button-color) 60%, var(--gray-50));\n}\n.select:has([ngComboboxInput][aria-disabled=true]) {\n  opacity: 0.6;\n  cursor: default;\n}\n.selected-label-icon {\n  font-size: 1.25rem;\n}\n[ngComboboxInput] {\n  opacity: 0;\n  cursor: pointer;\n  padding: 0 6rem;\n  height: 2.5rem;\n  border: none;\n}\n.select:has([ngComboboxInput][aria-expanded=false]):focus-within {\n  outline-offset: 8px;\n  outline: 4px dashed var(--hot-pink);\n}\n.combobox-label {\n  gap: 1rem;\n  left: 1rem;\n  display: flex;\n  position: absolute;\n  align-items: center;\n  pointer-events: none;\n}\n.example-arrow {\n  right: 1rem;\n  position: absolute;\n  pointer-events: none;\n  transition: transform 150ms ease-in-out;\n}\n[ngComboboxInput][aria-expanded=true] ~ .example-arrow {\n  transform: rotate(180deg);\n}\n.example-popup-container {\n  width: 100%;\n  padding: 0.5rem;\n  margin-top: 20px;\n  box-shadow: var(--retro-flat-shadow);\n  background-color: var(--septenary-contrast);\n  max-height: 11rem;\n  opacity: 1;\n  visibility: visible;\n  transition:\n    max-height 150ms ease-out,\n    visibility 0s,\n    opacity 25ms ease-out;\n}\n[ngListbox] {\n  gap: 2px;\n  height: 100%;\n  display: flex;\n  overflow: auto;\n  flex-direction: column;\n}\n[ngCombobox]:has([ngComboboxInput][aria-expanded=false]) .example-popup-container {\n  max-height: 0;\n  opacity: 0;\n  visibility: hidden;\n  transition:\n    max-height 150ms ease-in,\n    visibility 0s 150ms,\n    opacity 150ms ease-in;\n}\n[ngCombobox]:has([ngComboboxInput][aria-expanded=true]) [ngListbox] {\n  display: flex;\n}\n[ngOption] {\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  padding: 0 1rem;\n  font-size: 0.6rem;\n  min-height: 2.25rem;\n}\n[ngOption]:hover {\n  background-color: color-mix(in srgb, var(--primary-contrast) 5%, transparent);\n}\n[ngOption][data-active=true] {\n  outline-offset: -2px;\n  outline: 2px dashed var(--hot-pink);\n}\n[ngOption][aria-selected=true] {\n  color: var(--hot-pink);\n  background-color: color-mix(in srgb, var(--hot-pink) 5%, transparent);\n}\n.example-option-icon {\n  font-size: 1.25rem;\n  padding-right: 1rem;\n}\n[ngOption]:not([aria-selected=true]) .example-option-check {\n  display: none;\n}\n.example-option-icon,\n.example-option-check {\n  font-size: 0.9rem;\n}\n.example-option-text {\n  flex: 1;\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], () => [], { listbox: [{ type: ViewChild, args: [forwardRef(() => Listbox), { isSignal: true }] }], options: [{ type: ViewChildren, args: [forwardRef(() => Option), { isSignal: true }] }], combobox: [{ type: ViewChild, args: [forwardRef(() => Combobox), { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/multiselect/src/icons/retro/app/app.ts", lineNumber: 34 });
})();
export {
  App
};
//# sourceMappingURL=chunk-J7QNB6I7.js.map
