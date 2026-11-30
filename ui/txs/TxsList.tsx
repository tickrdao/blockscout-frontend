import { Box } from '@chakra-ui/react';
import React from 'react';

import type { TxsSocketType } from './socket/types';
import type { Transaction } from 'types/api/transaction';

import { useMultichainContext } from 'lib/contexts/multichain';
import useInitialList from 'lib/hooks/useInitialList';
import useLazyRenderedList from 'lib/hooks/useLazyRenderedList';

import type { TxsTranslationQuery } from './noves/useDescribeTxs';
import TxsSocketNotice from './socket/TxsSocketNotice';
import TxsListItem from './TxsListItem';

// items sit inside the raised card from TxsContent: inset them and let the card outline replace the outer dividers
const ITEMS_CSS = {
  '& > *': { px: 4, borderColor: 'border.subtle' },
  '& > *:first-of-type': { borderTopWidth: 0 },
  '& > *:last-of-type': { borderBottomWidth: 0 },
};

interface Props {
  showBlockInfo: boolean;
  socketType?: TxsSocketType;
  enableTimeIncrement?: boolean;
  currentAddress?: string;
  isLoading: boolean;
  items: Array<Transaction>;
  translationQuery?: TxsTranslationQuery;
}

const TxsList = (props: Props) => {
  const { cutRef, renderedItemsNum } = useLazyRenderedList(props.items, !props.isLoading);
  const initialList = useInitialList({
    data: props.items ?? [],
    idFn: (item) => item.hash,
    enabled: !props.isLoading,
  });
  const multichainContext = useMultichainContext();
  const chainData = multichainContext?.chain;

  return (
    <Box>
      { props.socketType && <TxsSocketNotice type={ props.socketType } place="list" isLoading={ props.isLoading }/> }
      <Box css={ ITEMS_CSS }>
        { props.items.slice(0, renderedItemsNum).map((tx, index) => {
          return (
            <TxsListItem
              key={ tx.hash + (props.isLoading ? index : '') }
              tx={ tx }
              showBlockInfo={ props.showBlockInfo }
              currentAddress={ props.currentAddress }
              enableTimeIncrement={ props.enableTimeIncrement }
              isLoading={ props.isLoading }
              animation={ initialList.getAnimationProp(tx) }
              chainData={ chainData }
              translationIsLoading={ props.translationQuery?.isLoading }
              translationData={ props.translationQuery?.data?.find(({ txHash }) => txHash.toLowerCase() === tx.hash.toLowerCase()) }
            />
          );
        }) }
      </Box>
      <Box ref={ cutRef } h={ 0 }/>
    </Box>
  );
};

export default React.memo(TxsList);
