/**
 * Calls back on chuncks read via the standard input (stdin). calls with the value null when no stdin is passed.
 * 
 * @param cb the callback after the chunk of data has ended to be received
 * @param enc the encoding (default:utf8)
 */
export function onstdin(
	cb: (content: string | null) => void,
	enc: string = "utf8"
): void;
