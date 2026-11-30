import config from 'configs/app';

const maxWidthVerticalNavigation = config.UI.maxContentWidth ? 1_920 : 10_000;
const maxWidthHorizontalNavigation = config.UI.maxContentWidth ? 1_280 : 10_000;

export const CONTENT_MAX_WIDTH = config.UI.navigation.layout === 'horizontal' ? maxWidthHorizontalNavigation : maxWidthVerticalNavigation;

// The horizontal layout has no top bar: the desktop header floats 12px below the viewport top
// and reserves 74px of flow (Figma "Header spacer"), the mobile header is a 56px bar inset by 8px.
export const TOP_BAR_HEIGHT = config.UI.navigation.layout === 'horizontal' ? 0 : 36;
export const HEADER_DESKTOP_OFFSET = 12;
export const HEADER_DESKTOP_HEIGHT = 74;
export const HEADER_DESKTOP_SPACER = config.UI.navigation.layout === 'horizontal' ? HEADER_DESKTOP_HEIGHT : 0;
export const HEADER_MOBILE_INSET = 8;
export const HEADER_MOBILE_BAR_HEIGHT = 56;
export const HEADER_MOBILE_HEIGHT = HEADER_MOBILE_BAR_HEIGHT + HEADER_MOBILE_INSET;
