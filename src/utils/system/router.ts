import pathBuilder from './pathBuilder';

import type { AstroComponentFactory } from 'astro/runtime/server/index.js';

export interface Prop {
  config: {
    id: string | null;
    parent: {
      id: string;
      slug: string;
    } | null;
    slug: string;
    pageType: string;
  };
  Page: AstroComponentFactory;
  props: {
    pageTitle: string;
    [key: string]: any;
  };
}

export interface Page {
  id: string | null;
  slug: string;
  [key: string]: any;
}

const router = (props: Array<Prop>, pages: Array<Page>) => {
  // Here will be collected all generated pages
  const paths: any = [];

  props.forEach((prop: Prop) => {
    // Adds home page (Root of the website "/")
    if (prop.config.pageType === 'home') {
      const prop = props.find((prop: Prop) => !prop.config.id);
      paths.push({
        // undefined makes route for the home page
        params: { router: undefined },
        props: {
          Page: prop?.Page,
          props: prop?.props,
        },
      });
    }

    const fullPath = pathBuilder(pages, prop);

    // Adds the category path
    if (prop.config.pageType === 'static') {
      const foundProp = props.find((p: Prop) => p.config.id === prop.config.id);
      paths.push({
        params: { router: fullPath },
        props: {
          Page: foundProp?.Page,
          props: foundProp?.props,
        },
      });
    }

    // Adds product page path
    if (prop.config.pageType === 'dinamic') {
      const foundProp = props.find(
        (p: Prop) => p.config.id === prop?.config.id,
      );
      paths.push({
        params: { router: fullPath },
        props: {
          Page: foundProp?.Page,
          props: foundProp?.props,
        },
      });
    }
  });

  return paths;
};

export default router;
