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
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel
} from "./chunk-KLFCZDIT.js";
import "./chunk-HA6LGROH.js";
import "./chunk-7WF2PSPB.js";
import {
  Combobox,
  ComboboxInput,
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
  signal,
  viewChild,
  viewChildren,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryAdvance,
  ɵɵreference,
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

// src/content/examples/aria/autocomplete/src/highlight/retro/app/app.ts
init_core();
init_core();
var _c0 = (a0) => ({ origin: a0, usePopover: "inline", matchWidth: true });
function App_ng_template_6_ng_template_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275text(1, "No results found");
    \u0275\u0275elementEnd();
  }
}
function App_ng_template_6_ng_template_0_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "span", 11);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 12);
    \u0275\u0275text(4, "check");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const country_r2 = ctx.$implicit;
    \u0275\u0275property("value", country_r2)("label", country_r2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(country_r2);
  }
}
function App_ng_template_6_ng_template_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 7);
    \u0275\u0275conditionalCreate(1, App_ng_template_6_ng_template_0_Conditional_1_Template, 2, 0, "div", 8);
    \u0275\u0275elementStart(2, "div", 9);
    \u0275\u0275repeaterCreate(3, App_ng_template_6_ng_template_0_For_4_Template, 5, 3, "div", 10, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.countries().length === 0 ? 1 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.countries());
  }
}
function App_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, App_ng_template_6_ng_template_0_Template, 5, 1, "ng-template", 6);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const origin_r4 = \u0275\u0275reference(2);
    \u0275\u0275property("cdkConnectedOverlay", \u0275\u0275pureFunction1(2, _c0, origin_r4))("cdkConnectedOverlayOpen", true);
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
  /** The query string used to filter the list of countries. */
  query = signal("", ...ngDevMode ? [{ debugName: "query" }] : (
    /* istanbul ignore next */
    []
  ));
  /** The list of countries filtered by the query. */
  countries = computed(() => ALL_COUNTRIES.filter((country) => country.toLowerCase().startsWith(this.query().toLowerCase())), ...ngDevMode ? [{ debugName: "countries" }] : (
    /* istanbul ignore next */
    []
  ));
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
  }, decls: 7, vars: 1, consts: [["origin", ""], ["ngCombobox", "", "filterMode", "highlight"], [1, "retro-autocomplete"], ["translate", "no", "aria-hidden", "true", 1, "search-icon", "material-symbols-outlined"], ["aria-label", "Label dropdown", "placeholder", "Select a country", "ngComboboxInput", "", 3, "ngModelChange", "ngModel"], ["ngComboboxPopupContainer", ""], [3, "cdkConnectedOverlay", "cdkConnectedOverlayOpen"], [1, "popup"], [1, "no-results"], ["ngListbox", ""], ["ngOption", "", 3, "value", "label"], [1, "option-label"], ["translate", "no", "aria-hidden", "true", 1, "check-icon", "material-symbols-outlined"]], template: function App_Template(rf, ctx) {
    if (rf & 1) {
      const _r1 = \u0275\u0275getCurrentView();
      \u0275\u0275elementStart(0, "div", 1)(1, "div", 2, 0)(3, "span", 3);
      \u0275\u0275text(4, "search");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(5, "input", 4);
      \u0275\u0275twoWayListener("ngModelChange", function App_Template_input_ngModelChange_5_listener($event) {
        \u0275\u0275restoreView(_r1);
        \u0275\u0275twoWayBindingSet(ctx.query, $event) || (ctx.query = $event);
        return \u0275\u0275resetView($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275template(6, App_ng_template_6_Template, 1, 4, "ng-template", 5);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275twoWayProperty("ngModel", ctx.query);
    }
  }, dependencies: [
    Combobox,
    ComboboxInput,
    ComboboxPopupContainer,
    Listbox,
    Option,
    OverlayModule,
    CdkConnectedOverlay,
    FormsModule,
    DefaultValueAccessor,
    NgControlStatus,
    NgModel
  ], styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n@import "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";\n\n\n[_nghost-%COMP%] {\n  display: flex;\n  justify-content: center;\n  font-size: 0.6rem;\n  font-family: "Press Start 2P";\n  --retro-button-color: #fff;\n  --retro-shadow-light: color-mix(in srgb, var(--retro-button-color) 90%, #fff);\n  --retro-shadow-dark: color-mix(in srgb, var(--retro-button-color) 90%, #000);\n  --retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-flat-shadow:\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-pressed-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-dark),\n    inset -4px -4px 0px 0px var(--retro-shadow-light),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    0px 0px 0px 0px var(--tertiary-contrast);\n}\n.retro-autocomplete[_ngcontent-%COMP%] {\n  display: flex;\n  position: relative;\n  align-items: center;\n}\n.material-symbols-outlined[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  pointer-events: none;\n}\n.search-icon[_ngcontent-%COMP%] {\n  left: 0.75rem;\n  position: absolute;\n  color: #000;\n  z-index: 1;\n}\n[ngComboboxInput][_ngcontent-%COMP%] {\n  width: 15rem;\n  font-size: 0.6rem;\n  border-radius: 0;\n  font-family: "Press Start 2P";\n  word-spacing: -5px;\n  padding: 0.75rem 0.5rem 0.75rem 2.5rem;\n  color: #000;\n  border: none;\n  box-shadow: var(--retro-flat-shadow);\n  background-color: var(--retro-button-color);\n}\n[ngComboboxInput][_ngcontent-%COMP%]::placeholder {\n  color: #000;\n  opacity: 0.7;\n}\n[ngComboboxInput][_ngcontent-%COMP%]:focus {\n  outline: none;\n  transform: translate(1px, 1px);\n  box-shadow: var(--retro-pressed-shadow);\n}\n[ngCombobox][_ngcontent-%COMP%]:has([aria-expanded=false])   .popup[_ngcontent-%COMP%] {\n  display: none;\n}\n.popup[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-top: 20px;\n  padding: 0.5rem;\n  max-height: 11rem;\n  border-radius: 0;\n  background-color: var(--septenary-contrast);\n  box-shadow: var(--retro-flat-shadow);\n}\n.no-results[_ngcontent-%COMP%] {\n  padding: 1rem;\n}\n[ngListbox][_ngcontent-%COMP%] {\n  gap: 2px;\n  height: 100%;\n  display: flex;\n  overflow: auto;\n  flex-direction: column;\n}\n[ngOption][_ngcontent-%COMP%] {\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  margin: 1px;\n  padding: 0 1rem;\n  min-height: 2.25rem;\n  border-radius: 0;\n}\n[ngOption][_ngcontent-%COMP%]:hover {\n  background-color: color-mix(in srgb, var(--primary-contrast) 5%, transparent);\n}\n[ngOption][data-active=true][_ngcontent-%COMP%] {\n  outline-offset: -2px;\n  outline: 2px dashed var(--hot-pink);\n}\n[ngOption][aria-selected=true][_ngcontent-%COMP%] {\n  color: var(--hot-pink);\n  background-color: color-mix(in srgb, var(--hot-pink) 5%, transparent);\n}\n[ngOption][_ngcontent-%COMP%]:not([aria-selected=true])   .check-icon[_ngcontent-%COMP%] {\n  display: none;\n}\n.option-label[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.check-icon[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n}\n/*# sourceMappingURL=app.css.map */'], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [
      Combobox,
      ComboboxInput,
      ComboboxPopupContainer,
      Listbox,
      Option,
      OverlayModule,
      FormsModule
    ], changeDetection: ChangeDetectionStrategy.OnPush, template: `<div ngCombobox filterMode="highlight">
  <div #origin class="retro-autocomplete">
    <span class="search-icon material-symbols-outlined" translate="no" aria-hidden="true"
      >search</span
    >
    <input
      aria-label="Label dropdown"
      placeholder="Select a country"
      [(ngModel)]="query"
      ngComboboxInput
    />
  </div>

  <ng-template ngComboboxPopupContainer>
    <ng-template
      [cdkConnectedOverlay]="{origin, usePopover: 'inline', matchWidth: true}"
      [cdkConnectedOverlayOpen]="true"
    >
      <div class="popup">
        @if (countries().length === 0) {
          <div class="no-results">No results found</div>
        }

        <div ngListbox>
          @for (country of countries(); track country) {
            <div ngOption [value]="country" [label]="country">
              <span class="option-label">{{ country }}</span>
              <span class="check-icon material-symbols-outlined" translate="no" aria-hidden="true"
                >check</span
              >
            </div>
          }
        </div>
      </div>
    </ng-template>
  </ng-template>
</div>
`, styles: ['@import "https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined";\n@import "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";\n\n/* src/content/examples/aria/autocomplete/src/highlight/retro/app/app.css */\n:host {\n  display: flex;\n  justify-content: center;\n  font-size: 0.6rem;\n  font-family: "Press Start 2P";\n  --retro-button-color: #fff;\n  --retro-shadow-light: color-mix(in srgb, var(--retro-button-color) 90%, #fff);\n  --retro-shadow-dark: color-mix(in srgb, var(--retro-button-color) 90%, #000);\n  --retro-elevated-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-light),\n    inset -4px -4px 0px 0px var(--retro-shadow-dark),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-flat-shadow:\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast);\n  --retro-pressed-shadow:\n    inset 4px 4px 0px 0px var(--retro-shadow-dark),\n    inset -4px -4px 0px 0px var(--retro-shadow-light),\n    4px 0px 0px 0px var(--tertiary-contrast),\n    0px 4px 0px 0px var(--tertiary-contrast),\n    -4px 0px 0px 0px var(--tertiary-contrast),\n    0px -4px 0px 0px var(--tertiary-contrast),\n    0px 0px 0px 0px var(--tertiary-contrast);\n}\n.retro-autocomplete {\n  display: flex;\n  position: relative;\n  align-items: center;\n}\n.material-symbols-outlined {\n  font-size: 1.25rem;\n  pointer-events: none;\n}\n.search-icon {\n  left: 0.75rem;\n  position: absolute;\n  color: #000;\n  z-index: 1;\n}\n[ngComboboxInput] {\n  width: 15rem;\n  font-size: 0.6rem;\n  border-radius: 0;\n  font-family: "Press Start 2P";\n  word-spacing: -5px;\n  padding: 0.75rem 0.5rem 0.75rem 2.5rem;\n  color: #000;\n  border: none;\n  box-shadow: var(--retro-flat-shadow);\n  background-color: var(--retro-button-color);\n}\n[ngComboboxInput]::placeholder {\n  color: #000;\n  opacity: 0.7;\n}\n[ngComboboxInput]:focus {\n  outline: none;\n  transform: translate(1px, 1px);\n  box-shadow: var(--retro-pressed-shadow);\n}\n[ngCombobox]:has([aria-expanded=false]) .popup {\n  display: none;\n}\n.popup {\n  width: 100%;\n  margin-top: 20px;\n  padding: 0.5rem;\n  max-height: 11rem;\n  border-radius: 0;\n  background-color: var(--septenary-contrast);\n  box-shadow: var(--retro-flat-shadow);\n}\n.no-results {\n  padding: 1rem;\n}\n[ngListbox] {\n  gap: 2px;\n  height: 100%;\n  display: flex;\n  overflow: auto;\n  flex-direction: column;\n}\n[ngOption] {\n  display: flex;\n  cursor: pointer;\n  align-items: center;\n  margin: 1px;\n  padding: 0 1rem;\n  min-height: 2.25rem;\n  border-radius: 0;\n}\n[ngOption]:hover {\n  background-color: color-mix(in srgb, var(--primary-contrast) 5%, transparent);\n}\n[ngOption][data-active=true] {\n  outline-offset: -2px;\n  outline: 2px dashed var(--hot-pink);\n}\n[ngOption][aria-selected=true] {\n  color: var(--hot-pink);\n  background-color: color-mix(in srgb, var(--hot-pink) 5%, transparent);\n}\n[ngOption]:not([aria-selected=true]) .check-icon {\n  display: none;\n}\n.option-label {\n  flex: 1;\n}\n.check-icon {\n  font-size: 0.9rem;\n}\n/*# sourceMappingURL=app.css.map */\n'] }]
  }], () => [], { listbox: [{ type: ViewChild, args: [forwardRef(() => Listbox), { isSignal: true }] }], options: [{ type: ViewChildren, args: [forwardRef(() => Option), { isSignal: true }] }], combobox: [{ type: ViewChild, args: [forwardRef(() => Combobox), { isSignal: true }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/content/examples/aria/autocomplete/src/highlight/retro/app/app.ts", lineNumber: 30 });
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
//# sourceMappingURL=chunk-JMV64CQY.js.map
