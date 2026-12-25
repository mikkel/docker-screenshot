FROM mcr.microsoft.com/playwright:v1.66.1-noble

# Keep this version equal to the image tag, the image holds the matching browsers.
WORKDIR /opt/rasterize
RUN npm install --ignore-scripts playwright@1.66.1
COPY rasterize.js .

VOLUME ["/srv"]
WORKDIR /srv

ENTRYPOINT ["node", "/opt/rasterize/rasterize.js"]
