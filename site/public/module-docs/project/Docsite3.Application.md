# `Docsite3.Application`

Starts the lib app: joins the cluster hosts (config :connections or CLUSTER_HOSTS) through
libcluster, and supervises the cluster monitor and Docsite3.PubSub.

## Examples

    # Started by OTP from mix.exs (mod: {Docsite3.Application, []})
    CLUSTER_HOSTS=a@localhost,b@localhost iex --sname a -S mix phx.server
    Phoenix.PubSub.broadcast(Docsite3.PubSub, "topic", :message)

---

*Consult [api-reference.md](api-reference.md) for complete listing*
