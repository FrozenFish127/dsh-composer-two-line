# Two-line composer toolbar

The composer toolbar is already a wrapping flex row: when its seats do not fit on one line, the model-and-send group is meant to move down. In practice the left chip groups are allowed to shrink, so they never trigger that wrap — the row stays one line and the model label is ellipsized.

This plugin injects one small stylesheet that sets `flex-shrink: 0` on the toolbar's seats. The left chips keep their natural width, the right group wraps onto a second line, and every label stays readable.

## Usage

Nothing to configure. After installation the composer toolbar uses two lines whenever the window is too narrow for one line; in a wide window it still renders as a single line.

## Limitations

- The stylesheet targets the composer's build-hashed class names (`.GRgSLq_row`) plus a hash-agnostic fallback. A future DSH release may change that layout markup, in which case the rule needs to be regenerated.
- It overrides host layout without a supported slot; keep it disabled if you ever want the stock single-line toolbar back.
