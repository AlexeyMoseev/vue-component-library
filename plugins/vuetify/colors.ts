export enum EThemeColors {
  GREEN_LIGHT = 'green-55',
  GREEN_PALER = 'green-75',

  RED_SEMI_LIGHT = 'red-45',
  RED_PALE = 'red-65',
}

type TColorsMap = {
  [key in EThemeColors]: string;
};

export const colors: TColorsMap = {
  [EThemeColors.GREEN_LIGHT]: '#45D44A',
  [EThemeColors.GREEN_PALER]: '#98E79B',

  [EThemeColors.RED_SEMI_LIGHT]: '#E50D00',
  [EThemeColors.RED_PALE]: '#FF574D',
};
