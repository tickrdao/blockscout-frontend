import { Box, chakra, Flex, Separator } from '@chakra-ui/react';
import React from 'react';

import config from 'configs/app';
import useNavItems, { isGroupItem } from 'lib/hooks/useNavItems';
import RewardsButton from 'ui/rewards/RewardsButton';
import { HEADER_DESKTOP_HEIGHT, HEADER_DESKTOP_OFFSET } from 'ui/shared/layout/utils';
import useIsAuth from 'ui/snippets/auth/useIsAuth';
import AddNetworkButton from 'ui/snippets/header/AddNetworkButton';
import NetworkLogo from 'ui/snippets/networkLogo/NetworkLogo';
import DeFiDropdown from 'ui/snippets/topBar/DeFiDropdown';
import NetworkMenu from 'ui/snippets/topBar/NetworkMenu';
import Settings from 'ui/snippets/topBar/settings/Settings';
import UserProfileDesktop from 'ui/snippets/user/UserProfileDesktop';

import NavigationPromoBanner from '../promoBanner/NavigationPromoBanner';
import RollupStageBadge from '../RollupStageBadge';
import NavLink from './NavLink';
import NavLinkGroup from './NavLinkGroup';

const accountFeature = config.features.account;
const hasNetworkMenu = Boolean(config.UI.featuredNetworks.items || config.features.multichain.isEnabled);
const hasDeFiDropdown = Boolean(config.features.deFiDropdown.isEnabled);

const LOGO_HEIGHT = '40px';
const SETTINGS_BUTTON_SIZE = '36px';
const HEADER_BLUR = 'blur(12px)';

const NavigationDesktop = () => {
  const { mainNavItems, accountNavItems } = useNavItems();
  const isAuth = useIsAuth();

  const accountNavGroup = React.useMemo(() => {
    if (accountFeature.isEnabled && accountFeature.authProvider === 'dynamic' && isAuth) {
      return {
        text: 'Account',
        subItems: accountNavItems,
      };
    }
  }, [ accountNavItems, isAuth ]);

  return (
    // Floating bar (Figma 4320:745): inset 24px from the viewport sides and 12px from the top,
    // it reserves HEADER_DESKTOP_HEIGHT of flow so the page content starts right below it.
    // The top inset is padding, not margin, so it cannot collapse into the page container.
    <Box
      display={{ base: 'none', lg: 'block' }}
      position="sticky"
      top={ 0 }
      zIndex="sticky2"
      px={ 6 }
      pt={ `${ HEADER_DESKTOP_OFFSET }px` }
      mb={ `-${ HEADER_DESKTOP_OFFSET }px` }
      pointerEvents="none"
    >
      <Flex
        as="header"
        alignItems="center"
        h={ `${ HEADER_DESKTOP_HEIGHT }px` }
        px={ 6 }
        bgColor="bg.translucent"
        backdropFilter={ HEADER_BLUR }
        borderWidth="1px"
        borderColor="border.raised"
        borderRadius="xl"
        pointerEvents="auto"
      >
        <NetworkLogo imageHeight={ LOGO_HEIGHT }/>
        <RollupStageBadge ml={ 3 }/>
        <Flex ml="auto" alignItems="center" columnGap={ 1 }>
          { hasNetworkMenu && <NetworkMenu/> }
          { hasDeFiDropdown && <DeFiDropdown/> }
          <AddNetworkButton source="Top bar" px={ 3 } gap={ 1.5 }/>
          <chakra.nav>
            <Flex as="ul" columnGap={ 1 } alignItems="center">
              { mainNavItems.map((item) => {
                if (isGroupItem(item)) {
                  return <NavLinkGroup key={ item.text } item={ item }/>;
                } else {
                  return <NavLink key={ item.text } item={ item } noIcon w="fit-content" px={ 3 } py={ 2 } textStyle="sm" borderRadius="md"/>;
                }
              }) }
              { accountNavGroup && (
                <>
                  <Separator orientation="vertical" mx={ 0 } h={ 4 }/>
                  <NavLinkGroup key={ accountNavGroup.text } item={ accountNavGroup }/>
                </>
              ) }
            </Flex>
          </chakra.nav>
          <Flex alignItems="center" justifyContent="center" boxSize={ SETTINGS_BUTTON_SIZE }>
            <Settings/>
          </Flex>
        </Flex>
        <Flex gap={ 2 } ml={ 4 } _empty={{ display: 'none' }}>
          <NavigationPromoBanner/>
          { config.features.rewards.isEnabled && <RewardsButton size="sm"/> }
          <UserProfileDesktop buttonSize="sm"/>
        </Flex>
      </Flex>
    </Box>
  );
};

export default React.memo(NavigationDesktop);
