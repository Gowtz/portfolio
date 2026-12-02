---
slug: "building-redis-from-scratch"
title: "Building Redis From Scratch: TCP Sockets, RESP Protocol, and In-Memory Stores"
excerpt: "How I built a simpler Redis-compatible server in Node.js using raw TCP sockets on port 8000, RESP command parsing, and modular Map-backed data structures."
publishedAt: "2024-11-20"
readingTime: "8 min read"
category: "Systems & Networking"
tags:
  - "Redis"
  - "Node.js"
  - "Networking"
  - "TCP"
  - "RESP"
featured: true
draft: false
---

### Why Build Redis From Scratch?

Redis is one of the most widely used in-memory data stores in modern backend systems. Most of the time we treat it as a black box behind `SET` and `GET`, without thinking about how TCP connections stay open, how commands are framed on the wire, or how different data types are stored.

To understand those internals firsthand, I built a simpler Redis server in JavaScript (`Gowtz/redis`) that standard clients like `redis-cli -p 8000` can talk to directly.

---

### The REdis Serialization Protocol (RESP)

Redis clients and servers communicate using RESP (REdis Serialization Protocol), a lightweight ASCII protocol where each frame begins with a type prefix:

- **`+`** : Simple String (e.g., `+OK\r\n`, `+PONG\r\n`)
- **`-`** : Error message (e.g., `-ERR unknown command\r\n`)
- **`:`** : Integer
- **`$`** : Bulk String with byte length prefix (e.g., `$5\r\nhello\r\n`, or `$-1\r\n` for nil)
- **`*`** : Array of elements (e.g., `*2\r\n$3\r\nGET\r\n$3\r\nfoo\r\n`)

When `redis-cli` sends `PING` or `SET mykey myval`, it sends a RESP array of bulk strings over a raw TCP socket.

---

### Wiring the TCP Server & Command Dispatcher

Using Node.js's built-in `net` module, the server listens on port `8000` and pipes incoming socket `data` buffers into `redis-parser`:

```javascript
import net from "net";
import { redis_parser } from "./switch.js";
const PORT = 8000;

const server = net.createServer((connection) => {
  console.log("Client connected");
  connection.write("+OK\r\n");
  connection.on("data", (data) => {
    const parser = redis_parser(connection);
    parser.execute(data);
  });
});

server.listen(PORT, () =>
  console.log(`Custom Redis server is running in port ${PORT}`)
);
```

Once `redis-parser` decodes a command array (`reply`), `src/switch.js` routes `reply[0].toLowerCase()` to the corresponding handler.

---

### Modular In-Memory Data Stores

Rather than stuffing everything into a single structure, `src/dataStore.js` separates state into four JavaScript `Map` instances:

- **`STORE`**: Key-value strings (`SET`, `GET`, `DEL`, `EXPIRE`, `APPEND`)
- **`QUEUE`**: Doubly-ended lists (`LPUSH`, `RPUSH`, `LPOP`, `RPOP`)
- **`INCREMENTOR`**: Numeric counters (`INCR`, `DECR`)
- **`HASH`**: Field-value hash maps (`HSET`, `HGET`, `HGETALL`)

For example, `GET` reads from `STORE` and writes either `$-1\r\n` (nil) or a length-prefixed bulk string back to the socket, while `EXPIRE` schedules a `setTimeout` callback to delete the key after `seconds * 1000` ms:

```javascript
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
```

Building even a minimal Redis server strips away the mystery: behind fast in-memory databases are clean socket loops, deterministic wire framing, and straightforward data structures.
