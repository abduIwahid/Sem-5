// Assignment 2 - Message Passing: sender sends two integers
#include <iostream>
#include <sys/ipc.h>
#include <sys/msg.h>
using namespace std;

struct Message {
    long type;
    int a;
    int b;
};

int main() {
    key_t key = ftok("msgfile", 66);
    if (key == -1) { perror("ftok"); return 1; }

    int q = msgget(key, 0666 | IPC_CREAT);
    if (q == -1) { perror("msgget"); return 1; }

    Message m;
    m.type = 1;

    cout << "Enter two integers: ";
    cin >> m.a >> m.b;

    if (msgsnd(q, &m, sizeof(m) - sizeof(long), 0) == -1) {
        perror("msgsnd");
        return 1;
    }

    cout << "Numbers sent.\n";
    return 0;
}
