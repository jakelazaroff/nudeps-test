{let map = {
	"imports": {
		"nudeps-test": "./index.js",
		"preact": "./client_modules/preact@10.28.2/dist/preact.module.js"
	},
	"scopes": {}
};
(function injectMap (map, cS) {
	if (!cS) {
		console.error(`Import map injection script cannot be included as a module script. Please remove type="module".`);
	}
	else if (document.querySelector(`script[type=module]`)) {
		console.error(`${cS.getAttribute("src")} must be included before any module scripts.`);
	}
	else {
		const mapUrl = cS.src;
  		const rebase = m => { for (let k in m) m[k] = new URL(m[k], mapUrl).href; return m; };
		rebase(map.imports);
		for (let scope in map.scopes) {
			rebase(map.scopes[scope]);
		}
		cS.after(Object.assign(document.createElement("script"), { type: "importmap", textContent: JSON.stringify(map) }));
	}
})(map, document.currentScript)}