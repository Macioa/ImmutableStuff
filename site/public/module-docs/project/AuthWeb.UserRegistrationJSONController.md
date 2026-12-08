# `AuthWeb.UserRegistrationJSONController`

Registers a user from the UI and signs them in.

## Examples

    post("/users/register", UserRegistrationJSONController, :create)

# `create`

POST /api/users/register: registers the user and answers them signed in, or with the changeset errors.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
