---
id: "redis-from-scratch"
slug: "redis-from-scratch"
number: "03"
title: "Redis From Scratch"
category: "Systems & Networking"
shortDescription: "A simpler Redis-compatible in-memory server built in JavaScript with Node.js TCP sockets, RESP parsing, and modular data stores."
description: "An implementation of a Redis-compatible server built from scratch in Node.js to understand how Redis handles TCP connections, RESP serialization, and in-memory data structures. Compatible with standard clients like `redis-cli -p 8000`."
featured: true
year: "2024"
role: "Systems Research & Implementation"
status: "completed"
technologies:
  - "JavaScript"
  - "Node.js"
  - "TCP (net)"
  - "redis-parser"
  - "RESP Protocol"
  - "Docker"
images:
  - src: "/projects/redis/resp-protocol.svg"
    alt: "RESP Protocol Parser and Socket State Machine"
    caption: "TCP socket listener on port 8000 with RESP command dispatch and Map-backed stores."
links:
  github: "https://github.com/Gowtz/redis"
caseStudy:
  problem: "Most developers use in-memory databases like Redis as black boxes without seeing how TCP connections are managed, how RESP frames are decoded from incoming byte streams, or how commands map to underlying data structures."
  idea: "Build a simpler, specification-compatible Redis server in JavaScript that standard clients like `redis-cli` and language drivers can connect to directly on port 8000."
  built: "A modular Node.js TCP server (`net.createServer`) paired with `redis-parser` for RESP decoding and dedicated in-memory `Map` stores (`STORE`, `QUEUE`, `INCREMENTOR`, `HASH`). Supports string/key-value operations (`SET`, `GET`, `DEL`, `EXPIRE`, `APPEND`), atomic-style counters (`INCR`, `DECR`), list/queue operations (`LPUSH`, `RPUSH`, `LPOP`, `RPOP`), and hashes (`HSET`, `HGET`, `HGETALL`), plus Dockerfiles for containerized runs."
  architecture: |
    1. TCP Server (`src/index.js`): Listens on port 8000 via `net.createServer`, greets clients with `+OK\r\n`, and feeds incoming socket `data` buffers to the parser.
    2. Command Dispatcher (`src/switch.js`): Wraps `redis-parser` to decode RESP arrays and route commands case-insensitively (`ping`, `set`, `get`, `del`, `expire`, `append`, `incr`, `decr`, `lpush`, `rpush`, `lpop`, `rpop`, `hset`, `hget`, `hgetall`).
    3. In-Memory Stores (`src/dataStore.js`): Separates state into four `Map` instances — `STORE`, `QUEUE`, `INCREMENTOR`, and `HASH`.
    4. Operation Handlers (`src/operation/*.js`): Executes commands against the `Map` stores and writes RESP-formatted replies (`+PONG\r\n`, `$-1\r\n`, bulk strings, and arrays) back to the TCP socket.
  challenges:
    - "Formatting exact RESP wire responses (Simple Strings `+`, Bulk Strings `$<len>`, Arrays `*<count>`, and Null Bulk Strings `$-1`) so `redis-cli` parses every reply cleanly."
    - "Separating string, list, counter, and hash operations into clean modules while managing key expiration with `setTimeout`."
  results: "A working, Docker-ready Redis server in JavaScript that accepts connections from `redis-cli -p 8000` and handles strings, counters, lists, hashes, and key TTLs."
  sections:
    - title: "TCP Socket & RESP Command Dispatch"
      subtitle: "Wiring Node.js net sockets to redis-parser"
      content: "Each client socket passes incoming raw `data` chunks into `redis-parser`, which emits decoded command arrays (`reply[0]` as the command name followed by arguments) to a central switch dispatcher."
      codeSnippet:
        language: "javascript"
        filename: "src/switch.js"
        code: |
          export const redis_parser = (connection) => {
            return new Parser({
              returnReply: (reply) => {
                const command = reply[0];
                switch (command.toLowerCase()) {
                  case "ping":
                    connection.write("+PONG\r\n");
                    break;
                  case "set":
                    set(connection, reply);
                    break;
                  case "get":
                    get(connection, reply);
                    break;
                  case "expire":
                    expire(connection, reply);
                    break;
                }
              },
            });
          };
    - title: "Key-Value Operations & TTL Expiration"
      subtitle: "In-memory Map storage with RESP bulk string replies"
      content: "Key-value commands read and write to `STORE` (a JavaScript `Map`), returning `$-1\r\n` on cache misses, length-prefixed bulk strings (`$<length>\r\n<value>\r\n`) on hits, and scheduling `EXPIRE` deletions via `setTimeout`."
      codeSnippet:
        language: "javascript"
        filename: "src/operation/keyValue.js"
        code: |
          export const get = (connection, reply) => {
            const key = reply[1];
            const value = STORE.get(key);
            if (!value) connection.write("$-1\r\n");
            else connection.write(`$${value.length}\r\n${value}\r\n`);
          };

          export const expire = (connection, reply) => {
            const key = reply[1];
            const time = reply[2] * 1000;
            setTimeout(() => STORE.delete(key), time);
            connection.write("+OK\r\n");
          };
---
