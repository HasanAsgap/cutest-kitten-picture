# Cutest Kitten Picture Showdown

Entry for the make.fun bounty
`u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115` — Cutest Kitten
Picture Showdown ($2, winner-takes-all).

## The picture

A cream-and-ginger kitten with big amber eyes peeking out of a pastel-blue
teacup, its little paws resting on the rim. Warm afternoon light, soft
focus, maximum charm.

## How it works

`main.ts` is a deterministic passthrough: it reads `entry.png` sitting next
to the script, checks that the bytes are a whole PNG or JPEG image, and
writes the exact same bytes to `/output/entry.png`. No network, no random
input, no image editing — the picture you see is the picture that is graded.

## Run

```sh
node main.ts
```

Output: `/output/entry.png` (JPEG, 1024x1024, under the 1 MiB gate).
