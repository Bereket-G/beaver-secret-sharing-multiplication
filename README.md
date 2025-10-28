# Beaver Triples for Secure Multiplication

An interactive demonstration of Beaver triples, a fundamental building block in secure multi-party computation (MPC) for performing private multiplication.

## 🎯 What Are Beaver Triples?

**Beaver triples** (named after cryptographer Donald Beaver) are a preprocessing technique that enables two or more parties to multiply their secret values without revealing them to each other.

### The Problem
- Alice has a secret number `x`
- Bob has a secret number `y`
- They want to compute `x × y` without either party learning the other's secret

### The Solution: Beaver Triples

A Beaver triple is a set of three correlated random values `(a, b, c)` where `c = a × b`.

The key insight: if both parties hold **secret shares** of a pre-computed triple, they can use it to multiply their own secrets by only exchanging masked values that reveal nothing about the original secrets!

## 🔐 How It Works

### Protocol Steps

1. **Preprocessing Phase** (offline, before secrets are known):
   - A trusted party or MPC protocol generates random `a`, `b`, and `c = a × b`
   - These are secret-shared between parties:
     - Alice receives: `a_A`, `b_A`, `c_A`
     - Bob receives: `a_B`, `b_B`, `c_B`
   - Where: `a = a_A + a_B`, `b = b_A + b_B`, `c = c_A + c_B`

2. **Online Phase** (when parties have their secrets):
   - Alice has secret `x` (shared as `x_A + x_B`)
   - Bob has secret `y` (shared as `y_A + y_B`)
   
3. **Compute Masked Values**:
   - Each party computes their share of:
     - `d_A = x_A - a_A` and `d_B = x_B - a_B`
     - `e_A = y_A - b_A` and `e_B = y_B - b_B`
   
4. **Public Reveal**:
   - Parties combine and reveal: `d = d_A + d_B` and `e = e_A + e_B`
   - **Security**: `d = x - a` and `e = y - b` leak nothing because `a` and `b` are unknown random masks!

5. **Local Computation**:
   - Each party computes their share of the product:
     - `z_A = c_A + d·b_A + e·a_A + (d·e)/2`
     - `z_B = c_B + d·b_B + e·a_B + (d·e)/2`
   
6. **Reconstruct Result**:
   - Combine shares: `z = z_A + z_B = x × y` ✨

### Why It's Secure

- Only `d` and `e` are revealed publicly
- Since `d = x - a` and `a` is secret, `d` reveals nothing about `x`
- Same for `e` and `y`
- No party ever learns the other's secret inputs
- The Beaver triple acts as a one-time pad for the multiplication

## 🚀 Running the Demo

### Prerequisites
```bash
npm install
```

### Run
```bash
npx ts-node main.ts
```

### How to Use

1. **Choose your secrets**: Pick two numbers `x` and `y` (don't tell the program!)
2. **Create shares**: Split them into additive shares:
   - Example: `x = 7` → `x_A = 3, x_B = 4`
   - Example: `y = 5` → `y_A = 2, y_B = 3`
3. **Receive Beaver shares**: The program generates and shows you shares of `(a, b, c)`
4. **Compute d and e**:
   - `d_A = x_A - a_A` and `d_B = x_B - a_B` → `d = d_A + d_B`
   - `e_A = y_A - b_A` and `e_B = y_B - b_B` → `e = e_A + e_B`
5. **Input public values**: Enter `d` and `e`
6. **Verify**: The program computes `x × y` without ever learning `x` or `y`!

### Example Session

```
📝 Choose x = 7, y = 5 (expected result: 35)
   Split: x_A = 3, x_B = 4
   Split: y_A = 2, y_B = 3

🧩 Beaver shares received:
   a_A = 6, b_A = 4, c_A = 15
   a_B = 2, b_B = 5, c_B = 9
   (Note: a = 8, b = 9, c = 72)

📐 Compute locally:
   d_A = 3 - 6 = -3
   d_B = 4 - 2 = 2
   d = -3 + 2 = -1
   
   e_A = 2 - 4 = -2
   e_B = 3 - 5 = -2
   e = -2 + (-2) = -4

🔢 Input: d = -1, e = -4

✅ Result: 7 × 5 = 35 ✓
```

## 📚 Mathematical Background

The protocol is based on this algebraic identity:

```
x · y = (d + a) · (e + b)
      = d·e + d·b + e·a + a·b
      = d·e + d·b + e·a + c
```

Since parties hold shares of `a`, `b`, `c` and both know public `d`, `e`:
- Each party can compute their share of `d·e + d·b + e·a + c`
- Summing the shares gives `x · y`

For additive secret sharing (2 parties):
```
z = x·y
z_A = c_A + d·b_A + e·a_A + (d·e)/2
z_B = c_B + d·b_B + e·a_B + (d·e)/2
z = z_A + z_B
```

## 🎓 Applications

Beaver triples are used in:
- **Secure Multi-Party Computation (MPC)**: Private data analysis, auctions, voting
- **Privacy-Preserving Machine Learning**: Training models on encrypted data
- **Blockchain**: Zero-knowledge proofs and private smart contracts
- **Federated Learning**: Collaborative model training without data sharing

## 📖 Further Reading

- [Donald Beaver's original paper (1991)](https://www.cs.cmu.edu/~beaver/papers.html) - "Efficient Multiparty Protocols Using Circuit Randomization"
- [Pragmatic MPC](https://securecomputation.org/) - Comprehensive MPC resource
- [SPDZ Protocol](https://eprint.iacr.org/2011/535.pdf) - Modern MPC using Beaver triples
- [MP-SPDZ](https://github.com/data61/MP-SPDZ) - Production MPC framework

## 📝 License

MIT

## 🤝 Contributing

This is an educational demonstration. Feel free to fork, modify, and improve!

---

**Note**: This implementation uses simple additive secret sharing for educational purposes. Production MPC systems use more sophisticated techniques with security against malicious adversaries.

