import { chakra } from '@chakra-ui/react';
import React from 'react';

import config from 'configs/app';
import useAddChainClick from 'lib/web3/useAddChainClick';
import useProvider from 'lib/web3/useProvider';
import { WALLETS_INFO } from 'lib/web3/wallets';
import { Button } from 'toolkit/chakra/button';
import IconSvg from 'ui/shared/IconSvg';

interface Props {
  readonly className?: string;
  readonly source: 'Footer' | 'Top bar';
  // footer reads "Add Network to MetaMask", header just "Add Network"
  readonly withWalletName?: boolean;
}

const isAvailable = Boolean(
  config.chain.rpcUrls.length &&
  config.features.web3Wallet.isEnabled &&
  !config.features.multichain.isEnabled,
);

// Outlined "Add Network" button from the Tickr header/footer. It reuses the upstream add-chain flow
// (useAddChainClick) and, like upstream NetworkAddToWallet, renders nothing until a wallet is detected.
const AddNetworkButton = ({ className, source, withWalletName }: Props) => {
  const { data: { wallet } = {} } = useProvider();
  const handleClick = useAddChainClick({ source });

  if (!isAvailable || !wallet) {
    return null;
  }

  const walletInfo = WALLETS_INFO[wallet];

  return (
    <Button
      className={ className }
      variant="outline"
      size="md"
      textStyle="sm"
      flexShrink={ 0 }
      onClick={ handleClick }
    >
      <IconSvg name={ walletInfo.icon } boxSize={ 4 }/>
      { withWalletName ? `Add Network to ${ walletInfo.name }` : 'Add Network' }
    </Button>
  );
};

export default React.memo(chakra(AddNetworkButton));
