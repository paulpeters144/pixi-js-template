export interface IGameConstants {
  virtualGameWidth: number;
  virtualGameHeight: number;
}

export const getGameConstants = (): IGameConstants => {
  return {
    virtualGameWidth: 480,
    virtualGameHeight: 260,
  };
};
