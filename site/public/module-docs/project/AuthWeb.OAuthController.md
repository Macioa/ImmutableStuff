# `AuthWeb.OAuthController`

Signs in through OAuth providers: lists the enabled ones, sends the user to a provider and
handles its callback.

## Examples

    get("/oauth/providers", OAuthController, :providers)
    get("/oauth/:provider", OAuthController, :initiate)
    get("/oauth/:provider/callback", OAuthController, :callback)

# `callback`

Handles OAuth callback from provider.
Validates state, exchanges code for token, and creates/updates user.

# `initiate`

Initiates OAuth flow by redirecting to provider's authorization URL.
Accepts optional `redirect_to` query parameter to redirect back after successful auth.
Providers without keys are refused, as if they did not exist.

# `providers`

Lists the providers whose keys are configured, so the UI only shows those buttons.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
