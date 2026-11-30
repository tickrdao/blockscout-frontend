import { Box, Flex } from '@chakra-ui/react';
import React from 'react';

import { route } from 'nextjs-routes';

import { Link } from 'toolkit/chakra/link';
import { Skeleton } from 'toolkit/chakra/skeleton';
import { Hint } from 'toolkit/components/Hint/Hint';
import { TruncatedText } from 'toolkit/components/truncation/TruncatedText';
import IconSvg from 'ui/shared/IconSvg';

import { HOME_ICONS, HomeIconTile } from './HomeIconTile';
import type { HomeStatsItem } from './utils';

interface Props extends HomeStatsItem {
  readonly gridColumn?: string;
}

const getIconSrc = (id: HomeStatsItem['id']): string | undefined => {
  return id in HOME_ICONS ? HOME_ICONS[id as keyof typeof HOME_ICONS] : undefined;
};

// Tickr metric card: label top-left, tinted icon chip top-right, large mono value below.
export const HomeStatsCard = ({ id, icon, label, value, hint, href, isLoading, isFallback, gridColumn }: Props) => {
  const card = (
    <Flex
      flexDir="column"
      justifyContent="space-between"
      rowGap={ 4 }
      h="100%"
      px={{ base: 4, lg: '22px' }}
      py={{ base: 4, lg: 5 }}
      bgColor="bg.raised"
      borderWidth="1px"
      borderStyle="solid"
      borderColor="border.raised"
      borderRadius="lg"
      transitionProperty="border-color"
      transitionDuration="normal"
      _hover={ href && !isLoading ? { borderColor: 'border.strong' } : undefined }
    >
      <Flex alignItems="center" justifyContent="space-between" columnGap={ 2 }>
        <Flex alignItems="center" columnGap={ 1 } minW={ 0 }>
          <Skeleton loading={ isLoading } textStyle="sm" color="text.secondary" w="fit-content">
            <h2>{ label }</h2>
          </Skeleton>
          { typeof hint === 'string' ? <Hint label={ hint } boxSize={ 4 } color="icon.secondary" isLoading={ isLoading }/> : hint }
        </Flex>
        <Box display={{ base: 'none', lg: 'block' }}>
          <HomeIconTile src={ getIconSrc(id) } variant="brand" isLoading={ isLoading }>
            { icon && <IconSvg name={ icon } boxSize={ 5 }/> }
          </HomeIconTile>
        </Box>
      </Flex>
      <Skeleton
        loading={ isLoading }
        textStyle={{ base: 'numeric.sm', lg: 'numeric.md', xl: 'numeric.lg' }}
        color="text.primary"
        display="flex"
        minW={ 0 }
        opacity={ isFallback && !isLoading ? 'control.disabled' : 1 }
      >
        { typeof value === 'string' ? <TruncatedText text={ value } loading={ isLoading }/> : value }
      </Skeleton>
    </Flex>
  );

  if (href && !isLoading) {
    return (
      <Link href={ route(href) } variant="plain" display="block" gridColumn={ gridColumn } _hover={{ textDecoration: 'none' }}>
        { card }
      </Link>
    );
  }

  return <Box gridColumn={ gridColumn }>{ card }</Box>;
};
