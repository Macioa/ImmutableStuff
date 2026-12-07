# `ExampleProject.Infisical.Api`

Infisical REST calls: universal auth login and raw secrets.

## Examples

    {:ok, token} = ExampleProject.Infisical.Api.universal_auth(%{base_url: url, client_id: id, client_secret: secret})

# `create_project`

Creates a secret manager project with the default environments. Returns {:ok, id}.

# `create_secret`

Adds a shared secret to the project environment root.

# `projects`

Projects the user can see, as [%{"id" => _, "name" => _, "slug" => _}].

# `secrets`

All secrets of the project environment (recursive), as %{name => value}.

# `universal_auth`

Machine identity login. Returns {:ok, access_token}.

# `update_secret`

Replaces the value of an existing shared secret.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
