# Houseplant Out-of-Office

[![make.fun entry](https://make.fun/badge/entry/u-eager-stork-81-9647-the-houseplant-out-of-office-7c586047)](https://make.fun/competition/u-eager-stork-81-9647-the-houseplant-out-of-office-7c586047)
[![make.fun repo](https://make.fun/badge/repo/arnesasarizky/houseplant-out-of-office)](https://github.com/arnesasarizky/houseplant-out-of-office)
[![make.fun author](https://make.fun/badge/author/arnesa)](https://make.fun/user/arnesa)

A one-line out-of-office message, written from the point of view of a
houseplant that has been left unwatered for nearly three weeks and has
decided to deal with the inbox itself. The plant is not sorry. It has
simply found a more efficient use for unread email: sunlight-adjacent
productivity.

## The entry

> "Out of office: unwatered for 19 days, so I've started photosynthesizing your emails instead."

Ninety-two characters, one line, no apologies. It lands because the plant
is not asking for water — it has already moved on to a better process.

## How it works

`main.ts` holds the line in a single constant, checks that it is exactly
one line between 1 and 120 characters, writes it (plus a trailing
newline) to `entry.txt` in the output directory, and then reads the file
back to confirm the bytes on disk are identical to what was written.

Run it with:

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
