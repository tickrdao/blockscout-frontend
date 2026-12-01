import { Flex, chakra } from '@chakra-ui/react';
import React from 'react';

import { CONTENT_MAX_WIDTH, HEADER_DESKTOP_SPACER, HEADER_MOBILE_HEIGHT, TOP_BAR_HEIGHT } from '../utils';

interface Props {
  children: React.ReactNode;
  className?: string;
}

const MainArea = ({ children, className }: Props) => {
  return (
    <Flex
      className={ className }
      w="100%"
      maxW={ `${ CONTENT_MAX_WIDTH }px` }
      m="0 auto"
      minH={{
        base: `calc(100vh - ${ TOP_BAR_HEIGHT + HEADER_MOBILE_HEIGHT }px)`,
        lg: `calc(100vh - ${ TOP_BAR_HEIGHT + HEADER_DESKTOP_SPACER }px)`,
      }}
      alignItems="stretch"
    >
      { children }
    </Flex>
  );
};

export default React.memo(chakra(MainArea));
