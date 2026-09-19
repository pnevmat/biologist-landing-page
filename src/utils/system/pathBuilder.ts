interface ConfigPath {
  config: {
    id: string | null;
    parent: {
      id: string;
      slug: string;
    } | null;
    slug: string;
    pageType: string;
  };
  [key: string]: any;
}

interface FlatPath {
  id: string | null;
  slug: string;
  [key: string]: any;
}

type Path = ConfigPath | FlatPath;

// The recursive function for paths building
const pathBuilder = (allPaths: Array<Path>, path: Path): string => {
  if (path.config?.parent || path.parent) {
    const parentPath = allPaths.find(
      (p: any) => p.id === (path.config?.parent?.id || path.parent?.id),
    );

    if (parentPath) {
      return `${pathBuilder(allPaths, parentPath)}/${path.config?.slug || path.slug}`;
    }
  }

  return path.config?.slug || path.slug;
};

export default pathBuilder;
