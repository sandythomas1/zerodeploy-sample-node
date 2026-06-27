# ZeroDeploy example — Node.js

A minimal Node.js hello-world. Detected via `package.json` → `node` stack.
The generated Dockerfile runs `npm start`, so `server.js` reads `process.env.PORT`
and listens on it (defaulting to `8080` for local parity).

```console
$ npm start                 # run locally: http://localhost:8080
$ zerodeploy deploy <this-repo-url> --project my-gcp-project
```

No Dockerfile — ZeroDeploy generates one from the detected stack.
