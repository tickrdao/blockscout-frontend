import { Box } from '@chakra-ui/react';
import React from 'react';

import type { Block } from 'types/api/block';

import useInitialList from 'lib/hooks/useInitialList';
import { publicClient } from 'lib/web3/client';
import { BLOCK } from 'stubs/block';

import { HomeCardEmpty } from '../HomeCard';
import LatestBlocksItem from '../LatestBlocksItem';
import LatestBlocksFallback from './LatestBlocksFallback';
import { useHomeRpcDataContext } from './rpcDataContext';

interface Props {
  maxNum: number;
}

const LatestBlocksDegraded = ({ maxNum }: Props) => {

  const { blocks, isError, isLoading, enable } = useHomeRpcDataContext();

  React.useEffect(() => {
    enable(true, 'latest-blocks');
    return () => {
      enable(false, 'latest-blocks');
    };
  }, [ enable ]);

  const initialList = useInitialList({
    data: [] as Array<Block>,
    idFn: (block) => block.height,
    enabled: !isError,
  });

  if (isError || !publicClient) {
    return <LatestBlocksFallback/>;
  }

  const items = isLoading ? Array(maxNum).fill(BLOCK) : blocks.slice(0, maxNum);

  if (items.length === 0) {
    return <HomeCardEmpty>No latest blocks found.</HomeCardEmpty>;
  }

  return (
    <Box overflow="hidden">
      { items.map(((block, index) => (
        <LatestBlocksItem
          key={ block.height + (isLoading ? String(index) : '') }
          block={ block }
          isLoading={ isLoading }
          animation={ initialList.getAnimationProp(block) }
        />
      ))) }
    </Box>
  );
};

export default React.memo(LatestBlocksDegraded);
