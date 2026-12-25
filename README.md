# docker-screenshot
Take a screenshot of a url with Docker

```
docker build -t docker-screenshot .
docker run --rm -v "$PWD:/srv" docker-screenshot https://example.com example.png
```

The file name decides the format: `.png`, `.jpg` or `.pdf`. A size and a zoom factor can follow it:

```
docker run --rm -v "$PWD:/srv" docker-screenshot https://example.com example.png 1920px
docker run --rm -v "$PWD:/srv" docker-screenshot https://example.com example.png 800px*600px
docker run --rm -v "$PWD:/srv" docker-screenshot https://example.com example.pdf A4 0.8
```
