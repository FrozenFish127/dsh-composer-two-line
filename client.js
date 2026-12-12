const STYLE_TEXT = `
/* Composer toolbar: let the left chip groups keep their natural width so the
   model + send group wraps onto its own line instead of squeezing the chips. */
.GRgSLq_row {
  row-gap: 2px;
}
.GRgSLq_row > * {
  flex-shrink: 0;
}

/* Hash-agnostic fallback: the class names of these two seats keep their
   \`_row\` / \`_trailing\` suffixes even when the build hash changes. */
[class*="_row"]:has(> [class*="_trailing"]) {
  row-gap: 2px;
}
[class*="_row"]:has(> [class*="_trailing"]) > * {
  flex-shrink: 0;
}
`;

window.__ModuleLoader__.load({
  id: '@local/composer-two-line',
  factory() {
    return {
      apply(ctx) {
        ctx.effect(() => {
          const style = document.createElement('style');
          style.setAttribute('data-dsh-plugin', '@local/composer-two-line');
          style.textContent = STYLE_TEXT;
          document.head.appendChild(style);
          return () => style.remove();
        });
      },
    };
  },
});
