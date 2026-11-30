import type { BoxProps } from '@chakra-ui/react';
import { Box, Flex } from '@chakra-ui/react';
import React from 'react';

import { Heading } from 'toolkit/chakra/heading';
import { Link } from 'toolkit/chakra/link';
import { Skeleton } from 'toolkit/chakra/skeleton';

// Horizontal padding shared by card headers and list rows (Figma: 22px).
export const HOME_CARD_PX = { base: 4, lg: '22px' };

export const HomeCard = ({ children, ...rest }: BoxProps) => {
  return (
    <Box
      bgColor="bg.raised"
      borderWidth="1px"
      borderStyle="solid"
      borderColor="border.raised"
      borderRadius="lg"
      overflow="hidden"
      display="flex"
      flexDirection="column"
      minW={ 0 }
      { ...rest }
    >
      { children }
    </Box>
  );
};

interface HeaderProps {
  readonly title: React.ReactNode;
  readonly titleExtra?: React.ReactNode;
  readonly meta?: React.ReactNode;
  readonly right?: React.ReactNode;
}

export const HomeCardHeader = ({ title, titleExtra, meta, right }: HeaderProps) => {
  return (
    <Flex
      alignItems="center"
      justifyContent="space-between"
      columnGap={ 3 }
      px={ HOME_CARD_PX }
      py={ 4 }
      borderBottomWidth="1px"
      borderBottomStyle="solid"
      borderBottomColor="border.subtle"
    >
      <Box minW={ 0 }>
        <Flex alignItems="center" columnGap={ 2 }>
          <Heading as="h2" textStyle="heading.sm" fontWeight={ 500 }>{ title }</Heading>
          { titleExtra }
        </Flex>
        { meta }
      </Box>
      { right }
    </Flex>
  );
};

interface ViewAllProps {
  readonly href: string;
  readonly loading?: boolean;
  readonly ariaLabel?: string;
}

export const HomeViewAllLink = ({ href, loading, ariaLabel }: ViewAllProps) => {
  return (
    <Skeleton loading={ loading } borderRadius="full" flexShrink={ 0 }>
      <Link variant="pill" href={ href } aria-label={ ariaLabel } whiteSpace="nowrap">
        View All
        <span aria-hidden="true">→</span>
      </Link>
    </Skeleton>
  );
};

export const HomeCardEmpty = ({ children }: { readonly children: React.ReactNode }) => {
  return (
    <Box px={ HOME_CARD_PX } py={ 4 } textStyle="sm" color="text.secondary">{ children }</Box>
  );
};
