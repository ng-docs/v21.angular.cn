import {
  ListExpansion
} from "./chunk-EELKG2QX.js";
import {
  DeferredContent,
  DeferredContentAware
} from "./chunk-7FCNAJGT.js";
import {
  PointerEventManager
} from "./chunk-BODWXLDW.js";
import {
  KeyboardEventManager,
  ListFocus,
  ListNavigation,
  computed as computed2
} from "./chunk-FOG7UO3T.js";
import {
  Directionality,
  _IdGenerator
} from "./chunk-KUQAUNBA.js";
import {
  ContentChildren,
  Directive,
  ElementRef,
  InjectionToken,
  Input,
  Output,
  afterRenderEffect,
  booleanAttribute,
  computed,
  contentChildren,
  forwardRef,
  init_core,
  inject,
  input,
  model,
  setClassMetadata,
  signal,
  ɵɵHostDirectivesFeature,
  ɵɵProvidersFeature,
  ɵɵattribute,
  ɵɵcontentQuerySignal,
  ɵɵdefineDirective,
  ɵɵdomProperty,
  ɵɵlistener,
  ɵɵqueryAdvance
} from "./chunk-Z4P4KNOJ.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-R327OCYJ.js";

// node_modules/@angular/aria/fesm2022/accordion.mjs
init_core();
init_core();

// node_modules/@angular/aria/fesm2022/_accordion-chunk.mjs
var focusMode = () => "roving";
var AccordionGroupPattern = class {
  inputs;
  navigationBehavior;
  focusBehavior;
  expansionBehavior;
  constructor(inputs) {
    this.inputs = inputs;
    this.focusBehavior = new ListFocus(__spreadProps(__spreadValues({}, inputs), {
      focusMode
    }));
    this.navigationBehavior = new ListNavigation(__spreadProps(__spreadValues({}, inputs), {
      focusMode,
      focusManager: this.focusBehavior
    }));
    this.expansionBehavior = new ListExpansion(__spreadValues({}, inputs));
  }
  prevKey = computed2(() => {
    if (this.inputs.orientation() === "vertical") {
      return "ArrowUp";
    }
    return this.inputs.textDirection() === "rtl" ? "ArrowRight" : "ArrowLeft";
  });
  nextKey = computed2(() => {
    if (this.inputs.orientation() === "vertical") {
      return "ArrowDown";
    }
    return this.inputs.textDirection() === "rtl" ? "ArrowLeft" : "ArrowRight";
  });
  keydown = computed2(() => {
    return new KeyboardEventManager().on(this.prevKey, () => this.navigationBehavior.prev(), {
      ignoreRepeat: false
    }).on(this.nextKey, () => this.navigationBehavior.next(), {
      ignoreRepeat: false
    }).on("Home", () => this.navigationBehavior.first()).on("End", () => this.navigationBehavior.last()).on(" ", () => this.toggle()).on("Enter", () => this.toggle());
  });
  pointerdown = computed2(() => {
    return new PointerEventManager().on((e) => {
      const item = this._findTriggerPattern(e.target);
      if (!item) return;
      this.navigationBehavior.goto(item);
      this.expansionBehavior.toggle(item);
    });
  });
  onKeydown(event) {
    this.keydown().handle(event);
  }
  onPointerdown(event) {
    this.pointerdown().handle(event);
  }
  onFocus(event) {
    const item = this._findTriggerPattern(event.target);
    if (!item) return;
    if (!this.focusBehavior.isFocusable(item)) return;
    this.focusBehavior.focus(item);
  }
  toggle() {
    const activeItem = this.inputs.activeItem();
    if (activeItem === void 0) return;
    this.expansionBehavior.toggle(activeItem);
  }
  expandAll() {
    this.expansionBehavior.openAll();
  }
  collapseAll() {
    this.expansionBehavior.closeAll();
  }
  _findTriggerPattern(element) {
    let target = element;
    while (target) {
      const pattern = this.inputs.items().find((t) => t.element() === target);
      if (pattern) {
        return pattern;
      }
      target = target.parentElement?.closest("[ngAccordionTrigger]");
    }
    return void 0;
  }
};
var AccordionTriggerPattern = class {
  inputs;
  id;
  element = () => this.inputs.element();
  expandable = () => true;
  expanded;
  active = computed2(() => this.inputs.accordionGroup().inputs.activeItem() === this);
  controls;
  tabIndex = computed2(() => this.inputs.accordionGroup().focusBehavior.isFocusable(this) ? 0 : -1);
  disabled = computed2(() => this.inputs.disabled() || this.inputs.accordionGroup().inputs.disabled());
  hardDisabled = computed2(() => this.disabled() && !this.inputs.accordionGroup().inputs.softDisabled());
  constructor(inputs) {
    this.inputs = inputs;
    this.id = inputs.id;
    this.expanded = inputs.expanded;
    this.controls = inputs.accordionPanelId;
  }
  open() {
    this.inputs.accordionGroup().expansionBehavior.open(this);
  }
  close() {
    this.inputs.accordionGroup().expansionBehavior.close(this);
  }
  toggle() {
    this.inputs.accordionGroup().expansionBehavior.toggle(this);
  }
};

// node_modules/@angular/aria/fesm2022/accordion.mjs
var AccordionPanel = class _AccordionPanel {
  _deferredContentAware = inject(DeferredContentAware);
  id = input(inject(_IdGenerator).getId("ng-accordion-panel-", true), ...ngDevMode ? [{
    debugName: "id"
  }] : []);
  visible = computed(() => this._pattern?.expanded() === true, ...ngDevMode ? [{
    debugName: "visible"
  }] : []);
  _pattern;
  constructor() {
    afterRenderEffect(() => {
      this._deferredContentAware.contentVisible.set(this.visible());
    });
  }
  expand() {
    this._pattern?.open();
  }
  collapse() {
    this._pattern?.close();
  }
  toggle() {
    this._pattern?.toggle();
  }
  static \u0275fac = function AccordionPanel_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AccordionPanel)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _AccordionPanel,
    selectors: [["", "ngAccordionPanel", ""]],
    hostAttrs: ["role", "region"],
    hostVars: 3,
    hostBindings: function AccordionPanel_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("id", ctx.id())("aria-labelledby", ctx._pattern == null ? null : ctx._pattern.id())("inert", !ctx.visible() ? true : null);
      }
    },
    inputs: {
      id: [1, "id"]
    },
    exportAs: ["ngAccordionPanel"],
    features: [\u0275\u0275HostDirectivesFeature([{
      directive: DeferredContentAware,
      inputs: ["preserveContent", "preserveContent"]
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccordionPanel, [{
    type: Directive,
    args: [{
      selector: "[ngAccordionPanel]",
      exportAs: "ngAccordionPanel",
      hostDirectives: [{
        directive: DeferredContentAware,
        inputs: ["preserveContent"]
      }],
      host: {
        "role": "region",
        "[attr.id]": "id()",
        "[attr.aria-labelledby]": "_pattern?.id()",
        "[attr.inert]": "!visible() ? true : null"
      }
    }]
  }], () => [], {
    id: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "id",
        required: false
      }]
    }]
  });
})();
var ACCORDION_GROUP = new InjectionToken("ACCORDION_GROUP");
var AccordionTrigger = class _AccordionTrigger {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  _accordionGroup = inject(ACCORDION_GROUP);
  panel = input.required(...ngDevMode ? [{
    debugName: "panel"
  }] : []);
  id = input(inject(_IdGenerator).getId("ng-accordion-trigger-", true), ...ngDevMode ? [{
    debugName: "id"
  }] : []);
  panelId = computed(() => this.panel().id(), ...ngDevMode ? [{
    debugName: "panelId"
  }] : []);
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : {}), {
    transform: booleanAttribute
  }));
  expanded = model(false, ...ngDevMode ? [{
    debugName: "expanded"
  }] : []);
  active = computed(() => this._pattern.active(), ...ngDevMode ? [{
    debugName: "active"
  }] : []);
  _pattern;
  ngOnInit() {
    this._pattern = new AccordionTriggerPattern(__spreadProps(__spreadValues({}, this), {
      element: () => this.element,
      accordionGroup: () => this._accordionGroup._pattern,
      accordionPanelId: this.panelId
    }));
    this.panel()._pattern = this._pattern;
  }
  expand() {
    this._pattern.open();
  }
  collapse() {
    this._pattern.close();
  }
  toggle() {
    this._pattern.toggle();
  }
  static \u0275fac = function AccordionTrigger_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AccordionTrigger)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _AccordionTrigger,
    selectors: [["", "ngAccordionTrigger", ""]],
    hostAttrs: ["role", "button"],
    hostVars: 7,
    hostBindings: function AccordionTrigger_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275domProperty("id", ctx.id());
        \u0275\u0275attribute("data-active", ctx.active())("aria-expanded", ctx.expanded())("aria-controls", ctx._pattern.controls())("aria-disabled", ctx._pattern.disabled())("disabled", ctx._pattern.hardDisabled() ? true : null)("tabindex", ctx._pattern.tabIndex());
      }
    },
    inputs: {
      panel: [1, "panel"],
      id: [1, "id"],
      disabled: [1, "disabled"],
      expanded: [1, "expanded"]
    },
    outputs: {
      expanded: "expandedChange"
    },
    exportAs: ["ngAccordionTrigger"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccordionTrigger, [{
    type: Directive,
    args: [{
      selector: "[ngAccordionTrigger]",
      exportAs: "ngAccordionTrigger",
      host: {
        "[attr.data-active]": "active()",
        "role": "button",
        "[id]": "id()",
        "[attr.aria-expanded]": "expanded()",
        "[attr.aria-controls]": "_pattern.controls()",
        "[attr.aria-disabled]": "_pattern.disabled()",
        "[attr.disabled]": "_pattern.hardDisabled() ? true : null",
        "[attr.tabindex]": "_pattern.tabIndex()"
      }
    }]
  }], null, {
    panel: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "panel",
        required: true
      }]
    }],
    id: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "id",
        required: false
      }]
    }],
    disabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "disabled",
        required: false
      }]
    }],
    expanded: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "expanded",
        required: false
      }]
    }, {
      type: Output,
      args: ["expandedChange"]
    }]
  });
})();
var AccordionGroup = class _AccordionGroup {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  _triggers = contentChildren(AccordionTrigger, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "_triggers"
  } : {}), {
    descendants: true
  }));
  _triggerPatterns = computed(() => this._triggers().map((t) => t._pattern), ...ngDevMode ? [{
    debugName: "_triggerPatterns"
  }] : []);
  textDirection = inject(Directionality).valueSignal;
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : {}), {
    transform: booleanAttribute
  }));
  multiExpandable = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "multiExpandable"
  } : {}), {
    transform: booleanAttribute
  }));
  softDisabled = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "softDisabled"
  } : {}), {
    transform: booleanAttribute
  }));
  wrap = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "wrap"
  } : {}), {
    transform: booleanAttribute
  }));
  _pattern = new AccordionGroupPattern(__spreadProps(__spreadValues({}, this), {
    element: () => this.element,
    activeItem: signal(void 0),
    items: this._triggerPatterns,
    orientation: () => "vertical"
  }));
  expandAll() {
    this._pattern.expandAll();
  }
  collapseAll() {
    this._pattern.collapseAll();
  }
  static \u0275fac = function AccordionGroup_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AccordionGroup)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _AccordionGroup,
    selectors: [["", "ngAccordionGroup", ""]],
    contentQueries: function AccordionGroup_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        \u0275\u0275contentQuerySignal(dirIndex, ctx._triggers, AccordionTrigger, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    },
    hostBindings: function AccordionGroup_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown", function AccordionGroup_keydown_HostBindingHandler($event) {
          return ctx._pattern.onKeydown($event);
        })("pointerdown", function AccordionGroup_pointerdown_HostBindingHandler($event) {
          return ctx._pattern.onPointerdown($event);
        })("focusin", function AccordionGroup_focusin_HostBindingHandler($event) {
          return ctx._pattern.onFocus($event);
        });
      }
    },
    inputs: {
      disabled: [1, "disabled"],
      multiExpandable: [1, "multiExpandable"],
      softDisabled: [1, "softDisabled"],
      wrap: [1, "wrap"]
    },
    exportAs: ["ngAccordionGroup"],
    features: [\u0275\u0275ProvidersFeature([{
      provide: ACCORDION_GROUP,
      useExisting: _AccordionGroup
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccordionGroup, [{
    type: Directive,
    args: [{
      selector: "[ngAccordionGroup]",
      exportAs: "ngAccordionGroup",
      host: {
        "(keydown)": "_pattern.onKeydown($event)",
        "(pointerdown)": "_pattern.onPointerdown($event)",
        "(focusin)": "_pattern.onFocus($event)"
      },
      providers: [{
        provide: ACCORDION_GROUP,
        useExisting: AccordionGroup
      }]
    }]
  }], null, {
    _triggers: [{
      type: ContentChildren,
      args: [forwardRef(() => AccordionTrigger), __spreadProps(__spreadValues({}, {
        descendants: true
      }), {
        isSignal: true
      })]
    }],
    disabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "disabled",
        required: false
      }]
    }],
    multiExpandable: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "multiExpandable",
        required: false
      }]
    }],
    softDisabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "softDisabled",
        required: false
      }]
    }],
    wrap: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "wrap",
        required: false
      }]
    }]
  });
})();
var AccordionContent = class _AccordionContent {
  static \u0275fac = function AccordionContent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AccordionContent)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _AccordionContent,
    selectors: [["ng-template", "ngAccordionContent", ""]],
    features: [\u0275\u0275HostDirectivesFeature([DeferredContent])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccordionContent, [{
    type: Directive,
    args: [{
      selector: "ng-template[ngAccordionContent]",
      hostDirectives: [DeferredContent]
    }]
  }], null, null);
})();

export {
  AccordionPanel,
  AccordionTrigger,
  AccordionGroup,
  AccordionContent
};
//# sourceMappingURL=chunk-MXPMHDD7.js.map
