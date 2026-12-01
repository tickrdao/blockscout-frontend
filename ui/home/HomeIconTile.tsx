import { Box } from '@chakra-ui/react';
import React from 'react';

import { Skeleton } from 'toolkit/chakra/skeleton';

export const HOME_ICONS = {
  total_blocks: '/static/tickr/home/total-blocks.svg',
  total_txs: '/static/tickr/home/total-txs.svg',
  wallet_addresses: '/static/tickr/home/total-addresses.svg',
  average_block_time: '/static/tickr/home/avg-block-time.svg',
  block: '/static/tickr/home/block.svg',
  tx: '/static/tickr/home/tx.svg',
} as const;

interface Props {
  // Path of a single-colour SVG; it is used as a mask so the colour comes from tokens.
  readonly src?: string;
  readonly variant: 'brand' | 'neutral';
  readonly isLoading?: boolean;
  // Fallback content (e.g. an IconSvg) when no Tickr icon exists for the item.
  readonly children?: React.ReactNode;
}

// 36px rounded tile with a 20px stroke icon (Figma metric chips and list-row icons).
export const HomeIconTile = ({ src, variant, isLoading, children }: Props) => {
  const isBrand = variant === 'brand';
  return (
    <Skeleton loading={ isLoading } borderRadius="md" flexShrink={ 0 }>
      <Box
        p={ 2 }
        borderRadius="md"
        bgColor={ isBrand ? 'bg.brand.subtle' : 'bg.subtle' }
        borderWidth={ isBrand ? '1px' : 0 }
        borderStyle="solid"
        borderColor="border.brand.subtle"
        color={ isBrand ? 'icon.brand' : 'text.tertiary' }
        aria-hidden="true"
      >
        { src ? (
          <Box
            boxSize={ 5 }
            bgColor="currentColor"
            maskImage={ `url(${ src })` }
            maskSize="contain"
            maskRepeat="no-repeat"
            maskPosition="center"
          />
        ) : children }
      </Box>
    </Skeleton>
  );
};
