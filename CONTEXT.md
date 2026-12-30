# CONTEXT: change, check and ship the site

One job: turn an edit into a checked build, then into a deploy from `main`.

## Inputs

- Working (this change): the files the change touches, found through [AGENTS.md](AGENTS.md)
- Reference (every change): `package.json`
- Reference (when shipping): `firebase.json`

## Setup

Use Node.js 22.22.2+, 24.15.0+, or 26+ and Yarn Classic 1.22.22.

```sh
yarn install --frozen-lockfile
yarn start
```

Open the local URL printed by Vite (port 3000 by default).

## Process

1. Edit.
2. Run `yarn lint`.
3. Run `yarn test`. It runs the Vitest suite once, with Testing Library and jsdom. Use `yarn test:watch` while developing.
4. Run `yarn build`. It also makes the PDF resume, and fails if the PDF is not one page.
5. Run `yarn preview` and look at the page at 390 and 1440 pixels wide. The `Download resume` link works here, not in `yarn start`.

## Outputs

- `build/`, the production site that Firebase Hosting serves, with `Habeeb-Hooshmand-Resume.pdf` at its root

## Check

`yarn lint`, `yarn test` and `yarn build` pass, and a person has looked at the page at both widths and at the PDF before shipping.

## Deploy

Work reaches production in this order:

1. Push a branch.
2. Merge it to `main`.
3. Run `yarn deploy` from a clean checkout of `main` that equals `origin/main`.

Never deploy from a branch or a worktree.

`yarn deploy` rebuilds the site, then publishes it. It needs the Firebase CLI installed and authenticated to the `habeeb-bio` project.

## Dependencies

Keep `yarn.lock` committed so installs use the verified versions.

Firebase 13 pins a vulnerable gRPC 1.9 release through its Firestore dependency, which the site does not use. The `resolutions` entry in `package.json` selects patched `@grpc/grpc-js` 1.14.6. Remove it when Firebase allows a patched release itself.
