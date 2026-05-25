// =====================================================
// FAANG Quest - 130-day plan data
// Start date: 2026-05-26 (Tue) -> 2026-10-02 (Fri)
// =====================================================

const START_DATE = "2026-05-26";
const TOTAL_DAYS = 130;
const AWS_EXAM_DAY = 113;
const APPLY_DAY = 130;

const PHASES = [
  { num: 1, name: "DSA Beginner + AWS Foundations", start: 1,   end: 48,  emoji: "🌱", color: "var(--mint)" },
  { num: 2, name: "DSA Advanced + AWS DB/Scaling",  start: 49,  end: 76,  emoji: "🚀", color: "var(--purple)" },
  { num: 3, name: "System Design Beg + Serverless", start: 77,  end: 96,  emoji: "🏗️", color: "var(--blue)" },
  { num: 4, name: "System Design + AWS Exam Sprint", start: 97, end: 116, emoji: "🔥", color: "var(--pink)" },
  { num: 5, name: "OOD + Mocks + Final Polish",     start: 117, end: 130, emoji: "💎", color: "var(--yellow)" },
];

function phaseOf(day) {
  for (const p of PHASES) if (day >= p.start && day <= p.end) return p;
  return PHASES[0];
}

const PLAN = [
  // ==== PHASE 1: DSA Beginner + AWS Foundations (Days 1-48) ====
  { d:1,  topic:"Arrays/Stacks",       dsa:"Watch NeetCode 02 RAM, 03 Static Arrays → 1 problem (Two Sum)",                        aws:"AWS overview, free tier, account setup" },
  { d:2,  topic:"Arrays/Stacks",       dsa:"Watch 04 Dynamic Arrays, 05 Stacks → 2 problems (Best Time Buy/Sell, Contains Duplicate)", aws:"Set billing alarm + AWS regions/AZs/edge locations" },
  { d:3,  topic:"Arrays/Stacks",       dsa:"3 problems (Valid Parentheses, Min Stack, Daily Temperatures)",                        aws:"AWS CLI install, configure, first commands" },
  { d:4,  topic:"Arrays/Stacks",       dsa:"3 problems (Evaluate RPN, Next Greater Element, Move Zeroes)",                         aws:"Support plans + Well-Architected Framework intro" },
  { d:5,  topic:"Linked Lists/Queues", dsa:"Watch 06 Singly Linked Lists → 1 problem (Reverse Linked List)",                       aws:"OSI model + TCP/UDP refresher" },
  { d:6,  topic:"Linked Lists/Queues", dsa:"Watch 07 Doubly, 08 Queues → 2 problems (Merge 2 Sorted Lists, LL Cycle)",            aws:"IP addressing, CIDR, subnetting math" },
  { d:7,  topic:"Linked Lists/Queues", dsa:"3 problems (Remove Nth From End, Reorder List, Add Two Numbers)",                      aws:"DNS basics, DHCP, public vs private IPs" },
  { d:8,  topic:"Linked Lists/Queues", dsa:"3 problems (Copy List w/ Random, LRU Cache, Implement Queue using Stacks)",            aws:"NAT + port forwarding concepts" },
  { d:9,  topic:"Recursion",           dsa:"Watch 09 Factorial, 10 Fibonacci → 2 problems (Fibonacci, Climbing Stairs)",          aws:"IAM users, groups, policies" },
  { d:10, topic:"Recursion",           dsa:"3 problems (Pow(x,n), Reverse String, Power of Two)",                                  aws:"IAM roles, MFA, password policy" },
  { d:11, topic:"Recursion",           dsa:"3 problems (Generate Parentheses, Letter Combinations, Tower of Hanoi)",               aws:"IAM policy simulator hands-on" },
  { d:12, topic:"Sorting",             dsa:"Watch 11 Insertion, 12 Merge Sort → 1 problem (Sort Colors)",                          aws:"AWS Organizations + OUs" },
  { d:13, topic:"Sorting",             dsa:"Watch 13 Quick, 14 Bucket Sort → 2 problems (Merge Intervals, Sort an Array)",        aws:"Service Control Policies (SCPs)" },
  { d:14, topic:"Sorting",             dsa:"3 problems (Top K Frequent, Kth Largest, Largest Number)",                             aws:"IAM Identity Center (SSO), federation" },
  { d:15, topic:"Sorting",             dsa:"3 problems (Wiggle Sort, Sort List, H-Index)",                                         aws:"HANDS-ON: create org + 2 sub-accounts" },
  { d:16, topic:"Sorting",             dsa:"3 problems (Meeting Rooms, review) + write 1-page sorting summary",                    aws:"HANDS-ON: cross-account role assumption" },
  { d:17, topic:"Binary Search",       dsa:"Watch 15 Search Array, 16 Search Range → 2 problems (Binary Search, Search Insert)",  aws:"S3 basics, buckets, objects" },
  { d:18, topic:"Binary Search",       dsa:"3 problems (Search Rotated, Find Min in Rotated, Find Peak)",                          aws:"S3 storage classes" },
  { d:19, topic:"Binary Search",       dsa:"3 problems (Sqrt(x), First Bad Version, Koko Eating Bananas)",                         aws:"S3 lifecycle policies" },
  { d:20, topic:"Trees",               dsa:"Watch 17 Binary Tree → 1 problem (Invert Tree)",                                       aws:"S3 versioning" },
  { d:21, topic:"Trees",               dsa:"Watch 18 BST → 2 problems (Max Depth, Same Tree)",                                     aws:"S3 encryption (SSE-S3, SSE-KMS, SSE-C)" },
  { d:22, topic:"Trees",               dsa:"Watch 19 Insert/Remove, 20 DFS → 2 problems (Subtree, LCA of BST)",                   aws:"HANDS-ON: S3 static website hosting" },
  { d:23, topic:"Trees",               dsa:"Watch 21 BFS, 22 Sets/Maps → 2 problems (Level Order, Validate BST)",                 aws:"HANDS-ON: S3 CORS configuration" },
  { d:24, topic:"Trees",               dsa:"3 problems (Kth Smallest in BST, Build Tree from In+Pre, Path Sum)",                   aws:"S3 bucket policies vs ACLs" },
  { d:25, topic:"Trees",               dsa:"Review + re-derive 3 hardest tree problems",                                           aws:"S3 transfer acceleration + presigned URLs" },
  { d:26, topic:"Backtracking",        dsa:"Watch 23 Tree Maze → 3 problems (Subsets, Combination Sum, Permutations)",            aws:"VPC architecture overview" },
  { d:27, topic:"Backtracking",        dsa:"4 problems (Word Search, N-Queens, Palindrome Partition, Letter Combos Phone)",        aws:"Subnets — public vs private" },
  { d:28, topic:"Heap/Priority Queue", dsa:"Watch 24 Properties, 25 Push/Pop → 2 problems (Kth Largest Stream, Last Stone Weight)", aws:"Route tables, internet gateway" },
  { d:29, topic:"Heap/Priority Queue", dsa:"Watch 26 Heapify → 2 problems (K Closest Points, Task Scheduler)",                    aws:"NAT gateway vs NAT instance" },
  { d:30, topic:"Heap/Priority Queue", dsa:"3 problems (Design Twitter, Top K Frequent, Find Median from Stream)",                 aws:"Security groups vs NACLs" },
  { d:31, topic:"Heap/Priority Queue", dsa:"3 problems (Merge K Sorted Lists, Reorganize String, IPO)",                            aws:"VPC peering basics" },
  { d:32, topic:"Hashing",             dsa:"Watch 27 Usage, 28 Implementation → 3 problems (Group Anagrams, Valid Anagram, Top K)", aws:"Transit gateway + VPC endpoints" },
  { d:33, topic:"Hashing",             dsa:"4 problems (Longest Consecutive, Subarray Sum=K, Design HashMap, Design HashSet)",      aws:"VPN + Direct Connect basics" },
  { d:34, topic:"Hashing",             dsa:"3 problems (Happy Number, Isomorphic Strings, Word Pattern)",                          aws:"HANDS-ON: build custom VPC w/ public+private subnets" },
  { d:35, topic:"Graphs",              dsa:"Watch 29 Intro, 30 Matrix DFS → 2 problems (Number of Islands, Clone Graph)",         aws:"HANDS-ON: launch EC2 inside your custom VPC" },
  { d:36, topic:"Graphs",              dsa:"Watch 31 Matrix BFS, 32 Adjacency List → 2 problems (Pacific Atlantic, Surrounded Regions)", aws:"VPC flow logs" },
  { d:37, topic:"Graphs",              dsa:"3 problems (Rotting Oranges, Walls and Gates, Course Schedule)",                       aws:"EC2 instance types overview" },
  { d:38, topic:"Graphs",              dsa:"3 problems (Course Schedule II, Redundant Connection, Word Ladder)",                   aws:"AMIs + custom AMIs" },
  { d:39, topic:"Graphs",              dsa:"Review graph problems + write 1-page summary",                                         aws:"EC2 purchasing — on-demand/reserved/spot/savings plans" },
  { d:40, topic:"Dynamic Programming", dsa:"Watch 33 1-D DP → 2 problems (Climbing Stairs, House Robber)",                        aws:"EC2 user data + instance metadata" },
  { d:41, topic:"Dynamic Programming", dsa:"Watch 34 2-D DP → 2 problems (House Robber II, Coin Change)",                         aws:"EBS volume types (gp3, io2, st1, sc1)" },
  { d:42, topic:"Dynamic Programming", dsa:"3 problems (LIS, Word Break, Unique Paths)",                                           aws:"EBS snapshots + AMI from snapshot" },
  { d:43, topic:"Dynamic Programming", dsa:"3 problems (Min Path Sum, Longest Palindromic Substring, Decode Ways)",                aws:"EFS vs FSx" },
  { d:44, topic:"Dynamic Programming", dsa:"Review + re-solve 3 hardest DP problems",                                              aws:"Placement groups + ENIs" },
  { d:45, topic:"Bit Manipulation",    dsa:"Watch 35 Bit Operator → 3 problems (Single Number, Number of 1 Bits, Counting Bits)", aws:"HANDS-ON: WordPress on EC2 (full LAMP install)" },
  { d:46, topic:"Bit Manipulation",    dsa:"3 problems (Reverse Bits, Missing Number, Sum of Two Integers)",                       aws:"HANDS-ON: take EBS snapshot, restore to new instance" },
  { d:47, topic:"Bit Manipulation",    dsa:"3 problems (Hamming Distance, Power of Two, Power of Four)",                           aws:"EC2 bootstrap via user data script" },
  { d:48, topic:"Phase 1 Wrap",        dsa:"1 problem (XOR Queries) + REST + FREE MOCK INTERVIEW (Pramp)",                        aws:"EC2 hibernate, stop vs terminate" },

  // ==== PHASE 2: DSA Advanced + AWS DB/Scaling (Days 49-76) ====
  { d:49, topic:"Array Patterns",      dsa:"Watch Kadane's → 2 problems (Maximum Subarray, Max Sum Circular Subarray)",            aws:"Route 53 hosted zones" },
  { d:50, topic:"Array Patterns",      dsa:"Watch Sliding Window Fixed → 2 problems (Longest Substr Without Repeat, SW Max)",      aws:"Routing policies — simple/weighted/latency/geo" },
  { d:51, topic:"Array Patterns",      dsa:"Watch Sliding Window Variable → 2 problems (Min Window Substring, Subarray Sum=K)",    aws:"Failover routing + health checks" },
  { d:52, topic:"Array Patterns",      dsa:"Watch Two Pointers + Prefix Sums → 3 problems (3Sum, Container w/ Most Water, Product Except Self)", aws:"HANDS-ON: failover setup between 2 regions" },
  { d:53, topic:"Fast/Slow Pointers",  dsa:"Watch Fast/Slow Pointers → 3 problems (LL Cycle II, Find Duplicate, Middle of LL)",   aws:"RDS basics, engines, instance classes" },
  { d:54, topic:"Fast/Slow Pointers",  dsa:"4 problems (Happy Number, Palindrome LL, Reorder List, Sort List)",                    aws:"RDS Multi-AZ (HA)" },
  { d:55, topic:"Fast/Slow Pointers",  dsa:"3 problems (Remove Nth, Intersection of LL, re-solve LRU)",                            aws:"RDS read replicas (scaling reads)" },
  { d:56, topic:"Tries/Advanced Trees", dsa:"Watch Trie → 2 problems (Implement Trie, Add and Search Word)",                       aws:"RDS backups, snapshots, restore" },
  { d:57, topic:"Tries/Advanced Trees", dsa:"Watch Union Find → 2 problems (Word Search II, Number of Islands II)",                aws:"Aurora architecture + storage layer" },
  { d:58, topic:"Tries/Advanced Trees", dsa:"2 problems (Redundant Connection, Accounts Merge)",                                   aws:"HANDS-ON: Aurora Global Database" },
  { d:59, topic:"Tries/Advanced Trees", dsa:"Watch Segment Tree → 2 problems (Range Sum Query Mutable, Count Smaller Numbers)",    aws:"DynamoDB basics, partition/sort keys" },
  { d:60, topic:"Tries/Advanced Trees", dsa:"Watch Iterative DFS → 2 problems (Longest Consecutive UF, Graph Valid Tree)",         aws:"DynamoDB GSI vs LSI" },
  { d:61, topic:"Heaps Advanced",      dsa:"Watch Two-heap pattern → 3 problems (Find Median Stream, SW Median, IPO)",            aws:"DynamoDB streams + DAX" },
  { d:62, topic:"Heaps Advanced",      dsa:"4 problems (Kth Largest Stream, Merge K Sorted, Reorganize String, Top K Words)",      aws:"DynamoDB on-demand vs provisioned + auto-scaling" },
  { d:63, topic:"Heaps Advanced",      dsa:"3 problems (Network Delay Time, K Closest Points, Task Scheduler)",                    aws:"ElastiCache Redis vs Memcached" },
  { d:64, topic:"Backtracking Adv",    dsa:"Watch Subsets → 3 problems (Subsets II, Comb Sum II, Permutations II)",               aws:"ALB vs NLB vs CLB" },
  { d:65, topic:"Backtracking Adv",    dsa:"Watch Combinations → 2 problems (N-Queens, Sudoku Solver)",                            aws:"Target groups + health checks" },
  { d:66, topic:"Backtracking Adv",    dsa:"Watch Permutations → 2 problems (Palindrome Partitioning, Word Search)",               aws:"Sticky sessions + cross-zone load balancing" },
  { d:67, topic:"Backtracking Adv",    dsa:"3 problems (Restore IP Addresses, Generate Parens, Letter Combos)",                    aws:"Auto Scaling Groups" },
  { d:68, topic:"Graphs Advanced",     dsa:"Watch Dijkstra → 3 problems (Network Delay Time, Swim in Rising Water, Path Max Prob)", aws:"ASG scaling policies (target/step/scheduled)" },
  { d:69, topic:"Graphs Advanced",     dsa:"Watch Prim's → 2 problems (Min Cost Connect Points, MST)",                             aws:"Launch templates vs launch configs" },
  { d:70, topic:"Graphs Advanced",     dsa:"Watch Kruskal's → 2 problems (Critical Connections, Reconstruct Itinerary)",           aws:"HANDS-ON: full ASG + ALB end-to-end" },
  { d:71, topic:"Graphs Advanced",     dsa:"Watch Topological Sort → 3 problems (Course Schedule II, Alien Dict, Cheapest Flights K Stops)", aws:"CloudWatch metrics + scaling triggers" },
  { d:72, topic:"DP Advanced",         dsa:"Watch 0/1 Knapsack → 2 problems (Partition Equal Subset, Target Sum)",                aws:"Lambda basics, runtimes, limits" },
  { d:73, topic:"DP Advanced",         dsa:"Watch Unbounded Knapsack → 2 problems (Coin Change II, Combination Sum IV)",          aws:"Lambda triggers (S3, API GW, EventBridge)" },
  { d:74, topic:"DP Advanced",         dsa:"Watch LCS → 2 problems (LCS, Edit Distance)",                                          aws:"API Gateway REST + HTTP" },
  { d:75, topic:"DP Advanced",         dsa:"Watch Palindromes → 2 problems (Longest Palindromic Subseq, Palindrome Partitioning II)", aws:"SQS Standard vs FIFO" },
  { d:76, topic:"Phase 2 Wrap",        dsa:"2 problems (Ones and Zeroes, Distinct Subsequences) + REST + MOCK INTERVIEW #2",      aws:"SNS topics + fan-out pattern" },

  // ==== PHASE 3: System Design Beginner + AWS Serverless/Security (Days 77-96) ====
  { d:77, topic:"SD: Foundations",     dsa:"Watch SD-Beg #00 Computer Architecture + memorize latency numbers",                    aws:"Step Functions basics" },
  { d:78, topic:"SD: Foundations",     dsa:"Watch SD-Beg #01 Application Architecture + draw last project on Excalidraw",          aws:"EventBridge rules + targets" },
  { d:79, topic:"SD: Foundations",     dsa:"Watch SD-Beg #02 Design Requirements + write FR/NFR for Instagram",                    aws:"HANDS-ON: Pet-Cuddle-o-Tron part 1 (DynamoDB + Lambda + SNS)" },
  { d:80, topic:"SD: Networking",      dsa:"Watch SD-Beg #03 Networking Basics + traceroute google.com + draw OSI",                aws:"HANDS-ON: Pet-Cuddle-o-Tron part 2 (Step Functions wiring)" },
  { d:81, topic:"SD: Networking",      dsa:"Watch SD-Beg #04 TCP/UDP + run nc TCP server + client",                                aws:"HANDS-ON: Pet-Cuddle-o-Tron part 3 (API Gateway + verification)" },
  { d:82, topic:"SD: Networking",      dsa:"Watch SD-Beg #05 DNS + dig +trace + /etc/hosts override",                              aws:"Serverless cost model + cold starts" },
  { d:83, topic:"SD: Protocols",       dsa:"Watch SD-Beg #06 HTTP + curl -v + inspect headers",                                    aws:"CloudFront basics, distributions, origins" },
  { d:84, topic:"SD: Protocols",       dsa:"Watch SD-Beg #07 WebSockets + build 50-line WS chat",                                  aws:"CloudFront caching, TTLs, invalidations" },
  { d:85, topic:"SD: APIs",            dsa:"Watch SD-Beg #08 API Paradigms + compare REST/GraphQL/gRPC on paper",                  aws:"CloudFront signed URLs + OAI/OAC" },
  { d:86, topic:"SD: APIs",            dsa:"Watch SD-Beg #09 API Design + design REST API for TinyURL on paper",                   aws:"Global Accelerator vs CloudFront" },
  { d:87, topic:"SD: Caching",         dsa:"Watch SD-Beg #10 Caching + re-implement LRU",                                          aws:"HANDS-ON: CloudFront in front of S3 static site" },
  { d:88, topic:"SD: Delivery",        dsa:"Watch SD-Beg #11 CDNs + read CloudFront/Fastly architecture",                          aws:"KMS, Secrets Manager, Parameter Store" },
  { d:89, topic:"SD: Delivery",        dsa:"Watch SD-Beg #12 Proxies/LB + NGINX local 2-backend reverse proxy",                    aws:"GuardDuty, Macie, Inspector overview" },
  { d:90, topic:"SD: Delivery",        dsa:"Watch SD-Beg #13 Consistent Hashing + implement hash ring in code",                    aws:"WAF + Shield Standard vs Advanced" },
  { d:91, topic:"SD: Databases",       dsa:"Watch SD-Beg #14 SQL + design Twitter schema + write 5 JOIN queries",                  aws:"CloudTrail + AWS Config + CloudWatch Logs" },
  { d:92, topic:"SD: Databases",       dsa:"Watch SD-Beg #15 NoSQL + compare DynamoDB/MongoDB/Cassandra",                          aws:"Cost Explorer + Budgets + Savings Plans deep dive" },
  { d:93, topic:"SD: Databases",       dsa:"Watch SD-Beg #16 Replication & Sharding + draw master-slave vs multi-master",          aws:"ML services tour — Rekognition, Comprehend, Polly, Translate" },
  { d:94, topic:"SD: Theory",          dsa:"Watch SD-Beg #17 CAP Theorem + place 5 DBs on CAP triangle",                           aws:"Forecast + Personalize + SageMaker overview" },
  { d:95, topic:"SD: Storage",         dsa:"Watch SD-Beg #18 Object Storage + read S3 deep architecture",                          aws:"⚠️ BOOK AWS SAA EXAM for Day 113 + Practice Test 1" },
  { d:96, topic:"SD: Messaging",       dsa:"Watch SD-Beg #19 Message Queues + docker run RabbitMQ/Redis",                          aws:"Review Practice Test 1 — note weak areas" },

  // ==== PHASE 4: System Design Interview + AWS Exam Sprint (Days 97-116) ====
  { d:97,  topic:"SD: Rate Limiter",     dsa:"Watch SD-Int #0 How to Approach + #1 Rate Limiter",                                  aws:"Practice Test 2" },
  { d:98,  topic:"SD: Rate Limiter",     dsa:"Re-draw Rate Limiter from BLANK page (no notes)",                                    aws:"Review PT2 + weak-topic drill" },
  { d:99,  topic:"SD: TinyURL",          dsa:"Watch SD-Int #2 TinyURL design",                                                     aws:"VPC weak-area review" },
  { d:100, topic:"SD: TinyURL",          dsa:"Re-draw TinyURL from BLANK page",                                                    aws:"IAM weak-area review" },
  { d:101, topic:"SD: Twitter",          dsa:"Watch SD-Int #3 Twitter design",                                                     aws:"Practice Test 3" },
  { d:102, topic:"SD: Twitter",          dsa:"Re-draw Twitter from BLANK page",                                                    aws:"Review PT3" },
  { d:103, topic:"SD: Discord",          dsa:"Watch SD-Int #4 Discord design",                                                     aws:"S3 + EBS + EFS comparison drill" },
  { d:104, topic:"SD: Discord",          dsa:"Re-draw Discord from BLANK page",                                                    aws:"RDS + Aurora + DynamoDB drill" },
  { d:105, topic:"SD: YouTube",          dsa:"Watch SD-Int #5 YouTube design",                                                     aws:"Practice Test 4" },
  { d:106, topic:"SD: YouTube",          dsa:"Re-draw YouTube from BLANK page",                                                    aws:"Review PT4" },
  { d:107, topic:"SD: Google Drive",     dsa:"Watch SD-Int #6 Google Drive design",                                                aws:"Lambda + SQS + SNS + Step Functions drill" },
  { d:108, topic:"SD: Google Drive",     dsa:"Re-draw Drive from BLANK page",                                                      aws:"Networking — Route 53 + CloudFront + GA drill" },
  { d:109, topic:"SD: Google Maps",      dsa:"Watch SD-Int #7 Google Maps design",                                                 aws:"Practice Test 5 (FULL timed simulation)" },
  { d:110, topic:"SD: Google Maps",      dsa:"Re-draw Maps from BLANK page",                                                       aws:"Review PT5 — nail ALL remaining weak areas" },
  { d:111, topic:"SD: KV Store",         dsa:"Watch SD-Int #8 Key-Value Store",                                                    aws:"Security services drill (KMS, GuardDuty, WAF)" },
  { d:112, topic:"SD: Distributed MQ",   dsa:"Watch SD-Int #9 Distributed Message Queue",                                          aws:"⚠️ LIGHT review only. DO NOT cram. Sleep early." },
  { d:113, topic:"🏆 EXAM DAY",           dsa:"Light DSA warm-up — re-solve 5 favorite easy problems",                              aws:"🏆 TAKE THE AWS SAA EXAM. You got this." },
  { d:114, topic:"SD: Re-do",            dsa:"Re-draw KV Store + Distributed MQ from BLANK page",                                  aws:"(AWS done!) Start behavioral STAR story writing" },
  { d:115, topic:"SD: Re-do",            dsa:"Re-do 2 weakest SD designs from memory",                                             aws:"Write Behavioral STAR story #1-2" },
  { d:116, topic:"SD: Re-do",            dsa:"Re-do 2 weakest SD designs from memory",                                             aws:"Write Behavioral STAR story #3-4" },

  // ==== PHASE 5: OOD + Mocks + Final Polish (Days 117-130) ====
  { d:117, topic:"OOD: Parking Lot",     dsa:"OOD — Parking Lot: watch + design class diagram from scratch",                       aws:"Write Behavioral STAR story #5" },
  { d:118, topic:"OOD: Parking Lot",     dsa:"OOD — Parking Lot: code it end-to-end in your language",                             aws:"Write Behavioral STAR story #6" },
  { d:119, topic:"OOD: Blackjack",       dsa:"OOD — Blackjack: watch + design",                                                    aws:"Re-derive 5 hardest DSA problems on paper" },
  { d:120, topic:"OOD: Blackjack",       dsa:"OOD — Blackjack: code it",                                                           aws:"Re-draw 1 favorite SD design from memory" },
  { d:121, topic:"OOD: Connect Four",    dsa:"OOD — Connect Four: full design + code",                                             aws:"Re-derive 5 hardest DSA problems on paper" },
  { d:122, topic:"OOD: Bank",            dsa:"OOD — Bank: full design + code",                                                     aws:"Re-draw 1 SD design from memory" },
  { d:123, topic:"OOD: Movie Rec",       dsa:"OOD — Movie Recommendation: full design + code",                                     aws:"Re-derive 5 hardest DSA problems on paper" },
  { d:124, topic:"Mock Interview",       dsa:"🎤 MOCK INTERVIEW #3 — Pramp / Interviewing.io (coding focus)",                       aws:"Mock retro + weak-pattern notes" },
  { d:125, topic:"Drilling",             dsa:"Drill 10 hardest problems from your notebook",                                       aws:"Behavioral rehearsal — verbal practice all 6 stories" },
  { d:126, topic:"Drilling",             dsa:"Drill 5 hardest graph + 5 hardest DP problems",                                      aws:"Behavioral rehearsal — verbal practice all 6 stories" },
  { d:127, topic:"Mock Interview",       dsa:"🎤 MOCK INTERVIEW #4 — system design focus",                                          aws:"Mock retro + identify last gaps" },
  { d:128, topic:"Final Polish",         dsa:"Re-solve 5 favorite problems for confidence",                                        aws:"Re-draw favorite SD design from memory" },
  { d:129, topic:"Resume + LinkedIn",    dsa:"Light review only — NO new content (rest your brain)",                               aws:"✨ Polish resume + update LinkedIn + headshot" },
  { d:130, topic:"🎉 APPLY!",             dsa:"🎉 REST. You did it. APPLY TO FAANG TODAY.",                                          aws:"🎉 Submit applications. Start company-specific prep tomorrow." },
];

// ===== Bonus content (post-Day-130) =====
const BONUS = {
  resume: {
    title: "Resume + LinkedIn polish",
    when: "Day 129 (Thu Oct 1, 2026)",
    icon: "✨",
    items: [
      "Tailor resume to 1 page (recruiters spend 6 seconds)",
      "Quantify every bullet: numbers, %, $, time saved",
      "Drop 'responsible for' — replace with action verbs (Built, Shipped, Reduced, Designed)",
      "List 3-5 strongest projects only; cut everything else",
      "LinkedIn headline: '<Role> @ <Co> | <unique angle>'",
      "LinkedIn About: 3 short paragraphs — what you do, proof, what's next",
      "Add fresh professional headshot (Day 129)",
      "Turn on 'Open to work' (privately to recruiters only)",
      "Connect with 10 FAANG recruiters; send no message",
      "Pin top 3 GitHub repos with strong READMEs",
    ],
  },
  companies: {
    title: "Company-specific prep",
    when: "After Day 130 — 1 day per top target",
    icon: "🏢",
    items: [
      { co: "Google", emoji: "🟢", links: [
        { name: "How We Hire (official)", url: "https://careers.google.com/how-we-hire/" },
        { name: "Google Tech Interview Guide", url: "https://techdevguide.withgoogle.com/" },
        { name: "LeetCode Google-tagged", url: "https://leetcode.com/company/google/" },
      ], checks: [
        "Read 'How We Hire' page end-to-end",
        "Practice 10 Google-tagged LeetCode problems (most recent 6 months)",
        "Study Googleyness — GCA, role-related, leadership, collaboration",
        "Watch 'Life at Google' YouTube playlist",
        "Behavioral: bias for action, navigating ambiguity, scope",
        "Mock a Google-style 45-min coding round (one medium, one hard)",
      ]},
      { co: "Meta (Facebook)", emoji: "🔵", links: [
        { name: "Meta Engineering Blog", url: "https://engineering.fb.com/" },
        { name: "LeetCode Meta-tagged", url: "https://leetcode.com/company/facebook/" },
        { name: "Meta interview prep (official)", url: "https://www.metacareers.com/swe-prep-onsite/" },
      ], checks: [
        "Read Meta SWE onsite prep guide",
        "Practice 10 Meta-tagged problems (last 6 months frequency)",
        "Study 6 values: Move Fast, Be Bold, Focus on Impact, Be Open, Build Social Value, Meta Mindset",
        "System design: news feed, messenger, live comments, story ranking",
        "Behavioral: conflict resolution, disagreement, owning mistakes",
        "Practice scribble-fast pseudocode — Meta penalizes slow typing",
      ]},
      { co: "Amazon", emoji: "🟠", links: [
        { name: "Leadership Principles (official)", url: "https://www.amazon.jobs/en/principles" },
        { name: "Amazon interview prep", url: "https://www.amazon.jobs/en/landing_pages/software-development-topics" },
        { name: "LeetCode Amazon-tagged", url: "https://leetcode.com/company/amazon/" },
      ], checks: [
        "Memorize 16 Leadership Principles COLD (recite from memory)",
        "Write 2 STAR stories per LP = 32 stories total",
        "Practice 10 Amazon-tagged LeetCode problems",
        "Study Bar Raiser format — one interviewer is a culture check",
        "Behavioral = 50%+ of loop — over-prepare it",
        "Prep specifically: Customer Obsession, Ownership, Dive Deep, Bias for Action",
      ]},
      { co: "Netflix", emoji: "🔴", links: [
        { name: "Netflix Culture Memo", url: "https://jobs.netflix.com/culture" },
        { name: "Netflix Tech Blog", url: "https://netflixtechblog.com/" },
        { name: "Netflix Jobs", url: "https://jobs.netflix.com/" },
      ], checks: [
        "Read Netflix Culture Memo cover to cover (2x)",
        "Understand 'Dream Team' — no Brilliant Jerks",
        "Senior-only loop — heavy SD + judgment, lighter LeetCode",
        "Prep for 'context not control' style questions",
        "Familiarize with chaos engineering, microservices at Netflix scale",
      ]},
      { co: "Apple", emoji: "⚪", links: [
        { name: "Apple Jobs", url: "https://jobs.apple.com/" },
        { name: "Apple Engineering Roles", url: "https://www.apple.com/careers/us/teams.html" },
      ], checks: [
        "Pick your team: Core OS, App Frameworks, Siri, Health, Hardware Engineering",
        "Fundamentals: OS, memory mgmt, concurrency, networking",
        "Embrace the secrecy — be OK not knowing team details",
        "Behavioral: craftsmanship, attention to detail, simplicity",
        "Strong on Swift / Objective-C if iOS team; C/C++ if systems",
      ]},
      { co: "Microsoft", emoji: "🟦", links: [
        { name: "Microsoft Careers", url: "https://careers.microsoft.com/" },
        { name: "Microsoft Interview Prep", url: "https://careers.microsoft.com/v2/global/en/interview-tips.html" },
        { name: "LeetCode Microsoft-tagged", url: "https://leetcode.com/company/microsoft/" },
      ], checks: [
        "Practice 10 Microsoft-tagged problems",
        "Study growth mindset culture (Satya Nadella era)",
        "Prep on Azure, AI integration, productivity stack questions",
        "Behavioral: customer empathy, growth mindset, one Microsoft",
      ]},
      { co: "Stripe", emoji: "🟣", links: [
        { name: "Stripe Engineering", url: "https://stripe.com/blog/engineering" },
        { name: "Stripe Interview Prep", url: "https://stripe.com/jobs/interview" },
      ], checks: [
        "Read Stripe Press essays (e.g. Patrick Collison)",
        "Prep for take-home + integration round (4 rounds, 1 day)",
        "Strong API design + payments domain knowledge",
        "Behavioral: rigor, autonomy, writing skills (they ask for written samples)",
      ]},
      { co: "Airbnb", emoji: "🪻", links: [
        { name: "Airbnb Engineering", url: "https://medium.com/airbnb-engineering" },
        { name: "Airbnb Careers", url: "https://careers.airbnb.com/" },
      ], checks: [
        "Practice 10 Airbnb-tagged problems",
        "Prep cross-functional round (very important — soft skills heavy)",
        "Study Core Values: Champion the Mission, Be a Host, Embrace the Adventure",
        "System design: design search, design booking, design payments",
      ]},
      { co: "Uber", emoji: "⬛", links: [
        { name: "Uber Engineering", url: "https://www.uber.com/blog/engineering/" },
        { name: "Uber Careers", url: "https://www.uber.com/us/en/careers/" },
      ], checks: [
        "Practice 10 Uber-tagged problems (geo + real-time heavy)",
        "System design: dispatch, surge pricing, ETA estimation",
        "Behavioral: scope, autonomy, conflict, impact",
        "Prep on rate-limiting + microservice patterns",
      ]},
      { co: "LinkedIn", emoji: "🟦", links: [
        { name: "LinkedIn Engineering Blog", url: "https://engineering.linkedin.com/blog" },
        { name: "LinkedIn Careers", url: "https://careers.linkedin.com/" },
      ], checks: [
        "Practice 10 LinkedIn-tagged problems",
        "Strong on social graph algorithms",
        "System design: feed, search, messaging, recommendations",
        "Behavioral: collaboration, transformation, members first",
      ]},
    ],
  },

  studyMaterials: {
    title: "Study material library",
    icon: "📚",
    description: "Curated free + paid resources — bookmark these on day 1.",
    categories: [
      { name: "🧠 DSA practice", links: [
        { name: "NeetCode 150 (free)", url: "https://neetcode.io/practice", desc: "The 150 problems FAANG actually asks. Organized by pattern." },
        { name: "LeetCode Patterns — Sean Prashad", url: "https://seanprashad.com/leetcode-patterns/", desc: "170 problems grouped by 14 patterns. Free." },
        { name: "Blind 75 (original)", url: "https://www.teamblind.com/post/New-Year-Gift---Curated-List-of-Top-75-LeetCode-Questions-to-Save-Your-Time-OaM1orEU", desc: "The OG curated FAANG 75." },
        { name: "Grind 75", url: "https://www.techinterviewhandbook.org/grind75", desc: "Blind 75 + extras with scheduler." },
        { name: "Striver SDE Sheet", url: "https://takeuforward.org/interviews/strivers-sde-sheet-top-coding-interview-problems/", desc: "Top 191 problems, Indian-prep favorite." },
        { name: "AlgoExpert (paid)", url: "https://www.algoexpert.io/", desc: "Video explanations, $99. Great supplementary." },
      ]},
      { name: "🏗️ System Design", links: [
        { name: "System Design Primer (GitHub, 280k★)", url: "https://github.com/donnemartin/system-design-primer", desc: "The bible. Free. Start here." },
        { name: "ByteByteGo Newsletter (Alex Xu)", url: "https://bytebytego.com/", desc: "Weekly SD breakdowns. Free + paid tier." },
        { name: "Hello Interview", url: "https://www.hellointerview.com/", desc: "Free SD interview guides + mock platform." },
        { name: "High Scalability", url: "http://highscalability.com/", desc: "Real architecture deep dives from production systems." },
        { name: "Designing Data-Intensive Apps (book)", url: "https://dataintensive.net/", desc: "MUST read for L5+. Kleppmann is the GOAT." },
        { name: "Grokking the SD Interview", url: "https://www.educative.io/courses/grokking-the-system-design-interview", desc: "Paid, ~$80. Structured curriculum." },
        { name: "InfoQ Architecture", url: "https://www.infoq.com/architecture-and-design/", desc: "FAANG engineers writing about their stacks." },
      ]},
      { name: "🎤 Mock interviews", links: [
        { name: "Pramp (free peer mocks)", url: "https://www.pramp.com/", desc: "Free. Schedule 2-3 in your final 3 weeks." },
        { name: "interviewing.io", url: "https://interviewing.io/", desc: "Anonymous mocks with FAANG engineers. Some free, some paid." },
        { name: "Exponent", url: "https://www.tryexponent.com/", desc: "Paid mocks + interview courses. PMs and SWEs." },
        { name: "Meetapro", url: "https://meetapro.com/", desc: "Marketplace for hour-long mocks with engineers from top companies." },
      ]},
      { name: "🗣️ Behavioral", links: [
        { name: "Amazon Leadership Principles", url: "https://www.amazon.jobs/en/principles", desc: "Memorize these even if you're not interviewing at Amazon." },
        { name: "STAR method guide", url: "https://www.themuse.com/advice/star-interview-method-nontraditional-job-seeker", desc: "Situation, Task, Action, Result framework." },
        { name: "TopMate behavioral coaches", url: "https://topmate.io/", desc: "Book 30-min sessions with FAANG engineers for story review." },
        { name: "Tech Lead Coaching (Patrick Shyu)", url: "https://www.youtube.com/@TechLead", desc: "Free YouTube. Behavioral war stories." },
      ]},
      { name: "☁️ AWS SAA", links: [
        { name: "Adrian Cantrill SAA course", url: "https://learn.cantrill.io/p/aws-certified-solutions-architect-associate-saa-c03", desc: "Best-in-class SAA course. ~$40 lifetime." },
        { name: "Stephane Maarek (Udemy)", url: "https://www.udemy.com/course/aws-certified-solutions-architect-associate-saa-c03/", desc: "Most popular SAA course on Udemy. ~$15 on sale." },
        { name: "Tutorials Dojo practice tests", url: "https://portal.tutorialsdojo.com/courses/aws-certified-solutions-architect-associate-practice-exams/", desc: "Best practice exams. ~$15. Mandatory." },
        { name: "AWS Skill Builder (free)", url: "https://skillbuilder.aws/", desc: "Official AWS free labs + practice questions." },
        { name: "AWS Well-Architected Labs", url: "https://wellarchitectedlabs.com/", desc: "Free hands-on labs from AWS." },
        { name: "ExamPro free SAA course", url: "https://www.exampro.co/", desc: "Andrew Brown's free SAA course (YouTube + site)." },
      ]},
      { name: "📝 Resume + Apply", links: [
        { name: "Resume Worded", url: "https://resumeworded.com/", desc: "Free AI resume scoring against FAANG bar." },
        { name: "Tech Interview Handbook", url: "https://www.techinterviewhandbook.org/", desc: "Full free guide — resume, apply, interview." },
        { name: "levels.fyi", url: "https://www.levels.fyi/", desc: "Real FAANG comp data + level matching." },
        { name: "Blind app", url: "https://www.teamblind.com/", desc: "Anonymous tech forum. Salary, layoffs, real talk." },
      ]},
      { name: "💼 Negotiation", links: [
        { name: "Ten Rules for Negotiating (Haseeb Qureshi)", url: "https://www.kalzumeus.com/2012/01/23/salary-negotiation/", desc: "The most-shared negotiation essay in tech. Read it twice." },
        { name: "Negotiating Your Salary — Haseeb Qureshi", url: "https://haseebq.com/my-ten-rules-for-negotiating-a-job-offer/", desc: "Companion to above. Tactical scripts." },
        { name: "Never Split the Difference (book)", url: "https://www.amazon.com/Never-Split-Difference-Negotiating-Depended/dp/0062407805", desc: "Chris Voss FBI hostage negotiator. The book to read." },
      ]},
      { name: "📰 FAANG engineering blogs", links: [
        { name: "Meta Engineering", url: "https://engineering.fb.com/" },
        { name: "Netflix Tech Blog", url: "https://netflixtechblog.com/" },
        { name: "Google Cloud Blog (architecture)", url: "https://cloud.google.com/blog/topics/developers-practitioners" },
        { name: "Amazon Builders' Library", url: "https://aws.amazon.com/builders-library/" },
        { name: "Uber Engineering", url: "https://www.uber.com/blog/engineering/" },
        { name: "LinkedIn Engineering", url: "https://engineering.linkedin.com/blog" },
        { name: "Airbnb Tech", url: "https://medium.com/airbnb-engineering" },
        { name: "Stripe Engineering", url: "https://stripe.com/blog/engineering" },
        { name: "Discord Engineering", url: "https://discord.com/blog/category/engineering" },
        { name: "Dropbox Tech", url: "https://dropbox.tech/" },
      ]},
    ],
  },
  reading: {
    title: "Never Split the Difference (negotiation)",
    when: "Weekends during plan + before offer",
    icon: "📖",
    items: [
      "Ch 1 — The New Rules",
      "Ch 2 — Be a Mirror",
      "Ch 3 — Don't Feel Their Pain, Label It",
      "Ch 4 — Beware 'Yes', Master 'No'",
      "Ch 5 — Trigger the Two Words That Transform Negotiation",
      "Ch 6 — Bend Their Reality",
      "Ch 7 — Create the Illusion of Control",
      "Ch 8 — Guarantee Execution",
      "Ch 9 — Bargain Hard",
      "Ch 10 — Find the Black Swan",
      "💼 Practice: write your salary ask + counter scripts",
    ],
  },
};

// ===== Motivational quotes =====
const QUOTES = [
  "Compound effort beats peak performance.",
  "Show up. The rest is details.",
  "The best time was 100 days ago. The second best time is today.",
  "Every problem you solve is a brick in your FAANG wall.",
  "Your future self is watching. Don't disappoint them.",
  "Comparison is the thief of joy. Beat yesterday-you.",
  "Hard problems are easy problems you haven't broken down enough.",
  "You're not behind. You're early.",
  "Every line of code is reps. Every problem is a set.",
  "Discipline > motivation. Show up anyway.",
  "Don't break the chain.",
  "Slow is smooth. Smooth is fast.",
  "The grind is the gift.",
  "Boring consistency beats spicy chaos.",
  "Your only job today is the next rep.",
  "FAANG isn't a destination. It's a checkpoint.",
  "Sweat in training so you don't bleed in interviews.",
  "Confused is the doorway to learning. Stay there.",
  "Hard now, easy later. Or easy now, hard forever.",
  "You don't need motivation. You need a system.",
  "If it's important, do it every day.",
  "Every day done = one less day to grind.",
  "Future you is begging you to start.",
  "You're closer than you think.",
  "Streak > intensity.",
  "Read the editorial. It's not cheating, it's pattern recognition.",
  "Two problems > zero problems.",
  "AWS hands-on > AWS video. Always.",
  "Code today, breathe tomorrow.",
  "Big goals are built from small Tuesday afternoons.",
];

// =====================================================
// Expose globals
// =====================================================
window.PLAN = PLAN;
window.PHASES = PHASES;
window.phaseOf = phaseOf;
window.BONUS = BONUS;
window.QUOTES = QUOTES;
window.START_DATE = START_DATE;
window.TOTAL_DAYS = TOTAL_DAYS;
window.AWS_EXAM_DAY = AWS_EXAM_DAY;
window.APPLY_DAY = APPLY_DAY;
