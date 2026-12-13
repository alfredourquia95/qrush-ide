/** QRUSH IDE shell + reorganizable workspace tests. */
import { open, test } from "nsh/test";

test("App mounts the QRUSH native dock workspace", async () => {
  const app = await open("./App.tsx");
  await app.waitFor("QRUSH IDE");
  await app.waitFor("EXPLORER");
  await app.waitFor("Terminal");
  app.dispose();
});

test("Explorer opens a real document in the primary editor", async () => {
  const app = await open("./App.tsx");
  await app.press("Cargo.toml");
  await app.waitFor("toml");
  app.dispose();
});

test("Workspace presets 1 and 3 hide and restore Explorer", async () => {
  const app = await open("./App.tsx");
  await app.waitFor("EXPLORER");
  await app.press("id:workspace-preset-1");
  if (app.shows("EXPLORER")) throw new Error("EXPLORER debería ocultarse con el preset 1");
  await app.press("id:workspace-preset-3");
  await app.waitFor("EXPLORER");
  app.dispose();
});

test("Split editor mounts the secondary editor panel", async () => {
  const app = await open("./App.tsx");
  await app.press("id:toggle-split-editor");
  await app.waitFor("Editor 2");
  app.dispose();
});

test("Activity bar opens QRUSH IA as an independent demo panel", async () => {
  const app = await open("./App.tsx");
  await app.press("id:QRUSH IA");
  await app.waitFor("SESIÓN DE DISEÑO");
  await app.waitFor("Datos de ejemplo");
  app.dispose();
});

test("Mobile keeps primary work visible and opens Explorer as a drawer", async () => {
  const app = await open("./App.tsx");
  await app.waitFor("QRUSH IDE");
  if (app.shows("EXPLORER")) throw new Error("EXPLORER no debe mostrarse en móvil");
  await app.press("id:Toggle sidebar");
  await app.waitFor("EXPLORER");
  await app.press("Cargo.toml");
  await app.waitFor("toml");
  app.dispose();
});

test("Focus mode hides auxiliary docks and restores the workspace", async () => {
  const app = await open("./App.tsx");
  await app.press("id:workspace-preset-3");
  await app.waitFor("EXPLORER");
  await app.press("id:Toggle focus mode");
  if (app.shows("EXPLORER")) throw new Error("EXPLORER debería ocultarse en modo foco");
  await app.waitFor("QRUSH IDE");
  await app.press("id:Toggle focus mode");
  await app.waitFor("EXPLORER");
  app.dispose();
});
