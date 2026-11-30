import { defineSlotRecipe } from '@chakra-ui/react';

export const recipe = defineSlotRecipe({
  slots: [ 'root', 'row', 'cell', 'columnHeader', 'caption', 'footer', 'body', 'header' ],
  base: {
    root: {
      tableLayout: 'fixed',
      fontVariant: 'normal',
      fontVariantLigatures: 'no-contextual',
      borderCollapse: 'collapse',
      width: 'full',
      textAlign: 'start',
      verticalAlign: 'top',
      overflow: 'unset',
    },
    cell: {
      textAlign: 'start',
      alignItems: 'center',
      verticalAlign: 'top',
      fontWeight: 'normal',
    },
    // Tickr column header: uppercase IBM Plex Mono eyebrow.
    // Currency units ("tTICKR") are case-sensitive: wrap them in an element with `data-unit` to opt out of the uppercase transform.
    columnHeader: {
      textStyle: 'eyebrow',
      textAlign: 'start',
      '& [data-unit]': {
        textTransform: 'none',
      },
    },
  },

  variants: {
    variant: {
      line: {
        columnHeader: {
          color: 'table.header.fg',
          backgroundColor: 'table.header.bg',
          borderBottomWidth: '1px',
          borderColor: 'table.header.border',
          // sortable / toggle headers render a Link: keep the header colour, signal interactivity on hover only
          '& .chakra-link': {
            color: 'table.header.fg',
            _hover: {
              color: 'table.header.fg.hover',
            },
          },
        },
        cell: {
          borderBottomWidth: '1px',
          borderColor: 'table.row.divider',
        },
        row: {
          bg: 'table.row.bg',
        },
      },
    },

    size: {
      md: {
        root: {
          fontSize: 'sm',
        },
        columnHeader: {
          px: 4,
          py: 3,
          _first: {
            pl: '22px',
          },
          _last: {
            pr: '22px',
          },
        },
        cell: {
          px: 4,
          py: 4,
          _first: {
            pl: '22px',
          },
          _last: {
            pr: '22px',
          },
        },
      },
    },
  },

  defaultVariants: {
    variant: 'line',
    size: 'md',
  },
});
