import colors from './colors';
import radius from './radius';
import spacing from './spacing';
import typography from './typography';

const theme = {
  colors,
  typography,
  spacing,
  radius,
};

export type Theme = typeof theme;
export default theme;
