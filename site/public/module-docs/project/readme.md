# ExampleProject.Umbrella

Phoenix umbrella application with React frontend.

<!-- immutable:apps -->
## Structure

| App | What it is | Repository |
|---|---|---|
| `apps/example_project/` | Domain Lib (Elixir + TS) | `example_project_lib` |
| `apps/example_project_web/` | Phoenix API | `example_project_web` |
| `apps/example_project_ui/` | React/TypeScript frontend | `example_project_ui` |
| `apps/example_project_db/` | Database (Ecto repo and migrations) | `example_project_db` |
| `apps/example_project_admin_ui/` | React/TypeScript frontend | `example_project_admin_ui` |
| `apps/example_project_events_db/` | Database (Ecto repo and migrations) | `example_project_events_db` |
| `apps/example_project_jobs_queue/` | Queue | `example_project_jobs_queue` |
| `apps/example_project_mailer_queue/` | Queue | `example_project_mailer_queue` |
| `apps/example_project_mailer_worker/` | Worker | `example_project_mailer_worker` |
| `apps/example_project_mobile/` | Expo mobile app | `example_project_mobile` |
| `apps/example_project_auth/` | Auth API (accounts, sessions, OAuth) | `example_project_auth` |
| `apps/example_project_auth_db/` | Database (Ecto repo and migrations) | `example_project_auth_db` |
| `apps/example_project_billing/` | Phoenix API | `example_project_billing` |
| `apps/example_project_billing_db/` | Database (Ecto repo and migrations) | `example_project_billing_db` |

## Repositories

The umbrella holds each app as its own repository: `example_project_umbrella`.
Set a git domain (`immutable -settings gitDom: github.com/my_org`) to link them.
<!-- /immutable:apps -->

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