# `ExampleProjectWeb.UserSocket`

The web app's Phoenix socket at /socket: accepts every connection; channels are added with
channel/3.

## Examples

    channel("chat:*", ExampleProjectWeb.ChatChannel)
    # client: new Socket("/socket").connect()

# `connect`

# `id`

---

*Consult [api-reference.md](api-reference.md) for complete listing*
