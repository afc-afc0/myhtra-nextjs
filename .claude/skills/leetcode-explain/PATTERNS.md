# Patterns: the key question for each

Each row: the signal in the problem, the question that unlocks it, and siblings.

| Pattern | Signal | Key question | Siblings |
|---|---|---|---|
| Hash map / set | "find pair / seen before / count" | What do I need to have seen already to answer instantly? | Two Sum, Contains Duplicate, Group Anagrams |
| Two pointers | sorted array, pairs, palindrome | If I move one end, which candidates can I rule out for good? | 3Sum, Container With Most Water, Valid Palindrome |
| Sliding window | contiguous substring/subarray with a condition | When does the window break, and how little must I shrink to fix it? | Longest Substring Without Repeating, Min Window Substring, Char Replacement |
| Prefix sum | subarray sums, range queries | Can sum(i..j) be written as prefix[j] - prefix[i-1]? | Subarray Sum Equals K, Product Except Self |
| Kadane / 1D DP | best contiguous thing, choose-or-skip | What's the best answer *ending at* (or using up to) i, built from i-1? | Max Subarray, Max Product Subarray, House Robber, Buy/Sell Stock |
| 2D DP | two strings, grid paths | What's the answer for prefixes i and j, from smaller prefixes? | LCS, Edit Distance, Unique Paths |
| Binary search | sorted, rotated, "minimum that works" | Which half is guaranteed to be sorted / to hold the answer? | Rotated Array Search, Find Min Rotated, Koko Eating Bananas |
| Monotonic stack | next greater/smaller, spans | What can never be the answer again once a bigger/smaller item arrives? | Daily Temperatures, Largest Rectangle, Car Fleet |
| Heap | top k, running median, merge k | What do I only ever need the smallest/largest of? | Kth Largest, Median Data Stream, Merge K Lists |
| Intervals | ranges, meetings | If sorted by start, when do two neighbours overlap? | Merge Intervals, Insert Interval, Meeting Rooms |
| Linked list | in-place, cycles, middle | Can a second pointer (slow/fast, or a dummy head) remove the special case? | Reverse List, Linked List Cycle, Reorder List |
| Tree DFS | anything per subtree | What must each child return so the parent can answer? | Max Depth, Diameter, Balanced Tree, LCA |
| Tree BFS | levels, nearest | Does the problem care about distance or levels? | Level Order, Right Side View |
| Graph BFS/DFS | grid islands, connections | What is a node, what is an edge, and how do I mark visited? | Number of Islands, Clone Graph, Rotting Oranges |
| Topological sort | prerequisites, order | Which nodes have nothing left blocking them? | Course Schedule I/II, Alien Dictionary |
| Union-Find | connected components, redundant edge | Are these two already in the same group? | Redundant Connection, Number of Components |
| Backtracking | all combos/permutations/subsets | At each step, what are my choices, and how do I undo one? | Subsets, Combination Sum, Word Search, N-Queens |
| Greedy | "minimum jumps / can reach" | Is there a choice that is never worse than the others? | Jump Game, Gas Station |
| Bit tricks | single number, counting bits | What does XOR / n & (n-1) cancel out? | Single Number, Number of 1 Bits, Counting Bits |
| Trie | prefix search, word dictionary | Do many words share prefixes I keep re-checking? | Implement Trie, Word Search II |
