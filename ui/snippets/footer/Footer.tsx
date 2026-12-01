import { Box, Flex, Grid, HStack, Text, VStack, chakra } from '@chakra-ui/react';
import { useQuery } from '@tanstack/react-query';
import React from 'react';

import type { CustomLinksGroup } from 'types/footerLinks';

import type { Route } from 'nextjs-routes';
import { route } from 'nextjs-routes';

import config from 'configs/app';
import type { ResourceError } from 'lib/api/resources';
import useApiQuery from 'lib/api/useApiQuery';
import useFetch from 'lib/hooks/useFetch';
import { Link } from 'toolkit/chakra/link';
import { Skeleton } from 'toolkit/chakra/skeleton';
import { copy } from 'toolkit/utils/htmlEntities';
import IconSvg from 'ui/shared/IconSvg';
import { CONTENT_MAX_WIDTH } from 'ui/shared/layout/utils';
import AddNetworkButton from 'ui/snippets/header/AddNetworkButton';
import NetworkIcon from 'ui/snippets/networkLogo/NetworkIcon';

import FooterLinkItem from './FooterLinkItem';
import IntTxsIndexingStatus from './IntTxsIndexingStatus';
import { TICKR_COMPANY_LINKS, TICKR_LEGAL_LINKS, TICKR_SITE_URL, TICKR_SOCIAL_LINKS } from './tickrLinks';

interface ExploreLink {
  readonly text: string;
  readonly route: Route;
}

const MAX_CUSTOM_LINKS_COLUMNS = 2;
const MARK_SIZE = '32px';
const SOCIAL_ICON_SIZE = 4;
const DESCRIPTION_MAX_WIDTH = '354px';

const EMPTY_LINK_GROUPS: Array<CustomLinksGroup> = [];

// Explore column, two sub-columns (Figma 4320:687); items whose route is disabled by config are dropped.
const EXPLORE_LINKS: Array<Array<ExploreLink>> = [
  [
    { text: 'Blocks', route: { pathname: '/blocks' } },
    { text: 'Transactions', route: { pathname: '/txs' } },
    !config.UI.views.address.hiddenViews?.top_accounts ? { text: 'Top Accounts', route: { pathname: '/accounts' } } : undefined,
    !config.features.multichain.isEnabled ? { text: 'Verify Contract', route: { pathname: '/contract-verification' } } : undefined,
  ].filter((item): item is ExploreLink => Boolean(item)),
  [
    { text: 'Tokens', route: { pathname: '/tokens' } },
    { text: 'Token Transfers', route: { pathname: '/token-transfers' } },
    config.features.gasTracker.isEnabled ? { text: 'Gas Tracker', route: { pathname: '/gas-tracker' } } : undefined,
  ].filter((item): item is ExploreLink => Boolean(item)),
];

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <chakra.h3 textStyle="eyebrow" color="text.secondary">{ children }</chakra.h3>
);

const linkProps = {
  variant: 'subtle' as const,
  textStyle: 'sm',
  color: 'text.secondary',
};

const Footer = () => {
  const { data: backendVersionData } = useApiQuery('general:config_backend_version', {
    queryOptions: {
      staleTime: Infinity,
      enabled: !config.features.multichain.isEnabled,
      refetchOnMount: false,
    },
  });

  const fetch = useFetch();
  const { isPlaceholderData, data: customLinksData } = useQuery<unknown, ResourceError<unknown>, Array<CustomLinksGroup>>({
    queryKey: [ 'footer-links' ],
    queryFn: async() => fetch(config.UI.footer.links || '', undefined, { resource: 'footer-links' }),
    enabled: Boolean(config.UI.footer.links),
    staleTime: Infinity,
    placeholderData: EMPTY_LINK_GROUPS,
  });

  const customLinkGroups = React.useMemo(() => (customLinksData ?? EMPTY_LINK_GROUPS).slice(0, MAX_CUSTOM_LINKS_COLUMNS), [ customLinksData ]);

  const frontendVersion = config.UI.footer.frontendVersion || config.UI.footer.frontendCommit;
  const versionTitle = [
    config.UI.footer.frontendVersion && `Frontend ${ config.UI.footer.frontendVersion }`,
    config.UI.footer.frontendCommit && `commit ${ config.UI.footer.frontendCommit }`,
    backendVersionData?.backend_version && `Backend ${ backendVersionData.backend_version }`,
  ].filter(Boolean).join(' · ');

  return (
    <Box as="footer" bgColor="bg.raised" borderTopWidth="1px" borderTopColor="border.divider">
      <Box maxW={ `${ CONTENT_MAX_WIDTH }px` } mx="auto" px={ 6 } py={{ base: 8, lg: 10 }}>
        <Grid
          gridTemplateColumns={{
            base: '1fr',
            md: 'repeat(2, minmax(0, 1fr))',
            lg: `repeat(${ 3 + customLinkGroups.length }, minmax(0, 1fr))`,
          }}
          gap={ 8 }
        >
          <Flex flexDir="column" alignItems="flex-start" gridColumn={{ md: '1 / -1', lg: 'auto' }}>
            <Flex alignItems="center" columnGap={ 2 }>
              <NetworkIcon imageSize={ MARK_SIZE }/>
              <Link href={ route({ pathname: '/' }) } variant="plain" textStyle="md" fontWeight={ 500 } color="text.primary">
                { config.chain.name } Explorer
              </Link>
            </Flex>
            <Text mt={ 4 } textStyle="sm" color="text.secondary" maxW={ DESCRIPTION_MAX_WIDTH }>
              { config.chain.name } Explorer is a block explorer and analytics platform for EVM-based blockchains, built
              by <Link href={ TICKR_SITE_URL } external noIcon>Tickr</Link>. Search transactions, blocks, addresses, tokens, and more.
            </Text>
            <AddNetworkButton source="Footer" withWalletName mt={ 4 } px={ 4 }/>
            { !config.UI.indexingAlert.intTxs.isHidden && <Box mt={ 4 } _empty={{ display: 'none' }}><IntTxsIndexingStatus/></Box> }
          </Flex>

          <Box>
            <SectionTitle>Explore</SectionTitle>
            <Grid mt={ 4 } gridTemplateColumns="repeat(2, minmax(0, 1fr))" columnGap={ 2 }>
              { EXPLORE_LINKS.map((column, index) => (
                <VStack key={ index } gap={ 2 } alignItems="flex-start">
                  { column.map((link) => (
                    <Link key={ link.text } href={ route(link.route) } { ...linkProps }>{ link.text }</Link>
                  )) }
                </VStack>
              )) }
            </Grid>
          </Box>

          <Box>
            <SectionTitle>Company</SectionTitle>
            <VStack mt={ 4 } gap={ 2 } alignItems="flex-start">
              { TICKR_COMPANY_LINKS.map((link) => (
                <Link key={ link.text } href={ link.url } external noIcon { ...linkProps }>{ link.text }</Link>
              )) }
            </VStack>
            <HStack mt={ 6 } gap={ 3 }>
              { TICKR_SOCIAL_LINKS.map((link) => (
                <Link
                  key={ link.text }
                  href={ link.url }
                  external
                  noIcon
                  aria-label={ link.text }
                  variant="subtle"
                  color="icon.primary"
                  display="inline-flex"
                >
                  <IconSvg name={ link.icon } boxSize={ SOCIAL_ICON_SIZE }/>
                </Link>
              )) }
            </HStack>
          </Box>

          { customLinkGroups.map((group) => (
            <Box key={ group.title }>
              <Skeleton loading={ isPlaceholderData } display="inline-block">
                <SectionTitle>{ group.title }</SectionTitle>
              </Skeleton>
              <VStack mt={ 3 } gap={ 0 } alignItems="flex-start">
                { group.links.map(link => <FooterLinkItem { ...link } key={ link.text } isLoading={ isPlaceholderData }/>) }
              </VStack>
            </Box>
          )) }
        </Grid>

        <Flex
          mt={ 7 }
          pt={ 5 }
          borderTopWidth="1px"
          borderTopColor="border.divider"
          flexDir={{ base: 'column', md: 'row' }}
          alignItems={{ base: 'flex-start', md: 'center' }}
          justifyContent="space-between"
          rowGap={ 3 }
          textStyle="xs"
          color="text.secondary"
        >
          <HStack gap={ 3 } flexWrap="wrap">
            <Text>{ copy } { new Date().getFullYear() } Tickr. All rights reserved.</Text>
            { frontendVersion && (
              <Text fontFamily="mono" title={ versionTitle }>{ frontendVersion }</Text>
            ) }
          </HStack>
          <HStack gap={ 4 } flexWrap="wrap">
            { TICKR_LEGAL_LINKS.map((link) => (
              <Link key={ link.text } href={ link.url } external noIcon variant="subtle" textStyle="xs" color="text.secondary">{ link.text }</Link>
            )) }
            { config.services.reCaptchaV2.siteKey && (
              <Text>
                Protected by reCAPTCHA (Google <Link href="https://policies.google.com/privacy" external noIcon>Privacy</Link>
                { ' & ' }<Link href="https://policies.google.com/terms" external noIcon>Terms</Link>)
              </Text>
            ) }
          </HStack>
        </Flex>
      </Box>
    </Box>
  );
};

export default React.memo(Footer);
