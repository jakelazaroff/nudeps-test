(()=>{
let map = {
	"imports": {
		"cjs-browser-shim": "./client_modules/cjs-browser-shim@0.0.1/index.js",
		"nudeps-test": "./index.js",
		"preact": "./client_modules/preact@10.28.2/dist/preact.module.js",
		"preact/compat": "./client_modules/preact@10.28.2/compat/dist/compat.module.js",
		"preact/compat/client": "./client_modules/preact@10.28.2/compat/client.mjs",
		"preact/compat/jsx-dev-runtime": "./client_modules/preact@10.28.2/compat/jsx-dev-runtime.mjs",
		"preact/compat/jsx-runtime": "./client_modules/preact@10.28.2/compat/jsx-runtime.mjs",
		"preact/compat/package.json": "./client_modules/preact@10.28.2/compat/package.json",
		"preact/compat/scheduler": "./client_modules/preact@10.28.2/compat/scheduler.mjs",
		"preact/compat/test-utils": "./client_modules/preact@10.28.2/test-utils/dist/testUtils.module.js",
		"preact/debug": "./client_modules/preact@10.28.2/debug/dist/debug.module.js",
		"preact/debug/package.json": "./client_modules/preact@10.28.2/debug/package.json",
		"preact/devtools": "./client_modules/preact@10.28.2/devtools/dist/devtools.module.js",
		"preact/devtools/package.json": "./client_modules/preact@10.28.2/devtools/package.json",
		"preact/hooks": "./client_modules/preact@10.28.2/hooks/dist/hooks.module.js",
		"preact/hooks/package.json": "./client_modules/preact@10.28.2/hooks/package.json",
		"preact/jsx-dev-runtime": "./client_modules/preact@10.28.2/jsx-runtime/dist/jsxRuntime.module.js",
		"preact/jsx-runtime": "./client_modules/preact@10.28.2/jsx-runtime/dist/jsxRuntime.module.js",
		"preact/jsx-runtime/package.json": "./client_modules/preact@10.28.2/jsx-runtime/package.json",
		"preact/package.json": "./client_modules/preact@10.28.2/package.json",
		"preact/test-utils": "./client_modules/preact@10.28.2/test-utils/dist/testUtils.module.js",
		"preact/test-utils/package.json": "./client_modules/preact@10.28.2/test-utils/package.json"
	},
	"scopes": {}
};
let cS = document.currentScript;
if (!cS) {
	return console.error(`Import map injection script cannot be included as a module script. Please remove type="module".`);
}
else if (document.querySelector(`script[type=module]`)) {
	return console.error(`${cS.getAttribute("src")} must be included before any module scripts.`);
}

const mapUrl = cS.src;
const rebase = m => { for (let k in m) m[k] = new URL(m[k], mapUrl).href; return m; };
rebase(map.imports);
for (let scope in map.scopes) rebase(map.scopes[scope]);
cS.after(Object.assign(document.createElement("script"), { type: "importmap", textContent: JSON.stringify(map) }));

})();
