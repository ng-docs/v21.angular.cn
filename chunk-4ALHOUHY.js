import {
  List
} from "./chunk-YPWB45Z3.js";
import {
  KeyboardEventManager,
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

// node_modules/@angular/aria/fesm2022/toolbar.mjs
init_core();
init_core();

// node_modules/@angular/aria/fesm2022/_toolbar-widget-group-chunk.mjs
var ToolbarPattern = class {
  inputs;
  listBehavior;
  orientation;
  softDisabled;
  disabled = computed2(() => this.listBehavior.disabled());
  tabIndex = computed2(() => this.listBehavior.tabIndex());
  activeDescendant = computed2(() => this.listBehavior.activeDescendant());
  activeItem = () => this.listBehavior.inputs.activeItem();
  _prevKey = computed2(() => {
    if (this.inputs.orientation() === "vertical") {
      return "ArrowUp";
    }
    return this.inputs.textDirection() === "rtl" ? "ArrowRight" : "ArrowLeft";
  });
  _nextKey = computed2(() => {
    if (this.inputs.orientation() === "vertical") {
      return "ArrowDown";
    }
    return this.inputs.textDirection() === "rtl" ? "ArrowLeft" : "ArrowRight";
  });
  _altPrevKey = computed2(() => {
    if (this.inputs.orientation() === "vertical") {
      return this.inputs.textDirection() === "rtl" ? "ArrowRight" : "ArrowLeft";
    }
    return "ArrowUp";
  });
  _altNextKey = computed2(() => {
    if (this.inputs.orientation() === "vertical") {
      return this.inputs.textDirection() === "rtl" ? "ArrowLeft" : "ArrowRight";
    }
    return "ArrowDown";
  });
  _keydown = computed2(() => {
    const manager = new KeyboardEventManager();
    return manager.on(this._nextKey, () => this.listBehavior.next(), {
      ignoreRepeat: false
    }).on(this._prevKey, () => this.listBehavior.prev(), {
      ignoreRepeat: false
    }).on(this._altNextKey, () => this._groupNext(), {
      ignoreRepeat: false
    }).on(this._altPrevKey, () => this._groupPrev(), {
      ignoreRepeat: false
    }).on(" ", () => this.select()).on("Enter", () => this.select()).on("Home", () => this.listBehavior.first()).on("End", () => this.listBehavior.last());
  });
  _groupNext() {
    const currGroup = this.inputs.activeItem()?.group();
    const nextGroup = this.listBehavior.navigationBehavior.peekNext()?.group();
    if (!currGroup) {
      return;
    }
    if (currGroup !== nextGroup) {
      this.listBehavior.goto(this.listBehavior.navigationBehavior.peekFirst({
        items: currGroup.inputs.items()
      }));
      return;
    }
    this.listBehavior.next();
  }
  _groupPrev() {
    const currGroup = this.inputs.activeItem()?.group();
    const nextGroup = this.listBehavior.navigationBehavior.peekPrev()?.group();
    if (!currGroup) {
      return;
    }
    if (currGroup !== nextGroup) {
      this.listBehavior.goto(this.listBehavior.navigationBehavior.peekLast({
        items: currGroup.inputs.items()
      }));
      return;
    }
    this.listBehavior.prev();
  }
  _goto(e) {
    const item = this.inputs.getItem(e.target);
    if (item) {
      this.listBehavior.goto(item);
      this.select();
    }
  }
  select() {
    const group = this.inputs.activeItem()?.group();
    if (!group?.multi()) {
      group?.inputs.items().forEach((i) => this.listBehavior.deselect(i));
    }
    this.listBehavior.toggle();
  }
  constructor(inputs) {
    this.inputs = inputs;
    this.orientation = inputs.orientation;
    this.softDisabled = inputs.softDisabled;
    this.listBehavior = new List(__spreadProps(__spreadValues({}, inputs), {
      multi: () => true,
      focusMode: () => "roving",
      selectionMode: () => "explicit",
      typeaheadDelay: () => 0
    }));
  }
  onKeydown(event) {
    if (this.disabled()) return;
    this._keydown().handle(event);
  }
  onPointerdown(event) {
    event.preventDefault();
  }
  onClick(event) {
    if (this.disabled() || event.pointerType === "") return;
    this._goto(event);
  }
  setDefaultState() {
    const firstItem = this.listBehavior.navigationBehavior.peekFirst({
      items: this.inputs.items()
    });
    if (firstItem) {
      this.inputs.activeItem.set(firstItem);
    }
  }
};
var ToolbarWidgetPattern = class {
  inputs;
  id = () => this.inputs.id();
  element = () => this.inputs.element();
  disabled = () => this.inputs.disabled() || this.group()?.disabled() || false;
  group = () => this.inputs.group();
  toolbar = () => this.inputs.toolbar();
  tabIndex = computed2(() => this.toolbar().listBehavior.getItemTabindex(this));
  searchTerm = () => "";
  value = () => this.inputs.value();
  selectable = () => true;
  index = computed2(() => this.toolbar().inputs.items().indexOf(this) ?? -1);
  selected = computed2(() => this.toolbar().listBehavior.inputs.values().includes(this.value()));
  active = computed2(() => this.toolbar().activeItem() === this);
  constructor(inputs) {
    this.inputs = inputs;
  }
};
var ToolbarWidgetGroupPattern = class {
  inputs;
  disabled = () => this.inputs.disabled();
  toolbar = () => this.inputs.toolbar();
  multi = () => this.inputs.multi();
  searchTerm = () => "";
  value = () => "";
  selectable = () => true;
  element = () => void 0;
  constructor(inputs) {
    this.inputs = inputs;
  }
};

// node_modules/@angular/aria/fesm2022/toolbar.mjs
var TOOLBAR_WIDGET_GROUP = new InjectionToken("TOOLBAR_WIDGET_GROUP");
function sortDirectives(a, b) {
  return (a.element.compareDocumentPosition(b.element) & Node.DOCUMENT_POSITION_PRECEDING) > 0 ? 1 : -1;
}
var Toolbar = class _Toolbar {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  _widgets = signal(/* @__PURE__ */ new Set(), ...ngDevMode ? [{
    debugName: "_widgets"
  }] : []);
  textDirection = inject(Directionality).valueSignal;
  _itemPatterns = computed(() => [...this._widgets()].sort(sortDirectives).map((widget) => widget._pattern), ...ngDevMode ? [{
    debugName: "_itemPatterns"
  }] : []);
  orientation = input("horizontal", ...ngDevMode ? [{
    debugName: "orientation"
  }] : []);
  softDisabled = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "softDisabled"
  } : {}), {
    transform: booleanAttribute
  }));
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : {}), {
    transform: booleanAttribute
  }));
  wrap = input(true, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "wrap"
  } : {}), {
    transform: booleanAttribute
  }));
  values = model([], ...ngDevMode ? [{
    debugName: "values"
  }] : []);
  _pattern = new ToolbarPattern(__spreadProps(__spreadValues({}, this), {
    items: this._itemPatterns,
    activeItem: signal(void 0),
    textDirection: this.textDirection,
    element: () => this._elementRef.nativeElement,
    getItem: (e) => this._getItem(e),
    values: this.values
  }));
  _hasBeenFocused = signal(false, ...ngDevMode ? [{
    debugName: "_hasBeenFocused"
  }] : []);
  constructor() {
    afterRenderEffect(() => {
      if (!this._hasBeenFocused()) {
        this._pattern.setDefaultState();
      }
    });
  }
  _onFocus() {
    this._hasBeenFocused.set(true);
  }
  _register(widget) {
    const widgets = this._widgets();
    if (!widgets.has(widget)) {
      widgets.add(widget);
      this._widgets.set(new Set(widgets));
    }
  }
  _unregister(widget) {
    const widgets = this._widgets();
    if (widgets.delete(widget)) {
      this._widgets.set(new Set(widgets));
    }
  }
  _getItem(element) {
    return this._itemPatterns().find((item) => item.element()?.contains(element));
  }
  static \u0275fac = function Toolbar_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Toolbar)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _Toolbar,
    selectors: [["", "ngToolbar", ""]],
    hostAttrs: ["role", "toolbar"],
    hostVars: 3,
    hostBindings: function Toolbar_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("keydown", function Toolbar_keydown_HostBindingHandler($event) {
          return ctx._pattern.onKeydown($event);
        })("click", function Toolbar_click_HostBindingHandler($event) {
          return ctx._pattern.onClick($event);
        })("pointerdown", function Toolbar_pointerdown_HostBindingHandler($event) {
          return ctx._pattern.onPointerdown($event);
        })("focusin", function Toolbar_focusin_HostBindingHandler() {
          return ctx._onFocus();
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("tabindex", ctx._pattern.tabIndex())("aria-disabled", ctx._pattern.disabled())("aria-orientation", ctx._pattern.orientation());
      }
    },
    inputs: {
      orientation: [1, "orientation"],
      softDisabled: [1, "softDisabled"],
      disabled: [1, "disabled"],
      wrap: [1, "wrap"],
      values: [1, "values"]
    },
    outputs: {
      values: "valuesChange"
    },
    exportAs: ["ngToolbar"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Toolbar, [{
    type: Directive,
    args: [{
      selector: "[ngToolbar]",
      exportAs: "ngToolbar",
      host: {
        "role": "toolbar",
        "[attr.tabindex]": "_pattern.tabIndex()",
        "[attr.aria-disabled]": "_pattern.disabled()",
        "[attr.aria-orientation]": "_pattern.orientation()",
        "(keydown)": "_pattern.onKeydown($event)",
        "(click)": "_pattern.onClick($event)",
        "(pointerdown)": "_pattern.onPointerdown($event)",
        "(focusin)": "_onFocus()"
      }
    }]
  }], () => [], {
    orientation: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "orientation",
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
    disabled: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "disabled",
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
    }],
    values: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "values",
        required: false
      }]
    }, {
      type: Output,
      args: ["valuesChange"]
    }]
  });
})();
var ToolbarWidget = class _ToolbarWidget {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  _toolbar = inject(Toolbar);
  id = input(inject(_IdGenerator).getId("ng-toolbar-widget-", true), ...ngDevMode ? [{
    debugName: "id"
  }] : []);
  _toolbarPattern = computed(() => this._toolbar._pattern, ...ngDevMode ? [{
    debugName: "_toolbarPattern"
  }] : []);
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : {}), {
    transform: booleanAttribute
  }));
  hardDisabled = computed(() => this._pattern.disabled() && !this._toolbar.softDisabled(), ...ngDevMode ? [{
    debugName: "hardDisabled"
  }] : []);
  _group = inject(TOOLBAR_WIDGET_GROUP, {
    optional: true
  });
  value = input.required(...ngDevMode ? [{
    debugName: "value"
  }] : []);
  active = computed(() => this._pattern.active(), ...ngDevMode ? [{
    debugName: "active"
  }] : []);
  selected = () => this._pattern.selected();
  _groupPattern = () => this._group?._pattern;
  _pattern = new ToolbarWidgetPattern(__spreadProps(__spreadValues({}, this), {
    group: this._groupPattern,
    toolbar: this._toolbarPattern,
    id: this.id,
    value: this.value,
    element: () => this.element
  }));
  ngOnInit() {
    this._toolbar._register(this);
  }
  ngOnDestroy() {
    this._toolbar._unregister(this);
  }
  static \u0275fac = function ToolbarWidget_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ToolbarWidget)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _ToolbarWidget,
    selectors: [["", "ngToolbarWidget", ""]],
    hostVars: 6,
    hostBindings: function ToolbarWidget_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275domProperty("id", ctx._pattern.id());
        \u0275\u0275attribute("data-active", ctx.active())("tabindex", ctx._pattern.tabIndex())("inert", ctx.hardDisabled() ? true : null)("disabled", ctx.hardDisabled() ? true : null)("aria-disabled", ctx._pattern.disabled());
      }
    },
    inputs: {
      id: [1, "id"],
      disabled: [1, "disabled"],
      value: [1, "value"]
    },
    exportAs: ["ngToolbarWidget"]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ToolbarWidget, [{
    type: Directive,
    args: [{
      selector: "[ngToolbarWidget]",
      exportAs: "ngToolbarWidget",
      host: {
        "[attr.data-active]": "active()",
        "[attr.tabindex]": "_pattern.tabIndex()",
        "[attr.inert]": "hardDisabled() ? true : null",
        "[attr.disabled]": "hardDisabled() ? true : null",
        "[attr.aria-disabled]": "_pattern.disabled()",
        "[id]": "_pattern.id()"
      }
    }]
  }], null, {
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
    value: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "value",
        required: true
      }]
    }]
  });
})();
var ToolbarWidgetGroup = class _ToolbarWidgetGroup {
  _elementRef = inject(ElementRef);
  element = this._elementRef.nativeElement;
  _toolbar = inject(Toolbar, {
    optional: true
  });
  _widgets = contentChildren(ToolbarWidget, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "_widgets"
  } : {}), {
    descendants: true
  }));
  _toolbarPattern = computed(() => this._toolbar?._pattern, ...ngDevMode ? [{
    debugName: "_toolbarPattern"
  }] : []);
  disabled = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "disabled"
  } : {}), {
    transform: booleanAttribute
  }));
  _itemPatterns = () => this._widgets().map((w) => w._pattern);
  multi = input(false, __spreadProps(__spreadValues({}, ngDevMode ? {
    debugName: "multi"
  } : {}), {
    transform: booleanAttribute
  }));
  _pattern = new ToolbarWidgetGroupPattern(__spreadProps(__spreadValues({}, this), {
    items: this._itemPatterns,
    toolbar: this._toolbarPattern
  }));
  static \u0275fac = function ToolbarWidgetGroup_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ToolbarWidgetGroup)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _ToolbarWidgetGroup,
    selectors: [["", "ngToolbarWidgetGroup", ""]],
    contentQueries: function ToolbarWidgetGroup_ContentQueries(rf, ctx, dirIndex) {
      if (rf & 1) {
        \u0275\u0275contentQuerySignal(dirIndex, ctx._widgets, ToolbarWidget, 5);
      }
      if (rf & 2) {
        \u0275\u0275queryAdvance();
      }
    },
    inputs: {
      disabled: [1, "disabled"],
      multi: [1, "multi"]
    },
    exportAs: ["ngToolbarWidgetGroup"],
    features: [\u0275\u0275ProvidersFeature([{
      provide: TOOLBAR_WIDGET_GROUP,
      useExisting: _ToolbarWidgetGroup
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ToolbarWidgetGroup, [{
    type: Directive,
    args: [{
      selector: "[ngToolbarWidgetGroup]",
      exportAs: "ngToolbarWidgetGroup",
      providers: [{
        provide: TOOLBAR_WIDGET_GROUP,
        useExisting: ToolbarWidgetGroup
      }]
    }]
  }], null, {
    _widgets: [{
      type: ContentChildren,
      args: [forwardRef(() => ToolbarWidget), __spreadProps(__spreadValues({}, {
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
    multi: [{
      type: Input,
      args: [{
        isSignal: true,
        alias: "multi",
        required: false
      }]
    }]
  });
})();

export {
  Toolbar,
  ToolbarWidget,
  ToolbarWidgetGroup
};
//# sourceMappingURL=chunk-4ALHOUHY.js.map
