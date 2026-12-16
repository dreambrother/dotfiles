const { Command, Plugin } = require("@opencode/plugin/gui")

module.exports = Plugin.define({
  setup(ctx) {
    ctx.add(Command, () => ({
      id: "cwd",
      title: "Сменить рабочую папку сеанса",
      description: "Change the session’s working directory: <path> (absolute, relative, or ~/…)",
      section: "session",
      slash: { name: "cwd", arguments: true },
      enabled: !!ctx.sessions.current(),

      async run(input) {
        const session = ctx.sessions.current()
        if (!session) return

        const directory = input?.trim()
        if (!directory) {
          ctx.toast.show({ title: "Использование: /cwd <путь>" })
          return
        }

        try {
          await session.server.client.session.move({ sessionID: session.id, directory })
        } catch (error) {
          ctx.toast.show({
            title: "Не удалось сменить рабочую папку",
            description: error instanceof Error ? error.message : String(error),
            variant: "error",
          })
        }
      },
    }))
  },
})
