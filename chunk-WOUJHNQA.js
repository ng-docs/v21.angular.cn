import {
  RelativeLink,
  Search,
  SearchItem
} from "./chunk-6E7BZVAO.js";
import "./chunk-SQKBLIPR.js";
import "./chunk-SJJC7MTO.js";
import "./chunk-22B5ZPMU.js";
import "./chunk-J6CKSWTO.js";
import "./chunk-JCLLU2DW.js";
import "./chunk-HA6LGROH.js";
import "./chunk-7WF2PSPB.js";
import "./chunk-KLFCZDIT.js";
import "./chunk-X6TB2HKP.js";
import "./chunk-J7FJCXWS.js";
import "./chunk-YPWB45Z3.js";
import "./chunk-I7LYFJPQ.js";
import "./chunk-7FCNAJGT.js";
import "./chunk-BODWXLDW.js";
import "./chunk-FOG7UO3T.js";
import "./chunk-EHXI2UJT.js";
import "./chunk-KUQAUNBA.js";
import {
  ActivatedRoute,
  RouterLink
} from "./chunk-7AJHADEV.js";
import "./chunk-ROSAJFP3.js";
import "./chunk-FVAHI5WK.js";
import "./chunk-O377YNYL.js";
import {
  ChangeDetectionStrategy,
  Component,
  init_core,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵanimateEnter,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵsanitizeHtml,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-Z4P4KNOJ.js";
import "./chunk-R327OCYJ.js";

// src/app/features/not-found/not-found.ts
init_core();
init_core();
/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
function NotFound_Conditional_13_For_9_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 13);
  }
  if (rf & 2) {
    const result_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("innerHTML", result_r1.package, \u0275\u0275sanitizeHtml);
  }
}
function NotFound_Conditional_13_For_9_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 14)(1, "span", 10)(2, "i", 11);
    \u0275\u0275text(3, " grid_3x3 ");
    \u0275\u0275elementEnd()();
    \u0275\u0275element(4, "span", 12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const result_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275property("innerHtml", result_r1.subLabelHtml, \u0275\u0275sanitizeHtml);
  }
}
function NotFound_Conditional_13_For_9_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "p", 15);
  }
  if (rf & 2) {
    const result_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("innerHtml", result_r1.contentHtml, \u0275\u0275sanitizeHtml);
  }
}
function NotFound_Conditional_13_For_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 7)(1, "a", 8);
    \u0275\u0275pipe(2, "relativeLink");
    \u0275\u0275pipe(3, "relativeLink");
    \u0275\u0275elementStart(4, "div")(5, "p", 9)(6, "span", 10)(7, "i", 11);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(9, "span", 12);
    \u0275\u0275conditionalCreate(10, NotFound_Conditional_13_For_9_Conditional_10_Template, 1, 1, "span", 13);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(11, NotFound_Conditional_13_For_9_Conditional_11_Template, 5, 1, "p", 14);
    \u0275\u0275conditionalCreate(12, NotFound_Conditional_13_For_9_Conditional_12_Template, 1, 1, "p", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "p", 16);
    \u0275\u0275text(14);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const result_r1 = ctx.$implicit;
    \u0275\u0275property("item", result_r1);
    \u0275\u0275advance();
    \u0275\u0275property("relativeTo", null)("routerLink", \u0275\u0275pipeBind2(2, 10, "/" + result_r1.url, "pathname"))("fragment", \u0275\u0275pipeBind2(3, 13, result_r1.url, "hash"));
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", result_r1.type === "code" ? "code" : "description", " ");
    \u0275\u0275advance();
    \u0275\u0275property("innerHtml", result_r1.labelHtml, \u0275\u0275sanitizeHtml);
    \u0275\u0275advance();
    \u0275\u0275conditional(result_r1.package ? 10 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(result_r1.subLabelHtml ? 11 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(result_r1.contentHtml ? 12 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", result_r1.category, " ");
  }
}
function NotFound_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275animateEnter("enter-animation");
    \u0275\u0275element(1, "br")(2, "br");
    \u0275\u0275elementStart(3, "h2");
    \u0275\u0275text(4, "\u60F3\u78B0\u78B0\u8FD0\u6C14\uFF1F");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "\u4F60\u8981\u627E\u7684\u5185\u5BB9\u4E5F\u8BB8\u5728\u4E0B\u9762\u7684\u5217\u8868\u4E2D\uFF1A");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "ul", 6);
    \u0275\u0275repeaterCreate(8, NotFound_Conditional_13_For_9_Template, 15, 16, "li", 7, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275repeater(ctx_r1.searchResults());
  }
}
var NotFound = class _NotFound {
  search = inject(Search);
  searchResults = signal([], ...ngDevMode ? [{ debugName: "searchResults" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    const activatedRoute = inject(ActivatedRoute);
    const searchTerms = this.extractSearchTerm(activatedRoute.snapshot.url);
    if (searchTerms) {
      this.search.searchWithQuery(searchTerms).then((results) => {
        this.searchResults.set(results ?? []);
      });
    }
  }
  extractSearchTerm(url) {
    return url.join(" ").replace(/[-_/]/g, " ");
  }
  static \u0275fac = function NotFound_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NotFound)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NotFound, selectors: [["ng-component"]], decls: 14, vars: 1, consts: [[1, "docs-viewer"], [1, "docs-header"], [1, "docs-page-title"], ["tabindex", "-1"], [1, "docs-emoji"], ["href", "https://github.com/angular/angular/issues/new?template=3-docs-bug.yaml", "target", "_blank"], [1, "docs-search-results", "docs-mini-scroll-track"], ["docsSearchItem", "", 1, "docs-search-result", 3, "item"], [3, "relativeTo", "routerLink", "fragment"], [1, "docs-search-result__label"], ["aria-hidden", "true", 1, "docs-search-result-icon"], ["role", "presentation", 1, "material-symbols-outlined", "docs-icon-small"], [3, "innerHtml"], [1, "docs-search-result__label__package", 3, "innerHTML"], [1, "docs-search-result__sub-label"], [1, "docs-search-result__content", 3, "innerHtml"], [1, "docs-search-result__category"]], template: function NotFound_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "main", 0)(1, "header", 1)(2, "div", 2)(3, "h1", 3)(4, "span", 4);
      \u0275\u0275text(5, "\u9875\u9762\u672A\u627E\u5230 \u{1F643}");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(6, "p");
      \u0275\u0275text(7, " \u6211\u4EEC\u627E\u4E0D\u5230\u4F60\u8981\u627E\u7684\u5185\u5BB9\u3002\u6211\u4EEC\u5DF2\u7ECF\u6839\u636E\u4ECE URL \u4E2D\u63D0\u53D6\u7684\u672F\u8BED\u53D1\u8D77\u4E86\u641C\u7D22\u3002 ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p");
      \u0275\u0275text(9, " \u5982\u679C\u4F60\u8BA4\u4E3A\u8FD9\u662F\u4E2A\u9519\u8BEF\uFF0C\u8BF7 ");
      \u0275\u0275elementStart(10, "a", 5);
      \u0275\u0275text(11, " \u63D0\u4EA4 issue");
      \u0275\u0275elementEnd();
      \u0275\u0275text(12, " \u4EE5\u4FBF\u6211\u4EEC\u4FEE\u590D\u3002 ");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(13, NotFound_Conditional_13_Template, 10, 0, "div");
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(13);
      \u0275\u0275conditional(ctx.searchResults().length > 0 ? 13 : -1);
    }
  }, dependencies: [SearchItem, RouterLink, RelativeLink], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  padding-top: var(--layout-padding);\n  padding-bottom: var(--layout-padding);\n}\n.docs-viewer[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  padding: 0px;\n  box-sizing: border-box;\n  padding-inline: var(--layout-padding);\n}\n.enter-animation[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_slide-fade 1s;\n}\n@keyframes _ngcontent-%COMP%_slide-fade {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.docs-search-results[_ngcontent-%COMP%] {\n  list-style-type: none;\n  padding-inline: 0;\n  padding-block-start: 1rem;\n  padding-block-end: 1rem;\n  margin: 0;\n  max-width: 750px;\n}\n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result[_ngcontent-%COMP%] {\n  border-inline-start: 2px solid var(--senary-contrast);\n  margin-inline-start: 1rem;\n  display: block;\n  font-size: 0.875rem;\n}\n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result[_ngcontent-%COMP%]   .docs-search-result-icon[_ngcontent-%COMP%] {\n  display: inline-block;\n}\n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result[_ngcontent-%COMP%]   .docs-search-result-icon[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  font-size: 1.2rem;\n}\n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result[_ngcontent-%COMP%] {\n}\n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result[_ngcontent-%COMP%]     mark {\n  background: #e62600;\n  background: var(--red-to-orange-horizontal-gradient);\n  background-clip: text;\n  -webkit-background-clip: text;\n  color: transparent;\n}\n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--secondary-contrast);\n  display: flex;\n  justify-content: space-between;\n  padding: 1rem;\n  gap: 0.5rem;\n}\n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result__label[_ngcontent-%COMP%], \n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result__sub-label[_ngcontent-%COMP%], \n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result__content[_ngcontent-%COMP%] {\n  transition: color 0.3s ease;\n}\n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result__label[_ngcontent-%COMP%], \n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result__sub-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  margin: 0;\n}\n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result__label[_ngcontent-%COMP%] {\n  font-weight: 600;\n  flex-wrap: wrap;\n}\n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result__label__package[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n}\n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result__content[_ngcontent-%COMP%], \n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result__category[_ngcontent-%COMP%] {\n  margin: 0;\n}\n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result__sub-label[_ngcontent-%COMP%], \n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result__content[_ngcontent-%COMP%] {\n  margin-block-start: 0.375rem;\n  margin-inline-start: 2rem;\n  color: var(--quaternary-contrast);\n}\n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result__category[_ngcontent-%COMP%] {\n  font-weight: 400;\n  color: var(--quaternary-contrast);\n}\n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result.active[_ngcontent-%COMP%] {\n  background-color: var(--septenary-contrast);\n}\n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result[_ngcontent-%COMP%]:hover, \n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result.active[_ngcontent-%COMP%] {\n  background-color: var(--octonary-contrast);\n  border-inline-start: 2px solid var(--primary-contrast);\n}\n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result[_ngcontent-%COMP%]:hover   .docs-search-result__label[_ngcontent-%COMP%], \n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result[_ngcontent-%COMP%]:hover   .docs-search-result__sub-label[_ngcontent-%COMP%], \n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result[_ngcontent-%COMP%]:hover   .docs-search-result__content[_ngcontent-%COMP%], \n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result.active[_ngcontent-%COMP%]   .docs-search-result__label[_ngcontent-%COMP%], \n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result.active[_ngcontent-%COMP%]   .docs-search-result__sub-label[_ngcontent-%COMP%], \n.docs-search-results[_ngcontent-%COMP%]   .docs-search-result.active[_ngcontent-%COMP%]   .docs-search-result__content[_ngcontent-%COMP%] {\n  color: var(--primary-contrast);\n}\n/*# sourceMappingURL=not-found.css.map */"], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NotFound, [{
    type: Component,
    args: [{ imports: [SearchItem, RouterLink, RelativeLink], changeDetection: ChangeDetectionStrategy.OnPush, template: `<main class="docs-viewer">
  <header class="docs-header">
    <div class="docs-page-title">
      <h1 tabindex="-1"><span class="docs-emoji">\u9875\u9762\u672A\u627E\u5230 \u{1F643}</span></h1>
    </div>
  </header>
  <p>
    \u6211\u4EEC\u627E\u4E0D\u5230\u4F60\u8981\u627E\u7684\u5185\u5BB9\u3002\u6211\u4EEC\u5DF2\u7ECF\u6839\u636E\u4ECE URL \u4E2D\u63D0\u53D6\u7684\u672F\u8BED\u53D1\u8D77\u4E86\u641C\u7D22\u3002
  </p>
  <p>
    \u5982\u679C\u4F60\u8BA4\u4E3A\u8FD9\u662F\u4E2A\u9519\u8BEF\uFF0C\u8BF7
    <a
      href="https://github.com/angular/angular/issues/new?template=3-docs-bug.yaml"
      target="_blank"
    >
      \u63D0\u4EA4 issue</a
    >
    \u4EE5\u4FBF\u6211\u4EEC\u4FEE\u590D\u3002
  </p>

  <!-- Search results that match the queried URL that we couldn't find  -->
  @if (searchResults().length > 0) {
    <!-- The search results are faded in if/once we have results -->
    <div animate.enter="enter-animation">
      <br /><br />
      <h2>\u60F3\u78B0\u78B0\u8FD0\u6C14\uFF1F</h2>
      <p>\u4F60\u8981\u627E\u7684\u5185\u5BB9\u4E5F\u8BB8\u5728\u4E0B\u9762\u7684\u5217\u8868\u4E2D\uFF1A</p>

      <ul class="docs-search-results docs-mini-scroll-track">
        @for (result of searchResults(); track $index) {
          <li docsSearchItem [item]="result" class="docs-search-result">
            <a
              [relativeTo]="null"
              [routerLink]="'/' + result.url | relativeLink: 'pathname'"
              [fragment]="result.url | relativeLink: 'hash'"
            >
              <div>
                <p class="docs-search-result__label">
                  <!-- Icon -->
                  <span class="docs-search-result-icon" aria-hidden="true">
                    <i role="presentation" class="material-symbols-outlined docs-icon-small">
                      {{ result.type === 'code' ? 'code' : 'description' }}
                    </i>
                  </span>

                  <!-- Page title -->
                  <span [innerHtml]="result.labelHtml"></span>
                  @if (result.package) {
                    <span
                      [innerHTML]="result.package"
                      class="docs-search-result__label__package"
                    ></span>
                  }
                </p>

                @if (result.subLabelHtml) {
                  <p class="docs-search-result__sub-label">
                    <span class="docs-search-result-icon" aria-hidden="true">
                      <i role="presentation" class="material-symbols-outlined docs-icon-small">
                        grid_3x3
                      </i>
                    </span>
                    <span [innerHtml]="result.subLabelHtml"></span>
                  </p>
                }

                @if (result.contentHtml) {
                  <p class="docs-search-result__content" [innerHtml]="result.contentHtml"></p>
                }
              </div>
              <p class="docs-search-result__category">
                {{ result.category }}
              </p>
            </a>
          </li>
        }
      </ul>
    </div>
  }
</main>
`, styles: ["/* src/app/features/not-found/not-found.scss */\n:host {\n  display: block;\n  padding-top: var(--layout-padding);\n  padding-bottom: var(--layout-padding);\n}\n.docs-viewer {\n  display: flex;\n  flex-direction: column;\n  padding: 0px;\n  box-sizing: border-box;\n  padding-inline: var(--layout-padding);\n}\n.enter-animation {\n  animation: slide-fade 1s;\n}\n@keyframes slide-fade {\n  from {\n    opacity: 0;\n    transform: translateY(20px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.docs-search-results {\n  list-style-type: none;\n  padding-inline: 0;\n  padding-block-start: 1rem;\n  padding-block-end: 1rem;\n  margin: 0;\n  max-width: 750px;\n}\n.docs-search-results .docs-search-result {\n  border-inline-start: 2px solid var(--senary-contrast);\n  margin-inline-start: 1rem;\n  display: block;\n  font-size: 0.875rem;\n}\n.docs-search-results .docs-search-result .docs-search-result-icon {\n  display: inline-block;\n}\n.docs-search-results .docs-search-result .docs-search-result-icon i {\n  display: flex;\n  align-items: center;\n  font-size: 1.2rem;\n}\n.docs-search-results .docs-search-result {\n}\n.docs-search-results .docs-search-result ::ng-deep mark {\n  background: #e62600;\n  background: var(--red-to-orange-horizontal-gradient);\n  background-clip: text;\n  -webkit-background-clip: text;\n  color: transparent;\n}\n.docs-search-results .docs-search-result a {\n  color: var(--secondary-contrast);\n  display: flex;\n  justify-content: space-between;\n  padding: 1rem;\n  gap: 0.5rem;\n}\n.docs-search-results .docs-search-result__label,\n.docs-search-results .docs-search-result__sub-label,\n.docs-search-results .docs-search-result__content {\n  transition: color 0.3s ease;\n}\n.docs-search-results .docs-search-result__label,\n.docs-search-results .docs-search-result__sub-label {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  margin: 0;\n}\n.docs-search-results .docs-search-result__label {\n  font-weight: 600;\n  flex-wrap: wrap;\n}\n.docs-search-results .docs-search-result__label__package {\n  font-size: 0.75rem;\n}\n.docs-search-results .docs-search-result__content,\n.docs-search-results .docs-search-result__category {\n  margin: 0;\n}\n.docs-search-results .docs-search-result__sub-label,\n.docs-search-results .docs-search-result__content {\n  margin-block-start: 0.375rem;\n  margin-inline-start: 2rem;\n  color: var(--quaternary-contrast);\n}\n.docs-search-results .docs-search-result__category {\n  font-weight: 400;\n  color: var(--quaternary-contrast);\n}\n.docs-search-results .docs-search-result.active {\n  background-color: var(--septenary-contrast);\n}\n.docs-search-results .docs-search-result:hover,\n.docs-search-results .docs-search-result.active {\n  background-color: var(--octonary-contrast);\n  border-inline-start: 2px solid var(--primary-contrast);\n}\n.docs-search-results .docs-search-result:hover .docs-search-result__label,\n.docs-search-results .docs-search-result:hover .docs-search-result__sub-label,\n.docs-search-results .docs-search-result:hover .docs-search-result__content,\n.docs-search-results .docs-search-result.active .docs-search-result__label,\n.docs-search-results .docs-search-result.active .docs-search-result__sub-label,\n.docs-search-results .docs-search-result.active .docs-search-result__content {\n  color: var(--primary-contrast);\n}\n/*# sourceMappingURL=not-found.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NotFound, { className: "NotFound", filePath: "src/app/features/not-found/not-found.ts", lineNumber: 19 });
})();
export {
  NotFound
};
//# sourceMappingURL=chunk-WOUJHNQA.js.map
