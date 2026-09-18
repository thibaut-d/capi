#!/bin/sh
# usage: yt-channel.sh <handle-or-channel-path>  e.g. @PepperGeek  or channel/UCxxxx
p="$1"
f=/tmp/yt_$(echo "$p" | tr -c 'A-Za-z0-9' '_').html
curl -sL -A "Mozilla/5.0" -H "Accept-Language: en" -H "Cookie: SOCS=CAISNQgDEitib3FfaWRlbnRpdHlmcm9udGVuZHVpc2VydmVyXzIwMjMwODI5LjA3X3AxGgJlbiACGgYIgLC_pwY; CONSENT=YES+cb" "https://www.youtube.com/$p/about" -o "$f"
title=$(grep -o '<meta property="og:title" content="[^"]*"' "$f" | head -1 | sed 's/.*content="//;s/"$//')
url=$(grep -o '<link rel="canonical" href="[^"]*"' "$f" | head -1 | sed 's/.*href="//;s/"$//')
subs=$(grep -o '"subscriberCountText":"[^"]*"' "$f" | head -1 | sed 's/.*:"//;s/"$//')
vids=$(grep -o '"videoCountText":"[^"]*"' "$f" | head -1 | sed 's/.*:"//;s/"$//')
views=$(grep -o '"viewCountText":"[^"]*"' "$f" | head -1 | sed 's/.*:"//;s/"$//')
joined=$(grep -o '"joinedDateText":{"content":"[^"]*"' "$f" | head -1 | sed 's/.*content":"//;s/"$//')
country=$(grep -o '"country":"[^"]*"' "$f" | head -1 | sed 's/.*:"//;s/"$//')
cid=$(grep -o '"channelId":"[^"]*"' "$f" | head -1 | sed 's/.*:"//;s/"$//')
desc=$(grep -o '<meta property="og:description" content="[^"]*"' "$f" | head -1 | sed 's/.*content="//;s/"$//' | cut -c1-300)
last=$(grep -o '"metadataParts":\[{"text":{"content":"[^"]*"}},{"text":{"content":"[^"]*"}' "$f" | head -1 | sed 's/.*content":"//;s/"}$//')
echo "$p | $title | $url | $subs | $vids | $views | $joined | $country | last=$last | $cid"
echo "   desc: $desc"
