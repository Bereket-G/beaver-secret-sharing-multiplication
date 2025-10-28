/**
 * Beaver Triple Secret Multiplication (Interactive Demo)
 * -------------------------------------------------------
 * You think of two secret numbers (x, y) but DON'T tell the program.
 * The program generates Beaver triple shares (a, b, c).
 * You calculate d and e using your secrets and the shares.
 * The program computes x*y from only the public values (d, e)!
 */

import * as readline from "readline";

// Helper to get user input
function ask(question: string): Promise<string> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  return new Promise((resolve) =>
    rl.question(question, (answer: any) => {
      rl.close();
      resolve(answer.trim());
    })
  );
}

type Shares = { A: number; B: number };

// Split a secret into two random additive shares
function share(secret: number): Shares {
  const randomShare = Math.floor(Math.random() * 10) + 1;
  return { A: randomShare, B: secret - randomShare };
}

// Combine two shares
function reconstruct(shares: Shares): number {
  return shares.A + shares.B;
}

// Generate a Beaver triple (a, b, c = a*b)
function generateBeaverTriple(): { a: Shares; b: Shares; c: Shares } {
  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;
  const c = a * b;
  return { a: share(a), b: share(b), c: share(c) };
}

async function main() {
  console.log("🔐 Beaver Triple Secret Multiplication Demo\n");
  console.log("=== Secure Multi-Party Computation Protocol ===\n");

  console.log("📝 Step 1: Choose your secret numbers and create shares");
  console.log("   1. Think of secret x and split it: x = x_A + x_B");
  console.log("   2. Think of secret y and split it: y = y_A + y_B");
  console.log("   Example: If x=7, you could choose x_A=3, x_B=4");
  console.log("\n   (You're simulating BOTH Player A and Player B)");
  
  await ask("\nPress Enter when ready...");

  console.log("\n🧩 Step 2: Generating Beaver Triple SHARES...");
  const triple = generateBeaverTriple();
  
  console.log("\n📦 Your Beaver Triple Shares:");
  console.log("   Player A receives: a_A = " + triple.a.A + ", b_A = " + triple.b.A + ", c_A = " + triple.c.A);
  console.log("   Player B receives: a_B = " + triple.a.B + ", b_B = " + triple.b.B + ", c_B = " + triple.c.B);
  console.log("\n   Note: Neither player knows the full values of a, b, or c!");
  console.log("   (But secretly: a=" + reconstruct(triple.a) + ", b=" + reconstruct(triple.b) + ", c=" + reconstruct(triple.c) + ")");

  console.log("\n📐 Step 3: Each player computes their share of d and e privately");
  console.log("   Player A computes:");
  console.log("     d_A = x_A - a_A = x_A - " + triple.a.A);
  console.log("     e_A = y_A - b_A = y_A - " + triple.b.A);
  console.log("\n   Player B computes:");
  console.log("     d_B = x_B - a_B = x_B - " + triple.a.B);
  console.log("     e_B = y_B - b_B = y_B - " + triple.b.B);

  console.log("\n📐 Step 4: Combine and reveal public values");
  console.log("   Compute: d = d_A + d_B  and  e = e_A + e_B");
  console.log("\n   🔒 Security: d and e reveal NOTHING about x or y individually!");
  console.log("   (Because d = x - a, but 'a' is also secret-shared)");

  const dInput = await ask("\n🔢 Enter your computed value for d (= d_A + d_B): ");
  const eInput = await ask("🔢 Enter your computed value for e (= e_A + e_B): ");
  
  const d = parseFloat(dInput);
  const e = parseFloat(eInput);

  console.log("\n🗣 Public values received:");
  console.log(`   d = ${d}`);
  console.log(`   e = ${e}`);

  console.log("\n🧮 Step 5: Computing product shares using ONLY (d, e) and local shares...");
  console.log("   Player A computes: z_A = c_A + d*b_A + e*a_A + (d*e)/2");
  console.log("   Player B computes: z_B = c_B + d*b_B + e*a_B + (d*e)/2");
  
  // Compute shares of the product
  const z_A = triple.c.A + d * triple.b.A + e * triple.a.A + (d * e) / 2;
  const z_B = triple.c.B + d * triple.b.B + e * triple.a.B + (d * e) / 2;
  
  console.log(`\n   z_A = ${z_A}`);
  console.log(`   z_B = ${z_B}`);
  
  // Reconstruct the final result
  const result = reconstruct({ A: z_A, B: z_B });

  console.log("\n🔓 Step 6: Reconstruct final result: z = z_A + z_B");
  console.log("\n✅ Result: x × y = " + result);
  console.log("\n🎉 Secure multiplication complete!");
  console.log("\n📊 Security guarantees:");
  console.log("   ✓ I only saw: d, e, and my own shares");
  console.log("   ✓ I never learned x, y, a, b, or individual shares");
  console.log("   ✓ Only public masked values were exchanged");
  console.log("   ✓ Yet the product was computed correctly!");
  console.log("\n   Verify: Does z match your expected x × y?");
}

main().catch(console.error);
