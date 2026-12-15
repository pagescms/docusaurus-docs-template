# Docusaurus 3.10.2 documentation site with Pages CMS

Three Markdown guides, local images and a generated sidebar, ready to edit in [Pages CMS](https://app.pagescms.org/). The content and configuration live in your GitHub repository.

## Start a project

1. [Use this template](https://github.com/pagescms/docusaurus-docs-template/generate) to create a GitHub repository.
2. Open [Pages CMS](https://app.pagescms.org/), sign in with GitHub and grant the GitHub App access to the new repository.
3. Choose the repository and open **Guides**. Edit **Walk the coast** and save. Check the commit in `docs/guides/`.

## Run locally

Use Node.js 24.22.2 or a newer 24.x release and npm. Clone your repository and run these commands from its root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000/). Pull the latest commit after saving in Pages CMS.

## Edit content

- [`.pages.yml`](.pages.yml) defines the editor fields and upload locations.
- [`docs/guides/`](docs/guides/) contains the editable guides.
- [`static/img/uploads/`](static/img/uploads/) stores images. Use the media library to upload a file and insert its public URL in the Markdown body.

The homepage and sidebar list the guides automatically. Add or remove a guide and both lists update on the next build. Set **Sidebar label** and **Sidebar position** to control the navigation. Keep admonitions and component markup in the Markdown source. Change `url` in `docusaurus.config.js` before deployment.

## Build and deploy

Run `npm run build` and publish the contents of `build/` at your domain root. Configure your host to build from your publishing branch after each push. Pages CMS commits the files to GitHub. Your host runs the build and deploys the result.

[Docusaurus setup guide](https://pagescms.org/docs/integrations/docusaurus/) · [Pages CMS configuration](https://pagescms.org/docs/configuration/) · [MIT license](LICENSE)
