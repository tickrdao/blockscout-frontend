import { Box, Flex } from '@chakra-ui/react';
import React from 'react';

import type { Block } from 'types/api/block';

import { Progress } from 'toolkit/chakra/progress';
import { Skeleton } from 'toolkit/chakra/skeleton';
import { Tooltip } from 'toolkit/chakra/tooltip';
import BlockEntity from 'ui/shared/entities/block/BlockEntity';
import IconSvg from 'ui/shared/IconSvg';
import TimeWithTooltip from 'ui/shared/time/TimeWithTooltip';

import { HOME_CARD_PX } from './HomeCard';
import { HOME_ICONS, HomeIconTile } from './HomeIconTile';

type Props = {
  block: Block;
  isLoading?: boolean;
  animation?: string;
  isHighlighted?: boolean;
};

const HASH_HEAD_LENGTH = 12;
const GAS_FORMAT = { notation: 'compact', maximumFractionDigits: 1 } as const;

const formatPercent = (value: number) => `${ Number(value.toFixed(2)) }%`;

const LatestBlocksItem = ({ block, isLoading, animation, isHighlighted }: Props) => {
  const gasUsed = Number(block.gas_used ?? 0);
  const gasUsedPercentage = block.gas_used_percentage ?? 0;
  const txsCount = block.transactions_count;

  return (
    <Flex
      animation={ animation }
      alignItems="center"
      columnGap="14px"
      minH="64px"
      py={ 3 }
      px={ HOME_CARD_PX }
      bgColor={ isHighlighted ? 'bg.highlight' : undefined }
      transitionProperty="background-color"
      transitionDuration="slow"
      borderTopWidth="1px"
      borderTopStyle="solid"
      borderTopColor="border.subtle"
      _first={{ borderTopWidth: 0 }}
    >
      <HomeIconTile src={ HOME_ICONS.block } variant="neutral" isLoading={ isLoading }/>
      <Box flex="1 1 0" minW={ 0 }>
        <Flex alignItems="center" columnGap={ 2 } minW={ 0 }>
          <BlockEntity
            isLoading={ isLoading }
            number={ block.height }
            noIcon
            fontFamily="mono"
            fontSize="15px"
            lineHeight="22px"
            fontWeight={ 500 }
            minW={ 0 }
          />
          { block.celo?.l1_era_finalized_epoch_number && (
            <Tooltip content={ `Finalized epoch #${ block.celo.l1_era_finalized_epoch_number }` }>
              <IconSvg name="checkered_flag" boxSize={ 4 } isLoading={ isLoading } flexShrink={ 0 }/>
            </Tooltip>
          ) }
          <TimeWithTooltip
            timestamp={ block.timestamp }
            enableIncrement={ !isLoading }
            timeFormat="relative"
            isLoading={ isLoading }
            color="text.tertiary"
            textStyle="xs"
            flexShrink={ 0 }
          />
        </Flex>
        <Skeleton loading={ isLoading } textStyle="mono.sm" color="text.tertiary" w="fit-content" maxW="100%" truncate>
          { block.hash ? `${ block.hash.slice(0, HASH_HEAD_LENGTH) }…` : null }
        </Skeleton>
      </Box>
      <Flex flexDir="column" alignItems="flex-end" flexShrink={ 0 }>
        <Skeleton loading={ isLoading } textStyle="sm" fontWeight={ 500 } color="text.primary">
          { txsCount.toLocaleString() } { txsCount === 1 ? 'txn' : 'txns' }
        </Skeleton>
        <Flex alignItems="center" columnGap="6px">
          <Tooltip content="Gas used" disabled={ isLoading }>
            <Skeleton loading={ isLoading } textStyle="sm" color="text.secondary">
              { gasUsed.toLocaleString(undefined, GAS_FORMAT) }
            </Skeleton>
          </Tooltip>
          <Skeleton loading={ isLoading } borderRadius="full">
            <Progress
              value={ Math.min(gasUsedPercentage, 100) }
              w="48px"
              color="atlantic.500"
              trackProps={{ h: '6px', borderRadius: 'full', bgColor: 'progress.track' }}
              aria-label="Gas used percentage"
            />
          </Skeleton>
          <Skeleton loading={ isLoading } textStyle="xs" color="text.tertiary" minW="24px" textAlign="right">
            { formatPercent(gasUsedPercentage) }
          </Skeleton>
        </Flex>
      </Flex>
    </Flex>
  );
};

export default LatestBlocksItem;
