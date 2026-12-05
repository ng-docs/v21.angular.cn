import {
  EventManager,
  Modifier,
  hasModifiers
} from "./chunk-FOG7UO3T.js";
import {
  __spreadValues
} from "./chunk-R327OCYJ.js";

// node_modules/@angular/aria/fesm2022/_pointer-event-manager-chunk.mjs
var MouseButton;
(function(MouseButton2) {
  MouseButton2[MouseButton2["Main"] = 0] = "Main";
  MouseButton2[MouseButton2["Auxiliary"] = 1] = "Auxiliary";
  MouseButton2[MouseButton2["Secondary"] = 2] = "Secondary";
})(MouseButton || (MouseButton = {}));
var PointerEventManager = class extends EventManager {
  options = {
    preventDefault: false,
    stopPropagation: false
  };
  on(...args) {
    const {
      button,
      handler,
      modifiers
    } = this._normalizeInputs(...args);
    this.configs.push(__spreadValues({
      handler,
      matcher: (event) => this._isMatch(event, button, modifiers)
    }, this.options));
    return this;
  }
  _normalizeInputs(...args) {
    if (args.length === 3) {
      return {
        button: args[0],
        modifiers: args[1],
        handler: args[2]
      };
    }
    if (args.length === 2) {
      return {
        button: MouseButton.Main,
        modifiers: args[0],
        handler: args[1]
      };
    }
    return {
      button: MouseButton.Main,
      modifiers: Modifier.None,
      handler: args[0]
    };
  }
  _isMatch(event, button, modifiers) {
    return button === (event.button ?? 0) && hasModifiers(event, modifiers);
  }
};

export {
  PointerEventManager
};
//# sourceMappingURL=chunk-BODWXLDW.js.map
