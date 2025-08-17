declare module "three/examples/jsm/loaders/EXRLoader" {
  import { Loader, DataTexture } from "three";
  export class EXRLoader extends Loader {
    constructor(manager?: any);
    load(
      url: string,
      onLoad: (texture: DataTexture) => void,
      onProgress?: (event: ProgressEvent) => void,
      onError?: (event: ErrorEvent) => void
    ): void;
    setDataType(dataType: number): this;
  }
}
