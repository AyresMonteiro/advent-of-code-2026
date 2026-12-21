#!/usr/bin/env node

const readline = require('node:readline');

const collectLines = () => {
	return new Promise((res, rej) => {
		let lines = [];
		const rl = readline.createInterface({
  		input: process.stdin,
	  	terminal: false
		});

		rl.on('line', line => {
			if (line.trim()) lines.push(line);
		});

		rl.on('close', () => res(lines));
	});
}

const main = async () => {
	const lines = await collectLines();

	const numbers = lines.map(Number);

	const counterMap = numbers.reduce((prev, curr) => {
		prev.set(curr, (prev.get(curr) || 0) + 1);
		return prev;
	}, new Map());

	const sorted = Array.from(counterMap.entries())
									.sort(([, vA], [, vB]) => {
										return vA - vB;
									});

	const value = sorted.slice(0, 3).reduce((prev, curr) => {
		return prev * curr[0];
	}, 1);

	console.log(value);
}

main();

