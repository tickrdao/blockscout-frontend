import { Box } from '@chakra-ui/react';
import React from 'react';

import useApiQuery from 'lib/api/useApiQuery';
import { AddressHighlightProvider } from 'lib/contexts/addressHighlight';
import useIsMobile from 'lib/hooks/useIsMobile';
import { TX } from 'stubs/tx';
import SocketNewItemsNotice from 'ui/shared/SocketNewItemsNotice';
import useNewTxsSocket from 'ui/txs/socket/useTxsSocketTypeAll';

import LatestTxsDegraded from './fallbacks/LatestTxsDegraded';
import { HOME_CARD_PX, HomeCardEmpty } from './HomeCard';
import LatestTxsItem from './LatestTxsItem';
import { getLatestTxsUrl } from './utils';

const TXS_MAX_COUNT = 6;
const TXS_MAX_COUNT_MOBILE = 4;

const LatestTxs = () => {
  const isMobile = useIsMobile();
  const txsCount = isMobile ? TXS_MAX_COUNT_MOBILE : TXS_MAX_COUNT;
  const { data, isPlaceholderData, isError } = useApiQuery('general:homepage_txs', {
    queryOptions: {
      placeholderData: Array(txsCount).fill(TX),
    },
  });

  const { num, showErrorAlert } = useNewTxsSocket({ type: 'txs_home', isLoading: isPlaceholderData });

  if (isError) {
    return <LatestTxsDegraded maxNum={ txsCount }/>;
  }

  if (data && data.length > 0) {
    return (
      <>
        <SocketNewItemsNotice
          borderRadius={ 0 }
          px={ HOME_CARD_PX }
          url={ getLatestTxsUrl() }
          num={ num }
          showErrorAlert={ showErrorAlert }
          isLoading={ isPlaceholderData }
        />
        <AddressHighlightProvider>
          <Box textStyle="sm">
            { data.slice(0, txsCount).map(((tx, index) => (
              <LatestTxsItem
                key={ tx.hash + (isPlaceholderData ? index : '') }
                tx={ tx }
                isLoading={ isPlaceholderData }
              />
            ))) }
          </Box>
        </AddressHighlightProvider>
      </>
    );
  }

  return <HomeCardEmpty>No latest transactions found.</HomeCardEmpty>;
};

export default LatestTxs;
