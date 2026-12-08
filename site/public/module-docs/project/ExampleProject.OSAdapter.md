# `ExampleProject.OSAdapter`

Simple OS commands with Windows and Unix versions.

## Examples

    ExampleProject.OSAdapter.os_name()
    # => :windows, :darwin or :linux
    ExampleProject.OSAdapter.vite_pids()

# `arch`

The CPU as release assets usually name it: :amd64 or :arm64.

# `family`

The OS family from :os.type/0: :win32 or :unix.

# `kill_after`

Waits the given seconds in a shell, then force-kills the pids (tagged ViteTimeout).

# `kill_pid`

Force-kills a process and, on Windows, its children.

# `kill_with_beam`

Stops an OS process once this VM exits, however it exits (CTRL+C, a crash, closing
the terminal). The watcher runs outside the VM so it outlives it.

# `open_npm`

Runs pnpm with the given args from the umbrella root as a Port.

# `open_url`

Opens a URL in the default browser, without waiting for it.

# `orphan_pids`

This project's Vite PIDs not in known_pids; always [] on Windows.

# `os_name`

The OS as release assets usually name it: :windows, :darwin or :linux.

# `stop_vite`

Stops this project's Vite processes.

# `timer_pids`

PIDs of pending kill_after/2 timers; always [] on Windows.

# `vite_pids`

PIDs of the Vite dev servers running from this project.

# `watch_beam`

Starts an OS watcher that stops Vite once the BEAM process exits, even after CTRL+C.

---

*Consult [api-reference.md](api-reference.md) for complete listing*
