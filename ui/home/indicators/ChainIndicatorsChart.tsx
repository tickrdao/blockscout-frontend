import { Flex, Text } from '@chakra-ui/react';
import React from 'react';

import { Skeleton } from 'toolkit/chakra/skeleton';
import { Hint } from 'toolkit/components/Hint/Hint';
import { mdash } from 'toolkit/utils/htmlEntities';
import FallbackChart from 'ui/shared/fallbacks/FallbackChart';
import IconSvg from 'ui/shared/IconSvg';

import ChainIndicatorChartContainer from './ChainIndicatorChartContainer';
import type { UseFetchChartDataResult } from './useChartDataQuery';

interface Props {
  isLoading: boolean;
  value: string;
  valueDiff?: number;
  chartQuery: UseFetchChartDataResult;
  title: string;
  hint?: string;
}

// The homepage chart endpoint always returns the last 30 days; there is no range selector behind it.
const PERIOD_LABEL = 'Last 30 days';

const ChainIndicatorsChart = ({ isLoading: isLoadingProp, value, valueDiff, chartQuery, title, hint }: Props) => {
  const isLoading = isLoadingProp || chartQuery.isPending;

  const valueElement = (() => {
    if (!isLoading && value.includes('N/A')) {
      return <Text as="span" opacity="control.disabled">{ mdash }</Text>;
    }

    return (
      <Skeleton loading={ isLoading } as="span" minW="40px">
        { value }
      </Skeleton>
    );
  })();

  const valueDiffElement = (() => {
    if (valueDiff === undefined || (!isLoading && value.includes('N/A'))) {
      return null;
    }

    const diffColor = valueDiff >= 0 ? 'text.success' : 'text.error';

    return (
      <Skeleton loading={ isLoading } display="flex" alignItems="center" color={ diffColor }>
        <IconSvg name="arrows/up-head" boxSize={ 4 } transform={ valueDiff < 0 ? 'rotate(180deg)' : 'rotate(0)' }/>
        <Text as="span" color={ diffColor }>{ valueDiff }%</Text>
      </Skeleton>
    );
  })();

  if (chartQuery.isError) {
    return <FallbackChart term={ title } h="100%"/>;
  }

  return (
    <Flex flexGrow={ 1 } flexDir="column" minW={ 0 }>
      <Flex
        alignItems="center"
        justifyContent="space-between"
        columnGap={ 3 }
        rowGap={ 1 }
        flexWrap="wrap"
        pb={ 3 }
        minH={{ lg: '54px' }}
      >
        <Skeleton loading={ isLoading } display="flex" alignItems="center" columnGap={ 1 } w="fit-content">
          <Text as="h2" textStyle="heading.sm" fontWeight={ 500 } color="heading">{ title }</Text>
          { hint && <Hint label={ hint } boxSize={ 4 }/> }
        </Skeleton>
        <Flex alignItems="center" columnGap={ 3 }>
          <Text textStyle="xs" color="text.secondary" whiteSpace="nowrap">
            { PERIOD_LABEL }
          </Text>
          <Flex alignItems="center" columnGap={ 1 } textStyle="xs" fontWeight={ 500 } color="text.secondary" whiteSpace="nowrap">
            { valueElement }
            { valueDiffElement }
          </Flex>
        </Flex>
      </Flex>
      <Flex alignItems="stretch" flexGrow={ 1 } minH="120px">
        <ChainIndicatorChartContainer { ...chartQuery } isPending={ isLoading }/>
      </Flex>
    </Flex>
  );
};

export default React.memo(ChainIndicatorsChart);
