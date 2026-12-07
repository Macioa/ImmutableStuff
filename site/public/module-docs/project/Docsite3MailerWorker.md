# `Docsite3MailerWorker`

Runs each message of the "mailer" queue (config :imm_queue, config/config.exs).
Return `:ok` or `{:ok, _}` on success; `{:error, _}`, a raise or an exit fails the message.

## Examples

    Docsite3MailerWorker.perform(%ImmQueue.Message{payload: %{"key" => "value"}})
    Docsite3MailerWorker.queue()

# `queue`

---

*Consult [api-reference.md](api-reference.md) for complete listing*
