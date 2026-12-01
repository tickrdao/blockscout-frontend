import config from 'configs/app';
import { HEADER_DESKTOP_HEIGHT, HEADER_DESKTOP_OFFSET } from 'ui/shared/layout/utils';

// In the horizontal navigation layout the desktop header floats over the page (sticky, 12px inset + 74px bar),
// so page-level sticky elements (action bars, tabs lists) must stick right below it instead of at the viewport top.
// Mobile and the vertical layout keep sticking at 0.
export const STICKY_TOP_DESKTOP = config.UI.navigation.layout === 'horizontal' ? HEADER_DESKTOP_OFFSET + HEADER_DESKTOP_HEIGHT : 0;
export const STICKY_TOP = 'var(--sticky-top)';

const stickyTop = {
  ':root': {
    '--sticky-top': { base: '0px', lg: `${ STICKY_TOP_DESKTOP }px` },
  },
};

export default stickyTop;
