import {
  MAT_SNACK_BAR_DATA,
  MatSnackBarAction,
  MatSnackBarRef
} from "./chunk-2Z6AOL6P.js";
import {
  ChangeDetectionStrategy,
  Component,
  init_core,
  inject,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵdefineComponent,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-Z4P4KNOJ.js";

// src/app/core/services/errors-handling/error-snack-bar.ts
init_core();
init_core();
/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
var ErrorSnackBar = class _ErrorSnackBar {
  snackBarRef = inject(MatSnackBarRef);
  message;
  actionText;
  constructor() {
    const data = inject(MAT_SNACK_BAR_DATA);
    this.message = data.message;
    this.actionText = data.actionText;
  }
  static \u0275fac = function ErrorSnackBar_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ErrorSnackBar)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ErrorSnackBar, selectors: [["error-snack-bar"]], decls: 3, vars: 3, consts: [["type", "button", "matSnackBarAction", "", 1, "docs-primary-btn", 3, "click"]], template: function ErrorSnackBar_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275text(0);
      \u0275\u0275elementStart(1, "button", 0);
      \u0275\u0275listener("click", function ErrorSnackBar_Template_button_click_1_listener() {
        return ctx.snackBarRef.dismissWithAction();
      });
      \u0275\u0275text(2);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275textInterpolate1(" ", ctx.message, " ");
      \u0275\u0275advance();
      \u0275\u0275attribute("text", ctx.actionText);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.actionText, " ");
    }
  }, dependencies: [MatSnackBarAction], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  align-items: center;\n}\n[_nghost-%COMP%]   button[_ngcontent-%COMP%] {\n  margin-left: 16px;\n}\n/*# sourceMappingURL=error-snack-bar.css.map */"], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ErrorSnackBar, [{
    type: Component,
    args: [{ selector: "error-snack-bar", changeDetection: ChangeDetectionStrategy.OnPush, template: `
    {{ message }}
    <button
      class="docs-primary-btn"
      type="button"
      matSnackBarAction
      [attr.text]="actionText"
      (click)="snackBarRef.dismissWithAction()"
    >
      {{ actionText }}
    </button>
  `, imports: [MatSnackBarAction], styles: ["/* angular:styles/component:scss;cd7b1f46c6ace36dd249b40795eb5f3f2da26e79744bbad28c08f3e2961515ae;/tmp/bazel_v21_new/sandbox/processwrapper-sandbox/259/execroot/_main/bazel-out/k8-fastbuild/bin/adev/src/app/core/services/errors-handling/error-snack-bar.ts */\n:host {\n  display: flex;\n  align-items: center;\n}\n:host button {\n  margin-left: 16px;\n}\n/*# sourceMappingURL=error-snack-bar.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ErrorSnackBar, { className: "ErrorSnackBar", filePath: "src/app/core/services/errors-handling/error-snack-bar.ts", lineNumber: 43 });
})();

export {
  ErrorSnackBar
};
//# sourceMappingURL=chunk-5LGYKCIJ.js.map
