import assert from "node:assert/strict";
import fs from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, mock, test } from "node:test";

// Os repositories usam caminhos relativos e abrem watchers durante o import.
const root = process.cwd();
const temp = fs.mkdtempSync(join(tmpdir(), "champions-"));
after(() => {
    process.chdir(root);
    mock.restoreAll();
    fs.rmSync(temp, { recursive: true, force: true });
});

const cases = [];
fs.mkdirSync(join(temp, "src/data"), { recursive: true });
for (const [resource, type] of [["players", "Player"], ["clubs", "Club"]]) {
    const file = `src/data/${resource}.json`;
    const [record] = JSON.parse(fs.readFileSync(file, "utf8"));
    fs.writeFileSync(join(temp, file), "[]");
    cases.push({ resource, type, file, record });
}

process.chdir(temp);
mock.method(fs, "watch", () => {});

for (const { resource, type, file, record } of cases) {
    const services = await import(`../src/services/${resource}-service.ts`);
    const list = services[`get${type}Service`];
    const get = services[`get${type}ByIdService`];
    const create = services[`create${type}Service`];
    const update = services[`update${type}Service`];
    const remove = services[`delete${type}Service`];
    const { id, statistics } = record;
    const readData = () => JSON.parse(fs.readFileSync(file, "utf8"));

    test(`${resource} | consulta, alteração e exclusão de ID ausente`, async () => {
        const missing = { statusCode: 404, body: { message: type + " not found." } };
        assert.deepEqual(await get(-1), { statusCode: 204, body: null });
        assert.deepEqual(await update(-1, statistics), missing);
        assert.deepEqual(await remove(-1), missing);
    });

    test(`${resource} | rejeita objetos vazios`, async () => {
        const invalid = { statusCode: 400, body: null };
        assert.deepEqual(await create({}), invalid);
        assert.deepEqual(await update(id, {}), invalid);
    });

    test(`${resource} | cadastro, duplicidade, consultas, atualização e remoção`, async () => {
        assert.deepEqual(await list(), { statusCode: 200, body: [] });
        assert.deepEqual(await create(structuredClone(record)), {
            statusCode: 201, body: { message: "Successful" }
        });
        assert.deepEqual(await create({ ...record, id: id + 1 }), {
            statusCode: 409, body: { message: type + " already exists!" }
        });
        assert.deepEqual(await list(), { statusCode: 200, body: [record] });
        assert.deepEqual(await get(id), { statusCode: 200, body: record });
        assert.deepEqual(readData(), [record]);

        const changed = { ...statistics, Overall: statistics.Overall + 1 };
        const expected = { ...record, statistics: changed };
        assert.deepEqual(await update(id, changed), { statusCode: 200, body: expected });
        assert.deepEqual(readData(), [expected]);
        assert.deepEqual(await remove(id), { statusCode: 200, body: { message: "Deleted" } });
        assert.deepEqual(readData(), []);
        assert.deepEqual(await list(), { statusCode: 200, body: [] });
    });
}
