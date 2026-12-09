// Assignment 4 - Message Passing: sender sends a student name
#include <iostream>
#include <sys/ipc.h>
#include <sys/msg.h>
#include <cstring>
using namespace std;

struct Message {
    long type;
    char name[100];
};

int main() {
    key_t key = ftok("msgfile", 65);
    if (key == -1) { perror("ftok"); return 1; }

    int qid = msgget(key, 0666 | IPC_CREAT);
    if (qid == -1) { perror("msgget"); return 1; }

    Message m;
    m.type = 1;

    cout << "Enter student name: ";
    cin.getline(m.name, sizeof(m.name));

    if (msgsnd(qid, &m, sizeof(m.name), 0) == -1) {
        perror("msgsnd");
        return 1;
    }

    cout << "Name sent successfully.\n";
    return 0;
}
