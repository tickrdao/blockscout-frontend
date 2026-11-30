import { Box, Flex, Text, useBreakpointValue } from '@chakra-ui/react';
import React from 'react';

import type { Transaction } from 'types/api/transaction';

import useIsMobile from 'lib/hooks/useIsMobile';
import { Skeleton } from 'toolkit/chakra/skeleton';
import { Tooltip } from 'toolkit/chakra/tooltip';
import AddressEntity from 'ui/shared/entities/address/AddressEntity';
import type { Truncation } from 'ui/shared/entities/base/components';
import TxEntity from 'ui/shared/entities/tx/TxEntity';
import EntityTag from 'ui/shared/EntityTags/EntityTag';
import TimeWithTooltip from 'ui/shared/time/TimeWithTooltip';
import TxWatchListTags from 'ui/shared/tx/TxWatchListTags';
import TxAdditionalInfo from 'ui/txs/TxAdditionalInfo';
import TxType from 'ui/txs/TxType';

import { HOME_CARD_PX } from './HomeCard';
import { HOME_ICONS, HomeIconTile } from './HomeIconTile';

type Props = {
  tx: Transaction;
  isLoading?: boolean;
  isHighlighted?: boolean;
};

// dynamic below xl so both addresses shrink to fit beside the type/status column on narrow screens
const ADDRESS_TRUNCATION = { base: 'dynamic', xl: 'constant_long' } as const;

const STATUS_PROPS = {
  ok: { label: 'Success', color: 'text.success' },
  error: { label: 'Failed', color: 'text.error' },
  pending: { label: 'Pending', color: 'text.secondary' },
} as const;

const TxStatusText = ({ tx, isLoading }: { tx: Transaction; isLoading?: boolean }) => {
  if (tx.status === undefined) {
    return null;
  }

  const status = STATUS_PROPS[tx.status === null ? 'pending' : tx.status];
  const errorText = tx.status === 'error' ? tx.result : undefined;

  return (
    <Tooltip content={ errorText } disabled={ !errorText }>
      <Skeleton loading={ isLoading } textStyle="sm" color={ status.color } whiteSpace="nowrap">
        { status.label }
      </Skeleton>
    </Tooltip>
  );
};

const LatestTxsItem = ({ tx, isLoading, isHighlighted }: Props) => {
  const isMobile = useIsMobile();
  const addressTruncation: Truncation = useBreakpointValue(ADDRESS_TRUNCATION, { fallback: 'base' }) ?? 'dynamic';
  const dataTo = tx.to ? tx.to : tx.created_contract;
  const protocolTag = tx.to?.metadata?.tags?.find(tag => tag.tagType === 'protocol');

  return (
    <Flex
      alignItems="center"
      columnGap="14px"
      minH="64px"
      py={ 3 }
      px={ HOME_CARD_PX }
      bgColor={ isHighlighted ? 'bg.highlight' : undefined }
      borderTopWidth="1px"
      borderTopStyle="solid"
      borderTopColor="border.subtle"
      _first={{ borderTopWidth: 0 }}
    >
      <HomeIconTile src={ HOME_ICONS.tx } variant="neutral" isLoading={ isLoading }/>
      <Box flex="1 1 0" minW={ 0 }>
        <Flex alignItems="center" columnGap={ 2 } minW={ 0 }>
          <TxEntity
            isLoading={ isLoading }
            hash={ tx.hash }
            noIcon
            noCopy={ isMobile }
            truncation="tail"
            fontFamily="mono"
            fontSize="15px"
            lineHeight="22px"
            fontWeight={ 500 }
            maxW="15ch"
            minW={ 0 }
          />
          <TimeWithTooltip
            timestamp={ tx.timestamp }
            enableIncrement
            timeFormat="relative"
            isLoading={ isLoading }
            color="text.tertiary"
            textStyle="xs"
            flexShrink={ 0 }
          />
          <TxAdditionalInfo tx={ tx } isMobile={ isMobile } isLoading={ isLoading } flexShrink={ 0 }/>
          <TxWatchListTags tx={ tx } isLoading={ isLoading }/>
          { protocolTag && <EntityTag data={ protocolTag } isLoading={ isLoading } minW="0" noColors/> }
        </Flex>
        <Flex alignItems="center" columnGap={ 1 } textStyle="mono.sm" color="text.tertiary" minW={ 0 } overflow="hidden">
          <AddressEntity
            address={ tx.from }
            isLoading={ isLoading }
            noIcon
            noCopy
            truncation={ addressTruncation }
            link={{ variant: 'secondary' }}
            flexShrink={ 1 }
            minW={ 0 }
          />
          { dataTo && (
            <>
              <Text as="span" textStyle="xs" color="text.tertiary" flexShrink={ 0 } aria-label="to">→</Text>
              <AddressEntity
                address={ dataTo }
                isLoading={ isLoading }
                noIcon
                noCopy
                truncation={ addressTruncation }
                link={{ variant: 'secondary' }}
                flexShrink={ 1 }
                minW={ 0 }
              />
            </>
          ) }
        </Flex>
      </Box>
      <Flex flexDir="column" alignItems="flex-end" flexShrink={ 0 }>
        <TxType
          types={ tx.transaction_types }
          isLoading={ isLoading }
          bgColor="transparent"
          color="text.primary"
          px={ 0 }
          py={ 0 }
          minH="auto"
          textStyle="sm"
          fontWeight={ 500 }
        />
        <TxStatusText tx={ tx } isLoading={ isLoading }/>
      </Flex>
    </Flex>
  );
};

export default React.memo(LatestTxsItem);
