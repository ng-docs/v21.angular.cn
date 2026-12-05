import {
  FormField,
  email,
  form,
  minLength,
  required
} from "./chunk-SJJC7MTO.js";
import "./chunk-KLFCZDIT.js";
import "./chunk-FVAHI5WK.js";
import "./chunk-O377YNYL.js";
import {
  ChangeDetectionStrategy,
  Component,
  init_core,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtext,
  ɵɵtextInterpolate1
} from "./chunk-Z4P4KNOJ.js";
import "./chunk-R327OCYJ.js";

// src/content/examples/signal-forms/src/comparison/app/signal-forms.ts
init_core();
init_core();
function LoginComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 2);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.loginForm.email().errors()[0].message, " ");
  }
}
function LoginComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 2);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.loginForm.password().errors()[0].message, " ");
  }
}
var LoginComponent = class _LoginComponent {
  loginModel = signal({
    email: "",
    password: ""
  }, ...ngDevMode ? [{ debugName: "loginModel" }] : (
    /* istanbul ignore next */
    []
  ));
  loginForm = form(this.loginModel, (fieldPath) => {
    required(fieldPath.email, { message: "Email is required" });
    email(fieldPath.email, { message: "Enter a valid email address" });
    required(fieldPath.password, { message: "Password is required" });
    minLength(fieldPath.password, 8, { message: "Password must be at least 8 characters" });
  });
  onSubmit() {
    if (this.loginForm().valid()) {
      const credentials = this.loginModel();
      console.log("Submitting:", credentials);
    }
  }
  static \u0275fac = function LoginComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoginComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], decls: 13, vars: 5, consts: [[3, "submit"], ["type", "email", 3, "formField"], [1, "error"], ["type", "password", 3, "formField"], ["type", "submit", 3, "disabled"]], template: function LoginComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "form", 0);
      \u0275\u0275listener("submit", function LoginComponent_Template_form_submit_0_listener() {
        return ctx.onSubmit();
      });
      \u0275\u0275elementStart(1, "div")(2, "label");
      \u0275\u0275text(3, " Email ");
      \u0275\u0275element(4, "input", 1);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(5, LoginComponent_Conditional_5_Template, 2, 1, "span", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "div")(7, "label");
      \u0275\u0275text(8, " Password ");
      \u0275\u0275element(9, "input", 3);
      \u0275\u0275controlCreate();
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(10, LoginComponent_Conditional_10_Template, 2, 1, "span", 2);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "button", 4);
      \u0275\u0275text(12, "Sign In");
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(4);
      \u0275\u0275property("formField", ctx.loginForm.email);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loginForm.email().touched() && ctx.loginForm.email().invalid() ? 5 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275property("formField", ctx.loginForm.password);
      \u0275\u0275control();
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.loginForm.password().touched() && ctx.loginForm.password().invalid() ? 10 : -1);
      \u0275\u0275advance();
      \u0275\u0275property("disabled", ctx.loginForm().invalid());
    }
  }, dependencies: [FormField], encapsulation: 2, changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginComponent, [{
    type: Component,
    args: [{
      selector: "app-login",
      imports: [FormField],
      template: `
    <form (submit)="onSubmit()">
      <div>
        <label>
          Email
          <input type="email" [formField]="loginForm.email" />
        </label>
        @if (loginForm.email().touched() && loginForm.email().invalid()) {
          <span class="error">
            {{ loginForm.email().errors()[0].message }}
          </span>
        }
      </div>

      <div>
        <label>
          Password
          <input type="password" [formField]="loginForm.password" />
        </label>
        @if (loginForm.password().touched() && loginForm.password().invalid()) {
          <span class="error">
            {{ loginForm.password().errors()[0].message }}
          </span>
        }
      </div>

      <button type="submit" [disabled]="loginForm().invalid()">Sign In</button>
    </form>
  `,
      changeDetection: ChangeDetectionStrategy.OnPush
    }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "src/content/examples/signal-forms/src/comparison/app/signal-forms.ts", lineNumber: 38 });
})();
export {
  LoginComponent
};
//# sourceMappingURL=chunk-C3IAOIV2.js.map
