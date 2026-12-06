# `Docsite2.Application`

Starts the lib app: joins the cluster hosts (config :connections or CLUSTER_HOSTS) through
libcluster, and supervises the cluster monitor and Docsite2.PubSub.

## Examples

    # Started by OTP from mix.exs (mod: {Docsite2.Application, []})
    CLUSTER_HOSTS=a@localhost,b@localhost iex --sname a -S mix phx.server
    Phoenix.PubSub.broadcast(Docsite2.PubSub, "topic", :message)

---

*Consult [api-reference.md](api-reference.md) for complete listing*
