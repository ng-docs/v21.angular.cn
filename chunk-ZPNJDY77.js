import {
  InjectionToken,
  init_core
} from "./chunk-Z4P4KNOJ.js";

// src/app/editor/code-editor/workers/factory-provider.ts
init_core();
/*!
 * @license
 * Copyright Google LLC All Rights Reserved.
 *
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://angular.dev/license
 */
var TYPESCRIPT_VFS_WORKER_FACTORY = new InjectionToken("TYPESCRIPT_VFS_WORKER_FACTORY");
function createTypescriptVfsWorker() {
  return new Worker(new URL("worker-B7YSQST3.js", import.meta.url), {
    type: "module"
  });
}
var TYPESCRIPT_VFS_WORKER_PROVIDER = {
  provide: TYPESCRIPT_VFS_WORKER_FACTORY,
  useValue: createTypescriptVfsWorker
};

export {
  TYPESCRIPT_VFS_WORKER_FACTORY,
  TYPESCRIPT_VFS_WORKER_PROVIDER
};
//# sourceMappingURL=chunk-ZPNJDY77.js.map
