# `ExampleProjectMailerWorker`

Runs each message of the "mailer" queue (config :imm_queue, config/config.exs).
Return `:ok` or `{:ok, _}` on success; `{:error, _}`, a raise or an exit fails the message.

## Examples

    ExampleProjectMailerWorker.perform(%ImmQueue.Message{payload: %{"key" => "value"}})
    ExampleProjectMailerWorker.queue()

# `queue`

The queue this worker consumes: {ImmQueue, queue id}.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
