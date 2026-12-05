import {
  FormsModule
} from "./chunk-KLFCZDIT.js";
import {
  Listbox,
  Option
} from "./chunk-X6TB2HKP.js";
import {
  Combobox,
  ComboboxDialog,
  ComboboxInput,
  ComboboxPopupContainer
} from "./chunk-J7FJCXWS.js";
import "./chunk-YPWB45Z3.js";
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
  Component,
  ViewChild,
  afterRenderEffect,
  computed,
  forwardRef,
  init_core,
  setClassMetadata,
  signal,
  untracked2 as untracked,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵqueryAdvance,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuerySignal
} from "./chunk-Z4P4KNOJ.js";
import "./chunk-R327OCYJ.js";

// src/content/examples/aria/combobox/src/dialog/app/app.ts
init_core();
init_core();
function App_ng_template_6_ng_template_7_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10);
    \u0275\u0275text(1, "No results found");
    \u0275\u0275elementEnd();
  }
}
function App_ng_template_6_ng_template_7_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 12)(1, "span", 13);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 14);
    \u0275\u0275text(4, "check");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const option_r4 = ctx.$implicit;
    \u0275\u0275property("value", option_r4)("label", option_r4);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(option_r4);
  }
}
function App_ng_template_6_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275conditionalCreate(0, App_ng_template_6_ng_template_7_Conditional_0_Template, 2, 0, "div", 10);
    \u0275\u0275elementStart(1, "div", 11);
    \u0275\u0275twoWayListener("valuesChange", function App_ng_template_6_ng_template_7_Template_div_valuesChange_1_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r1.selectedCountries, $event) || (ctx_r1.selectedCountries = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275repeaterCreate(2, App_ng_template_6_ng_template_7_For_3_Template, 5, 3, "div", 12, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r1.options().length === 0 ? 0 : -1);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("values", ctx_r1.selectedCountries);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.options());
  }
}
function App_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "dialog", 6)(1, "div", 7, 0)(3, "div", 2)(4, "span", 8);
    \u0275\u0275text(5, "search");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "input", 9);
    \u0275\u0275twoWayListener("valueChange", function App_ng_template_6_Template_input_valueChange_6_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.searchString, $event) || (ctx_r1.searchString = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(7, App_ng_template_6_ng_template_7_Template, 4, 2, "ng-template", 5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("alwaysExpanded", true);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("value", ctx_r1.searchString);
  }
}
var App = class _App {
  dialog = viewChild(ComboboxDialog, ...ngDevMode ? [{ debugName: "dialog" }] : (
    /* istanbul ignore next */
    []
  ));
  listbox = viewChild(Listbox, ...ngDevMode ? [{ debugName: "listbox" }] : (
    /* istanbul ignore next */
    []
  ));
  combobox = viewChild(Combobox, ...ngDevMode ? [{ debugName: "combobox" }] : (
    /* istanbul ignore next */
    []
  ));
  value = signal("", ...ngDevMode ? [{ debugName: "value" }] : (
    /* istanbul ignore next */
    []
  ));
  searchString = signal("", ...ngDevMode ? [{ debugName: "searchString" }] : (
    /* istanbul ignore next */
    []
  ));
  options = computed(() => ALL_COUNTRIES.filter((country) => country.toLowerCase().startsWith(this.searchString().toLowerCase())), ...ngDevMode ? [{ debugName: "options" }] : (
    /* istanbul ignore next */
    []
  ));
  selectedCountries = signal([], ...ngDevMode ? [{ debugName: "selectedCountries" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    afterRenderEffect(() => {
      if (this.dialog() && this.combobox()?.expanded()) {
        untracked(() => this.listbox()?.gotoFirst());
        this.positionDialog();
      }
    });
    afterRenderEffect(() => {
      if (this.selectedCountries().length > 0) {
        untracked(() => this.dialog()?.close());
        this.value.set(this.selectedCountries()[0]);
        this.searchString.set("");
      }
    });
    afterRenderEffect(() => this.listbox()?.scrollActiveItemIntoView());
  }
  // TODO(wagnermaciel): Switch to using the CDK for positioning.
  positionDialog() {
    const dialog = this.dialog();
    const combobox = this.combobox();
    const comboboxRect = combobox.inputElement()?.getBoundingClientRect();
    const scrollY = window.scrollY;
    if (comboboxRect) {
      dialog.element.style.width = `${comboboxRect.width}px`;
      dialog.element.style.top = `${comboboxRect.bottom + scrollY + 4}px`;
      dialog.element.style.left = `${comboboxRect.left - 1}px`;
    }
  }
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], viewQuery: function App_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.dialog, ComboboxDialog, 5)(ctx.listbox, Listbox, 5)(ctx.combobox, Combobox, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance(3);
    }
  }, decls: 7, vars: 2, consts: [["combobox", "ngCombobox"], ["ngCombobox", "", 3, "readonly"], [1, "combobox-input-container"], ["ngComboboxInput", "", "placeholder", "Select a country...", 3, "value"], ["translate", "no", "aria-hidden", "true", 1, "material-symbols-outlined", "icon", "arrow-icon"], ["ngComboboxPopupContainer", ""], ["ngComboboxDialog", "", 1, "dialog"], ["ngCombobox", "", "filterMode", "manual", 3, "alwaysExpanded"], ["translate", "no", "aria-hidden", "true", 1, "material-symbols-outlined", "icon", "search-icon"], ["ngComboboxInput", "", "placeholder", "Search...", 1, "combobox-input", 3, "valueChange", "value"], [1, "no-results"], ["ngListbox", "", 3, "valuesChange", "values"], ["ngOption", "", 3, "value", "label"], [1, "option-label"], ["translate", "no", "aria-hidden", "true", 1, "material-symbols-outlined", "icon", "check-icon"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1, 0)(2, "div", 2);
      \u0275\u0275element(3, "input", 3);
      \u0275\u0275elementStart(4, "span", 4);
      \u0275\u0275text(5, "arrow_drop_down");
      \u0275\u0275elementEnd()();
      \u0275\u0275template(6, App_ng_template_6_Template, 8, 2, "ng-template", 5);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275property("readonly", true);
      \u0275\u0275advance(3);
      \u0275\u0275property("value", ctx.value());
    }
  }, dependencies: [
    ComboboxDialog,
    Combobox,
    ComboboxInput,
    ComboboxPopupContainer,
    Listbox,
    Option,
    FormsModule
  ], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: center;\n  font-family: var(--inter-font, system-ui, sans-serif);\n  --border-color: color-mix(in srgb, var(--full-contrast, #000) 20%, var(--page-background, #fff));\n}\n[ngCombobox][_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  border: 1px solid var(--border-color);\n  border-radius: 0.25rem;\n}\n[ngCombobox][_ngcontent-%COMP%]:has([readonly=true]) {\n  width: 15rem;\n}\n.combobox-input-container[_ngcontent-%COMP%] {\n  display: flex;\n  position: relative;\n  align-items: center;\n  border-radius: 0.25rem;\n}\n[ngComboboxInput][_ngcontent-%COMP%] {\n  border-radius: 0.25rem;\n}\n[ngComboboxInput][readonly=true][_ngcontent-%COMP%] {\n  cursor: pointer;\n  padding: 0.7rem 1rem;\n}\n[ngCombobox][_ngcontent-%COMP%]:focus-within   [ngComboboxInput][_ngcontent-%COMP%] {\n  outline: none;\n  box-shadow: none;\n}\n.icon[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  font-size: 20px;\n  display: grid;\n  place-items: center;\n  pointer-events: none;\n}\n.search-icon[_ngcontent-%COMP%] {\n  padding: 0 0.5rem;\n  position: absolute;\n  opacity: 0.8;\n}\n.arrow-icon[_ngcontent-%COMP%] {\n  padding: 0 0.5rem;\n  position: absolute;\n  right: 0;\n  opacity: 0.8;\n  transition: transform 0.2s ease;\n}\n[ngComboboxInput][aria-expanded=true][_ngcontent-%COMP%]    + .arrow-icon[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n[ngComboboxInput][_ngcontent-%COMP%] {\n  width: 100%;\n  border: none;\n  outline: none;\n  font-size: 1rem;\n  padding: 0.7rem 1rem 0.7rem 2.5rem;\n  background-color: var(--septenary-contrast, #f5f5f5);\n  color: var(--primary-contrast, #1a1a1a);\n}\n.popover[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 0;\n  border: 1px solid var(--border-color);\n  border-radius: 0.25rem;\n  background-color: var(--septenary-contrast, #f5f5f5);\n}\n[ngListbox][_ngcontent-%COMP%] {\n  gap: 2px;\n  max-height: 200px;\n  display: flex;\n  overflow: auto;\n  flex-direction: column;\n}\n[ngOption][_ngcontent-%COMP%] {\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  margin: 1px;\n  padding: 0 1rem;\n  min-height: 2.25rem;\n  border-radius: 0.5rem;\n}\n[ngOption][_ngcontent-%COMP%]:hover {\n  background-color: color-mix(in srgb, var(--primary-contrast, #1a1a1a) 5%, transparent);\n}\n[ngOption][data-active=true][_ngcontent-%COMP%] {\n  outline-offset: -2px;\n  outline: 2px solid var(--vivid-pink, #f542a4);\n}\n[ngOption][aria-selected=true][_ngcontent-%COMP%] {\n  color: var(--vivid-pink, #f542a4);\n  background-color: color-mix(in srgb, var(--vivid-pink, #f542a4) 5%, transparent);\n}\n[ngOption][_ngcontent-%COMP%]:not([aria-selected=true])   .check-icon[_ngcontent-%COMP%] {\n  display: none;\n}\n.option-label[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.check-icon[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n}\n.dialog[_ngcontent-%COMP%] {\n  position: absolute;\n  left: auto;\n  right: auto;\n  top: auto;\n  bottom: auto;\n  padding: 0;\n  border: 1px solid var(--border-color);\n  border-radius: 0.25rem;\n  background-color: var(--septenary-contrast, #f5f5f5);\n  color: inherit;\n}\n.dialog[_ngcontent-%COMP%]   .combobox-input-container[_ngcontent-%COMP%] {\n  border-radius: 0;\n}\n.dialog[_ngcontent-%COMP%]   [ngCombobox][_ngcontent-%COMP%], \n.dialog[_ngcontent-%COMP%]   .combobox-input-container[_ngcontent-%COMP%] {\n  border: none;\n}\n.dialog[_ngcontent-%COMP%]   [ngComboboxInput][_ngcontent-%COMP%] {\n  border-bottom-left-radius: 0;\n  border-bottom-right-radius: 0;\n}\n[ngCombobox][_ngcontent-%COMP%]:focus-within   [ngComboboxInput][_ngcontent-%COMP%]:not(.combobox-input) {\n  outline: 1.5px solid var(--vivid-pink);\n  box-shadow: 0 0 0 4px color-mix(in srgb, var(--vivid-pink) 25%, transparent);\n}\n.dialog[_ngcontent-%COMP%]   .combobox-input-container[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--border-color);\n}\n.dialog[_ngcontent-%COMP%]::backdrop {\n  opacity: 0;\n}\n.no-results[_ngcontent-%COMP%] {\n  padding: 1rem;\n}\n/*# sourceMappingURL=app.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [
      ComboboxDialog,
      Combobox,
      ComboboxInput,
      ComboboxPopupContainer,
      Listbox,
      Option,
      FormsModule
    ], template: '<div ngCombobox #combobox="ngCombobox" [readonly]="true">\n  <div class="combobox-input-container">\n    <input ngComboboxInput placeholder="Select a country..." [value]="value()" />\n    <span class="material-symbols-outlined icon arrow-icon" translate="no" aria-hidden="true"\n      >arrow_drop_down</span\n    >\n  </div>\n\n  <ng-template ngComboboxPopupContainer>\n    <dialog ngComboboxDialog class="dialog">\n      <div ngCombobox #combobox="ngCombobox" filterMode="manual" [alwaysExpanded]="true">\n        <div class="combobox-input-container">\n          <span class="material-symbols-outlined icon search-icon" translate="no" aria-hidden="true"\n            >search</span\n          >\n          <input\n            ngComboboxInput\n            class="combobox-input"\n            placeholder="Search..."\n            [(value)]="searchString"\n          />\n        </div>\n\n        <ng-template ngComboboxPopupContainer>\n          @if (options().length === 0) {\n            <div class="no-results">No results found</div>\n          }\n\n          <div ngListbox [(values)]="selectedCountries">\n            @for (option of options(); track option) {\n              <div ngOption [value]="option" [label]="option">\n                <span class="option-label">{{ option }}</span>\n                <span\n                  class="material-symbols-outlined icon check-icon"\n                  translate="no"\n                  aria-hidden="true"\n                  >check</span\n                >\n              </div>\n            }\n          </div>\n        </ng-template>\n      </div>\n    </dialog>\n  </ng-template>\n</div>\n', styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n\n/* src/content/examples/aria/combobox/src/dialog/app/app.css */\n:host {\n  display: flex;\n  justify-content: center;\n  font-family: var(--inter-font, system-ui, sans-serif);\n  --border-color: color-mix(in srgb, var(--full-contrast, #000) 20%, var(--page-background, #fff));\n}\n[ngCombobox] {\n  position: relative;\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  border: 1px solid var(--border-color);\n  border-radius: 0.25rem;\n}\n[ngCombobox]:has([readonly=true]) {\n  width: 15rem;\n}\n.combobox-input-container {\n  display: flex;\n  position: relative;\n  align-items: center;\n  border-radius: 0.25rem;\n}\n[ngComboboxInput] {\n  border-radius: 0.25rem;\n}\n[ngComboboxInput][readonly=true] {\n  cursor: pointer;\n  padding: 0.7rem 1rem;\n}\n[ngCombobox]:focus-within [ngComboboxInput] {\n  outline: none;\n  box-shadow: none;\n}\n.icon {\n  width: 24px;\n  height: 24px;\n  font-size: 20px;\n  display: grid;\n  place-items: center;\n  pointer-events: none;\n}\n.search-icon {\n  padding: 0 0.5rem;\n  position: absolute;\n  opacity: 0.8;\n}\n.arrow-icon {\n  padding: 0 0.5rem;\n  position: absolute;\n  right: 0;\n  opacity: 0.8;\n  transition: transform 0.2s ease;\n}\n[ngComboboxInput][aria-expanded=true] + .arrow-icon {\n  transform: rotate(180deg);\n}\n[ngComboboxInput] {\n  width: 100%;\n  border: none;\n  outline: none;\n  font-size: 1rem;\n  padding: 0.7rem 1rem 0.7rem 2.5rem;\n  background-color: var(--septenary-contrast, #f5f5f5);\n  color: var(--primary-contrast, #1a1a1a);\n}\n.popover {\n  margin: 0;\n  padding: 0;\n  border: 1px solid var(--border-color);\n  border-radius: 0.25rem;\n  background-color: var(--septenary-contrast, #f5f5f5);\n}\n[ngListbox] {\n  gap: 2px;\n  max-height: 200px;\n  display: flex;\n  overflow: auto;\n  flex-direction: column;\n}\n[ngOption] {\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  margin: 1px;\n  padding: 0 1rem;\n  min-height: 2.25rem;\n  border-radius: 0.5rem;\n}\n[ngOption]:hover {\n  background-color: color-mix(in srgb, var(--primary-contrast, #1a1a1a) 5%, transparent);\n}\n[ngOption][data-active=true] {\n  outline-offset: -2px;\n  outline: 2px solid var(--vivid-pink, #f542a4);\n}\n[ngOption][aria-selected=true] {\n  color: var(--vivid-pink, #f542a4);\n  background-color: color-mix(in srgb, var(--vivid-pink, #f542a4) 5%, transparent);\n}\n[ngOption]:not([aria-selected=true]) .check-icon {\n  display: none;\n}\n.option-label {\n  flex: 1;\n}\n.check-icon {\n  font-size: 0.9rem;\n}\n.dialog {\n  position: absolute;\n  left: auto;\n  right: auto;\n  top: auto;\n  bottom: auto;\n  padding: 0;\n  border: 1px solid var(--border-color);\n  border-radius: 0.25rem;\n  background-color: var(--septenary-contrast, #f5f5f5);\n  color: inherit;\n}\n.dialog .combobox-input-container {\n  border-radius: 0;\n}\n.dialog [ngCombobox],\n.dialog .combobox-input-container {\n  border: none;\n}\n.dialog [ngComboboxInput] {\n  border-bottom-left-radius: 0;\n  border-bottom-right-radius: 0;\n}\n[ngCombobox]:focus-within [ngComboboxInput]:not(.combobox-input) {\n  outline: 1.5px solid var(--vivid-pink);\n  box-shadow: 0 0 0 4px color-mix(in srgb, var(--vivid-pink) 25%, transparent);\n}\n.dialog .combobox-input-container {\n  border-bottom: 1px solid var(--border-color);\n}\n.dialog::backdrop {\n  opacity: 0;\n}\n.no-results {\n  padding: 1rem;\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], () => [], { dialog: [{ type: ViewChild, args: [forwardRef(() => ComboboxDialog), { isSignal: true }] }], listbox: [{ type: ViewChild, args: [forwardRef(() => Listbox), { isSignal: true }] }], combobox: [{ type: ViewChild, args: [forwardRef(() => Combobox), { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/combobox/src/dialog/app/app.ts", lineNumber: 25 });
})();
var ALL_COUNTRIES = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "Andorra",
  "Angola",
  "Antigua and Barbuda",
  "Argentina",
  "Armenia",
  "Australia",
  "Austria",
  "Azerbaijan",
  "Bahamas",
  "Bahrain",
  "Bangladesh",
  "Barbados",
  "Belarus",
  "Belgium",
  "Belize",
  "Benin",
  "Bhutan",
  "Bolivia",
  "Bosnia and Herzegovina",
  "Botswana",
  "Brazil",
  "Brunei",
  "Bulgaria",
  "Burkina Faso",
  "Burundi",
  "Cabo Verde",
  "Cambodia",
  "Cameroon",
  "Canada",
  "Central African Republic",
  "Chad",
  "Chile",
  "China",
  "Colombia",
  "Comoros",
  "Congo (Congo-Brazzaville)",
  "Costa Rica",
  "C\xF4te d'Ivoire",
  "Croatia",
  "Cuba",
  "Cyprus",
  "Czechia (Czech Republic)",
  "Democratic Republic of the Congo",
  "Denmark",
  "Djibouti",
  "Dominica",
  "Dominican Republic",
  "Ecuador",
  "Egypt",
  "El Salvador",
  "Equatorial Guinea",
  "Eritrea",
  "Estonia",
  'Eswatini (fmr. ""Swaziland"")',
  "Ethiopia",
  "Fiji",
  "Finland",
  "France",
  "Gabon",
  "Gambia",
  "Georgia",
  "Germany",
  "Ghana",
  "Greece",
  "Grenada",
  "Guatemala",
  "Guinea",
  "Guinea-Bissau",
  "Guyana",
  "Haiti",
  "Holy See",
  "Honduras",
  "Hungary",
  "Iceland",
  "India",
  "Indonesia",
  "Iran",
  "Iraq",
  "Ireland",
  "Israel",
  "Italy",
  "Jamaica",
  "Japan",
  "Jordan",
  "Kazakhstan",
  "Kenya",
  "Kiribati",
  "Kuwait",
  "Kyrgyzstan",
  "Laos",
  "Latvia",
  "Lebanon",
  "Lesotho",
  "Liberia",
  "Libya",
  "Liechtenstein",
  "Lithuania",
  "Luxembourg",
  "Madagascar",
  "Malawi",
  "Malaysia",
  "Maldives",
  "Mali",
  "Malta",
  "Marshall Islands",
  "Mauritania",
  "Mauritius",
  "Mexico",
  "Micronesia",
  "Moldova",
  "Monaco",
  "Mongolia",
  "Montenegro",
  "Morocco",
  "Mozambique",
  "Myanmar (formerly Burma)",
  "Namibia",
  "Nauru",
  "Nepal",
  "Netherlands",
  "New Zealand",
  "Nicaragua",
  "Niger",
  "Nigeria",
  "North Korea",
  "North Macedonia",
  "Norway",
  "Oman",
  "Pakistan",
  "Palau",
  "Palestine State",
  "Panama",
  "Papua New Guinea",
  "Paraguay",
  "Peru",
  "Philippines",
  "Poland",
  "Portugal",
  "Qatar",
  "Romania",
  "Russia",
  "Rwanda",
  "Saint Kitts and Nevis",
  "Saint Lucia",
  "Saint Vincent and the Grenadines",
  "Samoa",
  "San Marino",
  "Sao Tome and Principe",
  "Saudi Arabia",
  "Senegal",
  "Serbia",
  "Seychelles",
  "Sierra Leone",
  "Singapore",
  "Slovakia",
  "Slovenia",
  "Solomon Islands",
  "Somalia",
  "South Africa",
  "South Korea",
  "South Sudan",
  "Spain",
  "Sri Lanka",
  "Sudan",
  "Suriname",
  "Sweden",
  "Switzerland",
  "Syria",
  "Tajikistan",
  "Tanzania",
  "Thailand",
  "Timor-Leste",
  "Togo",
  "Tonga",
  "Trinidad and Tobago",
  "Tunisia",
  "Turkey",
  "Turkmenistan",
  "Tuvalu",
  "Uganda",
  "Ukraine",
  "United Arab Emirates",
  "United Kingdom",
  "United States of America",
  "Uruguay",
  "Uzbekistan",
  "Vanuatu",
  "Venezuela",
  "Vietnam",
  "Yemen",
  "Zambia",
  "Zimbabwe"
];
export {
  App
};
//# sourceMappingURL=chunk-6QJ6RMXN.js.map
