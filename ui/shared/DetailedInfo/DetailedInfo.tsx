import type { GridItemProps, GridProps } from '@chakra-ui/react';
import { Flex, Grid, GridItem, Text } from '@chakra-ui/react';
import React from 'react';

import { Skeleton } from 'toolkit/chakra/skeleton';
import { Hint } from 'toolkit/components/Hint/Hint';
import * as ContainerWithScrollY from 'ui/shared/ContainerWithScrollY';

export const ITEM_VALUE_LINE_HEIGHT = { base: '30px', lg: '32px' };

// Tickr details card: white raised card, label/value rows split by 1px dividers that run edge to edge.
// Rows pull themselves out by the card padding (negative margin) so dividers span the full card width,
// while any custom grid items placed in the container stay inset.
const CARD_PX = { base: '16px', lg: '22px' };
const CARD_PX_NEGATIVE = { base: '-16px', lg: '-22px' };
const ROW_PY = { base: '6px', lg: '9px' };

export const Container = (props: GridProps) => {
  return (
    <Grid
      columnGap={ 0 }
      rowGap={ 0 }
      templateColumns={{ base: 'minmax(0, 1fr)', lg: 'max-content minmax(728px, auto)' }}
      textStyle="sm"
      bg="bg.raised"
      borderWidth="1px"
      borderColor="border.raised"
      borderRadius="lg"
      px={ CARD_PX }
      // keeps a trailing non-row item (e.g. the "View details" link) off the card's bottom edge
      pb={ 3 }
      // the first row's top divider is pulled 1px above the content box and clipped away
      overflow="clip"
      { ...props }
    />
  );
};

interface ItemLabelProps extends GridItemProps {
  hint?: React.ReactNode;
  children: React.ReactNode;
  isLoading?: boolean;
  id?: string;
  hasScroll?: boolean;
}

const ItemLabelScrollText = () => (
  <Text fontWeight={ 500 } color="text.secondary" textStyle="xs" className="note" textAlign="right">
    Scroll to see more
  </Text>
);

export const ItemLabel = ({ hint, children, isLoading, id, hasScroll, ...rest }: ItemLabelProps) => {
  return (
    <GridItem
      id={ id }
      minH={ ITEM_VALUE_LINE_HEIGHT }
      mt="-1px"
      ml={ CARD_PX_NEGATIVE }
      mr={{ base: CARD_PX_NEGATIVE.base, lg: 0 }}
      pl={ CARD_PX }
      pr={{ base: CARD_PX.base, lg: 4 }}
      pt={ ROW_PY }
      pb={{ base: 0, lg: ROW_PY.lg }}
      borderTopWidth="1px"
      borderColor="border.subtle"
      color="text.secondary"
      { ...rest }
    >
      <Flex columnGap={{ base: 1, lg: 2 }} alignItems="flex-start" w="100%">
        { hint && <Hint label={ hint } isLoading={ isLoading } my={{ base: '5px', lg: '6px' }}/> }
        <Skeleton loading={ isLoading } fontWeight={{ base: 500, lg: 400 }} py={{ base: '5px', lg: '6px' }} flexGrow={ 1 }>
          { children }
          { hasScroll && <ItemLabelScrollText/> }
        </Skeleton>
      </Flex>
    </GridItem>
  );
};

interface ItemValueProps extends GridItemProps {
  children: React.ReactNode;
  multiRow?: boolean;
}

export const ItemValue = ({ children, multiRow = false, ...rest }: ItemValueProps) => {
  return (
    <GridItem
      display="flex"
      alignItems="center"
      mt={{ base: 0, lg: '-1px' }}
      mr={ CARD_PX_NEGATIVE }
      pl={{ base: 6, lg: 0 }}
      pr={ CARD_PX }
      pt={{ base: 0, lg: ROW_PY.lg }}
      pb={ ROW_PY }
      borderTopWidth={{ base: 0, lg: '1px' }}
      borderColor="border.subtle"
      minH={ ITEM_VALUE_LINE_HEIGHT }
      whiteSpace="nowrap"
      { ...(multiRow ? {
        flexWrap: 'wrap',
        lineHeight: ITEM_VALUE_LINE_HEIGHT,
      } : {}) }
      { ...rest }
    >
      { children }
    </GridItem>
  );
};

export const ItemValueWithScroll = ({ children, gradientHeight, onScrollVisibilityChange, ...rest }: ContainerWithScrollY.Props) => {
  return (
    <ItemValue position="relative" >
      <ContainerWithScrollY.default
        { ...rest }
        gradientHeight={ gradientHeight }
        onScrollVisibilityChange={ onScrollVisibilityChange }
      >
        { children }
      </ContainerWithScrollY.default>
    </ItemValue>
  );
};

export const ItemDivider = (props: GridItemProps) => {
  const { colSpan = { base: undefined, lg: 2 }, ...rest } = props;
  // section break inside the details card: a full-bleed 8px band in the page colour
  return (
    <GridItem
      colSpan={ colSpan }
      mx={ CARD_PX_NEGATIVE }
      h={ 2 }
      bg="bg.subtle"
      { ...rest }
    />
  );
};
