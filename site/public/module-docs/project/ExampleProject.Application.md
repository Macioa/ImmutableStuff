# `ExampleProject.Application`

Starts the lib app: joins the cluster hosts (config :connections or CLUSTER_HOSTS) through
libcluster, and supervises the cluster monitor and ExampleProject.PubSub.

## Examples

    # Started by OTP from mix.exs (mod: {ExampleProject.Application, []})
    CLUSTER_HOSTS=a@localhost,b@localhost iex --sname a -S mix phx.server
    Phoenix.PubSub.broadcast(ExampleProject.PubSub, "topic", :message)

---

*Consult [api-reference.md](api-reference.md) for complete listing*
