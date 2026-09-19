//// System imports ////
import type { Prop } from './system/router';

//// Your imports ////
import HomePage from '../pages/_index.astro';

const handleProps = () => {
  const propsMock = [
    {
      config: {
        id: null,
        parent: null,
        slug: '/',
        pageType: 'home',
      },
      Page: HomePage,
      props: {
        pageTitle: 'Environmental Scientist · Public Speaker',
      },
    },
  ];

  const pages = propsMock.map(prop => prop.config);

  return { props: propsMock, pages };
};

export default handleProps;
