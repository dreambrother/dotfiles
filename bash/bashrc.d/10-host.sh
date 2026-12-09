[[ -f "/run/.toolboxenv" ]] && return 0

toolbox_cmds=(htop kubectl)
for cmd in "${toolbox_cmds[@]}"; do
    command -v "$cmd" >/dev/null 2>&1 || alias "$cmd"="toolbox run -c dev-utils -- $cmd"
done
