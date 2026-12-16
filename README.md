# Ant Design Theme Playground 🛝

This project was created as a demo for the 2024 RE:CREATE conference at Clark & Associates. This playground is intended to show to the power of theming in AntD v5, and provide some code examples on how themes can be implemented.

✨ Please open a PR for any new contributions, or provide feedback by opening an issue in GitHub. **Your feedback and contributions are welcome!**

## Getting Started

This is a [Next.js](https://nextjs.org) site with the Ant Design library installed. To install and run the project...

```bash
npm install && npm run dev
# or
yarn install && yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Ant Design versions

Each Ant Design major version is its own site, built from its own branch (the same model as [ant.design](https://ant.design/) and [5x.ant.design](https://5x.ant.design/)):

| Branch | Ant Design | Site                                              |
| ------ | ---------- | ------------------------------------------------- |
| `main` | v6         | https://ant-design-theme-playground.vercel.app    |
| `5.x`  | v5         | https://ant-design-theme-playground-5x.vercel.app |

The version switcher in the header sends you to the same page on the other site. Site URLs default to the ones above and can be overridden per deployment with `NEXT_PUBLIC_V6_URL` and `NEXT_PUBLIC_V5_URL`; see `src/config/versions.ts`.

Changes that apply to both versions (shared pages, layout, fixes) should be made on `5.x` and merged into `main`, so `main` stays a superset of `5.x`.
