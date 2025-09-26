export enum EButtonTheme {
  SUCCESS = 'success',
  ERROR = 'error',
}

export type TComponentProps = { text: string; theme: EButtonTheme };
export type TComponentEmits = { (e: 'click'): void };
