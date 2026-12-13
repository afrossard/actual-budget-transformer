# Changelog

## [0.6.0](https://github.com/afrossard/actual-budget-transformer/compare/0.5.0...0.6.0) (2026-12-13)


### Features

* **deps:** require actual server 26.12.0 ([#188](https://github.com/afrossard/actual-budget-transformer/issues/188)) ([48630f3](https://github.com/afrossard/actual-budget-transformer/commit/48630f3aa8265e873f887abd7d03666280d0a335))

## [0.5.0](https://github.com/afrossard/actual-budget-transformer/compare/0.4.0...0.5.0) (2026-11-08)


### Features

* **deps:** require actual server 26.11.0 ([#169](https://github.com/afrossard/actual-budget-transformer/issues/169)) ([a52abcf](https://github.com/afrossard/actual-budget-transformer/commit/a52abcf6c6a3d2b63023988067568fc5cd8fb252))

## [0.4.0](https://github.com/afrossard/actual-budget-transformer/compare/0.3.0...0.4.0) (2026-11-01)


### Features

* ask for the Actual password when none is set ([#165](https://github.com/afrossard/actual-budget-transformer/issues/165)) ([ddd909a](https://github.com/afrossard/actual-budget-transformer/commit/ddd909a2d1a1ff887de77e1c9fbc68365372ebdf))

## [0.3.0](https://github.com/afrossard/actual-budget-transformer/compare/0.2.2...0.3.0) (2026-10-22)


### Features

* accept several statement files and directories in one run ([#145](https://github.com/afrossard/actual-budget-transformer/issues/145)) ([7d7220b](https://github.com/afrossard/actual-budget-transformer/commit/7d7220b210cfd8b5035439cbd29564eac7478927))
* correct an Actual transaction's amount from the booked statement ([#156](https://github.com/afrossard/actual-budget-transformer/issues/156)) ([7c9a8a5](https://github.com/afrossard/actual-budget-transformer/commit/7c9a8a5dc813ad76751b28da898ffb35859ec898))
* import unpaired statement transactions without review ([#143](https://github.com/afrossard/actual-budget-transformer/issues/143)) ([e609bb0](https://github.com/afrossard/actual-budget-transformer/commit/e609bb0a1f59ff75598fd3a3a89f0bec1c2593b6))


### Bug Fixes

* pair a pending account row with its booked copy ([#150](https://github.com/afrossard/actual-budget-transformer/issues/150)) ([2756e7f](https://github.com/afrossard/actual-budget-transformer/commit/2756e7f75b4a67b985877f1a411b71f5dceb3d7d))
* pair a pending card purchase with its booked copy ([#151](https://github.com/afrossard/actual-budget-transformer/issues/151)) ([aed56ed](https://github.com/afrossard/actual-budget-transformer/commit/aed56ede2d9aca34948852a970ba3d924d46ea1b))
* read the UBS account CSV's renamed Devise and No de transaction columns ([#153](https://github.com/afrossard/actual-budget-transformer/issues/153)) ([5980cb6](https://github.com/afrossard/actual-budget-transformer/commit/5980cb6baf16ba7c649c7ddbb1ec9ee355e71a62))

## [0.2.2](https://github.com/afrossard/actual-budget-transformer/compare/0.2.1...0.2.2) (2026-10-10)


### Bug Fixes

* brand ISO dates and refuse a day the calendar does not have ([#137](https://github.com/afrossard/actual-budget-transformer/issues/137)) ([1ed9426](https://github.com/afrossard/actual-budget-transformer/commit/1ed9426086c5930e5b22aeb6c0bba3da6980c510))

## [0.2.1](https://github.com/afrossard/actual-budget-transformer/compare/0.2.0...0.2.1) (2026-10-10)


### Bug Fixes

* list unpaired Actual transactions for an account CSV with no transactions ([#135](https://github.com/afrossard/actual-budget-transformer/issues/135)) ([902d82b](https://github.com/afrossard/actual-budget-transformer/commit/902d82bf696f5dbd333703a6071a606e0368c156))

## [0.2.0](https://github.com/afrossard/actual-budget-transformer/compare/0.1.0...0.2.0) (2026-10-10)


### Features

* **deps:** require actual server 26.10.0 or newer ([#107](https://github.com/afrossard/actual-budget-transformer/issues/107)) ([a0e49f8](https://github.com/afrossard/actual-budget-transformer/commit/a0e49f8e994b248bc2141d6bf67475be234e9af9))
* import pending card purchases instead of dropping them ([#122](https://github.com/afrossard/actual-budget-transformer/issues/122)) ([22dc5ef](https://github.com/afrossard/actual-budget-transformer/commit/22dc5eff47883c614bc4f740e595a49b377ddf87))
* list unpaired Actual transactions and duplicates in the statement report ([#117](https://github.com/afrossard/actual-budget-transformer/issues/117)) ([432a4cf](https://github.com/afrossard/actual-budget-transformer/commit/432a4cfe6831a69412326abbd74e8a55db3f6995))


### Bug Fixes

* **deps:** pin @types/node to the engines.node major, following Actual ([#128](https://github.com/afrossard/actual-budget-transformer/issues/128)) ([b49ba3c](https://github.com/afrossard/actual-budget-transformer/commit/b49ba3c245b0a34fd2afc43c3a588f682a99ff29))
* **deps:** update handlebars to 4.7.10 ([#126](https://github.com/afrossard/actual-budget-transformer/issues/126)) ([c1bfdce](https://github.com/afrossard/actual-budget-transformer/commit/c1bfdce810d7921f70bc1a160031748f1272780f))
* list a second holder of an imported ID as a duplicate whatever its date ([#131](https://github.com/afrossard/actual-budget-transformer/issues/131)) ([8b4de1f](https://github.com/afrossard/actual-budget-transformer/commit/8b4de1f1c6b7396ba549884a6462027f477551de))
* require the Actual server version to match @actual-app/api exactly ([#129](https://github.com/afrossard/actual-budget-transformer/issues/129)) ([6810e5d](https://github.com/afrossard/actual-budget-transformer/commit/6810e5d17b84507948512959ad8b5234774e493d))

## 0.1.0 (2026-10-04)


### Features

* release with release-please and Conventional Commits ([#100](https://github.com/afrossard/actual-budget-transformer/issues/100)) ([1424772](https://github.com/afrossard/actual-budget-transformer/commit/1424772ec7f510fdf2fa88e327f66211841c91ba))
