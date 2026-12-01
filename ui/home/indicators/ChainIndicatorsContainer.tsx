import { Flex } from '@chakra-ui/react';
import React from 'react';

interface Props {
  children: React.ReactNode;
}

const ChainIndicatorsContainer = ({ children }: Props) => {
  return (
    <Flex
      px={{ base: 4, lg: '22px' }}
      py={{ base: 4, lg: 5 }}
      bgColor="bg.raised"
      borderWidth="1px"
      borderStyle="solid"
      borderColor="border.raised"
      borderRadius="lg"
      columnGap={{ base: 3, lg: 4 }}
      rowGap={ 0 }
      minW={ 0 }
      h={{ base: '240px', lg: '280px' }}
      alignItems="stretch"
    >
      { children }
    </Flex>
  );
};

export default React.memo(ChainIndicatorsContainer);
