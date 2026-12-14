# NuPhy Node 75 LP: PrintScreen в GNOME

Клавиша `PrtSc` на NuPhy по умолчанию назначена не на стандартный `Print Screen`,
а на фирменную функцию **PRT AREA** (снятие области экрана):

- Windows-режим (обычный для Linux): `PrtSc` → `Win+Shift+S`, `Fn+PrtSc` → `Print Screen`;
- Mac-режим: `PrtSc` → `Cmd+Shift+4`, `Fn+PrtSc` → `Cmd+Shift+3`.

В GNOME сочетание `Super+Shift+S` (как и `Super+Shift+4`) не назначено, поэтому
`PrtSc` ничего не делает, хотя стандартный `Print` работает нормально.

## Решение

Добавляем эти сочетания в штатные shell-keybindings GNOME (применено):

```bash
gsettings set org.gnome.shell.keybindings show-screenshot-ui "['Print', '<Super><Shift>s', '<Super><Shift>4']"
gsettings set org.gnome.shell.keybindings screenshot "['<Shift>Print', '<Super><Shift>3', '<Super>Print']"
```

- `<Super><Shift>s` — PRT AREA в Windows-режиме;
- `<Super><Shift>4` — PRT AREA в Mac-режиме;
- `<Super><Shift>3` — PRT SCR в Mac-режиме (полный экран);
- `<Super>Print` — на случай, если PRT ALL отдаёт `Win+PrtSc`.

Проверка:

```bash
gsettings get org.gnome.shell.keybindings show-screenshot-ui
gsettings get org.gnome.shell.keybindings screenshot
```

Почему не через udev hwdb, как на MKEY NOVA: NuPhy отдаёт `PrtSc` как комбинацию
трёх обычных клавиш (`Super` + `Shift` + `S`), а не отдельный scancode; подменить
её в hwdb без поломки обычной `S` нельзя.

## Альтернатива: переназначить в прошивке

В VIA / NuPhyIO можно назначить на `PrtSc` обычный **Print Screen** (`KC_PSCR`,
Basic → Print Screen). Тогда достаточно дефолтного GNOME-биндинга `Print`.
Но на Linux браузеру для WebHID могут понадобиться udev-правила доступа к hidraw.
