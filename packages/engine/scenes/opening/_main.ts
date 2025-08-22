import * as PIXI from 'pixi.js';
import type { IDiContainer } from '../../util/di-container';
import type { IScene } from '../scene-engine';

export const openingScene = (di: IDiContainer): IScene => {
  const assetLoader = di.assetLoader();
  const gameRef = di.gameRef();
  const appRef = di.appRef();
  const container = new PIXI.Container();
  const camera = di.camera();

  return {
    load: async () => {
      await assetLoader.preload('bunny');
      gameRef.addChild(container);
      for (let i = 0; i < 25; i++) {
        const bunny = assetLoader.createSprite('bunny');
        bunny.x = (i % 5) * 40;
        bunny.y = Math.floor(i / 5) * 40;
        container.addChild(bunny);
      }

      container.x = appRef.screen.width / 2;
      container.y = appRef.screen.height / 2;
      container.pivot.x = container.width / 2;
      container.pivot.y = container.height / 2;
    },

    update: (delta: number) => {
      container.rotation -= 0.1 * delta;
      camera.follow(container);
    },

    dispose: () => {},
  };
};
