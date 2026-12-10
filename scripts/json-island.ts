/**
 * JSON for a `<script type="application/json">` island: every `<` is escaped, so no value (a `</script>` in copy
 * included) can end the element early, and the line separators JavaScript once rejected are escaped too.
 */
export const escapeJson = (value: unknown) => JSON.stringify(value).replaceAll('<', '\\u003c').replaceAll('\u2028', '\\u2028').replaceAll('\u2029', '\\u2029')
