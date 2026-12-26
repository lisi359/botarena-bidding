// Strategy: bid whenever a valid bid exists, and pass only when the
// ceiling is not above the cost of 3 points per capacity unit or the
// order is larger than the capacity left. The bid starts one point
// above cost and takes a share of the room up to the ceiling. The
// share is larger when capacity is scarce against the orders left
// (keeping units is worth less than winning now is risky, so bid
// firmer), smaller when capacity is plentiful, and one point lower
// from seat 2, which loses ties and so must undercut to win. Every
// bid is clamped into the valid range, and the answer depends only
// on the moment itself, so reruns write identical bytes.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const fileName = readdirSync(inputDirectory)[0];
const text = readFileSync(inputDirectory + "/" + fileName, "utf8");

const lines = text.trim().split("\n");
const count = Number(lines[0]);
const answers: string[] = [];

for (let index = 1; index <= count; index++) {
  const [order, size, ceiling, capacity, seat] = lines[index]
    .split(" ")
    .map(Number);
  const cost = 3 * size;
  if (size > capacity || ceiling <= cost) {
    answers.push("pass");
    continue;
  }
  const ordersLeft = 31 - order;
  const scarce = capacity < ordersLeft;
  const share = scarce ? 0.6 : 0.35;
  let bid = cost + 1 + Math.floor((ceiling - cost - 1) * share);
  if (seat === 2 && bid > cost + 1) {
    bid -= 1;
  }
  bid = Math.min(ceiling, Math.max(cost + 1, bid));
  answers.push(String(bid));
}

writeFileSync(
  outputDirectory + "/" + fileName.replace(".in", ".out"),
  answers.join("\n") + "\n",
);
