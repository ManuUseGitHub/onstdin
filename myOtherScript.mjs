// myOtherScript.mjs

import { onstdin } from "./index.mjs";

onstdin((content) => {
	if(content) {
		const { param1, param2 } = JSON.parse(content ? content : "{}");
		console.log(`${param1} ${param2} onstdin`);
	} else {
		console.log("BOOM !");
	}
});
