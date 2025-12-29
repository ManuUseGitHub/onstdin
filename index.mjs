import { reargv } from "reargv";

export const onstdin = (cb, enc = "utf8") => {
	const { options } = reargv();
	const stdin = process.stdin;

	// isTTY === true → user ran it interactively (awaiting because no stdin is received automatically)
	const forced =
		stdin.isTTY && !(options["F"] || options["force"]);
	let input = "";

	if (forced) {
		cb(null); // no stdin provided
		return;
	}

	stdin.setEncoding(enc);
	stdin.on("data", (chunk) => {
		input += chunk;
	});

	stdin.on("end", () => {
		cb(input);
	});
};
