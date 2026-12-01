import type { ThemingConfig } from '@chakra-ui/react';

import type { ExcludeUndefined } from 'types/utils';

import config from 'configs/app';

export const BODY_TYPEFACE = config.UI.fonts.body?.name ?? 'Inter, InterFallback';
export const HEADING_TYPEFACE = config.UI.fonts.heading?.name ?? 'Poppins';

// IBM Plex Mono faces ship in the same stylesheet as the body font (public/static/tickr/fonts/fonts.css)
export const MONO_TYPEFACE = 'Tickr IBM Plex Mono';

export const fonts: ExcludeUndefined<ThemingConfig['tokens']>['fonts'] = {
  heading: { value: `${ HEADING_TYPEFACE }, sans-serif` },
  body: { value: `${ BODY_TYPEFACE }, sans-serif` },
  mono: { value: `"${ MONO_TYPEFACE }", ui-monospace, SFMono-Regular, Menlo, monospace` },
};

export const textStyles: ThemingConfig['textStyles'] = {
  heading: {
    // Tickr Heading-L
    xl: {
      value: {
        fontSize: '28px',
        lineHeight: '36px',
        fontWeight: '400',
        letterSpacing: '-0.01em',
        fontFamily: 'heading',
      },
    },
    // Tickr Heading-M
    lg: {
      value: {
        fontSize: '24px',
        lineHeight: '32px',
        fontWeight: '400',
        letterSpacing: '-0.005em',
        fontFamily: 'heading',
      },
    },
    md: {
      value: {
        fontSize: '18px',
        lineHeight: '24px',
        fontWeight: '500',
        fontFamily: 'heading',
      },
    },
    sm: {
      value: {
        fontSize: '16px',
        lineHeight: '24px',
        fontWeight: '500',
        fontFamily: 'heading',
      },
    },
    xs: {
      value: {
        fontSize: '14px',
        lineHeight: '20px',
        fontWeight: '600',
        fontFamily: 'heading',
      },
    },
  },
  // Tickr hero / display heading (homepage banner title)
  display: {
    md: {
      value: {
        fontSize: '36px',
        lineHeight: '44px',
        fontWeight: '400',
        letterSpacing: '-0.015em',
        fontFamily: 'heading',
      },
    },
  },
  // IBM Plex Mono figures: metric values (Tickr Num-L/M/S)
  numeric: {
    lg: {
      value: {
        fontSize: '32px',
        lineHeight: '36px',
        fontWeight: '500',
        letterSpacing: '-0.02em',
        fontFamily: 'mono',
      },
    },
    md: {
      value: {
        fontSize: '22px',
        lineHeight: '28px',
        fontWeight: '500',
        letterSpacing: '-0.015em',
        fontFamily: 'mono',
      },
    },
    sm: {
      value: {
        fontSize: '18px',
        lineHeight: '24px',
        fontWeight: '500',
        letterSpacing: '-0.01em',
        fontFamily: 'mono',
      },
    },
  },
  // IBM Plex Mono identifiers: hashes, addresses, block numbers (Tickr Data-M / Data-S)
  mono: {
    md: {
      value: {
        fontSize: '14px',
        lineHeight: '20px',
        fontWeight: '400',
        fontFamily: 'mono',
      },
    },
    sm: {
      value: {
        fontSize: '12px',
        lineHeight: '18px',
        fontWeight: '400',
        fontFamily: 'mono',
      },
    },
    xs: {
      value: {
        fontSize: '11px',
        lineHeight: '16px',
        fontWeight: '400',
        fontFamily: 'mono',
      },
    },
  },
  // uppercase mono labels: table column headers, footer section titles (Tickr Eyebrow-M)
  eyebrow: {
    value: {
      fontSize: '11px',
      lineHeight: '16px',
      fontWeight: '500',
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      fontFamily: 'mono',
    },
  },
  text: {
    xl: {
      value: {
        fontSize: '20px',
        lineHeight: '28px',
        fontWeight: '400',
        fontFamily: 'body',
      },
    },
    md: {
      value: {
        fontSize: '16px',
        lineHeight: '24px',
        fontWeight: '400',
        fontFamily: 'body',
      },
    },
    sm: {
      value: {
        fontSize: '14px',
        lineHeight: '20px',
        fontWeight: '400',
        fontFamily: 'body',
      },
    },
    xs: {
      value: {
        fontSize: '12px',
        lineHeight: '16px',
        fontWeight: '400',
        fontFamily: 'body',
      },
    },
  },
};
