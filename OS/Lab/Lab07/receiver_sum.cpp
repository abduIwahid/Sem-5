// Assignment 2 - Message Passing: receiver displays the two integers and their sum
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

    int q = msgget(key, 0666);
    if (q == -1) { perror("msgget"); return 1; }

    Message m;
    if (msgrcv(q, &m, sizeof(m) - sizeof(long), 1, 0) == -1) {
        perror("msgrcv");
        return 1;
    }

    cout << "First number: " << m.a << endl;
    cout << "Second number: " << m.b << endl;
    cout << "Sum = " << m.a + m.b << endl;

    msgctl(q, IPC_RMID, nullptr);
    return 0;
}
