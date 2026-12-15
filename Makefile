install:
	npm ci

gendiff:
	node/gendiff.js

publish:
	npm publish --dry-run

link:
	npm link

run:
	gendiff __fixtures__/file1.json __fixtures__/file2.json

run-yaml:
	gendiff __fixtures__/file1.yaml __fixtures__/file2.yaml

run-yml:
	gendiff __fixtures__/file1.yml __fixtures__/file2.yml

test:
	npm test

test-coverage:
	npm test -- --coverage

lint:
	npx oxlint && npx oxfmt --check

lint-fix:
	npx oxfmt && npx oxlint --fix
