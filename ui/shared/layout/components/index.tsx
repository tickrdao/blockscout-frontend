import config from 'configs/app';
import Footer from 'ui/snippets/footer/Footer';
import TopBar from 'ui/snippets/topBar/TopBar';

import Container from './Container';
import Content from './Content';
import MainArea from './MainArea';
import MainColumn from './MainColumn';
import NavBar from './NavBar';
import Root from './Root';
import SideBar from './SideBar';

const EmptyComponent = () => null;

// With the horizontal layout the floating header carries the top bar's controls (add network, settings),
// so the separate top bar is only rendered for the vertical layout.
const TopRow = config.UI.navigation.layout === 'horizontal' ? EmptyComponent : TopBar;

export {
  Root,
  Container,
  Content,
  MainArea,
  SideBar,
  NavBar,
  MainColumn,
  Footer,
  TopRow,
};

// Root
//  Container
//    TopRow
//    MainArea
//       SideBar
//       MainColumn
//          Content
//    Footer
