# Instructions

## 1. Install npm packages
```
cd frontend
npm install
npm i -D vite-plugin-static-copy
npm install react-bootstrap bootstrap
npm install pnpm
pnpm i react-circular-progressbar
```
## 2. Create extension
```
pnpm run build -> creates dist folder
open Chrome
go to chrome://extensions/
toggle developer mode
click load unpacked
select dist folder
```

every time you edit the code, re-build the app (pnpm run build) and reload the extension on chrome://extensions/