# `AuthWeb.Accounts.EmailTemplate`

The HTML and plain-text bodies for every auth email, in the app's theme: navy
surfaces, a cyan-to-purple accent and a glowing title. Email clients ignore
stylesheets, so every style is inline and the layout is tables.

Content is a map:
  * `:heading` - the title
  * `:lines` - paragraphs above the action
  * `:action` - `{label, url}` for a button, or nil
  * `:code` - a one-time code shown large, or nil
  * `:footer` - the small print under the card

## Examples

    AuthWeb.Accounts.EmailTemplate.html("My App", "Your code is 123456")
    AuthWeb.Accounts.EmailTemplate.text("My App", "Your code is 123456")

# `html`

The HTML body of an email: app name, message, optional action button and code.

# `text`

The plain-text body of an email: app name, message, optional action link and code.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
