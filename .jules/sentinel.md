
## 2025-05-17 - Prevent XSS in Hyperlinks
**Vulnerability:** The HTML conversion logic in `lib/document-to-html.js` blindly trusted `href` values from the Word document (`element.href`), allowing `javascript:`, `vbscript:`, and `data:` URIs to pass through to the final HTML `<a href="...">` tags, posing a severe Cross-Site Scripting (XSS) risk.
**Learning:** Word documents can contain malicious URI schemes in hyperlinks. The `mammoth.js` library focuses on converting `.docx` to HTML but must act defensively to sanitize potentially executable URIs during the conversion phase.
**Prevention:** Always validate and sanitize `href` attributes during HTML generation by stripping dangerous protocols (using a regex like `/^\s*(javascript|vbscript|data):/i`) to ensure defense-in-depth against XSS.
