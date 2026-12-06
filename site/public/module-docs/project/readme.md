# Docsite2.Umbrella

Phoenix umbrella application with React frontend.

## Structure

- `apps/docsite2/` - Domain Lib (Elixir + TS) ([repository](false/docsite2_lib.git))
- `apps/docsite2_ui/` - React/TypeScript frontend ([repository](false/docsite2_ui.git))
- `apps/docsite2_web/` - Phoenix API interface ([repository](false/docsite2_web.git))

## Repositories

- [Umbrella Repository](false/docsite2_umbrella.git)
- [Lib Repository](false/docsite2_lib.git)
- [UI Repository](false/docsite2_ui.git)
- [API Repository](false/docsite2_web.git)

## Development

```bash
mix setup
mix phx.server
```

Visit [localhost:4000](http://localhost:4000)

## Formatting

```bash
mix format
```

## Database

```bash
mix ecto.migrate
mix ecto.gen.migration create_table_name
```

## Docker

```bash
docker-compose up
```

---

*Generated with [ImmutableStack](https://www.immutablestack.com)*