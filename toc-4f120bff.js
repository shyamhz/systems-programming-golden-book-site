// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="preface.html"><strong aria-hidden="true">1.</strong> 0.0 Index &amp; Book Cover</a></span></li><li class="chapter-item expanded "><li class="part-title">Part 0</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="01-how-a-program-runs.html"><strong aria-hidden="true">2.</strong> Part 0 · Foundations · 0.1 How a Program Runs: Source → Compile → Link → Load → Execute</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="63-bits-types-endianness.html"><strong aria-hidden="true">3.</strong> 0.2 Bits, Types &amp; Endianness</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="64-memory-map-and-pointers.html"><strong aria-hidden="true">4.</strong> 0.3 Memory Map &amp; Pointers</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="65-arrays-and-strings.html"><strong aria-hidden="true">5.</strong> 0.4 Arrays &amp; Strings</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="66-call-stack.html"><strong aria-hidden="true">6.</strong> 0.5 The Call Stack</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="67-structs-and-alignment.html"><strong aria-hidden="true">7.</strong> 0.6 Structs &amp; Alignment</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="68-errors-and-errno.html"><strong aria-hidden="true">8.</strong> 0.7 Errors &amp; errno</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="69-separate-compilation.html"><strong aria-hidden="true">9.</strong> 0.8 Separate Compilation</a></span></li><li class="chapter-item expanded "><li class="part-title">Part 1</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="70-open-read-write.html"><strong aria-hidden="true">10.</strong> 1.1 Open, Read &amp; Write</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="71-partial-io.html"><strong aria-hidden="true">11.</strong> 1.2 Partial I/O</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="72-lseek-and-stat.html"><strong aria-hidden="true">12.</strong> 1.3 lseek &amp; stat</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="73-stdio-binary-text.html"><strong aria-hidden="true">13.</strong> 1.4 stdio Binary &amp; Text</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="74-directories-and-links.html"><strong aria-hidden="true">14.</strong> 1.5 Directories &amp; Links</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="75-permissions.html"><strong aria-hidden="true">15.</strong> 1.6 Permissions</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="76-portable-cp.html"><strong aria-hidden="true">16.</strong> 1.7 Portable cp</a></span></li><li class="chapter-item expanded "><li class="part-title">Part 2</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="77-process-identity.html"><strong aria-hidden="true">17.</strong> 2.1 Process Identity</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="78-fork.html"><strong aria-hidden="true">18.</strong> 2.2 fork: Duplicating a Process</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="79-exec-createprocess.html"><strong aria-hidden="true">19.</strong> 2.3 exec &amp; CreateProcess</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="80-wait-zombies.html"><strong aria-hidden="true">20.</strong> 2.4 wait &amp; Zombies</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="81-signals.html"><strong aria-hidden="true">21.</strong> 2.5 Signals &amp; Handlers</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="82-process-groups-and-jobs.html"><strong aria-hidden="true">22.</strong> 2.6 Process Groups &amp; Job Control</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="83-mini-shell.html"><strong aria-hidden="true">23.</strong> 2.7 Mini-Shell: Built-ins, REPL &amp; Daemons vs Services</a></span></li><li class="chapter-item expanded "><li class="part-title">Part 3</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="84-memory-malloc-family.html"><strong aria-hidden="true">24.</strong> 3.1 malloc Family</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="85-stack-vs-heap.html"><strong aria-hidden="true">25.</strong> 3.2 Stack vs Heap</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="86-virtual-memory.html"><strong aria-hidden="true">26.</strong> 3.3 Virtual Memory</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="87-mmap-mapviewoffile.html"><strong aria-hidden="true">27.</strong> 3.4 mmap / MapViewOfFile</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="88-inspecting-memory.html"><strong aria-hidden="true">28.</strong> 3.5 Inspecting Memory</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="89-debugging-memory.html"><strong aria-hidden="true">29.</strong> 3.6 Debugging Memory</a></span></li><li class="chapter-item expanded "><li class="part-title">Part 4</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="90-threads-create-join.html"><strong aria-hidden="true">30.</strong> Systems Programming Golden Book - 4.1 Threads: Create &amp; Join (C99)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="91-mutexes.html"><strong aria-hidden="true">31.</strong> Systems Programming Golden Book - 4.2 Mutexes: Mutual Exclusion (C99)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="92-condition-variables.html"><strong aria-hidden="true">32.</strong> Systems Programming Golden Book - 4.3 Condition Variables: Waiting Without Spinning (C99)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="93-semaphores.html"><strong aria-hidden="true">33.</strong> Systems Programming Golden Book - 4.4 Semaphores: Counting Tokens (C99)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="94-rwlocks-once.html"><strong aria-hidden="true">34.</strong> Systems Programming Golden Book - 4.5 RW-Locks &amp; Once: Shared Reads, One-Time Init (C99)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="95-races-deadlock.html"><strong aria-hidden="true">35.</strong> Systems Programming Golden Book - 4.6 Races &amp; Deadlock: Anatomy and Prevention (C99)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="96-thread-safety-taxonomy.html"><strong aria-hidden="true">36.</strong> Systems Programming Golden Book - 4.7 Thread-Safety Taxonomy: What You May Call Where (C99)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="97-producer-consumer.html"><strong aria-hidden="true">37.</strong> Systems Programming Golden Book - 4.8 Producer-Consumer Queues: Bounded Handoff (C99)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="98-lockfree.html"><strong aria-hidden="true">38.</strong> Systems Programming Golden Book - 4.9 Lock-Free Concepts: Atomics Without Locks (C99)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="99-tls-cancellation.html"><strong aria-hidden="true">39.</strong> Systems Programming Golden Book - 4.10 TLS &amp; Cancellation: Per-Thread State and Stopping Threads (C99)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="100-thread-pool.html"><strong aria-hidden="true">40.</strong> Systems Programming Golden Book - 4.11 Thread Pool: Reusable Workers (C99)</a></span></li><li class="chapter-item expanded "><li class="part-title">Part 5</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="101-pipes.html"><strong aria-hidden="true">41.</strong> 5.1 Pipes</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="102-fifos-named-pipes.html"><strong aria-hidden="true">42.</strong> 5.2 FIFOs &amp; Named Pipes</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="103-sysv-ipc.html"><strong aria-hidden="true">43.</strong> 5.3 SysV IPC</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="104-posix-ipc.html"><strong aria-hidden="true">44.</strong> 5.4 POSIX IPC</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="105-file-locking.html"><strong aria-hidden="true">45.</strong> 5.5 File Locking</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="106-shared-memory.html"><strong aria-hidden="true">46.</strong> 5.6 Shared Memory</a></span></li><li class="chapter-item expanded "><li class="part-title">Part 6</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="107-tcpip-byte-order.html"><strong aria-hidden="true">47.</strong> 6.1 TCP/IP &amp; Byte Order</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="108-socket-lifecycle-winsock.html"><strong aria-hidden="true">48.</strong> 6.2 Socket Lifecycle &amp; Winsock</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="109-tcp.html"><strong aria-hidden="true">49.</strong> 6.3 TCP</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="110-udp.html"><strong aria-hidden="true">50.</strong> 6.4 UDP</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="111-getaddrinfo.html"><strong aria-hidden="true">51.</strong> 6.5 getaddrinfo</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="112-server-patterns.html"><strong aria-hidden="true">52.</strong> 6.6 Server Patterns</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="113-epoll-kqueue-iocp.html"><strong aria-hidden="true">53.</strong> 6.7 epoll/kqueue/IOCP</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="114-unix-sockets.html"><strong aria-hidden="true">54.</strong> 6.8 Unix Domain Sockets</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="115-timeouts-nonblocking.html"><strong aria-hidden="true">55.</strong> 6.9 Timeouts &amp; Nonblocking (extra)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="116-http-client.html"><strong aria-hidden="true">56.</strong> 6.10 HTTP/1.1 Client</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="117-forgeserve-arch.html"><strong aria-hidden="true">57.</strong> 6.11 ForgeServe Architecture</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="118-forgeserve-core.html"><strong aria-hidden="true">58.</strong> 6.12 ForgeServe Server Core</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="119-forgeserve-hardening.html"><strong aria-hidden="true">59.</strong> 6.13 ForgeServe Hardening &amp; Release</a></span></li><li class="chapter-item expanded "><li class="part-title">Part 7</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="120-users-groups-sids.html"><strong aria-hidden="true">60.</strong> 7.1 Users, Groups &amp; SIDs</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="121-time-epochs.html"><strong aria-hidden="true">61.</strong> 7.2 Time &amp; Epochs</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="122-file-events.html"><strong aria-hidden="true">62.</strong> 7.3 File Events</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="123-xattr-acls.html"><strong aria-hidden="true">63.</strong> 7.4 Xattrs &amp; ACLs</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="124-terminals.html"><strong aria-hidden="true">64.</strong> 7.5 Terminals</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="125-system-info-paths.html"><strong aria-hidden="true">65.</strong> 7.6 System Info &amp; Paths</a></span></li><li class="chapter-item expanded "><li class="part-title">Part 8</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="126-static-libs.html"><strong aria-hidden="true">66.</strong> 8.1 Static Libraries</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="127-shared-libs-dlls.html"><strong aria-hidden="true">67.</strong> 8.2 Shared Libraries &amp; DLLs</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="128-dlopen-loadlibrary.html"><strong aria-hidden="true">68.</strong> 8.3 dlopen &amp; LoadLibrary</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="129-feature-macros.html"><strong aria-hidden="true">69.</strong> 8.4 Feature-Test Macros</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="130-make-cmake.html"><strong aria-hidden="true">70.</strong> 8.5 Make &amp; CMake</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="131-abi.html"><strong aria-hidden="true">71.</strong> 8.6 ABI &amp; Calling Conventions</a></span></li><li class="chapter-item expanded "><li class="part-title">Part 9</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="132-gdb-lldb.html"><strong aria-hidden="true">72.</strong> 9.1 Debugging with gdb/lldb</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="133-strace-dtruss.html"><strong aria-hidden="true">73.</strong> 9.2 Tracing with strace/dtruss</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="134-profiling.html"><strong aria-hidden="true">74.</strong> 9.3 Profiling with perf and gprof</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="135-sanitizers.html"><strong aria-hidden="true">75.</strong> 9.4 Sanitizers: ASan, UBSan and TSan</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="136-logging.html"><strong aria-hidden="true">76.</strong> 9.5 Logging that survives production</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="137-benchmarking.html"><strong aria-hidden="true">77.</strong> 9.6 Benchmarking without fooling yourself</a></span></li><li class="chapter-item expanded "><li class="part-title">Part 10</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="138-privilege-uac.html"><strong aria-hidden="true">78.</strong> 10.1 Privilege &amp; UAC</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="139-toctou-injection.html"><strong aria-hidden="true">79.</strong> 10.2 TOCTOU &amp; Injection</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="140-capabilities.html"><strong aria-hidden="true">80.</strong> 10.3 Capabilities</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="141-scheduling.html"><strong aria-hidden="true">81.</strong> 10.4 Scheduling</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="142-durability.html"><strong aria-hidden="true">82.</strong> 10.5 Durability</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="143-kernels-distributed.html"><strong aria-hidden="true">83.</strong> 10.6 Kernels &amp; Distributed</a></span></li><li class="chapter-item expanded "><li class="part-title">Part 11</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="144-allocator-contracts.html"><strong aria-hidden="true">84.</strong> 11.1 Allocator Contracts</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="145-arena-pool-slab.html"><strong aria-hidden="true">85.</strong> 11.2 Arena, Pool and Slab Allocators</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="146-memory-safety.html"><strong aria-hidden="true">86.</strong> 11.3 Memory Safety: Canaries and Poison</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="147-zeroing-alignment.html"><strong aria-hidden="true">87.</strong> 11.4 Zeroing and Alignment</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="148-performance-fragmentation.html"><strong aria-hidden="true">88.</strong> 11.5 Performance and Fragmentation</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="149-debug-allocators.html"><strong aria-hidden="true">89.</strong> 11.6 Debug Allocators</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="150-tailforge-arenas.html"><strong aria-hidden="true">90.</strong> 11.7 TailForge Arenas</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="151-mmap-allocator-creator.html"><strong aria-hidden="true">91.</strong> 11.8 Build a Custom mmap Allocator (Creator)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="152-freelist-segregated-allocator.html"><strong aria-hidden="true">92.</strong> 11.9 Build a Free-List and Segregated Allocator (Creator)</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="153-virtualalloc-allocator.html"><strong aria-hidden="true">93.</strong> 11.10 Build a Windows VirtualAlloc Allocator and Metrics Harness</a></span></li><li class="chapter-item expanded "><li class="part-title">Part 12</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="155-robust-io.html"><strong aria-hidden="true">94.</strong> 12.1 Robust I/O</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="156-atomic-durable-writes.html"><strong aria-hidden="true">95.</strong> 12.2 Atomic &amp; Durable Writes</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="157-zero-copy.html"><strong aria-hidden="true">96.</strong> 12.3 Zero-Copy Transfers</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="158-openat-race-safe.html"><strong aria-hidden="true">97.</strong> 12.4 Race-Safe openat</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="159-checkpointing.html"><strong aria-hidden="true">98.</strong> 12.5 State Checkpointing</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="160-snapshot-journal.html"><strong aria-hidden="true">99.</strong> 12.6 Crash-Safe Snapshot Journal</a></span></li><li class="chapter-item expanded "><li class="part-title">Part 13</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="161-termios-raw.html"><strong aria-hidden="true">100.</strong> 13.1 Raw Mode with termios</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="162-input-decoding.html"><strong aria-hidden="true">101.</strong> 13.2 Input Decoding from Bytes to Keys</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="163-ansi-resize.html"><strong aria-hidden="true">102.</strong> 13.3 ANSI Escape Sequences and Resize</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="164-guaranteed-restore.html"><strong aria-hidden="true">103.</strong> 13.4 Guaranteed Terminal Restore</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="165-portable-backend.html"><strong aria-hidden="true">104.</strong> 13.5 A Portable Terminal Backend</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="166-tailforge-dashboard.html"><strong aria-hidden="true">105.</strong> 13.6 TailForge Dashboard in Raw Mode</a></span></li><li class="chapter-item expanded "><li class="part-title">Part 14</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="167-reactor-proactor.html"><strong aria-hidden="true">106.</strong> 14.1 Reactor vs Proactor</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="168-loop-anatomy.html"><strong aria-hidden="true">107.</strong> 14.2 Loop Anatomy</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="169-epoll-kqueue-iocp.html"><strong aria-hidden="true">108.</strong> 14.3 epoll, kqueue, poll &amp; IOCP</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="170-timers.html"><strong aria-hidden="true">109.</strong> 14.4 Timers</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="171-backpressure.html"><strong aria-hidden="true">110.</strong> 14.5 Backpressure</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="172-state-machines.html"><strong aria-hidden="true">111.</strong> 14.6 State Machines</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="173-tailforge-event-core.html"><strong aria-hidden="true">112.</strong> 14.7 TailForge Event Core</a></span></li><li class="chapter-item expanded "><li class="part-title">Part 15</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="174-api-design.html"><strong aria-hidden="true">113.</strong> 15.1 API Design in C</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="175-error-logging.html"><strong aria-hidden="true">114.</strong> 15.2 Error Handling and Logging Discipline in C</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="176-cert-c.html"><strong aria-hidden="true">115.</strong> 15.3 CERT C Coding in C</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="177-cli-daemon-hardening.html"><strong aria-hidden="true">116.</strong> 15.4 CLI and Daemon Hardening in C</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="178-toolchain-discipline.html"><strong aria-hidden="true">117.</strong> 15.5 Toolchain Discipline in C</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="179-portability-patterns.html"><strong aria-hidden="true">118.</strong> 15.6 Portability Patterns in C</a></span></li><li class="chapter-item expanded "><li class="part-title">Part 16</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="180-test-harness.html"><strong aria-hidden="true">119.</strong> 16.1 A Test Harness from Scratch</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="181-fixtures-isolation.html"><strong aria-hidden="true">120.</strong> 16.2 Fixtures and Isolation</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="182-test-doubles.html"><strong aria-hidden="true">121.</strong> 16.3 Test Doubles: Fakes, Stubs and Spies</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="183-fuzz-golden.html"><strong aria-hidden="true">122.</strong> 16.4 Fuzz-Lite and Golden Files</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="184-sanitizers-coverage-ci.html"><strong aria-hidden="true">123.</strong> 16.5 Sanitizers, Coverage and CI</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="185-tailforge-tests.html"><strong aria-hidden="true">124.</strong> 16.6 The TailForge Test Suite</a></span></li><li class="chapter-item expanded "><li class="part-title">Part 17</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="17-text-bytes-encodings-newlines.html"><strong aria-hidden="true">125.</strong> Part 17 · Text Processing &amp; Pattern Identification Primer · 17.1 Text, Bytes, Encodings &amp; Newlines: Why One Character Is Not Always One Byte</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="18-slices-cursors-and-streaming-buffers.html"><strong aria-hidden="true">126.</strong> Part 17 · Text Processing &amp; Pattern Identification Primer · 17.2 Slices, Cursors &amp; Streaming Buffers: Reading Text Without Copying It</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="19-essential-c-string-functions-and-danger-cards.html"><strong aria-hidden="true">127.</strong> Part 17 · Text Processing &amp; Pattern Identification Primer · 17.3 Essential C String Functions &amp; Danger Cards: Contracts, Traps, and Safe Replacements</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="20-substring-search-naive-kmp-boyer-moore-horspool.html"><strong aria-hidden="true">128.</strong> Part 17 · Text Processing &amp; Pattern Identification Primer · 17.4 Substring Search: Naive, KMP &amp; Boyer-Moore-Horspool, Hand-Traced</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="21-rolling-hash-and-multi-pattern-matching.html"><strong aria-hidden="true">129.</strong> Part 17 · Text Processing &amp; Pattern Identification Primer · 17.5 Rolling Hash &amp; Multi-Pattern Matching: Rabin-Karp and Aho-Corasick</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="22-glob-patterns-star-question-classes.html"><strong aria-hidden="true">130.</strong> Part 17 · Text Processing &amp; Pattern Identification Primer · 17.6 Glob Patterns: *, ?, Character Classes &amp; Safe Matching</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="23-regular-expressions-1-atoms-repetition-greedy-lazy-nfa.html"><strong aria-hidden="true">131.</strong> Part 17 · Text Processing &amp; Pattern Identification Primer · 17.7 Regular Expressions I: Atoms, Repetition, Greedy vs Lazy &amp; NFA Thinking</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="24-regular-expressions-2-posix-ere-safe-engines-redos-defense.html"><strong aria-hidden="true">132.</strong> Part 17 · Text Processing &amp; Pattern Identification Primer · 17.8 Regular Expressions II: POSIX ERE/BRE, Safe Tiny Engines &amp; ReDoS Defense</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="25-lexing-tokenizers-maximal-munch.html"><strong aria-hidden="true">133.</strong> Part 17 · Text Processing &amp; Pattern Identification Primer · 17.9 Lexing &amp; Tokenizers: Tokens, Maximal Munch &amp; Hand-Rolled Scanners</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="26-grammars-recursive-descent-ebnf.html"><strong aria-hidden="true">134.</strong> Part 17 · Text Processing &amp; Pattern Identification Primer · 17.10 Grammars &amp; Recursive Descent: EBNF, Precedence &amp; Pratt Parsing</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="27-asts-and-arenas.html"><strong aria-hidden="true">135.</strong> Part 17 · Text Processing &amp; Pattern Identification Primer · 17.11 ASTs &amp; Arenas: Trees, Bump Allocation &amp; Tree Walks</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="28-diagnostics-and-error-recovery.html"><strong aria-hidden="true">136.</strong> Part 17 · Text Processing &amp; Pattern Identification Primer · 17.12 Diagnostics &amp; Error Recovery: Spans, Carets &amp; Synchronized Panic Modes</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="29-symbol-tables-and-interpreters.html"><strong aria-hidden="true">137.</strong> Part 17 · Text Processing &amp; Pattern Identification Primer · 17.13 Symbol Tables &amp; Interpreters: Hash Tables, Environments &amp; Tree Walks</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="30-bytecode-vms-and-sandboxed-embedding.html"><strong aria-hidden="true">138.</strong> Part 17 · Text Processing &amp; Pattern Identification Primer · 17.14 Bytecode VMs &amp; Sandboxed Embedding: Stack Machines, Compilers to Bytecode &amp; Sandboxed Execution</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="31-production-text-formats.html"><strong aria-hidden="true">139.</strong> Part 17 · Text Processing &amp; Pattern Identification Primer · 17.15 Production Text Formats: CSV, JSON Subsets, Logs, Config &amp; Line Diffs</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="32-tailscript-a-minilang-for-tailforge.html"><strong aria-hidden="true">140.</strong> Part 17 · Text Processing &amp; Pattern Identification Primer · 17.16 TailScript: A Minilang for TailForge — Statements, Conditionals, Loops &amp; Budgets</a></span></li><li class="chapter-item expanded "><li class="part-title">Part 18</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="33-project-manifest-and-templates.html"><strong aria-hidden="true">141.</strong> Part 18 · BuildForge: C Project Manager, Library Manager &amp; Build System · 18.1 Project Manifest &amp; Templates: The Build Model &amp; Manifest Design</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="34-project-manager-cli.html"><strong aria-hidden="true">142.</strong> Part 18 · BuildForge: C Project Manager, Library Manager &amp; Build System · 18.2 Project Manager CLI: init/add/clean/doctor</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="35-library-manager.html"><strong aria-hidden="true">143.</strong> Part 18 · BuildForge: C Project Manager, Library Manager &amp; Build System · 18.3 Library Manager: Fetch, Pin, Checksum, Cache &amp; Offline</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="36-safe-unpacking.html"><strong aria-hidden="true">144.</strong> Part 18 · BuildForge: C Project Manager, Library Manager &amp; Build System · 18.4 Safe Unpacking &amp; Archive Boundaries</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="37-native-incremental-parallel-engine.html"><strong aria-hidden="true">145.</strong> Part 18 · BuildForge: C Project Manager, Library Manager &amp; Build System · 18.5 Native Incremental Parallel Build Engine</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="38-export-cmake-makefile.html"><strong aria-hidden="true">146.</strong> Part 18 · BuildForge: C Project Manager, Library Manager &amp; Build System · 18.6 Export to CMake &amp; Makefile</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="39-import-cmake-makefile.html"><strong aria-hidden="true">147.</strong> Part 18 · BuildForge: C Project Manager, Library Manager &amp; Build System · 18.7 Import: Reading CMake &amp; Makefile Subsets</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="40-hybrid-mode.html"><strong aria-hidden="true">148.</strong> Part 18 · BuildForge: C Project Manager, Library Manager &amp; Build System · 18.8 Hybrid Mode: Delegating to CMake &amp; Make</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="41-roundtrip-golden-tests.html"><strong aria-hidden="true">149.</strong> Part 18 · BuildForge: C Project Manager, Library Manager &amp; Build System · 18.9 Round-Trip Golden Tests</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="42-buildforge-v1-integration-release.html"><strong aria-hidden="true">150.</strong> Part 18 · BuildForge: C Project Manager, Library Manager &amp; Build System · 18.10 BuildForge v1.0: Integration &amp; Release</a></span></li><li class="chapter-item expanded "><li class="part-title">Part 19</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="43-tailforge-architecture-poll-watcher.html"><strong aria-hidden="true">151.</strong> Part 19 · TailForge: Live File Monitor, Differ &amp; Time-Snapshot Recorder · 19.1 TailForge Architecture &amp; the Poll Watcher Core</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="44-platform-event-backends.html"><strong aria-hidden="true">152.</strong> Part 19 · TailForge: Live File Monitor, Differ &amp; Time-Snapshot Recorder · 19.2 Platform Event Backends: inotify, kqueue &amp; ReadDirectoryChangesW</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="45-live-differ.html"><strong aria-hidden="true">153.</strong> Part 19 · TailForge: Live File Monitor, Differ &amp; Time-Snapshot Recorder · 19.3 Live Differ: Line Diffs &amp; Change Rendering</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="46-time-snapshots-ring-store.html"><strong aria-hidden="true">154.</strong> Part 19 · TailForge: Live File Monitor, Differ &amp; Time-Snapshot Recorder · 19.4 Time Snapshots &amp; the Ring Store</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="47-following-a-growing-log.html"><strong aria-hidden="true">155.</strong> Part 19 · TailForge: Live File Monitor, Differ &amp; Time-Snapshot Recorder · 19.5 Following a Growing Log: Offsets, Partial Lines, Truncation &amp; Rotation</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="48-tailscript-rules.html"><strong aria-hidden="true">156.</strong> Part 19 · TailForge: Live File Monitor, Differ &amp; Time-Snapshot Recorder · 19.6 TailScript Rules on Events &amp; Diffs</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="51-terminal-dashboard.html"><strong aria-hidden="true">157.</strong> Part 19 · TailForge: Live File Monitor, Differ &amp; Time-Snapshot Recorder · 19.7 Terminal Dashboard: The Live TailForge Screen</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="50-robustness-debounce-rotation-backpressure.html"><strong aria-hidden="true">158.</strong> Part 19 · TailForge: Live File Monitor, Differ &amp; Time-Snapshot Recorder · 19.8 Robustness: Debounce, Rotation &amp; Backpressure</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="51-tailforge-v1-integration.html"><strong aria-hidden="true">159.</strong> Part 19 · TailForge: Live File Monitor, Differ &amp; Time-Snapshot Recorder · 19.9 TailForge v1.0: Integration</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="52-packaging-release-graduation.html"><strong aria-hidden="true">160.</strong> Part 19 · TailForge: Live File Monitor, Differ &amp; Time-Snapshot Recorder · 19.10 Packaging, Release &amp; Graduation</a></span></li><li class="chapter-item expanded "><li class="part-title">Appendices</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="53-appendix-a-posix-win32-map.html"><strong aria-hidden="true">161.</strong> Appendix A · POSIX–Win32 Map</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="54-function-index.html"><strong aria-hidden="true">162.</strong> Appendix B · Function Index</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="55-error-tables.html"><strong aria-hidden="true">163.</strong> Appendix C · Error Tables</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="56-cheat-tables.html"><strong aria-hidden="true">164.</strong> Appendix D · Cheat Tables</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="57-glossary.html"><strong aria-hidden="true">165.</strong> Appendix E · Glossary</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="58-production-checklists.html"><strong aria-hidden="true">166.</strong> Appendix F · Production Checklists</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="59-tailforge-api-manual.html"><strong aria-hidden="true">167.</strong> Appendix G · TailForge API Manual</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="60-buildforge-api-manual.html"><strong aria-hidden="true">168.</strong> Appendix H · BuildForge API Manual</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="61-tailscript-cheatsheet.html"><strong aria-hidden="true">169.</strong> Appendix I · TailScript Cheatsheet</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="62-grammar-template.html"><strong aria-hidden="true">170.</strong> Appendix J · Grammar Template</a></span></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split('#')[0].split('?')[0];
        if (current_page.endsWith('/')) {
            current_page += 'index.html';
        }
        const links = Array.prototype.slice.call(this.querySelectorAll('a'));
        const l = links.length;
        for (let i = 0; i < l; ++i) {
            const link = links[i];
            const href = link.getAttribute('href');
            if (href && !href.startsWith('#') && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The 'index' page is supposed to alias the first chapter in the book.
            // Check both with and without the '.html' suffix to be robust against pretty URLs
            if (link.href.replace(/\.html$/, '') === current_page.replace(/\.html$/, '')
                || i === 0
                && path_to_root === ''
                && current_page.endsWith('/index.html')) {
                link.classList.add('active');
                let parent = link.parentElement;
                while (parent) {
                    if (parent.tagName === 'LI' && parent.classList.contains('chapter-item')) {
                        parent.classList.add('expanded');
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', e => {
            if (e.target.tagName === 'A') {
                const clientRect = e.target.getBoundingClientRect();
                const sidebarRect = this.getBoundingClientRect();
                sessionStorage.setItem('sidebar-scroll-offset', clientRect.top - sidebarRect.top);
            }
        }, { passive: true });
        const sidebarScrollOffset = sessionStorage.getItem('sidebar-scroll-offset');
        sessionStorage.removeItem('sidebar-scroll-offset');
        if (sidebarScrollOffset !== null) {
            // preserve sidebar scroll position when navigating via links within sidebar
            const activeSection = this.querySelector('.active');
            if (activeSection) {
                const clientRect = activeSection.getBoundingClientRect();
                const sidebarRect = this.getBoundingClientRect();
                const currentOffset = clientRect.top - sidebarRect.top;
                this.scrollTop += currentOffset - parseFloat(sidebarScrollOffset);
            }
        } else {
            // scroll sidebar to current active section when navigating via
            // 'next/previous chapter' buttons
            const activeSection = document.querySelector('#mdbook-sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        const sidebarAnchorToggles = document.querySelectorAll('.chapter-fold-toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(el => {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define('mdbook-sidebar-scrollbox', MDBookSidebarScrollbox);


// ---------------------------------------------------------------------------
// Support for dynamically adding headers to the sidebar.

(function() {
    // This is used to detect which direction the page has scrolled since the
    // last scroll event.
    let lastKnownScrollPosition = 0;
    // This is the threshold in px from the top of the screen where it will
    // consider a header the "current" header when scrolling down.
    const defaultDownThreshold = 150;
    // Same as defaultDownThreshold, except when scrolling up.
    const defaultUpThreshold = 300;
    // The threshold is a virtual horizontal line on the screen where it
    // considers the "current" header to be above the line. The threshold is
    // modified dynamically to handle headers that are near the bottom of the
    // screen, and to slightly offset the behavior when scrolling up vs down.
    let threshold = defaultDownThreshold;
    // This is used to disable updates while scrolling. This is needed when
    // clicking the header in the sidebar, which triggers a scroll event. It
    // is somewhat finicky to detect when the scroll has finished, so this
    // uses a relatively dumb system of disabling scroll updates for a short
    // time after the click.
    let disableScroll = false;
    // Array of header elements on the page.
    let headers;
    // Array of li elements that are initially collapsed headers in the sidebar.
    // I'm not sure why eslint seems to have a false positive here.
    // eslint-disable-next-line prefer-const
    let headerToggles = [];
    // This is a debugging tool for the threshold which you can enable in the console.
    let thresholdDebug = false;

    // Updates the threshold based on the scroll position.
    function updateThreshold() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;

        // The number of pixels below the viewport, at most documentHeight.
        // This is used to push the threshold down to the bottom of the page
        // as the user scrolls towards the bottom.
        const pixelsBelow = Math.max(0, documentHeight - (scrollTop + windowHeight));
        // The number of pixels above the viewport, at least defaultDownThreshold.
        // Similar to pixelsBelow, this is used to push the threshold back towards
        // the top when reaching the top of the page.
        const pixelsAbove = Math.max(0, defaultDownThreshold - scrollTop);
        // How much the threshold should be offset once it gets close to the
        // bottom of the page.
        const bottomAdd = Math.max(0, windowHeight - pixelsBelow - defaultDownThreshold);
        let adjustedBottomAdd = bottomAdd;

        // Adjusts bottomAdd for a small document. The calculation above
        // assumes the document is at least twice the windowheight in size. If
        // it is less than that, then bottomAdd needs to be shrunk
        // proportional to the difference in size.
        if (documentHeight < windowHeight * 2) {
            const maxPixelsBelow = documentHeight - windowHeight;
            const t = 1 - pixelsBelow / Math.max(1, maxPixelsBelow);
            const clamp = Math.max(0, Math.min(1, t));
            adjustedBottomAdd *= clamp;
        }

        let scrollingDown = true;
        if (scrollTop < lastKnownScrollPosition) {
            scrollingDown = false;
        }

        if (scrollingDown) {
            // When scrolling down, move the threshold up towards the default
            // downwards threshold position. If near the bottom of the page,
            // adjustedBottomAdd will offset the threshold towards the bottom
            // of the page.
            const amountScrolledDown = scrollTop - lastKnownScrollPosition;
            const adjustedDefault = defaultDownThreshold + adjustedBottomAdd;
            threshold = Math.max(adjustedDefault, threshold - amountScrolledDown);
        } else {
            // When scrolling up, move the threshold down towards the default
            // upwards threshold position. If near the bottom of the page,
            // quickly transition the threshold back up where it normally
            // belongs.
            const amountScrolledUp = lastKnownScrollPosition - scrollTop;
            const adjustedDefault = defaultUpThreshold - pixelsAbove
                + Math.max(0, adjustedBottomAdd - defaultDownThreshold);
            threshold = Math.min(adjustedDefault, threshold + amountScrolledUp);
        }

        if (documentHeight <= windowHeight) {
            threshold = 0;
        }

        if (thresholdDebug) {
            const id = 'mdbook-threshold-debug-data';
            let data = document.getElementById(id);
            if (data === null) {
                data = document.createElement('div');
                data.id = id;
                data.style.cssText = `
                    position: fixed;
                    top: 50px;
                    right: 10px;
                    background-color: 0xeeeeee;
                    z-index: 9999;
                    pointer-events: none;
                `;
                document.body.appendChild(data);
            }
            data.innerHTML = `
                <table>
                  <tr><td>documentHeight</td><td>${documentHeight.toFixed(1)}</td></tr>
                  <tr><td>windowHeight</td><td>${windowHeight.toFixed(1)}</td></tr>
                  <tr><td>scrollTop</td><td>${scrollTop.toFixed(1)}</td></tr>
                  <tr><td>pixelsAbove</td><td>${pixelsAbove.toFixed(1)}</td></tr>
                  <tr><td>pixelsBelow</td><td>${pixelsBelow.toFixed(1)}</td></tr>
                  <tr><td>bottomAdd</td><td>${bottomAdd.toFixed(1)}</td></tr>
                  <tr><td>adjustedBottomAdd</td><td>${adjustedBottomAdd.toFixed(1)}</td></tr>
                  <tr><td>scrollingDown</td><td>${scrollingDown}</td></tr>
                  <tr><td>threshold</td><td>${threshold.toFixed(1)}</td></tr>
                </table>
            `;
            drawDebugLine();
        }

        lastKnownScrollPosition = scrollTop;
    }

    function drawDebugLine() {
        if (!document.body) {
            return;
        }
        const id = 'mdbook-threshold-debug-line';
        const existingLine = document.getElementById(id);
        if (existingLine) {
            existingLine.remove();
        }
        const line = document.createElement('div');
        line.id = id;
        line.style.cssText = `
            position: fixed;
            top: ${threshold}px;
            left: 0;
            width: 100vw;
            height: 2px;
            background-color: red;
            z-index: 9999;
            pointer-events: none;
        `;
        document.body.appendChild(line);
    }

    function mdbookEnableThresholdDebug() {
        thresholdDebug = true;
        updateThreshold();
        drawDebugLine();
    }

    window.mdbookEnableThresholdDebug = mdbookEnableThresholdDebug;

    // Updates which headers in the sidebar should be expanded. If the current
    // header is inside a collapsed group, then it, and all its parents should
    // be expanded.
    function updateHeaderExpanded(currentA) {
        // Add expanded to all header-item li ancestors.
        let current = currentA.parentElement;
        while (current) {
            if (current.tagName === 'LI' && current.classList.contains('header-item')) {
                current.classList.add('expanded');
            }
            current = current.parentElement;
        }
    }

    // Updates which header is marked as the "current" header in the sidebar.
    // This is done with a virtual Y threshold, where headers at or below
    // that line will be considered the current one.
    function updateCurrentHeader() {
        if (!headers || !headers.length) {
            return;
        }

        // Reset the classes, which will be rebuilt below.
        const els = document.getElementsByClassName('current-header');
        for (const el of els) {
            el.classList.remove('current-header');
        }
        for (const toggle of headerToggles) {
            toggle.classList.remove('expanded');
        }

        // Find the last header that is above the threshold.
        let lastHeader = null;
        for (const header of headers) {
            const rect = header.getBoundingClientRect();
            if (rect.top <= threshold) {
                lastHeader = header;
            } else {
                break;
            }
        }
        if (lastHeader === null) {
            lastHeader = headers[0];
            const rect = lastHeader.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if (rect.top >= windowHeight) {
                return;
            }
        }

        // Get the anchor in the summary.
        const href = '#' + lastHeader.id;
        const a = [...document.querySelectorAll('.header-in-summary')]
            .find(element => element.getAttribute('href') === href);
        if (!a) {
            return;
        }

        a.classList.add('current-header');

        updateHeaderExpanded(a);
    }

    // Updates which header is "current" based on the threshold line.
    function reloadCurrentHeader() {
        if (disableScroll) {
            return;
        }
        updateThreshold();
        updateCurrentHeader();
    }


    // When clicking on a header in the sidebar, this adjusts the threshold so
    // that it is located next to the header. This is so that header becomes
    // "current".
    function headerThresholdClick(event) {
        // See disableScroll description why this is done.
        disableScroll = true;
        setTimeout(() => {
            disableScroll = false;
        }, 100);
        // requestAnimationFrame is used to delay the update of the "current"
        // header until after the scroll is done, and the header is in the new
        // position.
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                // Closest is needed because if it has child elements like <code>.
                const a = event.target.closest('a');
                const href = a.getAttribute('href');
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    threshold = targetElement.getBoundingClientRect().bottom;
                    updateCurrentHeader();
                }
            });
        });
    }

    // Takes the nodes from the given head and copies them over to the
    // destination, along with some filtering.
    function filterHeader(source, dest) {
        const clone = source.cloneNode(true);
        clone.querySelectorAll('mark').forEach(mark => {
            mark.replaceWith(...mark.childNodes);
        });
        dest.append(...clone.childNodes);
    }

    // Scans page for headers and adds them to the sidebar.
    document.addEventListener('DOMContentLoaded', function() {
        const activeSection = document.querySelector('#mdbook-sidebar .active');
        if (activeSection === null) {
            return;
        }

        const main = document.getElementsByTagName('main')[0];
        headers = Array.from(main.querySelectorAll('h2, h3, h4, h5, h6'))
            .filter(h => h.id !== '' && h.children.length && h.children[0].tagName === 'A');

        if (headers.length === 0) {
            return;
        }

        // Build a tree of headers in the sidebar.

        const stack = [];

        const firstLevel = parseInt(headers[0].tagName.charAt(1));
        for (let i = 1; i < firstLevel; i++) {
            const ol = document.createElement('ol');
            ol.classList.add('section');
            if (stack.length > 0) {
                stack[stack.length - 1].ol.appendChild(ol);
            }
            stack.push({level: i + 1, ol: ol});
        }

        // The level where it will start folding deeply nested headers.
        const foldLevel = 3;

        for (let i = 0; i < headers.length; i++) {
            const header = headers[i];
            const level = parseInt(header.tagName.charAt(1));

            const currentLevel = stack[stack.length - 1].level;
            if (level > currentLevel) {
                // Begin nesting to this level.
                for (let nextLevel = currentLevel + 1; nextLevel <= level; nextLevel++) {
                    const ol = document.createElement('ol');
                    ol.classList.add('section');
                    const last = stack[stack.length - 1];
                    const lastChild = last.ol.lastChild;
                    // Handle the case where jumping more than one nesting
                    // level, which doesn't have a list item to place this new
                    // list inside of.
                    if (lastChild) {
                        lastChild.appendChild(ol);
                    } else {
                        last.ol.appendChild(ol);
                    }
                    stack.push({level: nextLevel, ol: ol});
                }
            } else if (level < currentLevel) {
                while (stack.length > 1 && stack[stack.length - 1].level > level) {
                    stack.pop();
                }
            }

            const li = document.createElement('li');
            li.classList.add('header-item');
            li.classList.add('expanded');
            if (level < foldLevel) {
                li.classList.add('expanded');
            }
            const span = document.createElement('span');
            span.classList.add('chapter-link-wrapper');
            const a = document.createElement('a');
            span.appendChild(a);
            a.href = '#' + header.id;
            a.classList.add('header-in-summary');
            filterHeader(header.children[0], a);
            a.addEventListener('click', headerThresholdClick);
            const nextHeader = headers[i + 1];
            if (nextHeader !== undefined) {
                const nextLevel = parseInt(nextHeader.tagName.charAt(1));
                if (nextLevel > level && level >= foldLevel) {
                    const toggle = document.createElement('a');
                    toggle.classList.add('chapter-fold-toggle');
                    toggle.classList.add('header-toggle');
                    toggle.addEventListener('click', () => {
                        li.classList.toggle('expanded');
                    });
                    const toggleDiv = document.createElement('div');
                    toggleDiv.textContent = '❱';
                    toggle.appendChild(toggleDiv);
                    span.appendChild(toggle);
                    headerToggles.push(li);
                }
            }
            li.appendChild(span);

            const currentParent = stack[stack.length - 1];
            currentParent.ol.appendChild(li);
        }

        const onThisPage = document.createElement('div');
        onThisPage.classList.add('on-this-page');
        onThisPage.append(stack[0].ol);
        const activeItemSpan = activeSection.parentElement;
        activeItemSpan.after(onThisPage);
    });

    document.addEventListener('DOMContentLoaded', reloadCurrentHeader);
    document.addEventListener('scroll', reloadCurrentHeader, { passive: true });
})();

