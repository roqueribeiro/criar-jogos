# Contributing

Issues and pull requests are welcome, in English or Portuguese.

1. Fork, create a branch and run `yarn install`.
2. Change the skill in `skills/criar-jogos`. Write in simple Brazilian Portuguese: many readers have never programmed.
3. A change to a script comes with a test that fails without it.
4. Run `yarn zip`, `yarn test` and `yarn conferir`. If a diagram changed, `yarn diagramas`.
5. Documentation changes go to `docs/` and to its pair in `docs/pt-BR/`, in the same pull request.

What does not come in:

- Any asset, sample or file whose licence does not allow redistribution, even as an example.
- Personal data, internal addresses, keys. `yarn conferir` looks for them.
- A claim nobody checked. Say where and when it was tested, or say it was not.
- Instructions to copy the look, name or characters of someone else's game.
