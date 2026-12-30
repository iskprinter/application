# iskprinter/api
https://iskprinter.com/api

Suggests market trades in Eve Online.

![Build Status](https://iskprinter.com/jenkins/buildStatus/icon?job=api%2Fmain)
![Coverage](https://img.shields.io/badge/dynamic/json?label=coverage&query=%24.results.elements%5B%3F%28%40.name%20%3D%3D%20%27Conditional%27%29%5D.ratio&suffix=%20branch%25&url=https%3A%2F%2Fiskprinter.com%2Fjenkins%2Fjob%2Fapi%2Fjob%2Fmain%2FlastBuild%2Fcoverage%2Fresult%2Fapi%2Fjson%3Fdepth%3D1)

## How to develop locally

1. Start a MongoDB container in a separate shell process.
    ```
    container run \
        --name mongodb \
        --publish 127.0.0.1:27017:27017 \
        --rm \
        --volume mongodb:/data/db \
        mongo:8 \
        --bind_ip_all \
        --ipv6
    ```
1. Export the relevant environment variables into the shell.
    ```
    export DB_URL="mongodb://[$(
        container inspect mongodb \
        | jq -er '.[0].status.networks[0].ipv6Address | capture("^(?<ipAddress>[^/]+)/.*$") | .ipAddress'
    )]:27017"
    export CLIENT_ID='<client-id>'
    export CLIENT_SECRET='<client-secret>'
    export JWT_PUBLIC_KEY_PATH='<path-to-jwt-public-key>'
    export JWT_PRIVATE_KEY_PATH='<path-to-jwt-private-key>'
    ```
1. Start the dev server.
    ```
    npm start
    ```
    This will:
    * Activate continuous TypeScript compilation (`tsc --watch`)
    * Serve the compiled output, restarting on changes (`node --watch`)

## How to build the image

To build the image and push it:
```
tag=$(git rev-parse --verify --short HEAD)
docker build . -t "docker.io/iskprinter/api:${tag}"
docker push "docker.io/iskprinter/api:${tag}"
```

## Configuration

The following environment variables are supported.

| Name | Description | Required | Default |
| --- | --- | --- | --- |
| FRONTEND_URLS | A comma-delimited string of frontend URLS. Used to set the CORS header. | false | None |
