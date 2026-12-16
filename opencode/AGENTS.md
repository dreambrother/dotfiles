# Agent instructions

## Language

- Reason and plan in English. Respond to the user in Russian.
- Write subagent prompts and follow-ups in English.

## Commands and logs

- Run build, test, and lint commands directly on the host without probing the
  environment first. Testcontainers uses the Podman socket via `DOCKER_HOST`;
  do not look for Docker or create a toolbox for it.
- Create a toolbox only when a check requires isolation or a container runtime
  missing on the host. Delete it afterward. Ask before installing anything in
  an existing Fedora toolbox.
- Run `kubectl` with `toolbox run -c dev-utils -- kubectl <args>` using the
  existing `dev-utils` toolbox. This works without the interactive `.bashrc` alias.
- Redirect the full stdout and stderr of potentially noisy commands to a file
  under `/tmp/opencode` (create the directory if needed). Inspect the file
  afterward; do not use `tee` or stream the raw output into the conversation.

## Delegation

- Handle small fixes in the current session.
- After implementing a non-trivial change, have a review subagent review the
  final diff. Wait for the review and address its findings before reporting the
  task complete.
- When preliminary research shows a large scope of changes, delegate coding
  and test execution to subagents. In the plan, state what each subagent owns
  and in what order the work will run.
- **Delegate by outcome:** Give one subagent a complete feature or an independently
  testable slice, including any migrations, implementation, and tests it needs.
  Split off another slice only when the benefit outweighs the cost of bringing
  another subagent up to speed.
  Run independent tasks in parallel; assign substantial dependent tasks to
  separate subagents in sequence when the handoff is worthwhile.

## Change authorization

- Make changes (including commits) only when the user explicitly requests them
  in the current turn. If you propose a change, ask for approval and wait
  before applying it.
