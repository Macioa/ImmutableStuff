# `ExampleProjectSendEmailWorker`

Runs each message of the "emails" queue (config :imm_queue, config/config.exs).
Return `:ok` or `{:ok, _}` on success; `{:error, _}`, a raise or an exit fails the message.

## Examples

    ExampleProjectSendEmailWorker.perform(%ImmQueue.Message{payload: %{"key" => "value"}})
    ExampleProjectSendEmailWorker.queue()

# `queue`

---

*Consult [api-reference.md](api-reference.md) for complete listing*
