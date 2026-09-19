# Astro Bundle

### General Description

```text
This Astro bundle is a modification of Astro that arrives out of the box.

The modifications was made gives you easy possibility to develop Landing Pages, any Custom multipage
Websites, E-commerce Shops and integrate it with Payload cms.

All modifications made in the current version were inspired by the mindset, architecture,
and logic of React.

This bundle has version 0.0.1, so it will undergo further improvements and modifications.
```

## 🚀 Bundle Structure

Inside of this Astro bundle, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── api
│   │   └── apiRequests.ts
│   ├── components
│   │   └── ComponentName
|   |       ├── ComponentName.astro
|   |       ├── ComponentName.scss
|   |       └── componentName.ts
│   ├── layouts
│   │   ├── LayoutName
|   |   |   ├── LayoutName.astro
|   |   |   ├── LayoutName.scss
|   |   |   └── layoutName.ts
|   |   └── MainLayout.astro
│   ├── pages
│   |   ├── PageName
|   |   |    ├── PageName.astro
|   |   |    ├── PageName.scss
|   |   |    └── pageName.ts
|   |   ├── _common.scss
|   |   ├── _index.astro
|   |   └── [...router].astro
|   ├── styles
|   |   ├── normalize.scss
|   |   └── project-common.scss
|   ├── utils
|   |   ├── system
|   |   |   ├── pathBuilder.ts
|   |   |   └── router.ts
|   |   ├── handleProps.ts
|   |   └── fileName.ts
|   ├── content.config.ts
|   └── env.d.ts
├── .gitignore
├── .prettierrc.js
├── AGENTS.md
├── astro.config.mjs
├── CLAUDE.md
├── LICENSE
├── package.json
├── README.md
└── tsconfig.json
```

To learn more about the folder structure of an Astro project, refer to
[Astro docs on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 🛣️ Router

After installation of packges and before start of work, you will need to read
router instructions:

### General Description

```text
The router's logic is designed to gather paths, component props, and the components themselves,
proceeding from the deepest child components up to the parent components.

If your backend is set up to deliver the page structure from the top-level parents down to the
deepest children, you will need to regroup the pages, props, and components in reverse order.

For example:
You have:
{
	id: string,
	pageTitle: string,
	slug: string,
	subPages: [
		{
			id: string,
			subPageTitle: string,
			slug: string
		}
	]
}

You need to convert it to:
{
	id: string,
	subPageTitle: string,
	slug: string,
	parent: {
		id: string,
		pageTitle: string,
		slug: string,
	}
}
```

### [...router].astro

```text
This file has sections marked by 4 slashes:

//// System imports ////
Do not path any of your code under this marck!

//// Your code imports ////
You may path any of your code under this marck.

and with 2 slashes:
// Api requests impots //
Path here your api imports, preferable.

// Props builder import //
Do not touch handleProps import, preferable.
Work inside of it instead.
```

### router.ts

```text
This function receives an array of props and array of your pages.

the prop object must be of the following shape and types:

{
  config: {
  	id: string | null; // Id of your page, category or product
  	parent: {
  		id: string; // Id of your parent page or category
  		slug: string; // Slug name of your parent page or category (for url path)
  	} | null;
  	slug: string; // Slug name of your page, category or product
  	pageType: string; // Page type - strictly must be 'home', 'static' or 'dinamic'
  };
  Page: AstroComponentFactory; // The component of your page for each prop
  props: {
  	pageTitle: string; // Title of the page in head tag - is required
  	[key: string]: any; // Any of your props to path to your page component
  };
}

The page object must be of the following shape and types:

{
  id: string; // Id of your page or category
  slug: string; // Slug name of your page or category (for url path)
  [key: string]: any; // Any other fields of your category object
}
```

### handleProps.ts

```text
This function is almost in your desire of coding.
It has only one system import you have to avoid touching!

Preferably place your imports under this marck:
//// Your imports ////
```

## 👀 Want to learn more?

Feel free to check [Astro documentation](https://docs.astro.build) or jump into
[Astro Discord server](https://astro.build/chat).
