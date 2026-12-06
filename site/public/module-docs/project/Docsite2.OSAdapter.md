# `Docsite2.OSAdapter`

Simple OS commands with Windows and Unix versions.

## Examples

    Docsite2.OSAdapter.os_name()
    # => :windows, :darwin or :linux
    Docsite2.OSAdapter.vite_pids()

# `arch`

The CPU as release assets usually name it: :amd64 or :arm64.

# `family`

# `kill_after`

# `kill_pid`

# `kill_with_beam`

Stops an OS process once this VM exits, however it exits (CTRL+C, a crash, closing
the terminal). The watcher runs outside the VM so it outlives it.

# `open_npm`

# `orphan_pids`

# `os_name`

The OS as release assets usually name it: :windows, :darwin or :linux.

# `stop_vite`

# `timer_pids`

# `vite_pids`

# `watch_beam`

---

*Consult [api-reference.md](api-reference.md) for complete listing*
