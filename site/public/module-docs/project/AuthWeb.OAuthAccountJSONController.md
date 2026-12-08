# `AuthWeb.OAuthAccountJSONController`

OAuth accounts: listing, linking and removing them on the account page, and finishing
an OAuth sign-up once the person has chosen the account's email.

## Examples

    get("/users/oauth", OAuthAccountJSONController, :index)
    post("/oauth/signup", OAuthAccountJSONController, :signup)

# `delete`

DELETE /api/users/oauth/:id: unlinks a provider account from the current user.

# `index`

GET /api/users/oauth: lists the provider accounts linked to the current user.

# `link`

POST /api/users/oauth/link: answers a short-lived token the OAuth popup uses to link instead of sign in.

# `signup`

POST /api/oauth/signup: creates the user from a pending OAuth sign-up with the chosen email and signs them in.

# `signup_code`

POST /api/oauth/signup/code: emails the code that verifies the email chosen for an OAuth sign-up.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
