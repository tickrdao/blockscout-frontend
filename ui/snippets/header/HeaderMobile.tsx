import { Box, Flex } from '@chakra-ui/react';
import dynamic from 'next/dynamic';
import React from 'react';

import config from 'configs/app';
import RewardsButton from 'ui/rewards/RewardsButton';
import { HEADER_MOBILE_BAR_HEIGHT, HEADER_MOBILE_HEIGHT, HEADER_MOBILE_INSET } from 'ui/shared/layout/utils';
import NetworkIcon from 'ui/snippets/networkLogo/NetworkIcon';
import Settings from 'ui/snippets/topBar/settings/Settings';
import UserProfileAuth0 from 'ui/snippets/user/profile/auth0/UserProfileMobile';
import UserWalletMobile from 'ui/snippets/user/wallet/UserWalletMobile';

import RollupStageBadge from '../navigation/RollupStageBadge';
import TestnetBadge from '../navigation/TestnetBadge';
import SearchBarMobile from '../searchBar/SearchBarMobile';
import Burger from './Burger';

const ICON_SIZE = '32px';
const HEADER_BLUR = 'blur(12px)';
// the separate top bar (with the settings gear) is only rendered for the vertical layout
const hasSettings = config.UI.navigation.layout === 'horizontal';

const UserProfileDynamic = dynamic(() => import('ui/snippets/user/profile/dynamic/UserProfile'), { ssr: false });

type Props = {
  hideSearchButton?: boolean;
  onGoToSearchResults?: (searchTerm: string) => void;
};

const HeaderMobile = ({ hideSearchButton, onGoToSearchResults }: Props) => {
  const userProfile = (() => {
    const accountFeature = config.features.account;
    if (accountFeature.isEnabled) {
      switch (accountFeature.authProvider) {
        case 'auth0':
          return <UserProfileAuth0/>;
        case 'dynamic':
          return <UserProfileDynamic/>;
        default:
          return null;
      }
    }
    if (config.features.blockchainInteraction.isEnabled) {
      return <UserWalletMobile/>;
    }
  })();

  return (
    // Same floating treatment as the desktop header: translucent bar with blur, inset from the viewport edges.
    <Box
      display={{ base: 'block', lg: 'none' }}
      position="sticky"
      top={ 0 }
      left={ 0 }
      zIndex="sticky2"
      px={ `${ HEADER_MOBILE_INSET }px` }
      pt={ `${ HEADER_MOBILE_INSET }px` }
      height={ `${ HEADER_MOBILE_HEIGHT }px` }
    >
      <Flex
        as="header"
        h={ `${ HEADER_MOBILE_BAR_HEIGHT }px` }
        paddingX={ 3 }
        bgColor="bg.translucent"
        backdropFilter={ HEADER_BLUR }
        borderWidth="1px"
        borderColor="border.raised"
        borderRadius="xl"
        width="100%"
        alignItems="center"
      >
        <Burger/>
        <Flex alignItems="center" flexGrow={ 1 } mx={ 2 }>
          <NetworkIcon imageSize={ ICON_SIZE }/>
          <TestnetBadge ml={ 2 }/>
          <RollupStageBadge ml={ 2 }/>
        </Flex>
        <Flex columnGap={ 2 } alignItems="center">
          { !hideSearchButton && <SearchBarMobile onGoToSearchResults={ onGoToSearchResults }/> }
          { config.features.rewards.isEnabled && <RewardsButton/> }
          { userProfile }
          { hasSettings && <Settings/> }
        </Flex>
      </Flex>
    </Box>
  );
};

export default React.memo(HeaderMobile);
