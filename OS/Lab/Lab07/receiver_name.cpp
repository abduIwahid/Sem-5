// Assignment 4 - Message Passing: receiver displays the student name
#include <iostream>
#include <sys/ipc.h>
#include <sys/msg.h>
using namespace std;

struct Message {
    long type;
    char name[100];
};

int main() {
    key_t key = ftok("msgfile", 65);
    if (key == -1) { perror("ftok"); return 1; }

    int qid = msgget(key, 0666);
    if (qid == -1) { perror("msgget"); return 1; }

    Message m;
    if (msgrcv(qid, &m, sizeof(m.name), 1, 0) == -1) {
        perror("msgrcv");
        return 1;
    }

    cout << "Student name received: " << m.name << endl;

    if (msgctl(qid, IPC_RMID, nullptr) == -1) {
        perror("msgctl");
        return 1;
    }
    return 0;
}
