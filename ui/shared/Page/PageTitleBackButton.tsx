import { useRouter } from 'next/router';
import React from 'react';

import { IconButton } from 'toolkit/chakra/icon-button';
import IconSvg from 'ui/shared/IconSvg';

// Square "back" chip shown before page titles (Tickr design): goes back in history, or home on a fresh visit.
export const PageTitleBackButton = () => {
  const router = useRouter();

  const handleClick = React.useCallback(() => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push({ pathname: '/' });
    }
  }, [ router ]);

  return (
    <IconButton
      aria-label="Go back"
      onClick={ handleClick }
      boxSize={ 8 }
      minW={ 8 }
      mr={{ base: 3, lg: 4 }}
      flexShrink={ 0 }
      bg="bg.subtle"
      color="text.secondary"
      borderWidth="1px"
      borderStyle="solid"
      borderColor="border.divider"
      borderRadius="md"
      _hover={{ color: 'hover' }}
    >
      <IconSvg name="arrows/east" boxSize={ 4 } transform="rotate(180deg)"/>
    </IconButton>
  );
};
