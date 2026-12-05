import {
  CodeHighligher
} from "./chunk-WOSD6AEJ.js";
import {
  ThemeManager
} from "./chunk-B5NCUJJN.js";
import {
  DomSanitizer
} from "./chunk-ROSAJFP3.js";
import {
  AsyncPipe
} from "./chunk-O377YNYL.js";
import {
  ChangeDetectionStrategy,
  Component,
  Input,
  computed,
  init_core,
  inject,
  input,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomProperty,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵsanitizeHtml
} from "./chunk-Z4P4KNOJ.js";

// src/app/features/home/components/code-block/code-block.ts
init_core();
init_core();
/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
var CodeBlock = class _CodeBlock {
  codeHighlighter = inject(CodeHighligher);
  code = input.required(...ngDevMode ? [{ debugName: "code" }] : (
    /* istanbul ignore next */
    []
  ));
  language = input("angular-ts", ...ngDevMode ? [{ debugName: "language" }] : (
    /* istanbul ignore next */
    []
  ));
  sanitizer = inject(DomSanitizer);
  theme = inject(ThemeManager);
  highlightedCode = computed(() => {
    return this.codeHighlighter.codeToHtml(this.code(), {
      cssVariablePrefix: "--shiki-",
      lang: this.language(),
      theme: this.theme.theme() === "light" ? "github-light" : "github-dark"
    }).then((hightlightedHtml) => {
      return this.sanitizer.bypassSecurityTrustHtml(hightlightedHtml);
    });
  }, ...ngDevMode ? [{ debugName: "highlightedCode" }] : (
    /* istanbul ignore next */
    []
  ));
  static \u0275fac = function CodeBlock_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CodeBlock)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CodeBlock, selectors: [["adev-code-block"]], inputs: { code: [1, "code"], language: [1, "language"] }, decls: 3, vars: 3, consts: [[3, "innerHTML"]], template: function CodeBlock_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "pre");
      \u0275\u0275domElement(1, "code", 0);
      \u0275\u0275pipe(2, "async");
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275domProperty("innerHTML", \u0275\u0275pipeBind1(2, 1, ctx.highlightedCode()), \u0275\u0275sanitizeHtml);
    }
  }, dependencies: [AsyncPipe], styles: ["\n  pre {\n  margin: 0;\n}\n/*# sourceMappingURL=code-block.css.map */"], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CodeBlock, [{
    type: Component,
    args: [{ selector: "adev-code-block", template: `<pre><code [innerHTML]="highlightedCode() | async"></code></pre>`, imports: [AsyncPipe], changeDetection: ChangeDetectionStrategy.OnPush, styles: ["/* angular:styles/component:scss;591ef2c6438cb9b3245eb580b74fd8dee6a63fee0bdee051bd1425a87602b942;/tmp/bazel_v21_new/sandbox/processwrapper-sandbox/109/execroot/_main/bazel-out/k8-fastbuild/bin/adev/src/app/features/home/components/code-block/code-block.ts */\n::ng-deep pre {\n  margin: 0;\n}\n/*# sourceMappingURL=code-block.css.map */\n"] }]
  }], null, { code: [{ type: Input, args: [{ isSignal: true, alias: "code", required: true }] }], language: [{ type: Input, args: [{ isSignal: true, alias: "language", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CodeBlock, { className: "CodeBlock", filePath: "src/app/features/home/components/code-block/code-block.ts", lineNumber: 26 });
})();

export {
  CodeBlock
};
//# sourceMappingURL=chunk-4HZW4NVL.js.map
