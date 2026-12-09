# OS Lab 07 — Inter-Process Communication (IPC)

CSC322 Operating Systems Lab, Lab 07: shared memory and message passing with System V IPC in C++.

## Programs

| File | What it does |
|---|---|
| `writer.cpp` / `reader.cpp` | Shared memory example — writer stores a message in a shared segment, reader reads it and removes the segment |
| `sender.cpp` / `receiver.cpp` | Message passing example — sender puts a message on a System V message queue, receiver takes it off and removes the queue |
| `shared_mark.cpp` | Assignment 1 — parent stores a student mark (85) in shared memory, child process reads and displays it |
| `sender_sum.cpp` / `receiver_sum.cpp` | Assignment 2 — sender sends two integers through a message queue, receiver displays them and their sum |
| `writer_count.cpp` / `reader_count.cpp` | Assignment 3 — writer stores the integer 25 in shared memory, reader displays it |
| `sender_name.cpp` / `receiver_name.cpp` | Assignment 4 — sender sends a student name through a message queue, receiver displays it |

Key files and project IDs: `shmfile`/65 (shared memory example), `msgfile`/65 (message passing example and Assignment 4), `msgfile`/66 (Assignment 2), `shmfile`/77 (Assignment 3).

## Compile & Run

Create the key files once, in the same folder as the programs:

```bash
touch shmfile msgfile
```

Shared memory example:

```bash
g++ writer.cpp -o writer
g++ reader.cpp -o reader
./writer
./reader
```

Message passing example:

```bash
g++ sender.cpp -o sender
g++ receiver.cpp -o receiver
./sender
./receiver
```

Assignments (same pattern — compile each file, run writer/sender first, then reader/receiver):

```bash
g++ shared_mark.cpp -o shared_mark && ./shared_mark
g++ sender_sum.cpp -o sender_sum && g++ receiver_sum.cpp -o receiver_sum
./sender_sum && ./receiver_sum
g++ writer_count.cpp -o writer_count && g++ reader_count.cpp -o reader_count
./writer_count && ./reader_count
g++ sender_name.cpp -o sender_name && g++ receiver_name.cpp -o receiver_name
./sender_name && ./receiver_name
```

## Output

Shared memory example (input: `Hello students`):

```
Enter a message: Message saved in shared memory.
Message received: Hello students
```

Message passing example (input: `Welcome to Operating Systems`):

```
Enter a message: Message sent successfully.
Message received: Welcome to Operating Systems
```

Assignment 1 — `shared_mark`:

```
Parent stored student mark: 85
Child reads student mark: 85
```

Assignment 2 — `sender_sum` / `receiver_sum` (input: `12 8`):

```
Enter two integers: Numbers sent.
First number: 12
Second number: 8
Sum = 20
```

Assignment 3 — `writer_count` / `reader_count`:

```
Stored value: 25
Read value: 25
```

Assignment 4 — `sender_name` / `receiver_name` (input: `Abdul Wahid`):

```
Enter student name: Name sent successfully.
Student name received: Abdul Wahid
```
