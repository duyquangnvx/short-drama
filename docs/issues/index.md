# Issues

Deferred work. One issue per file in this directory; this index owns status:
open = a row below, closed = row removed (the file stays as the record).

- Capture: write `<slug>.md` beside this index, add a row to the table
  `| [title](<slug>.md) | <condition> |`. A trigger is an observable
  condition ("when services/tts lands"); use `—` for tasks waiting to be
  picked by hand.
- When a trigger below has just come true, read its file and surface it to
  the user.
- Close: remove the row, keep the file. A settled durable decision may be
  worth promoting to an ADR in `docs/adr/`.

| Issue | Trigger |
| --- | --- |